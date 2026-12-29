"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  target: number;
  suffix: string;
  label: string;
  duration?: number;
}

export function AnimatedCounter({
  target,
  suffix,
  label,
  duration = 2000,
}: AnimatedCounterProps) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasAnimated) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setHasAnimated(true);
        const start = performance.now();

        function tick(now: number) {
          const progress = Math.min((now - start) / duration, 1);
          // Ease out quad matching Elementor counter feel
          const eased = 1 - (1 - progress) * (1 - progress);
          setCount(Math.round(eased * target));
          if (progress < 1) {
            requestAnimationFrame(tick);
          }
        }

        requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration, hasAnimated]);

  return (
    <div ref={ref} className="text-center">
      <p className="mb-[10px] font-heading text-[36px] font-medium leading-[1.105em] tracking-[-0.02em] text-[rgba(145,27,19,0.65)] md:text-[45px] xl:text-[85px]">
        {count}
        {suffix}
      </p>
      <p className="font-heading text-[19px] font-medium leading-[1.215em] text-[rgba(145,27,19,0.65)] md:text-[20px] xl:text-[23px]">
        {label}
      </p>
    </div>
  );
}
