import {useState} from 'react'
import StorePage from './Components/StorePage'
import ProductCard from './Components/ProductCard'

const App = () => {

  const [count, setCount] = useState(0)
  const [theme, setTheme] = useState('Light')

   const handleClick = () => {
     setCount((count) => count + 1)
    }

    const handleTheme = () => {
      setTheme((theme) => (theme === 'Light' ? 'bg-white text-black min-h-screen' : 'bg-zinc-900 text-white min-h-screen'))
    }
  return (
    <div>
      {/* <StorePage count={count} handleClick={handleClick} theme={theme} handleTheme={handleTheme} /> */}
      <ProductCard count={count} handleClick={handleClick} theme={theme} handleTheme={handleTheme}/>
    </div>
  )
}

export default App