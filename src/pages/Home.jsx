import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div>
      <div className="hero">
        <h1>Welcome to Internal Docs RAG</h1>
        <p>Intelligent document search and Q&A system. Upload, search, and chat with your documentation.</p>
      </div>

      <div className="feature-grid">
        <Link to="/chat" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="feature-card">
            <div className="feature-icon">💬</div>
            <h3>Smart Chat</h3>
            <p>Ask questions about your documentation and get instant answers.</p>
          </div>
        </Link>

        <Link to="/upload" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="feature-card">
            <div className="feature-icon">⬆️</div>
            <h3>Easy Upload</h3>
            <p>Upload PDF, TXT, MD, or DOCX files. Automatic processing.</p>
          </div>
        </Link>

        <Link to="/docs" style={{ textDecoration: 'none', color: 'inherit' }}>
          <div className="feature-card">
            <div className="feature-icon">📖</div>
            <h3>Browse Docs</h3>
            <p>Explore and search through all indexed documents.</p>
          </div>
        </Link>
      </div>

      <div className="card">
        <h2>Quick Start</h2>
        <p style={{ color: 'var(--color-text-muted)', marginTop: '12px', marginBottom: '24px' }}>
          Get started in three simple steps:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '24px' }}>
          <div>
            <h4 style={{ color: 'var(--color-accent)', marginBottom: '8px' }}>1. Upload</h4>
            <p style={{ color: 'var(--color-text-muted)' }}>Add your first document to the system.</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--color-accent)', marginBottom: '8px' }}>2. Process</h4>
            <p style={{ color: 'var(--color-text-muted)' }}>The system indexes and makes it searchable.</p>
          </div>
          <div>
            <h4 style={{ color: 'var(--color-accent)', marginBottom: '8px' }}>3. Chat</h4>
            <p style={{ color: 'var(--color-text-muted)' }}>Ask questions through intelligent chat.</p>
          </div>
        </div>
      </div>
    </div>
  );
}