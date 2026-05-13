# 🌐 Automated Website Builder Agent

An AI-powered CLI tool that builds complete frontend websites using natural language. Just describe what you want, and the agent generates and executes terminal commands to create the entire project — HTML, CSS, and JavaScript — automatically.

Built with **Google Gemini 2.0 Flash** and the `@google/genai` SDK.

---

## ✨ Features

- 🗣️ **Natural Language Input** — Describe the website you want in plain English
- 🤖 **AI-Powered Generation** — Uses Gemini 2.0 Flash with function calling to generate shell commands
- 🛠️ **Fully Automated** — Creates folders, writes HTML/CSS/JS files, and fixes errors automatically
- 💻 **Cross-Platform** — Detects your OS and adapts commands accordingly
- 📋 **Step-by-Step Logging** — See every command executed with real-time status (✓/✗)
- 🔄 **Agentic Loop** — Keeps iterating until the website is fully built

---

## 📸 How It Works

```
══════════════════════════════════════════════════
   🌐  AUTOMATED WEBSITE BUILDER AGENT
   ⚙️   OS: win32
══════════════════════════════════════════════════

Type your request and I'll build it using terminal commands.
Type "exit" to quit.

  🟢 Ask me anything ➜  build a calculator app

──────────────────────────────────────────────────
  🔨 Building... please wait
──────────────────────────────────────────────────

  [Step 1] ▶ mkdir calculator
  [Step 1] ✓ Done

  [Step 2] ▶ echo ^<!DOCTYPE html^> > calculator\index.html
  [Step 2] ✓ Done

  ...

──────────────────────────────────────────────────
  ✅ Done! (15 commands executed)
──────────────────────────────────────────────────
```

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v18 or higher)
- A [Google Gemini API Key](https://aistudio.google.com/apikey)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/<your-username>/automated-website-builder.git
   cd automated-website-builder
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your API key**

   Create a `.env` file in the root directory:
   ```
   GEMINI_API_KEY="your-api-key-here"
   ```

4. **Run the agent**
   ```bash
   node index.js
   ```

---

## 📁 Project Structure

```
├── index.js           # Main agent logic (Gemini API + tool execution)
├── package.json       # Dependencies and project metadata
├── .env               # API key (not committed to git)
├── .gitignore         # Ignores node_modules and .env
└── README.md          # You're reading this!
```

---

## 🧠 How It Works (Under the Hood)

1. **User Input** → You describe the website you want
2. **Gemini API** → The prompt + conversation history is sent to Gemini 2.0 Flash
3. **Function Calling** → Gemini returns a shell command via the `executeCommand` tool
4. **Execution** → The command is executed on your machine using Node.js `child_process`
5. **Feedback Loop** → The result is sent back to Gemini, which decides the next command
6. **Completion** → When Gemini has no more commands, the website is ready

```
┌─────────┐     ┌──────────────┐     ┌─────────────┐
│  User   │────▶│  Gemini API  │────▶│  Terminal    │
│  Input  │     │  (function   │     │  (executes   │
│         │◀────│   calling)   │◀────│   commands)  │
└─────────┘     └──────────────┘     └─────────────┘
```

---

## 🛡️ Security

- Your API key is stored in `.env` and **never committed** to the repository
- The `.gitignore` file excludes `.env` and `node_modules/`

> ⚠️ **Important:** Never share your `.env` file or commit it to a public repository.

---

## 📦 Dependencies

| Package | Purpose |
|---------|---------|
| `@google/genai` | Google Gemini AI SDK |
| `readline-sync` | Synchronous terminal input |
| `dotenv` | Load environment variables from `.env` |
| `child_process` | Execute shell commands |

---

## 📝 Example Prompts

- `"build a calculator app"`
- `"create a todo list with local storage"`
- `"make a portfolio website with dark theme"`
- `"build a landing page for a coffee shop"`

---

## 📄 License

This project is licensed under the ISC License.
