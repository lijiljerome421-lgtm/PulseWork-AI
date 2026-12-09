import React from 'react'
import { Link } from 'react-router-dom'

const Sidebar = () => {
  return (
    <div className="w-48 h-90 bg-green-600 rounded-lg mt-7 mb-7  mx-2 p-5 flex flex-col shadow">

        <h2 className="font-bold text-center">    Menu</h2>

        <Link className='mt-3 bg-orange-500 text-white p-2 rounded-lg' to="/">Dashboard</Link>
         {/* //used 'to'  */}
        <Link className='mt-3 bg-blue-200 text-black p-2 rounded-lg' to="/about">About</Link>
        <Link className='mt-3 bg-orange-500 text-white p-2 rounded-lg' to="/students">Students</Link>
        <Link className='mt-3 bg-blue-200 text-black p-2 rounded-lg' to="/settings">Settings</Link>
        <Link to="/crash" className='mt-3 bg-orange-500 text-white p-2 rounded-lg'>Crash Test</Link>
        <Link to="/register" className='mt-3 bg-blue-200 text-black p-2 rounded-lg'>Register</Link>
        {/* <Link to="/login" className='mt-3 bg-orange-500 text-white p-2 rounded-lg'>Login</Link> */}
        <Link to="/ai/ask" className='mt-3 bg-blue-200 text-black p-2 rounded-lg'>Ask AI</Link>

    </div>
  )
}

export default Sidebar