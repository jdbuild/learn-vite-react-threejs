import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// No StrictMode wrapper — double-invoke breaks WebGL context in dev
createRoot(document.getElementById('root')!).render(<App />)
