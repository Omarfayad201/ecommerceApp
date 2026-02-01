import React, { useContext, useEffect, useState } from 'react'
import { categoriesContext } from '../../context/CategoriesContext.jsx'
import { Link } from 'react-router-dom'
import Loading from '../Loading/Loading.jsx'

export default function Categories() {
  let [categories, setCategories] = useState([])
  let [loading ,setLoading] = useState(true)
  let { getCategories } = useContext(categoriesContext)
  useEffect(() => {
    (async () => {
      let data = await getCategories()
      setLoading(false)
      
      setCategories(data?.data)

     })()
   },[])
  return <><div className="container">
    {loading ? <Loading /> : <div className="row">
    
    {categories?.map((item) => (
        
      <div key={item._id} className='col-md-3 text-center'>
        <Link to={`/categories-details/${item._id}`}>
          <img height={300} srcSet={item.image} className='w-100' alt="" />
          <h5>{item.name}</h5>
        </Link>
           
      </div>
        
       
        
      ))
  }</div>}
  </div>
  </>
}
