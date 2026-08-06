import { useRef, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)
  const [time, setTime] = useState(0);
  const intervalID = useRef(null);
  //this is obj
  // interval{
  //   current : "store current interval val"
  // }

    
  function handleStart() {
    if(intervalID.current != null){
      // clearInterval(intervalID.current);//why to clear inteval
      //return if interval is there
      return
    }
    
    intervalID.current = setInterval(() => {
      console.log("time reset")
      // "React, take the latest state value and calculate the next value from it." 
      // if not give rise to stale closure problem.setTime(time +1);
      setTime(time=>time+1);
    }, 1000);
  
  }
  function handleStop() {
    clearInterval(intervalID.current);
    intervalID.current = null;
  }
  function handleReset() {
    clearInterval(intervalID.current)
    setTime(0)
    intervalID.current = null;
  }

  return (
    <>
      <h1>StopWatch : {time}</h1>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
      <button onClick={handleReset}>Reset</button>
    </>
  )
}

export default App
