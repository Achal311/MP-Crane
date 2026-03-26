import { galleryImages } from "../utils/assets";
import { motion, AnimatePresence } from "motion/react";
import { useState, useEffect } from "react";
import Transition from "../components/Transition";

const Gallery = () => {
  const [imageSelected, setImageSelected] = useState(false);
  const [imageIndex, setImageIndex] = useState(-1);
  const [hoveredIndex, setHoveredIndex] = useState(-1);

  return (
    <div>
      <Transition />
      {imageSelected && (
        <AnimatePresence>
          <div className="fixed bg-grey py-10 h-screen w-screen flex justify-center items-center z-[10]">
            <div className="relative">
              {/* Close Button inside image container */}
              <div
                onClick={() => {
                  setImageSelected(false);
                }}
                className="absolute top-2 right-2 cursor-pointer rounded-full py-1 px-4 bg-white font-semibold shadow-lg"
              >
                Close
              </div>

              <motion.img
                layoutId={`image-${imageIndex}`}
                src={galleryImages[imageIndex]}
                className="max-h-[90vh] max-w-[90vw] rounded-xl"
                alt=""
              />
            </div>
          </div>
        </AnimatePresence>
      )}
      <div className="screen-max-width add-padding pt-14">
        <div className="my-4">
          <h1 className="heading py-5">MP Cranes Gallery</h1>
          <h2 className="sub-heading max-w-[1000px] mx-auto">
            Dive into the MP Cranes experience. Explore our image gallery and
            get inspired by the power and precision of our cranes.
          </h2>
        </div>
        <div className="columns-2 md:columns-3 lg:columns-4  gap-4 my-10">
          {galleryImages.map((path, index) => (
            <motion.div
              layoutId={`image-${index}`}
              key={index}
              className="overflow-hidden mb-4"
            >
              <motion.img
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(-1)}
                animate={
                  hoveredIndex === index
                    ? {
                        scale: 1.15,
                        transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
                      }
                    : {
                        scale: 1,
                        transition: { duration: 0.7, ease: [0.76, 0, 0.24, 1] },
                      }
                }
                onClick={() => {
                  setImageSelected(true);
                  setImageIndex(index);
                }}
                loading="lazy"
                src={path}
                className="cursor-pointer"
                alt=""
              />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
