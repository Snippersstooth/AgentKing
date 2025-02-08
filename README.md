# 🤖 AgentKing AI Chat Application

<div align="center">

[![GitHub license](https://img.shields.io/github/license/Snippersstooth/AgentKing)](https://github.com/Snippersstooth/AgentKing/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/Snippersstooth/AgentKing)](https://github.com/Snippersstooth/AgentKing/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/Snippersstooth/AgentKing)](https://github.com/Snippersstooth/AgentKing/issues)
[![GitHub forks](https://img.shields.io/github/forks/Snippersstooth/AgentKing)](https://github.com/Snippersstooth/AgentKing/network)

AgentKing is a powerful, modern AI chat application that brings together the best of both worlds - Google's cutting-edge Gemini models and local LLMs through LM Studio. Built with React and Material-UI, it offers an intuitive, beautiful interface with advanced AI configuration options.

[Getting Started](#getting-started) • [Features](#features) • [Installation](#installation) • [Documentation](#documentation) • [Contributing](#contributing)

![AgentKing Screenshot](screenshot.png)

</div>

## ✨ Features

### Core Capabilities
- 🌟 **Dual Model Support**
  - Latest Google Gemini Models (2.0 and 1.5 series)
  - Local LLM integration via LM Studio
  - Seamless switching between models
- 🚀 **High Performance**
  - Real-time response streaming
  - Optimized context handling
  - Efficient memory management

### User Interface
- 🎨 **Modern Design**
  - Sleek dark theme
  - Responsive layout
  - Intuitive controls
  - Code syntax highlighting
- 📱 **Cross-Platform**
  - Desktop-optimized interface
  - Mobile-responsive design
  - Consistent experience across devices

### Advanced Features
- ⚙️ **Customizable Model Settings**
  - Temperature fine-tuning (0.0 - 1.0)
  - Top-P and Top-K parameter control
  - Custom system prompts
  - Adjustable context window
- 🛡️ **Safety Controls**
  - Configurable content filtering
  - Multi-level safety thresholds
  - Customizable blocked topics
- 🔧 **Developer Tools**
  - JSON mode for structured output
  - Function calling capabilities
  - Debugging options
  - Performance monitoring

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- Node.js (v16.0.0 or higher)
- npm (v7.0.0 or higher)
- LM Studio (for local models)
- Google Gemini API key

### Quick Start

1. **Clone and Install:**
   \`\`\`bash
   git clone https://github.com/Snippersstooth/AgentKing.git
   cd AgentKing
   npm install
   \`\`\`

2. **Configure Environment:**
   \`\`\`bash
   cp .env.example .env
   # Edit .env with your API keys
   \`\`\`

3. **Launch:**
   \`\`\`bash
   npm run dev
   # Open http://localhost:5173
   \`\`\`

## 📖 Documentation

### Model Configuration

#### Gemini Models

\`\`\`javascript
{
  "model": "gemini-2.0-pro",
  "temperature": 0.7,
  "topP": 0.95,
  "topK": 40,
  "maxOutputTokens": 8192
}
\`\`\`

- **Temperature**: Controls creativity (0.0 = deterministic, 1.0 = creative)
- **Top-P**: Nucleus sampling parameter (lower = more focused)
- **Top-K**: Vocabulary limitation (lower = more precise)

#### Local Models (LM Studio)

1. **Setup:**
   - Launch LM Studio
   - Load your preferred model
   - Start the local server

2. **Connection:**
   - Default URL: \`http://localhost:1234/v1\`
   - Configurable port and endpoint
   - Automatic model detection

### Safety Settings

Configure content filtering across four categories:
- **Harassment**: Prevent abusive content
- **Hate Speech**: Filter discriminatory language
- **Sexual Content**: Control explicit material
- **Dangerous Content**: Block harmful instructions

Each category supports four threshold levels:
- \`BLOCK_NONE\`
- \`BLOCK_LOW_AND_ABOVE\`
- \`BLOCK_MEDIUM_AND_ABOVE\`
- \`BLOCK_HIGH_AND_ABOVE\`

### System Prompts

Customize AI behavior with system prompts:

\`\`\`
You are a helpful AI assistant powered by [Model Name].
Your primary goals are:
1. Provide accurate information
2. Maintain safety guidelines
3. Respect user preferences
\`\`\`

## 🛠️ Development

### Project Structure

\`\`\`
AgentKing/
├── src/
│   ├── components/     # UI components
│   ├── hooks/         # Custom React hooks
│   ├── constants/     # Configuration constants
│   └── assets/        # Static resources
├── public/           # Public assets
└── config/          # Configuration files
\`\`\`

### Key Technologies

- **Frontend**: React 18, Material-UI v5
- **Build Tool**: Vite
- **AI Integration**: 
  - Google Generative AI SDK
  - LM Studio API
- **State Management**: React Hooks
- **Styling**: Emotion (CSS-in-JS)

## 🤝 Contributing

We welcome contributions! Here's how you can help:

1. **Code Contributions**
   - Fork the repository
   - Create a feature branch
   - Submit a pull request

2. **Bug Reports**
   - Use the issue tracker
   - Include reproduction steps
   - Attach relevant screenshots

3. **Feature Requests**
   - Open a discussion
   - Provide use cases
   - Suggest implementations

### Development Workflow

1. **Setup:**
   \`\`\`bash
   git clone https://github.com/YourUsername/AgentKing.git
   cd AgentKing
   npm install
   \`\`\`

2. **Branch:**
   \`\`\`bash
   git checkout -b feature/YourFeature
   \`\`\`

3. **Commit:**
   \`\`\`bash
   git commit -m "feat: add amazing feature"
   \`\`\`

4. **Push:**
   \`\`\`bash
   git push origin feature/YourFeature
   \`\`\`

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Gemini API](https://ai.google.dev/) - Advanced language models
- [LM Studio](https://lmstudio.ai/) - Local model management
- [React](https://reactjs.org/) - UI framework
- [Material-UI](https://mui.com/) - Component library
- [Vite](https://vitejs.dev/) - Build tool

## 💬 Support

Need help? We're here for you!

- 📝 [Open an issue](https://github.com/Snippersstooth/AgentKing/issues)
- 💡 [Feature requests](https://github.com/Snippersstooth/AgentKing/issues/new)
- 🤝 [Contributing guidelines](CONTRIBUTING.md)

---

<div align="center">
Made with ❤️ by the AgentKing team
</div>
