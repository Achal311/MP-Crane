import {bgImageCaro} from '/src/utils/constants.js';
import { useEffect, useRef, useState } from 'react';
import {motion, AnimatePresence} from 'motion/react';
import {NavLink} from 'react-router-dom';
import CommonButton from '../CommonButton';
import { ArrowUpRightIcon} from '@heroicons/react/24/solid';
import { wrap } from 'popmotion';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const Landing = ({hasAnimated,setHasAnimated}) => {
    const [page, setPage] = useState(0);
    const [isWindowFocused, setIsWindowFocused] = useState(true);
    const innerCircle = useRef(null);
    const outerCircle = useRef(null);
    let timelineInnerCircle = useRef(null);
    let timelineOuterCircle = useRef(null);
    const imageIndex = wrap(0, bgImageCaro.length, page);
    const [tuple, setTuple] = useState([null,page]); //prev,current
    const delay = 0;
   
    if(tuple[1]!=page){
        setTuple([tuple[1],page]);
    }
    let prev = tuple[0];
    let direction = page > prev ? 'increasing' : 'decreasing';
    const variants = {
        initial:(direction)=>({x: direction === 'increasing' ? '100%' : '-100%'}),
        animate:{x:0},
        exit:(direction)=>({x: direction === 'increasing' ? '-100%' : '100%'}),
    }

    // useGSAP(()=>{
    //   timelineInnerCircle.current = gsap.timeline();
    //   timelineOuterCircle.current = gsap.timeline();
    //   timelineInnerCircle.current
    //     .to(innerCircle.current, {scale: 0, duration: 0, y: 70,opacity: 1, delay: delay},)
    //     .to(innerCircle.current, {scale: 1.2, duration: 0.25, y:0,opacity: 1, ease: [0.76, 0, 0.24, 1]},)
    //     .to(innerCircle.current, {width: 140, scale: 1, duration: 0.4, y:0,opacity: 1, ease: [0.76, 0, 0.24, 1], delay: 0.35},)
    //   timelineOuterCircle.current
    //     .to(outerCircle.current, {scale: 0, duration: 0, y: 70, opacity: 1, delay: delay},)
    //     .to(outerCircle.current, {scale: 1.8, duration: 0.25, y:0, opacity: 1, ease: [0.76, 0, 0.24, 1],},)
    //     .to(outerCircle.current, {scale: 1, duration: 0.2, y:0,opacity: 1, ease: [0.76, 0, 0.24, 1], delay: 0.2},)
    //     .to(outerCircle.current, {opacity: 0, duration:0},)
    // });

    useEffect(() => {
      const handleFocus = () => setIsWindowFocused(true);
      const handleBlur = () => setIsWindowFocused(false);
  
      window.addEventListener("focus", handleFocus);
      window.addEventListener("blur", handleBlur);
  
      return () => {
        window.removeEventListener("focus", handleFocus);
        window.removeEventListener("blur", handleBlur);
      };
    }, []);

    useEffect(() => {
      if(isWindowFocused){
        const interval = setInterval(() => 
          setPage(page+1)
        , 4500);
        //Clearing the interval
        return () => clearInterval(interval);
      }
  }, [isWindowFocused,page]);

  
    
  return (
    <div className="min-height h-svh relative pt-14 pb-4 px-4">
      {/* Image Slider */}
      <motion.div 
      initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.8, delay : !hasAnimated ? 1.6 : 0, ease: [0.76, 0, 0.24, 1]}} 
      className="h-full w-full rounded-[30px] overflow-hidden relative bg-black">      
        <AnimatePresence initial={false} custom={direction}>
        <motion.div
        key={imageIndex}
        variants={variants}
        custom={direction}
            initial={'initial'}
            animate={'animate'}
            exit={'exit'}
            transition={{ease:[0.76, 0, 0.24, 1], duration: 1.3}}
         className={`absolute w-full h-full flex items-center justify-center text-white font-semibold`}>
            <motion.img 
            draggable={false} src={bgImageCaro[imageIndex]} alt="" className='object-cover h-full w-full' />
        </motion.div>
        </AnimatePresence>
        {/* <div className='absolute flex justify-center items-center w-full bottom-0 py-14'>
          <div className='relative'>
            <div ref={outerCircle} className='bg-white opacity-0 h-10 w-10 text-white rounded-full absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'></div>
            <div ref={innerCircle} className='bg-greyBtn-100 border opacity-0 border-white-100 h-10 w-10 glassEffect rounded-full absolute top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'></div>
          </div>
        </div> */}
      
      </motion.div>
      {/* Header and Subheader */}
      <div className=' px-4 w-full absolute text-white top-[50%] left-[50%] translate-x-[-50%] translate-y-[-50%]'>
          <motion.h1 initial={!hasAnimated ? {x: '-100vw'} : {}} animate={!hasAnimated ? { x: 0 } : {}} transition={{duration:0.8, delay: 1.5, ease: [0.76, 0, 0.24, 1]}} onAnimationComplete={() => setHasAnimated(true)} className=' font-outfit font-semibold text-center tracking-wider py-2 text-9xl max-[1200px]:text-8xl max-sm:text-6xl'>MP CRANE INDIA</motion.h1>
          <motion.h2 initial={!hasAnimated ?{x: '100vw'}: {}} animate={!hasAnimated ?{x: 0}: {}} transition={{duration:0.8, delay:  1.5, ease: [0.76, 0, 0.24, 1]}}  className=' text-center text-4xl font-medium tracking-tight py-1 max-lg:text-3xl max-sm:text-xl px-8'>Lifting Your Business to New Heights</motion.h2>
          <motion.div initial={!hasAnimated ?{y:'100vh'}: {}} animate={!hasAnimated ?{y: 0}: {}} transition={{duration:0.8,delay: 1.6, ease: [0.76, 0, 0.24, 1]}}  className=' flex items-center pt-8 justify-center'>
            <NavLink draggable="false" to='/contact' className='text-xl max-sm:text-base font-semibold'>
              <CommonButton lightButton={true} buttonText='Enquire Now' className='rounded-full w-max h-14 max-sm:h-12'>
                <ArrowUpRightIcon className='text-white stroke-white h-[40%]'/>
              </CommonButton>
            </NavLink>
          </motion.div>
      </div>
    </div>
  )
}

export default Landing