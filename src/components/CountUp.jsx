import { useEffect, useRef, useState } from "react";

const formatWithCommas = (n) => Math.round(n).toLocaleString();
const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

export default function CountUp({ end, duration = 1500, start = false }) {
  const [display, setDisplay] = useState("0");
  const rafRef = useRef(null);

  const endStr = String(end).trim();
  const numeric = parseFloat(endStr.replace(/[^\d.]/g, "")) || 0;
  const suffixMatch = endStr.match(/[^\d.,\s]+$/);
  const suffix = suffixMatch ? suffixMatch[0] : "";

  useEffect(() => {
    if (!start) return;

    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / duration);
      const eased = easeOutCubic(t);
      const current = numeric * eased;

      setDisplay(`${formatWithCommas(current)}${suffix}`);
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        setDisplay(`${formatWithCommas(numeric)}${suffix}`);
      }
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => rafRef.current && cancelAnimationFrame(rafRef.current);
  }, [start, duration, numeric, suffix]);

  return <>{display}</>;
}
