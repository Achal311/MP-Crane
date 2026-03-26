import CommonButton from "../CommonButton";
import { productLists } from "/src/utils/constants.js";
import {
  ArrowUpRightIcon,
  ArrowLeftIcon,
  ArrowRightIcon,
} from "@heroicons/react/24/solid";
import gsap from "gsap";
import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Link } from "react-router-dom";

const ProductSlider = () => {
  const track = useRef(null);
  const [subtractedValue, setSubtractedValue] = useState(3);
  const containerRef = useRef(null);
  const buttonRef = useRef(null);
  const isInView = useInView(containerRef, { once: false, margin: "-25% 0px" });
  const isInViewButton = useInView(buttonRef, {
    once: false,
    margin: "0% 0px",
  });

  useEffect(() => {
    const updateSubtractedValue = () => {
      if (window.innerWidth <= 720) {
        setSubtractedValue(1); // Mobile
      } else if (window.innerWidth <= 1024) {
        setSubtractedValue(2); // Tablet
      } else {
        setSubtractedValue(3); // Desktop
      }
    };

    updateSubtractedValue(); // Initial check
    window.addEventListener("resize", updateSubtractedValue); // Update on resize

    return () => window.removeEventListener("resize", updateSubtractedValue); // Cleanup
  }, []);

  const last = productLists.length - subtractedValue;
  const [count, setCount] = useState(0);
  const right = () => {
    gsap.to(track.current, {
      x: `-${16.25 + 16.25 * count}rem`,
      duration: 0.44,
      ease: [0.76, 0, 0.24, 1],
    });
  };
  const left = () => {
    gsap.to(track.current, {
      x: `${16.25 - 16.25 * count}rem`,
      duration: 0.44,
      ease: [0.76, 0, 0.24, 1],
    });
  };
  return (
    <div className="min-h-[700px] max-md:h-dvh md:h-dvh relative pt-14">
      <div
        ref={containerRef}
        className="flex flex-col h-full p-10 justify-center items-center gap-4"
      >
        <div>
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
            className="heading"
          >
            Our Products
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.4,
              ease: [0.76, 0, 0.24, 1],
              delay: 0.15,
            }}
            className="sub-heading"
          >
            Built to Last, Engineered to Perform.
          </motion.h2>
        </div>
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
          className="min-h-[394px] relative bg-grey-300 rounded-3xl flex flex-grow w-[55rem] max-[1024px]:w-[38.75rem] max-[720px]:w-[22.5rem] justify-center"
        >
          <div className="flex items-center justify-between w-full p-3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{
                duration: 0.2,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.6,
              }}
              className={`h-8 w-8 ${
                count != 0 ? "bg-greyBtn cursor-pointer" : ""
              } rounded-full `}
            >
              {count != 0 && (
                <ArrowLeftIcon
                  onClick={() => {
                    setCount(count - 1);
                    left();
                  }}
                  className="text-white stroke-white stroke-2 p-2"
                />
              )}
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{
                duration: 0.3,
                ease: [0.76, 0, 0.24, 1],
                delay: 0.6,
              }}
              className={`h-8 w-8 ${
                count < last ? "bg-greyBtn cursor-pointer" : ""
              } rounded-full `}
            >
              {count < last && (
                <ArrowRightIcon
                  onClick={() => {
                    setCount(count + 1);
                    right();
                  }}
                  className="text-white stroke-white stroke-2 p-2"
                />
              )}
            </motion.div>
          </div>
          <div className="w-[47.5rem] max-[1024px]:w-[31.25rem] max-[720px]:w-[15rem] absolute top-1/2 left-1/2 -translate-y-1/2 -translate-x-1/2 flex py-6 h-full overflow-hidden">
            <div ref={track} className={`flex gap-5`}>
              {productLists.map((element, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 0.3,
                    delay: 0.45 + index * 0.2,
                    ease: [0.76, 0, 0.24, 1],
                  }}
                >
                  <Link
                    to={`/products/${element.productPath}`}
                    draggable="false"
                  >
                    <Cards element={element} />
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        <motion.div
          ref={buttonRef}
          initial={{ opacity: 0, y: 40 }}
          animate={isInViewButton ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.4, ease: [0.76, 0, 0.24, 1] }}
          className="p-2"
        >
          <Link to={"/products"} draggable="false">
            <CommonButton
              buttonText={"VIEW ALL"}
              className="rounded-full w-max h-12 max-[900px]:h-10 max-md:mt-2 "
            >
              <ArrowUpRightIcon className="text-black stroke-black h-[40%]" />
            </CommonButton>
          </Link>
        </motion.div>
      </div>
    </div>
  );
};

const Cards = ({ element }) => {
  const circle = useRef(null);
  const img = useRef(null);
  const [isIconVisible, setIsIconVisible] = useState(false);
  // const circle = useRef(null);
  const manageMouseEnter = () => {
    gsap.to(circle.current, {
      height: "100%",
      width: "100%",
      duration: 0.25,
      ease: [0.16, 1, 0.3, 1],
    });
    gsap.to(img.current, {
      scale: 1.1,
      duration: 0.4,
      ease: [0.16, 1, 0.3, 1],
    });
    setIsIconVisible(true);
  };

  const manageMouseLeave = () => {
    gsap.to(circle.current, {
      height: "20%",
      width: "20%",
      duration: 0.25,
      ease: [0.16, 1, 0.3, 1],
    });
    gsap.to(img.current, { scale: 1, duration: 0.4, ease: [0.16, 1, 0.3, 1] });
    setIsIconVisible(false);
  };
  return (
    <div
      className="h-full w-60 bg-white rounded-2xl overflow-hidden relative flex flex-col justify-between"
      onMouseEnter={() => {
        manageMouseEnter();
      }}
      onMouseLeave={() => {
        manageMouseLeave();
      }}
    >
      <p className="p-3 font-semibold">{element.product}</p>
      <div className="m-3 h-8 flex justify-between items-center">
        <p className=" font-semibold">{element.detailsPair[0].details}</p>
        <div className="relative h-[100%] aspect-square rounded-full flex items-center justify-center">
          <div
            ref={circle}
            className="h-[20%] w-[20%] bg-black rounded-full"
          ></div>
          <motion.div
            animate={{ opacity: isIconVisible ? 1 : 0 }}
            transition={{ duration: 0.2 }}
            className="absolute  h-full w-full flex items-center justify-center opacity-0"
          >
            <ArrowUpRightIcon className="text-white stroke-white h-[50%]" />
          </motion.div>
        </div>
      </div>
      <img
        draggable="false"
        ref={img}
        src={element.productImg}
        className="absolute top-[50%] -translate-y-[50%]"
        alt=""
      />
    </div>
  );
};

export default ProductSlider;
