import { useFormik } from 'formik'
import * as Yup from "yup"
import React, { useContext, useState } from 'react'
import axios from 'axios'
import { useNavigate, useParams } from 'react-router-dom'
import { cartContext } from '../../context/CartContext.jsx'



//Component function
export default function Address() {

//React Hooks
  let { pay } = useContext(cartContext)
  let [errMsg, setErrMsg] = useState("")
  let [isLoading, setIsLoading] = useState(false)
  let navigate = useNavigate()
    let { id } = useParams()
    
    //api Functions
 async function sendDataToApi(values) {
 setIsLoading(true)
     let  data  = await pay(id, values)
     
     if (data.status == "success") {
         setIsLoading(false)
      window.location.href = data.session.url  // Api Return localHost 3000 but this viteProject when u try to back or go to orderPage after payed error
  }
    
}




  let address = useFormik({
    initialValues:{
     
      details: "",
      phone: "",
      city: "",
    },
    onSubmit: (values) => {

      sendDataToApi(values)
      
    }
  })
 
  




  return <>
    <div className="container">
      <h3 className='py-3'>Your Address Info </h3>
      <form onSubmit={address.handleSubmit}>
        <label htmlFor="details" className='fs-4 my-3'>Details :</label>
        <input onBlur={address.handleBlur} onChange={address.handleChange} type="text" className='form-control' id='details' name='details' />
        <label htmlFor="phone" className='fs-4 my-3'>Phone :</label>
        <input onBlur={address.handleBlur} onChange={address.handleChange} type="text" className='form-control' id='phone' name='phone' />
        {address.errors.password && address.touched.password? <div className="alert alert-danger mt-3">{ address.errors.password}</div>:""}
        <label htmlFor="city" className='fs-4 my-3'>City :</label>
    <input onBlur={address.handleBlur} onChange={address.handleChange} type="text" className='form-control' id='city' name='city' />
 <button disabled={!(address.isValid && address.dirty)} type='submit' className='btn bg-main my-3 text-white'>{isLoading?<i className="fa-solid fa-spinner fa-spin"></i>:"Pay" }</button>
      </form>
  </div>
  </>
}


