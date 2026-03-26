import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import { videoTn } from "/src/utils/assets";
import CommonButtonTwo from "../CommonButtonTwo";

const VideoSection = () => {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [showClose, setShowClose] = useState(true);
  const containerRef = useRef(null);
  const timeoutRef = useRef(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
    // layoutEffect: false,
  });

  const scale = useTransform(scrollYProgress, [0.6, 1], [1, 1.25]);

  const handleInteraction = () => {
    setShowClose(true);
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setShowClose(false), 1500);
  };

  const handleVideoOpen = () => setIsVideoOpen(true);
  const handleVideoClose = () => setIsVideoOpen(false);

  useEffect(() => {
    window.addEventListener("mousemove", handleInteraction);
    window.addEventListener("touchstart", handleInteraction);

    return () => {
      window.removeEventListener("mousemove", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
      clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div
      // ref={containerRef}
      className="relative min-h-screen md:h-dvh pt-5 flex flex-col justify-center"
    >
      <AnimatePresence>
        {isVideoOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
            className="fixed top-0 left-0 h-screen w-screen flex justify-center items-center bg-grey z-[10]"
          >
            <motion.div
              initial={{ y: "100%", scale: 0.5, opacity: 0.5 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              exit={{ y: "100%", scale: 0.5, opacity: 0.5 }}
              transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
              className="relative w-full max-w-[85%] max-h-[85%] aspect-[16/9]"
            >
              <button
                onClick={handleVideoClose}
                className={`z-[11] absolute top-2 right-2 cursor-pointer rounded-full py-1 px-4 bg-white font-semibold text-black transition-opacity duration-300 ${
                  showClose ? "opacity-100" : "opacity-0"
                }`}
              >
                Close
              </button>

              <div
                onContextMenu={(e) => e.preventDefault()}
                className="w-full h-full rounded-2xl overflow-hidden"
              >
                <iframe
                  src="https://www.youtube.com/embed/rfIeYAghNb4?autoplay=1&loop=1&playlist=rfIeYAghNb4&controls=1&modestbranding=1&rel=0"
                  className="w-full h-full object-cover"
                  style={{ border: "none" }}
                  allow="autoplay; encrypted-media"
                  allowFullScreen
                  title="Company Video"
                ></iframe>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        <h1 className="heading pb-2">Our company video</h1>
        <h2 className="sub-heading">
          Witness the journey from vision to industry-leading solutions
        </h2>
      </div>

      <div className="relative py-10 overflow-hidden">
        <div className="h-80 w-full overflow-hidden bg-green-400">
          <motion.img
            style={{ scale }}
            draggable={false}
            src={videoTn}
            className="h-80 w-full object-cover cursor-pointer"
            onClick={handleVideoOpen}
            alt="Watch our company journey video"
          />
        </div>

        <div
          onClick={handleVideoOpen}
          className="absolute cursor-pointer top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-grey h-20 w-20 backdrop-blur-md p-3 rounded-full flex items-center justify-center shadow-lg"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="white"
            className="w-12 h-12 ml-2"
            aria-hidden="true"
          >
            <path d="M5 3l14 9-14 9V3z" />
          </svg>
        </div>
      </div>

      <CommonButtonTwo
        to="/discover#about-us"
        text="Learn more about our company and the values we bring to the table"
        buttonText="Learn More"
      />
    </div>
  );
};

export default VideoSection;
