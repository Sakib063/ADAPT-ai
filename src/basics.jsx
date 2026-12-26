import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import BasicsPage from './BasicsPage.jsx'
import './styles.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BasicsPage />
  </StrictMode>,
)
