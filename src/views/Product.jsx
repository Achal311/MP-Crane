import { useParams } from "react-router-dom";
import { productLists } from "../utils/constants";
import { gridIcon } from "/src/utils/assets";
import CommonButton from "/src/components/CommonButton";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ChevronRightIcon,
  ArrowDownTrayIcon,
  PencilSquareIcon,
} from "@heroicons/react/24/solid";
import NoDataFound from "../views/NoDataFound";
import Transition from "../components/Transition";

const Product = () => {
  const { productName } = useParams();
  const [imageIndex, setImageIndex] = useState(0);
  const product = productLists.find((item) => item.productPath === productName);
  return product ? (
    <div className="screen-max-width add-padding min-[1030px]:h-screen pt-14 flex flex-col">
      <Transition />
      <div className="flex items-center justify-between py-5 max-sm:flex-col max-sm:items-start max-sm:gap-2">
        <div className="flex items-center gap-1 text-sm sm:text-base">
          <Link draggable="false" to="/products">
            <span>Products</span>
          </Link>
          <span>
            <ChevronRightIcon className="h-4" />
          </span>
          <span>{product.product}</span>
        </div>
        <Link draggable="false" to="/products">
          <div className="flex gap-2 items-center text-sm sm:text-base">
            <span>Grid View</span>
            <img draggable="false" className="h-5" src={gridIcon} alt="" />
          </div>
        </Link>
      </div>
      <div className="flex flex-grow mb-5 gap-10 max-lg:flex-col">
        <div className="flex-[7]">
          <div className="flex justify-center items-center">
            <img
              draggable="false"
              className="border border-black rounded-3xl max-w-[650px] max-h-[400px] object-contain"
              src={product.carouselImgs[imageIndex]}
              alt="Product"
            />
          </div>
          <div className="flex w-full mt-5 justify-center max-[580px]:justify-start max-h-20 h-20 gap-3 overflow-x-auto overflow-y-hidden scrollbar-hide">
            {product.carouselImgs.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`Thumb ${index}`}
                onClick={() => setImageIndex(index)}
                draggable="false"
                className={`h-full w-24 flex-shrink-0 rounded-2xl cursor-pointer object-cover transition-all duration-200 ${
                  imageIndex === index ? "border-2 border-black" : "border"
                }`}
              />
            ))}
          </div>
        </div>
        <div className="flex flex-col mb-14 gap-8 flex-[5] w-full">
          <div>
            <h1 className="text-2xl font-semibold py-2 break-words">
              {product.product}
            </h1>
            <p className="text-sm sm:text-base leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="grid bg-grey-300 grid-cols-1 sm:grid-cols-2 gap-5 p-5 rounded-xl text-sm sm:text-base">
            {product.detailsPair.map((element, index) => (
              <div key={index}>
                <p className="font-semibold">{element.heading}</p>
                <p>{element.details}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full">
            {/* GET A QUOTE navigates to /contact */}
            <Link to="/contact" draggable="false" className="w-full">
              <CommonButton
                buttonText={"GET A QUOTE"}
                className="rounded-full w-full h-12 sm:h-12"
              >
                <PencilSquareIcon className="text-black stroke-black h-[40%]" />
              </CommonButton>
            </Link>

            {/* CATALOGUE triggers PDF download */}
            <button
              onClick={() => {
                const link = document.createElement("a");
                link.href = "/company-profile.pdf"; // PDF should be in the public folder
                link.download = "Company-Profile.pdf";
                link.click();
              }}
              className="w-full"
            >
              <CommonButton
                blueButton={true}
                buttonText={"CATALOGUE"}
                className="rounded-full w-full h-12 sm:h-12"
              >
                <ArrowDownTrayIcon className="text-blue stroke-blue h-[40%]" />
              </CommonButton>
            </button>
          </div>
        </div>
      </div>
    </div>
  ) : (
    <NoDataFound />
  );
};

export default Product;
