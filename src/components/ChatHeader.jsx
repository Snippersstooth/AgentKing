import { Box, IconButton } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';

const ChatHeader = ({ setSettingsOpen }) => {
  return (
    <Box sx={{ 
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      height: '56px',
      bgcolor: '#212121',
      borderBottom: '1px solid rgba(255,255,255,0.1)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      px: 2,
      zIndex: 1000
    }}>
      <IconButton 
        onClick={() => setSettingsOpen(true)}
        sx={{ 
          color: '#ECECF1',
          p: 1,
          '&:hover': {
            bgcolor: 'rgba(255,255,255,0.1)'
          }
        }}
      >
        <SettingsIcon sx={{ fontSize: '1.5rem' }} />
      </IconButton>
    </Box>
  );
};

export default ChatHeader; 