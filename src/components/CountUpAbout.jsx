import React, { useEffect, useRef, useState } from "react";
import { motion, animate, useInView } from "framer-motion";
import { Package, Globe2, Users } from "lucide-react";

// Usage: keep your existing `fadeInUp` helper and Tailwind styles
// This component requires only `framer-motion` and `lucide-react` (or swap icons)

export default function StatsWithCountUp({ className = "mt-10" }) {
  const stats = [
    { icon: Package, value: "50+", label: "Products" },
    { icon: Globe2, value: "2+", label: "Locations" },
    { icon: Users, value: "10+", label: "Customers" },
  ];

  // state holds current animated numbers for each stat
  const [counts, setCounts] = useState(() => stats.map(() => 0));

  // refs for each stat card so we can detect when it scrolls into view
  const refs = useRef(stats.map(() => React.createRef()));

  useEffect(() => {
    // for each stat, setup an effect that will animate when it enters view
    const controllers = [];

    stats.forEach((stat, i) => {
      const ref = refs.current[i];
      if (!ref || !ref.current) return;

      // detect in-view using framer-motion's useInView (needs a hook tied to a ref)
      // But useInView is a hook that can't be used inside forEach — instead we use a small inner helper below
    });

    // We'll attach an IntersectionObserver manually so we don't need extra hooks per item
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const idx = Number(entry.target.getAttribute("data-idx"));
          const stat = stats[idx];
          const target = parseInt((stat.value || "").replace(/\D/g, "")) || 0;

          // don't animate if already reached target
          if (counts[idx] >= target) return;

          // animate from current value (could be 0) up to target
          const ctrl = animate(counts[idx], target, {
            duration: 1.4,
            onUpdate: (v) => {
              setCounts((prev) => {
                const copy = [...prev];
                copy[idx] = Math.floor(v);
                return copy;
              });
            },
            // simple easing provided by framer-motion by default
          });

          controllers.push(ctrl);

          // if you want the animation only once, unobserve after starting
          observer.unobserve(entry.target);
        });
      },
      {
        root: null,
        rootMargin: "-10%",
        threshold: 0.5,
      }
    );

    // observe all stat nodes
    refs.current.forEach((r, i) => {
      const node = r && r.current;
      if (node) {
        node.setAttribute("data-idx", String(i));
        observer.observe(node);
      }
    });

    return () => {
      observer.disconnect();
      controllers.forEach((c) => c.stop && c.stop());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // run once on mount

  return (
    <>
      {stats.map((stat, index) => (
        <motion.div
          key={index}
          ref={refs.current[index]}
          // keep your fadeInUp spread if you have it available in scope
          // e.g. {...fadeInUp(0.2 + index * 0.2)}
          className="flex flex-col border-2 border-[#199b9d] items-center justify-center bg-white p-6 rounded-2xl shadow-lg hover:shadow-xl transition group relative overflow-hidden"
        >
          {/* geometric accent behind icon */}
          <div className="absolute inset-0 opacity-10">
            <svg xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
              <polygon
                points="0,100 100,0 200,100"
                fill="none"
                stroke="url(#gradStroke)"
                strokeWidth="1"
              />
              <defs>
                <linearGradient
                  id="gradStroke"
                  x1="0%"
                  y1="0%"
                  x2="100%"
                  y2="100%"
                >
                  <stop offset="0%" stopColor="#199b9d" />
                  <stop offset="100%" stopColor="#1381c4" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* icon with gradient background */}
          <div className="w-14 h-14 flex items-center justify-center rounded-full icon-gradient mb-3 group-hover:scale-110 transition-transform relative z-10">
            <stat.icon className="w-7 h-7 text-[#199b9d]" />
          </div>

          {/* value + label */}
          <h3 className="text-2xl secondary-font font-bold text-gray-900 relative z-10">
            {/* if original value had a plus sign, append + to animated number */}
            {String(stat.value).includes("+")
              ? `${counts[index]}+`
              : counts[index]}
          </h3>
          <p className="text-sm secondary-font text-gray-600 relative z-10">
            {stat.label}
          </p>
        </motion.div>
      ))}
    </>
  );
}
