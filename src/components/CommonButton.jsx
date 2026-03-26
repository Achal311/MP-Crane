import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";

const CommonButton = ({
  lightButton,
  blueButton,
  buttonText,
  children,
  ...attributes
}) => {
  const circle = useRef(null);
  const circleIndicator = useRef(null);
  const timeline = useRef(null);
  const timeoutId = useRef(null);

  const [isIconVisible, setIsIconVisible] = useState(false);
  const [forceMobileHover, setForceMobileHover] = useState(false);

  // Detect real mobile/tablet devices
  const isTouchDevice = () =>
    typeof window !== "undefined" &&
    ("ontouchstart" in window || navigator.maxTouchPoints > 0);

  useEffect(() => {
    // On mount, decide if hover should always be active (mobile)
    if (window.innerWidth <= 1024 && isTouchDevice()) {
      setForceMobileHover(true);
    }
  }, []);

  useEffect(() => {
    // Set up hover animation timeline
    timeline.current = gsap.timeline({ paused: true });
    timeline.current
      .to(circle.current, { top: "100%", scale: 1, duration: 0 }, "initial")
      .to(
        circle.current,
        { top: "-25%", scale: 1.2, duration: 0.3, ease: "power3.in" },
        "enter"
      )
      .to(circle.current, { top: "-150%", scale: 1, duration: 0.25 }, "exit");

    return () => {
      clearTimeout(timeoutId.current);
    };
  }, []);

  // Trigger hover visually on mobile
  useEffect(() => {
    if (forceMobileHover) {
      timeline.current.tweenFromTo("enter", "exit");
      gsap.to(circleIndicator.current, {
        height: "100%",
        width: "100%",
        duration: 0.25,
        ease: [0.16, 1, 0.3, 1],
      });
      setIsIconVisible(true);
    }
  }, [forceMobileHover]);

  const handleMouseEnter = () => {
    if (forceMobileHover) return;
    clearTimeout(timeoutId.current);
    timeline.current.tweenFromTo("enter", "exit");
    gsap.to(circleIndicator.current, {
      height: "100%",
      width: "100%",
      duration: 0.25,
      ease: [0.16, 1, 0.3, 1],
    });
    setIsIconVisible(true);
  };

  const handleMouseLeave = () => {
    if (forceMobileHover) return;
    timeoutId.current = setTimeout(() => {
      timeline.current.play();
      gsap.to(circleIndicator.current, {
        height: "20%",
        width: "20%",
        duration: 0.25,
        ease: [0.16, 1, 0.3, 1],
      });
      setIsIconVisible(false);
    }, 250);
  };

  return (
    <div
      {...attributes}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div
        className={`relative overflow-hidden h-full min-w-fit ${
          lightButton ? "bg-white" : blueButton ? "bg-blue-light" : "bg-greyBtn"
        } text-white rounded-full`}
      >
        <div
          ref={circle}
          className={`absolute left-0 w-full h-[150%] top-[100%] rounded-[50%] ${
            lightButton ? "bg-grey-300" : blueButton ? "bg-blue" : "bg-black"
          }`}
        ></div>

        <div className="flex items-center gap-2 h-full justify-between px-2">
          <div className="flex-grow flex justify-center">
            <p
              className={`relative pl-5 pr-2 ${
                lightButton ? "text-black" : "text-white"
              }`}
            >
              {buttonText}
            </p>
          </div>

          <div
            className={`relative h-[calc(100%-16px)] aspect-square rounded-full flex items-center justify-center ${
              lightButton
                ? "bg-white"
                : blueButton
                ? "bg-blue-light"
                : "bg-greyBtn"
            }`}
          >
            <div
              ref={circleIndicator}
              className={`h-[20%] w-[20%] rounded-full ${
                lightButton ? "bg-black" : "bg-white"
              }`}
            ></div>

            <motion.div
              animate={{ opacity: isIconVisible ? 1 : 0 }}
              transition={{ duration: 0.2 }}
              className="absolute h-full w-full flex items-center justify-center"
            >
              {children}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CommonButton;
