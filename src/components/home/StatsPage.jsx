import React from "react";
import { homeStats, homeCards } from "/src/utils/constants.js";
import CommonButton from "../CommonButton";
import { ArrowUpRightIcon, ArrowDownTrayIcon } from "@heroicons/react/24/solid";
import { statsImage } from "/src/utils/assets";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useAnimation, useInView } from "motion/react";
import { useState, useEffect, useRef } from "react";

const StatsPage = () => {
  const containerRef = useRef(null);
  const imageRef = useRef(null);
  const cardsRef = useRef(null);
  const statsRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-25% 0px" });
  const isInViewImage = useInView(imageRef, { once: false, margin: "0% 0px" });
  const isInViewCards = useInView(cardsRef, {
    once: false,
    margin: "-25% 0px",
  });
  const isInViewStats = useInView(statsRef, { once: false, margin: "0% 0px" });
  return (
    <div
      ref={containerRef}
      className="min-h-screen md:h-dvh relative pt-14 px-4 max-sm:px-6 flex items-center"
    >
      <div className="screen-max-width w-full flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
          className="bg-grey-300 w-full max-w-full rounded-3xl flex flex-col gap-6 p-6 sm:p-8"
        >
          {/* Top Section */}
          <div className="flex gap-6 w-full max-md:flex-col">
            {/* Left: Image */}
            <motion.div
              ref={imageRef}
              className="relative flex-1 min-h-64 rounded-3xl overflow-hidden bg-red-300"
              initial={{ opacity: 0, x: -40 }}
              animate={isInViewImage ? { opacity: 1, x: 0 } : {}}
              transition={{
                duration: 0.4,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.3,
              }}
            >
              <img
                src={statsImage}
                className="object-cover h-full w-full min-h-64"
                alt="Who We Are"
              />
              <p className="absolute bottom-0 left-0 p-4 text-white font-semibold whitespace-nowrap text-[6vw] sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl">
                WHO WE ARE
              </p>
            </motion.div>

            {/* Right: Cards */}
            <div
              ref={cardsRef}
              className="flex-1 max-w-[40%] md:max-w-[35%] flex flex-col gap-4 max-md:max-w-full max-md:flex-wrap"
            >
              {homeCards.map((element, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInViewCards ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.3,
                    delay: 0.3 + index * 0.2,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                  className="w-full"
                >
                  <Cards element={element} />
                </motion.div>
              ))}
            </div>
          </div>

          {/* Stats Section */}
          <div
            ref={statsRef}
            className="flex flex-wrap justify-center gap-6 w-full mt-2"
          >
            {homeStats.map((element, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                animate={isInViewStats ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.3,
                  delay: 0.3 + index * 0.15,
                  ease: [0.76, 0, 0.24, 1],
                }}
              >
                <Stats element={element} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const Cards = ({ element }) => {
  return (
    <div className="flex-grow bg-white rounded-3xl p-4 flex flex-col justify-between gap-2">
      <div>
        <h3 className="text-2xl font-semibold max-[900px]:text-xl">
          {element.heading}
        </h3>
        <p className="text-xl font-medium max-[900px]:text-lg">
          {element.content}
        </p>
      </div>
      <div>
        {element.button === "DOWNLOAD" ? (
          <button
            onClick={() => {
              const link = document.createElement("a");
              link.href = "/company-profile.pdf"; // update this path if needed
              link.download = "Company-Profile.pdf";
              link.click();
            }}
          >
            <CommonButton
              className="rounded-full w-max h-12 max-[900px]:h-10 max-md:mt-2"
              buttonText={element.button}
            >
              <ArrowDownTrayIcon className="text-black stroke-black h-[40%]" />
            </CommonButton>
          </button>
        ) : (
          <Link draggable="false" to={element.link}>
            <CommonButton
              buttonText={element.button}
              className="rounded-full w-max h-12 max-[900px]:h-10 max-md:mt-2"
            >
              <ArrowUpRightIcon className="text-black stroke-black h-[40%]" />
            </CommonButton>
          </Link>
        )}
      </div>
    </div>
  );
};

const Stats = ({ element }) => {
  return (
    <div className="flex items-center gap-4 min-h-fit">
      <img src={element.img} alt="" className="h-20 max-[1020px]:h-16" />
      <div>
        <div className="text-3xl font-bold max-[1020px]:text-2xl">
          <Counter from={0} to={element.number} duration={2} />
          {element.numbersuffix}
        </div>
        <div className="text-lg font-medium max-[1020px]:text-base">
          {element.name}
        </div>
      </div>
    </div>
  );
};

const Counter = ({ from = 0, to = 100, duration = 2 }) => {
  const controls = useAnimation();
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (isInView) {
      controls.start({
        value: to,
        transition: { duration, ease: "easeOut" },
      });
    }
  }, [isInView, controls, to]);

  return (
    <motion.span
      ref={ref}
      animate={controls}
      initial={{ value: from }}
      onUpdate={(latest) => setCount(Math.floor(latest.value))}
    >
      {count}
    </motion.span>
  );
};

export default StatsPage;
