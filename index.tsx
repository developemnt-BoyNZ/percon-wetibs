
import ReactDOM from 'react-dom/client';
import App from './App';
import React from 'react';

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const applicationRoot = (
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
(ReactDOM.createRoot(rootElement)).render(applicationRoot);