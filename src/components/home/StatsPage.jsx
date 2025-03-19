import React from 'react';
import {homeStats,homeCards} from '/src/utils/constants.js';
import CommonButton from '../CommonButton';
import { ArrowUpRightIcon, ArrowDownTrayIcon} from '@heroicons/react/24/solid';
import {statsImage} from '/src/utils/assets';
import {Link} from 'react-router-dom';
import {motion, AnimatePresence, useAnimation,useInView  } from 'motion/react';
import {useState,useEffect, useRef } from 'react';

const StatsPage = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-25% 0px" });
  return (
    <div ref={containerRef} className="min-height min-h-screen md:h-dvh relative pt-14 flex">
      <div className="screen-max-width flex items-center">
        <motion.div
          initial={{ opacity: 0, scale:0.5 }}
          animate={isInView ? { opacity: 1, scale:1 } : {}}
          transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
          className="bg-grey-300 min-height h-[90%] w-full max-xl:m-4 rounded-3xl flex flex-col gap-5 p-5"
        >
          {/* Top Section */}
          <div className="w-full flex-grow rounded-3xl flex gap-5 max-md:flex-col max-md:h-[50%]">
            <motion.div
              className="relative rounded-3xl min-h-40 overflow-hidden"
              initial={{ opacity: 0, x:-40 }}
              animate={isInView ? { opacity: 1, x:0 } : {}}
              transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1], delay:0.6 }}
            >
              <img src={statsImage} className="object-cover h-full w-full" alt="" />
              <p
                className="text-white absolute bottom-0 text-7xl font-semibold p-4 max-[955px]:text-6xl max-[825px]:text-5xl"
              >
                WHO WE ARE
              </p>
            </motion.div>

            {/* Cards Section */}
            <div
              className="rounded-3xl max-w-[35%] flex md:flex-col gap-5 max-[1130px]:max-w-[40%] max-md:max-w-full max-md:flex-wrap"
            >
              {homeCards.map((element, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.3, delay: 1 + (index * 0.2), ease:[0.76, 0, 0.24, 1] }}
                  className='w-full'
                >
                  <Cards element={element} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div
            className="w-full rounded-3xl flex justify-center gap-10 max-md:flex-wrap"
          
          >
            {homeStats.map((element, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.3, delay: 1.4 + (index*0.15),ease:[0.76, 0, 0.24, 1] }}
              >
                <Stats element={element} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  )
}

const Cards = ({element})=>{
    return(
      <div className='flex-grow bg-white rounded-3xl p-4 flex flex-col justify-between gap-2'>
          <div>
            <h3 className='text-2xl font-semibold max-[900px]:text-xl'>
            {element.heading}
            </h3>
            <p className='text-xl font-medium max-[900px]:text-lg'>{element.content}</p>
          </div>
          <div>
          <Link draggable='false' to={element.link}>
          <CommonButton buttonText={element.button} className='rounded-full w-max h-12 max-[900px]:h-10 max-md:mt-2'>
            {
              element.button === 'DOWNLOAD' ? 
              <ArrowDownTrayIcon className='text-black stroke-black h-[40%]'/> :
              <ArrowUpRightIcon className='text-black stroke-black h-[40%]'/>
            }
            
          </CommonButton>
          </Link>
          </div>
      </div>
    )
  }
  
  const Stats = ({element}) =>{
    return(
      <div className='flex items-center gap-4 min-h-fit' >
        <img src={element.img} alt="" className='h-20 max-[1020px]:h-16' />
        <div>
          <div className='text-3xl font-bold max-[1020px]:text-2xl' ><Counter from={0} to={element.number} duration={2}/>{element.numbersuffix}</div>
          <div className='text-lg font-medium max-[1020px]:text-base'>{element.name}</div>
        </div>
      </div>
    )
  }

  const Counter = ({ from = 0, to = 100, duration = 2 }) => {
    const controls = useAnimation();
    const [count, setCount] = useState(from);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true });
  
    useEffect(() => {
      if (isInView) {
        controls.start({
          value: to,
          transition: { duration, ease: "easeOut" },
        });
      }
    }, [isInView, controls, to]);
  
    return (
      <motion.span
        ref={ref}
        animate={controls}
        initial={{ value: from }}
        onUpdate={(latest) => setCount(Math.floor(latest.value))}
      >
        {count}
      </motion.span>
    );
  };

export default StatsPage