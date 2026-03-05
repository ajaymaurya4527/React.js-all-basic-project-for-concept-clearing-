import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Card from './new/Card'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 className='bg-green-400 text-black p-4 rounded-xl m-5'>tailwind test</h1>
      <Card userName="ajay" btn="click me"/>
      <br/>
      <Card userName="vijay" btn="visit me"/>
      
    </>
  )
}

export default App
