import { useEffect, useRef, useState } from "react";

const useInViewOnce = (options = { threshold: 0.25 }) => {
  const ref = useRef(null);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    if (!ref.current || hasEntered) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setHasEntered(true);
        observer.disconnect();
      }
    }, options);

    observer.observe(ref.current);
    return () => observer.disconnect();
  }, [hasEntered, options]);

  return { ref, hasEntered };
};

export default useInViewOnce;
