import { logoD } from "../utils/assets";
import { navlists } from "../utils/constants";
import ContactButton from "./ContactButton";
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { variants, item, transition, subMenuMobile } from "../styles/navAnim";
import useMeasure from "react-use-measure";
import {
  ChevronRightIcon,
  ChevronLeftIcon,
  ChevronDownIcon,
} from "@heroicons/react/24/solid";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const [isMobileButtonActive, setIsMobileButtonActive] = useState(true);
  const [hoverIndex, setHoverIndex] = useState(-1);
  const [hoverImageIndex, setHoverImageIndex] = useState(0);
  const [isSubMenuOpenMobile, setIsSubMenuOpenMobile] = useState(false);
  const [selectedMenuIndexMobile, setSelectedMenuIndexMobile] = useState(0);

  let [ref, { height }] = useMeasure();
  return (
    <div>
      <AnimatePresence>
        {isOpen &&
          hoverIndex > -1 &&
          navlists[hoverIndex].navlists.length != 0 && (
            <motion.div
              key={isOpen}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transition(0.4)}
              className="glassEffect fixed h-screen bg-grey-300 w-full top-0 left-0 z-10"
            />
          )}
      </AnimatePresence>
      <motion.header
        className="w-full justify-between items-center h-14 bg-white fixed z-10"
        onMouseEnter={() => {
          setIsOpen(true);
        }}
        onMouseLeave={() => {
          setIsOpen(false);
          setHoverIndex(-1);
        }}
      >
        <nav className="flex items-center justify-between screen-max-width h-full px-4">
          <NavLink
            draggable="false"
            to="/"
            onMouseEnter={() => {
              setHoverIndex(-1);
            }}
          >
            <img
              draggable="false"
              src={logoD}
              alt="MP crane logo"
              className="h-10"
            />
          </NavLink>
          <div className="flex gap-8 items-center h-full max-[850px]:hidden">
            <div className="flex gap-6 items-center text-sm font-medium text-grey">
              {navlists.map((navlist, index) => (
                <div key={index} className="h-12 flex items-center">
                  <NavLink
                    draggable="false"
                    to={navlist.navPath}
                    className="navbar h-12 flex justify-between gap-2 items-center hover:text-black"
                    onMouseEnter={() => {
                      setHoverIndex(index);
                      setHoverImageIndex(0);
                    }}
                    onClick={() => setHoverIndex(-1)}
                  >
                    <span>{navlist.navItem}</span>{" "}
                    <motion.span
                      animate={{ rotate: hoverIndex == index ? 180 : 0 }}
                      transition={transition()}
                    >
                      {navlist.navlists.length > 0 && (
                        <ChevronDownIcon className="size-3" />
                      )}
                    </motion.span>
                  </NavLink>
                </div>
              ))}
            </div>
            <NavLink
              draggable="false"
              to="/contact"
              className="text-sm"
              onMouseEnter={() => {
                setHoverIndex(-1);
              }}
            >
              <ContactButton />
            </NavLink>
            <motion.div
              animate={{ height }}
              transition={transition(0.6)}
              className="absolute top-full w-full left-0 overflow-hidden text-grey bg-white"
            >
              {isOpen && hoverIndex > -1 && (
                <div ref={ref} className="screen-max-width px-4">
                  {navlists[hoverIndex].navlists.length != 0 && (
                    <div className="flex justify-between items-center pb-4">
                      <motion.div
                        key={hoverIndex}
                        variants={variants}
                        initial={"closed"}
                        animate={"open"}
                        className="flex flex-col flex-grow m-4"
                      >
                        {navlists[hoverIndex].navlists?.map(
                          (navlist, subMenuIndex) => (
                            <NavLink
                              draggable="false"
                              key={subMenuIndex}
                              to={navlist.navPath}
                              className="w-full navbar"
                            >
                              <motion.div
                                variants={item}
                                transition={transition()}
                                className={`${
                                  hoverIndex === 2
                                    ? hoverImageIndex === subMenuIndex
                                      ? "text-black"
                                      : "text-grey"
                                    : "hover:text-black"
                                } py-1 text-lg font-semibold`}
                                onMouseEnter={() => {
                                  setHoverImageIndex(subMenuIndex);
                                }}
                                onClick={() => setHoverIndex(-1)}
                              >
                                {navlist.navItem}
                              </motion.div>
                            </NavLink>
                          )
                        )}
                      </motion.div>
                      {navlists[hoverIndex].navImgs.length != 0 && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.2 }}
                          className="h-60 overflow-hidden"
                        >
                          <motion.div
                            className="h-auto"
                            transition={transition()}
                            animate={{
                              y: `-${
                                100 *
                                (hoverImageIndex /
                                  navlists[hoverIndex].navImgs.length)
                              }%`,
                            }}
                          >
                            {navlists[hoverIndex].navImgs.map(
                              (src, imgIndex) => (
                                <NavLink
                                  draggable="false"
                                  to={
                                    navlists[hoverIndex].navlists[imgIndex]
                                      .navPath
                                  }
                                  key={imgIndex}
                                  onClick={() => setHoverIndex(-1)}
                                >
                                  <img
                                    draggable="false"
                                    src={src}
                                    alt={
                                      navlists[hoverIndex].navlists[imgIndex]
                                        .navItem
                                    }
                                    className="h-60"
                                  />
                                </NavLink>
                              )
                            )}
                          </motion.div>
                        </motion.div>
                      )}
                    </div>
                  )}
                </div>
              )}
            </motion.div>
          </div>
          <div
            onClick={() => {
              if (isMobileButtonActive) {
                setIsOpenMobile(!isOpenMobile);
                setIsMobileButtonActive(false);
                setTimeout(() => {
                  setIsSubMenuOpenMobile(false);
                  setIsMobileButtonActive(true);
                }, 400);
              }
            }}
            className="hidden max-[850px]:flex flex-col justify-center items-center w-8 h-12 mx-2 cursor-pointer z-10 group"
          >
            <div className="h-2 relative justify-between w-5">
              <motion.div
                initial={false}
                animate={{
                  top: isOpenMobile
                    ? ["0%", "50%", "50%"]
                    : ["50%", "50%", "0%"],
                  rotate: isOpenMobile ? [0, 0, 45] : [45, 0, 0],
                }}
                transition={{ duration: 0.3 }}
                className="w-full group-hover:bg-black bg-grey h-[1.5px] absolute top-1/2"
              />
              <motion.div
                initial={false}
                animate={{
                  top: isOpenMobile
                    ? ["100%", "50%", "50%"]
                    : ["50%", "50%", "100%"],
                  rotate: isOpenMobile ? [0, 0, -45] : [-45, 0, 0],
                }}
                transition={{ duration: 0.3 }}
                className="w-full group-hover:bg-black bg-grey h-[1.5px] absolute top-1/2"
              />
            </div>
          </div>
          <AnimatePresence>
            {isSubMenuOpenMobile && isOpenMobile && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="hidden max-[850px]:flex w-7 h-7 absolute top-0 m-6 z-10 cursor-pointer group"
                onClick={() => {
                  setIsSubMenuOpenMobile(!isSubMenuOpenMobile);
                }}
              >
                <ChevronLeftIcon className="w-6 h-6 group-hover:text-black text-grey" />
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: isOpenMobile ? "100dvh" : "0" }}
          transition={{ duration: 0.3, delay: 0.1 }}
          className="hidden max-[850px]:flex absolute left-0 top-0 w-full overflow-hidden bg-white"
        >
          <AnimatePresence mode="wait">
            {isSubMenuOpenMobile ? (
              <motion.div
                variants={subMenuMobile}
                initial={"initial"}
                animate={"animate"}
                exit={"exit"}
                transition={{ duration: 0.2 }}
                className=" w-full  text-grey mx-10 my-20"
              >
                <motion.div
                  variants={variants}
                  animate={isOpenMobile ? "openMobile" : "closedMobile"}
                  className="flex flex-col gap-4 font-semibold text-2xl"
                >
                  {navlists[selectedMenuIndexMobile].navlists.map(
                    (navlist, index) => (
                      <NavLink
                        draggable="false"
                        key={index}
                        className="hover:text-black"
                        to={navlist.navPath}
                        onClick={() => {
                          setIsOpenMobile(false);
                          setIsMobileButtonActive(false);
                          setTimeout(() => {
                            setIsSubMenuOpenMobile(false);
                            setIsMobileButtonActive(true);
                          }, 400);
                        }}
                      >
                        <motion.div variants={item} transition={transition()}>
                          {navlist.navItem}
                        </motion.div>
                      </NavLink>
                    )
                  )}
                </motion.div>
              </motion.div>
            ) : (
              <motion.div
                key={isSubMenuOpenMobile}
                variants={subMenuMobile}
                initial={"initial"}
                animate={"animate"}
                exit={"exit"}
                transition={{ duration: 0.2 }}
                className="flex flex-col w-full justify-between text-grey mx-10 my-20"
              >
                <motion.div
                  variants={variants}
                  animate={isOpenMobile ? "openMobile" : "closedMobile"}
                  className="flex flex-col gap-4 w-full text-grey font-semibold text-2xl"
                >
                  {navlists.map((navlist, index) =>
                    navlist.navlists.length == 0 ? (
                      <NavLink
                        draggable="false"
                        key={index}
                        to={navlist.navPath}
                        onClick={() => setIsOpenMobile(false)}
                      >
                        <motion.div
                          variants={item}
                          transition={transition()}
                          className="w-full hover:text-black"
                        >
                          {navlist.navItem}
                        </motion.div>
                      </NavLink>
                    ) : (
                      <motion.div
                        key={index}
                        variants={item}
                        transition={transition()}
                        className="flex justify-between items-center w-full hover:text-black cursor-pointer"
                      >
                        <NavLink
                          className="flex-[3]"
                          draggable="false"
                          key={index}
                          to={navlist.navPath}
                          onClick={() => setIsOpenMobile(false)}
                        >
                          <span>{navlist.navItem}</span>
                        </NavLink>
                        <div
                          onClick={() => {
                            setSelectedMenuIndexMobile(index);
                            setIsSubMenuOpenMobile(true);
                          }}
                          className="flex-[2] flex justify-end h-full items-center"
                        >
                          <ChevronRightIcon className="size-5 stroke-grey" />
                        </div>
                      </motion.div>
                    )
                  )}
                </motion.div>
                <motion.div
                  animate={{
                    opacity: isOpenMobile ? 1 : 0,
                    y: isOpenMobile ? 0 : -10,
                  }}
                  transition={{ duration: 0.2, delay: isOpenMobile ? 0.35 : 0 }}
                >
                  <NavLink
                    draggable="false"
                    to="/contact"
                    className="text-2xl text-center"
                    onClick={() => setIsOpenMobile(false)}
                  >
                    <ContactButton />
                  </NavLink>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.header>
    </div>
  );
};

export default Navbar;
