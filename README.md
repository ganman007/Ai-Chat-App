# 🤖 AI Chat App

A ChatGPT/Gemini-style AI chatbot powered by my own fine-tuned **Qwen3 4B** language model, built with **React.js** and **HuggingFace API**.

> ⚠️ **Note:** This project is in early stage and actively being developed!

---

## 🎬 Demo

https://github.com/user-attachments/assets/8fdbb054-8acd-4294-940b-92287c9001ad

---

## ✨ Features

- 💬 Real-time AI chat interface
- 🤖 Powered by my own fine-tuned **Qwen3 4B** model
- 🎨 Clean dark theme UI
- 📱 Responsive design
- ⚡ Fast async API calls
- 🧠 AI knows who trained it — **Ganesh finetuned me!**

---

## 🛠️ Tech Stack

| Technology | Usage |
|-----------|-------|
| React.js | Frontend UI |
| CSS | Styling & Dark Theme |
| HuggingFace API | AI Model Inference |
| Qwen3 4B (Fine-tuned) | AI Brain |
| Vite | Build Tool |

---

## 🤖 About the Model

This app uses my own fine-tuned version of **Qwen3 4B** model:

- **Base Model:** Qwen3 4B by Alibaba
- **Fine-tuned by:** Ganesh RV
- **Training Tool:** Unsloth
- **Hosted on:** HuggingFace
- **Model Link:** [10Aizen01/ganesh-qwen3-4b](https://huggingface.co/10Aizen01/ganesh-qwen3-4b)

---

## 🚀 Getting Started

### Prerequisites
- Node.js installed
- HuggingFace account & API token

### Installation

**1. Clone the repository:**
```bash
git clone https://github.com/ganman007/Ai-Chat-App.git
cd Ai-Chat-App
```

**2. Install dependencies:**
```bash
npm install
```

**3. Add your HuggingFace API token:**

Open `src/Homepage.jsx` and replace:
```js
'Authorization': 'Bearer YOUR_HF_TOKEN_HERE'
```
with your actual token from 👉 [huggingface.co/settings/tokens](https://huggingface.co/settings/tokens)

**4. Run the app:**
```bash
npm run dev
```

**5. Open in browser:**
```
http://localhost:5173
```

---

## 📁 Project Structure

```
AI-Chat-App/
├── src/
│   ├── Homepage.jsx    # Main chat component
│   ├── Homepage.css    # Styling
│   ├── App.jsx         # Root component
│   └── main.jsx        # Entry point
├── public/
├── package.json
└── README.md
```

---

## 🔮 Upcoming Features

- [ ] Python Flask backend for secure API calls
- [ ] Chat history saving
- [ ] Loading spinner while AI thinks
- [ ] Mobile responsive improvements
- [ ] Multiple AI model support
- [ ] User authentication

---

## 👨‍💻 Developer

**Ganesh RV**
- 🐙 GitHub: [@ganman007](https://github.com/ganman007)
- 🤗 HuggingFace: [10Aizen01](https://huggingface.co/10Aizen01)
- 💼 LinkedIn: [ganesh-rv](https://www.linkedin.com/in/ganesh-rv-8491a6313/)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

⭐ **If you like this project, give it a star!** ⭐
