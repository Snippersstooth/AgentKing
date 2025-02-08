import { useState, useEffect } from 'react';
import { GEMINI_MODELS } from '../constants/models';

const DEFAULT_SYSTEM_PROMPTS = {
  'gemini-2.0-pro-exp-02-05': 'You are a helpful AI assistant powered by Gemini 2.0 Pro.',
  'gemini-2.0-flash-thinking-exp-01-21': 'You are an AI assistant focused on deep reasoning and problem-solving.',
  'gemini-2.0-flash': 'You are a fast and efficient AI assistant powered by Gemini 2.0 Flash.',
  'gemini-1.5-pro': 'You are a versatile AI assistant with strong reasoning capabilities.',
  'gemini-1.5-flash': 'You are a quick and responsive AI assistant.',
  'gemini-1.5-flash-8b': 'You are an efficient AI assistant optimized for basic tasks.'
};

export const useSettings = () => {
  const [error, setError] = useState('');
  const [useLocal, setUseLocal] = useState(false);
  const [models, setModels] = useState([]);
  const [selectedModel, setSelectedModel] = useState('');
  const [geminiModel, setGeminiModel] = useState('gemini-2.0-flash');
  const [customGeminiModel, setCustomGeminiModel] = useState('');
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [localServerUrl, setLocalServerUrl] = useState('http://127.0.0.1:1234/v1');
  const [isServerUrlValid, setIsServerUrlValid] = useState(true);
  
  // Advanced settings state
  const [modelConfigs, setModelConfigs] = useState({});
  const [activeConfig, setActiveConfig] = useState(null);

  // Initialize model configs with default values
  useEffect(() => {
    const initialConfigs = {};
    GEMINI_MODELS.forEach(model => {
      initialConfigs[model.id] = {
        ...model.generationConfig,
        safetySettings: {
          harassment: 'BLOCK_MEDIUM_AND_ABOVE',
          hateSpeech: 'BLOCK_MEDIUM_AND_ABOVE',
          sexuallyExplicit: 'BLOCK_MEDIUM_AND_ABOVE',
          dangerousContent: 'BLOCK_MEDIUM_AND_ABOVE'
        },
        contextWindow: model.maxInputTokens,
        useJsonMode: model.capabilities.jsonMode || false,
        useStructuredOutput: model.capabilities.structuredOutput || false,
        useFunctionCalling: model.capabilities.functionCalling || false,
        systemPrompt: DEFAULT_SYSTEM_PROMPTS[model.id] || ''
      };
    });
    setModelConfigs(initialConfigs);
  }, []);

  // Update active config when model changes
  useEffect(() => {
    if (geminiModel && modelConfigs[geminiModel]) {
      setActiveConfig(modelConfigs[geminiModel]);
    }
  }, [geminiModel, modelConfigs]);

  const updateModelConfig = (modelId, config) => {
    setModelConfigs(prev => ({
      ...prev,
      [modelId]: {
        ...prev[modelId],
        ...config
      }
    }));
    if (modelId === geminiModel) {
      setActiveConfig({
        ...modelConfigs[modelId],
        ...config
      });
    }
  };

  const resetModelConfig = (modelId) => {
    const model = GEMINI_MODELS.find(m => m.id === modelId);
    if (model) {
      const defaultConfig = {
        ...model.generationConfig,
        safetySettings: {
          harassment: 'BLOCK_MEDIUM_AND_ABOVE',
          hateSpeech: 'BLOCK_MEDIUM_AND_ABOVE',
          sexuallyExplicit: 'BLOCK_MEDIUM_AND_ABOVE',
          dangerousContent: 'BLOCK_MEDIUM_AND_ABOVE'
        },
        contextWindow: model.maxInputTokens,
        useJsonMode: model.capabilities.jsonMode || false,
        useStructuredOutput: model.capabilities.structuredOutput || false,
        useFunctionCalling: model.capabilities.functionCalling || false,
        systemPrompt: DEFAULT_SYSTEM_PROMPTS[model.id] || ''
      };
      updateModelConfig(modelId, defaultConfig);
    }
  };

  const testServerConnection = async (url) => {
    try {
      const baseUrl = url.replace(/\/v1$/, '');
      const response = await fetch(`${baseUrl}/models`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      return response.ok;
    } catch (error) {
      return false;
    }
  };

  const handleServerUrlChange = async (newUrl) => {
    const formattedUrl = newUrl.endsWith('/v1') ? newUrl : `${newUrl}/v1`;
    setLocalServerUrl(formattedUrl);
    const isValid = await testServerConnection(formattedUrl);
    setIsServerUrlValid(isValid);
    if (isValid) {
      fetchLocalModels(formattedUrl);
    }
  };

  const fetchLocalModels = async (url = localServerUrl) => {
    try {
      const response = await fetch(`${url}/models`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      if (data.data && Array.isArray(data.data)) {
        const modelList = data.data;
        setModels(modelList);
        if (modelList.length > 0) {
          const chatModels = modelList.filter(model => !model.id.includes('embedding'));
          if (chatModels.length > 0) {
            setSelectedModel(chatModels[0].id);
            setError('');
          } else {
            setError('No chat models found. Please load a chat model in LM Studio.');
          }
        } else {
          setError('No models found in LM Studio. Please load a model first.');
        }
      } else {
        throw new Error('Invalid model data format received from LM Studio');
      }
    } catch (error) {
      console.error('Error fetching models:', error);
      setError(
        `Unable to connect to LM Studio. Please make sure it's running and a model is loaded. ` +
        `Error: ${error.message}`
      );
      setModels([]);
      setSelectedModel('');
    }
  };

  const handleModelChange = (model) => {
    setSelectedModel(model);
  };

  const handleCustomModelChange = (model) => {
    setCustomGeminiModel(model);
    if (model) {
      setGeminiModel('');
    }
  };

  const handleRefreshModels = () => {
    if (useLocal) {
      fetchLocalModels();
    }
  };

  useEffect(() => {
    if (useLocal) {
      fetchLocalModels();
    } else if (!import.meta.env.GEMINI_API_KEY) {
      setError('Please set your GEMINI_API_KEY in the .env file');
    }
  }, [useLocal]);

  return {
    error,
    useLocal,
    models,
    selectedModel,
    geminiModel,
    customGeminiModel,
    settingsOpen,
    setSettingsOpen,
    handleServerUrlChange,
    handleModelChange,
    handleCustomModelChange,
    handleRefreshModels,
    setUseLocal,
    localServerUrl,
    isServerUrlValid,
    // New advanced settings exports
    modelConfigs,
    activeConfig,
    updateModelConfig,
    resetModelConfig
  };
}; 