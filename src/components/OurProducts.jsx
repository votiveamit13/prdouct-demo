import Heading from './Heading'
import React from 'react'
import productsData from "./products/Products.json";
import { useState } from 'react';
import { Star } from 'lucide-react';
import { Handbag } from 'lucide-react';
import AddProduct from "./AddProduct";


function OurProducts() {
     const [products, setProducts] = useState(productsData);
     const [count,setCount]=useState(0);

     const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };
  return (
    <div className='container mx-auto '>
    <div className='my-16'>
    <div className='text-black'>
      <Heading title='OUR PRODUCTS' />
      </div>
      <AddProduct add={handleAddProduct} />
      <div className='mt-12'>
      

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
        {products.map((item) => (
          <div key={item.id} className="border border-border p-4 rounded-sm transition">
            <img
              src={item.image}
              alt={item.heading}
              className="w-full h-48 object-cover rounded-lg"
            />
            <h2 className="text-sm font-normal mt-2 tracking-widest">{item.heading}</h2>
            <p className="text-sm text-black ">{item.category}</p>
            <p className='text-sm font-semibold mt-3'>{item.subHeading}</p>
            <div className='flex justify-between items-center'>
            <div>
            <p className="flex items-center mt-2"><Star size={16} /> {item.rating}{count}</p>
            <p className="mt-2 font-normal text-xs text-black">{item.price}</p>
            </div>
            <div className='bg-red p-2.5 text-white rounded-full'> <Handbag size={20} /></div>
            </div>
          </div>
        ))}
      </div>
    

      </div>
      </div>
    </div>
  )
}

export default OurProducts
