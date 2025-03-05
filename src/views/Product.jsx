import { useParams } from "react-router-dom"
import {productLists} from '../utils/constants'
import {gridIcon} from '/src/utils/assets';
import CommonButton from '/src/components/CommonButton';
import { useEffect, useState } from "react";
import {Link} from 'react-router-dom';
import { ChevronRightIcon, ArrowDownTrayIcon, PencilSquareIcon } from '@heroicons/react/24/solid'

import NoDataFound from '../views/NoDataFound';

const Product = () => {
    const {productName} = useParams();
    const [imageIndex, setImageIndex] = useState(0);
    // const result = productLists.filter(item => item.productPath === productName);
    const product = productLists.find(item => item.productPath === productName);
  //   useEffect(() => {
  //     const index = productLists.findIndex(item => item.productPath === productName);
  //     setProductId(index);
  // }, [productName]);
   
  return product ? (
    <div className="screen-max-width add-padding min-[1030px]:h-screen pt-14 flex flex-col">
      <div className="flex items-center justify-between py-5">
        <div className="flex items-center gap-1">
          <Link draggable='false' to='/products'>
            <span>Products</span>
          </Link>
          <span><ChevronRightIcon className="h-4"/></span>
          <span>{product.product}</span>
        </div>
        <Link draggable='false' to='/products'>
          <div className="flex gap-2 items-center ">
            <span>Grid View</span>
            <img draggable='false' className="h-5" src={gridIcon} alt="" />
          </div>
        </Link>
      </div>
      <div className="flex flex-grow mb-5 gap-10 max-md:flex-col">
        <div className="flex-[7]">
          <div className="flex justify-center items-center">
          <img draggable='false' className="border-black border" src={product.carouselImgs[imageIndex]} alt="" />
          </div>
          <div className="flex w-full mt-5 justify-center max-h-20 h-20 gap-5 bg-red-500">
            {
              product.carouselImgs.map((img,index)=>(
                <img draggable='false' className={`border ${imageIndex == index ? 'border-black':''} h-20 w-24`} onClick={()=>{setImageIndex(index)}} key={index} src={img} alt="" />
              ))
            }
          </div>
        </div>
        <div className="flex flex-col mb-14 gap-10 flex-[5]">
          
          <div>
          <h1 className="text-2xl font-semibold py-2">
            {product.product}
          </h1>
          <p>
          {product.description}
          </p>
          </div>
          
          <div className="grid bg-grey-300 grid-cols-2 gap-y-5 p-5 rounded-xl">
            {
              product.detailsPair.map((element,index)=>(
                <div key={index}>
                    <p className="font-semibold">{element.heading}</p>
                    <p>{element.details}</p>
                </div>
              ))
            }
          </div>
          <div className="flex w-full gap-5 max-[424px]:flex-col max-[1030px]:flex-col">
            <div className="flex-1">
            <CommonButton buttonText={'GET A QUOTE'} className='rounded-full w-w-full h-12 max-[900px]:h-10 max-md:mt-2'>
              <PencilSquareIcon className='text-black stroke-black h-[40%]'/>
            </CommonButton>
            </div>
            <div className="flex-1">
            <CommonButton blueButton={true} buttonText={'CATALOUGE'} className='rounded-full w-full h-12 max-[900px]:h-10 max-md:mt-2'>
              <ArrowDownTrayIcon className='text-blue stroke-blue h-[40%]'/>
            </CommonButton>
            </div>
            
          </div>
        </div>
        
      </div>
    </div>
    ) : (
    <NoDataFound />
    );
}


export default Product