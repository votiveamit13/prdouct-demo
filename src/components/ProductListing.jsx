import React, { useState } from "react";
import productsData from "./products/Products.json";
import AddProduct from "./AddProduct";
import { Star } from 'lucide-react';
import { Handbag } from 'lucide-react';
import Heading from "./Heading";
import ProductDetail from "./ProductDetail";

function ProductListing() {

  const [products, setProducts] = useState(productsData);
  const [count,setCount]=useState(0);

  const handleAddProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };
  return (
    <>
     
    <ProductDetail />
      <div className="bg-blue">
      <AddProduct add={handleAddProduct} />
      </div>
      <div className="p-4 container mx-auto">
      <div className="mt-16 text-black">
      <Heading title='Related PRODUCTS' />
      </div>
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
  

    </>
  )
}

export default ProductListing
