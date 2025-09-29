import React from 'react' 
import { useDispatch, useSelector } from 'react-redux';
import toast from 'react-hot-toast';
import {add , remove } from '../redux/slices/CartSlice'

const Product = ({item}) => {

const cart = useSelector((state) => state.cart); 
 

console.log(cart)

const dispatch = useDispatch(); // use to call functions from slice

 function addToCart()
{ 
   dispatch(add(item));
   toast.success("Item Added Succesfully")
 
}

 function removeFromCart()
{
    dispatch(remove(item.id));
    toast.error("Item removed from cart")
}

  return (
    <div className='border border-gray-300 rounded-xl  flex flex-col justify-center p-4 gap-3 items-center hover:scale-110 transition duration-300 shadow-[0_3px_10px_rgb(0,0,0,0.2)]'>
         <div>
          <h2 className='font-semibold text-lg text-gray-600 truncate w-40 text-left '>{item.title}</h2>
         </div>

         <div>
          <p className='w-40 text-gray-400 text-left text-[10px] font-normal'>{item.description.split(" ").slice(0,10).join(" ") + "..."}</p> 
         </div>
         
         <div className='h-[180px] my-3'>
            <img src={item.image} alt='images' className='h-full' />
         </div>

         <div className='flex justify-between items-center w-full '>

          <div>
            <span className='text-orange-400 font-semibold'>${item.price}</span>
          </div>

            <div className='border border-gray-700 rounded-2xl px-3 py-1 text-sm font-semibold text-gray-700 hover:bg-gray-700 hover:text-white transition-all duration-700 ease-in-out'>
               {
                   cart.some((p)=> p.id === item.id)
                   ? (
                     <button onClick={removeFromCart}>
                       Remove item
                     </button>
                   )

                   : (
                     <button onClick={addToCart}
                     >
                      Add to Cart
                      </button>
                   )
               }
            </div>
         </div>
    </div>
  )
}

export default Product