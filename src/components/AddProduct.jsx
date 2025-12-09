
import React, { useState } from "react";
import addProduct from "../assets/products/add-product.png";
import ButtonRounded from "./button/ButtonRounded";

function AddProduct({ add }) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      heading: name,
      price: `$${price}`,
      category,
      image: "/images/default.jpg",
      subHeading: "",
      rating: 0
    };

    add(newProduct);

    setName("");
    setPrice("");
    setCategory("");
  };


  return (
    <div className="bg-bg-main grid md:grid-cols-2 grid-cols-1">
    <div className="flex justify-center items-center">
     <form
      onSubmit={handleSubmit}
      className="p-4 max-w-xl space-y-3"
    >
      <h2 className="text-3xl font-semibold text-white mb-5">Add New Product</h2>


      <input
        type="text"
        placeholder="Product Name"
        className="w-full border text-black p-5 rounded-lg bg-white text-sm font-semibold focus:outline-none"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Price"
        className="w-full border text-black p-5 rounded-lg bg-white text-sm font-semibold focus:outline-none appearance-none"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

   
      <select name="" id=""  onChange={(e) => setCategory(e.target.value)} className="w-full border text-black p-5 rounded-lg bg-white text-sm font-semibold focus:outline-none">
        <option value={category}>A</option>
        <option value="">B</option>
        <option value="">C</option>
      </select>

    
      <div className="mt-9">
      <ButtonRounded title=' Add Product' />
      </div>
    </form>
    </div>
    <div>
      <img src={addProduct} alt="" />
    </div>
  

      





    </div>
  )
}

export default AddProduct
