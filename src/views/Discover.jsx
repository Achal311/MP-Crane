import React from 'react'
import {discover,socialLogo} from '../utils/constants';
import {certifications,applications} from '../utils/assets';
import {Link} from "react-router-dom";
import {useState,useEffect, useRef } from 'react';
import {motion, AnimatePresence} from 'motion/react';
import gsap from 'gsap';
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Clients from '../components/discover/Clients';
import AboutOne from '../components/discover/AboutOne';
import AboutTwo from '../components/discover/AboutTwo';
import AboutThree from '../components/discover/AboutThree';
import Services from '../components/discover/Services';
import Transition from '/src/components/Transition';

const Discover = () => {  
  // const [activeSection, setActiveSection] = useState("about-us");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const sections = gsap.utils.toArray(".section");
    const aboutSections = gsap.utils.toArray(".about");
    const aboutProgress = (aboutSections.length)/(sections.length)
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      snap: {
        snapTo: 1 / (sections.length - 1), // Snaps to the closest section
        duration: 0.65, // Animation speed of the snap
        delay: 0, // Delay before snapping
        ease: "power1.inOut",
        inertia: true // Smooth easing
      },
      markers: false, // Set to true for debugging
      onUpdate: (self) => {
        if(self.progress.toFixed(2) < aboutProgress){
          setActiveIndex(0);
        } else{
          setActiveIndex(Math.round(self.progress * (sections.length - 1))-(aboutSections.length-1))
        }
         // Update state with active section
      },
    });

    return () => {
      ScrollTrigger.killAll();
    };

  }, []);
  
  return (
    <div>
      <div className='h-screen w-48 pt-16 p-4 fixed'>
        <div className='bg-grey-300 gap-5 w-full p-4 h-full rounded-2xl flex flex-col items-center justify-center'>
          <div className=''>
            <ul>
                {discover.map((ele, index)=>(
                  <Link draggable='false' to={`/discover${ele.path}`} key={index}>
                    <li className={`font-semibold pb-3 ${activeIndex == index ? 'text-black' : 'text-grey-100'} `} >
                      {ele.navItem}
                    </li>
                  </Link>
                ))}
            </ul>
          </div>
          <hr className='border-grey-500 w-full'/>
          <div className=''>
                <p className='font-semibold pb-3'>Our Socials:</p>
                <div>
                  <div className='flex flex-col items-center gap-4 max-[840px]:hidden'>
                      {
                        socialLogo.map((element, index)=>(
                          <img draggable='false' className='h-8 w-8' src={element} alt="" key={index}/>
                        ))
                      }
                  </div>
                </div>
          </div>
        </div>
      </div>
      <div ref={containerRef} className='ml-48 relative'>
        <div className='z-[6] top-0 left-0 fixed w-full pr-4 pt-14'>
              <div className='overflow-hidden ml-48 bg-white relative h-20'>
                <div className='screen-max-width h-full relative'>
                <AnimatePresence> 
                    <motion.p 
                    key={activeIndex}
                    initial={{y:'100%', opacity:0.2}}
                    animate={{y:0, opacity:1}}
                    exit={{y:'-100%', opacity:0.2}}
                    transition={{duration:0.7, ease: [0.76, 0, 0.24, 1]}}
                    className='absolute top-0 py-2 text-6xl max-[700px]:text-6xl max-[400px]:text-4xl font-semibold'>{discover[activeIndex].navItem}</motion.p>
                </AnimatePresence> 
                </div>
              </div>
        </div>             
        <div id="about-us" className='pr-4' >
          <div className="about section h-svh pt-[136px]">
            <AboutOne/>
          </div>
          <div className="about section h-svh pt-[136px]">
            <AboutTwo/>
          </div>
          <div className="about section h-svh pt-[136px]">
          <AboutThree/>
          </div>
        </div>
        <div id="services" className="section pr-4 z-[2] h-svh pt-[136px]">
        <Services/>
        </div>
        <div id="clients" className="section pr-4 z-[3] h-svh pt-[136px]">
        <Clients/>
        </div>
        <div id="certifications" className="section pr-4 z-[4] h-svh pt-[136px]">
          <Certification/>
        </div>
        <div id="applications" className="section pr-4 z-[5] h-svh pt-[136px]">
          <div className='flex gap-4 h-32'>
            <div className='flex-1 h-full'><img src={applications[0].img} alt="" /></div>
            <div className='flex-2 h-full'><img src={applications[1].img} alt="" /></div>
            <div className='flex-1 h-full'><img src={applications[2].img} alt="" /></div>
            <div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  )
}


function Certification() {
  const [imageSelected, setImageSelected] = useState(false);
  const [imageIndex, setImageIndex] = useState(-1);
  return (
    <div className='w-full h-full py-8'>
      {
        imageSelected && (
          <AnimatePresence>
          <div className='fixed top-0 left-0 bg-grey py-6 h-screen w-screen flex justify-center items-center z-[10]'>
            <div onClick={()=>{setImageSelected(false)}} className='absolute cursor-pointer rounded-full py-1 px-4 bg-white top-14 font-semibold right-10'>Close</div>
            <motion.img layoutId={`certificate-${imageIndex}`}  src={certifications[imageIndex]} className='max-h-full' alt="" />
          </div>
          </AnimatePresence>
        )
      }
      <div className='flex w-full h-full justify-center gap-8 py-8'>
            {
              certifications.map((ele,index)=>(
                  <motion.img layoutId={`certificate-${index}`} key={index} onClick={()=>{setImageSelected(true); setImageIndex(index)}}  src={ele} className='border border-black cursor-pointer' alt="" />
              ))
            }
      </div>
    </div>
  )
}




export default Discover