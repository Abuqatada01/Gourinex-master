import React from "react";
import { Clock } from "lucide-react";

const ComingSoon = () => {
  return (
    <section className="flex items-center justify-center min-h-screen bg-gradient-to-br from-[#108bd7] to-[#199b9d] text-white px-6">
      <div className="text-center space-y-6">
        {/* Icon */}
        <div className="flex items-center justify-center">
          <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center shadow-lg">
            <Clock className="w-10 h-10 text-white" />
          </div>
        </div>

        {/* Heading */}
        <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-wide">
          Coming Soon
        </h1>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-white/80 max-w-lg mx-auto">
          We are working hard to bring you something amazing. Stay tuned for
          updates!
        </p>

        {/* Email Signup (optional)
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-4 py-2 rounded-xl w-72 text-black focus:outline-none"
          />
          <button className="px-6 py-2 rounded-xl bg-white text-[#108bd7] font-semibold hover:bg-gray-100 transition">
            Notify Me
          </button>
        </div> */}
      </div>
    </section>
  );
};

export default ComingSoon;
