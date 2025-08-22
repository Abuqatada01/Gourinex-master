import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Industries from "./components/Industries";
import Certificates from "./components/Certificates";
import Sustainability from "./components/Sustainability";
import Footer from "./components/Footer";

function App() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);
  return (
    <>
      <Navbar />
      <Hero />
      <Industries />
      <Certificates />
      <Sustainability />
    </>
  );
}

export default App;
