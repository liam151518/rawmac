import { principals } from "@/lib/content";

export function Principals() {
  return (
    <section className="border-t border-hairline px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
      <div className="mx-auto max-w-[1440px]">
        <h2 className="font-display text-[clamp(1.8rem,7vw,3.2rem)] font-extrabold uppercase tracking-[-0.03em]">
          Houses we carry
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:grid-cols-3 lg:mt-12 lg:grid-cols-6 lg:gap-y-8">
          {principals.map((name) => (
            <li
              key={name}
              className="font-data text-[0.72rem] uppercase tracking-[0.16em] text-steel/70 sm:text-[0.8rem]"
            >
              {name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
