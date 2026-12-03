import React, { useEffect, useState } from 'react'

const Counter = () => {

    
    let[count , setCount] = useState(0)

    function inc(){
        setCount(count+1)
    }

    function dec(){
        setCount(count-1)
    }

    useEffect(()=>{
        console.log("Component Mounted")
    },[])


    useEffect(()=>{
        console.log("Count Changes")
    },[count])
  return (
    <>
      <h1>Count : {count}</h1>
      <button onClick={inc}>Increase</button>
      <button onClick={dec}>Decrease</button>
    </>
  )
}

export default Counter
