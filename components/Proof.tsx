import { proof } from "@/lib/content";

export function Proof() {
  return (
    <section aria-label="Company facts" className="border-y border-hairline">
      <div className="mx-auto grid max-w-[1440px] grid-cols-2 lg:grid-cols-4">
        {proof.map((item, i) => (
          <div
            key={item.label}
            className={`px-4 py-7 sm:px-6 lg:px-12 lg:py-10 ${
              i % 2 === 1 ? "border-l border-hairline" : ""
            } ${i >= 2 ? "border-t border-hairline lg:border-t-0" : ""} ${
              i === 2 || i === 3 ? "lg:border-l lg:border-hairline" : ""
            }`}
          >
            <p className="font-data text-[1.65rem] tabular-nums tracking-[-0.03em] text-amber sm:text-3xl lg:text-4xl">
              {item.value}
            </p>
            <p className="mt-2 font-data text-[0.65rem] uppercase tracking-[0.16em] text-steel/55 sm:mt-3 sm:text-[0.7rem]">
              {item.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
