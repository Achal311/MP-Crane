import React from 'react'
import {aboutImg2} from '/src/utils/assets';


function AboutThree() {
  return (
    <div className=''>
        <div className='screen-max-width py-2'>
            <p className='sub-heading-left font-medium'>Quality, Delivery, Service: Our Cornerstones of Success</p>
            <p className='text-xl py-5'>
            Product quality, on-time delivery, and exceptional service are the pillars upon which MP Cranes stands strong.  Our state-of-the-art manufacturing facility in Ahmedabad, Gujarat, allows us to maintain these high standards consistently.  But our reach extends far beyond India's borders. MP Cranes has spread its wings internationally, earning a reputation for exceptional product quality and unmatched after-sales service, empowering businesses worldwide.
            </p>
        </div>
        <div className='w-full pt-5 relative'>
            <img draggable='false' src={aboutImg2} className='h-80 w-full object-cover rounded-3xl object-[25%_75%]' alt="" />
        </div>
    </div>
  )
}

export default AboutThree