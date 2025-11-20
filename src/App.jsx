import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const handleClick = () => {
    setCount(count + 1);
  }

  const decreaseCount = () => {
    setCount(count -1);
  }

  return (
    <>
      <h1>Number Count</h1>
      <p>{count}</p>
      <button onClick={handleClick}>Increase</button>
      <button onClick={decreaseCount}>Decrease</button>
     
    </>
  )
}

export default App
