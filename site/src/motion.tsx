import {useEffect, useRef, useState, type ReactNode} from 'react';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useInView<T extends Element>(threshold = 0.25) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced()) { setSeen(true); return; }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, {threshold});
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/** Fades and lifts its content in once, when it first scrolls into view. */
export function Reveal({children, className = '', delay = 0, id}: {children: ReactNode; className?: string; delay?: number; id?: string}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  return (
    <div ref={ref} id={id} className={`reveal ${seen ? 'is-in' : ''} ${className}`} style={{transitionDelay: `${delay}ms`}}>
      {children}
    </div>
  );
}
