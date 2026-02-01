import React, { useContext, useEffect, useState } from 'react'
import { cartContext } from '../../context/CartContext.jsx'
import Loading from '../Loading/Loading.jsx'
import { toast } from 'react-toastify'
import { Link } from 'react-router-dom'
import "./Cart.css"

export default function Cart() {
let {getUserCart,deleteProductFromCart,setCounter,updateCartQuantity} = useContext(cartContext)
  let [cartItem, setCartItem] = useState(null)
  let [loading, setLoading] = useState(true)
  
  let [isLoading, setIsLoading] = useState(true)


     
  async function removeItemFromCart(id) {
    let data = await deleteProductFromCart(id)
    
    if (data.status == "success") {
      toast.error("product Deleted Successfully")
      setCartItem(data?.data)
      setCounter(data.numOfCartItems)
    }
   
  }
  
  async function updateItemFromCart(id, count) {
    
    if(isLoading) toast.success("Loading...")
    let data = await updateCartQuantity(id,count)
    if (data?.status == "success") {
      toast.success("Product Update Successfully")
      setCartItem(data?.data)
    }
    
    
    
   
   }

  useEffect(() => {
    (async() => {
      let { data } = await getUserCart()
      if (data?.response?.data.statusMsg == "fail") {
        setCartItem(null) 
      } else {
        
      setCartItem(data) 
      setLoading(false)
      }
     
        })()
  }, [])

 

  if (loading) return <Loading />
  if (!cartItem || cartItem.products.length == 0) return <>
    <div className="container d-flex justify-content-center align-items-center">
      <div className=" text-center my-5">
        <p className='fs-1'>Your <span className='fs-1 text-main'>Cart Is</span>  Empty 🛒</p>
      </div>
    </div>
  </>
  return <>
    <div className="container bg-main-light">
      
      {cartItem.totalCartPrice?<div className="cartItems">
         <h4 className='fs-2'>Shop Cart</h4>
       
        {cartItem.products.map((item) => {
          return <div key={item._id} className="row align-items-center border-bottom p-2">
            <div className="col-md-2">
              <img srcSet={item.product.imageCover} className='w-100' alt="" />
            </div>
            <div className="col-md-10 d-flex justify-content-between">
              <div className="cartItem-products">
                <h4>{item.product.title}</h4>
                <p className='text-main'>Price: {item.price}</p>
                <button onClick={()=>{removeItemFromCart(item.product._id)}} className='border-0 bg-transparent'><i className="fa-regular fa-trash-can text-main"></i> Remove</button>
              </div>
              <div className="countItem">
                <button onClick={()=>updateItemFromCart(item.product.id,item.count+1)} className='btn bor' >+</button>
                <span className='px-2'>{item.count}</span>
                <button onClick={()=>updateItemFromCart(item.product.id,item.count-1)} className='btn bor'>-</button>
              </div>
            </div>

          </div>
         
         
         })}

      </div> : <Loading />}
      <div className=" d-flex justify-content-between align-items-center my-3"><h5 className='text-main fs-3 py-2'>Total Price: {cartItem.totalCartPrice}</h5>
       
        <Link to={`/address/${cartItem?._id}`} className='btn bg-main text-white w-25'>Place Order</Link></div>
        
      
    </div>
/
  
  </>
}
