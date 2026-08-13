import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import AuthContext from './context/AuthContext.jsx'
import UserContext from './context/UserContext.jsx'
import ErrorBoundary from './components/ErrorBoundary.jsx'
import ShopContext from './context/ShopContext.jsx'

const rootElement = document.getElementById('root');
if (!rootElement) {
  console.error('Root element not found!');
} else {
  console.log('Root element found, rendering app...');
}

createRoot(rootElement).render(
    <ErrorBoundary>
    <BrowserRouter>
      <AuthContext>
        <UserContext>
          <ShopContext>
            <App />
          </ShopContext>
        </UserContext> 
      </AuthContext>
    </BrowserRouter>
    </ErrorBoundary>
)
