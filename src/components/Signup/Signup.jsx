import { useFormik } from 'formik'
import * as Yup from "yup"
import React, { useState } from 'react'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

export default function Signup() {

  let [errMsg, setErrMsg] = useState("")
  let navigate = useNavigate()

 function sendDataToApi(values) {
   axios.post(`https://ecommerce.routemisr.com/api/v1/auth/signup`, values).then((data) => {

     navigate("/signin")
     
   }).catch(err => {
     setErrMsg(err.response.data.message)
     
   })
    
    
}

  function validationSchema () {
    const errors = Yup.object({
      name: Yup.string().min(2).max(20).required(),
      email: Yup.string().email().required(),
      password: Yup.string().required().matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{7,}$/ , "password must contain uppercase, lowercase letters and numbers"),
      rePassword: Yup.string().required().oneOf([Yup.ref("password")])
    })
    return errors
}



  let register = useFormik({
    initialValues:{
      name: "",
      email: "",
      password: "",
      rePassword:""
    },
    validationSchema 
    ,
    onSubmit: (values) => {
      sendDataToApi(values)
      
    }
  })
  




  return <>
    <div className="container">
      <h3>Register Now</h3>
      <form onSubmit={register.handleSubmit}>
        <label htmlFor="Name" className='fs-4 my-3'>Name :</label>
        <input onBlur={register.handleBlur} onChange={register.handleChange} type="text" className='form-control' id='Name' name='name' />
        {register.errors.name && register.touched.name ? <div className="alert alert-danger mt-3">{ register.errors.name}</div>:""}
        <label htmlFor="Email" className='fs-4 my-3'>Email :</label>
        <input onBlur={register.handleBlur} onChange={register.handleChange} type="email" className='form-control' id='Email' name='email' />
        {register.errors.email && register.touched.email ? <div className="alert alert-danger mt-3">{ register.errors.email}</div>:""}
        <label htmlFor="Password" className='fs-4 my-3'>Password :</label>
        <input onBlur={register.handleBlur} onChange={register.handleChange} type="password" className='form-control' id='Password' name='password' />
        {register.errors.password && register.touched.password? <div className="alert alert-danger mt-3">{ register.errors.password}</div>:""}
        <label htmlFor="RePassword" className='fs-4 my-3'>RePassword :</label>
        <input onBlur={register.handleBlur} onChange={register.handleChange} type="password" className='form-control' id='RePassword' name='rePassword' />
        {register.errors.rePassword && register.touched.rePassword? <div className="alert alert-danger mt-3">{ register.errors.rePassword}</div>:""}
       {errMsg? <div className="alert alert-danger my-3">{errMsg}</div>:""}
        <button disabled={!(register.isValid && register.dirty)} type='submit' className='btn bg-main my-3 text-white'>Signup</button>
      </form>
  </div>
  </>
}


