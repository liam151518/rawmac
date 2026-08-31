import { jobs } from "@/lib/content";

export function Job() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-16 sm:px-6 lg:px-12 lg:py-28">
      <h2 className="font-display max-w-4xl text-[clamp(2rem,8vw,4.4rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.03em]">
        You need the resin, not a brochure.
      </h2>
      <ul className="mt-10 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-12">
        {jobs.map((job) => (
          <li key={job.title}>
            <p className="font-display text-3xl font-bold uppercase tracking-[-0.03em] text-amber lg:text-5xl">
              {job.title}
            </p>
            <p className="measure mt-3 text-base leading-relaxed text-steel/70 lg:mt-5 lg:text-lg">
              {job.line}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
