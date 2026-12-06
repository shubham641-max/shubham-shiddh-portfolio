import { LazyMotion, MotionConfig, domAnimation } from "framer-motion";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Work from "./components/Work";
import Archive from "./components/Archive";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Cursor from "./components/ui/Cursor";
import Grain from "./components/ui/Grain";
import Marquee from "./components/ui/Marquee";
import ScrollProgress from "./components/ui/ScrollProgress";

const marqueeItems = [
  "DATA STORIES",
  "MACHINE LEARNING",
  "VISUAL SYSTEMS",
  "PYTHON",
  "SMALL EXPERIMENTS",
  "JAIPUR, IN",
];

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <a className="skip-link" href="#main">
          Skip to content
        </a>

        <Grain />
        <Cursor />
        <ScrollProgress />
        <Navbar />

        <main id="main">
          <Hero />
          <Marquee items={marqueeItems} />
          <About />
          <Work />
          <Archive />
          <Contact />
        </main>

        <Footer />
      </LazyMotion>
    </MotionConfig>
  );
}
