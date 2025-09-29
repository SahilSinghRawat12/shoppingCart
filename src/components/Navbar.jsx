import React from 'react'
import { CiShoppingCart } from "react-icons/ci";
import logo from '../assets/Logo.png'
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
 


const Navbar = () => {

   const cart = useSelector((state)=> state.cart);
  return (
    <div>
       <nav className='bg-[#003049] flex justify-between items-center h-20 '>

         <Link to='/'>
          <div className='ml-10'>
             <img src={logo} height={50} width={50} alt=""/>
          </div>
          </Link>

          <div className='flex justify-center items-center mr-20 text-white gap-x-5'>

            <Link to='/'>
                 <span className=''>Home</span>
            </Link>
            
            <Link to='/cart'>
            <div className='relative'>
               <CiShoppingCart size={25} color='white' />
               {
                  cart.length>0 && 
                
                  <span className='text-white animate-bounce absolute -top-1 -right-2 bg-green-600 rounded-full
                  w-5 h-5 flex justify-center items-center'>{cart.length}</span>
             
               }
               </div>
            </Link>
              
          </div>
       </nav>
    </div>
  )
}

export default Navbar