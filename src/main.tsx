import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
// Only the scripts the page uses (Latin, plus Latin Extended for the ₱ sign). Each loads on demand.
import './fonts.css'
import '@fontsource/plus-jakarta-sans/latin-400.css'
import '@fontsource/plus-jakarta-sans/latin-ext-400.css'
import '@fontsource/plus-jakarta-sans/latin-500.css'
import '@fontsource/plus-jakarta-sans/latin-ext-500.css'
import '@fontsource/plus-jakarta-sans/latin-700.css'
import '@fontsource/plus-jakarta-sans/latin-ext-700.css'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// The production HTML is prerendered; pick it up instead of drawing the page twice.
if (root.firstElementChild) hydrateRoot(root, app)
else createRoot(root).render(app)
