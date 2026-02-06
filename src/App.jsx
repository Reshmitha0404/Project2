import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Display from './components/Display'
import Login from './components/login'
import Create from './components/create'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Create/>
      <Display/>
      <Login/><Create/>
      <Display/>
      <Login/><Create/>
      <Display/>
      <Login/><Create/>
      <Display/>
      <Login/><Create/>
      <Display/>
      <Login/><Create/>
      <Display/>
      <Login/><Create/>
      <Display/>
      <Login/><Create/>
      <Display/>
      <Login/>
    </>
  )
}

export default App
