import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import {Routes , Route} from 'react-router';
import HomePage from './assets/HomePage.jsx'
import './App.css'

function App() {  
  const [count, setCount] = useState(0)

  return (
    <>
    <Routes>
      <Route index element={<HomePage />} />
      <Route path="check" element={<div>Checkout Page</div>} />
    </Routes>
    </>
  )
}

export default App
