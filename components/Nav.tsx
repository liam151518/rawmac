import { Wordmark } from "./Wordmark";

const links = [
  { href: "#materials", label: "Polymers" },
  { href: "#network", label: "Network" },
] as const;

export function Nav() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-hairline bg-graphite/90 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:px-12">
        <a href="#top" className="flex min-h-11 items-center" aria-label="Rawmac home">
          <Wordmark priority />
        </a>
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-data text-[0.7rem] uppercase tracking-[0.14em] text-steel/70 transition-colors duration-200 hover:text-steel"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#enquire"
            className="inline-flex h-10 items-center bg-amber px-5 font-data text-[0.7rem] uppercase tracking-[0.14em] text-ice transition-colors duration-200 hover:bg-amber-deep active:scale-[0.96]"
          >
            Request a grade
          </a>
        </nav>
      </div>
    </header>
  );
}
