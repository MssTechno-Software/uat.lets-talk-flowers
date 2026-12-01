import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { StoreProvider } from './store/StoreContext.jsx';
import './index.css';
import './styles/pages.css';
import './styles/ltf-base.css';
import './styles/ltf-layout.css';
import './styles/ltf-hero.css';
import './styles/ltf-home.css';
import './styles/ltf-shop.css';
import './styles/ltf-pages.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <App />
      </StoreProvider>
    </BrowserRouter>
  </StrictMode>,
);
