import { useState } from 'react'

import './App.css'
import Game2048Refactor from './Game2024'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Game2048Refactor />
    </>
  )
}

export default App
