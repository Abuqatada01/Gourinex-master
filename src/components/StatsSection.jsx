import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "./CountUp";

export default function StatsSection({ stats }) {
  return (
    <div className="text-black w-full lg:mx-[5rem] 2xl:mx-[6rem] mx-auto px-4 py-12">
      <h3 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-10 bg-gradient-to-r from-blue-600 via-teal-500 to-purple-600 bg-clip-text text-transparent">
        The Numbers Reflect Our Purpose
      </h3>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-8">
        {stats.map((stat, i) => (
          <StatCard key={i} stat={stat} index={i} />
        ))}
      </div>
    </div>
  );
}

function StatCard({ stat, index }) {
  const ref = useRef(null);
  // start anim when the card is visible
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="bg-white shadow-lg rounded-2xl p-6 flex flex-col items-center text-center hover:shadow-xl transition duration-300"
    >
      <h4 className="text-3xl lg:text-5xl primary-font uppercase font-bold mb-2 bg-gradient-to-r from-blue-600 via-teal-500 to-purple-600 bg-clip-text text-transparent">
        <CountUp end={stat.count} start={inView} duration={1500} />
      </h4>
      <p className="text-sm text-left md:text-base text-gray-700 leading-relaxed">
        {stat.content}
      </p>
    </motion.div>
  );
}
