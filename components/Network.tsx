"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { branches } from "@/lib/content";

export function Network() {
  const [active, setActive] = useState(branches[0].id);
  const current = branches.find((b) => b.id === active) ?? branches[0];
  const reduce = useReducedMotion();

  return (
    <section id="network" className="border-t border-hairline">
      <div className="mx-auto max-w-[1440px] px-4 py-14 sm:px-6 lg:px-12 lg:py-24">
        <h2 className="font-display text-[clamp(2rem,8vw,3.8rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em]">
          Four cities.
          <br />
          One stockist.
        </h2>
        <div
          className="hide-scrollbar -mx-4 mt-8 flex snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain px-4 lg:hidden"
          role="list"
        >
          {branches.map((b) => {
            const selected = b.id === active;
            return (
              <button
                key={b.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setActive(b.id)}
                className={`h-11 shrink-0 snap-start touch-manipulation whitespace-nowrap px-4 font-display text-[0.95rem] font-bold uppercase tracking-[-0.02em] transition-colors duration-200 ${
                  selected
                    ? "bg-amber text-ice"
                    : "border border-hairline text-steel/65"
                }`}
              >
                {b.city}
              </button>
            );
          })}
        </div>
        <div className="mt-8 grid gap-8 lg:mt-14 lg:grid-cols-12 lg:gap-8">
          <ul className="hidden flex-col lg:col-span-5 lg:flex" role="list">
            {branches.map((b) => {
              const selected = b.id === active;
              return (
                <li key={b.id} className="border-b border-hairline first:border-t">
                  <button
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActive(b.id)}
                    className={`flex w-full items-baseline justify-between py-5 text-left transition-colors duration-200 ${
                      selected ? "text-amber" : "text-steel/55 hover:text-steel"
                    }`}
                  >
                    <span className="font-display text-3xl font-bold uppercase tracking-[-0.03em] lg:text-4xl">
                      {b.city}
                    </span>
                    <span className="font-data text-[0.65rem] uppercase tracking-[0.14em]">
                      {b.region}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="lg:col-span-6 lg:col-start-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
                animate={reduce ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
                transition={{ duration: 0.32, ease: [0.2, 0, 0, 1] as const }}
                className="border border-hairline bg-graphite-lift p-6 sm:p-8 lg:p-10"
              >
                <p className="font-data text-[0.7rem] uppercase tracking-[0.18em] text-amber">
                  {current.region}
                </p>
                <a
                  href={current.telHref}
                  className="mt-5 block min-h-11 font-display text-[1.65rem] font-bold tracking-[-0.03em] text-steel transition-colors duration-200 hover:text-amber sm:text-3xl"
                >
                  {current.tel}
                </a>
                <ul className="mt-7 space-y-3">
                  {current.people.map((p) => (
                    <li key={p.name} className="flex flex-col gap-0.5">
                      <span className="text-steel/90">{p.name}</span>
                      {p.email ? (
                        <a
                          href={`mailto:${p.email}`}
                          className="font-data text-[0.8rem] text-steel/55 underline decoration-hairline underline-offset-4 hover:text-amber"
                        >
                          {p.email}
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
                <address className="mt-7 not-italic font-data text-[0.8rem] leading-relaxed text-steel/50">
                  {current.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
