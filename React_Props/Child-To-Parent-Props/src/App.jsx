import {useState} from 'react'
import Navbar from "./components/Navbar"

const App = () => {

  const [theme, setTheme] = useState('Light')

  const changeTheme =(newTheme)=>{
    setTheme(newTheme)
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen">
      
      <h1>Hello everyone. The theme is {theme} </h1>
      <Navbar changeTheme={changeTheme}/>
    </div>
  )
}

export default App