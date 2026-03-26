import { carouselImages } from "/src/utils/assets.js";
import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { NavLink } from "react-router-dom";
import CommonButton from "../CommonButton";
import { ArrowUpRightIcon } from "@heroicons/react/24/solid";
import { wrap } from "popmotion";

const Landing = ({ hasAnimated, setHasAnimated }) => {
  const [page, setPage] = useState(0);
  const [isWindowFocused, setIsWindowFocused] = useState(true);
  const imageIndex = wrap(0, carouselImages.length, page);
  const [tuple, setTuple] = useState([null, page]);

  useEffect(() => {
    if (tuple[1] !== page) setTuple([tuple[1], page]);
  }, [page]);

  const direction = page > tuple[0] ? "increasing" : "decreasing";
  const variants = {
    initial: (dir) => ({ x: dir === "increasing" ? "100%" : "-100%" }),
    animate: { x: 0 },
    exit: (dir) => ({ x: dir === "increasing" ? "-100%" : "100%" }),
  };

  useEffect(() => {
    const handleFocus = () => setIsWindowFocused(true);
    const handleBlur = () => setIsWindowFocused(false);

    window.addEventListener("focus", handleFocus);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("blur", handleBlur);
    };
  }, []);

  useEffect(() => {
    if (isWindowFocused) {
      const interval = setInterval(() => setPage((prev) => prev + 1), 5500);
      return () => clearInterval(interval);
    }
  }, [isWindowFocused]);

  return (
    <div className="min-height h-svh relative pt-14 pb-4 px-4">
      {/* Image Slider */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: 0.8,
          delay: !hasAnimated ? 2 : 0,
          ease: [0.76, 0, 0.24, 1],
        }}
        className="h-full w-full rounded-[30px] overflow-hidden relative bg-black"
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={imageIndex}
            variants={variants}
            custom={direction}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ ease: [0.76, 0, 0.24, 1], duration: 1.7 }}
            className="absolute w-full h-full flex items-center justify-center text-white font-semibold"
          >
            <motion.img
              draggable={false}
              src={carouselImages[imageIndex]}
              alt="carousel"
              className="object-cover h-full w-full"
            />
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Header and Subheader */}
      <div className="w-full absolute text-white top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-4 max-[560px]:px-6">
        <motion.h1
          initial={{ x: "-100vw" }}
          animate={{ x: 0 }}
          transition={{
            duration: 0.8,
            delay: !hasAnimated ? 1.9 : 0,
            ease: [0.76, 0, 0.24, 1],
          }}
          onAnimationComplete={() => setHasAnimated(true)}
          className="
    font-outfit font-semibold text-center tracking-wider py-2
    text-[10vw] sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl 
    max-[500px]:text-5xl
    portrait:max-[500px]:text-6xl
    whitespace-nowrap
    portrait:max-[500px]:whitespace-normal
  "
        >
          <span className="portrait:max-[500px]:block">MP CRANE</span>{" "}
          <span className="portrait:max-[500px]:block">INDIA</span>
        </motion.h1>

        <motion.h2
          initial={{ x: "100vw" }}
          animate={{ x: 0 }}
          transition={{
            duration: 0.8,
            delay: !hasAnimated ? 1.9 : 0,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="
    text-center font-medium tracking-tight py-2
    text-base sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl
    whitespace-nowrap px-2
  "
        >
          Lifting Your Business to New Heights
        </motion.h2>

        <motion.div
          initial={{ y: "100vh" }}
          animate={{ y: 0 }}
          transition={{
            duration: 0.8,
            delay: !hasAnimated ? 2 : 0,
            ease: [0.76, 0, 0.24, 1],
          }}
          className="flex items-center justify-center pt-6 sm:pt-8"
        >
          <NavLink
            draggable="false"
            to="/contact"
            className="text-xl font-semibold max-sm:text-base"
          >
            <CommonButton
              lightButton
              buttonText="Enquire Now"
              className="rounded-full w-max h-12 sm:h-14 px-6"
            >
              <ArrowUpRightIcon className="text-white stroke-white h-[40%]" />
            </CommonButton>
          </NavLink>
        </motion.div>
      </div>
    </div>
  );
};

export default Landing;
