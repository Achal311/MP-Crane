import { useParams } from "react-router-dom"
import {productLists} from '../utils/constants'
import { useEffect, useState } from "react";

import NoDataFound from '../views/NoDataFound';

const Product = () => {
    const {productName} = useParams();
    const [isProduct, setIsProduct] = useState(false);
    const [productId, setProductId] = useState(-1);
    useEffect(()=>{
        productLists.forEach((element, index) => {
            if(element.productPath == productName){
                setIsProduct(true);
                setProductId(index);
            }
        });
    })
  return (
    isProduct ? 
        <div>{productLists[productId].product}</div>
        : <NoDataFound/>
     
  )
}

export default Product