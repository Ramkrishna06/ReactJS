import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import App from './App.jsx'

// ReactDOM.createRoot
createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* simple function */}
    <App /> 
  </StrictMode>,
)
