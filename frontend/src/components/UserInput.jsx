import React, { useEffect } from 'react'
import { useState } from 'react'

const UserInput = () => {
    const [Name,SetName] = useState('')
    useEffect(()=>{
        console.log(Name , " loaded")
    }, [Name])
  return (
    <div className='mx-4 p-4 rounded-lg bg-green-400 mt-3 h-fit shadow' >
        <h1>User Input</h1>
      <input className='bg-white'
        type="text"
        value={Name}
        onChange={(e) => SetName(e.target.value)}
        placeholder="Enter your name"
      />
        <p>Your name is: {Name}</p>
    </div>
  )
}

export default UserInput