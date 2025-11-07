# 🚀 AI-Powered Release Note Generator CLI

The **AI-Powered Release Note Generator** is a command-line tool that leverages Large Language Models (LLMs) to automatically generate comprehensive release notes from your Git commit history. Say goodbye to manually crafting release notes and let AI do the heavy lifting! 🎯

### ✨ Key Features

- 🤖 **AI-Powered**: Supports multiple LLM providers (OpenAI GPT-4, Anthropic Claude 3, Google Gemini)
- 📊 **Structured Output**: Generates both JSON and Markdown formatted release notes
- 🔍 **Git Integration**: Automatically analyzes commit history from any date range
- 🎨 **Beautiful CLI**: Interactive prompts with colorful output using Figlet and Chalk
- 📝 **Smart Categorization**: Automatically categorizes commits into bug fixes, new features, and other updates
- 🔒 **Secure**: API keys are handled securely during runtime
- 📅 **Date-Based Filtering**: Generate release notes for specific time periods

## 🛠️ Tech Stack

- **Language**: TypeScript 5.9.3
- **Runtime**: Node.js
- **Git Integration**: simple-git
- **CLI Framework**: prompts
- **LLM Integration**: LangChain (OpenAI, Anthropic, Google Gemini)
- **Styling**: Chalk, Figlet
- **Code Quality**: Prettier, Husky, lint-staged

## 📋 Prerequisites

Before you begin, ensure you have:

- ✅ Node.js (v16 or higher)
- ✅ npm or yarn package manager
- ✅ A Git repository
- ✅ API key from at least one LLM provider:
  - [OpenAI API Key](https://platform.openai.com/api-keys)
  - [Anthropic API Key](https://console.anthropic.com/)
  - [Google AI API Key](https://ai.google.dev/)

## 🚀 Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd release-note-cli
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Prepare the project**
   ```bash
   npm run prepare
   ```

## 💻 Usage

### Running the CLI

Start the application using:

```bash
npm start
```

### 🎮 Interactive Workflow

The CLI will guide you through an interactive process:

1. **📂 Repository Path**: Enter the path to your Git repository (defaults to current directory)
2. **📅 Date Selection**: Specify the start date (year, month, day) for commit history analysis
3. **🤖 LLM Selection**: Choose your preferred AI model:
   - OpenAI GPT-4
   - Anthropic Claude 3
   - Google Gemini
4. **🔑 API Key**: Enter your API key for the selected LLM
5. **⏳ Generation**: Wait while AI processes your commits
6. **✅ Output**: Release notes are saved in the `result/` folder

### 📤 Output

The tool generates two files in the `result/` directory:

1. **`commits.json`**: Structured JSON containing categorized commits by date

   ```json
   [
     {
       "date": "2025-11-07",
       "bugFix": ["Fixed authentication bug"],
       "newFeatures": ["Added CLI tool for repository management"],
       "other": ["Updated dependencies"]
     }
   ]
   ```

2. **`release-note.md`**: Beautiful Markdown release notes with emojis

   ```markdown
   ### Release Notes - 2025-11-07

   - 🎉 **New Features**
     - Added CLI tool for repository management

   - 🐞 **Bug Fixes**
     - Fixed authentication bug

   - 📌 **Other Updates**
     - Updated dependencies
   ```

## 📁 Project Structure

```
release-note-cli/
├── src/
│   ├── index.ts       # Main entry point
│   ├── cli.ts         # CLI prompts and UI
│   ├── git.ts         # Git repository operations
│   └── llm.ts         # LLM integration logic
├── result/            # Generated release notes (created after first run)
├── .husky/            # Git hooks configuration
├── package.json       # Project dependencies
├── tsconfig.json      # TypeScript configuration
├── .prettierrc        # Code formatting rules
└── PRD.md            # Product requirements document
```

## 🔧 Available Scripts

| Script           | Description                  |
| ---------------- | ---------------------------- |
| `npm start`      | 🚀 Run the CLI application   |
| `npm run format` | 🎨 Format code with Prettier |

## 🎯 How It Works

1. **📥 Input Collection**: Gathers repository path, date range, and LLM preferences
2. **🔍 Git Analysis**: Fetches all commit messages since the specified date
3. **🤖 AI Processing**: Sends commits to the selected LLM with structured prompts
4. **📝 Categorization**: AI categorizes commits into bug fixes, features, and other changes
5. **✍️ Refinement**: AI refines and combines similar commits for clarity
6. **💾 Output Generation**: Creates both JSON and Markdown formatted release notes

## 🔒 Security Notes

- 🔐 API keys are requested at runtime and not stored persistently
- 🚫 Never commit API keys to version control
- ✅ The `.gitignore` file excludes sensitive files

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. 🍴 Fork the repository
2. 🌿 Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. 💾 Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. 📤 Push to the branch (`git push origin feature/AmazingFeature`)
5. 🎉 Open a Pull Request

### Code Quality

The project uses:

- ✨ **Prettier** for code formatting
- 🐶 **Husky** for pre-commit hooks
- 🧹 **lint-staged** for staged files formatting
