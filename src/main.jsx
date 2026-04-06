import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import ErrorBoundary from '@/platform/components/ErrorBoundary'
import App from './App'
import '@/platform/styles/index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter basename="/CodingTheory">
        <App />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>,
)
