'use client';

import { useEffect, useRef } from 'react';
import { useInView, useMotionValue, animate } from 'framer-motion';

export default function CountUp({
  value,
  duration = 1.5, // <--- CHANGE THIS for time up or down
}: {
  value: number;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (isInView) {
      animate(motionValue, value, {
        duration: duration, // This tells it exactly how long to take
        ease: "easeOut",
      });
    }
  }, [motionValue, isInView, value, duration]);

  useEffect(() => {
    motionValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Intl.NumberFormat('en-US').format(
          Number(latest.toFixed(0))
        );
      }
    });
  }, [motionValue]);

  return <span ref={ref} />;
}