import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import { useEffect } from 'react'

function App() {
  const [users, setUsers] = useState([]);
  // const [name, setName] = useState("");
  const [count, setCount] = useState(10);


  //user effect hook works at last only works only in first render not works in reRender
  useEffect(() => {
    async function Githubuser() {
      const user = await fetch(`https://api.github.com/users?per_page=${count}`);
      const data = await user.json();
      setUsers(data);
      console.log("hello")
    }

    Githubuser();
  }, [count])


  // function handleChange(e){
  //   console.log(e.target.value);
  //   setName(e.target.value.toUpperCase());

  //OnChange and OnClikc are eventlistner and handleChage is event handler
  //  User types "a"
  //     │
  //     ▼
  // Browser generates event
  //     │
  //     ▼
  // React wraps it into a SyntheticEvent object ('e')
  //     │
  //     ▼
  // React calls: handleChange(e)
  //     │
  //     ▼
  // Inside your code: console.log(e.target.value) prints "a

  return (
    <>
      
    
      <h1>UseEffect</h1>
      <input type="number"  onChange={(e) => {setCount(e.target.value)}}></input>
      <div style={{ display: "flex", justifyContent: "center", flexWrap: "wrap-reverse" }}>{
        users.map(user => (
          <img src={user.avatar_url } height={"100px"} width={"100px"} key={user.login}></img>
        ))
      }</div>
    </>
  )
}


export default App
