import React, { useEffect, useState } from "react";
import { api } from "../api/client";

export default function DocsList() {
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const res = await api.get("/docs/list?projectId=project_alpha");
      setDocs(res.data || []);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, []);

  async function del(id) {
    if (!confirm("Delete this document?")) return;
    await api.delete("/docs/" + id).catch(() => null);
    load();
  }

  return (
    <div>
      <h1>📖 Documents</h1>
      <p style={{ color: 'var(--color-text-muted)', marginBottom: '32px' }}>
        Browse and manage all indexed documents
      </p>

      <div className="card">
        {loading ? (
          <p style={{ color: 'var(--color-text-muted)' }}>Loading documents...</p>
        ) : docs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 24px' }}>
            <div style={{ fontSize: '48px', marginBottom: '16px' }}>📭</div>
            <p style={{ color: 'var(--color-text-muted)' }}>
              No documents uploaded yet. <a href="/upload">Upload one now</a>
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gap: '12px' }}>
            {docs.map(d => (
              <div
                key={d.docId}
                style={{
                  padding: '16px',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}
              >
                <div>
                  <div style={{ fontWeight: 600, marginBottom: '4px' }}>{d.name}</div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                    {d.uploadedBy} • {new Date(d.uploadedAt).toLocaleDateString()}
                  </div>
                </div>
                <button
                  onClick={() => del(d.docId)}
                  className="btn-secondary"
                  style={{ padding: '6px 12px', fontSize: '0.9rem' }}
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}