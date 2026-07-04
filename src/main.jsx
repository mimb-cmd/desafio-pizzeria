import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import { UserProvider } from "./context/UserContext";


createRoot(document.getElementById('root')).render(

  <StrictMode>
    {/* BrowserRouter habilita el uso de rutas en toda la app */}
    <BrowserRouter>

      {/* Provider que comparte la información del usuario */}
      <UserProvider>
        <App />
      </UserProvider>

    </BrowserRouter>
    
  </StrictMode>,

);

