import { useState } from "react";
import { motion } from "framer-motion";
<<<<<<< HEAD
import { fadeIn } from "../Reactbits/motion";
=======
import { zoomIn } from "../Reactbits/motion";
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Index() {
  const [shareVisible, setShareVisible] = useState(false);

<<<<<<< HEAD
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

  // helper for scrolling events container
  const scrollEvents = (direction = "left") => {
    const el = document.getElementById("events-scroll");
    if (!el) return;
    const amount = Math.max(el.clientWidth * 0.6, 320);
    el.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full bg-white min-h-screen bg-news-bg font-['Open_Sans']">
      {/* Hero Section */}
      <section className="relative h-[40vh] sm:h-[50vh] lg:h-[65vh] overflow-hidden">
        <img
          src="https://i.pinimg.com/1200x/2d/35/f2/2d35f20051925e4fbd4f47aea1bee900.jpg"
          alt="News banner"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute bottom-6 xl:left-10 2xl:left-[10rem] left-6 z-10 max-w-4xl">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-2xl sm:text-4xl lg:text-5xl font-bold bg-[#1381c4] px-4 py-3 relative text-center text-white uppercase rounded-md"
          >
            News And Events
          </motion.h2>
        </div>
      </section>

      <div className="max-w-[1400px] mx-auto px-4 py-12">
        {/* Events Section */}
        <div className="">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
            Events
          </h2>

          <div className="relative px-2 lg:px-6">
            {/* Scroll Buttons */}
            <button
              onClick={() => scrollEvents("left")}
              aria-label="Scroll left"
              className="absolute left-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-[#199b9d] text-black rounded-full shadow-md hover:bg-white hover:text-[#199b9d] transition hidden md:flex"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() => scrollEvents("right")}
              aria-label="Scroll right"
              className="absolute right-0 top-1/2 -translate-y-1/2 z-10 p-2 bg-[#199b9d] text-black rounded-full shadow-md hover:bg-white hover:text-[#199b9d] transition hidden md:flex"
            >
              <ChevronRight />
            </button>

            {/* Event Cards Container */}
            <div
              id="events-scroll"
              className="flex overflow-x-auto gap-6 px-2 py-4 snap-x snap-mandatory scroll-smooth [&::-webkit-scrollbar]:hidden scrollbar-hide"
            >
              {events.map((event, index) => (
                <article
                  key={index}
                  className="min-w-[90%] sm:min-w-[60%] md:min-w-[45%] lg:min-w-[32%] bg-[#F5F8F6] border border-gray-200 rounded-2xl p-4 flex flex-col justify-center items-center sm:flex-row gap-4 shadow-md hover:shadow-xl transition-all duration-300 snap-start"
                >
                  <div className="w-full sm:w-[40%] lg:w-[38%] h-[160px] sm:h-[180px] md:h-[200px] lg:h-[220px] rounded-xl overflow-hidden flex items-center justify-center bg-white">
                    <img
                      src={event.icon}
                      alt={event.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="flex-1 flex flex-col justify-center">
                    <h3 className="font-semibold text-black text-base md:text-lg lg:text-xl mb-2">
                      {event.title}
                    </h3>
                    <p className="text-xs md:text-sm text-gray-600 mb-1">
                      {event.date}
                    </p>
                    <p className="text-xs md:text-sm text-gray-600 mb-3">
                      {event.venue}
                    </p>
                    <p className="text-xs md:text-sm bg-[#199b9d] text-white p-2 rounded leading-relaxed">
                      {event.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* News Section */}
        <div className="mt-12">
          <h2 className="text-2xl sm:text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-[#108bd7] to-[#199b9d] bg-clip-text text-transparent">
            News
          </h2>

          <div className="flex flex-col gap-8">
            {news.map((item, index) => (
              <article
                key={index}
                className="flex flex-col lg:flex-row gap-6 p-4 rounded-2xl border border-gray-200 bg-[#F5F8F6] shadow-md hover:shadow-xl transition-all duration-300"
              >
                <div className="w-full lg:w-[45%] h-[220px] sm:h-[260px] lg:h-auto rounded-xl overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="flex-1 flex flex-col">
                  <h3 className="font-semibold text-base md:text-lg lg:text-xl text-black mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs md:text-sm text-gray-500 mb-4">
                    {item.date}
                  </p>
                  <div className="text-sm md:text-base lg:text-lg text-black leading-relaxed overflow-y-auto max-h-[260px] lg:max-h-[360px] whitespace-pre-line custom-scrollbar">
                    {item.content}
                  </div>
                </div>
              </article>
            ))}
=======
  return (
    <div className="w-full min-h-screen bg-news-bg font-['Open_Sans']">
      {/* Wrapper */}
      <div className="max-w-[1600px] mx-auto">
        {/* Hero Section */}
        <div className="relative w-full h-[250px] sm:h-[400px] lg:h-[550px] overflow-hidden shadow-lg mb-16">
          <img
            src="/gourinexbanner.jpg"
            alt="About Gourinex"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-6">
            <motion.h2
              variants={zoomIn(0.4, 0.8)}
              className="text-white text-3xl sm:text-5xl lg:text-6xl font-bold mb-2 drop-shadow-lg"
            >
              About Gourinex
            </motion.h2>
          </div>
        </div>

        {/* Events Section */}
       <div className="px-4 sm:px-8  lg:px-20 mb-20">
  <h2 className="text-center text-[22px] sm:text-[26px] lg:text-[32px] font-bold text-black mb-10">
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
      className="absolute left-[-2.5rem] top-1/2 -translate-y-1/2 z-10 p-2 bg-[#199b9d] text-white rounded-full shadow-md hover:bg-white hover:text-[#199b9d] transition"
    >
      <ChevronLeft/>
    </button>
    <button
      onClick={() =>
        document
          .getElementById("events-scroll")
          .scrollBy({ left: 320, behavior: "smooth" })
      }
      className="absolute right-[-2.5rem] top-1/2 -translate-y-1/2 z-10 p-2 bg-[#199b9d] text-white rounded-full shadow-md hover:bg-white hover:text-[#199b9d] transition"
    >
      <ChevronRight/>
    </button>

    {/* Scrollable Event Cards */}
    <div
      id="events-scroll"
      className="flex justify-center ite overflow-x-auto w-[100%] gap-6 px-2 scrollbar-hide [&::-webkit-scrollbar]:hidden scroll-smooth snap-x snap-mandatory"
    >
      {[1, 2, 3, 4].map((_, index) => (
        <div
          key={index}
          className="flex-1 min-w-[50%] sm:min-w-[45%] lg:min-w-[49%] bg-[#F5F8F6] border border-gray-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 shadow-md hover:shadow-xl transition-all duration-300 snap-start"
        >
          <div className="w-full sm:w-[45%] lg:w-[40%] h-[200px] lg:h-[260px] rounded-xl overflow-hidden">
            <img
              src="/green_power.jpg"
              alt="Event Image"
              className="h-full w-full object-cover"
            />
          </div>
          <div className="flex-1">
            <p className="text-base lg:text-xl text-black leading-relaxed">
              Lorem Ipsum is simply dummy text of the printing and typesetting
              industry. Lorem Ipsum has been the industry's standard dummy
              text ever since the 1500s...
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
</div>



        {/* News Section */}
        <div className="px-4 sm:px-8 lg:px-20 mb-20">
          <h2 className="text-center text-[22px] sm:text-[26px] lg:text-[32px] font-bold text-black mb-10">
            News
          </h2>

          {/* News Row 1 */}
          <div className="flex  flex-col lg:flex-row gap-10 mb-10 p-6 rounded-2xl border border-gray-200 bg-[#F5F8F6] shadow-md hover:shadow-xl transition-all duration-300">
            <div className="w-full lg:w-[45%] xl:w-[50%] h-[300px] sm:h-[400px] lg:h-[300px] xl:h-[350px] rounded-xl overflow-hidden">
              <img
                src="/green_power.jpg"
                alt="News Image"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 flex items-start">
              <div className="w-full ">
                <h3 className="font-semibold text-lg">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Cumque, nesciunt dolore, vitae ab, accusamus non debitis
                  dolorum ut eligendi ex rem! Perspiciatis soluta nihil ex
                  consequuntur corrupti ab neque quam.
                </h3>
                <p className="text-base lg:text-lg h-[15rem] overflow-scroll text-black leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Adipisci earum illo atque autem non saepe tempora! Laborum
                  quis, odit illum tenetur dicta perferendis, a eaque voluptas
                  iusto numquam, enim rem? Possimus odit illo aspernatur commodi
                  voluptates rem consequatur iure cumque non illum praesentium
                  accusamus ipsum quia, explicabo cupiditate ab? Autem illum
                  pariatur dolorem quod, quo necessitatibus quae suscipit
                  laboriosam quibusdam? Vero assumenda quisquam pariatur,
                  provident libero voluptas architecto possimus enim ad magni
                  fuga voluptates accusantium voluptatum fugiat blanditiis
                  ducimus labore sed consequuntur necessitatibus praesentium,
                  iusto omnis quae? Vitae, similique deserunt? Minus non
                  praesentium nesciunt sunt quis enim tempore nihil ipsum, natus
                  soluta tempora deserunt impedit ut corporis repudiandae autem?
                  Laboriosam, quos animi? Nostrum ad, ea maiores delectus
                  repudiandae labore ducimus. Error pariatur dolore qui ad nisi.
                  Beatae aliquam vero dolor recusandae obcaecati pariatur sequi
                  nostrum dolorem possimus, at nesciunt sit eius! Hic sit dicta
                  soluta voluptatum eum quaerat vitae sunt? Inventore, minima?
                  Nulla, vel enim quis quos commodi unde! Aliquam vero debitis
                  odio fugiat quisquam adipisci neque iusto! Mollitia error
                  earum sunt velit id ipsum deleniti doloremque impedit! Error,
                  minima. Ducimus facilis blanditiis fuga facere iure quaerat
                  distinctio ullam veritatis deleniti ratione, a assumenda nobis
                  voluptatum in nesciunt explicabo. Nam ut labore laborum saepe,
                  aliquam culpa! Magnam voluptatem dignissimos necessitatibus?
                  Dolorem, deserunt. Alias obcaecati labore veritatis adipisci,
                  optio animi ratione sint laborum praesentium at aliquid iure
                  amet dicta architecto facilis aliquam ullam voluptate maxime
                  nobis! Veniam veritatis totam voluptas! Dicta. Ea provident
                  obcaecati at numquam amet deserunt officiis expedita quis
                  veniam cumque, eveniet non animi dignissimos, modi accusamus
                  labore unde a aperiam minus itaque laudantium nisi hic.
                  Facere, commodi velit. Quos minima reiciendis officia
                  voluptates amet harum recusandae quae? Sequi ullam nostrum
                  excepturi tempora, at, facilis aspernatur sint, cumque soluta
                  praesentium atque! Ex odit deleniti iure blanditiis
                  voluptatibus vitae laudantium!
                </p>
              </div>
            </div>
          </div>

          {/* News Row 2 */}
          <div className="flex flex-col lg:flex-row gap-10 p-6 rounded-2xl border border-gray-200 bg-[#F5F8F6] shadow-md hover:shadow-xl transition-all duration-300">
            <div className="flex-1 flex items-center order-2 lg:order-1">
              <div className="w-full ">
                <h3 className="font-semibold text-lg">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit.
                  Cumque, nesciunt dolore, vitae ab, accusamus non debitis
                  dolorum ut eligendi ex rem! Perspiciatis soluta nihil ex
                  consequuntur corrupti ab neque quam.
                </h3>
                <p className="text-base lg:text-lg h-[15rem] overflow-scroll text-black leading-relaxed">
                  Lorem ipsum dolor sit amet consectetur, adipisicing elit.
                  Adipisci earum illo atque autem non saepe tempora! Laborum
                  quis, odit illum tenetur dicta perferendis, a eaque voluptas
                  iusto numquam, enim rem? Possimus odit illo aspernatur commodi
                  voluptates rem consequatur iure cumque non illum praesentium
                  accusamus ipsum quia, explicabo cupiditate ab? Autem illum
                  pariatur dolorem quod, quo necessitatibus quae suscipit
                  laboriosam quibusdam? Vero assumenda quisquam pariatur,
                  provident libero voluptas architecto possimus enim ad magni
                  fuga voluptates accusantium voluptatum fugiat blanditiis
                  ducimus labore sed consequuntur necessitatibus praesentium,
                  iusto omnis quae? Vitae, similique deserunt? Minus non
                  praesentium nesciunt sunt quis enim tempore nihil ipsum, natus
                  soluta tempora deserunt impedit ut corporis repudiandae autem?
                  Laboriosam, quos animi? Nostrum ad, ea maiores delectus
                  repudiandae labore ducimus. Error pariatur dolore qui ad nisi.
                  Beatae aliquam vero dolor recusandae obcaecati pariatur sequi
                  nostrum dolorem possimus, at nesciunt sit eius! Hic sit dicta
                  soluta voluptatum eum quaerat vitae sunt? Inventore, minima?
                  Nulla, vel enim quis quos commodi unde! Aliquam vero debitis
                  odio fugiat quisquam adipisci neque iusto! Mollitia error
                  earum sunt velit id ipsum deleniti doloremque impedit! Error,
                  minima. Ducimus facilis blanditiis fuga facere iure quaerat
                  distinctio ullam veritatis deleniti ratione, a assumenda nobis
                  voluptatum in nesciunt explicabo. Nam ut labore laborum saepe,
                  aliquam culpa! Magnam voluptatem dignissimos necessitatibus?
                  Dolorem, deserunt. Alias obcaecati labore veritatis adipisci,
                  optio animi ratione sint laborum praesentium at aliquid iure
                  amet dicta architecto facilis aliquam ullam voluptate maxime
                  nobis! Veniam veritatis totam voluptas! Dicta. Ea provident
                  obcaecati at numquam amet deserunt officiis expedita quis
                  veniam cumque, eveniet non animi dignissimos, modi accusamus
                  labore unde a aperiam minus itaque laudantium nisi hic.
                  Facere, commodi velit. Quos minima reiciendis officia
                  voluptates amet harum recusandae quae? Sequi ullam nostrum
                  excepturi tempora, at, facilis aspernatur sint, cumque soluta
                  praesentium atque! Ex odit deleniti iure blanditiis
                  voluptatibus vitae laudantium!
                </p>
              </div>
            </div>
            <div className="w-full lg:w-[45%] xl:w-[50%] h-[300px] sm:h-[400px] lg:h-[300px] xl:h-[350px] rounded-xl overflow-hidden order-1 lg:order-2">
              <img
                src="/green_power.jpg"
                alt="News Image"
                className="w-full h-full object-cover"
              />
            </div>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
          </div>
        </div>
      </div>
    </div>
  );
}
