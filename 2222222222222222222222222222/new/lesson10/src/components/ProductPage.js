import React, { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import { phoneCards } from '../data';

export default function ProductPage() {
    const {id} = useParams()
    const phone = phoneCards.find(elem => {
        return elem._id == id
    })
    
    
    useEffect(()=>{
      fetch(`http://localhost:5000/api/product/getproduct/${id}`).then((res)=>{
        if (!res.ok) {
        throw new Error("Ошибка загрузки товаров")
        
      } 
      return res.json()
        
      })
    })
    
  return (
    <div className='card'>
      
    </div>
  )
}
