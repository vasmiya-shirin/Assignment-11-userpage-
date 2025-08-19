import React from 'react'
import { NavLink } from 'react-router-dom'

function Navbar() {

  return (
    <header className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">

        <nav className="flex items-center justify-between gap-6 h-16">
          <h1 className="text-2xl italic font-bold text-blue-700  ">User Info</h1>

          <div className='flex gap-6'>
            <NavLink to={"/"} className={({ isActive }) => isActive ? "text-blue-600" : "text-gray-600"}>Home</NavLink>
            <NavLink to={"/about"} className={({ isActive }) => isActive ? "text-blue-600" : "text-gray-600"}>About</NavLink>
            <NavLink to={"/users"} className={({ isActive }) => isActive ? "text-blue-600" : "text-gray-600"}>UserList</NavLink>
          </div>

        </nav>
      </div>
    </header>

  )
}

export default Navbar
