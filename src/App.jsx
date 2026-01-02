import React from 'react'
import "./App.css"
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import L from './ui/L'
import Card from './components/Card'
import Home from './components/Home'
import Forms from './pages/Forms'

function App() {
  return (
    <>
    <BrowserRouter>
    <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/truck" element={<L/>} />
    <Route path="/card" element={<Card/>} />
    <Route path="/Forms" element={<Forms/>} />
    
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
