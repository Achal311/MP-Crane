import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import {motion} from 'motion/react';


const CommonButton = ({lightButton, buttonText,children, ...attributes}) => {
    const circle = useRef(null);
    const circleIndicator = useRef(null);
    let timeline = useRef(null);
    let timeoutId = null; 
    const [isIconVisible , setIsIconVisible] = useState(false);
    useEffect( () => {
      timeline.current = gsap.timeline({paused: true})
      timeline.current
        .to(circle.current, {top: "100%", scale: 1, duration: 0}, "initial")
        .to(circle.current, {top: "-25%", scale: 1.2, duration: 0.3, ease: "power3.in"}, "enter")
        .to(circle.current, {top: "-150%", scale: 1, duration: 0.25}, "exit");
    }, []);
  
    const manageMouseEnter = () => {
      if(timeoutId) clearTimeout(timeoutId);
      timeline.current.tweenFromTo('enter', 'exit');
      gsap.to(circleIndicator.current, {height : '100%', width: '100%', duration : 0.25, ease: [0.16,1,0.3,1]});
      setIsIconVisible(true);
    }
  
    const manageMouseLeave = () => {
        timeoutId = setTimeout( () => {
        timeline.current.play();
        gsap.to(circleIndicator.current, {height : '20%', width: '20%', duration : 0.25, ease: [0.16,1,0.3,1]});
        setIsIconVisible(false);
      }, 250);
    }
    return (
          <div {...attributes} onMouseEnter={() => {manageMouseEnter()}} onMouseLeave={() => {manageMouseLeave()}}>
              <div className={`overflow-hidden relative h-full  ${lightButton ? 'bg-white' : 'bg-greyBtn'}  text-white rounded-full`}>
              <div ref={circle} className={`h-[150%] left-0 w-full top-[100%] ${lightButton ? 'bg-grey-300' : 'bg-black'}  absolute rounded-[50%]`}></div>
                  <div className={`flex items-center h-full justify-between px-2`}>
                  <p className={`relative pl-5 pr-2 ${lightButton ? 'text-black' : 'text-white'}`}>{buttonText}</p>
                  <div className={`relative h-[calc(100%-16px)] aspect-square rounded-full ${lightButton ? 'bg-white' : 'bg-greyBtn'} flex items-center justify-center`}>
                    <div ref={circleIndicator} className={` h-[20%] w-[20%]  ${lightButton ? 'bg-black' : 'bg-white'} rounded-full`}></div>
                    <motion.div animate={{opacity : isIconVisible ? 1 : 0}} transition={{duration: 0.2}} className='absolute  h-full w-full flex items-center justify-center opacity-0'>
                    {
                        children
                    }
                    </motion.div>
                  </div>
                  </div>
              </div>
          </div>
    )
}

export default CommonButton