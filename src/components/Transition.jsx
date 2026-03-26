import {React,useEffect} from 'react'
import {motion} from 'motion/react';
import {useLocation} from "react-router-dom";

function Transition() {
    const location = useLocation();
    const navlists = [
        {navItem : 'Home', navPath : '/'},
        {navItem : 'Products', navPath : '/products'},
        {navItem : 'Products', navPath : '/products/:productName'},
        {navItem : 'Discover', navPath : '/discover'},
        {navItem : 'Gallery', navPath : '/gallery'},
        {navItem : 'Contact', navPath : '/contact'}
    ];

    // useEffect(()=>{
    //     console.log(location)
    // })

    const index = navlists.findIndex(item => item.navPath === location.pathname)
    
    const anim = (variants, custom=null) => {
        return {
            initial: "initial",
            animate: "enter",
            exit: "exit",
            custom,
            variants
        }
    }

    const expand = {
        initial: {
            top: 0
        },
    
        enter: (i) => ({    
            top: "100vh",
            transition: {
                duration: 0.5,
                delay:
                 0.6 + 
                 (0.06 * i),
                ease: [0.215, 0.61, 0.355, 1],
            },
            transitionEnd: { height: "0", top: "0" }
        }),
    
        exit: (i) => ({
            height: "100vh",
            transition: {
                duration: 0.35,
                delay: 0.05 * i,
                ease: [0.215, 0.61, 0.355, 1]
            }
        })
    }

    const opacity = {
        initial: {
            opacity: 0.5
        },
        enter: {
            opacity: 0
        },
        exit: {
            opacity: 0.5,
        }
    }

    const nbOfColumns = 5
  return (
    <div>
        <div className='h-screen fixed top-0 left-0 w-screen pointer-events-none z-[12] flex justify-center items-center'>
            <div className='overflow-hidden'>
                <motion.p initial={{y: '100%'}} animate={{ y: ["100%", "0%", "0%", "100%"] }} // Pauses at "0%"
                    transition={{
                        duration: 0.75, // Total duration of animation
                        times: [0, 0.25, 0.75, 1], // Pause at "0%" for ~0.25s
                        ease: [0.215, 0.61, 0.355, 1],
                    }} 
                    className='text-white font-normal text-5xl'>{index>=0 ? navlists[index].navItem : 'Products'}</motion.p>
            </div>
        </div>
        {/* <div className='h-screen fixed top-0 left-0 w-screen pointer-events-none z-[12] flex justify-center items-center'>
            <div className='overflow-hidden'>
                <motion.p initial={{y: '0%', opacity: 0}} animate={{ y: ["0%", "0%", "0%", "0%"], opacity: [0,1,1,0] }} // Pauses at "0%"
                    transition={{
                        duration: 0.75, // Total duration of animation
                        times: [0, 0.05, 0.95, 1], // Pause at "0%" for ~0.25s
                        ease: [0.215, 0.61, 0.355, 1],
                    }} 
                    className='text-white font-normal text-5xl'>{navlists[index].navItem}</motion.p>
            </div>
        </div> */}
        <motion.div {...anim(opacity)} className='top-0 left-0 fixed w-full h-screen bg-black pointer-events-none z-10'/>
        <div className='transition-container fixed w-screen h-screen flex left-0 top-0 pointer-events-none z-[11]'>
            {
                [...Array(nbOfColumns)].map( (_, i) => {
                    return (
                        <motion.div key={i} className='h-full w-full relative bg-black' {...anim(expand, nbOfColumns - i)}/>
                    ) 
                })
            }
        </div>
    </div>
  )
}

export default Transition