import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { Router } from './lib/router.jsx';
import { SiteProvider } from './lib/site.jsx';
import { CartProvider } from './lib/cart.jsx';
import './styles/index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <SiteProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </SiteProvider>
    </Router>
  </StrictMode>,
);
