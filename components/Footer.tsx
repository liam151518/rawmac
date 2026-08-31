import { branches, company } from "@/lib/content";
import { Wordmark } from "./Wordmark";

export function Footer() {
  return (
    <footer className="border-t border-hairline pb-[calc(4.25rem+env(safe-area-inset-bottom))] lg:pb-0">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-6 lg:px-12 lg:py-16">
        <Wordmark />
        <p className="mt-5 font-data text-[0.7rem] uppercase tracking-[0.14em] text-steel/45 sm:text-[0.75rem]">
          {company.legalName}
        </p>
        <p className="mt-4 max-w-[72ch] font-data text-[0.65rem] leading-relaxed text-steel/35">
          Grade photographs are real resin, bead, sheet, and warehouse stills
          from Wikimedia Commons (CC BY-SA). Full credits in ASSETS.md. They
          are the materials, not Rawmac bags or plant.
        </p>
        <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-10">
          {branches.map((b) => (
            <li key={b.id}>
              <p className="font-display text-lg font-bold uppercase tracking-[-0.02em]">
                {b.city}
              </p>
              <p className="mt-2 font-data text-[0.75rem] leading-relaxed text-steel/50">
                {b.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
              <a
                href={b.telHref}
                className="mt-3 inline-flex min-h-11 items-center font-data text-[0.75rem] text-steel/70 hover:text-amber"
              >
                {b.tel}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
