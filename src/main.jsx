import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

// The app uses inline CSS injected via <style> tags in App.jsx (the CSS constant).
// No external stylesheet import is needed here.

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
