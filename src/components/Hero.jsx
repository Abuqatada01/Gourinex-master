import { motion } from "framer-motion";

const fadeInUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { delay, duration: 0.8, ease: "easeOut" },
  },
});

const Hero = () => {
  return (
    <section className="w-full font-[Montserrat] bg-white">
      {/* HERO SECTION */}
      <div className="flex flex-col lg:flex-row items-stretch min-h-[70vh] md:min-h-[80vh] lg:min-h-[90vh]">
        {/* Left: Video or Image */}
        <div className="w-full lg:w-1/2 h-[300px] sm:h-[400px] lg:h-auto">
          <iframe
            src="https://player.cloudinary.com/embed/?cloud_name=dg2kkpito&public_id=videoplayback_3_fh0mws&profile=cld-default&autoplay=true&muted=true&controls=false&loop=true"
            className="w-full h-full object-cover"
            allow="autoplay "
            allowFullScreen
            title="Watch Product Video"
          ></iframe>
        </div>

        {/* Right: Text */}
        <div className="w-full lg:w-1/2 flex flex-col justify-center items-start px-6 sm:px-10 lg:px-16 py-10 lg:py-0 bg-white">
          <div className="w-full max-w-lg ml-auto">
            <div className="border-t-2 border-black w-fit pr-4 ml-auto">
              <h2 className="text-sm text-black font-semibold tracking-wider mt-2 text-right">
                NEXT-GEN PURITY
              </h2>
            </div>
            <p className="mt-4 text-right text-base md:text-lg lg:text-xl font-medium text-gray-800">
              Empowering industries with specialty chemicals <br />
              built on purity and performance.
            </p>
          </div>
        </div>
      </div>

      {/* ABOUT US SECTION */}
      <div className="px-4 sm:px-6 md:px-10 lg:px-16 xl:px-24 max-w-7xl mx-auto py-16">
        <motion.h2
          className="text-center text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-12"
          {...fadeInUp(0.1)}
        >
          About Us
        </motion.h2>

        <div className="space-y-8 md:space-y-10 max-w-4xl mx-auto text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed text-justify">
          <motion.p {...fadeInUp(0.2)}>
<<<<<<< HEAD
            Trusted by Industry Leaders Across 10+ Sectors, Gourinex Industries
            Pvt Ltd is a fast-growing Indian manufacturer of high-performance
            specialty chemicals, serving both global and domestic markets. Our
            diverse portfolio supports industries including textile processing,
            agrochemicals, detergents, industrial cleaning, and coatings.
=======
            Trusted by Industry Leaders Across 10+ Sectors, Sameer Agency
            Industries Pvt Ltd is a fast-growing Indian manufacturer of
            high-performance specialty chemicals, serving both global and
            domestic markets. Our diverse portfolio supports industries
            including textile processing, agrochemicals, detergents, industrial
            cleaning, and coatings.
>>>>>>> 7f032407c13d22437db37939fba16a29ecadaff6
          </motion.p>
          <motion.p {...fadeInUp(0.3)}>
            Our commitment to innovation drives us to deliver cutting-edge
            products and customized solutions tailored to the unique needs of
            our clients. Backed by deep application expertise and a focus on
            next-gen purity, we enable industries to achieve measurable
            improvements in performance, quality, and scalability.
          </motion.p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
