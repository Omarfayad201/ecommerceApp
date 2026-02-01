import React, { useContext, useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Products from '../Products/Products.jsx';
import { Autoplay } from 'swiper/modules';
import "./Home.css"
import { categoriesContext } from '../../context/CategoriesContext.jsx';
import HomeCarousel from '../HomeCarousel/HomeCarousel.jsx';
import Loading from '../Loading/Loading.jsx';
export default function Home() {

  let [categories, setCategories] = useState([])
  let [loading , setLoading] = useState(true)
  let {getCategories} = useContext(categoriesContext)
  
  useEffect(() => {
    (async () => {
      let data = await getCategories()
      
      setCategories(data?.data)
      setLoading(false)
      
    })()
  },[])
  return <>
    
    {loading?<Loading/>:<div className="container">
{/* home Slider */}

      
      <div className="">
        <HomeCarousel/>
</div>
      {/* slider category */}
      <Swiper
        modules={[Autoplay]}

      spaceBetween={10}
        slidesPerView={4}
        autoplay={{ delay: 3000, disableOnInteraction: false, }}
        loop={true}
              breakpoints={{
  0: { slidesPerView: 2 },
  768: { slidesPerView: 3 },
  1024: { slidesPerView: 4 },
}}
    className='text-center p-4'>
        {categories.map((item) => {
          return <SwiperSlide key={item._id} className=''>

            <div className="text-center cursor-pointer">
            <img srcSet={item?.image} alt="" className='' />
            <h5 className='py-3'>{item.name}</h5>
            </div>
          
          </SwiperSlide>
     
      })}
    
     
      </Swiper>

     
      {/* display products? */}

      <Products showInput={ false} />

    </div>}
    



  </>
}
