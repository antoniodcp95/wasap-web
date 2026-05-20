import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import W_Listacontactos from './components/W_Listacontactos.jsx'
import './styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <W_Listacontactos />
  </StrictMode>
)

