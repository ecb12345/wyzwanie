export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-zinc-100/90 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-6 md:px-16">
        <a
          href="#top"
          className="font-heading text-xl tracking-tighter text-primary md:text-2xl"
        >
          Ela Cwynar-Budzińska
        </a>
        <p className="hidden text-xs font-bold uppercase tracking-[0.2em] text-foreground md:block">
          Fajniejszy związek przed świętami · 30 listopada – 6 grudnia
        </p>
        <a
          href="#zapisy"
          className="rounded-full border border-foreground px-6 py-3 text-[10px] font-bold uppercase tracking-[0.2em] transition hover:bg-foreground hover:text-white"
        >
          Zapisz się
        </a>
      </div>
    </header>
  );
}
