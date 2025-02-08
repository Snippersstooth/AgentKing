# AgentKing AI Chat Application

AgentKing is a modern, feature-rich AI chat application that supports both local LLMs through LM Studio and Google's Gemini models. Built with React and Material-UI, it offers a sleek interface and advanced configuration options for AI interactions.

![AgentKing Screenshot](screenshot.png)

## Features

- 🤖 Dual Model Support:
  - Google Gemini Models (2.0 and 1.5 series)
  - Local LLMs through LM Studio
- ⚡ Real-time Streaming Responses
- 🎨 Beautiful Dark Theme UI
- ⚙️ Advanced Model Configuration:
  - Temperature control
  - Top-P and Top-K settings
  - Custom system prompts
  - Safety settings
- 🔄 Context Window Management
- 🛡️ Configurable Safety Settings
- 💬 Multi-Modal Chat Support
- 🔧 JSON Mode & Structured Output
- 🚀 Function Calling Capabilities

## Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v16.0.0 or higher)
- npm (v7.0.0 or higher)
- LM Studio (for local model support)
- A Google Gemini API key (for Gemini model support)

## Installation

1. Clone the repository:
\`\`\`bash
git clone https://github.com/Snippersstooth/AgentKing.git
cd AgentKing
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Create a .env file in the root directory:
\`\`\`bash
cp .env.example .env
\`\`\`

4. Add your Gemini API key to the .env file:
\`\`\`
GEMINI_API_KEY=your-gemini-api-key-here
LOCAL_SERVER_URL=http://localhost:1234/v1
\`\`\`

## Running the Application

1. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

2. Open your browser and navigate to \`http://localhost:5173\`

## Using Local Models with LM Studio

1. Download and install LM Studio
2. Load your preferred local model in LM Studio
3. Start the local server in LM Studio
4. In AgentKing, go to Settings > Models
5. Configure the Local Server URL (default: http://localhost:1234/v1)
6. Select your loaded model from the dropdown

## Using Gemini Models

1. Ensure you have a valid Gemini API key in your .env file
2. In AgentKing, go to Settings > Models
3. Select a Gemini model from the available options
4. Configure model settings in the Advanced Settings tab

## Advanced Configuration

### Model Settings
- Temperature: Controls response randomness (0.0 - 1.0)
- Top-P: Controls diversity via nucleus sampling
- Top-K: Limits vocabulary for next-token selection
- System Prompt: Sets the AI's behavior and context

### Safety Settings
- Harassment
- Hate Speech
- Sexually Explicit Content
- Dangerous Content

Each safety category can be configured with different threshold levels.

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (\`git checkout -b feature/AmazingFeature\`)
3. Commit your changes (\`git commit -m 'Add some AmazingFeature'\`)
4. Push to the branch (\`git push origin feature/AmazingFeature\`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- Google Gemini API
- LM Studio
- React
- Material-UI
- Vite

## Support

If you encounter any issues or have questions, please [open an issue](https://github.com/Snippersstooth/AgentKing/issues) on GitHub.
