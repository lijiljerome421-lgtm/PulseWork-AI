import React from "react";
import { Link } from 'react-router-dom'

function Navbar(){
    return(
        <div>
        <nav className="bg-blue-500 text-2xl p-4 text-white text-center">
            <h1 className="text-xl font-bold">Spiderman Management System🕸️</h1>
            <Link to="/login" className='mt-3 bg-orange-500 text-white p-2 rounded-lg ml-250'>Login</Link>
        </nav>
        </div>
    )
}
export default Navbar