"use client";

import { FormEvent, useState } from "react";
import { branches, company } from "@/lib/content";

export function Enquire() {
  const [status, setStatus] = useState<"idle" | "ready">("idle");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const firm = String(data.get("company") ?? "").trim();
    const grade = String(data.get("grade") ?? "").trim();
    const city = String(data.get("city") ?? "").trim();

    if (!name || !firm || !grade) {
      e.currentTarget.reportValidity();
      return;
    }

    const subject = encodeURIComponent(`Grade request: ${grade}`);
    const body = encodeURIComponent(
      [
        `Name: ${name}`,
        `Company: ${firm}`,
        `Grade: ${grade}`,
        `City: ${city || "not specified"}`,
        "",
        `Please copy ${company.enquiryCcName} if needed.`,
      ].join("\n"),
    );
    window.location.href = `mailto:${company.enquiryEmail}?subject=${subject}&body=${body}`;
    setStatus("ready");
  }

  return (
    <section id="enquire" className="border-t border-hairline bg-ice text-ink">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-24">
        <div className="lg:col-span-5">
          <h2 className="font-display text-[clamp(2.1rem,8vw,4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em]">
            Request a grade
          </h2>
          <p className="measure mt-5 text-base leading-relaxed text-ink/70 sm:text-lg">
            Name the resin. We will come back from the branch that can ship it.
          </p>
        </div>
        <form
          onSubmit={onSubmit}
          className="flex flex-col gap-5 lg:col-span-6 lg:col-start-7 lg:gap-6"
        >
          <label className="block">
            <span className="font-data text-[0.68rem] uppercase tracking-[0.16em] text-ink/50">
              Name
            </span>
            <input
              required
              name="name"
              autoComplete="name"
              className="mt-2 h-12 w-full border-b border-hairline-ink bg-transparent text-lg text-ink outline-none transition-colors duration-200 focus:border-amber"
            />
          </label>
          <label className="block">
            <span className="font-data text-[0.68rem] uppercase tracking-[0.16em] text-ink/50">
              Company
            </span>
            <input
              required
              name="company"
              autoComplete="organization"
              className="mt-2 h-12 w-full border-b border-hairline-ink bg-transparent text-lg text-ink outline-none transition-colors duration-200 focus:border-amber"
            />
          </label>
          <label className="block">
            <span className="font-data text-[0.68rem] uppercase tracking-[0.16em] text-ink/50">
              Grade
            </span>
            <input
              required
              name="grade"
              placeholder="Polylac, Kocetal..."
              className="mt-2 h-12 w-full border-b border-hairline-ink bg-transparent text-lg text-ink outline-none transition-colors duration-200 placeholder:text-ink/30 focus:border-amber"
            />
          </label>
          <label className="block">
            <span className="font-data text-[0.68rem] uppercase tracking-[0.16em] text-ink/50">
              Nearest city
            </span>
            <select
              name="city"
              className="mt-2 h-12 w-full appearance-none border-b border-hairline-ink bg-transparent text-lg text-ink outline-none transition-colors duration-200 focus:border-amber"
              defaultValue={branches[0].city}
            >
              {branches.map((b) => (
                <option key={b.id} value={b.city}>
                  {b.city}
                </option>
              ))}
            </select>
          </label>
          <div className="mt-2 flex flex-col gap-4 sm:mt-4 sm:flex-row sm:flex-wrap sm:items-center">
            <button
              type="submit"
              className="inline-flex h-12 w-full touch-manipulation items-center justify-center bg-ink px-8 font-data text-[0.75rem] uppercase tracking-[0.16em] text-ice transition-colors duration-200 hover:bg-amber hover:text-ice active:scale-[0.96] sm:w-auto"
            >
              Open email
            </button>
            {status === "ready" ? (
              <p className="font-data text-[0.75rem] text-ink/55">
                Your mail app should open to {company.enquiryEmail}.
              </p>
            ) : null}
          </div>
        </form>
      </div>
    </section>
  );
}
