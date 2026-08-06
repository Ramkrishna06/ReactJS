import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [email, setEmail] = useState("")
  const [pass, setPass] = useState("")
  const [age, setAge] = useState("")
  
  function handleSumbit(e){
    e.preventDefault();
    // "Browser, don't perform your normal/default form submission aand don't reload the page
    console.log(email)
    console.log(pass)
    console.log(age)
  }
   // this form render every time user form state changes means for every character typed
  return (
    <>
      <form onSubmit={handleSumbit}>
                
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}></input>
                <br />
                <input type="password" value={pass} onChange={(e) => setPass(e.target.value)}></input>
                <br />
                <input type="text" value={age} onChange={(e) => setAge(e.target.value)}></input>
                <br />
                <br />
                <button type="submit">Sumbit</button>
            </form>

          
    </>
  )
}

export default App
