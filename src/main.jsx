import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { useGLTF } from '@react-three/drei'
import { MODEL_PATHS } from './models'
import './index.css'
import App from './App.jsx'

Object.values(MODEL_PATHS).forEach((path) => useGLTF.preload(path))

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
