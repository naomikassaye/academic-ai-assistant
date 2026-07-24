import React, { useState } from 'react';
import axios from 'axios';

function App() {
  const [file, setFile] = useState(null);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const handleUpload = async () => {
    if (!file) return alert("Please select a file first!");
    const formData = new FormData();
    formData.append("file", file);
    
    setStatus("Indexing your notes...");
    try {
      await axios.post("http://localhost:8000/upload", formData);
      setStatus("Notes processed! Ask away.");
    } catch (err) {
      setStatus("Error processing document.");
    }
  };

  const handleAsk = async () => {
    if (!question) return;
    setLoading(true);
    setAnswer("");
    try {
      const res = await axios.get(`http://localhost:8000/ask?question=${encodeURIComponent(question)}`);
      setAnswer(res.data.answer);
    } catch (err) {
      setAnswer("Could not reach the AI. Is the backend running?");
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#FFF8F9] flex flex-col items-center p-4 md:p-10 font-sans text-gray-800">
      {/* Header Area */}
      <header className="text-center mb-12">
        <div className="inline-block bg-pink-100 text-pink-600 px-4 py-1 rounded-full text-sm font-semibold mb-3 tracking-wide uppercase">
          Academic Assistant
        </div>
        <h1 className="text-4xl font-light text-gray-900 tracking-tight">
          Study <span className="font-serif italic text-pink-400">Intelligently</span>
        </h1>
        <p className="text-gray-500 mt-3 max-w-md mx-auto leading-relaxed">
          Transform your course materials into a searchable knowledge base.
        </p>
      </header>

      <main className="w-full max-w-3xl space-y-6">
        
        {/* Upload Card */}
        <section className="bg-white border border-pink-50 shadow-sm rounded-3xl p-8 transition-all hover:shadow-md">
          <h2 className="text-lg font-medium mb-4 text-pink-900">1. Prepare your materials</h2>
          <div className="flex flex-col md:flex-row items-center gap-4">
            <div className="relative w-full">
              <input 
                type="file" 
                onChange={(e) => setFile(e.target.files[0])} 
                className="w-full text-sm text-gray-500 
                file:mr-4 file:py-2.5 file:px-6 
                file:rounded-full file:border-0 
                file:text-sm file:font-medium
                file:bg-pink-50 file:text-pink-600
                hover:file:bg-pink-100 transition-colors cursor-pointer" 
              />
            </div>
            <button 
              onClick={handleUpload} 
              className="w-full md:w-auto bg-pink-400 text-white px-8 py-2.5 rounded-full font-medium hover:bg-pink-500 transition-all shadow-pink-100 shadow-lg"
            >
              Process
            </button>
          </div>
          {status && <p className="mt-4 text-xs font-medium text-pink-400 animate-pulse uppercase tracking-widest">{status}</p>}
        </section>

        {/* Chat Card */}
        <section className="bg-white border border-pink-50 shadow-sm rounded-3xl p-8 space-y-4">
          <h2 className="text-lg font-medium text-pink-900">2. Ask anything</h2>
          <textarea 
            rows="3"
            placeholder="What is the difference between fork() and exec()?"
            className="w-full border-0 bg-gray-50 rounded-2xl p-5 focus:ring-2 focus:ring-pink-200 focus:bg-white transition-all outline-none resize-none placeholder:text-gray-300"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
          />
          <button 
            onClick={handleAsk} 
            disabled={loading}
            className="w-full bg-gray-900 text-white py-4 rounded-2xl font-semibold hover:bg-black transition-all disabled:bg-gray-200 flex items-center justify-center space-x-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                <span>AI is reading your notes...</span>
              </>
            ) : "Retrieve Answer"}
          </button>
        </section>

        {/* Answer Display */}
        {answer && (
          <section className="bg-white border-l-4 border-pink-300 shadow-sm rounded-r-3xl p-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center space-x-2 mb-4 text-pink-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"></path></svg>
              <span className="font-bold text-sm uppercase tracking-widest">Knowledge Base Source</span>
            </div>
            <p className="text-gray-700 leading-relaxed text-lg italic font-serif">
              "{answer}"
            </p>
          </section>
        )}
      </main>

      <footer className="mt-20 text-gray-400 text-xs tracking-widest uppercase pb-10">
        Local LLM Processing • AAU Academic Assistant • 2026
      </footer>
    </div>
  );
}

export default App;