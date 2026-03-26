import gsap from 'gsap';
import { useEffect, useRef } from 'react';

const ContactButton = () => {
  const circle = useRef(null);
  let timeline = useRef(null);
  let timeoutId = null; 
  useEffect( () => {
    timeline.current = gsap.timeline({paused: true})
    timeline.current
      .to(circle.current, {top: "100%", scale: 1, duration: 0}, "initial")
      .to(circle.current, {top: "-25%", scale: 1.2, duration: 0.4, ease: "power3.in"}, "enter")
      .to(circle.current, {top: "-150%", scale: 1, duration: 0.25}, "exit")
  }, []);

  const manageMouseEnter = () => {
    if(timeoutId) clearTimeout(timeoutId);
    timeline.current.tweenFromTo('enter', 'exit');
  }

  const manageMouseLeave = () => {
    timeoutId = setTimeout( () => {
      timeline.current.play();
    }, 250);
  }
  return (
        <div className='rounded-full' onMouseEnter={() => {manageMouseEnter()}} onMouseLeave={() => {manageMouseLeave()}}>
            <div className='contact overflow-hidden relative bg-greyBtn text-white px-6 py-2 rounded-full'>
                <p className='relative z-10'>Contact Us</p>
                <div ref={circle} className='h-[150%] left-0 w-full top-[100%] bg-black absolute rounded-[50%]'></div>
            </div>
        </div>
  )
}

export default ContactButton