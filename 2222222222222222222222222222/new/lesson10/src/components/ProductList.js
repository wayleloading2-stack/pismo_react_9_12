import React, { useEffect, useState } from 'react'
import ProductCard from './ProductCard'
import { phoneCards } from '../data'

export default function ProductList({addToCart}) {
  const [products , setProducts] = useState([])
  console.log(products);
  
  useEffect(()=>{
    fetch("http://localhost:5000/api/product/getproducts").then((res)=>{
      if (!res.ok) {
        throw new Error("Ошибка загрузки товаров")
        
      } 
      return res.json()
      
    }).then((data)=>{
      setProducts(data)
    })
  }, [])
  
  
  return (
    <div className='product_list'>
        <h1>Товары</h1>
        <div className='product_cards'>
          {
            products.map(elem =>{
              return(
                <ProductCard key={elem.id} elem={elem} addToCart={addToCart} />
              )
            })
          }
        </div>
    </div>
  )
}

