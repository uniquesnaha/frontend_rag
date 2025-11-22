import React, { useState } from "react";
import { api } from "../api/client";
import { toast } from "react-hot-toast";

export default function UploadPage() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);

  async function upload(e) {
    e.preventDefault();
    if (!file) {
      toast.error("Please select a file first.");
      return;
    }

    const form = new FormData();
    form.append("file", file);
    form.append("projectId", "project_alpha");
    setLoading(true);
    
    try {
      const res = await api.post("/docs/upload", form);
      toast.success("Document uploaded! ID: " + (res.data?.docId || "✓"));
      setFile(null);
    } catch (err) {
      const errorMsg = err?.response?.data?.error || err.message || "Upload failed";
      toast.error("Error: " + errorMsg);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="upload-container">
      <h1>📤 Upload Documentation</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>
        Add new documents to your knowledge base. Supported formats: PDF, TXT, MD, DOCX
      </p>

      <form onSubmit={upload}>
        <div className="upload-zone">
          <input
            type="file"
            onChange={e => setFile(e.target.files?.[0])}
            disabled={loading}
            accept=".pdf,.txt,.md,.docx"
            style={{ cursor: 'pointer' }}
          />
          
          <div style={{ pointerEvents: 'none' }}>
            <div className="upload-icon">{file ? '✓' : '📁'}</div>
            <h3>{file ? 'File selected' : 'Select a file'}</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem' }}>
              {file ? file.name : 'Click to browse or drag and drop'}
            </p>
          </div>
        </div>

        <div style={{ marginTop: '24px', display: 'flex', gap: '12px' }}>
          <button 
            type="submit" 
            className="btn-primary"
            disabled={loading || !file}
            style={{ flex: 1 }}
          >
            {loading ? '⏳ Uploading...' : '📤 Upload'}
          </button>
        </div>
      </form>
    </div>
  );
}