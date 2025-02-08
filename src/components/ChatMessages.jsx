import { Box, Typography, IconButton, Tooltip } from '@mui/material';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CheckIcon from '@mui/icons-material/Check';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import hljs from 'highlight.js/lib/core';
import python from 'highlight.js/lib/languages/python';
import javascript from 'highlight.js/lib/languages/javascript';
import typescript from 'highlight.js/lib/languages/typescript';
import bash from 'highlight.js/lib/languages/bash';
import java from 'highlight.js/lib/languages/java';
import cpp from 'highlight.js/lib/languages/cpp';
import csharp from 'highlight.js/lib/languages/csharp';
import php from 'highlight.js/lib/languages/php';
import ruby from 'highlight.js/lib/languages/ruby';
import swift from 'highlight.js/lib/languages/swift';
import kotlin from 'highlight.js/lib/languages/kotlin';
import go from 'highlight.js/lib/languages/go';
import rust from 'highlight.js/lib/languages/rust';
import sql from 'highlight.js/lib/languages/sql';
import xml from 'highlight.js/lib/languages/xml';
import css from 'highlight.js/lib/languages/css';
import scss from 'highlight.js/lib/languages/scss';
import yaml from 'highlight.js/lib/languages/yaml';
import json from 'highlight.js/lib/languages/json';
import markdown from 'highlight.js/lib/languages/markdown';
import { useEffect, useState } from 'react';

// Register all languages
hljs.registerLanguage('python', python);
hljs.registerLanguage('javascript', javascript);
hljs.registerLanguage('typescript', typescript);
hljs.registerLanguage('bash', bash);
hljs.registerLanguage('java', java);
hljs.registerLanguage('cpp', cpp);
hljs.registerLanguage('csharp', csharp);
hljs.registerLanguage('php', php);
hljs.registerLanguage('ruby', ruby);
hljs.registerLanguage('swift', swift);
hljs.registerLanguage('kotlin', kotlin);
hljs.registerLanguage('go', go);
hljs.registerLanguage('rust', rust);
hljs.registerLanguage('sql', sql);
hljs.registerLanguage('xml', xml);
hljs.registerLanguage('css', css);
hljs.registerLanguage('scss', scss);
hljs.registerLanguage('yaml', yaml);
hljs.registerLanguage('json', json);
hljs.registerLanguage('markdown', markdown);
hljs.registerLanguage('html', xml);

// VS Code style dark theme colors - Hadou les couleurs dial VS Code Dark+
const codeStyles = {
  '.hljs': {
    color: '#d4d4d4',  // Lون l'base dial text
    background: 'transparent',
  },
  '.hljs-keyword': {
    color: '#569cd6'  // Lون dial keywords (if, const, function, etc)
  },
  '.hljs-built_in': {
    color: '#4ec9b0'  // Built-in functions (console, Math, etc)
  },
  '.hljs-type': {
    color: '#4ec9b0'  // Types (string, number, etc)
  },
  '.hljs-literal': {
    color: '#569cd6'  // Constants (true, false, null)
  },
  '.hljs-number': {
    color: '#b5cea8'  // Numbers (123, 0.5, etc)
  },
  '.hljs-regexp': {
    color: '#d16969'  // Regular expressions
  },
  '.hljs-string': {
    color: '#ce9178'  // Strings ("hello", 'world')
  },
  '.hljs-subst': {
    color: '#d4d4d4'  // Substitutions ${variable}
  },
  '.hljs-symbol': {
    color: '#d4d4d4'  // Symbols
  },
  '.hljs-class': {
    color: '#4ec9b0'  // Class names
  },
  '.hljs-function': {
    color: '#dcdcaa'  // Function names
  },
  '.hljs-title': {
    color: '#dcdcaa'  // Titles/names
  },
  '.hljs-params': {
    color: '#9cdcfe'  // Parameters
  },
  '.hljs-comment': {
    color: '#6a9955'  // Comments
  },
  '.hljs-doctag': {
    color: '#608b4e'  // Doc comments
  },
  '.hljs-meta': {
    color: '#569cd6'  // Meta information
  },
  '.hljs-meta-keyword': {
    color: '#569cd6'  // Meta keywords
  },
  '.hljs-meta-string': {
    color: '#ce9178'  // Meta strings
  },
  '.hljs-section': {
    color: '#dcdcaa'  // Sections
  },
  '.hljs-tag': {
    color: '#569cd6'  // Tags
  },
  '.hljs-name': {
    color: '#569cd6'  // Tag names
  },
  '.hljs-attr': {
    color: '#9cdcfe'  // Attributes
  },
  '.hljs-attribute': {
    color: '#9cdcfe'  // HTML/XML attributes
  },
  '.hljs-variable': {
    color: '#9cdcfe'  // Variables
  },
  '.hljs-template-variable': {
    color: '#9cdcfe'  // Template variables
  },
  '.hljs-addition': {
    color: '#6a9955',  // Git addition
    backgroundColor: 'rgba(155, 185, 85, 0.2)'
  },
  '.hljs-deletion': {
    color: '#ce9178',  // Git deletion
    backgroundColor: 'rgba(255, 0, 0, 0.2)'
  },
  '.hljs-emphasis': {
    fontStyle: 'italic'  // Emphasis
  },
  '.hljs-strong': {
    fontWeight: 'bold'  // Strong
  },
  '.hljs-link': {
    color: '#9cdcfe',  // Links
    textDecoration: 'underline'
  },
  '.hljs-quote': {
    color: '#6a9955',  // Quotes
    fontStyle: 'italic'
  },
  '.hljs-selector-tag': {
    color: '#d7ba7d'  // CSS selector tags
  },
  '.hljs-selector-id': {
    color: '#d7ba7d'  // CSS ID selectors
  },
  '.hljs-selector-class': {
    color: '#d7ba7d'  // CSS class selectors
  },
  '.hljs-selector-attr': {
    color: '#9cdcfe'  // CSS attribute selectors
  },
  '.hljs-selector-pseudo': {
    color: '#d7ba7d'  // CSS pseudo selectors
  },
  '.hljs-template-tag': {
    color: '#569cd6'  // Template tags
  },
  '.hljs-diff': {
    color: '#d4d4d4'  // Diff
  }
};

const commonMessageStyles = {
  color: 'rgba(236, 236, 241, 0.87)',
  fontSize: '0.9375rem',
  fontWeight: 400,
  letterSpacing: '0.015em',
  lineHeight: 1.6,
  wordBreak: 'break-word',
  borderRadius: '12px',
  padding: '12px 16px',
  boxShadow: '0 2px 6px rgba(0,0,0,0.1)',
  transition: 'all 0.2s ease',
  fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Oxygen, Ubuntu, Cantarell, sans-serif',
  '& p': {
    margin: '0.75em 0',
    fontWeight: 400,
    '&:first-of-type': {
      marginTop: 0
    },
    '&:last-of-type': {
      marginBottom: 0
    }
  },
  '& ul, & ol': {
    marginLeft: '1.2em',
    marginTop: '0.75em',
    marginBottom: '0.75em',
    fontWeight: 400,
    paddingLeft: '0.8em',
    color: 'rgba(236, 236, 241, 0.87)'
  },
  '& li': {
    margin: '0.5em 0',
    fontWeight: 400,
    paddingLeft: '0.4em',
    position: 'relative',
  },
  '& blockquote': {
    borderLeft: '4px solid rgba(255, 255, 255, 0.2)',
    margin: '1em 0',
    padding: '0.6em 1.2em',
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: '0 8px 8px 0',
    fontWeight: 400,
    color: 'rgba(236, 236, 241, 0.8)',
    fontStyle: 'italic',
    position: 'relative'
  },
  '& a': {
    color: 'rgba(236, 236, 241, 0.9)',
    textDecoration: 'none',
    fontWeight: 500,
    opacity: 0.9,
    transition: 'all 0.2s ease',
    borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
    '&:hover': {
      opacity: 1,
      borderBottom: '1px solid rgba(255, 255, 255, 0.4)',
      backgroundColor: 'rgba(255, 255, 255, 0.05)'
    }
  },
  '& table': {
    borderCollapse: 'separate',
    borderSpacing: 0,
    margin: '1.5em 0',
    width: '100%',
    fontWeight: 400,
    fontSize: '0.875em',
    borderRadius: '8px',
    overflow: 'hidden',
    border: '1px solid rgba(255,255,255,0.05)'
  },
  '& th': {
    backgroundColor: 'rgba(255,255,255,0.05)',
    fontWeight: 500,
    padding: '0.8em 1em',
    borderBottom: '2px solid rgba(255,255,255,0.1)',
    color: 'rgba(236, 236, 241, 0.95)',
    textAlign: 'left'
  },
  '& td': {
    padding: '0.8em 1em',
    borderBottom: '1px solid rgba(255,255,255,0.05)',
    color: 'rgba(236, 236, 241, 0.87)'
  },
  '& tr:last-child td': {
    borderBottom: 'none'
  },
  '& strong': {
    fontWeight: 600,
    color: 'rgba(236, 236, 241, 0.95)',
    letterSpacing: '0.01em'
  },
  '& h1, & h2, & h3, & h4, & h5, & h6': {
    fontWeight: 600,
    letterSpacing: '-0.02em',
    color: 'rgba(236, 236, 241, 1)',
    lineHeight: 1.3,
    '&:first-of-type': {
      marginTop: 0
    }
  },
  '& h1': { 
    fontSize: '1.5em',
    margin: '1.5em 0 0.8em',
    color: 'rgba(236, 236, 241, 1)'
  },
  '& h2': { 
    fontSize: '1.3em',
    margin: '1.4em 0 0.8em',
    color: 'rgba(236, 236, 241, 0.95)'
  },
  '& h3': { 
    fontSize: '1.15em',
    margin: '1.3em 0 0.7em',
    color: 'rgba(236, 236, 241, 0.9)'
  },
  '& h4': { 
    fontSize: '1.1em',
    margin: '1.2em 0 0.7em',
    color: 'rgba(236, 236, 241, 0.85)'
  },
  '& h5, & h6': { 
    fontSize: '1em',
    margin: '1.1em 0 0.7em',
    color: 'rgba(236, 236, 241, 0.8)'
  },

  '& code': {
    backgroundColor: '#2a2a2a',
    padding: '2px 6px',
    borderRadius: '3px',
    fontSize: '0.9em',
    fontFamily: 'Consolas, monospace',
    color: '#e4e4e4'
  }
};

const commonBoxStyles = {
  width: '100%',
  bgcolor: '#212121',
  py: 2
};

const commonInnerBoxStyles = {
  maxWidth: '48rem',
  mx: 'auto',
  px: { xs: 3, sm: 4, md: 5 },
  display: 'flex',
  alignItems: 'flex-start'
};

const CodeBlock = ({ language, value }) => {
  useEffect(() => {
    hljs.highlightAll();
  }, [value]);

  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <Box sx={{
      backgroundColor: '#1e1e1e',
      borderRadius: '6px',
      my: 2,
      overflow: 'hidden',
      ...codeStyles
    }}>
      <Box sx={{
        px: 2,
        py: 1,
        backgroundColor: '#252526',
        color: '#808080',
        fontSize: '0.85em',
        fontFamily: 'Menlo, Monaco, Consolas, monospace',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <span>{language}</span>
        <Tooltip title={copied ? "Copied!" : "Copy code"} placement="top">
          <IconButton
            onClick={handleCopy}
            size="small"
            sx={{
              color: copied ? '#4ec9b0' : '#808080',
              padding: '4px',
              '&:hover': {
                backgroundColor: 'rgba(255,255,255,0.1)',
                color: copied ? '#4ec9b0' : '#d4d4d4'
              }
            }}
          >
            {copied ? <CheckIcon sx={{ fontSize: '1rem' }} /> : <ContentCopyIcon sx={{ fontSize: '1rem' }} />}
          </IconButton>
        </Tooltip>
      </Box>
      <Box sx={{
        maxHeight: '400px',
        overflow: 'auto',
        '&::-webkit-scrollbar': {
          width: '14px',
          height: '14px'
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#424242',
          border: '3px solid #1e1e1e',
          borderRadius: '7px',
          '&:hover': {
            background: '#4f4f4f'
          }
        },
        '&::-webkit-scrollbar-track': {
          background: 'transparent'
        }
      }}>
        <pre style={{ 
          margin: 0,
          padding: '12px',
          backgroundColor: '#1e1e1e'
        }}>
          <code className={`language-${language}`} style={{
            padding: 0,
            background: 'transparent',
            fontSize: '0.9em',
            fontFamily: 'Menlo, Monaco, Consolas, monospace',
            whiteSpace: 'pre-wrap',
            wordWrap: 'break-word',
            wordBreak: 'break-all',
            overflowWrap: 'break-word',
            color: '#d4d4d4',
            maxWidth: '100%',
            display: 'block'
          }}>
            {value}
          </code>
        </pre>
      </Box>
    </Box>
  );
};

const Message = ({ message }) => {
  const MarkdownComponents = {
    code({ node, inline, className, children, ...props }) {
      const match = /language-(\w+)/.exec(className || '');
      return !inline && match ? (
        <CodeBlock
          language={match[1]}
          value={String(children).replace(/\n$/, '')}
        />
      ) : (
        <code className={className} {...props} style={{
          backgroundColor: '#2d2d2d',
          padding: '0.2em 0.4em',
          borderRadius: '3px',
          fontSize: '0.9em',
          fontFamily: 'Menlo, Monaco, Consolas, monospace',
          color: '#e4e4e4'
        }}>
          {children}
        </code>
      );
    }
  };

  if (message.sender === 'bot') {
    return (
      <Box sx={commonBoxStyles}>
        <Box sx={{
          ...commonInnerBoxStyles,
          gap: 2,
          width: '100%',
          maxWidth: '48rem'
        }}>
          <Box sx={{
            width: 30,
            height: 30,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
            color: '#19c37d'
          }}>
            <SmartToyOutlinedIcon sx={{ fontSize: '1.4rem' }} />
          </Box>
          <Box sx={{
            ...commonMessageStyles,
            bgcolor: '#212121',
            width: 'auto',
            maxWidth: 'calc(100% - 50px)',
            border: '1px solid rgba(255,255,255,0.08)',
            overflowX: 'hidden',
            overflowWrap: 'break-word'
          }}>
            <ReactMarkdown 
              remarkPlugins={[remarkGfm]}
              components={MarkdownComponents}
            >
              {message.text}
            </ReactMarkdown>
          </Box>
        </Box>
      </Box>
    );
  }

  return (
    <Box sx={commonBoxStyles}>
      <Box sx={{
        ...commonInnerBoxStyles,
        gap: 3,
        justifyContent: 'flex-end',
        width: '100%',
        maxWidth: '48rem'
      }}>
        <Box sx={{
          ...commonMessageStyles,
          bgcolor: '#303030',
          width: 'fit-content',
          maxWidth: '70%',
          minWidth: '1%',
          overflowWrap: 'anywhere',
          wordBreak: 'normal',
          hyphens: 'auto',
          whiteSpace: 'pre-wrap',
          marginLeft: 'auto',
          '& pre': {
            margin: '8px 0',
            maxWidth: '100%',
            '& code': {
              whiteSpace: 'pre-wrap',
              wordBreak: 'break-word'
            }
          }
        }}>
          <ReactMarkdown 
            remarkPlugins={[remarkGfm]}
            components={MarkdownComponents}
          >
            {message.text}
          </ReactMarkdown>
        </Box>
      </Box>
    </Box>
  );
};

const WelcomeMessage = () => (
  <Box sx={{
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '60vh',
    width: '100%',
    px: 2
  }}>
    <Typography
      variant="h1"
      sx={{
        color: '#ECECF1',
        fontSize: { xs: '2rem', sm: '2.5rem' },
        fontWeight: 600,
        textAlign: 'center'
      }}
    >
      What can I help with?
    </Typography>
  </Box>
);

const ChatMessages = ({ messages, hasInteracted, messagesEndRef }) => {
  if (!hasInteracted) {
    return <WelcomeMessage />;
  }

  return (
    <Box sx={{ 
      flexGrow: 1,
      overflowY: 'auto',
      display: 'flex',
      flexDirection: 'column',
      pt: '56px',
      pb: '100px',
      bgcolor: '#212121',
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
      {messages.map((message, index) => (
        <Message key={index} message={message} />
      ))}
      <div ref={messagesEndRef} style={{ float: 'left', clear: 'both' }} />
    </Box>
  );
};

export default ChatMessages; 