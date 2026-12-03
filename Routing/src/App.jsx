
import React, { useEffect, useState } from "react"
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom"

import HomePage from "./pages/HomePage"
import About from "./pages/About"
import Contact from "./pages/Contact"
import Services from "./pages/Services"
import Login from "./pages/Login"
import User from "./pages/User"
import CartRevision from "./pages/CartRevision"
import ProductRevision from "./pages/ProductRevision"
import ProductDetail from "./pages/ProductDetail"
import UserDashboard from "./pages/UserDashboard"
import ProfileSetting from "./pages/ProfileSetting"
import Dashboard from "./pages/Dashboard"
import Wishlist from "./pages/Wishlist"
import Order from "./pages/Order"
import Header from "./components/Header"
import ProtectedRoutes from "./pages/ProtectedRoutes"

function App() {

    const [cartItems, setCartItems] = useState([])
    const [count , setCount] = useState(0)


  

    function addToCart(product) {

        let existing = cartItems.find(
            item => item.id === product.id
        )

        if (existing) {
            setCartItems(cartItems.map(item =>
                item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            ))
        }
        else {
            setCartItems([...cartItems, { ...product, quantity: 1 }])
        }
    }

    function decreaseQuantity(product) {

        setCartItems(cartItems.map(item =>
            item.id === product.id
                ? { ...item, quantity: item.quantity - 1 }
                : item
        ).filter(item => item.quantity > 0))
        



    }

    useEffect(()=>{
        console.log("Component Mounted")
    },[])

    const [isloggedIn , setIsLoggedIn] = useState(false)

    return (
        <>
            <BrowserRouter>
            <Header />
                <Routes>

                    <Route path="/" element={<HomePage />} />

                    <Route path="/about" element={<About />} />

                    <Route path="/contact" element={<Contact />} />

                    <Route path="/services" element={<Services />} />

                    <Route path="/login" element={
                        isloggedIn ? <Navigate to="/userdashboard" />: <Login setIsLoggedIn={setIsLoggedIn} />
                    } />

                    <Route path="/user/:username" element={<User />} />

                    <Route path="/cart" element={
                      <ProtectedRoutes isloggedIn={isloggedIn}>
                        <CartRevision
                            cartItems={cartItems}
                            addToCart={addToCart}
                            decreaseQuantity={decreaseQuantity}
                        />
                        </ProtectedRoutes>
                    } />

                    <Route path="/products" element={
                      <ProtectedRoutes isloggedIn={isloggedIn}>
                        <ProductRevision
                            cartItems={cartItems}
                            addToCart={addToCart}
                            decreaseQuantity={decreaseQuantity}
                        />
                        </ProtectedRoutes>
                    } />

                    <Route path="/detail/:id" element={<ProductDetail />} />


                    <Route path="/userdashboard/" element={
                      <ProtectedRoutes isloggedIn={isloggedIn}>
                        <UserDashboard/>
                      </ProtectedRoutes>
                    }>
                    <Route index element={<Dashboard/>}/>
                    <Route path="profile" element={<ProfileSetting/>}/>
                    <Route path="cart" element={<CartRevision/>}/>
                    <Route path="wishlist" element={<Wishlist/>}/>
                    <Route path="orders" element={<Order />}/>
                    </Route>
                    

                </Routes>
            </BrowserRouter>
        </>
    )
}

export default App


// import React, { useState } from 'react'
// import { BrowserRouter, Route, Routes } from 'react-router-dom'
// import UserDashboard from './pages/UserDashboard'
// import PHP from './pages/PHP'
// import HTML from './pages/HTML'
// import CSS from "./pages/CSS"
// import Header from './components/Header'
// import About from './pages/About'
// import ProtectedRoutes from './pages/ProtectedRoutes'
// import Login from './pages/Login'

// const App = () => {

//   const [isloggedIn , setIsLoggedIn] = useState(false)
//   return (
//     <>
//     <BrowserRouter>
//   <Header />
//     <Routes>
//       <Route path="/about" element={
//         <ProtectedRoutes isloggedIn={isloggedIn}>
//           <About />
//         </ProtectedRoutes>
//       } />
//       <Route path="/login" element={<Login />} />
//         <Route path="/userdashboard/" element={<UserDashboard />}>
//         <Route path="php" element={<PHP />} />
//         <Route path="html" element={<HTML />} />
//         <Route path="css" element={<CSS />} />
        
//         </Route>
//     </Routes>
//     </BrowserRouter>
      
//     </>
//   )
// }

// export default App






// import React from 'react'
// import Counter from './pages/Counter'
// import InputField from './pages/InputField'
// import ProductsUseEffect from './pages/ProductsUseEffect'

// const App = () => {

//   return (
//     <>
      {/* <Counter /> */}

      {/* <InputField /> */}

      {/* <ProductsUseEffect />
    </>
  )
}

export default App */}


