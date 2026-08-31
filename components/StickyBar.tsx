export function StickyBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 w-full border-t border-hairline bg-graphite/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden">
      <div className="flex w-full">
        <a
          href="tel:+27116261030"
          className="flex h-12 w-1/2 items-center justify-center font-data text-[0.65rem] uppercase tracking-[0.1em] text-steel"
        >
          Call JHB
        </a>
        <a
          href="#enquire"
          className="flex h-12 w-1/2 items-center justify-center bg-amber px-2 font-data text-[0.6rem] uppercase tracking-[0.04em] text-ice"
        >
          Request a grade
        </a>
      </div>
    </div>
  );
}
