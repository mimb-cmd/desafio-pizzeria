import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* BrowserRouter habilita el uso de rutas en toda la app */}
    <BrowserRouter>
      <App />
    </BrowserRouter>
    
  </StrictMode>,
)
