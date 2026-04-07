import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { TerminalContextProvider } from 'react-terminal'

import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <TerminalContextProvider>
    <App />
  </TerminalContextProvider>
)
