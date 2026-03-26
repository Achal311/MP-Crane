import React from "react";
import { services } from "/src/utils/constants";
import { starIcon } from "/src/utils/assets";
import { useState, useEffect } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";
import { motion, AnimatePresence } from "motion/react";
import useMeasure from "react-use-measure";

function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [tuple, setTuple] = useState([null, activeIndex]);

  if (tuple[1] !== activeIndex) {
    setTuple([tuple[1], activeIndex]);
  }

  let prev = tuple[0];
  let direction = activeIndex > prev ? "increasing" : "decreasing";

  let [ref, { height }] = useMeasure();
  return (
    <div className="h-full pb-10">
      <div className="screen-max-width flex flex-col h-full pb-10 gap-2">
        <div className="">
          <p className="sub-heading-left font-medium text-base sm:text-lg">
            MP Crane: Your One-Stop Shop for Comprehensive Crane Solutions
          </p>

          <p className="text-sm sm:text-base md:text-lg py-2">
            At MP Crane, we understand the critical role that efficient material
            handling plays in your operations. That's why we offer a
            comprehensive suite of services to ensure you have the right crane
            solution for your specific needs. From initial concept to final
            handover, our team of experienced professionals is here to guide you
            every step of the way.
          </p>
        </div>

        <div className="w-full flex-[2] flex gap-10 py-4">
          <div className="flex-1 max-[1056px]:hidden">
            <p className="text-xl font-medium pb-3">Our Services:</p>
            <div className="">
              {services.map((ele, index) => (
                <motion.div
                  key={index}
                  onClick={() => {
                    setActiveIndex(index);
                    console.log(height);
                  }}
                  animate={{
                    backgroundColor:
                      activeIndex === index ? "#00000015" : "#FFFFFF",
                  }}
                  transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
                  className={`py-4 px-4 cursor-pointer items-center  border-b-2 border-black flex justify-between gap-4`}
                >
                  <div className="flex gap-4">
                    <img src={starIcon} alt="" />
                    <p>{ele.heading}</p>
                  </div>
                  <motion.div
                    animate={{ rotate: activeIndex === index ? -45 : 0 }}
                    transition={{ duration: 0.3, ease: [0.76, 0, 0.24, 1] }}
                  >
                    <ArrowRightIcon className="h-5" />
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
          <div className="flex-[2] overflow-hidden flex items-center justify-center relative">
            <div className="absolute z-[2] h-4 items-center justify-between w-full hidden max-[1055px]:flex px-2">
              {/* Left Arrow */}
              <div
                className={`h-8 w-8 ${
                  activeIndex != 0 ? "bg-greyBtn cursor-pointer" : ""
                } rounded-full `}
              >
                {activeIndex != 0 && (
                  <ArrowLeftIcon
                    onClick={() => {
                      setActiveIndex((activeIndex) => activeIndex - 1);
                    }}
                    className="text-white stroke-white stroke-2 p-2"
                  />
                )}
              </div>

              {/* Right Arrow */}
              <div
                className={`h-8 w-8 ${
                  activeIndex < services.length - 1
                    ? "bg-greyBtn cursor-pointer"
                    : ""
                } rounded-full `}
              >
                {activeIndex < services.length - 1 && (
                  <ArrowRightIcon
                    onClick={() => {
                      setActiveIndex((activeIndex) => activeIndex + 1);
                    }}
                    className="text-white stroke-white stroke-2 p-2"
                  />
                )}
              </div>
            </div>
            <AnimatePresence custom={direction}>
              <motion.div
                key={activeIndex}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                custom={direction}
                transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                className="h-full w-full absolute flex max-[645px]:flex-col md:flex-row p-7 max-[645px]:p-5 min-[1055px]:hidden rounded-3xl bg-grey-300"
              >
                <div className="max-[645px]:w-full w-[30ch] flex justify-center pr-4">
                  <div>
                    <p className="text-xl sm:text-2xl pt-2 pb-3 max-[645px]:pb-1 max-[645px]:pt-0 font-medium">
                      {services[activeIndex].heading}
                    </p>

                    <p className="text-sm lg:text-base">
                      {services[activeIndex].content}
                    </p>
                  </div>
                </div>
                <div className="flex-1 py-4 pr-4 max-[645px]:pr-0 max-[645px]:py-3 max-[645px]:min-h-[120px] flex justify-center items-center">
                  <img
                    src={services[activeIndex].image}
                    className="h-full max-h-full max-[645px]:min-h-[120px] w-full object-cover object-[50%_60%] rounded-xl"
                    alt=""
                  />
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Animated Content */}
            <AnimatePresence>
              <motion.div
                key={activeIndex}
                initial={{ y: "105%" }}
                animate={{ y: 0 }}
                exit={{ y: "-105%" }}
                transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
                className="h-full w-full absolute flex max-[645px]:flex-col md:flex-row p-7 max-[645px]:p-5 max-[1055px]:hidden rounded-3xl bg-grey-300"
              >
                <div className="max-[645px]:w-full w-[30ch] flex justify-center pr-4">
                  <div>
                    <p className="text-xl sm:text-2xl pt-2 pb-3 max-[645px]:pb-1 max-[645px]:pt-0 font-medium">
                      {services[activeIndex].heading}
                    </p>

                    <p className="text-sm lg:text-base">
                      {services[activeIndex].content}
                    </p>
                  </div>
                </div>
                <div className="flex-1 py-4 pr-4 max-[645px]:pr-0 max-[645px]:py-3 max-[645px]:min-h-[120px] flex justify-center items-center">
                  <img
                    src={services[activeIndex].image}
                    className="h-full max-h-full max-[645px]:min-h-[120px] w-full object-cover object-[50%_60%] rounded-xl"
                    alt=""
                  />
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

let variants = {
  enter: (direction) => ({ x: direction === "increasing" ? "105%" : "-105%" }),
  center: { x: 0 },
  exit: (direction) => ({ x: direction === "increasing" ? "-105%" : "105%" }),
};

export default Services;
