import { discover, socialLogo } from "../utils/constants";
import { certifications, applications } from "../utils/assets";
import { Link } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Clients from "../components/discover/Clients";
import AboutOne from "../components/discover/AboutOne";
import AboutTwo from "../components/discover/AboutTwo";
import AboutThree from "../components/discover/AboutThree";
import Services from "../components/discover/Services";
import Transition from "../components/Transition";

const Discover = () => {
  // const [activeSection, setActiveSection] = useState("about-us");
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const sections = gsap.utils.toArray(".section");
    const aboutSections = gsap.utils.toArray(".about");
    const aboutProgress = aboutSections.length / sections.length;
    ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      markers: false, // Set to true for debugging
      onUpdate: (self) => {
        if (self.progress.toFixed(2) < aboutProgress) {
          setActiveIndex(0);
        } else {
          setActiveIndex(
            Math.round(self.progress * (sections.length - 1)) -
              (aboutSections.length - 1)
          );
        }
        // Update state with active section
      },
    });

    return () => {
      ScrollTrigger.killAll();
    };
  }, []);

  return (
    <div>
      <Transition />
      <div className="h-screen w-48 pt-16 p-4 fixed max-[1270px]:hidden">
        <div className="bg-grey-300 gap-5 w-full p-4 h-full rounded-2xl flex flex-col items-center justify-center">
          <div className="">
            <ul>
              {discover.map((ele, index) => (
                <Link draggable="false" to={`/discover${ele.path}`} key={index}>
                  <li
                    className={`font-semibold pb-3 ${
                      activeIndex == index ? "text-black" : "text-grey-100"
                    } `}
                  >
                    {ele.navItem}
                  </li>
                </Link>
              ))}
            </ul>
          </div>
          <hr className="border-grey-500 w-full" />
          <div className="">
            <p className="font-semibold pb-3">Our Socials:</p>
            <div>
              <div className="flex flex-col items-center gap-4">
                {socialLogo.map((element, index) => (
                  <img
                    draggable="false"
                    className="h-8 w-8"
                    src={element}
                    alt=""
                    key={index}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div ref={containerRef} className="ml-48 max-[1270px]:ml-4 relative">
        <div className="z-[6] top-0 left-0 fixed w-full pr-4 pt-14">
          <div className="overflow-hidden ml-48 max-[1270px]:ml-4 bg-white relative h-20 max-[700px]:h-16 max-[500px]:h-14">
            <div className="screen-max-width h-full relative">
              <AnimatePresence>
                <motion.p
                  key={activeIndex}
                  initial={{ y: "100%", opacity: 0.2 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0.2 }}
                  transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
                  className="absolute top-0 py-2 text-6xl max-[700px]:text-5xl max-[500px]:text-4xl font-semibold"
                >
                  {discover[activeIndex].navItem}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>
        <div id="about-us" className="pr-4">
          <div className="about section h-svh pt-[136px] max-[700px]:pt-[120px] max-[500px]:pt-[112px]">
            <AboutOne />
          </div>
          <div className="about section h-svh pt-20 max-[700px]:pt-16 max-[500px]:pt-14">
            <AboutTwo />
          </div>
          <div className="about section h-svh pt-20 max-[700px]:pt-16 max-[500px]:pt-14">
            <AboutThree />
          </div>
        </div>
        <div
          id="services"
          className="section pr-4 z-[2] h-svh pt-20 max-[700px]:pt-16 max-[500px]:pt-14 max-[645px]:h-[800px] max-[400px]:h-[900px]"
        >
          <Services />
        </div>
        <div
          id="clients"
          className="section pr-4 z-[3] h-svh pt-20 max-[700px]:pt-16 max-[500px]:pt-14"
        >
          <Clients />
        </div>
        <div
          id="certifications"
          className="section pr-4 z-[4] h-svh pt-[136px] max-[800px]:pt-0"
        >
          <Certification />
        </div>
        <div
          id="applications"
          className="section pr-4 z-[5] h-svh pt-[136px] max-[800px]:pt-0"
        >
          <Application />
        </div>
      </div>
    </div>
  );
};

function Application() {
  return (
    <div className="w-full h-full">
      {/* Desktop layout (above 800px) */}
      <div className="hidden max-[800px]:hidden w-full h-full p-4 md:flex">
        <div className="flex w-full h-full gap-4 overflow-hidden">
          {/* Column One */}
          <div className="flex-1 flex flex-col gap-4">
            <div className="flex-[2] relative rounded-2xl overflow-hidden bg-blue-400">
              <ApplicationCard app={applications[0]} />
            </div>
            <div className="flex-1 relative rounded-2xl overflow-hidden bg-yellow-300">
              <ApplicationCard app={applications[1]} />
            </div>
          </div>

          {/* Column Two */}
          <div className="flex-[2] flex flex-col gap-4">
            <div className="flex-1 relative rounded-2xl overflow-hidden bg-yellow-300">
              <ApplicationCard
                app={applications[5]}
                objectPos="object-[25%_20%]"
              />
            </div>
            <div className="flex-[2] flex gap-4">
              <div className="flex-1 flex flex-col gap-4">
                <div className="flex-1 relative rounded-2xl overflow-hidden bg-green-500">
                  <ApplicationCard app={applications[2]} />
                </div>
                <div className="flex-1 relative rounded-2xl overflow-hidden bg-blue-700">
                  <ApplicationCard app={applications[3]} />
                </div>
              </div>
              <div className="flex-1 relative rounded-2xl overflow-hidden bg-purple-500">
                <ApplicationCard app={applications[6]} />
              </div>
            </div>
          </div>

          {/* Column Three */}
          <div className="flex-1 relative rounded-2xl overflow-hidden bg-red-600">
            <ApplicationCard app={applications[7]} />
          </div>
        </div>
      </div>

      {/* Mobile layout (800px and below) */}
      <div className="flex md:hidden flex-col p-4 gap-4 h-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
          {applications.slice(0, 7).map((app, index) => (
            <div
              key={index}
              className="relative rounded-2xl overflow-hidden bg-blue-400 h-[5.5rem] sm:h-40"
            >
              <img
                src={app.img}
                alt={app.name}
                className="w-full h-full object-cover"
              />
              <p className="text-white text-lg sm:text-2xl absolute bottom-0 w-full text-center bg-black/40 py-2">
                {app.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ✅ Reusable Image + Text Block
function ApplicationCard({ app, objectPos = "object-center" }) {
  return (
    <>
      <img
        src={app.img}
        alt={app.name}
        className={`w-full h-full object-cover ${objectPos}`}
      />
      <p className="text-white text-xl md:text-2xl absolute bottom-0 w-full text-center bg-black/30 py-2">
        {app.name}
      </p>
    </>
  );
}

function Certification() {
  const [imageSelected, setImageSelected] = useState(false);
  const [imageIndex, setImageIndex] = useState(-1);

  return (
    <div className="w-full h-full py-8 flex items-center">
      {/* Lightbox Modal */}
      {imageSelected && (
        <AnimatePresence>
          <div className="fixed top-0 left-0 bg-grey py-6 h-screen w-screen flex justify-center items-center z-[10]">
            <div
              onClick={() => {
                setImageSelected(false);
              }}
              className="absolute cursor-pointer rounded-full py-1 px-4 bg-white top-14 font-semibold right-10"
            >
              Close
            </div>
            <motion.img
              layoutId={`certificate-${imageIndex}`}
              src={certifications[imageIndex]}
              className="max-h-[90vh] max-w-[90vw] object-contain"
              alt="Certificate Preview"
            />
          </div>
        </AnimatePresence>
      )}

      {/* Certification Grid */}
      <div className="flex flex-1 flex-wrap items-center justify-center gap-4 py-8 px-4 sm:px-6 md:px-12">
        {certifications.map((ele, index) => (
          <motion.img
            layoutId={`certificate-${index}`}
            key={index}
            onClick={() => {
              setImageSelected(true);
              setImageIndex(index);
            }}
            src={ele}
            className="h-60 sm:h-80 md:h-[22rem] lg:h-96 border border-black cursor-pointer object-contain"
            alt={`Certificate ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

export default Discover;
