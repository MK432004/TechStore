
import React, { useState } from 'react'
import {createContext, useContext } from "react"
import { initialProducts } from '../Data/Productdtata';
import Cart from '../Pages/Cart';

const Cartcontext = createContext()
  export const Cartprovider  = (props) => { 
     
   const [cart , setCart] = useState([])

    const productdata = initialProducts;

    const addTocart = (product) => {
        setCart (prevCart) => {
          const exisitingItem = prevCart.find((item)=> item.id === product.id)
          if(exisitingItem){
            return prevCart.map((item) => item.id === product.id ?{item, quantity: item.quantity+1} : item );
          }else{
            return [ prevCart , { product , quantity:1}]
          }
        }
    }

  return (
    <><Cartcontext.Provider value={{productdata}}>
      {props.children}
    </Cartcontext.Provider>
    </>
  )
}

export  const useCart = () => useContext(Cartcontext);