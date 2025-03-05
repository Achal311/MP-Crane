import React from 'react'
import CommonButtonTwo from '../CommonButtonTwo';
import {clientHome} from '/src/utils/constants.js';
import { useRef,useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';




const ClientSection = () => {
    // const slide1 = useRef(null);
    // const slide2 = useRef(null);
    let xPercent = 0;
    // useGSAP( () => {
    //     if(slide2.current){
    //         gsap.set(slide2.current, {x: slide2.current.getBoundingClientRect().width})
    //     }
    //     requestAnimationFrame(animate);
    //   }, []);
    useEffect(() => {
        gsap.set("#slide2", {x: '100%'})
        requestAnimationFrame(animate);
      }, []);

    

    // const animate = () => {
    //     if(xPercent > 0){
    //         xPercent = -100;
    //     }

    //     if(slide1.current && slide1.current){
    //         gsap.set(slide1.current, {xPercent: xPercent})
    //         gsap.set(slide2.current, {xPercent: xPercent})
    //     }
        
    //     requestAnimationFrame(animate);
    //     xPercent += 0.05;
    //   };

      const animate = () => {
        if(xPercent > 0){
            xPercent = -100;
        }
        gsap.set("#slide1", {xPercent: xPercent})
        gsap.set("#slide2", {xPercent: xPercent})
        requestAnimationFrame(animate);
        xPercent += 0.05;
      };
  return (
    <div className='min-height relative py-20 flex flex-col items-center gap-10'>
        <h1 className='heading'>Few of Our CLients</h1>
        <div className='screen-max-width overflow-hidden relative'>
            <Slider 
            id='slide1'
            // ref={slide1} 
            className='relative'/>
            <Slider 
            id='slide2'
            // ref={slide2} 
            className='absolute top-0 translate-x-[100%]'/>
        </div>
        <CommonButtonTwo text={'Discover all the companies partnering with use'} buttonText={'Clients'}/>
    </div>
  )
}

const Slider = (props)=>{
    const { className, ...attributes } = props;
    return(
        <div 
        // ref={ref} 
        {...attributes} className={`${className} flex gap-8 min-w-max pr-8`}>
            {
                clientHome.map((element, index)=>(
                    <img draggable='false' className='h-40' src={element} alt="" key={index}/>
                ))
            }
        </div>
    )
}
export default ClientSection