import React from 'react'
import { motion } from 'framer-motion';

function Transition({children}) {
    const anim = (variants, custom) => {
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
            top: "100%",
            transition: {
                duration: 0.6,
                delay: 0.05 * i,
                ease: [0.215, 0.61, 0.355, 1],
            },
            transitionEnd: { height: 0, top: 0 }
        }),
      
        exit: (i) => ({
            height: "100%",
            transition: {
                duration: 0.6,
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

    const nbOfColumns = 5;
  return (
    <div className='page stairs'>
            <motion.div {...anim(opacity)} className='transition-background top-0 left-0 fixed w-full h-screen bg-black pointer-events-none z-10'/>
            <div className='transition-container fixed top-0 left-0 w-screen h-screen flex pointer-events-none z-20'>
                {
                    [...Array(nbOfColumns)].map( (_, i) => {
                        return (
                            <motion.div className='relative h-full w-full bg-black' key={i} {...anim(expand, nbOfColumns - i)}/>
                        ) 
                    })
                }
            </div>
            {
                children
            }
    </div>
  )
}

export default Transition