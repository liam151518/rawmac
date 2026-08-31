import { tickerGrades } from "@/lib/content";

export function GradeTicker() {
  const row = [...tickerGrades, ...tickerGrades];

  return (
    <div
      className="overflow-x-clip overflow-y-hidden border-y border-hairline py-3.5 lg:py-5"
      aria-hidden="true"
    >
      <div className="ticker-track flex w-max gap-12 pr-12">
        {row.map((grade, i) => (
          <span
            key={`${grade}-${i}`}
            className="font-data text-[0.75rem] uppercase tracking-[0.22em] text-steel/45"
          >
            {grade}
          </span>
        ))}
      </div>
    </div>
  );
}
