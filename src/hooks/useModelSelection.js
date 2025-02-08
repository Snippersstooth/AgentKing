import { useState, useCallback, useEffect } from 'react';
import { MODEL_TYPES, MODEL_CATEGORIES, GEMINI_MODELS } from '../constants/models';

export const useModelSelection = () => {
  const [activeModelType, setActiveModelType] = useState(MODEL_TYPES.GEMINI);
  const [localModels, setLocalModels] = useState([]);
  const [selectedLocalModel, setSelectedLocalModel] = useState('');
  const [selectedGeminiModel, setSelectedGeminiModel] = useState(GEMINI_MODELS[2].id); // Default to Gemini 2.0 Flash
  const [lastValidLocalModel, setLastValidLocalModel] = useState(null);

  // Restore last valid local model when switching back to local
  useEffect(() => {
    if (activeModelType === MODEL_TYPES.LOCAL && lastValidLocalModel && !selectedLocalModel) {
      if (localModels.some(m => m.id === lastValidLocalModel)) {
        setSelectedLocalModel(lastValidLocalModel);
      }
    }
  }, [activeModelType, localModels, selectedLocalModel, lastValidLocalModel]);

  const validateModel = (model) => {
    return model && 
           typeof model === 'object' &&
           model.id &&
           typeof model.id === 'string' &&
           model.type &&
           model.category !== MODEL_CATEGORIES.EMBEDDING;
  };

  const handleModelSelect = useCallback((modelId, type) => {
    if (type === MODEL_TYPES.LOCAL) {
      setSelectedLocalModel(modelId);
      setActiveModelType(MODEL_TYPES.LOCAL);
    } else {
      setSelectedGeminiModel(modelId);
      setActiveModelType(MODEL_TYPES.GEMINI);
    }
  }, []);

  const updateAvailableModels = useCallback((models) => {
    if (!Array.isArray(models)) {
      console.error('Invalid model list provided');
      setLocalModels([]);
      return false;
    }

    const validModels = models.map(model => ({
      id: model.id,
      name: model.id,
      description: `${model.object_type} model`,
      type: MODEL_TYPES.LOCAL,
      category: 'chat'
    })).filter(validateModel);

    setLocalModels(validModels);

    if (validModels.length > 0) {
      // If current selection is invalid, select first available model
      if (!validModels.some(m => m.id === selectedLocalModel)) {
        const defaultModel = validModels[0].id;
        setSelectedLocalModel(defaultModel);
        setLastValidLocalModel(defaultModel);
        setActiveModelType(MODEL_TYPES.LOCAL);
        setSelectedGeminiModel('');
      }
      return true;
    }
    
    clearModelSelection();
    return false;
  }, [selectedLocalModel]);

  const getCurrentModel = useCallback(() => {
    return activeModelType === MODEL_TYPES.LOCAL ? selectedLocalModel : selectedGeminiModel;
  }, [activeModelType, selectedLocalModel, selectedGeminiModel]);

  const getModelById = useCallback((modelId) => {
    if (!modelId) return null;
    return localModels.find(m => m.id === modelId) || 
           GEMINI_MODELS.find(m => m.id === modelId);
  }, [localModels]);

  const clearModelSelection = useCallback(() => {
    setSelectedLocalModel('');
    setSelectedGeminiModel('');
  }, []);

  return {
    activeModelType,
    localModels,
    selectedLocalModel,
    selectedGeminiModel,
    handleModelSelect,
    updateAvailableModels,
    getCurrentModel,
    getModelById,
    GEMINI_MODELS
  };
}; 