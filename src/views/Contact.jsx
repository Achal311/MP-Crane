import {motion,AnimatePresence} from 'motion/react';
import {useState,useEffect} from 'react';
import Transition from '/src/components/Transition';

const Contact = () => {
  return (
    <motion.div exit={{x:'100%'}} transition={{duration:2}} className="h-screen pt-14">Contact</motion.div>
  )
}

export default Contact