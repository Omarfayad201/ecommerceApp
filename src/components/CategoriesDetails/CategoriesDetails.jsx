import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../Loading/Loading.jsx'

export default function CategoriesDetails() {
    let { id } = useParams()
    let [speCategories, setSpeCategories] = useState([])
    let [loading , setLoading] =useState(true)
    async function SpeCategories() {
        let {data} = await axios.get(`https://ecommerce.routemisr.com/api/v1/categories/${id}`)
        console.log("llllllllllllllllll", data.data);
        setLoading(false)
        setSpeCategories(data.data)
        
    }
    useEffect(() => {
        SpeCategories()
    },[])
    return <>
  <div className="container">
          {loading?<Loading/>:  <div className="row my-5  justify-content-around align-items-center">
                <div className="col-md-4">
                 <img src={speCategories.image} className='w-100' alt=""  />
                </div>
                <div className="col-md-8">
                    <div className=" text-center my-3">
                        <h5 className='fs-2'>{ speCategories.name}</h5>
                    </div>
            
                </div>
             
            </div>}
        </div>
    </>
}
