import { useEffect, useRef } from "react";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Industries from "./components/Industries";
import Certificates from "./components/Certificates";
import Sustainability from "./components/Sustainability";
import Footer from "./components/Footer";
import Lenis from "@studio-freight/lenis/types";

import ComingSoon from "./components/ComingSoon";

function App() {
  const lenisRef = useRef();

  useEffect(() => {
    let rafId;

    const raf = (time) => {
      lenisRef.current?.lenis?.raf(time);
      rafId = requestAnimationFrame(raf); // keep looping
    };

    rafId = requestAnimationFrame(raf);

    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <ReactLenis
      root
      ref={lenisRef}
      options={{
        smoothWheel: true, // smooth mouse wheel
        smoothTouch: true, // smooth touchpad/touch
        lerp: 0.1, // lower = smoother (0.05–0.1)
        autoRaf: false, // since we manage raf manually
      }}
    >
      <Navbar />
      <Hero />
      <Industries />
      <Certificates />
      <Sustainability />
      <Footer />
      {/* <ComingSoon /> */}
    </ReactLenis>
  );
}

export default App;
