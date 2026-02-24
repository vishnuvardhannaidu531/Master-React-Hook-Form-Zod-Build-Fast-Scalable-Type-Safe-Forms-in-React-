import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [name,setname]=useState("");
  const [age,setage]=useState("");
  const [password,setpassword]=useState("");

  function handlesubmit(e){
    e.preventDefault();
    console.log(name);
    console.log(age);
    console.log(password);
  }
  console.log("render")
  return (
    <>
    <form onSubmit={handlesubmit}>
      <input type='text' value={name} onChange={(e)=>setname(e.target.value)}></input>
      <input type='number' value={age} onChange={(e)=>setage(e.target.value)}></input>
      <input type="password" value={password} onChange={(e)=>setpassword(e.target.value)}></input>
      <button type='submit'>Submit</button>
    </form>   
    </>
  )
}

export default App
