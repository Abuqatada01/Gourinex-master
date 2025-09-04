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
      image:
        "https://tse4.mm.bing.net/th/id/OIP.-S51hXahizhy5VJm_QYg-gAAAA?pid=Api&P=0&h=180",
      description: "Apparel & Fashion | Textiles & Fabrics | Cotton Yarn",
    },
    {
      title: "Global ChemShow – International Exhibition 2025",
      date: "18 – 19 Dec, 2025 | 9:00 am to 6:00 pm",
      venue: "Bombay Exhibition Centre, Goregaon (East), Mumbai",
      image:
        "https://tse2.mm.bing.net/th/id/OIP.Uq30VYp4OL90YYvbv0d4nQAAAA?pid=Api&P=0&h=180",
      description:
        "Specialty chemicals, agrochemicals, fertilizers, lab chemicals, home & personal care ingredients, paint, coatings & inks, dyes, textile chemicals, flavors, fragrances, and water treatment chemicals.",
    },
    {
      title: "ChemExpo India 2026",
      date: "29 – 30 April, 2026 | 10:00 am to 6:30 pm",
      venue: "Halls 2, 3, 4 & 6, Bombay Exhibition Centre, Mumbai",
      image:
        "https://tse4.mm.bing.net/th/id/OIP.cXtBiEfvKFIzgu2Oeu-uhgAAAA?pid=Api&P=0&h=180",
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
        "https://sdmntprnorthcentralus.oaiusercontent.com/files/00000000-338c-622f-a7c0-810012e1b1e4/raw?se=2025-09-02T19%3A10%3A47Z&sp=r&sv=2024-08-04&sr=b&scid=161ce654-a36a-57f8-9201-1c09a3e18bfc&skoid=04233560-0ad7-493e-8bf0-1347c317d021&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skt=2025-09-02T07%3A35%3A07Z&ske=2025-09-03T07%3A35%3A07Z&sks=b&skv=2024-08-04&sig=T%2B2jzPcXr%2BTEZ2sbSnG55h3VV4D2KftOg3QnaEUb/9w%3D",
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
          src="/gourinexbanner.jpg"
          alt="News banner"
          className="absolute inset-0 mt-4 md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 z-10 max-w-4xl">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-3xl bg-white text-black p-4 sm:p-6 md:p-8 sm:text-4xl md:text-5xl primary-font uppercase lg:text-6xl font-bold tracking-tight rounded-md"
          >
            News And Events
          </motion.h2>
        </div>
      </section>

      <div className="max-w-[1600px] mx-auto">
        {/* Events Section */}
        <div className="px-4 sm:px-8 lg:px-20 mt-8 mb-20">
          <h2 className="text-center uppercase text-[22px] sm:text-[26px] lg:text-[32px] font-bold text-black mb-10">
            Events
          </h2>

          <div className="relative">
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
              className="flex overflow-x-auto w-full gap-6 px-2 scrollbar-hide [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory"
            >
              {events.map((event, index) => (
                <div
                  key={index}
                  className="flex-1 min-w-[85%] sm:min-w-[60%] lg:min-w-[45%] bg-[#F5F8F6] border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 shadow-md hover:shadow-xl transition-all duration-300 snap-start"
                >
                  <div className="w-full sm:w-[45%] lg:w-[40%] h-[200px] lg:h-[260px] rounded-xl overflow-hidden">
                    <img
                      src={event.image}
                      alt={event.title}
                      className="h-full text-black w-full object-cover"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-semibold text-black text-lg secondary-font lg:text-xl secondary-fontmb-2">
                      {event.title}
                    </h3>
                    <p className="text-sm secondary-font text-gray-600 mb-1">
                      {event.date}
                    </p>
                    <p className="text-sm secondary-font text-gray-600 mb-2">
                      {event.venue}
                    </p>
                    <p className="text-sm secondary-font text-gray-800 leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* News Section */}
        <div className="px-4 sm:px-8 lg:px-20 mb-20">
          <h2 className="text-center uppercase text-[22px] sm:text-[26px] lg:text-[32px] font-bold text-black mb-10">
            News
          </h2>

          {news.map((item, index) => (
            <div
              key={index}
              className="flex flex-col h-[35vh] lg:flex-row gap-8 mb-10 p-6 rounded-2xl border border-gray-200 bg-[#F5F8F6] shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="w-full lg:w-[45%] h-[250px] sm:h-[300px] lg:h-[350px] rounded-xl overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full text-black h-full object-cover"
                />
              </div>
              <div className="flex-1 flex flex-col justify-start">
                <h3 className="font-semibold text-lg secondary-font lg:text-xl secondary-fontmb-2 text-black">
                  {item.title}
                </h3>
                <p className="text-sm secondary-font text-gray-500 mb-4">
                  {item.date}
                </p>
                <p className="text-sm secondary-font overflow-scroll sm:text-base lg:text-lg secondary-font text-black leading-relaxed whitespace-pre-line">
                  {item.content}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
