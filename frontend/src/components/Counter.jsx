import React, { useEffectEvent } from 'react'
import { useState,useEffect } from 'react'
import { Button } from "./ui/button";

function Counter() {
  const [count,setCount]=useState(0);  

  function increase(){
    setCount(count+1)
  }
  function decrease(){
    setCount(count-1)
  }
  useEffect(()=>{console.log("count loaded")});
  useEffect(()=>{console.log("count loaded")},[count]);


  return (
    <div className='mx-4 p-4 rounded-lg bg-green-400 mt-3 mb-75 h-fit shadow' >
      <p>  Ninjas Kill Count </p>
        <p>{count}</p>
        <Button onClick={increase}>Increase</Button>
        <Button onDoubleClick={decrease}>Decrease</Button>

    </div>
  )
}

export default Counter