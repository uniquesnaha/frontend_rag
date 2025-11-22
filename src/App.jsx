import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout'; // We will create this
import ChatPage from './pages/ChatPage';
import UploadPage from './pages/UploadPage';
import DocsPage from './pages/DocsPage'; // Assuming you have this
import Home from './pages/Home'; // Use existing Home.jsx

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="chat" element={<ChatPage />} />
        <Route path="upload" element={<UploadPage />} />
        <Route path="docs" element={<DocsPage />} />
      </Route>
    </Routes>
  );
}