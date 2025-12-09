import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ConnectPage from './Connect_Page'
import RegisterPage from './Register_Page'
import Contact from './Contact_Page'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Contact />
  </StrictMode>,
)
