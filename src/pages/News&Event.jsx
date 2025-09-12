import { useState } from "react";
import { motion } from "framer-motion";
import { fadeIn } from "../Reactbits/motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Index() {
  const [shareVisible, setShareVisible] = useState(false);

  // Event Data
  const events = [
    {
      title: "Yarnex – Mumbai 2025",
      date: "Thu, 27 Nov, 2025 – Sat, 29 Nov, 2025",
      venue: "Bombay Exhibition Centre, Mumbai, India",
      image: "http://ipcol.com/wp-content/uploads/img-textiles.jpg",
      icon: "/event1.png",
      description: "Apparel & Fashion | Textiles & Fabrics | Cotton Yarn",
    },
    {
      title: "Global ChemShow – International Exhibition 2025",
      date: "18 – 19 Dec, 2025 | 9:00 am to 6:00 pm",
      venue: "Bombay Exhibition Centre, Goregaon (East), Mumbai",
      image:
        "https://agriculturepost.com/wp-content/uploads/2019/11/Agrochemicals-are-safe-fighting-against-diseases-and-climate-changey.jpg",
      icon: "/event3.png",
      description:
        "Specialty chemicals, agrochemicals, fertilizers, lab chemicals, home & personal care ingredients, paint, coatings & inks, dyes, textile chemicals, flavors, fragrances, and water treatment chemicals.",
    },
    {
      title: "ChemExpo India 2026",
      date: "29 – 30 April, 2026 | 10:00 am to 6:30 pm",
      venue: "Halls 2, 3, 4 & 6, Bombay Exhibition Centre, Mumbai",
      image:
        "https://uk.ixl.com/~media/0/i7UTls8BCGf-OeXtAlc3lN6HqE60LVLN0bUtYUx_GJg1hO8fH7d3CWJHTxRL6XaF-PG-wX8sygiv8sA4u5jg80g5iB8A1xy5sgC_ZJqra8kmtLjOYg_OFKtL_vcbNxAF.jpg",
      icon: "/event2.png",
      description:
        "Agrochemicals Intermediates | Flavours & Fragrances | Home & Personal Care Ingredients | Specialty Chemicals | Textile Chemicals | Water Treatment Chemicals",
    },
  ];

  // News Data
  const news = [
    {
      title:
        "Gourinex Industries Pvt Ltd Opens New Textile & Agro Chemical Manufacturing Facility in Gujarat",
      date: "01st September 2025",
      image:
        "https://www.mytechmag.com/wp-content/uploads/2020/04/how-tech-innovation-impacts-textile-operations.jpg",
      content: `
Gourinex Industries Pvt Ltd has officially inaugurated its advanced chemical manufacturing facility in Gujarat, India, marking a major milestone in its journey to serve both the textile and agrochemical industries with sustainable, high-performance solutions.

The facility represents a multi-crore investment aimed at boosting India’s capacity in specialty textile auxiliaries, emulsifiers, and surfactants, while reinforcing Gourinex’s commitment to quality, environmental responsibility, and customer-centric operations.

Built to meet ISO 9001 (Quality), ISO 14001 (Environment), and ISO 45001 (Health & Safety) standards, the plant combines modern technology with eco-conscious processes, including water reuse systems that enable up to 50% recovery after treatment.

“This new facility is not just an expansion—it’s our pledge to India’s future-ready chemical industry,” said a spokesperson for Gourinex Industries Pvt Ltd. “From brighter shades and softer fabrics in textiles to more efficient formulations in agrochemicals, we aim to provide solutions that are eco-friendly, cost-effective, and scalable.”

The inauguration was attended by local industry leaders, suppliers, and partners who welcomed the company’s dual focus on textile processing and agrochemical solutions.

Strategically located near India’s leading textile clusters and agricultural belts, the new plant strengthens Gourinex’s ability to deliver specialty chemicals for scouring, bleaching, dyeing, and finishing, alongside emulsifiers and surfactants that enhance crop protection and agricultural productivity.
      `,
    },
  ];

  return (
    <div className="w-full min-h-screen bg-news-bg font-['Open_Sans']">
      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="https://i.pinimg.com/1200x/2d/35/f2/2d35f20051925e4fbd4f47aea1bee900.jpg"
          alt="News banner"
          className="absolute inset-0 mt-4 md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute bottom-4 left-8 lg:left-35 md:bottom-8 md:left-8 z-10 max-w-4xl">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-3xl bg-[#1381c4] px-4 pb-4 pt-5 relative text-center text-white  sm:text-4xl md:text-5xl primary-font uppercase lg:text-5xl font-bold mb- tracking-tight rounded-md"
          >
            News And Events
          </motion.h2>
        </div>
      </section>

      <div className="lg:mx-[5rem] 2xl:mx-[6rem] mx-auto px-4 py-12">
        {/* Events Section */}
        <div className="">
          <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
            Events
          </h2>

          <div className="relative px-6 lg:px-[3rem] ">
            {/* Scroll Buttons */}
            <button
              onClick={() =>
                document
                  .getElementById("events-scroll")
                  .scrollBy({ left: -320, behavior: "smooth" })
              }
              className="absolute left-0 -translate-y-1/2 top-1/2 z-10 p-2 bg-[#199b9d] text-black rounded-full shadow-md hover:bg-white hover:text-[#199b9d] transition"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("events-scroll")
                  .scrollBy({ left: 320, behavior: "smooth" })
              }
              className="absolute right-0 -translate-y-1/2 top-1/2 z-10 p-2 bg-[#199b9d] text-black rounded-full shadow-md hover:bg-white hover:text-[#199b9d] transition"
            >
              <ChevronRight />
            </button>

            {/* Event Cards */}
            <div
              id="events-scroll"
              className="flex overflow-x-auto w-full gap-8 lg:gap-6 px-2 scrollbar-hide [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory"
            >
              {events.map((event, index) => (
                <div
                  key={index}
                  className="flex-1 justify-center h-[42vh] items-start min-w-[85%] sm:min-w-[60%] lg:min-w-[32%] bg-[#F5F8F6] border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 shadow-md hover:shadow-xl transition-all duration-300 snap-start"
                >
                  <div className="w-full flex flex-col justify-center items-center sm:w-[45%] lg:w-[40%] h-[200px] lg:h-[260px] rounded-xl overflow-hidden">
                    <img
                      src={event.icon}
                      alt={event.title}
                      className="h-auto text-black w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col items-start justify-center">
                    {/* <img src={event.icon} className="h-[10vh] " /> */}
                    <h3 className="font-semibold text-black text-lg secondary-font lg:text-xl secondary-fontmb-2">
                      {event.title}
                    </h3>
                    <p className="text-sm secondary-font text-gray-600 mb-1">
                      {event.date}
                    </p>
                    <p className="text-sm secondary-font text-gray-600 mb-2">
                      {event.venue}
                    </p>
                    <p className="text-sm secondary-font bg-[#199b9d] text-white p-2 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* News Section */}
        {/* News Section */}
        <div className="lg:mx-[5rem] 2xl:mx-[6rem] mx-auto px-4 py-12">
          <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
            News
          </h2>

          <div className="space-y-6">
            {news.map((item, index) => (
              <article
                key={index}
                className="flex flex-col lg:flex-row gap-6 p-4 rounded-2xl border border-gray-200 bg-[#F5F8F6] shadow-md hover:shadow-xl transition-all duration-300"
              >
                {/* Image - full width on mobile, fixed-ish height on larger screens */}
                <div className="w-full lg:w-1/2 rounded-xl overflow-hidden flex-shrink-0">
                  {/* Use responsive heights so mobile doesn't get clipped */}
                  <div className="w-full h-56 sm:h-64 lg:h-[43vh]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 flex flex-col">
                  <h3 className="font-semibold text-lg lg:text-xl text-black mb-2">
                    {item.title}
                  </h3>

                  <p className="text-sm text-gray-500 mb-4">{item.date}</p>

                  {/* 
            On mobile we allow content to expand naturally.
            On large screens we limit height so the card keeps a tidy equal height and allow inner-scroll.
          */}
                  <div className="text-sm sm:text-base lg:text-lg text-black leading-relaxed whitespace-pre-line">
                    <p className="lg:max-h-[34vh] lg:overflow-auto lg:pr-2">
                      {item.content}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
