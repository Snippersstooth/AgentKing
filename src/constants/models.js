export const MODEL_TYPES = {
  LOCAL: 'local',
  GEMINI: 'gemini'
};

export const MODEL_CATEGORIES = {
  CHAT: 'chat',
  COMPLETION: 'completion',
  EMBEDDING: 'embedding'
};

export const GEMINI_MODELS = [
  { 
    id: 'gemini-2.0-pro-exp-02-05',
    name: 'Gemini 2.0 Pro Experimental',
    description: 'Best for multimodal understanding, realtime streaming, and native tool use',
    type: MODEL_TYPES.GEMINI,
    category: MODEL_CATEGORIES.CHAT,
    maxInputTokens: 1048576,
    maxOutputTokens: 8192,
    generationConfig: {
      temperature: 0.9,
      topP: 1.0,
      topK: 40,
      maxOutputTokens: 8192,
    },
    features: ['multimodal', 'streaming', 'tool-use', 'code'],
    capabilities: {
      structuredOutput: true,
      functionCalling: true,
      codeExecution: true,
      search: true,
      nativeToolUse: true
    }
  },
  { 
    id: 'gemini-2.0-flash-thinking-exp-01-21',
    name: 'Gemini 2.0 Flash Thinking',
    description: 'Optimized for complex reasoning and showing thought process',
    type: MODEL_TYPES.GEMINI,
    category: MODEL_CATEGORIES.CHAT,
    maxInputTokens: 1048576,
    maxOutputTokens: 8192,
    generationConfig: {
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
      maxOutputTokens: 8192,
    },
    features: ['reasoning', 'code', 'math', 'thinking-process'],
    capabilities: {
      structuredOutput: true,
      functionCalling: true,
      codeExecution: true,
      search: true
    }
  },
  { 
    id: 'gemini-2.0-flash',
    name: 'Gemini 2.0 Flash',
    description: 'Fast responses with next-gen features and 1M token context',
    type: MODEL_TYPES.GEMINI,
    category: MODEL_CATEGORIES.CHAT,
    maxInputTokens: 1048576,
    maxOutputTokens: 8192,
    generationConfig: {
      temperature: 0.8,
      topP: 0.9,
      topK: 40,
      maxOutputTokens: 8192,
    },
    features: ['speed', 'multimodal', 'tool-use'],
    capabilities: {
      structuredOutput: true,
      functionCalling: true,
      codeExecution: true,
      search: true,
      nativeToolUse: true
    }
  },
  { 
    id: 'gemini-1.5-pro',
    name: 'Gemini 1.5 Pro',
    description: 'Optimized for complex reasoning with 2M token context',
    type: MODEL_TYPES.GEMINI,
    category: MODEL_CATEGORIES.CHAT,
    maxInputTokens: 2097152,
    maxOutputTokens: 8192,
    generationConfig: {
      temperature: 0.7,
      topP: 0.95,
      topK: 40,
      maxOutputTokens: 8192,
    },
    features: ['long-context', 'code', 'math', 'multimodal'],
    capabilities: {
      structuredOutput: true,
      functionCalling: true,
      codeExecution: true,
      jsonMode: true,
      systemInstructions: true
    }
  },
  { 
    id: 'gemini-1.5-flash',
    name: 'Gemini 1.5 Flash',
    description: 'Fast and versatile with 1M token context',
    type: MODEL_TYPES.GEMINI,
    category: MODEL_CATEGORIES.CHAT,
    maxInputTokens: 1048576,
    maxOutputTokens: 8192,
    generationConfig: {
      temperature: 0.8,
      topP: 0.9,
      topK: 40,
      maxOutputTokens: 8192,
    },
    features: ['speed', 'multimodal', 'code'],
    capabilities: {
      structuredOutput: true,
      functionCalling: true,
      codeExecution: true,
      jsonMode: true,
      systemInstructions: true
    }
  },
  { 
    id: 'gemini-1.5-flash-8b',
    name: 'Gemini 1.5 Flash-8B',
    description: 'Efficient model for simpler tasks with 1M token context',
    type: MODEL_TYPES.GEMINI,
    category: MODEL_CATEGORIES.CHAT,
    maxInputTokens: 1048576,
    maxOutputTokens: 8192,
    generationConfig: {
      temperature: 0.9,
      topP: 1.0,
      topK: 40,
      maxOutputTokens: 8192,
    },
    features: ['speed', 'efficiency', 'basic-tasks'],
    capabilities: {
      structuredOutput: true,
      functionCalling: true,
      codeExecution: true,
      jsonMode: true,
      systemInstructions: true
    }
  }
];

// Default model for new chats
export const DEFAULT_MODEL = GEMINI_MODELS[2]; // Setting Gemini 2.0 Flash as default 