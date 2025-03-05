import CommonButton from '../CommonButton';
import {productLists} from '/src/utils/constants.js';
import { ArrowUpRightIcon, ChevronRightIcon, ChevronLeftIcon} from '@heroicons/react/24/solid';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import {motion} from 'motion/react';
import {Link} from 'react-router-dom';

const ProductSlider = () =>{
  const track = useRef(null);
  const [subtractedValue, setSubtractedValue] = useState(3);

  useEffect(() => {
    const updateSubtractedValue = () => {
      if (window.innerWidth <= 720) {
        setSubtractedValue(1); // Mobile
      } else if (window.innerWidth <= 1024) {
        setSubtractedValue(2); // Tablet
      } else {
        setSubtractedValue(3); // Desktop
      }
    };

    updateSubtractedValue(); // Initial check
    window.addEventListener("resize", updateSubtractedValue); // Update on resize

    return () => window.removeEventListener("resize", updateSubtractedValue); // Cleanup
  }, []);

  const last = productLists.length - subtractedValue;
  const [count, setCount] = useState(0);
  const right = () => {
    gsap.to(track.current, {x: `-${16.25 + 16.25*count}rem`, duration : 0.44, ease: [0.76, 0, 0.24, 1]});
  }
  const left = () => {
    gsap.to(track.current, {x: `${16.25 - 16.25*count}rem`, duration : 0.44, ease: [0.76, 0, 0.24, 1]});
  }
  return (
    <div className='min-h-[700px] max-md:h-dvh md:h-dvh relative pt-14'>
      <div className='flex flex-col h-full p-10 justify-center items-center gap-4'>
        <div>
          <h1 className='heading'>Our Products</h1>
          <h2 className='sub-heading'>Built to Last, Engineered to Perform.</h2>
        </div>
        <div className='min-h-[394px] relative bg-grey-300 rounded-3xl flex flex-grow w-[55rem] max-[1024px]:w-[38.75rem] max-[720px]:w-[22.5rem] justify-center'>
          <div className='flex items-center justify-between w-full p-3'>
            <div className={`h-8 w-8 ${count !=0 ? 'bg-greyBtn cursor-pointer': ''} rounded-full `}>
              {
                count !=0 && (
                  <ChevronLeftIcon onClick={()=>{setCount(count-1);left()}} className='text-white stroke-white stroke-2 p-2'/>
                )
              }
              
            </div>
            <div  className={`h-8 w-8 ${count < last ? 'bg-greyBtn cursor-pointer': ''} rounded-full `}>
              {
                count < last && (
                  <ChevronRightIcon onClick={()=>{setCount(count+1); right()}} className='text-white stroke-white stroke-2 p-2'/>
                )
              }
           
            </div>
          </div>
          <div className='w-[47.5rem] max-[1024px]:w-[31.25rem] max-[720px]:w-[15rem] absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex py-6 h-full overflow-hidden'>
            <div ref={track} className={`flex gap-5`}>
              {
                productLists.map((element, index)=>(
                  <Link to={`/products/${element.productPath}`} key={index} draggable='false' >
                    <Cards  element={element}/>
                  </Link>
                ))
              }
            </div>
          </div>
        </div>
        <div className='p-2'>
          <Link to={'/products'} draggable='false' >
            <CommonButton buttonText={'VIEW ALL'} className='rounded-full w-max h-12 max-[900px]:h-10 max-md:mt-2 '>
              <ArrowUpRightIcon className='text-black stroke-black h-[40%]'/>
            </CommonButton>
          </Link>
        </div>
      </div>
    </div>
  )
}

const Cards = ({element}) => {
  const circle = useRef(null);
  const img = useRef(null);
  const [isIconVisible , setIsIconVisible] = useState(false);
  // const circle = useRef(null);
  const manageMouseEnter = () => {
    gsap.to(circle.current, {height : '100%', width: '100%', duration : 0.25, ease: [0.16,1,0.3,1]});
    gsap.to(img.current, {scale: 1.1, duration : 0.4, ease: [0.16,1,0.3,1]});
    setIsIconVisible(true);
  }

  const manageMouseLeave = () => {
      gsap.to(circle.current, {height : '20%', width: '20%', duration : 0.25, ease: [0.16,1,0.3,1]});
      gsap.to(img.current, {scale: 1, duration : 0.4, ease: [0.16,1,0.3,1]});
      setIsIconVisible(false);
  }
  return(
    <div className='h-full w-60 bg-white rounded-2xl overflow-hidden relative flex flex-col justify-between' onMouseEnter={() => {manageMouseEnter()}} onMouseLeave={() => {manageMouseLeave()}}>
      <p className='p-3 font-semibold'>{element.product}</p>
      <div className='m-3 h-8 flex justify-between items-center'>
        <p className=' font-semibold'>{element.detailsPair[0].details}</p>
        <div className='relative h-[100%] aspect-square rounded-full flex items-center justify-center'>
        <div ref={circle} className='h-[20%] w-[20%] bg-black rounded-full'></div>
        <motion.div animate={{opacity : isIconVisible ? 1 : 0}} transition={{duration: 0.2}} className='absolute  h-full w-full flex items-center justify-center opacity-0'>
          <ArrowUpRightIcon className='text-white stroke-white h-[50%]'/>
        </motion.div>
        </div>
      </div>
      <img draggable='false' ref={img} src={element.productImg} className='absolute top-[50%] -translate-y-[50%]' alt="" />
    </div>
  )
}

export default ProductSlider