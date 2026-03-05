import { useEffect, useState } from "react"
import { ThemeProvider } from "./contexts/theme"
import ThemeBtn from "./components/ThemeBtn"
import Card from "./components/Card"


function App() {

  const [thememode,setThemeMode]=useState("light")

  const darktheme =()=>{
    setThemeMode("dark")
  }
  const lighttheme =()=>{
    setThemeMode("light")
  }

  // how actul change that method 

  useEffect(()=>{
    document.querySelector('html').classList.remove("light","dark");
    document.querySelector('html').classList.add(thememode);
   
  },
  [thememode])


 
  return (
   <ThemeProvider value={{thememode,darktheme,lighttheme}}>  
    <div className="flex flex-wrap min-h-screen items-center">
      <div className="w-full">
        <div className="w-full max-w-sm mx-auto flex justify-end mb-4">
          <ThemeBtn/>
        </div>

        <div className="w-full max-w-sm mx-auto">
          <Card/>
      </div>
      </div>
    </div>

   </ThemeProvider>
  )
}

export default App
