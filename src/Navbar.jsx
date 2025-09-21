import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className="flex justify-around h-18 items-center border-1 md:w-full border-gray-400 bg-white">
      <h1 className="text-xl font-bold">BlogVerse</h1>
            <Link to="/home" className="text-black  hover:bg-blue-500 px-7 py-2 rounded-3xl cursor-pointer">🏠Home</Link>
            <div className="flex gap-5 ">
                <Link to="/signin" className="font-bold text-gray-700  px-2 py-2 rounded-full hover:bg-blue-600 cursor-pointer"> 🌙SignIn</Link>
                <Link to="/signup" className="bg-blue-500 py-2 px-5 rounded-xl cursor-pointer">SignUp</Link>
            </div>
    </div>
  )
}

export default Navbar
