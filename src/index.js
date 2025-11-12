import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './i18n';
import initAnalytics from './Utils/analytics';

// initialize analytics listeners early
initAnalytics();

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
