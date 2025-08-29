import { useState } from "react";
import { motion } from "framer-motion";
import { fadeIn, zoomIn } from "../Reactbits/motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Index() {
  const [shareVisible, setShareVisible] = useState(false);

  return (
    <div className="w-full min-h-screen bg-news-bg font-['Open_Sans']">
      {/* Wrapper */}

      {/* Hero Section */}
      <section className="relative h-[70vh] overflow-hidden">
        <img
          src="/gourinexbanner.jpg"
          alt="Sustainability banner"
          className="absolute inset-0 mt-4 md:mt-[5rem] w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="absolute bottom-4 left-4 md:bottom-8 md:left-8 z-10 max-w-4xl">
          <motion.h2
            variants={fadeIn("up", "tween", 0.1, 0.4)}
            initial="hidden"
            animate="show"
            className="text-3xl  bg-white text-black p-8 sm:text-4xl md:text-5xl uppercase lg:text-6xl font-bold mb-2 tracking-tight rounded-md"
          >
            News And Events
          </motion.h2>
        </div>
      </section>
      <div className="max-w-[1600px] mx-auto">
        {/* Events Section */}
        <div className="px-4 sm:px-8  lg:px-20 mb-20">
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
              className="absolute left-[-2.5rem] top-1/2 -translate-y-1/2 z-10 p-2 bg-[#199b9d] text-white rounded-full shadow-md hover:bg-white hover:text-[#199b9d] transition"
            >
              <ChevronLeft />
            </button>
            <button
              onClick={() =>
                document
                  .getElementById("events-scroll")
                  .scrollBy({ left: 320, behavior: "smooth" })
              }
              className="absolute right-[-2.5rem] top-1/2 -translate-y-1/2 z-10 p-2 bg-[#199b9d] text-white rounded-full shadow-md hover:bg-white hover:text-[#199b9d] transition"
            >
              <ChevronRight />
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
                      src="https://i.pinimg.com/1200x/b2/75/33/b27533b4177c41545dfb178aa16f2ff7.jpg"
                      alt="Event Image"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex-1">
                    <p className="text-base lg:text-xl text-black leading-relaxed">
                      Lorem Ipsum is simply dummy text of the printing and
                      typesetting industry. Lorem Ipsum has been the industry's
                      standard dummy text ever since the 1500s...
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

          {/* News Row 1 */}
          <div className="flex  flex-col lg:flex-row gap-10 mb-10 p-6 rounded-2xl border border-gray-200 bg-[#F5F8F6] shadow-md hover:shadow-xl transition-all duration-300">
            <div className="w-full lg:w-[45%] xl:w-[50%] h-[300px] sm:h-[400px] lg:h-[300px] xl:h-[350px] rounded-xl overflow-hidden">
              <img
                src="https://i.pinimg.com/736x/6f/7a/08/6f7a08d77aeabbbeb053882fabcea148.jpg"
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
                src="https://i.pinimg.com/1200x/6d/26/9f/6d269fa36808aad6e97a3cb18ec18020.jpg"
                alt="News Image"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
