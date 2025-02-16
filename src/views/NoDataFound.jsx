import { useEffect } from "react"
import { replace, useNavigate } from "react-router-dom";

const NoDataFound = () => {
  // const navigate = useNavigate();
  // useEffect(()=>{
  //   setTimeout(()=>{
  //     navigate('/',{replace : true});
  //   }, 4000);
  // })
  return (
    <div className='h-screen bg-black'>NoDataFound</div>
  )
}

export default NoDataFound