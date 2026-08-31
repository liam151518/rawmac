"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { materials } from "@/lib/content";
import { GradeTicker } from "./GradeTicker";

export function Materials() {
  const [active, setActive] = useState(materials[0].id);
  const current = materials.find((m) => m.id === active) ?? materials[0];
  const reduce = useReducedMotion();

  return (
    <section id="materials" className="border-t border-hairline">
      <GradeTicker />
      <div className="mx-auto max-w-[1440px] lg:grid lg:grid-cols-12">
        <div className="px-4 py-14 sm:px-6 lg:col-span-5 lg:border-r lg:border-hairline lg:px-12 lg:py-20">
          <h2 className="font-display text-[clamp(2rem,8vw,3.6rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em]">
            Named grades.
            <br />
            In the warehouse.
          </h2>
          <div
            className="hide-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-4 pb-1 lg:hidden"
            role="list"
          >
            {materials.map((m) => {
              const selected = m.id === active;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setActive(m.id)}
                  aria-pressed={selected}
                  className={`h-11 shrink-0 snap-start touch-manipulation whitespace-nowrap px-4 font-display text-[0.95rem] font-bold uppercase tracking-[-0.02em] transition-colors duration-200 ${
                    selected
                      ? "bg-amber text-ice"
                      : "border border-hairline text-steel/65"
                  }`}
                >
                  {m.family}
                </button>
              );
            })}
          </div>
          <ul className="mt-10 hidden flex-col lg:flex" role="list">
            {materials.map((m) => {
              const selected = m.id === active;
              return (
                <li key={m.id} className="border-b border-hairline first:border-t">
                  <button
                    type="button"
                    onClick={() => setActive(m.id)}
                    aria-pressed={selected}
                    className={`flex w-full items-baseline justify-between gap-4 py-3.5 text-left transition-colors duration-200 ${
                      selected ? "text-amber" : "text-steel/55 hover:text-steel"
                    }`}
                  >
                    <span className="font-display text-xl font-bold uppercase tracking-[-0.02em] lg:text-2xl">
                      {m.family}
                    </span>
                    <span className="font-data text-[0.65rem] uppercase tracking-[0.14em]">
                      {m.brands.split(",")[0]}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="relative lg:col-span-7">
          <AnimatePresence mode="wait">
            <motion.article
              key={current.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: [0.2, 0, 0, 1] as const }}
              className="flex h-full flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto lg:min-h-[380px] lg:flex-1">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={current.image}
                  alt={current.imageAlt}
                  className="h-full w-full object-cover outline outline-1 outline-white/10"
                />
              </div>
              <div className="px-4 py-8 sm:px-6 lg:px-12 lg:py-10">
                <p className="font-data text-[0.7rem] uppercase tracking-[0.18em] text-amber">
                  {current.brands}
                </p>
                <p className="measure mt-3 text-lg leading-snug text-steel/85 lg:mt-4 lg:text-xl">
                  {current.line}
                </p>
                <p className="mt-5 font-data text-[0.62rem] uppercase tracking-[0.12em] text-steel/35">
                  Field photographs of the resin, not renders.
                </p>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
