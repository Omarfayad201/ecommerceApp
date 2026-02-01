import React, { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { cartContext } from '../../context/CartContext.jsx'
import { toast } from 'react-toastify'

export default function Product({ item }) {
  let { addProduct, setCounter, counter } = useContext(cartContext)
  let [btnLoading , setBtnLoading] = useState(true)
    
  async function addProductToCart(id) {
    setBtnLoading(false)
    let data = await addProduct(id)
    if (data.status == 'success') {
      toast.success("Product Added Successfully")
      setCounter(data.numOfCartItems)
    setBtnLoading(true)
      
    }
    
  }


   
  return <>
   
        
        <div className="products-item product rounded-3 p-3 cursor-pointer">
            <Link to={`/product-details/${item._id}`}>
              <img srcSet={item.imageCover} className='w-100' alt="img_products" />
              <span className='text-main'>{item.category.name}</span>
              <h6 className='py-2'>{item.title.split(" ").slice(0, 2).join(" ")}</h6>
              <div className="d-flex justify-content-between">
                <div className=""><h6>{item.price}: EGP</h6></div>
                <div className=""><span><i className="fa-solid fa-star rating-color"></i> {item.ratingsAverage}</span></div>
              </div>
            </Link>
              
        <button disabled={!btnLoading} onClick={() => addProductToCart(item._id)} className='btn bg-main text-white w-100'>
              {btnLoading? "Add To Cart" : "Loading..."}
              </button>
          </div>
    </>
}
