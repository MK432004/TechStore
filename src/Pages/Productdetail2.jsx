import React, { useEffect, useState } from 'react'
import { data, useParams , Link  } from 'react-router-dom';
import { initialProducts } from '../Data/Productdtata';
import { ShoppingCart,ChevronLeft , Tag, Zap} from 'lucide-react';

const Productdetail2 = () => {
    const {id} = useParams()
    const [product, setProduct] = useState()
    useEffect(()=>{
      setProduct( initialProducts.find((data)=>data.id== id))
    } , [id]);
    
  return (
    <>
    <div className=" container mx-auto px-4 md:px-8 bg-gray-900 min-h-screen rounded-2xl shadow 2xl my-8 p-6 md:p-12 border-gray-800  ">
     <Link to="/"> 
     <button className="  flex items-center text-gray-400 hover:text-orange-400 transition duration-150 mb-12 font-semibold text-lg   ">  
      <ChevronLeft className=" w-6 h-6 mr-1 "/>
      <span> To Back to home </span>
      </button></Link>
       <div className="grid grid-cols-1 lg:grid-cols-2 gap-1">
        <div className=" w-full ">
          <img src={product?.image} alt={product?.name} className="w-[400px] h-[400px]  object-cover rounded-2xl shadow-2xl shadow-gray-950/50 border-4 border-gray-800" />
        </div>
        <div className=" flex flex-col justify-between ">
          <div> 
            <h1 className="text-4xl font-extrabold text-white mb-4 leading-tight tracking-tighter">{product?.name}</h1>
          </div>
          <p className="text-3xl font-extrabold text-orange-400 mb-4 ">{product?.price.toFixed(2)}</p>
          <h2 className="text-xl font-bold text-gray-200 mb-2 border-b border-e-orange-900-50 pb-2 flex items-center space-x-2">
          <Tag className="w-5 h-5 text-orange-500"/>
          <span>Product revew </span>
          </h2>
          <p className="text-gray-500 text-lg leading-relaxed mb-3 ">{product?.description}</p>
          <ul className="space-y-3 text-gray-300 p-4 bg-gray-800 rounded-xl border border-gray-700">
           
            <li className=" flex items-center space-x-3 text-lg ">
              <Zap className=" w-5 h-5 text-orange-500 " />
              <span> tinkdfnvkef hjkmnmmnm,m mmmmm</span>
            </li>
             <li className=" flex items-center space-x-3 text-lg ">
              <Zap className=" w-5 h-5 text-orange-500 " />
              <span> tinkdfnvkef hjkmnmmnm,m mmmmm</span>
            </li>
             <li className=" flex items-center space-x-3 text-lg ">
              <Zap className=" w-5 h-5 text-orange-500 " />
              <span> tinkdfnvkef hjkmnmmnm,m mmmmm</span>
            </li>
          </ul>
          <div className=" flex flex-col mt-5 space-y-4  ">
            <button className= " flex items-center  justify-center  max-auto w-full py-3 bg-orange-600 text-white font-bold rounded-full shadow-lg shadow-orange-800/50 ">
           <ShoppingCart/>
           <span>Add Two Card </span>
          </button>
          <Link to="/" className=" flex items-center   max-auto w-full py-3 hover:bg-orange-600 border-orange-500 border-2  text-white font-bold justify-center  rounded-full shadow-lg shadow-orange-800/50 ">Keep shoping </Link>
          </div>
         
        </div>
      </div>
      </div> 

    </> 
  )
}

export default Productdetail2