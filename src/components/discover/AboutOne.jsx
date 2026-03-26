import React, { useState, useEffect } from "react";
import { videoTn } from "/src/utils/assets";
import { motion, AnimatePresence } from "motion/react";

function AboutOne() {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [showClose, setShowClose] = useState(true);

  useEffect(() => {
    let timeout;

    const handleInteraction = () => {
      setShowClose(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => setShowClose(false), 1500);
    };

    window.addEventListener("mousemove", handleInteraction);
    window.addEventListener("touchstart", handleInteraction);

    return () => {
      window.removeEventListener("mousemove", handleInteraction);
      window.removeEventListener("touchstart", handleInteraction);
    };
  }, []);

  return (
    <div className="h-full">
      {/* Video Modal */}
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
              className="relative w-full max-w-[90%] max-h-[80%] aspect-[16/9]"
            >
              <div
                onClick={() => setIsVideoOpen(false)}
                className={`z-[11] absolute top-2 right-2 cursor-pointer rounded-full py-1 px-4 bg-white font-semibold text-black transition-opacity duration-300 ${
                  showClose ? "opacity-100" : "opacity-0"
                }`}
              >
                Close
              </div>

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

      {/* Text + Thumbnail */}
      <div className="screen-max-width pb-8 gap-5 h-full flex flex-col">
        {/* Text */}
        <div className="flex-1 py-2">
          <p className="sub-heading-left font-medium text-base sm:text-lg">
            A Legacy of Excellence Since 2011
          </p>
          <p className="text-sm sm:text-base md:text-lg pt-2">
            MP Cranes isn't just another manufacturer — we're your trusted
            partner in the world of material handling. Founded in 2011, we draw
            upon years of experience in the industry. Our team brings a unique
            blend of expertise in induction furnace and electrical design,
            ensuring a holistic approach to your lifting challenges.
          </p>
        </div>

        {/* Thumbnail */}
        <div className="flex-[2] rounded-3xl overflow-hidden relative w-full h-[250px] sm:h-[350px] md:h-[450px] min-h-[250px]">
          <img
            draggable="false"
            src={videoTn}
            className="w-full h-full object-cover cursor-pointer"
            onClick={() => setIsVideoOpen(true)}
            alt="Company Video Thumbnail"
          />
          <div
            onClick={() => setIsVideoOpen(true)}
            className="absolute cursor-pointer top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-grey h-16 w-16 sm:h-20 sm:w-20 backdrop-blur-md p-3 rounded-full flex items-center justify-center shadow-lg"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              className="w-10 h-10 sm:w-12 sm:h-12 ml-1"
            >
              <path d="M5 3l14 9-14 9V3z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutOne;
