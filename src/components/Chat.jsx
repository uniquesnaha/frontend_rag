import React, { useState, useRef, useEffect } from "react";
import { api } from "../api/client";
import { toast } from "react-hot-toast";
import { MessageBubble, LoadingBubble } from "./MessageBubble";
import TextareaAutosize from 'react-textarea-autosize';

const SendIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
    <path d="M16.6915026,12.4744748 L3.50612381,13.2599618 C3.19218622,13.2599618 3.03521743,13.4170592 3.03521743,13.5741566 L1.15159189,20.0151496 C0.8376543,20.8006365 0.99,21.89 1.77946707,22.52 C2.41,22.99 3.50612381,23.1 4.13399899,22.99 L21.714504,14.0454487 C22.6563168,13.5741566 23.1272231,12.6315722 22.9702544,11.6889879 L4.13399899,1.01124144 C3.34915502,0.9 2.40734225,0.9 1.77946707,1.50604706 C0.994623095,2.13399899 0.837654326,3.0765833 1.15159189,3.86219807 L3.03521743,10.3031913 C3.03521743,10.4602886 3.34915502,10.4602886 3.50612381,10.4602886 L16.6915026,11.2457755 C16.6915026,11.2457755 17.1624089,11.2457755 17.1624089,11.8517225 C17.1624089,12.4576695 16.6915026,12.4744748 16.6915026,12.4744748 Z" />
  </svg>
);

export default function Chat() {
  const [text, setText] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);
  const endOfMessagesRef = useRef(null);

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  async function send(e) {
    e?.preventDefault();
    if (loading || !text.trim()) return;

    const userMsg = { role: "user", text };
    setMessages(prev => [...prev, userMsg]);
    const currentText = text;
    setText("");
    setLoading(true);

    try {
      const history = messages.filter(m => m.role !== 'user');
      
      const payload = { 
        sessionId: "sess_local", 
        projectId: "project_alpha", 
        message: currentText, 
        history: history 
      };
      
      const res = await api.post("/docs/chat", payload).catch(() => null);

      if (res && res.data && (res.data.reply || res.data.answer)) {
        const assistant = { role: "assistant", text: res.data.reply || res.data.answer };
        setMessages(prev => [...prev, assistant]);
      } else {
        const qres = await api.post("/docs/query", { 
          projectId: "project_alpha", 
          query: currentText, 
          topK: 5 
        });
        const assistant = { 
          role: "assistant", 
          text: qres.data.answer || JSON.stringify(qres.data) 
        };
        setMessages(prev => [...prev, assistant]);
      }
    } catch (err) {
      const errorMsg = err?.response?.data?.error || err.message || "An error occurred.";
      toast.error(errorMsg);
      setMessages(prev => prev.filter(m => m !== userMsg));
    } finally {
      setLoading(false);
    }
  }
  
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send(e);
    }
  };

  return (
    <div className="chat-layout">
      <div className="chat-window">
        {messages.length === 0 && !loading && (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: '16px', textAlign: 'center' }}>
            <div style={{ fontSize: '48px' }}>💬</div>
            <h2>Start a Conversation</h2>
            <p style={{ color: 'var(--color-text-muted)', maxWidth: '400px' }}>
              Ask questions about your documentation.
            </p>
          </div>
        )}
        {messages.map((m, i) => <MessageBubble key={i} m={m} />)}
        {loading && <LoadingBubble />}
        <div ref={endOfMessagesRef} />
      </div>

      <div className="chat-input-area">
        <form className="chat-input-form" onSubmit={send}>
          <TextareaAutosize
            className="chat-textarea"
            maxRows={5}
            value={text}
            onChange={e => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Ask a question..."
          />
          <button 
            className="chat-send-btn" 
            disabled={loading || !text.trim()}
            type="submit"
          >
            <SendIcon />
          </button>
        </form>
      </div>
    </div>
  );
}