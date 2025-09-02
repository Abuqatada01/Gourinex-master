import { motion } from "framer-motion";

const stats = [
  {
    value: "85%",
    desc: "of our product portfolio is designed to meet or exceed baseline sustainability benchmarks in their respective sectors — from textile auxiliaries to agrochemical surfactants.",
  },
  {
    value: "85%",
    desc: "of our key raw materials are sourced from audited suppliers with compliance to REACH, GOTS, and/or green chemistry frameworks — ensuring responsible upstream value chains.",
  },
  {
    value: "47%",
    desc: "of our formulations are developed with low-foam, low-VOC, and biodegradable ingredients, aligning with next-gen formulation standards for reduced environmental impact.",
  },
  {
    value: "25%",
    desc: "of our current workforce is under the age of 30 — fostering a young, driven, and sustainability-conscious talent pipeline.",
  },
  {
    value: "3",
    desc: "patent-pending formulations under development — focused on eco-friendly textile processing, low-carbon wetting agents, and agrochemical dispersants with better shelf stability.",
  },
  {
    value: "1",
    desc: "central commitment: To lead with purpose, beyond compliance — delivering cleaner chemistry, innovative solutions, and trusted partnerships across industries.",
  },
  {
    value: "100%",
    desc: "of our in-house R&D efforts are aligned with our mission to replace legacy chemistries with safer, more efficient alternatives across vital industrial sectors.",
  },
];

export default function PurposeNumbers() {
  return (
    <section className="bg-gray-100 text-gray-900 py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl lg:text-5xl primary-font font-bold text-center mb-6 text-[#1381c4] uppercase">
          The Numbers Reflect Our Purpose
        </h2>
        <p className="text-center text-gray-700 max-w-3xl mx-auto mb-12">
          At Gourinex, we believe that data reflects direction. Here’s a glimpse
          into where we stand — and where we’re headed:
        </p>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stats.map((item, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.03 }}
              className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition-all duration-300 flex flex-col"
            >
              <div className="text-4xl font-bold text-[#1381c4] mb-3">
                {item.value}
              </div>
              <p className="text-gray-700 leading-relaxed text-sm secondary-font">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* <div className="text-center mt-10">
          <button className="text-[#1381c4] font-semibold underline hover:text-blue-700 transition">
            Read More &gt;
          </button>
        </div> */}
      </div>
    </section>
  );
}
