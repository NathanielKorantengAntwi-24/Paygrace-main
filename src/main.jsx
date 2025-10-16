// ./src/main.jsx (Corrected Version)

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

// 1. You MUST import BrowserRouter to use it
import { BrowserRouter } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

const rootElement = document.getElementById('root');
const root = createRoot(rootElement);

root.render(
  // 2. Use the imported StrictMode alias directly, or rename the import to React if using React.StrictMode
  <StrictMode> 
    {/* 3. BrowserRouter is now available */}
    <BrowserRouter>
      <AuthProvider> 
        <App />
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>
);

// Note: If you want to use <React.StrictMode>, you must include:
// import React from 'react';