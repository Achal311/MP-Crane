import { useEffect } from "react"
import { replace, useNavigate } from "react-router-dom";

const NoDataFound = () => {
  const navigate = useNavigate();
  useEffect(()=>{
    setTimeout(()=>{
      navigate('/',{replace : true});
    }, 4000);
  })
  return (
    <div>NoDataFound</div>
  )
}

export default NoDataFound