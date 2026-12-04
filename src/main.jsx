import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

export function renderApp() {
  const rootElement = document.getElementById('root')
  if (!rootElement) return null

  const root = createRoot(rootElement)
  root.render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
  return root
}

renderApp()
