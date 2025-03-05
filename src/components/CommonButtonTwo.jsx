import React from 'react'
import {useRef} from 'react';
import gsap from 'gsap';
import { ArrowUpRightIcon} from '@heroicons/react/24/solid';


const CommonButtonTwo = ({text, buttonText, ...attributes}) => {
    const circle = useRef(null);
    const btn = useRef(null);
    const icon = useRef(null);
    
    const manageMouseEnter = () => {
        gsap.to(btn.current, {backgroundColor : '#2F2F2F', color: 'white', duration : 0.25, ease: [0.16,1,0.3,1]});
        gsap.to(circle.current, {height: "110%",width: "110%", opacity:1, duration: 0.25, ease: [0.16,1,0.3,1]});
        gsap.to(icon.current, {stroke: 'white', color: 'white', duration: 0.25, ease: [0.16,1,0.3,1]});
    }
        
    const manageMouseLeave = () => {
        gsap.to(btn.current, {backgroundColor : 'transparent', color: '#2F2F2F', duration : 0.25, ease: [0.16,1,0.3,1]});
        gsap.to(circle.current, {height: "0%",width: "0%",opacity:0, duration: 0.25, ease: [0.16,1,0.3,1]});
        gsap.to(icon.current, {stroke: '#2F2F2F',color: '#2F2F2F', duration: 0.25, ease: [0.16,1,0.3,1]});
    }
  return (
    <div {...attributes} className='flex add-padding max-[500px]:flex-col justify-center items-center gap-3'>
        <p className='sub-heading'>{text}</p>
        <div className='flex gap-1 min-w-fit'>
            <div ref={btn} onMouseEnter={() => {manageMouseEnter()}} onMouseLeave={() => {manageMouseLeave()}} 
                className='flex justify-center items-center rounded-full h-8 min-w-fit border-2 border-greyBtn text-greyBtn cursor-pointer'>
                <p className='px-5 text-lg'>{buttonText}</p>
            </div>
            <div onMouseEnter={() => {manageMouseEnter()}} onMouseLeave={() => {manageMouseLeave()}} 
                className='flex relative justify-center items-center rounded-full min-h-8 min-w-8 border-2 border-greyBtn cursor-pointer'>
                <div ref={circle} className='h-[0] w-[0] bg-greyBtn absolute rounded-full -z-10'></div>
                <ArrowUpRightIcon ref={icon} className='text-greyBtn stroke-greyBtn h-4'/>
            </div>
        </div>
    </div>
  )
}

export default CommonButtonTwo