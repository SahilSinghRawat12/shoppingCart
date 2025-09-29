import React, { useEffect, useState } from 'react'
import { Ping } from 'ldrs/react'
import 'ldrs/react/Ping.css'
import Product from '../components/Product'


const Home = () => {

    const API_URL ="https://fakestoreapi.com/products";
    const [items , setItems] = useState([]);
    const [loading , setLoading] = useState(false);
 
    async function fetchProducts()
    {
      setLoading(true);
       const result = await fetch(API_URL);
       const data = await result.json();
       
       console.log("printing the result");       
       console.log(data);

       setItems(data);
       
       setLoading(false);
    }

    useEffect(()=>{
       fetchProducts()
    },[] )

  return (
    <div>  
          {
             loading 
             ? 
             ( <div className='flex justify-center items-center min-h-screen '>
             <Ping  size="60"  speed="2"  color="black"  />
              </div> )

             : items.length>0 
             ? (
                <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 space-y-10 gap-x-8 min-h-[80vh] max-w-6xl mx-auto p-5 mt-20 '>
                     {
                        items.map((item)=>(
                           <Product key={item.id} item={item}/>
                        ))
                     }
                </div>
             )

             : (
                <div className='flex justify-center items-center'>
                  <p>No data found</p>
                </div>
             )
          }  
    </div>
  )
}

export default Home