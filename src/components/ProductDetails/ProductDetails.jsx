import axios from 'axios'
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import Loading from '../Loading/Loading.jsx'
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay , Navigation, Pagination  } from 'swiper/modules';
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import  "./ProductDetails.css"
export default function ProductDetails() {
    let {id} =useParams()
     let [product , setProduct] = useState ([])
  let [loading , setLoading] = useState (true)
  async function getProduct() {
    let { data } = await axios.get(`https://ecommerce.routemisr.com/api/v1/products/${id}`)
    setProduct(data.data)
    setLoading(false)
 }

      useEffect(() => {
      getProduct()
      }, [])
    if (loading) return <Loading />
    
    return <>
        <div className="container">
            <div className="row gy-3 gy-md-0 my-5  justify-content-around align-items-center">
                <div className="col-md-4">

<Swiper
        modules={[Autoplay , Navigation , Pagination]}

      spaceBetween={10}
        slidesPerView={1}
        autoplay={{ delay: 3000, disableOnInteraction: false, pauseOnMouseEnter:true}}
                        loop={true}
                        pagination={{clickable:true}}
              breakpoints={{
  0: { slidesPerView: 1 },
  768: { slidesPerView: 1 },
  1024: { slidesPerView: 1 },
}}
    className='text-center p-4'>
                    
                            
                            {product.images?.map((img) =><SwiperSlide><img src={img } className='w-100' /></SwiperSlide> )}
      
    
     
      </Swiper>



                    
                    
                    {/* <img className='w-100' srcSet={product.imageCover} alt={`imageProductDetails ${product.title}`}  /> */}
                </div>
                <div className="col-md-8">
                    <div className="">
                         <h4 className='fs-title'>{product.title}</h4>
                    <p className='lead fs-6'>{product.description}</p>
                    <p className='lead fs-6'>{product.category.name}</p>
                    <p className='lead fs-6 text-main'>{product.price}: EGP</p>
                    </div>
                       <button className='btn bg-main text-white w-100'>Add To Cart</button>
                </div>
             
            </div>
        </div>
    </>
}
