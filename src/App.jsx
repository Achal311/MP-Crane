import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ScrollTo from "./components/ScrollTo";
import Home from './views/Home';
import ProductList from './views/ProductList';
import Product from './views/Product';
import Discover from './views/Discover';
import Gallery from './views/Gallery';
import Contact from './views/Contact';
import NoDataFound from './views/NoDataFound';
import {Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from 'react';
import {AnimatePresence} from 'motion/react';
import InitialLoad from "../src/components/InitialLoad";


const App = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasAnimated, setHasAnimated] = useState(false);
  const location = useLocation();
  
  useEffect(()=>{
    setTimeout(()=>
      { 
        setIsLoading(false);
        setHasAnimated(true);
      },
    1700);
  },[]);
  return (
      <>
      <AnimatePresence mode='wait'>
          {isLoading && <InitialLoad/>}
      </AnimatePresence>
      <Navbar/>
      <AnimatePresence mode="wait">
        <div key={location.pathname}>
          <ScrollTo />
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home hasAnimated={hasAnimated} setHasAnimated={setHasAnimated}/>} />
            <Route path="/products" element={<ProductList/>} />
            <Route path="/products/:productName" element={<Product/>}/>
            <Route path="/discover" element={<Discover/>} />
            <Route path="/gallery" element={<Gallery/>} />
            <Route path="/contact" element={<Contact/>} />
            <Route path="*" element={<NoDataFound/>} />
          </Routes>
        </div>
      </AnimatePresence>
      <Footer/>
      </>
    )
}

export default App
