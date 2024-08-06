import Navbar from "./components/Navbar";
import ScrollTo from "./components/ScrollTo";
import Home from './views/Home';
import ProductList from './views/ProductList';
import Product from './views/Product';
import Discover from './views/Discover';
import Gallery from './views/Gallery';
import Contact from './views/Contact';
import NoDataFound from './views/NoDataFound';

import {Routes, Route} from "react-router-dom";


const App = () => {
  return (
    <>
      <Navbar/>
      <ScrollTo/>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/products" element={<ProductList/>} />
        <Route path="/products/:productName" element={<Product/>}/>
        <Route path="/discover" element={<Discover/>} />
        <Route path="/gallery" element={<Gallery/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="*" element={<NoDataFound/>} />
      </Routes>
    </>
  )
}

export default App
