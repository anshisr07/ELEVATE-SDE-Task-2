import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { CredVaultProvider } from './context/CredVaultContext';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <CredVaultProvider>
        <App />
      </CredVaultProvider>
    </BrowserRouter>
  </React.StrictMode>
);