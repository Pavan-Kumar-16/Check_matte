import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { I18nextProvider } from 'react-i18next'
import { ThemeProvider } from './context/ThemeContext'
import './index.css'
import i18n from './i18n' // Import i18n configuration
import App from './App.jsx'
import RulesAndRegulations from './pages/RulesAndRegulations.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <I18nextProvider i18n={i18n}>
      <ThemeProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<App />} />
            <Route path="/rules-and-regulations" element={<RulesAndRegulations />} />
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </I18nextProvider>
  </StrictMode>
)