import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import SvgDefs from './components/SvgDefs'
import CoffeePage from './components/CoffeePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SvgDefs />
    <CoffeePage />
  </StrictMode>,
)
