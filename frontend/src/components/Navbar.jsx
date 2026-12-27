import React, { useState } from 'react'
import {Link,NavLink} from "react-router-dom"
import {ShoppingBag,ShoppingCart,Menu,X} from "lucide-react"
function Navbar() {
  const [isOpen,setOpen]=useState(false)
  const linkStyle=({isActive})=>isActive?"text-green-600 font-semibold":"text-gray-600 hover:text-green-600"
  return (
    <nav className='bg-white border-b sticky top-0 z-50'>

      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        <Link to='/' className='flex items-center gap-2 text-xl font-bold' >
        <ShoppingBag className='text-green-600'/>ShopEase</Link>
        <div className='hidden md:flex gap-8'>
          <NavLink to='/' className={linkStyle}>Home</NavLink>
          <NavLink to='/products' className={linkStyle}>Products</NavLink>
        </div>
        <div className='flex items-center gap-4'>
          <button className='text-gray-600 ' type='button' aria-label='Shopping Cart'><ShoppingCart/></button>
          <button className='md:hidden ' type='button' aria-label='Toggle menu' onClick={()=>setOpen(!isOpen)}>{isOpen? <X/>:<Menu/>}</button>
        </div>
      </div>
      {isOpen && (
        <div className='md:hidden flex flex-col gap-4 px-6 py-4'>
          <NavLink to='/' className={linkStyle} onClick={()=>setOpen(false)}>Home</NavLink>
          <NavLink to='/products' className={linkStyle} onClick={()=>setOpen(false)}>Products</NavLink>
        </div>
      )}
    </nav>
  )
}

export default Navbar