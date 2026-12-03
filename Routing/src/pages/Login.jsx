import React, {useState} from 'react'
import Header from '../components/Header'
import {useNavigate} from "react-router-dom"

const Login = ({setIsLoggedIn}) => {

const [username, setUsername] = useState("")
 const [password, setPassword] = useState("")
 const [email, setEmail] = useState("")
   

     const navigate = useNavigate()
       function handlelogin(e){
        e.preventDefault()

         if (username === "" || password === "" || email === ""){
            console.log("Please fill all fields")
        }
        else{
            setIsLoggedIn(true)
            navigate("/userdashboard")
        }
    }
    


  return (
    <>
    {/* <Header /> */}
    <form>
      <label htmlFor='username'>UserName</label>
        <input type="text" name="username" id="username" value={username} onChange={(e) => setUsername(e.target.value)} />
        <br /><br />
        <label htmlFor='password'>Passsword</label>
        <input type="password" name="password" id="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <br /><br />
        <label htmlFor='email'>Email</label>
        <input type="email" name="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
        <br /><br />
        <button type="submit" onClick={handlelogin}>Submit</button>
    </form>
      
    </>
  )
}

export default Login
