import React, { useEffect, useState } from 'react'


const ProductsUseEffect = () =>{

  let [products , setProducts] = useState([])
  let [count, setCount] = useState(0)

    function inc(){
      setCount(count+1)
    }
    function dec(){
      setCount(count-1)
    }

useEffect(() => {
    async function getData(){
        let data = await fetch('https://dummyjson.com/products')
        let result = await data.json()
       setProducts(result.products)
        console.log(products)
    }
    getData()}
    ,[])
  return (
//     <>
//      <h1>Count : {count}</h1>
//     <button onClick={inc}>Increase</button>
//     <button onClick={dec}>Decrease</button> 
// </>


 products.map((products)=>{
      return(
        <>
        <h1>{products.id}</h1>
        <h2>{products.title}</h2>
        </>
      )
    })  
  )





  
}

export default ProductsUseEffect
