import React from 'react'
import {Link , NavLink, Outlet} from "react-router-dom"
import Header from "../components/Header"
import Footer from "../components/Footer"

const UserDashboard = () => {
  return (
    <>
      
<div className="main">
      <section className="sidebar">
        <h3>Sidebar</h3>
        <NavLink className="sidebar-link" to="/userdashboard/dashboard">Dashboard</NavLink>
        <NavLink className="sidebar-link" to="/userdashboard/profile">Profile Setting</NavLink>
        <NavLink className="sidebar-link" to="/userdashboard/cart">Cart</NavLink>
        <NavLink className="sidebar-link" to="/userdashboard/wishlist">Wishlist</NavLink>
        <NavLink className="sidebar-link" to="/userdashboard/orders">Your Orders</NavLink>


        {/* <NavLink className="link" to="userdashboard/php">PHP</NavLink>
        <NavLink className="link" to="userdashboard/html">HTML</NavLink>
        <NavLink className="link" to="userdashboard/css">CSS</NavLink> */}
      </section>

      <section className="dashboard-child">
        <Outlet />
      </section>

      </div>
    </>
  )
}

export default UserDashboard
