import React from "react";
import { aboutImg2 } from "/src/utils/assets";

function AboutTwo() {
  return (
    <div className="h-full pb-10">
      <div className="screen-max-width pb-10 gap-5 h-full flex flex-col">
        {/* Text Section */}
        <div className="flex-1 py-2">
          <p className="sub-heading-left font-medium text-base sm:text-lg">
            Complete Solutions. Unwavering Commitment.
          </p>
          <p className="text-sm sm:text-base md:text-lg pt-2">
            At MP Cranes, we go beyond simply offering equipment. We provide a
            comprehensive solution for safe and efficient lifting. Our dedicated
            team of design engineers, production specialists, and service
            professionals collaborate seamlessly to support you every step of
            the way, from initial design and manufacturing to installation and
            after-sales care.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex-[2] rounded-3xl overflow-hidden w-full h-[250px] sm:h-[350px] md:h-[450px] min-h-[250px]">
          <img
            draggable="false"
            src={aboutImg2}
            className="h-full w-full object-cover object-[25%_75%]"
            alt="About MP Cranes"
          />
        </div>
      </div>
    </div>
  );
}

export default AboutTwo;
