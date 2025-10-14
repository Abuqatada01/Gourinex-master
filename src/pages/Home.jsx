import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Industries from "../components/Industries";
import Certificates from "../components/Certificates";
import Sustainability from "../components/Sustainability";
import Footer from "../components/Footer";
import AboutUs from "../components/AboutUs";
import ComingSoon from "../components/ComingSoon";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <AboutUs />
      <Industries />
      <Certificates />
      <Sustainability />
      {/* <ComingSoon /> */}
    </>
  );
}
