import {videoTn, companyVideo} from '/src/utils/assets';
import CommonButtonTwo from '../CommonButtonTwo';
import {useState,useEffect} from 'react';
import {motion,AnimatePresence} from 'motion/react';
import {Link} from "react-router-dom";

const VideoSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [showClose, setShowClose] = useState(true);
  
  useEffect(() => {
    let timeout;

    const handleInteraction = () => {
      setShowClose(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowClose(false), 1500); // Hide after 2s of inactivity
    };

    window.addEventListener("mousemove", handleInteraction);
    window.addEventListener("touchstart", handleInteraction);

    return () => {
      window.removeEventListener("mousemove", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
    };
  }, []);
  return (
    <div className='min-height min-h-screen md:h-dvh relative pt-5 flex flex-col justify-center'>
      <AnimatePresence>
              {isVideoOpen && (
                <motion.div initial={{opacity:0}}
                                      animate={{ opacity:1}}
                                      exit={{ opacity:0}}
                                      transition={{duration:0.5, ease: [0.76, 0, 0.24, 1]}} className="fixed top-0 left-0 h-screen w-screen flex justify-center items-center bg-grey z-[10]">
                <motion.div
                initial={{y:'100%',scale: 0.5, opacity:0.5}}
                animate={{y:0,scale:1, opacity:1}}
                exit={{y:'100%',scale: 0.5, opacity:0.5}}
                transition={{duration:0.7, ease: [0.76, 0, 0.24, 1]}}
                 className="relative w-full max-w-[85%] max-h-[85%] aspect-[16/9]">
                  {/* Close Button */}
                  <div 
                    onClick={() => setIsVideoOpen(false)} 
                    className={`z-[11] absolute top-2 right-2 cursor-pointer rounded-full py-1 px-4 bg-white font-semibold text-black transition-opacity duration-300 
                      ${showClose ? "opacity-100" : "opacity-0"}
                      `}
                  >
                    Close
                  </div>
      
                  {/* Video Thumbnail */}
                  <video 
                  src={companyVideo} 
                  className="w-full h-full object-cover rounded-2xl" 
                  controls 
                  autoPlay 
                  loop 
                  controlsList="nodownload" // Prevents download button
                  onContextMenu={(e) => e.preventDefault()} // Blocks right-click
                  onDragStart={(e) => e.preventDefault()}/>
                </motion.div>
                </motion.div> 
              )}
      </AnimatePresence>
      
        <div>
            <h1 className='heading pb-2'>Our company video</h1>
            <h2 className='sub-heading'>Witness the journey from vision to industry-leading solutions</h2>
        </div>
        <div  className='relative py-10 overflow-hidden'>
            <img draggable='false' src={videoTn} className='h-80 w-full object-cover cursor-pointer' onClick={()=>{setIsVideoOpen(true);}} alt="" />
            <div onClick={() => setIsVideoOpen(true)} className="absolute cursor-pointer top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-grey h-20 w-20 backdrop-blur-md p-3 rounded-full flex items-center justify-center shadow-lg">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              className="w-12 h-12 ml-2" // "ml-1" nudges it right to center properly
            >
              <path d="M5 3l14 9-14 9V3z" />
            </svg>
            </div>
        </div>
        <Link draggable = 'false' to={'/discover#about-us'}>
        <CommonButtonTwo text={'Learn more about our company and  the values we bring to the table'} buttonText={'Learn More'}/>
        </Link>
    </div>
  )
}

export default VideoSection