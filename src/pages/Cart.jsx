import React, {useState ,  useEffect } from 'react'
import { useSelector } from 'react-redux'
import CartItem from '../components/CartItem';
import { Link } from 'react-router-dom';


const Cart = () => {
  
  const cart = useSelector((state) => state.cart);
  const [totalAmount , setTotalAmount] = useState(0);
  

  useEffect(()=>{
    setTotalAmount( cart.reduce( (acc , curr)=> acc+curr.price , 0) ) // this function add the value 
  },[cart])

  return (
   
    <div>
       {
          cart.length>0 ?

          (
            <div className='flex justify-center  max-w-6xl mx-auto p-6 gap-16 flex-wrap lg:flex-nowrap '>
               
                 <div className=' '>
                    {
                       cart.map( (item , index)=>(
                          <CartItem item={item} key={item.id} itemIndex={index} />
                       ))
                    }
                 </div>

                <div className='flex flex-col w-full max-w-[30%] p-10 h-screen justify-start  '>

                  <div className='flex flex-col '> 
                    <div className='text-2xl text-green-700 font-semibold'>YOUR CART</div>
                      <div className='text-5xl text-green-700 font-bold'>SUMMARY</div>
                      <p className='text-xl text-gray-700 font-bold mt-5'>
                        <span>Total Item : {cart.length}</span>
                      </p>
                  </div>
                      
                   <div className='flex flex-col'>
                       <p className='text-xl text-gray-700 font-bold mt-5'>Total Amount : ${totalAmount}</p>
                      <button className='bg-green-700 text-white text-xl font-bold py-3 px-8 rounded-lg mt-5 border-2 hover:bg-white hover:text-green-700 hover:border-green-700 transition duration-700 ease-in-out'>
                      Checkout Now
                      </button>  
                   </div>
                     
                </div>
            </div>
          )

          : (
            <div className='flex flex-col justify-center items-center min-h-[80vh] gap-y-6 '>
              <h1 className='text-xl font-bold'>Cart Empty</h1>

              <Link to='/'>
               <button className='bg-green-600 text-white font-bold py-3 px-10 rounded-md hover:bg-white hover:border-green-600 border-2 mb-5 hover:text-green-600'>
                SHOP NOW
               </button>
              </Link>
            </div>
          )
       }
    </div>
 
  )
}

export default Cart