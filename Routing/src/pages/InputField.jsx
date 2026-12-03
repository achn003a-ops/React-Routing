import React, { useEffect, useState } from 'react'

const InputField = () => {
    const [username , setuserName] = useState("")
    const [age , setAge] = useState("")


    useEffect(()=>{
        console.log("Name changed")

    },[username])

    useEffect(()=>{
        console.log("Age changed")

    },[age])
  return (
    <>
    <form>
    <label htmlFor='name'>Enter your name</label>
      <input type="text" name="username" id="username" value={username} onChange={(e)=>setuserName(e.target.value)} />
      <br></br>
    <label htmlFor='age'>Enter your age</label>
      <input type="number" name="age" id="age" value={age} onChange={(e)=>setAge(e.target.value)} />


      <br></br>

      </form>
    </>
  )
}

export default InputField
