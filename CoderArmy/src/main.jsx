import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import List from './List.jsx'
import ClocK from './Clock.jsx'
import Counter from './ReactMemo/Counter.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  // <List></List>
  // <ClocK />
  <Counter></Counter>
)
