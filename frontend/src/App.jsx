import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import BackendCallTest from './BackendCallTest'

function App() {
  const [count, setCount] = useState(0)

  return (
    <BackendCallTest></BackendCallTest>
  )
}

export default App
