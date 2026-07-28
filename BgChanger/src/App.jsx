import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [color, setColor] = useState("grey")

  return (

    <>

      <div className="w-full h-screen duration-150" style={{ backgroundColor: color}}>
        <div className="fixed bottom-10 w-full flex justify-center">
          <div className="flex flex-wrap gap-3 bg-white px-3 py-2 rounded-full shadow-lg">
            <button onClick={() => setColor("red")} className="outline-none px-4 py-2 rounded-full text-white" style={{ backgroundColor: "red" }}>
              Red
            </button>
            <button onClick={() => setColor("green")} className="outline-none px-4 py-2 rounded-full text-white" style={{ backgroundColor: "green" }}>
              Green
            </button>
            <button onClick={() => setColor("olive")} className="outline-none px-4 py-2 rounded-full text-white" style={{ backgroundColor: "olive" }}>
              Olive
            </button>
            <button  onClick={() => setColor("lavender")} className="outline-none px-4 py-2 rounded-full text-white" style={{ backgroundColor: "lavender" }}>
              Lavender
            </button>
            <button onClick={() => setColor("Purple")} className="outline-none px-4 py-2 rounded-full text-white" style={{ backgroundColor: "purple" }}>
              Purple
            </button>
          </div>
        </div>
      </div>

    </>
  )
}
cd
export default App