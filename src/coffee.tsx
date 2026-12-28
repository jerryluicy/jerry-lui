import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import CoffeePage from './components/CoffeePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <CoffeePage />
  </StrictMode>,
)
