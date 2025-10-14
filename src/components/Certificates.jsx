<<<<<<< HEAD
import React, { useRef, useEffect, useState, useCallback } from "react";

const Certificates = () => {
  const certificates = [
    { src: "certificate1.png", alt: "Verified License" },
    { src: "certificate2.png", alt: "Quality Product" },
    { src: "certificate3.png", alt: "Halal Certified" },
    { src: "certificate4.png", alt: "Pro Clean Promise" },
    { src: "certificate5.png", alt: "ISO 45001:2018" },
    { src: "certificate6.png", alt: "ISO 14001:2015" },
    { src: "certificate7.png", alt: "ISO 9001:2015" },
  ];

  const outerRef = useRef(null); // visible viewport (not scrolled)
  const innerRef = useRef(null); // holds two copies
  const rafRef = useRef(null);
  const lastTsRef = useRef(0);
  const offsetRef = useRef(0); // current translateX offset
  const [isPaused, setIsPaused] = useState(false);
  const [contentWidth, setContentWidth] = useState(0);

  // px per second
  const SPEED = 60;

  // measure widths after mount & on resize
  useEffect(() => {
    const updateSizes = () => {
      const inner = innerRef.current;
      if (!inner) return;
      // inner contains two copies, so half is one copy width
      const total = inner.scrollWidth;
      setContentWidth(total / 2 || 0);
    };

    updateSizes();
    const ro = new ResizeObserver(updateSizes);
    if (innerRef.current) ro.observe(innerRef.current);
    window.addEventListener("resize", updateSizes);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateSizes);
    };
  }, []);

  const animate = useCallback(
    (ts) => {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = ts - lastTsRef.current;
      lastTsRef.current = ts;

      if (!isPaused && contentWidth > 0) {
        // increment offset (note: offsetRef holds positive value meaning moved right)
        offsetRef.current += (SPEED * dt) / 1000; // px

        // when offset >= half width (one copy), wrap back
        if (offsetRef.current >= contentWidth) {
          // keep it modulo contentWidth to avoid large numbers
          offsetRef.current = offsetRef.current - contentWidth;
        }

        // apply transform: negative because we want content move left
        const x = -offsetRef.current;
        if (innerRef.current) {
          innerRef.current.style.transform = `translateX(${x}px)`;
          // preserve transform GPU acceleration
          innerRef.current.style.willChange = "transform";
        }
      }

      rafRef.current = requestAnimationFrame(animate);
    },
    [isPaused, contentWidth]
  );

  useEffect(() => {
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [animate]);

  // Pause on hover/focus, but also prevent scale hover while auto-scrolling
  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;
    const onEnter = () => setIsPaused(true);
    const onLeave = () => setIsPaused(false);
    const onFocus = () => setIsPaused(true);
    const onBlur = () => setIsPaused(false);

    outer.addEventListener("mouseenter", onEnter);
    outer.addEventListener("mouseleave", onLeave);
    outer.addEventListener("focusin", onFocus);
    outer.addEventListener("focusout", onBlur);

    return () => {
      outer.removeEventListener("mouseenter", onEnter);
      outer.removeEventListener("mouseleave", onLeave);
      outer.removeEventListener("focusin", onFocus);
      outer.removeEventListener("focusout", onBlur);
    };
  }, []);

  // If user scrolls or interacts manually, keep animation smooth:
  // allow pointer drag on outerRef (no changes needed), the transform approach won't conflict.

  return (
    <section className="w-full py-10 bg-gradient-to-r from-[#1381c4] via-[#46c6f0] to-[#7dd3fc] flex items-center justify-center px-6">
      <div className="w-full max-w-[1550px] bg-white rounded-2xl shadow-xl flex flex-col items-center gap-10 px-6 lg:px-14 py-12">
        {/* Heading */}
        <h2 className="text-3xl lg:text-5xl primary-font uppercase font-bold text-center mb-3 bg-gradient-to-r from-[#108bd7] to-[#199b9d]  bg-clip-text text-transparent">
          Certificates
        </h2>

        {/* Outer viewport */}
        <div
          ref={outerRef}
          tabIndex={0}
          className="w-full overflow-hidden"
          aria-label="Certificates carousel"
        >
          {/* Inner: contains two copies of the items */}
          <div
            ref={innerRef}
            className={`flex items-center gap-10 select-none transition-transform duration-200`}
            style={{
              width: "max-content",
              // transform applied by animation
            }}
          >
            {/* first copy */}
            {certificates.map((cert, idx) => (
              <div
                key={`a-${idx}`}
                className={`flex flex-col items-center justify-center flex-shrink-0 rounded-xl p-2`}
                style={{ minWidth: 130 }}
              >
                <img
                  src={cert.src}
                  alt={cert.alt}
                  loading="lazy"
                  className="w-28 h-28 object-contain"
                />
                <p className="mt-3 text-sm secondary-font text-gray-800 font-semibold text-center whitespace-nowrap">
                  {cert.alt}
                </p>
              </div>
            ))}

            {/* second copy */}
            {certificates.map((cert, idx) => (
              <div
                key={`b-${idx}`}
                className={`flex flex-col items-center justify-center flex-shrink-0 rounded-xl p-2`}
                style={{ minWidth: 130 }}
                aria-hidden
              >
                <img
                  src={cert.src}
                  alt=""
                  loading="lazy"
                  className="w-28 h-28 object-contain"
                />
                <p className="mt-3 text-sm secondary-font text-gray-800 font-semibold text-center whitespace-nowrap">
                  {cert.alt}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* small CSS tweak: ensure no scrollbar visual, keep accessibility */}
      <style>{`
        /* hide webkit scrollbar but allow keyboard + touch interactions */
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
=======
import React from "react";

const Certificates = () => {
  const certificates = [
    "certificate1.png",
    "certificate2.png",
    "certificate3.png",
    "certificate4.png",
    "certificate5.png",
    "certificate2.png",
  ];

  // Duplicate list for seamless infinite scroll
  const logos = [...certificates, ...certificates];

  return (
    <section className="w-full lg:h- py-10 bg-[#1381c4] ">
      <h2 className="text-3xl white-text  mb-6 lg:mb-8 px-4 lg:px-[4rem] lg:text-5xl font-bold text-center">
        Certificates
      </h2>

      <div className="relative bg-[#1381c4] border border-[#fff8] h-[15rem] flex items-center overflow-hidden">
        <div className="scroll-track flex space-x-20">
          {logos.map((logo, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex items-center justify-center"
            >
              <img
                src={logo}
                alt={`certificate-${index}`}
                className="w-28 h-auto lg:w-[12rem] mr-8 lg:mr-[4rem] lg:h-[12rem] object-contain opacity-70 hover:opacity-100 transition"
              />
              <hr className="border border-[#fff8] h-[15rem] mx-4" />
            </div>
          ))}
        </div>
      </div>
>>>>>>> 3285f7f069571137757ef670408887e9c9f97583
    </section>
  );
};

export default Certificates;
