import React, { Children } from 'react'
import { Navigate } from 'react-router-dom'

const ProtectedRoutes = ({isloggedIn , children}) => {
  return (
    <>
    {
        isloggedIn ? children  : <Navigate to="/login" />
    }
    </>
    
  )
}

export default ProtectedRoutes
