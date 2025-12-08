import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ConnectPage from './Connect_Page'
import RegisterPage from './Register_Page'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RegisterPage />
  </StrictMode>,
)
