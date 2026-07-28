import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let [counter, setCounter] = useState(17)
  // let counter = 17;
  function addValue() {
    setCounter(counter + 1);
    console.log(counter);
  }
  function subValue() {
    setCounter(counter - 1);
    console.log(counter);
  }
  return (

    <>
      <h1 >Hello this is ram counter is : {counter}</h1>
      <h2>counter is : {counter}</h2>

      <button onClick={addValue}>Add value : {counter}</button>
      <br />
      <button onClick={subValue}>Remove val : {counter}</button>
      <p>fotter:{counter}</p>
    </>
  )
}

export default App
