import React from "react";
import { clientList } from "/src/utils/constants.js";
import { clientLogos } from "/src/utils/assets.js";
import { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ArrowLeftIcon, ArrowRightIcon } from "@heroicons/react/24/solid";

function Clients() {
  const [currentPage, setCurrentPage] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(getItemsPerPage());

  // Helper function
  function getItemsPerPage() {
    return window.innerWidth < 678
      ? 10
      : window.innerWidth < 885
      ? 14
      : window.innerWidth < 1110
      ? 21
      : 28;
  }

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(getItemsPerPage());
    };

    window.addEventListener("resize", handleResize);

    // Cleanup
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  const track = useRef(null);

  const data = [...clientList].sort((a, b) => a.localeCompare(b));
  const right = () => {
    gsap.to(track.current, {
      x: `-${
        100 / totalPages.length + (100 / totalPages.length) * currentPage
      }%`,
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1],
    });
  };
  const left = () => {
    gsap.to(track.current, {
      x: `${
        100 / totalPages.length - (100 / totalPages.length) * currentPage
      }%`,
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1],
    });
  };

  // Total Pages
  const totalPages = Array(Math.ceil(data.length / itemsPerPage)).fill(null);

  const topSliderRef1 = useRef(null);
  const topSliderRef2 = useRef(null);
  const bottomSliderRef1 = useRef(null);
  const bottomSliderRef2 = useRef(null);

  useMarqueeSlider(topSliderRef1, topSliderRef2, 0.02, 1); // Left to Right
  useMarqueeSlider(bottomSliderRef1, bottomSliderRef2, 0.02, -1);
  return (
    <div className="flex flex-col h-full ">
      <div className="">
        <p className="screen-max-width font-medium text-2xl sm:text-3xl">
          Trusted Partners: Businesses Who Choose MP Crane
        </p>
      </div>
      <div className=" flex flex-col flex-1 justify-between py-4">
        <div className=" w-full overflow-hidden relative">
          <Slider ref={topSliderRef1} className="relative" />
          <Slider
            ref={topSliderRef2}
            className="absolute top-0 translate-x-[100%]"
          />
        </div>
        <div className="flex-1 flex flex-col screen-max-width py-4">
          <div className=" flex-1 flex justify-center items-center gap-8 max-[678px]:gap-4 ">
            <div
              className={`h-8 w-8 ${
                currentPage ? "bg-greyBtn cursor-pointer" : ""
              } rounded-full `}
            >
              {currentPage != 0 && (
                <ArrowLeftIcon
                  onClick={() => {
                    setCurrentPage((prev) => prev - 1);
                    left();
                  }}
                  className="text-white stroke-white stroke-2 p-2"
                />
              )}
            </div>
            <div className="relative flex flex-col h-full py-4 overflow-hidden w-[900px] max-[1110px]:w-[700px] max-[885px]:w-[500px] max-[678px]:w-[260px] max-[400px]:w-[210px]">
              <div
                ref={track}
                style={{ width: `${totalPages.length * 100}%` }}
                className={`flex flex-1 gap-2`}
              >
                {totalPages.map((_, pageIndex) => {
                  const start = pageIndex * itemsPerPage;
                  const end = start + itemsPerPage;
                  const clientsForPage = data.slice(start, end);

                  return (
                    <div
                      key={pageIndex}
                      className="w-[900px] gap-2 grid grid-cols-4 max-[1110px]:grid-cols-3 max-[885px]:grid-cols-2 max-[678px]:grid-cols-1"
                    >
                      {clientsForPage.map((client, index) => (
                        <div
                          key={index}
                          className=" bg-grey-300 rounded-lg flex justify-center items-center text-center text-sm"
                        >
                          {client}
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
            </div>
            <div
              className={`h-8 w-8 ${
                currentPage < totalPages.length - 1
                  ? "bg-greyBtn cursor-pointer"
                  : ""
              } rounded-full `}
            >
              {currentPage < totalPages.length - 1 && (
                <ArrowRightIcon
                  onClick={() => {
                    setCurrentPage((prev) => prev + 1);
                    right();
                  }}
                  className="text-white stroke-white stroke-2 p-2"
                />
              )}
            </div>
          </div>
          <div className="h-10 w-full flex items-center justify-center gap-2">
            {totalPages.map((_, pageIndex) => (
              <div
                key={pageIndex}
                className={`w-3 h-3 rounded-full ${
                  pageIndex == currentPage ? "bg-greyBtn" : "bg-grey-300"
                } `}
              ></div>
            ))}
          </div>
        </div>
        <div className="w-full overflow-hidden relative">
          <Slider ref={bottomSliderRef1} className="relative" />
          <Slider
            ref={bottomSliderRef2}
            className="absolute top-0 translate-x-[100%]"
          />
        </div>
      </div>
    </div>
  );
}

const Slider = React.forwardRef((props, ref) => {
  const { className, ...attributes } = props;
  return (
    <div
      ref={ref}
      {...attributes}
      className={`${className} flex gap-8 min-w-max pr-8`}
    >
      {clientLogos.map((element, index) => (
        <img
          loading="lazy"
          draggable="false"
          className="h-8 sm:h-10 md:h-12"
          src={element}
          alt=""
          key={index}
        />
      ))}
    </div>
  );
});

const useMarqueeSlider = (ref1, ref2, speed, direction = 1) => {
  const animationFrameId = useRef(null);
  let xPercent = direction === 1 ? 0 : -100; // Default start positions

  useEffect(() => {
    if (ref2.current) {
      gsap.set(ref2.current, { x: "100%" });
    }

    const animate = () => {
      if (
        (direction === 1 && xPercent > 0) ||
        (direction === -1 && xPercent < -100)
      ) {
        xPercent = direction === 1 ? -100 : 0;
      }

      if (ref1.current && ref2.current) {
        gsap.set(ref1.current, { xPercent });
        gsap.set(ref2.current, { xPercent });
      }

      xPercent += speed * direction;
      animationFrameId.current = requestAnimationFrame(animate);
    };

    animationFrameId.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [ref1, ref2, speed, direction]);
};

export default Clients;
