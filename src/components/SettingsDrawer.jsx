import {
  Dialog,
  Box,
  Typography,
  IconButton,
  List,
  ListItemButton,
  Button,
  Tooltip,
  Fade,
  Popover,
  Slider,
  Switch,
  FormControlLabel,
  Select,
  MenuItem,
  Divider
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import HomeIcon from '@mui/icons-material/Home';
import SmartToyIcon from '@mui/icons-material/SmartToy';
import TuneIcon from '@mui/icons-material/Tune';
import RefreshIcon from '@mui/icons-material/Refresh';
import RestoreIcon from '@mui/icons-material/Restore';
import { useState } from 'react';
import { MODEL_TYPES } from '../constants/models';

const ModelSelector = ({ 
  anchorEl, 
  open, 
  onClose, 
  models, 
  selectedModel,
  onSelect,
  type
}) => {
  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'left',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'left',
      }}
      slotProps={{
        paper: {
          sx: {
            width: '240px',
            bgcolor: '#1a1a1a',
            border: '1px solid rgba(255,255,255,0.1)',
            borderRadius: '8px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.3)',
            maxHeight: '320px',
            overflow: 'auto',
            '&::-webkit-scrollbar': {
              width: '4px'
            },
            '&::-webkit-scrollbar-track': {
              background: 'transparent'
            },
            '&::-webkit-scrollbar-thumb': {
              background: 'rgba(255,255,255,0.2)',
              borderRadius: '2px',
              '&:hover': {
                background: 'rgba(255,255,255,0.3)'
              }
            }
          }
        }
      }}
    >
      <List sx={{ p: 0.5 }}>
        {models.map((model) => (
          <ListItemButton
            key={model.id}
            onClick={() => {
              onSelect(model.id, type);
              onClose();
            }}
            selected={selectedModel === model.id}
            sx={{
              py: 1,
              px: 1.5,
              borderRadius: '6px',
              mb: 0.2,
              transition: 'all 0.2s ease',
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.08)',
                transform: 'translateX(2px)'
              },
              '&.Mui-selected': {
                bgcolor: 'rgba(33,150,243,0.15)',
                '&:hover': {
                  bgcolor: 'rgba(33,150,243,0.2)'
                }
              }
            }}
          >
            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
              <Typography sx={{ 
                fontSize: '0.85rem', 
                color: '#fff',
                fontWeight: selectedModel === model.id ? 600 : 400,
                display: 'flex',
                alignItems: 'center',
                gap: 1
              }}>
                {model.name}
                {selectedModel === model.id && (
                  <Box
                    component="span"
                    sx={{
                      width: 6,
                      height: 6,
                      borderRadius: '50%',
                      bgcolor: '#2196f3',
                      boxShadow: '0 0 8px rgba(33,150,243,0.6)'
                    }}
                  />
                )}
              </Typography>
              {model.description && (
                <Typography sx={{ 
                  fontSize: '0.75rem', 
                  color: 'rgba(255,255,255,0.5)',
                  mt: 0.3,
                  lineHeight: 1.3
                }}>
                  {model.description}
                </Typography>
              )}
            </Box>
          </ListItemButton>
        ))}
      </List>
    </Popover>
  );
};

const AdvancedModelConfig = ({ 
  activeConfig, 
  updateModelConfig, 
  resetModelConfig, 
  selectedGeminiModel,
  modelCapabilities 
}) => {
  if (!activeConfig) return null;

  const handleSliderChange = (key) => (event, value) => {
    updateModelConfig(selectedGeminiModel, { [key]: value });
  };

  const handleSwitchChange = (key) => (event) => {
    updateModelConfig(selectedGeminiModel, { [key]: event.target.checked });
  };

  const handleSafetyChange = (key) => (event) => {
    updateModelConfig(selectedGeminiModel, {
      safetySettings: {
        ...activeConfig.safetySettings,
        [key]: event.target.value
      }
    });
  };

  const handleSystemPromptChange = (event) => {
    updateModelConfig(selectedGeminiModel, { systemPrompt: event.target.value });
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="subtitle2" sx={{ 
          color: 'rgba(255,255,255,0.9)',
          fontSize: '0.95rem',
          fontWeight: 600
        }}>
          Model Configuration
        </Typography>
        <Tooltip title="Reset to defaults">
          <IconButton 
            onClick={() => resetModelConfig(selectedGeminiModel)}
            size="small"
            sx={{
              color: 'rgba(255,255,255,0.7)',
              '&:hover': {
                color: '#fff',
                bgcolor: 'rgba(255,255,255,0.1)'
              }
            }}
          >
            <RestoreIcon sx={{ fontSize: '1.1rem' }} />
          </IconButton>
        </Tooltip>
      </Box>

      {/* System Prompt Section */}
      <Box sx={{ bgcolor: '#141414', p: 2, borderRadius: 1 }}>
        <Typography sx={{ mb: 2, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
          System Prompt
        </Typography>
        <Box
          component="textarea"
          value={activeConfig.systemPrompt}
          onChange={handleSystemPromptChange}
          placeholder="Enter a system prompt to define the AI's behavior..."
          sx={{
            width: '100%',
            minHeight: '100px',
            bgcolor: '#0a0a0a',
            border: '1px solid rgba(255,255,255,0.2)',
            borderRadius: '4px',
            color: '#fff',
            fontSize: '0.9rem',
            p: 1.5,
            resize: 'vertical',
            fontFamily: 'inherit',
            '&:focus': {
              outline: 'none',
              borderColor: '#2196f3'
            },
            '&::placeholder': {
              color: 'rgba(255,255,255,0.5)'
            }
          }}
        />
      </Box>

      {/* Generation Settings Section */}
      <Box sx={{ bgcolor: '#141414', p: 2, borderRadius: 1 }}>
        <Typography sx={{ mb: 2, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
          Generation Settings
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
          <Box>
            <Typography sx={{ mb: 1, color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem' }}>
              Temperature ({activeConfig.temperature})
            </Typography>
            <Slider
              value={activeConfig.temperature}
              onChange={handleSliderChange('temperature')}
              min={0}
              max={1}
              step={0.1}
              sx={{
                color: '#2196f3',
                '& .MuiSlider-thumb': {
                  width: 14,
                  height: 14,
                  '&:hover, &.Mui-focusVisible': {
                    boxShadow: '0 0 0 8px rgba(33, 150, 243, 0.16)'
                  }
                }
              }}
            />
          </Box>

          <Box>
            <Typography sx={{ mb: 1, color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem' }}>
              Top P ({activeConfig.topP})
            </Typography>
            <Slider
              value={activeConfig.topP}
              onChange={handleSliderChange('topP')}
              min={0}
              max={1}
              step={0.05}
              sx={{ color: '#2196f3' }}
            />
          </Box>

          <Box>
            <Typography sx={{ mb: 1, color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem' }}>
              Top K ({activeConfig.topK})
            </Typography>
            <Slider
              value={activeConfig.topK}
              onChange={handleSliderChange('topK')}
              min={1}
              max={40}
              sx={{ color: '#2196f3' }}
            />
          </Box>
        </Box>
      </Box>

      <Box sx={{ bgcolor: '#141414', p: 2, borderRadius: 1 }}>
        <Typography sx={{ mb: 2, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
          Safety Settings
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {Object.entries(activeConfig.safetySettings).map(([key, value]) => (
            <Box key={key}>
              <Typography sx={{ mb: 1, color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem' }}>
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </Typography>
              <Select
                value={value}
                onChange={handleSafetyChange(key)}
                fullWidth
                size="small"
                sx={{
                  bgcolor: '#0a0a0a',
                  color: '#fff',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255,255,255,0.2)'
                  },
                  '&:hover .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255,255,255,0.3)'
                  },
                  '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                    borderColor: '#2196f3'
                  }
                }}
              >
                <MenuItem value="BLOCK_NONE">Block None</MenuItem>
                <MenuItem value="BLOCK_LOW_AND_ABOVE">Block Low & Above</MenuItem>
                <MenuItem value="BLOCK_MEDIUM_AND_ABOVE">Block Medium & Above</MenuItem>
                <MenuItem value="BLOCK_HIGH_AND_ABOVE">Block High & Above</MenuItem>
              </Select>
            </Box>
          ))}
        </Box>
      </Box>

      <Box sx={{ bgcolor: '#141414', p: 2, borderRadius: 1 }}>
        <Typography sx={{ mb: 2, color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
          Advanced Features
        </Typography>
        
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {modelCapabilities?.jsonMode && (
            <FormControlLabel
              control={
                <Switch
                  checked={activeConfig.useJsonMode}
                  onChange={handleSwitchChange('useJsonMode')}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#2196f3'
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#2196f3'
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem' }}>
                  JSON Mode
                </Typography>
              }
            />
          )}
          
          {modelCapabilities?.structuredOutput && (
            <FormControlLabel
              control={
                <Switch
                  checked={activeConfig.useStructuredOutput}
                  onChange={handleSwitchChange('useStructuredOutput')}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#2196f3'
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#2196f3'
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem' }}>
                  Structured Output
                </Typography>
              }
            />
          )}
          
          {modelCapabilities?.functionCalling && (
            <FormControlLabel
              control={
                <Switch
                  checked={activeConfig.useFunctionCalling}
                  onChange={handleSwitchChange('useFunctionCalling')}
                  sx={{
                    '& .MuiSwitch-switchBase.Mui-checked': {
                      color: '#2196f3'
                    },
                    '& .MuiSwitch-switchBase.Mui-checked + .MuiSwitch-track': {
                      backgroundColor: '#2196f3'
                    }
                  }}
                />
              }
              label={
                <Typography sx={{ color: 'rgba(255,255,255,0.9)', fontSize: '0.85rem' }}>
                  Function Calling
                </Typography>
              }
            />
          )}
        </Box>
      </Box>
    </Box>
  );
};

const SettingsDrawer = ({
  open,
  onClose,
  error,
  activeModelType,
  localServerUrl,
  isServerUrlValid,
  handleServerUrlChange,
  localModels,
  selectedLocalModel,
  selectedGeminiModel,
  handleModelSelect,
  loading,
  handleRefreshModels,
  GEMINI_MODELS,
  activeConfig,
  updateModelConfig,
  resetModelConfig
}) => {
  const [selectedSection, setSelectedSection] = useState('models');
  const [modelMenuAnchor, setModelMenuAnchor] = useState(null);
  const [modelType, setModelType] = useState(null);

  const selectedModelCapabilities = GEMINI_MODELS.find(
    m => m.id === selectedGeminiModel
  )?.capabilities;

  const handleModelClick = (type) => (event) => {
    setModelType(type);
    setModelMenuAnchor(event.currentTarget);
  };

  const handleModelMenuClose = () => {
    setModelMenuAnchor(null);
    setModelType(null);
  };

  const handleUrlChange = (e) => {
    const newUrl = e.target.value;
    handleServerUrlChange(newUrl);
    handleRefreshModels();
  };

  const handleRefresh = () => {
    handleRefreshModels();
  };

  const renderContent = () => {
    switch (selectedSection) {
      case 'general':
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ 
              fontSize: '1.1rem', 
              mb: 3,
              fontWeight: 600,
              color: '#fff'
            }}>
              General
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <Box>
                <Typography variant="subtitle2" sx={{ 
                  mb: 1.5, 
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '0.95rem',
                  fontWeight: 600
                }}>
                  Language
                </Typography>
                <Typography variant="body2" sx={{ 
                  fontSize: '0.9rem',
                  color: 'rgba(255,255,255,0.7)',
                  lineHeight: 1.6
                }}>
                  Select your preferred language. If your desired language is unavailable, you can contribute translations.
                </Typography>
              </Box>
            </Box>
          </Box>
        );
      case 'models':
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ 
              fontSize: '1.1rem', 
              mb: 3,
              fontWeight: 600,
              color: '#fff'
            }}>
              Models
            </Typography>
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
              {/* LM Studio Section */}
              <Box>
                <Typography variant="subtitle2" sx={{ 
                  mb: 2, 
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '0.95rem',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between'
                }}>
                  LM Studio
                  <Tooltip title="Refresh Models" placement="top">
                    <IconButton
                      onClick={handleRefresh}
                      size="small"
                      sx={{
                        color: 'rgba(255,255,255,0.7)',
                        '&:hover': {
                          color: '#fff',
                          bgcolor: 'rgba(255,255,255,0.1)'
                        }
                      }}
                    >
                      <RefreshIcon 
                        sx={{ 
                          fontSize: '1.1rem',
                          animation: loading ? 'spin 1s linear infinite' : 'none',
                          '@keyframes spin': {
                            '0%': {
                              transform: 'rotate(0deg)',
                            },
                            '100%': {
                              transform: 'rotate(360deg)',
                            },
                          },
                        }} 
                      />
                    </IconButton>
                  </Tooltip>
                </Typography>
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: 2,
                  bgcolor: '#141414',
                  borderRadius: 1,
                  p: 2
                }}>
                  <Box sx={{ 
                    display: 'flex', 
                    gap: 1.5, 
                    alignItems: 'center',
                    position: 'relative'
                  }}>
                    <Box
                      component="input"
                      type="text"
                      value={localServerUrl}
                      onChange={handleUrlChange}
                      placeholder="http://127.0.0.1:1234/v1"
                      sx={{
                        flex: 1,
                        height: '36px',
                        bgcolor: '#0a0a0a',
                        border: `1px solid ${isServerUrlValid ? 'rgba(255,255,255,0.2)' : '#ff4444'}`,
                        borderRadius: '4px',
                        color: '#fff',
                        fontSize: '0.9rem',
                        px: 1.5,
                        outline: 'none',
                        '&:focus': {
                          borderColor: isServerUrlValid ? '#2196f3' : '#ff4444'
                        },
                        '&::placeholder': {
                          color: 'rgba(255,255,255,0.5)'
                        }
                      }}
                    />
                    <Button
                      onClick={handleModelClick(MODEL_TYPES.LOCAL)}
                      disabled={!isServerUrlValid || localModels.length === 0}
                      sx={{ 
                        height: '36px',
                        minWidth: '120px',
                        bgcolor: 'rgba(255,255,255,0.08)',
                        color: 'white',
                        fontSize: '0.85rem',
                        border: 'none',
                        borderRadius: '4px',
                        textTransform: 'none',
                        '&:hover': {
                          bgcolor: 'rgba(255,255,255,0.15)'
                        },
                        '&.Mui-disabled': {
                          bgcolor: 'rgba(255,255,255,0.03)',
                          color: 'rgba(255,255,255,0.3)'
                        }
                      }}
                    >
                      {!isServerUrlValid ? 'Invalid URL' : localModels.length === 0 ? 'No Models Found' : 'Select Model'}
                    </Button>
                  </Box>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1.5,
                    py: 0.5
                  }}>
                    <Box 
                      component="span" 
                      sx={{ 
                        width: 6,
                        height: 6,
                        borderRadius: '50%',
                        bgcolor: activeModelType === MODEL_TYPES.LOCAL ? '#2196f3' : 'grey.500',
                        transition: 'background-color 0.2s'
                      }}
                    />
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        color: activeModelType === MODEL_TYPES.LOCAL ? '#fff' : 'rgba(255,255,255,0.5)',
                        fontSize: '0.9rem',
                        transition: 'color 0.2s'
                      }}
                    >
                      {activeModelType === MODEL_TYPES.LOCAL && selectedLocalModel ? 
                        localModels.find(m => m.id === selectedLocalModel)?.name || 'No model selected' : 
                        loading ? 'Detecting models...' : 'No model selected'
                      }
                    </Typography>
                  </Box>
                </Box>
              </Box>

              {/* Gemini Section */}
              <Box>
                <Typography variant="subtitle2" sx={{ 
                  mb: 2, 
                  color: 'rgba(255,255,255,0.9)',
                  fontSize: '0.95rem',
                  fontWeight: 600
                }}>
                  Gemini API
                </Typography>
                <Box sx={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: 2,
                  bgcolor: '#141414',
                  borderRadius: 1,
                  p: 2
                }}>
                  <Box sx={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: 1.5,
                    justifyContent: 'space-between'
                  }}>
                    <Box sx={{ 
                      display: 'flex', 
                      alignItems: 'center', 
                      gap: 1.5,
                      flex: 1
                    }}>
                      <Box 
                        component="span" 
                        sx={{ 
                          width: 6,
                          height: 6,
                          borderRadius: '50%',
                          bgcolor: activeModelType === MODEL_TYPES.GEMINI ? '#2196f3' : 'grey.500',
                          transition: 'background-color 0.2s'
                        }}
                      />
                      <Typography 
                        variant="body2" 
                        sx={{ 
                          color: activeModelType === MODEL_TYPES.GEMINI ? '#fff' : 'rgba(255,255,255,0.5)',
                          fontSize: '0.9rem',
                          transition: 'color 0.2s'
                        }}
                      >
                        {activeModelType === MODEL_TYPES.GEMINI && selectedGeminiModel ? 
                          GEMINI_MODELS.find(m => m.id === selectedGeminiModel)?.name :
                          'No model selected'
                        }
                      </Typography>
                    </Box>
                    <Button
                      onClick={handleModelClick(MODEL_TYPES.GEMINI)}
                      sx={{ 
                        height: '36px',
                        minWidth: '120px',
                        bgcolor: 'rgba(255,255,255,0.08)',
                        color: 'white',
                        fontSize: '0.85rem',
                        border: 'none',
                        borderRadius: '4px',
                        textTransform: 'none',
                        '&:hover': {
                          bgcolor: 'rgba(255,255,255,0.15)'
                        }
                      }}
                    >
                      Select Model
                    </Button>
                  </Box>
                </Box>
              </Box>
            </Box>
          </Box>
        );
      case 'advanced':
        return (
          <Box sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ 
              fontSize: '1.1rem', 
              mb: 3,
              fontWeight: 600,
              color: '#fff'
            }}>
              Advanced Settings
            </Typography>
            
            {activeModelType === MODEL_TYPES.GEMINI ? (
              <AdvancedModelConfig
                activeConfig={activeConfig}
                updateModelConfig={updateModelConfig}
                resetModelConfig={resetModelConfig}
                selectedGeminiModel={selectedGeminiModel}
                modelCapabilities={selectedModelCapabilities}
              />
            ) : (
              <Typography sx={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.9rem' }}>
                Advanced settings are only available for Gemini models
              </Typography>
            )}
          </Box>
        );
      default:
        return null;
    }
  };

  return (
    <>
      <Dialog
        open={open}
        onClose={onClose}
        TransitionComponent={Fade}
        PaperProps={{
          sx: {
            bgcolor: '#0f0f0f',
            color: 'white',
            width: '580px',
            height: '420px',
            borderRadius: '0',
            clipPath: 'polygon(12px 0, 100% 0, 100% 100%, 0 100%, 0 12px)',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              width: '12px',
              height: '12px',
              background: '#0f0f0f',
              clipPath: 'polygon(0 0, 100% 100%, 0 100%)'
            }
          }
        }}
      >
        <Box sx={{ 
          display: 'flex',
          height: '100%'
        }}>
          {/* Section List */}
          <List sx={{ 
            width: 64,
            bgcolor: '#141414',
            py: 1.5,
            borderRight: '1px solid rgba(255,255,255,0.1)'
          }}>
            <ListItemButton 
              selected={selectedSection === 'general'}
              onClick={() => setSelectedSection('general')}
              sx={{
                minHeight: 40,
                justifyContent: 'center',
                '&.Mui-selected': {
                  bgcolor: 'rgba(255,255,255,0.08)'
                },
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.12)'
                }
              }}
            >
              <Tooltip title="General" placement="right">
                <HomeIcon sx={{ 
                  fontSize: '1.3rem', 
                  color: selectedSection === 'general' ? '#2196f3' : 'rgba(255,255,255,0.8)',
                  transition: 'color 0.2s'
                }} />
              </Tooltip>
            </ListItemButton>
            <ListItemButton 
              selected={selectedSection === 'models'}
              onClick={() => setSelectedSection('models')}
              sx={{
                minHeight: 40,
                justifyContent: 'center',
                '&.Mui-selected': {
                  bgcolor: 'rgba(255,255,255,0.08)'
                },
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.12)'
                }
              }}
            >
              <Tooltip title="Models" placement="right">
                <SmartToyIcon sx={{ 
                  fontSize: '1.3rem', 
                  color: selectedSection === 'models' ? '#2196f3' : 'rgba(255,255,255,0.8)',
                  transition: 'color 0.2s'
                }} />
              </Tooltip>
            </ListItemButton>
            <ListItemButton 
              selected={selectedSection === 'advanced'}
              onClick={() => setSelectedSection('advanced')}
              sx={{
                minHeight: 40,
                justifyContent: 'center',
                '&.Mui-selected': {
                  bgcolor: 'rgba(255,255,255,0.08)'
                },
                '&:hover': {
                  bgcolor: 'rgba(255,255,255,0.12)'
                }
              }}
            >
              <Tooltip title="Advanced Settings" placement="right">
                <TuneIcon sx={{ 
                  fontSize: '1.3rem', 
                  color: selectedSection === 'advanced' ? '#2196f3' : 'rgba(255,255,255,0.8)',
                  transition: 'color 0.2s'
                }} />
              </Tooltip>
            </ListItemButton>
          </List>

          {/* Content */}
          <Box sx={{ 
            flex: 1,
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Header */}
            <Box sx={{ 
              display: 'flex', 
              alignItems: 'center', 
              p: 2,
              borderBottom: '1px solid rgba(255,255,255,0.1)'
            }}>
              <Typography variant="subtitle1" sx={{ 
                fontSize: '1rem', 
                fontWeight: 600, 
                flex: 1, 
                ml: 1,
                color: '#fff'
              }}>
                Settings
                {error && (
                  <Typography 
                    component="span" 
                    sx={{ 
                      ml: 2,
                      color: '#ff4444',
                      fontSize: '0.9rem',
                      fontWeight: 400
                    }}
                  >
                    {error}
                  </Typography>
                )}
              </Typography>
              <IconButton 
                onClick={onClose} 
                sx={{ 
                  color: 'rgba(255,255,255,0.8)', 
                  p: 0.5,
                  '&:hover': {
                    color: '#fff',
                    bgcolor: 'rgba(255,255,255,0.08)'
                  }
                }}
              >
                <CloseIcon sx={{ fontSize: '1.2rem' }} />
              </IconButton>
            </Box>

            <Box sx={{ 
              flex: 1,
              overflow: 'auto',
              '&::-webkit-scrollbar': {
                width: '6px'
              },
              '&::-webkit-scrollbar-track': {
                background: 'transparent'
              },
              '&::-webkit-scrollbar-thumb': {
                background: '#565869',
                borderRadius: '3px',
                '&:hover': {
                  background: '#666980'
                }
              }
            }}>
              {renderContent()}
            </Box>
          </Box>
        </Box>
      </Dialog>

      {/* Model Selectors */}
      <ModelSelector
        anchorEl={modelMenuAnchor}
        open={Boolean(modelMenuAnchor) && modelType === MODEL_TYPES.LOCAL}
        onClose={handleModelMenuClose}
        models={localModels}
        selectedModel={selectedLocalModel}
        onSelect={handleModelSelect}
        type={MODEL_TYPES.LOCAL}
      />
      <ModelSelector
        anchorEl={modelMenuAnchor}
        open={Boolean(modelMenuAnchor) && modelType === MODEL_TYPES.GEMINI}
        onClose={handleModelMenuClose}
        models={GEMINI_MODELS}
        selectedModel={selectedGeminiModel}
        onSelect={handleModelSelect}
        type={MODEL_TYPES.GEMINI}
      />
    </>
  );
};

export default SettingsDrawer; 