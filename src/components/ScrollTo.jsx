import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from "@studio-freight/lenis";

function ScrollToAnchor() {
  const location = useLocation();
  const lastHash = useRef("");
  const lenis = useRef(null);
  
  useEffect(() => {
    lenis.current = new Lenis({
      duration: 1, // Smooth scrolling duration
      smooth: true, // Enable smooth scrolling
    });

    function raf(time) {
      lenis.current.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => lenis.current.destroy();
  }, []);

  useEffect(() => {
    if (lenis.current) {
      lenis.current.scrollTo(0, {
        duration: 0.75, // Adjust the speed of scroll // Custom easing
      });
    }
  }, [location.pathname]); 

  useEffect(() => {
    if (location.hash) {
      lastHash.current = location.hash.slice(1);
    }
    const targetElement = document.getElementById(lastHash.current);

    if (targetElement) {
      setTimeout(() => {
        lenis.current.scrollTo(targetElement, {duration:0.7}); // Adjust offset if needed
        lastHash.current = "";
      }, 100);
    }
  }, [location]);

  return null;
}

export default ScrollToAnchor;