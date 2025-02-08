import { useState, useRef, useCallback, useEffect } from 'react';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { MODEL_TYPES, GEMINI_MODELS } from '../constants/models';

export const useChat = (modelConfigs) => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const messagesEndRef = useRef(null);
  const abortControllerRef = useRef(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, scrollToBottom]);

  useEffect(() => {
    // Cleanup function to abort any ongoing requests when component unmounts
    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const handleLocalModelChat = async (prompt, localServerUrl, selectedModel) => {
    try {
      abortControllerRef.current = new AbortController();
      const baseUrl = localServerUrl.replace(/\/v1$/, '');
      
      // Try OpenAI compatible endpoint first
      try {
        const response = await fetch(`${baseUrl}/v1/chat/completions`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          },
          signal: abortControllerRef.current.signal,
          body: JSON.stringify({
            model: selectedModel,
            messages: [
              ...messages.map(msg => ({
                role: msg.sender === 'user' ? 'user' : 'assistant',
                content: msg.text
              })),
              { role: 'user', content: prompt }
            ],
            temperature: 0.7,
            max_tokens: 2000,
            stream: false
          }),
        });

        if (response.ok) {
          const data = await response.json();
          if (data.choices?.[0]?.message?.content) {
            return data.choices[0].message.content;
          }
        }
      } catch (error) {
        console.warn('OpenAI compatible endpoint failed, trying direct endpoint');
      }

      // Try direct completion endpoint
      const response = await fetch(`${baseUrl}/completion`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        signal: abortControllerRef.current.signal,
        body: JSON.stringify({
          model: selectedModel,
          prompt: messages.map(msg => 
            `${msg.sender === 'user' ? 'User' : 'Assistant'}: ${msg.text}`
          ).join('\n') + `\nUser: ${prompt}\nAssistant:`,
          temperature: 0.7,
          max_tokens: 2000,
          stop: ['\nUser:', '\nAssistant:'],
          stream: false
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => null);
        throw new Error(
          errorData?.error?.message || 
          `HTTP error! status: ${response.status}`
        );
      }

      const data = await response.json();
      if (typeof data.content === 'string') {
        return data.content.trim();
      } else if (typeof data.response === 'string') {
        return data.response.trim();
      } else {
        throw new Error('Invalid response format from LM Studio');
      }
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Request was cancelled');
      }
      throw error;
    }
  };

  const handleGeminiChat = useCallback(async (prompt, modelName) => {
    const apiKey = import.meta.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('Please set your GEMINI_API_KEY in the .env file');
    }
    
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      
      // Find the selected model configuration
      const modelConfig = GEMINI_MODELS.find(m => m.id === modelName);
      if (!modelConfig) {
        throw new Error('Invalid model selected');
      }

      // Get the active configuration for this model
      const currentConfig = modelConfigs?.[modelName] || modelConfig.generationConfig;

      const model = genAI.getGenerativeModel({ 
        model: modelName,
        generationConfig: {
          ...currentConfig,
          safetySettings: Object.entries(currentConfig.safetySettings || {}).map(([category, threshold]) => ({
            category: `HARM_CATEGORY_${category.toUpperCase()}`,
            threshold
          }))
        }
      });
      
      // Create chat history with enhanced context handling
      const history = [
        // Add system prompt as the first message if available
        ...(currentConfig.systemPrompt ? [{
          role: 'model',
          parts: [{ text: currentConfig.systemPrompt }]
        }] : []),
        // Add conversation history
        ...messages.map(msg => ({
          role: msg.sender === 'user' ? 'user' : 'model',
          parts: [{ text: msg.text }]
        }))
      ];
      
      const chat = model.startChat({ 
        history,
        generationConfig: currentConfig
      });

      // Use streaming for better user experience with long responses
      const result = await chat.sendMessageStream(prompt);
      let fullResponse = '';
      let hasAddedInitialMessage = false;
      
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullResponse += chunkText;
        
        // Update messages in real-time as chunks arrive
        setMessages(prev => {
          const newMessages = [...prev];
          const lastMessage = newMessages[newMessages.length - 1];
          
          if (!hasAddedInitialMessage) {
            hasAddedInitialMessage = true;
            return [...prev, { text: fullResponse, sender: 'bot', isStreaming: true }];
          }
          
          if (lastMessage && lastMessage.sender === 'bot' && lastMessage.isStreaming) {
            lastMessage.text = fullResponse;
            return [...newMessages];
          }
          
          return newMessages;
        });
      }
      
      // Final update to remove streaming flag
      setMessages(prev => {
        const newMessages = [...prev];
        const lastMessage = newMessages[newMessages.length - 1];
        if (lastMessage && lastMessage.isStreaming) {
          lastMessage.isStreaming = false;
          lastMessage.text = fullResponse;
        }
        return newMessages;
      });
      
      return { text: fullResponse, alreadyAdded: true };
    } catch (error) {
      if (error.name === 'AbortError') {
        throw new Error('Request was cancelled');
      }
      throw error;
    }
  }, [messages, modelConfigs]);

  const handleSend = useCallback(async (isLocal, currentModel, localServerUrl) => {
    if (!input.trim()) return;

    // Cancel any ongoing requests
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    try {
      setLoading(true);
      setHasInteracted(true);
      
      // Add user message immediately
      const userMessage = { text: input, sender: 'user' };
      setMessages(prev => [...prev, userMessage]);
      setInput(''); // Clear input immediately after sending
      
      let response;
      
      if (isLocal) {
        if (!currentModel) {
          throw new Error('Please select a local model first');
        }
        if (!localServerUrl) {
          throw new Error('Local server URL is not configured');
        }
        response = { text: await handleLocalModelChat(input, localServerUrl, currentModel), alreadyAdded: false };
      } else {
        if (!currentModel) {
          throw new Error('Please select a Gemini model first');
        }
        if (!import.meta.env.GEMINI_API_KEY) {
          throw new Error('Please set your GEMINI_API_KEY in the .env file');
        }
        response = await handleGeminiChat(input, currentModel);
      }
      
      // Only add bot message if it wasn't already added during streaming
      if (!response.alreadyAdded) {
        const botMessage = { text: response.text, sender: 'bot' };
        setMessages(prev => [...prev, botMessage]);
      }
    } catch (error) {
      console.error('Chat error:', error);
      // Don't add error message if request was cancelled
      if (error.message !== 'Request was cancelled') {
        setMessages(prev => [...prev, { 
          text: `Error: ${error.message}`,
          sender: 'bot',
          isError: true
        }]);
      }
    } finally {
      setLoading(false);
      // Clear abort controller after request is complete
      abortControllerRef.current = null;
    }
  }, [input, messages]);

  const clearChat = useCallback(() => {
    setMessages([]);
    setHasInteracted(false);
  }, []);

  return {
    messages,
    input,
    loading,
    setInput,
    handleSend,
    clearChat,
    hasInteracted,
    setHasInteracted,
    messagesEndRef
  };
}; 