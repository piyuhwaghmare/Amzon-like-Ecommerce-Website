// TEMPORARY TEST FILE - Use this to test if contexts are causing the issue
// Rename this to main.jsx (and backup the original) to test

import { createRoot } from 'react-dom/client'
import './index.css'

const TestApp = () => {
  return (
    <div style={{ 
      padding: '50px', 
      backgroundColor: '#fff', 
      minHeight: '100vh',
      color: '#000',
      fontSize: '24px'
    }}>
      <h1>TEST: If you see this, React is working!</h1>
      <p>The black screen is likely caused by the contexts or routes.</p>
    </div>
  )
}

const rootElement = document.getElementById('root');
if (rootElement) {
  createRoot(rootElement).render(<TestApp />);
  console.log('Test app rendered');
} else {
  console.error('Root element not found!');
}
