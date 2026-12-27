import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight,ShoppingBag,Truck,ShieldCheck } from 'lucide-react'
function Home() {
  return (
    <div>
      <section className='bg-green-50'>
        <div className='max-w-7xl mx-auto px-6 py-24'>
          <span className='text-green-700 font-semibold'>Welcome to shopEase</span>
          <h1 className='text-4xl md:text-6xl font-bold mt-3 max-w-3xl'>Everything you need,</h1>
          <p className='mt-3 text-gray-600 max-w-xl text-lg'>Explore quality products</p>
          <Link to="/products" className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-lg mt-8 hover:bg-green-700">Shop Now <ArrowRight size={18}/> </Link>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-6 py-16">

        <h2 className="text-3xl font-bold text-center">
          Why Shop With Us?
        </h2>

        <div className="grid md:grid-cols-3 gap-6 mt-10">

          <div className="border rounded-xl p-6">

            <ShoppingBag className="text-green-600" size={32} />

            <h3 className="font-semibold mt-4">
              Quality Products
            </h3>

            <p className="text-gray-500 mt-2">
              Explore carefully selected products.
            </p>

          </div>

          <div className="border rounded-xl p-6">

            <Truck className="text-green-600" size={32} />

            <h3 className="font-semibold mt-4">
              Easy Shopping
            </h3>

            <p className="text-gray-500 mt-2">
              Find what you need quickly and easily.
            </p>

          </div>

          <div className="border rounded-xl p-6">

            <ShieldCheck className="text-green-600" size={32} />

            <h3 className="font-semibold mt-4">
              Simple Experience
            </h3>

            <p className="text-gray-500 mt-2">
              Browse products with a clean interface.
            </p>

          </div>

        </div>

      </section>
    </div>
  )
}

export default Home