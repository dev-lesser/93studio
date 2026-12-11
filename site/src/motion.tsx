import {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';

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

/** A big number that counts from one value to another when it appears, and again on hover, focus or tap. */
export function CountNumber({from, to, decimals = 0, prefix = '', duration = 1400, label, hint}: {
  from: number; to: number; decimals?: number; prefix?: string; duration?: number; label: string; hint: string;
}) {
  const [ref, seen] = useInView<HTMLButtonElement>(0.5);
  const [value, setValue] = useState(from);
  const raf = useRef(0);

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current);
    if (reduced()) { setValue(to); return; }
    const t0 = performance.now();
    const tick = (now: number) => {
      const p = Math.min((now - t0) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 4);
      setValue(from + (to - from) * eased);
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    setValue(from);
    raf.current = requestAnimationFrame(tick);
  }, [from, to, duration]);

  useEffect(() => { if (seen) run(); return () => cancelAnimationFrame(raf.current); }, [seen, run]);

  return (
    <button ref={ref} type="button" className="numeral-btn" onMouseEnter={run} onClick={run} aria-label={`${label}. ${hint}`} title="Replay">
      <span className="numeral" aria-hidden="true" style={{fontSize: 'clamp(56px, 9vw, 88px)'}}>
        {prefix}{value.toFixed(decimals)}
      </span>
    </button>
  );
}
