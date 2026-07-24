# AI Academic Assistant 

A privacy-first, full-stack **Retrieval-Augmented Generation (RAG)** system designed for students. This tool allows users to upload course materials (PDFs) and interact with them using a local Large Language Model.

## 🛠️ Tech Stack
- **AI Engine:** LlamaIndex (RAG Framework)
- **LLM:** Llama 3.2 (3B) via Ollama
- **Embeddings:** HuggingFace BGE-Small (Local)
- **Backend:** FastAPI (Python)
- **Frontend:** React.js + Tailwind CSS
- **Vector Store:** SimpleIndex (Persistent local storage)

## Key Features
- **Privacy-First:** No data leaves your machine. Processing is done 100% locally.
- **Context-Aware:** The AI only answers based on the uploaded PDFs, preventing "hallucinations."
- **Persistent Memory:** Once a PDF is indexed, the system remembers it for future sessions.
- **Modern UI:** Clean, light-themed academic interface designed for focus.

## 📥 Setup Instructions

### Prerequisites
1. Install [Ollama](https://ollama.com/)
2. Run `ollama pull llama3.2`

### Backend Setup
1. Navigate to `/backend`
2. Create virtual environment: `python -m venv venv`
3. Activate: `.\venv\Scripts\activate`
4. Install dependencies: `pip install -r requirements.txt` (Note: Create this file using `pip freeze > requirements.txt`)
5. Run: `python main.py`

### Frontend Setup
1. Navigate to `/frontend`
2. Install packages: `npm install`
3. Run: `npm start`
