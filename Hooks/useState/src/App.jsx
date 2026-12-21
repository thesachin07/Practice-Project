import { useState } from 'react'

const App = () => {
  const [count, setCount] = useState(0)

  // 1. Har render pe chalega — naya snapshot dikhayega
  console.log('Render hua! Naya count snapshot:', count)

  const handleClick = () => {
    setCount(count + 1)
    // 2. Click ke turant baad chalega — purana snapshot hi dikhayega
    console.log('Click ke turant baad count:', count)
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100vh' }}>
      <h1>{count}</h1>
      <button onClick={handleClick}>
        Increment
      </button>
    </div>
  )
}

export default App