import { useParams } from "react-router-dom"
import {productLists} from '../utils/constants'
import { useEffect, useState } from "react";

import NoDataFound from '../views/NoDataFound';

const Product = () => {
    const {productName} = useParams();
    const [productId, setProductId] = useState(-1);
    const result = productLists.filter(item => item.productPath === productName);
    useEffect(()=>{
        productLists.forEach((element, index) => {
            if(element.productPath == productName){
                setProductId(index);
            }
        });
    })
  return (
    result.length>0 ? <div>{productLists[productId]?.product}</div> : <NoDataFound/>
  )
}

export default Product