import axios from 'axios'
import React, { useEffect, useState } from 'react'
import Brand from '../Brand/Brand.jsx'
import Loading from '../Loading/Loading.jsx'

export default function Brands() {

  let [brands, setBrands] = useState([])
  let [loading , setLoading] = useState(true)
  async function getBrands() {
    let {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/brands`) 
    setBrands(data?.data)
    setLoading(false)
    
  }

  useEffect(() => {
    getBrands()
  },[])
  return <>
    {loading?<Loading/>:    <div className="container">
      <div className="row">
        {brands.map((item) => (
          <Brand key={item._id} item={item} />
        ))}
      </div>
 </div>}

  </>
}
