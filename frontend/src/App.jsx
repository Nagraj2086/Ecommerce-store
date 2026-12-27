import React from 'react'
import { BrowserRouter, Routes,Route } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home"
import Products from "./pages/Products"
import ProductDetails from "./pages/ProductDetails"
import NotFound from "./pages/NotFound"

import "./App.css"


function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar/>
        <main className="flex-1">
          <Routes>
            <Route path='/'  element={<Home/>}/>
            <Route path='/products' element={< Products />}  />
            < Route path='/products/:id' element={< ProductDetails />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            
            <Route path='*' element={<NotFound/>} />
          </Routes>
        </main>
        <Footer/>
      </div>
    
    </BrowserRouter>
  )
}

export default App;