import { Box } from '@mui/material';
import ChatHeader from './components/ChatHeader';
import ChatMessages from './components/ChatMessages';
import ChatInput from './components/ChatInput';
import SettingsDrawer from './components/SettingsDrawer';
import { useChat } from './hooks/useChat';
import { useModelSelection } from './hooks/useModelSelection';
import { useServerConnection } from './hooks/useServerConnection';
import { useSettings } from './hooks/useSettings';
import { useState } from 'react';

function App() {
  const [settingsOpen, setSettingsOpen] = useState(false);
  
  const {
    modelConfigs,
    activeConfig,
    updateModelConfig,
    resetModelConfig
  } = useSettings();

  const {
    messages,
    input,
    loading,
    setInput,
    handleSend,
    clearChat,
    hasInteracted,
    setHasInteracted,
    messagesEndRef
  } = useChat(modelConfigs);

  const {
    activeModelType,
    localModels,
    selectedLocalModel,
    selectedGeminiModel,
    handleModelSelect,
    updateAvailableModels,
    getCurrentModel,
    GEMINI_MODELS
  } = useModelSelection();

  const {
    error,
    localServerUrl,
    isServerUrlValid,
    isConnecting,
    handleServerUrlChange,
    fetchLocalModels
  } = useServerConnection(updateAvailableModels);

  const handleMessageSend = async () => {
    const currentModel = getCurrentModel();
    await handleSend(activeModelType === 'local', currentModel, localServerUrl);
  };

  return (
    <Box sx={{ 
      height: '100vh',
      bgcolor: '#212121',
      color: '#ECECF1',
      display: 'flex',
      flexDirection: 'column',
      position: 'relative'
    }}>
      <ChatHeader 
        setSettingsOpen={setSettingsOpen}
      />

      <ChatMessages 
        messages={messages}
        hasInteracted={hasInteracted}
        messagesEndRef={messagesEndRef}
      />

      <ChatInput 
        input={input}
        setInput={setInput}
        loading={loading || isConnecting}
        handleSend={handleMessageSend}
        disabled={loading || (!import.meta.env.GEMINI_API_KEY && activeModelType === 'local') || (activeModelType === 'local' && !selectedLocalModel)}
      />

      <SettingsDrawer 
        open={settingsOpen || error !== ''}
        onClose={() => setSettingsOpen(false)}
        error={error}
        activeModelType={activeModelType}
        localServerUrl={localServerUrl}
        isServerUrlValid={isServerUrlValid}
        handleServerUrlChange={handleServerUrlChange}
        localModels={localModels}
        selectedLocalModel={selectedLocalModel}
        selectedGeminiModel={selectedGeminiModel}
        handleModelSelect={handleModelSelect}
        loading={loading || isConnecting}
        handleRefreshModels={fetchLocalModels}
        GEMINI_MODELS={GEMINI_MODELS}
        activeConfig={activeConfig}
        updateModelConfig={updateModelConfig}
        resetModelConfig={resetModelConfig}
      />
    </Box>
  );
}

export default App;
