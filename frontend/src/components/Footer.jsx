import React from 'react'

function Footer() {
  return (
    <footer className='bg-gray-900 text-white mt-12'>
      <div className='max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-3 gap-8'>
        <div>
          <h2 className='text-xl font-bold'>ShopEase</h2>
          <p className='text-gray-400 mt-3'>Simple shopping. Better experience</p>
        </div>
        <div>
          &copy; {new Date().getFullYear()} All Ease With shopEase.
        </div>

      </div>
    </footer>
  )
}

export default Footer