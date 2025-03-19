import React from 'react'
import {services} from '/src/utils/constants';
import {starIcon,aboutImg2} from '/src/utils/assets';
import {useState,useEffect, useRef } from 'react';
import { ArrowRightIcon} from '@heroicons/react/24/solid';
import {motion,AnimatePresence} from 'motion/react';
import useMeasure from 'react-use-measure';

function Services() {
    const [activeIndex, setActiveIndex] = useState(0);
    let [ref, {height}] = useMeasure();
  return (
    <div className='flex flex-col pb-4 h-full'>
        <div className='screen-max-width py-2'>
            <p className='sub-heading-left font-medium'>MP Crane: Your One-Stop Shop for Comprehensive Crane Solutions</p>
            <p className='text-xl py-5'>
            At MP Crane, we understand the critical role that efficient material handling plays in your operations. That's why we offer a comprehensive suite of services to ensure you have the right crane solution for your specific needs. From initial concept to final handover, our team of experienced professionals is here to guide you every step of the way.
            </p>
        </div>
        <div className='w-full screen-max-width pt-5 relative gap-10 flex-1 flex justify-between items-start'>
            <div className='flex-[1]'>
                <p className='text-lg font-medium pb-2'>Our Services:</p>
                <div className=''>
                {
                    services.map((ele,index)=>(
                        <motion.div key={index} onClick={()=>{setActiveIndex(index); console.log(height)}} animate={{backgroundColor: activeIndex === index ? "#00000015" : "#FFFFFF"}} transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }} className={`py-4 px-4 cursor-pointer items-center  border-b-2 border-black flex justify-between gap-4`}>
                           <div className='flex gap-4'>
                           <img src={starIcon} alt="" /> 
                           <p>{ele.heading}</p>
                           </div>
                           <motion.div 
                            animate={{ rotate: activeIndex === index ? -45 : 0 }} 
                            transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}>
                                <ArrowRightIcon className="h-5" />
                           </motion.div>
                        </motion.div>
                    ))
                }
                </div>
            </div>
            <motion.div animate={{height: height}} transition={{duration:0.1, ease: [0.76, 0, 0.24, 1]}}  className='flex-[2] relative overflow-hidden w-full'>
                
                    <AnimatePresence>
                        <motion.div ref={ref} key={activeIndex}
                                initial={{y:'100%', opacity:0.5}}
                                animate={{y:0, opacity:1}}
                                exit={{y:'-100%', opacity:0.5}}
                                transition={{duration:0.8, ease: [0.76, 0, 0.24, 1]}} className='absolute bg-grey-300 rounded-md'>
                                <div className='flex flex-col p-4'>
                                    <p className='text-lg font-medium py-2'>{services[activeIndex].heading}</p>
                                    <img src={services[activeIndex].image} className='h-44 rounded-md object-[25%_60%] object-cover' alt="" />
                                    <p className='py-2'>{services[activeIndex].content}</p>
                                </div>
                        </motion.div>
                    </AnimatePresence>
                
            </motion.div>
        </div>
    </div>
  )
}

export default Services