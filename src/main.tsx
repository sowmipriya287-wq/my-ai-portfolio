import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { ThemeConfigProvider } from './context/ThemeConfigContext.tsx'
import { ViewConfigProvider } from './context/ViewConfigContext.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeConfigProvider>
      <ViewConfigProvider>
        <App />
      </ViewConfigProvider>
    </ThemeConfigProvider>
  </StrictMode>,
)
