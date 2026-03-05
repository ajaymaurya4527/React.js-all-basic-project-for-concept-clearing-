import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  let [counter,setcounter]=useState(10)
  function addValue() {
    if (counter<20){
      setcounter(counter+1)
      
    }
  };
  function removeValue(){
    
    if (counter>0){
      setcounter(counter-1)
    }
    }
  
  

  return (
    <>
    <h1>chai with ajay</h1>
    <h2>counter value:{counter}</h2>
    <button
    onClick={addValue}>add value</button>
    <br/>
    <button onClick={removeValue}
    >remove value</button>
    
    </>
   
  )
}

export default App
