import { useState } from "react";
import { motion } from "framer-motion";
import { zoomIn } from "../Reactbits/motion";

export default function Index() {
  const [shareVisible, setShareVisible] = useState(false);

  return (
    <div className="w-full min-h-screen bg-news-bg font-['Open_Sans']">
      {/* Wrapper */}
      <div className="max-w-[1600px] mx-auto">
        {/* Hero Section */}
        <div className="relative w-full h-[250px] sm:h-[400px] lg:h-[550px] overflow-hidden shadow-lg mb-16">
          <img
            src="/Sameer Agencybanner.jpg"
            alt="About Sameer Agency"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-6">
            <motion.h2
              variants={zoomIn(0.4, 0.8)}
              className="text-white text-3xl sm:text-5xl lg:text-6xl font-bold mb-2 drop-shadow-lg"
            >
              About Sameer Agency
            </motion.h2>
          </div>
        </div>

        {/* Events Section */}
        <div className="px-4 sm:px-8 lg:px-20 mb-20">
          <h2 className="text-center text-[22px] sm:text-[26px] lg:text-[32px] font-bold text-black mb-10">
            Events
          </h2>

          <div className="flex flex-col lg:flex-row gap-10">
            {/* Event Card 1 */}
            <div className="flex-1 bg-white border border-gray-200 rounded-[12px] p-6 flex flex-col sm:flex-row gap-6 shadow-md hover:shadow-lg transition-all">
              <div className="flex-1">
                <p className="text-base lg:text-lg text-black leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s... Lorem Ipsum is
                  simply dummy text of the printing and typesetting industry.
                  Lorem Ipsum has been the industry's standard dummy text ever
                  since the 1500s...
                </p>
              </div>
              <div className="w-full sm:w-[45%] lg:w-[40%] h-[200px] lg:h-[260px] rounded-[12px] overflow-hidden">
                <img
                  src="/green_power.jpg"
                  alt="Event Image"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            {/* Event Card 2 */}
            <div className="flex-1 bg-event-green border border-gray-200 rounded-[12px] p-6 flex flex-col sm:flex-row gap-6 shadow-md hover:shadow-lg transition-all">
              <div className="w-full sm:w-[45%] lg:w-[40%] h-[200px] lg:h-[260px] rounded-[12px] overflow-hidden">
                <img
                  src="/green_power.jpg"
                  alt="Event Image"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="text-base lg:text-lg text-black leading-relaxed">
                  Lorem Ipsum is simply dummy text of the printing and
                  typesetting industry. Lorem Ipsum has been the industry's
                  standard dummy text ever since the 1500s... Lorem Ipsum is
                  simply dummy text of the printing and typesetting industry.
                  Lorem Ipsum has been the industry's standard dummy text ever
                  since the 1500s...
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* News Section */}
        <div className="px-4 sm:px-8 lg:px-20 mb-20">
          <h2 className="text-center text-[22px] sm:text-[26px] lg:text-[32px] font-bold text-black mb-10">
            News
          </h2>

          {/* News Row 1 */}
          <div className="flex flex-col lg:flex-row gap-10 mb-10">
            <div className="w-full lg:w-[350px] xl:w-[400px] h-[220px] lg:h-[280px] rounded-[12px] overflow-hidden shadow-md">
              <img
                src="/green_power.jpg"
                alt="News Image"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 bg-white border border-gray-200 rounded-[12px] p-6 min-h-[200px] lg:min-h-[280px] flex items-center shadow-md hover:shadow-lg transition-all">
              <div className="w-full max-h-[13rem] lg:max-h-[14rem] overflow-y-auto pr-2">
                <p className="text-base lg:text-lg text-black leading-relaxed">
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
          <div className="flex flex-col lg:flex-row gap-10">
            <div className="flex-1 bg-white border border-gray-200 rounded-[12px] p-6 min-h-[200px] lg:min-h-[280px] flex items-center shadow-md hover:shadow-lg transition-all order-2 lg:order-1">
              <div className="w-full max-h-[13rem] lg:max-h-[14rem] overflow-y-auto pr-2">
                <p className="text-base lg:text-lg text-black leading-relaxed">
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
            <div className="w-full lg:w-[350px] xl:w-[400px] h-[220px] lg:h-[280px] rounded-[12px] overflow-hidden shadow-md order-1 lg:order-2">
              <img
                src="/green_power.jpg"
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
