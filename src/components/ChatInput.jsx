import { Box, Paper, TextField, IconButton, CircularProgress } from '@mui/material';
import SendIcon from '@mui/icons-material/Send';

const ChatInput = ({ 
  input, 
  setInput, 
  loading, 
  handleSend, 
  disabled 
}) => {
  return (
    <Box sx={{ 
      position: 'fixed',
      bottom: 0,
      left: 0,
      right: 0,
      p: 2,
      bgcolor: '#212121',
      borderTop: '1px solid rgba(255,255,255,0.1)',
      zIndex: 1000
    }}>
      <Box sx={{ 
        maxWidth: '768px',
        margin: '0 auto'
      }}>
        <Paper
          elevation={0}
          sx={{
            display: 'flex',
            alignItems: 'center',
            bgcolor: '#40414F',
            borderRadius: '8px',
            border: '1px solid rgba(255,255,255,0.1)'
          }}
        >
          <TextField
            fullWidth
            multiline
            maxRows={4}
            placeholder="Message ChatGPT..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            disabled={disabled}
            sx={{
              '& .MuiInputBase-root': {
                color: '#ECECF1',
                padding: '12px',
                fontSize: '1rem',
                lineHeight: 1.5,
                '&.Mui-disabled': {
                  bgcolor: 'transparent'
                }
              },
              '& .MuiOutlinedInput-notchedOutline': {
                border: 'none'
              },
              '& .MuiInputBase-input::placeholder': {
                color: '#8E8EA0',
                opacity: 1
              }
            }}
          />
          <IconButton
            onClick={handleSend}
            disabled={disabled || !input.trim()}
            sx={{ 
              m: 1,
              color: '#ECECF1',
              '&:hover': {
                bgcolor: 'rgba(255,255,255,0.1)'
              },
              '&.Mui-disabled': {
                color: '#8E8EA0'
              }
            }}
          >
            {loading ? 
              <CircularProgress size={24} sx={{ color: 'inherit' }} /> : 
              <SendIcon />
            }
          </IconButton>
        </Paper>
      </Box>
    </Box>
  );
};

export default ChatInput; 