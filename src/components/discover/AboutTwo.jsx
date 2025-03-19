import React from 'react'
import {aboutImg} from '/src/utils/assets';


function AboutTwo() {
  return (
    <div>
        <div className='screen-max-width py-2'>
            <p className='sub-heading-left font-medium'>Complete Solutions. Unwavering Commitment.</p>
            <p className='text-xl py-5'>
            At MP Cranes, we go beyond simply offering equipment. We provide a comprehensive solution for safe and efficient lifting. Our dedicated team of design engineers, production specialists, and service professionals collaborate seamlessly to support you every step of the way, from initial design and manufacturing to installation and after-sales care.
            </p>
        </div>
        <div className='w-full pt-5 relative'>
            <img draggable='false' src={aboutImg} className='h-80 w-full object-cover rounded-3xl object-[25%_75%]' alt="" />
        </div>
    </div>
  )
}

export default AboutTwo