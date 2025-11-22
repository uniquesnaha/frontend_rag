import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';

export default function Layout() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="app-layout">
      <header className="app-header">
        <nav className="app-nav">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '24px' }}>📚</span>
            <h2 style={{ margin: 0, fontSize: '1.3rem' }}>Internal Docs RAG</h2>
          </div>
          
          <div style={{ display: 'flex', gap: '12px', flex: 1, marginLeft: '24px' }}>
            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''} style={{ textDecoration: 'none' }}>
              Home
            </NavLink>
            <NavLink to="/chat" className={({ isActive }) => isActive ? 'active' : ''} style={{ textDecoration: 'none' }}>
              💬 Chat
            </NavLink>
            <NavLink to="/upload" className={({ isActive }) => isActive ? 'active' : ''} style={{ textDecoration: 'none' }}>
              ⬆️ Upload
            </NavLink>
            <NavLink to="/docs" className={({ isActive }) => isActive ? 'active' : ''} style={{ textDecoration: 'none' }}>
              📖 Docs
            </NavLink>
          </div>
          
          <button 
            onClick={toggleTheme}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: '20px',
              marginLeft: 'auto'
            }}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>
        </nav>
      </header>
      
      <main className="app-content">
        <Outlet />
      </main>
    </div>
  );
}