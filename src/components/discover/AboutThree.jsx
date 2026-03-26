import { aboutImg } from "/src/utils/assets";

function AboutThree() {
  return (
    <div className="h-full pb-10">
      <div className="screen-max-width pb-8 gap-5 h-full flex flex-col">
        {/* Text Section */}
        <div className="flex-1 py-2">
          <p className="sub-heading-left font-medium text-base sm:text-lg">
            Quality, Delivery, Service: Our Cornerstones of Success
          </p>
          <p className="text-sm sm:text-base md:text-lg pt-2">
            Product quality, on-time delivery, and exceptional service are the
            pillars upon which MP Cranes stands strong. Our state-of-the-art
            manufacturing facility in Ahmedabad, Gujarat, allows us to maintain
            these high standards consistently. But our reach extends far beyond
            India's borders. MP Cranes has spread its wings internationally,
            earning a reputation for exceptional product quality and unmatched
            after-sales service, empowering businesses worldwide.
          </p>
        </div>

        {/* Image Section */}
        <div className="flex-[2] rounded-3xl overflow-hidden bg-yellow-300 w-full h-[250px] sm:h-[350px] md:h-[450px] min-h-[250px]">
          <img
            draggable="false"
            src={aboutImg}
            className="h-full w-full object-cover object-[25%_35%]"
            alt="About MP Cranes"
          />
        </div>
      </div>
    </div>
  );
}

export default AboutThree;
