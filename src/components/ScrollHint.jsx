import { useEffect, useRef } from 'react';

// Browser er scrollbar lukano thake. Scroll korle ei patla bar kichukkhon dekha jay.
export default function ScrollHint() {
  const bar = useRef(null);
  const thumb = useRef(null);

  useEffect(() => {
    let hide = 0;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const root = document.documentElement;
      const room = root.scrollHeight - root.clientHeight;
      if (room <= 1 || !bar.current) return;
      const size = Math.max(40, (root.clientHeight / root.scrollHeight) * root.clientHeight);
      const top = (window.scrollY / room) * (root.clientHeight - size);
      thumb.current.style.height = `${size}px`;
      thumb.current.style.transform = `translateY(${top}px)`;
      bar.current.dataset.show = '';
      clearTimeout(hide);
      hide = setTimeout(() => delete bar.current?.dataset.show, 900);
    };
    const onScroll = () => { frame ||= requestAnimationFrame(draw); };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
      clearTimeout(hide);
    };
  }, []);

  return <div ref={bar} className="scroll-hint" aria-hidden="true"><i ref={thumb} /></div>;
}
