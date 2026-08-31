"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

export function OpticalSlab() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const smooth = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.001,
  });
  const rotateY = useTransform(smooth, [0, 1], [8, -14]);
  const rotateX = useTransform(smooth, [0, 1], [-4, 10]);
  const glow = useTransform(smooth, [0, 1], [0.35, 0.85]);
  const y = useTransform(smooth, [0, 1], [0, 80]);

  return (
    <div
      ref={ref}
      className="relative aspect-[4/5] w-full max-w-[560px] overflow-hidden lg:aspect-square lg:max-w-none"
      style={{ perspective: "1400px" }}
    >
      <motion.div
        className="absolute inset-[6%]"
        style={{
          rotateY: reduce ? 0 : rotateY,
          rotateX: reduce ? 0 : rotateX,
          y: reduce ? 0 : y,
          transformStyle: "preserve-3d",
        }}
      >
        <div
          className="absolute inset-[8%] overflow-hidden rounded-xl"
          style={{ transform: "translateZ(24px)" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/slab.png"
            alt="Translucent optical polymer mass in studio light"
            className="h-full w-full object-cover outline outline-1 outline-white/10"
          />
        </div>
        <div
          className="absolute inset-[4%] rounded-xl border border-white/15 bg-steel/5"
          style={{ transform: "translateZ(8px)" }}
        />
        <div
          className="absolute inset-0 rounded-xl border border-amber/35"
          style={{ transform: "translateZ(0px)" }}
        />
        <motion.div
          className="pointer-events-none absolute left-[18%] top-[28%] h-[42%] w-[42%] rounded-full bg-amber/50 blur-3xl"
          style={{ opacity: reduce ? 0.2 : glow }}
        />
      </motion.div>
    </div>
  );
}
