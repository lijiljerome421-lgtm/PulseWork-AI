import React from 'react'

const Studentcard = (props) => {
  return (
    <div className='mt-2 mb-2 h-600 flex'>
    <div className='bg-green-200 font-bold p-4 m-1 rounded-lg shadow flex'>
      
      <p>{props.name}</p>
      
      <p className='mt-2 text-3x1 '>{props.na}</p>
      </div>
       <div className='bg-pink-200 font-bold p-4 m-1 rounded-lg'>
      
      <p>Batman is coming 🦇</p>
      
      <p className='mt-2 text-3x1 '>🦇</p>
      </div>
       <div className='bg-blue-200 font-bold p-4 m-1 rounded-lg'>
      
      <p>Ninja is coming🥷</p>
      
      <p className='mt-2 text-3x1 '>🥷</p>
      </div>
      </div>

  )
}

export default Studentcard