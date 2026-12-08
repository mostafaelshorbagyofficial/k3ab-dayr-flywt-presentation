import React, { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

interface CountUpProps {
  target: number;
  durationMs?: number;
  prefix?: string;
  suffix?: string;
  format?: (val: number) => string;
}

export const CountUp: React.FC<CountUpProps> = ({
  target,
  durationMs = 1100,
  prefix = '',
  suffix = '',
  format,
}) => {
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (prefersReduced) {
      setValue(target);
      return;
    }
    let start: number | null = null;
    let rafId = 0;

    const tick = (ts: number) => {
      if (start === null) start = ts;
      const elapsed = ts - start;
      const progress = Math.min(elapsed / durationMs, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, durationMs, prefersReduced]);

  const rendered = format ? format(value) : value.toLocaleString('en-US');
  return (
    <span>
      {prefix}
      {rendered}
      {suffix}
    </span>
  );
};
