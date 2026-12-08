import Collage from "./components/Collage";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import Marquee from "./components/Marquee";
import Shop from "./components/Shop";
import { useSmoothScroll } from "./hooks/useSmoothScroll";

export default function App() {
  useSmoothScroll();

  return (
    <>
      <Hero />
      <Collage />
      <Marquee />
      <Shop />
      <Footer />
    </>
  );
}
