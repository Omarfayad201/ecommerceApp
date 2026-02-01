import React from 'react'
import imgSlid1 from "../../assets/images/slider-image-1.jpeg"
import imgSlid2 from "../../assets/images/slider-image-3.jpeg"
import imgSlid3 from "../../assets/images/slider-image-3.jpeg"
import imgSlid4 from "../../assets/images/slider-image-2.jpeg"
import imgSlid5 from "../../assets/images/blog-img-2.jpeg"

export default function HomeCarousel() {
    return <>

        <div className="p-3">
  <div className="row g-0">

    {/* Left big slider/image */}
    <div className="col-md-8">
      <img src={imgSlid2} className="w-100 h-100 object-fit-cover" alt="" />
    </div>

    {/* Right two images */}
    <div className="col-md-4 d-flex flex-column">

      <div className="">
        <img src={imgSlid1} className="w-100 h-100 object-fit-cover" alt="" />
      </div>

      <div className="">
        <img src={imgSlid4} className="w-100 h-100 object-fit-cover" alt="" />
      </div>

    </div>

  </div>
</div>



    </>
}
