import React from 'react'

const Navbar = () => {
  return (
    <>
            <nav className="container mx-auto bg-gray-800 p-4 text-white ">
        <div className=" flex justify-between items-center">
          <div className="text-[2vw] font-bold">
            <a href="/">MyStore</a>
          </div>
          <ul className="flex space-x-4 text-[1.3vw]">
            <li><a href="/" className="hover:text-gray-300">Home</a></li>
            <li><a href="/product" className="hover:text-gray-300">Products</a></li>
            <li><a href="/#" className="hover:text-gray-300">About</a></li>
            <li><a href="/#" className="hover:text-gray-300">Contact</a></li>
          </ul>
          
        </div>
      </nav>
      
      
    </>
  )
}

export default Navbar
