import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// StrictMode removed - Keycloak.js cannot cope with double initialization
createRoot(document.getElementById('root')!).render(
  <App />
)
