import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Card from './Components/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-green-300 text-center text-white p-4 rounded-xl'> tailwind test</h1>
      <Card username="user_1"/>
      <Card username="user_2"/>
    </>
  )
}

export default App
