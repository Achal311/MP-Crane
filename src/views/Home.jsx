import Landing from "../components/home/Landing";
import StatsPage from "../components/home/StatsPage";
import ProductSlider from "../components/home/ProductSlider";
import VideoSection from "../components/home/VideoSection";
import ClientSection from "../components/home/ClientSection";
import Transition from "../components/Transition";

const Home = ({ hasAnimated, setHasAnimated }) => {
  return (
    <div>
      <Transition />
      <Landing hasAnimated={hasAnimated} setHasAnimated={setHasAnimated} />
      <StatsPage />
      <ProductSlider />
      <VideoSection />
      <ClientSection />
    </div>
  );
};

export default Home;
