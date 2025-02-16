import {faviconIcon} from '../utils/assets';
import {motion, AnimatePresence} from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const InitialLoad = () => {
  const first = useRef(null);
  const logo = useRef(null);
  const second = useRef(null);
  let tl = gsap.timeline()
  let tl2 = gsap.timeline()
  const [dimension, setDimension] = useState({width: 0, height:0});

  useEffect( () => {
        setDimension({width: window.innerWidth, height: window.innerHeight})
    }, [])
  const initialPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width/2} ${dimension.height + 300} 0 ${dimension.height}  L0 0`
  const targetPath = `M0 0 L${dimension.width} 0 L${dimension.width} ${dimension.height} Q${dimension.width/2} ${dimension.height} 0 ${dimension.height}  L0 0`
  const curve = {
        initial: {
            d: initialPath,
            transition: {duration: 0.7, ease: [0.76, 0, 0.24, 1]}
        },
        exit: {
            d: targetPath,
            transition: {duration: 0.7, ease: [0.76, 0, 0.24, 1], delay: 0.3}
        }
    }

  useGSAP(()=>{
    tl.to(first.current, {y : '0%',duration : .25, ease: [0.76, 0, 0.24, 1]})
    .to(first.current, {x : '-17%',duration : .25, delay:0.55, ease: [0.76, 0, 0.24, 1]});
    gsap.to(logo.current, {y : '0%',duration : .3, delay:.8, ease: [0.76, 0, 0.24, 1]});
  });
  useGSAP(()=>{
    tl2.to(second.current, {y : '0%',duration : .25, delay:0.3, ease: [0.76, 0, 0.24, 1]})
    .to(second.current, {x : '25%',duration : .3, delay:0.25, ease: [0.76, 0, 0.24, 1]});
  });
  return (
    <motion.div  
    variants={slideUp} initial="initial" exit="exit"
    className="h-screen w-full bg-black text-white flex justify-end items-center origin-top fixed z-20">
      {dimension.width > 0 &&
          <svg className='absolute top-0 w-full  h-[calc(100%+300px)]'>
            <motion.path className='fill-black' variants={curve} initial="initial" exit="exit"></motion.path>
          </svg>
        }
        <div className="w-full flex h-20 justify-center items-center text-7xl font-bold overflow-hidden relative">
            <span ref={first} className='translate-y-full'>MP CRA</span>
            <img ref={logo} className='absolute -translate-y-[120%] h-20' src={faviconIcon} alt="" />
            <span ref={second} className='translate-y-full'>NE INDIA</span>
        </div>
        
        
    </motion.div>
  )
}

const slideUp = {
  initial: {
      top: 0
  },
  exit: {
      top: "-100vh",
      transition: {duration: 0.8, ease: [0.76, 0, 0.24, 1], delay: 0.2}
  }
}

export default InitialLoad