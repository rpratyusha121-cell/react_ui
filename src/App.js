import React from 'react'
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Register from './Components/Register'
import Login from './Components/Login'
import Home from './Components/Home';
function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/Home" element={<Home />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
