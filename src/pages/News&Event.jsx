import React, { useEffect } from "react";
import { motion } from "framer-motion";
import { Calendar, MapPin } from "lucide-react";
import {
  fadeIn,
  staggerContainer,
  textVariant,
  zoomIn,
} from "../Reactbits/motion";

const events = [
  {
    title: "Innovation Expo 2025",
    date: "Sep 15, 2025",
    location: "Mumbai, India",
    desc: "Showcasing the latest in specialty chemicals and sustainable solutions.",
    image:
      "https://i.pinimg.com/736x/dc/cf/47/dccf47c2bf129ee8a1c01fa649ae931b.jpg",
  },
  {
    title: "Global Chemical Meet",
    date: "Oct 3, 2025",
    location: "Frankfurt, Germany",
    desc: "A collaborative event with top minds from the chemical industry.",
    image:
      "https://i.pinimg.com/736x/33/da/3e/33da3e3a67dc5bb9d48cf759bc393ab1.jpg",
  },
];

const news = [
  {
    title: "Gourinex Wins Sustainability Award",
    date: "Jul 20, 2025",
    location: "Tokyo, Japan",
    desc: `Recognized globally for our commitment to green chemistry innovation.Tempora dolores adipisci velit minus sit harum consequuntur corrupti consectetur deserunt distinctio laudantium quibusdam reiciendis eaque, placeat quis quas esse. Officia dolorem distinctio minima delectus tempora saepe veniam veritatis eaque!
    Non sapiente corporis ullam veritatis sit modi ex maiores repudiandae minima tempore consectetur tenetur accusamus commodi in fugiat, temporibus autem quae reprehenderit, saepe nisi quasi quis magnam impedit rem. Suscipit.
    Voluptatum exercitationem labore explicabo repellendus ea accusamus ipsa harum eos voluptate sed. Recusandae architecto, eveniet, voluptatem nesciunt, assumenda cum sequi nemo numquam sed quibusdam magnam tenetur aliquam est amet impedit?
    Ratione quisquam blanditiis placeat nihil sequi reprehenderit fugiat possimus rem rerum aut modi laborum perspiciatis quasi delectus sapiente neque illo nulla omnis, enim error quidem fuga incidunt est repudiandae. Facilis?
    Molestiae ipsam quibusdam, ducimus illo, veritatis ratione inventore est repellendus saepe maiores praesentium. Eligendi alias nihil quibusdam nulla quam obcaecati corrupti consequuntur dolorum asperiores. Possimus aliquam hic esse repellat nobis!
    Asperiores facere, ad veniam neque delectus ipsa accusamus ab vitae exercitationem? Nulla, labore! Repudiandae suscipit non nihil aspernatur! Eaque corrupti consectetur recusandae odit, sapiente vel laudantium praesentium consequatur porro obcaecati.
    Ipsa illo autem, voluptatum nulla magni aperiam nobis, consequatur temporibus inventore dignissimos commodi molestiae modi obcaecati placeat sint reiciendis amet minus ut cupiditate sit ex fuga atque culpa. Distinctio, vitae!
    Consectetur cum tenetur quo qui molestiae, assumenda ipsa harum itaque dolore suscipit perferendis quisquam officia minus facilis perspiciatis cumque voluptates maxime facere, fugiat iusto provident omnis! Nam debitis reiciendis repellendus?
    Praesentium id iure dolorem quam amet aliquid sint harum necessitatibus reprehenderit, quidem, alias voluptatem dignissimos itaque? Sapiente eos explicabo eveniet, corrupti eligendi ipsum consectetur quam provident et nostrum velit exercitationem.
    Ab, eaque quos et esse porro tenetur iusto nihil iure? Accusantium tenetur laboriosam quos esse illo, temporibus placeat, ullam illum nesciunt corrupti error itaque explicabo, cum quia in ut debitis.
    Cum laudantium doloribus aperiam quam vero. Doloremque magni, laborum ab tenetur maxime, dignissimos voluptate numquam eius consequuntur deserunt facilis adipisci repudiandae voluptas dolore. Ullam eius amet harum a. Placeat, iure!
    Accusantium corrupti, dignissimos itaque maiores fugit voluptate dolorum et tempore! Sapiente ratione at maxime doloribus ipsam, ipsum repudiandae beatae? Architecto vero dignissimos maiores beatae, praesentium repellendus dolorem id. Culpa, nostrum?
    Laudantium, fugiat unde atque praesentium nulla dicta totam ducimus sint quae nostrum rem fugit placeat repellendus aliquid, sapiente iure, corrupti dolorem. Sit ex voluptate quia accusamus animi est! Cum, aspernatur?
    Quo tempora illo modi aut aperiam nostrum officia in nam distinctio? Nihil mollitia ullam eaque consequatur sapiente maiores autem? Consequatur tempore illo iste similique saepe molestias minima perferendis. Facilis, consequatur?
    Maiores blanditiis ea voluptatibus autem quaerat nesciunt quidem odio tenetur eos pariatur, provident voluptatum consequuntur, labore saepe commodi culpa soluta atque dicta minima rerum dolor recusandae maxime quibusdam nulla. Animi.
    Ex facilis similique ducimus consequuntur dicta libero, alias accusantium quia laboriosam unde molestiae doloribus tempora provident illum dolores veniam, omnis nihil excepturi laudantium exercitationem eaque fuga quae voluptatum est? Similique.
    Harum hic fugit, nesciunt ad vel quas dolorem eum id beatae maiores odit earum nam similique officia ea, asperiores ut laborum inventore sed? Nihil aliquid voluptatibus adipisci, tempora ratione alias.
    Eos ea sequi possimus consequuntur a laborum, nulla accusantium commodi facilis, incidunt cumque, nobis corporis quibusdam. Ipsum aliquam explicabo sed non quibusdam ab aspernatur, atque, expedita iste suscipit hic ut?
    Vero nisi sed eveniet commodi quae doloremque iste? Esse aliquid numquam dolores delectus ipsa alias, rem illum, consectetur non magni eum ab cum suscipit, molestiae hic. Ad ullam nesciunt exercitationem.
    Facere dolorum nulla quo culpa quod consequuntur, eos consequatur inventore nihil exercitationem, repellendus harum earum? Est, culpa vitae quidem commodi ipsa impedit quisquam delectus consectetur, possimus, nulla eveniet doloribus vel.
    `,
    image:
      "https://i.pinimg.com/736x/ae/03/83/ae0383e3704a5f6dd0334fb42323b7ed.jpg",
  },
  {
    title: "New R&D Lab Inauguration",
    date: "Aug 12, 2025",
    location: "Bangalore, India",
    desc: `Cutting-edge facility aimed at enhancing product research.Praesentium id iure dolorem quam amet aliquid sint harum necessitatibus reprehenderit, quidem, alias voluptatem dignissimos itaque? Sapiente eos explicabo eveniet, corrupti eligendi ipsum consectetur quam provident et nostrum velit exercitationem.
    Ab, eaque quos et esse porro tenetur iusto nihil iure? Accusantium tenetur laboriosam quos esse illo, temporibus placeat, ullam illum nesciunt corrupti error itaque explicabo, cum quia in ut debitis.
    Cum laudantium doloribus aperiam quam vero. Doloremque magni, laborum ab tenetur maxime, dignissimos voluptate numquam eius consequuntur deserunt facilis adipisci repudiandae voluptas dolore. Ullam eius amet harum a. Placeat, iure!
    Accusantium corrupti, dignissimos itaque maiores fugit voluptate dolorum et tempore! Sapiente ratione at maxime doloribus ipsam, ipsum repudiandae beatae? Architecto vero dignissimos maiores beatae, praesentium repellendus dolorem id. Culpa, nostrum?
    Laudantium, fugiat unde atque praesentium nulla dicta totam ducimus sint quae nostrum rem fugit placeat repellendus aliquid, sapiente iure, corrupti dolorem. Sit ex voluptate quia accusamus animi est! Cum, aspernatur?
    Quo tempora illo modi aut aperiam nostrum officia in nam distinctio? Nihil mollitia ullam eaque consequatur sapiente maiores autem? Consequatur tempore illo iste similique saepe molestias minima perferendis. Facilis, consequatur?
    Maiores blanditiis ea voluptatibus autem quaerat nesciunt quidem odio tenetur eos pariatur, provident voluptatum consequuntur, labore saepe commodi culpa soluta atque dicta minima rerum dolor recusandae maxime quibusdam nulla. Animi.
    Ex facilis similique ducimus consequuntur dicta libero, alias accusantium quia laboriosam unde molestiae doloribus tempora provident illum dolores veniam, omnis nihil excepturi laudantium exercitationem eaque fuga quae voluptatum est? Similique.
    Harum hic fugit, nesciunt ad vel quas dolorem eum id beatae maiores odit earum nam similique officia ea, asperiores ut laborum inventore sed? Nihil aliquid voluptatibus adipisci, tempora ratione alias.
    Eos ea sequi possimus consequuntur a laborum, nulla accusantium commodi facilis, incidunt cumque, nobis corporis quibusdam. Ipsum aliquam explicabo sed non quibusdam ab aspernatur, atque, expedita iste suscipit hic ut?
    Vero nisi sed eveniet commodi quae doloremque iste? Esse aliquid numquam dolores delectus ipsa alias, rem illum, consectetur non magni eum ab cum suscipit, molestiae hic. Ad ullam nesciunt exercitationem.
    Facere dolorum nulla quo culpa quod consequuntur, eos consequatur inventore nihil exercitationem, repellendus harum earum? Est, culpa vitae quidem commodi ipsa impedit quisquam delectus consectetur, possimus, nulla eveniet doloribus vel.`,
    image:
      "https://i.pinimg.com/736x/2e/76/3a/2e763a2ff9f20c4aeafe71b4f8e9e966.jpg",
  },
];

const NewsEvents = () => {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  return (
    <motion.section
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      variants={staggerContainer(0.1, 0.2)}
      className="  mb-8 "
    >
      {/* Banner */}
      <div className="relative w-full  h-full sm:h-[400px] md:h-[500px]  overflow-hidden shadow-lg mb-12">
        <img
          src="/gourinexbanner.jpg"
          alt="About Gourinex"
          className="w-full h-[30rem] md:h-full lg:h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-center text-center px-6">
          <motion.h2
            variants={zoomIn(0.4, 0.8)}
            className="text-white text-3xl md:text-5xl font-bold mb-2"
          >
            Sustainabilty
          </motion.h2>
          {/* <motion.p
               variants={fadeIn("up", "spring", 0.5, 0.8)}
               className="text-gray-100 text-sm md:text-lg max-w-2xl"
             >
               Pioneering specialty chemical solutions that empower industries and
               protect our planet.
             </motion.p> */}
        </div>
      </div>

      {/* Events Section */}
      <motion.div
        variants={textVariant(0.2)}
        className="mb-24 flex-wrap flex p-8 lg:px-[5rem] xl:px-[7rem] "
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-600">
          Upcoming Events
        </h2>

        <div className="flex flex-wrap md:flex-nowrap lg:flex-nowrap  gap-20">
          {events.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeIn("up", "spring", index * 0.2, 0.8)}
              whileHover={{ scale: 1.02 }}
              className="flex flex-col lg:flex-row items-start gap-10 rounded-xl bg-white shadow-lg hover:shadow-2xl transition-all duration-500 p-6"
            >
              {/* For odd index: image first, then content */}
              {index % 2 === 1 ? (
                <>
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full  lg:w-1/2 h-auto object-cover rounded-xl"
                  />
                  <div className="lg:w-1/2 space-y-4">
                    <h3 className="text-lg lg:text-xl md:text-xl font-bold text-gray-800">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm md:text-md lg:text-md text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={16} /> {item.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={16} /> {item.location}
                      </span>
                    </div>
                    <p className="text-gray-600 text-md md:text-lg lg:text-lg ">
                      {item.desc}
                    </p>
                    <a
                      href="#"
                      className="text-green-600 font-medium hover:underline text-sm"
                    >
                      Learn More →
                    </a>
                  </div>
                </>
              ) : (
                // For even index: content first, then image
                <>
                  <div className="lg:w-1/2 space-y-4">
                    <h3 className="text-lg lg:text-xl md:text-xl font-bold text-gray-800">
                      {item.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <Calendar size={16} /> {item.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin size={16} /> {item.location}
                      </span>
                    </div>
                    <p className="text-gray-600">{item.desc}</p>
                    <a
                      href="#"
                      className="text-green-600 font-medium hover:underline text-sm"
                    >
                      Learn More →
                    </a>
                  </div>{" "}
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full lg:w-1/2 h-auto object-cover rounded-xl"
                  />
                </>
              )}
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* News Section */}
      <motion.div
        variants={textVariant(0.2)}
        className="p-8 lg:px-[5rem] xl:px-[7rem]"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-green-600 to-green-600">
          Latest News
        </h2>
        <div className="space-y-20">
          {news.map((item, index) => (
            <motion.div
              key={item.title}
              variants={fadeIn("up", "spring", index * 0.2, 0.8)}
              whileHover={{ scale: 1.02 }}
              className={`flex flex-col lg:flex-row ${
                index % 2 === 1 ? "lg:flex-row-reverse" : ""
              } items-start gap-10 rounded-xl  bg-white shadow-lg hover:shadow-2xl transition-all duration-500 p-6`}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full lg:w-1/2 h-80 object-cover rounded-xl"
              />
              <div className="lg:w-1/2 space-y-4 h-[40vh] overflow-scroll">
                <h3 className="text-2xl font-bold text-gray-800">
                  {item.title}
                </h3>
                <div className="flex flex-wrap gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={16} /> {item.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={16} /> {item.location}
                  </span>
                </div>
                <p className="text-gray-600 overflow-scroll">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </motion.section>
  );
};

export default NewsEvents;
