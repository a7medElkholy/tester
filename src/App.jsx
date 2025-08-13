import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GetAllUsers from './components/GetAllUsers'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <GetAllUsers/>
    </>
  )
}

export default App
