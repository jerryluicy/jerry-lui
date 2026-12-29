import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import SvgDefs from './components/SvgDefs'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <SvgDefs />
    <App />
  </StrictMode>,
)
