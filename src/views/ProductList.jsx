import { productLists } from "../utils/constants";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useEffect, useRef } from "react";
import Transition from "../components/Transition";

const ProductList = () => {
  return (
    <div className="screen-max-width pt-14">
      <Transition />
      <div className="my-4">
        <h1 className="heading py-5">Unwavering Performance</h1>
        <h2 className="sub-heading max-w-[1000px] mx-auto">
          Explore a comprehensive selection of high-quality cranes, engineered
          to meet your specific needs.
        </h2>
      </div>
      <div className="bg-grey-300 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-fit mx-auto rounded-3xl my-10 p-5">
        {productLists.map((products, index) => (
          <Link
            draggable="false"
            key={index}
            to={`/products/${products.productPath}`}
          >
            <Card element={products} />
          </Link>
        ))}
      </div>
    </div>
  );
};

const Card = ({ element }) => {
  const circle = useRef(null);
  let timeline = useRef(null);
  let timeoutId = null;
  const img = useRef(null);
  useEffect(() => {
    timeline.current = gsap.timeline({ paused: true });
    timeline.current
      .to(circle.current, { top: "100%", scale: 1, duration: 0 }, "initial")
      .to(
        circle.current,
        { top: "-25%", scale: 1.2, duration: 0.35, ease: "power3.in" },
        "enter"
      )
      .to(circle.current, { top: "-150%", scale: 1, duration: 0.25 }, "exit");
  }, []);

  const manageMouseEnter = () => {
    if (timeoutId) clearTimeout(timeoutId);
    timeline.current.tweenFromTo("enter", "exit");
    gsap.to(img.current, {
      scale: 1.1,
      duration: 0.35,
      ease: [0.16, 1, 0.3, 1],
    });
  };

  const manageMouseLeave = () => {
    timeoutId = setTimeout(() => {
      timeline.current.play();
    }, 250);
    gsap.to(img.current, { scale: 1, duration: 0.2, ease: [0.16, 1, 0.3, 1] });
  };
  return (
    <div
      onMouseEnter={() => {
        manageMouseEnter();
      }}
      onMouseLeave={() => {
        manageMouseLeave();
      }}
      className="w-72 h-full bg-white rounded-2xl overflow-hidden relative flex flex-col items-center justify-between"
    >
      <p className="py-6 font-semibold">{element.product}</p>
      <img
        ref={img}
        draggable="false"
        src={element.productImg}
        className=""
        alt=""
      />
      <div className="w-full pt-7 pb-3 px-5">
        <ul className="list-disc pl-5 space-y-1">
          {element.detailsPair.slice(0, 2).map((e, index) => (
            <li key={index} className="text-sm sm:text-base">
              {e.details}
            </li>
          ))}
        </ul>
      </div>
      <div className="w-full text-center p-4">
        <div className="rounded-full">
          <div className="overflow-hidden relative bg-greyBtn text-white px-6 py-2 rounded-full">
            <p className="relative z-10">View Product</p>
            <div
              ref={circle}
              className="h-[150%] left-0 w-full top-[100%] bg-black absolute rounded-[50%]"
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductList;
