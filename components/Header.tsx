import { OpenSignupButton } from "@/components/SignupModalContext";

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-zinc-100/90 backdrop-blur-xl">
      <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-5 md:h-20 md:px-16">
        <a
          href="#top"
          className="font-heading text-lg tracking-tighter text-primary md:text-2xl"
        >
          Ela Cwynar-Budzińska
        </a>
        <p className="hidden text-xs font-bold uppercase tracking-[0.2em] text-foreground md:block">
          Fajniejszy związek przed świętami · Start 6 grudnia · Zapisy do soboty
        </p>
        <OpenSignupButton className="rounded-full border border-foreground px-4 py-2 text-[10px] font-bold uppercase tracking-[0.2em] transition hover:bg-foreground hover:text-white md:px-6 md:py-3">
          Zapisz się
        </OpenSignupButton>
      </div>
    </header>
  );
}
