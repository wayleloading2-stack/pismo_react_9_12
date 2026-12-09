import React, { useEffect } from 'react'

export default function Cart({cart}) {

    
    
  return (
    <div>
        {cart.length == 0 ? 
        
        <div className='empty_cart'>
            <h1>Корзина пустая</h1>
            <img src='../cart1.png'/>
        </div>
         :
            
            cart.map(elem =>{
                    return(
                    
                    <div className='cart_card'>
                        <div className='cart_image'>
                            <img src={elem.image}/>
                        </div>
                        <div className='cart_info'>
                            
                            <h2>{elem.name}</h2>
                            <p>{elem.price}₽</p>

                        </div>      
                        <div className='cart_quantity'>
                            <div>-</div>
                            <div>0</div>
                            <div>+</div>
                        </div>
                        <span className='close'>❌</span>
                    </div>
                )   
            })  
        }
    </div>
  )
}
