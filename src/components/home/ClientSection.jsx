import React from 'react'
import CommonButtonTwo from '../CommonButtonTwo';
import {clientHome} from '/src/utils/constants.js';
import { useRef,useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import {Link} from "react-router-dom";



const ClientSection = () => {
    const slide1Ref = useRef(null);
    const slide2Ref = useRef(null);
    const animationFrameId = useRef(null); // Store animation frame ID
    let xPercent = 0; 
    
      useEffect(() => {
        if (slide2Ref.current) {
            gsap.set(slide2Ref.current, { x: "100%" });
        }
        
        const animate = () => {
            if (xPercent > 0) {
                xPercent = -100;
            }

            if (slide1Ref.current && slide2Ref.current) {
                gsap.set(slide1Ref.current, { xPercent: xPercent });
                gsap.set(slide2Ref.current, { xPercent: xPercent });
            }

            xPercent += 0.05;
            animationFrameId.current = requestAnimationFrame(animate);
        };

        animationFrameId.current = requestAnimationFrame(animate);

        return () => {
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current); // ✅ Cleanup animation loop
            }
        };
    }, []);
  return (
    <div className='min-height relative py-20 flex flex-col items-center gap-10'>
        <h1 className='heading'>Few of Our CLients</h1>
        <div className='screen-max-width overflow-hidden relative'>
            <Slider 
            ref={slide1Ref} 
            className='relative'/>
            <Slider 
            ref={slide2Ref} 
            className='absolute top-0 translate-x-[100%]'/>
        </div>
        <Link draggable = 'false' to={'/discover#clients'}>
        <CommonButtonTwo text={'Discover all the companies partnering with use'} buttonText={'Clients'}/>
        </Link>
    </div>
  )
}

const Slider = React.forwardRef((props,ref)=>{
    const { className, ...attributes } = props;
    return(
        <div 
        ref={ref} 
        {...attributes} className={`${className} flex gap-8 min-w-max pr-8`}>
            {
                clientHome.map((element, index)=>(
                    <img draggable='false' className='h-40' src={element} alt="" key={index}/>
                ))
            }
        </div>
    )
})
export default ClientSection