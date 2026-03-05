import { useState } from "react";

function App(){
  const [color,setColor]=useState("olive")
  return(
    <div className="w-full h-screen duration-200"style={{backgroundColor:color}}>
      <div className="fixed flex flex-wrap justify-center inset-x-0 px-2">
        <div className="fixed flex flex-wrap justify-center bg-white px-3 py-2 bottom-24 rounded-2xl gap-3">
          <button onClick={()=>setColor("red")} className="text-2xl bg-red-600 rounded-2xl"
          style={{backgroundColor:"red"}}>Red</button>
          <button onClick={()=>setColor("green")} className="text-2xl bg-red-600 rounded-2xl"
          style={{backgroundColor:"green"}}>Green</button>
          <button onClick={()=>setColor("yellow")} className="text-2xl bg-red-600 rounded-2xl"
          style={{backgroundColor:"yellow"}}>Yellow</button>
        </div>
      </div>
    </div>



  )
}

export default App