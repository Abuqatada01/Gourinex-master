<<<<<<< HEAD
import { useEffect, useRef } from "react";
=======
import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Industries from "./components/Industries";
import Certificates from "./components/Certificates";
import Sustainability from "./components/Sustainability";
import Footer from "./components/Footer";
<<<<<<< HEAD
import { ReactLenis } from "lenis/react";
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
      {/* <Navbar />
=======

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <>
      <Navbar />
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
      <Hero />
      <Industries />
      <Certificates />
      <Sustainability />
<<<<<<< HEAD
      <Footer /> */}
      <ComingSoon />
    </ReactLenis>
=======
    </>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
  );
}

export default App;
