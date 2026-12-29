import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import SvgDefs from './components/SvgDefs'
import HardwarePage from './components/HardwarePage'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SvgDefs />
    <HardwarePage />
  </StrictMode>,
)
