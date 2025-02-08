import { useState } from 'react';

export const useServerConnection = (updateAvailableModels) => {
  const [error, setError] = useState('');
  const [useLocal, setUseLocal] = useState(false);
  const [localServerUrl, setLocalServerUrl] = useState('http://127.0.0.1:1234/v1');
  const [isServerUrlValid, setIsServerUrlValid] = useState(true);
  const [isConnecting, setIsConnecting] = useState(false);

  const testServerConnection = async (url) => {
    try {
      const baseUrl = url.replace(/\/v1$/, '');
      // First try the /v1/models endpoint (OpenAI compatible)
      const response = await fetch(`${baseUrl}/v1/models`, {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        const data = await response.json();
        return data.data && Array.isArray(data.data);
      }

      // If that fails, try the /models endpoint
      const fallbackResponse = await fetch(`${baseUrl}/models`, {
        method: 'GET',
        headers: { 
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      if (fallbackResponse.ok) {
        const data = await fallbackResponse.json();
        return Array.isArray(data);
      }

      return false;
    } catch (error) {
      console.error('Server connection test failed:', error);
      return false;
    }
  };

  const fetchLocalModels = async (url = localServerUrl) => {
    try {
      setIsConnecting(true);
      setError('');
      
      const baseUrl = url.replace(/\/v1$/, '');
      
      // Try the OpenAI compatible endpoint first
      let response = await fetch(`${baseUrl}/v1/models`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      });

      let data;
      let modelList = [];

      if (response.ok) {
        data = await response.json();
        if (data.data && Array.isArray(data.data)) {
          modelList = data.data;
        }
      } else {
        // Try the direct models endpoint
        response = await fetch(`${baseUrl}/models`, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
            'Accept': 'application/json'
          }
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        data = await response.json();
        if (Array.isArray(data)) {
          modelList = data.map(model => ({
            id: model.name || model.id || model,
            name: model.name || model.id || model,
            ...model
          }));
        } else {
          throw new Error('Invalid model data format received from LM Studio');
        }
      }

      // Filter and validate models
      const validModels = modelList.filter(model => {
        const modelId = typeof model === 'string' ? model : model.id;
        return modelId && 
               typeof modelId === 'string' && 
               !modelId.includes('embedding');
      }).map(model => {
        if (typeof model === 'string') {
          return { id: model, name: model };
        }
        return model;
      });

      if (validModels.length === 0) {
        throw new Error('No chat models found. Please load a chat model in LM Studio.');
      }

      const hasValidModels = updateAvailableModels(validModels);
      if (!hasValidModels) {
        throw new Error('No valid chat models found. Please check your LM Studio configuration.');
      }

      setError('');
      setIsServerUrlValid(true);
    } catch (error) {
      console.error('Error fetching models:', error);
      setError(
        `LM Studio Connection Error: ${error.message}. ` +
        'Please ensure LM Studio is running and a model is loaded.'
      );
      updateAvailableModels([]);
      setIsServerUrlValid(false);
    } finally {
      setIsConnecting(false);
    }
  };

  const handleServerUrlChange = async (newUrl) => {
    if (!newUrl) {
      setError('Server URL cannot be empty');
      setIsServerUrlValid(false);
      return;
    }

    const formattedUrl = newUrl.endsWith('/v1') ? newUrl : `${newUrl}/v1`;
    setLocalServerUrl(formattedUrl);
    
    const isValid = await testServerConnection(formattedUrl);
    setIsServerUrlValid(isValid);
    
    if (isValid) {
      await fetchLocalModels(formattedUrl);
    } else {
      setError('Unable to connect to LM Studio. Please check the server URL and ensure LM Studio is running.');
      updateAvailableModels([]);
    }
  };

  const handleConnectionTypeChange = async (useLocalServer) => {
    setUseLocal(useLocalServer);
    if (useLocalServer) {
      await fetchLocalModels();
    } else if (!import.meta.env.GEMINI_API_KEY) {
      setError('Please set your GEMINI_API_KEY in the .env file');
    } else {
      setError('');
    }
  };

  return {
    error,
    useLocal,
    localServerUrl,
    isServerUrlValid,
    isConnecting,
    handleServerUrlChange,
    handleConnectionTypeChange,
    fetchLocalModels
  };
}; 