import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Product from '../Product/Product.jsx';
import Loading from '../Loading/Loading.jsx';
import { useQuery } from '@tanstack/react-query';

export default function Products({showInput=true}) {
  function getProduct() {
    return axios.get(`https://ecommerce.routemisr.com/api/v1/products`)
  }
  let {data ,isLoading , isFetched} = useQuery({queryKey:["getProduct" ], queryFn:getProduct})
let [searchArr , setSearchArr] = useState([])
  function searchProducts(e) {
    let val = e.target.value
    let newArr = data?.data.data.filter((ele) => ele?.title?.toLowerCase().trim().includes(val.toLowerCase().trim()))
    setSearchArr(newArr)
  }
 if(isLoading) return <Loading/>
  return <>
    
    <div className="container py-5">
      {showInput && (<div className=" mx-auto bg-main-light p-4 d-flex flex-column justify-content-center align-items-center">
        <label className='fs-2 py-4 text-main' htmlFor="Item">Find Product</label>
      <input id='Item' type="text" className='form-control w-75 ' onChange={searchProducts}/>
    </div>)}
         
      <div className="row">

        {
          searchArr.length?searchArr.map((item) => (
          <div key={item._id} className="col-md-2 p-2 ">
            <Product item={item} />
        </div>
        )):data?.data.data.map((item) => (
          <div key={item._id} className="col-md-2 p-2 ">
            <Product item={item} />
        </div>
        ))
        }
        
      </div>
  </div>
  </>
}
