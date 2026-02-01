import { useFormik } from 'formik'
import * as Yup from "yup"
import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Signin() {

  let [errMsg, setErrMsg] = useState("")
  let navigate = useNavigate()

 function sendDataToApi(values) {
   axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signin`, values).then((data) => {

     localStorage.setItem("token" , data.data.token)
     navigate("/home")
     
   }).catch(err => {
     setErrMsg(err.response.data.message)
     
   })
    
    
}

  function validationSchema () {
    const errors = Yup.object({

      email: Yup.string().email().required(),
      password: Yup.string().required().matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{7,}$/ , "password must contain uppercase, lowercase letters and numbers"),
    })
    return errors
}



  let login = useFormik({
    initialValues:{
     
      email: "",
      password: ""
    },
    validationSchema 
    
    ,
    onSubmit: (values) => {


      sendDataToApi(values)
      
    }
  })
 
  




  return <>
    <div className="container">
      <h3>login Now</h3>
      <form onSubmit={login.handleSubmit}>
        <label htmlFor="Email" className='fs-4 my-3'>Email :</label>
        <input onBlur={login.handleBlur} onChange={login.handleChange} type="email" className='form-control' id='Email' name='email' />
        {login.errors.email && login.touched.email ? <div className="alert alert-danger mt-3">{ login.errors.email}</div>:""}
        <label htmlFor="Password" className='fs-4 my-3'>Password :</label>
        <input onBlur={login.handleBlur} onChange={login.handleChange} type="password" className='form-control' id='Password' name='password' />
        {login.errors.password && login.touched.password? <div className="alert alert-danger mt-3">{ login.errors.password}</div>:""}
     {errMsg? <div className="alert alert-danger my-3">{errMsg}</div>:""}
        <button disabled={!(login.isValid && login.dirty)} type='submit' className='btn bg-main my-3 text-white'>Signin</button>
      </form>
  </div>
  </>
}


