import React from 'react'

export default function Brand({item}) {
  return (
      <div className="col-md-3">
          <div className="text-center p-3">
              <img className='w-100' src={item.image} alt="" />
              <h5>{item.name}</h5>
          </div> 
    </div>
  )
}
