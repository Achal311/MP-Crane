import Landing from '../components/home/Landing';
import StatsPage from '../components/home/StatsPage';
import ProductSlider from '../components/home/ProductSlider';
import VideoSection from '../components/home/VideoSection';
import ClientSection from '../components/home/ClientSection';
import { useEffect, useState } from 'react';
import {AnimatePresence} from 'motion/react';
import InitialLoad from "../components/InitialLoad";
import Transition from '/src/components/Transition';

const Home = ({ hasAnimated,setHasAnimated,isLoading}) => {
  // const [isLoading, setIsLoading] = useState(true);
  useEffect(()=>{
    // setTimeout(()=>
    //   { 
    //     window.scrollTo(0,0);
    //   },
    // 1300);
  });
  return (
    <div>
        <div>
          <AnimatePresence mode='wait'>
          {isLoading && <InitialLoad/>}
          </AnimatePresence>
        </div>
        <Landing hasAnimated={hasAnimated} setHasAnimated={setHasAnimated}/>
        <StatsPage/>
        <ProductSlider/>
        <VideoSection/>
        <ClientSection/>
    </div>
  )
}



export default Home