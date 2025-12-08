import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import RegisterPage from './Register_Page'
import ConnectPage from './Connect_Page'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ConnectPage />
  </StrictMode>,
)
