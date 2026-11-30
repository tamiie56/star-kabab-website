import { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '../lib/motion.js';

export default function CountUp({ to, decimals = 0, from = 0 }) {
  const ref = useRef(null);
  const [value, setValue] = useState(() => (reducedMotion() ? to : from));

  useEffect(() => {
    if (reducedMotion() || !('IntersectionObserver' in window)) {
      setValue(to);
      return undefined;
    }
    let frame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min((now - start) / 1600, 1);
        setValue(from + (to - from) * (1 - (1 - t) ** 3));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [to, from]);

  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}
