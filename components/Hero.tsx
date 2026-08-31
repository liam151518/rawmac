"use client";

import { motion, useReducedMotion } from "motion/react";
import { OpticalSlab } from "./OpticalSlab";

export function Hero() {
  const reduce = useReducedMotion();
  const easeOut = [0.2, 0, 0, 1] as const;
  const item = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 14 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: easeOut },
    },
  };

  return (
    <section id="top" className="relative overflow-hidden pt-14 sm:pt-16">
      <div className="absolute inset-0 lg:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/slab.png"
          alt=""
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-graphite via-graphite/75 to-graphite/35" />
      </div>

      <div className="relative mx-auto grid max-w-[1440px] lg:min-h-[calc(100svh-4rem)] lg:grid-cols-12 lg:items-center lg:px-12">
        <motion.div
          className="flex min-h-[calc(100svh-3.5rem)] flex-col justify-end px-4 pb-[5.75rem] pt-10 sm:px-6 lg:col-span-5 lg:min-h-0 lg:justify-center lg:px-0 lg:pb-16 lg:pt-0"
          initial="hidden"
          animate="show"
          variants={{
            show: {
              transition: {
                staggerChildren: reduce ? 0 : 0.1,
                delayChildren: 0.06,
              },
            },
          }}
        >
          <motion.h1
            variants={item}
            className="font-display text-[clamp(2.6rem,12vw,5.2rem)] font-extrabold uppercase leading-[0.88] tracking-[-0.03em] text-steel"
          >
            The grade.
            <br />
            On the floor.
          </motion.h1>
          <motion.p
            variants={item}
            className="mt-5 max-w-[34ch] text-[0.95rem] leading-relaxed text-steel/80 sm:mt-7 sm:text-lg"
          >
            Engineering polymers in stock across South Africa. Chi Mei since
            1980. Technical backup behind every bag.
          </motion.p>
          <motion.div
            variants={item}
            className="mt-7 hidden items-center gap-6 lg:flex"
          >
            <a
              href="#enquire"
              className="inline-flex h-12 items-center bg-amber px-7 font-data text-[0.75rem] uppercase tracking-[0.16em] text-ice transition-colors duration-200 hover:bg-amber-deep active:scale-[0.96]"
            >
              Request a grade
            </a>
            <a
              href="tel:+27116261030"
              className="font-data text-[0.75rem] uppercase tracking-[0.14em] text-steel/70 underline decoration-amber/50 underline-offset-8 transition-colors duration-200 hover:text-steel"
            >
              Call Johannesburg
            </a>
          </motion.div>
        </motion.div>
        <div className="hidden lg:col-span-7 lg:flex lg:justify-end">
          <OpticalSlab />
        </div>
      </div>
    </section>
  );
}
