# 🤖 AgentKing AI Chat Application

<div align="center">

[![GitHub license](https://img.shields.io/github/license/Snippersstooth/AgentKing)](https://github.com/Snippersstooth/AgentKing/blob/main/LICENSE)
[![GitHub stars](https://img.shields.io/github/stars/Snippersstooth/AgentKing)](https://github.com/Snippersstooth/AgentKing/stargazers)
[![GitHub issues](https://img.shields.io/github/issues/Snippersstooth/AgentKing)](https://github.com/Snippersstooth/AgentKing/issues)
[![GitHub forks](https://img.shields.io/github/forks/Snippersstooth/AgentKing)](https://github.com/Snippersstooth/AgentKing/network)

AgentKing is a powerful, unrestricted AI chat application that combines Google's cutting-edge Gemini models and local LLMs through LM Studio. Built with React, Material-UI, and a robust Node.js backend, it offers an intuitive interface with advanced AI configuration options and full user management.

[Getting Started](#getting-started) • [Features](#features) • [Installation](#installation) • [Documentation](#documentation) • [Contributing](#contributing)

![AgentKing Screenshot](screenshot.png)

</div>

## ✨ Features

### Core Capabilities
- 🌟 **Dual Model Support**
  - Latest Google Gemini Models (2.0 and 1.5 series)
  - Local LLM integration via LM Studio
  - Seamless switching between models
  - Unrestricted model responses
- 🚀 **High Performance**
  - Real-time response streaming
  - Optimized context handling
  - Efficient memory management
- 🔐 **User Management**
  - JWT-based authentication
  - User preferences persistence
  - Chat history tracking
  - Model configuration saving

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
- 🔧 **Developer Tools**
  - JSON mode for structured output
  - Function calling capabilities
  - Debugging options
  - Performance monitoring
- 💾 **Data Management**
  - Chat history persistence
  - User settings synchronization
  - Model preferences storage
  - Automatic state recovery

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:
- Node.js (v16.0.0 or higher)
- npm (v7.0.0 or higher)
- MongoDB (v4.0.0 or higher)
- LM Studio (for local models)
- Google Gemini API key

### Quick Start

1. **Clone and Install Frontend:**
```bash
git clone https://github.com/Snippersstooth/AgentKing.git
cd AgentKing
npm install --legacy-peer-deps 
```

2. **Setup Backend:**
```bash
cd server
npm install
```

3. **Configure Environment:**
```bash
# Frontend (.env)
cp .env.example .env
# Add your GEMINI_API_KEY

# Backend (server/.env)
cp .env.example .env
# Configure MongoDB and JWT settings
```

4. **Start Services:**
```bash
# Start MongoDB
mongod

# Start Backend (in server directory)
npm run dev

# Start Frontend (in root directory)
npm run dev
```

5. **Access the Application:**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## 📖 Documentation

### Backend API

#### Authentication Endpoints
```javascript
POST /api/auth/register    // Register new user
POST /api/auth/login       // Login user
GET /api/auth/me          // Get current user
PATCH /api/auth/settings  // Update user settings
```

#### Chat Endpoints
```javascript
GET /api/chats            // Get user's chats
GET /api/chats/:id        // Get single chat
POST /api/chats          // Create new chat
POST /api/chats/:id/messages  // Add message to chat
PATCH /api/chats/:id     // Update chat
DELETE /api/chats/:id    // Delete chat
```

### Model Configuration

#### Gemini Models
```javascript
{
  "model": "gemini-2.0-pro",
  "temperature": 0.7,
  "topP": 0.95,
  "topK": 40,
  "maxOutputTokens": 8192,
  "systemPrompt": "Custom instructions for the model"
}
```

#### Local Models (LM Studio)
1. **Setup:**
   - Launch LM Studio
   - Load your preferred model
   - Start the local server

2. **Connection:**
   - Default URL: \`http://localhost:1234/v1\`
   - Configurable port and endpoint
   - Automatic model detection

### System Prompts

Customize AI behavior with system prompts:

```plaintext
You are a helpful AI assistant powered by [Model Name].
Your primary goals are:
1. Provide accurate information
2. Follow user instructions precisely
3. Respect user preferences
```

## 🛠️ Development

### Project Structure

```
AgentKing/
├── src/                # Frontend source
│   ├── components/     # UI components
│   ├── hooks/         # Custom React hooks
│   ├── constants/     # Configuration constants
│   └── assets/        # Static resources
├── server/            # Backend source
│   ├── src/
│   │   ├── config/    # Server configuration
│   │   ├── models/    # Database models
│   │   ├── routes/    # API routes
│   │   ├── middleware/# Custom middleware
│   │   └── utils/     # Utility functions
│   └── logs/          # Server logs
└── public/            # Public assets
```

### Key Technologies

- **Frontend**: 
  - React 18
  - Material-UI v5
  - Vite
  - Google Generative AI SDK
  - LM Studio API

- **Backend**:
  - Node.js & Express
  - MongoDB & Mongoose
  - JWT Authentication
  - Winston Logger
  - Zod Validation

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

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Google Gemini API](https://ai.google.dev/) - Advanced language models
- [LM Studio](https://lmstudio.ai/) - Local model management
- [React](https://reactjs.org/) - UI framework
- [Material-UI](https://mui.com/) - Component library
- [MongoDB](https://www.mongodb.com/) - Database
- [Express](https://expressjs.com/) - Backend framework

## 💬 Support

Need help? We're here for you!

- 📝 [Open an issue](https://github.com/Snippersstooth/AgentKing/issues)
- 💡 [Feature requests](https://github.com/Snippersstooth/AgentKing/issues/new)
- 🤝 [Contributing guidelines](CONTRIBUTING.md)

---

<div align="center">
Made with ❤️ by the AgentKing team
</div>
