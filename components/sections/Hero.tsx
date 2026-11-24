import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100vh-5rem)] items-center overflow-hidden bg-stone-900 text-[#FDF9F2]"
    >
      {/* Tło: para na lodowisku, przesunięta na prawo, żeby tekst miał miejsce po lewej */}
      <Image
        src="/rink.png"
        alt="Para przytulona na świątecznym lodowisku"
        fill
        priority
        sizes="100vw"
        className="-z-20 origin-[0_46%] scale-[1.5] object-cover object-[50%_46%] max-md:scale-[1.15]"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/75 via-black/45 to-black/10 max-md:bg-black/55"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-black/50 to-transparent"
        aria-hidden
      />

      <div className="mx-auto w-full max-w-[1440px] px-6 py-12 md:px-16 md:py-16">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.2em] text-[#E3CFA6]">
          Bezpłatne wyzwanie: Fajniejszy związek przed świętami · 30 listopada – 6 grudnia
        </p>
        <h1
          id="hero-heading"
          className="max-w-3xl text-4xl leading-tight md:text-5xl"
        >
          Zanim usiądziecie do wigilijnego stołu —{" "}
          <em>usiądźcie do rozmowy ze sobą</em>
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-[#FDF9F2]/90">
          Tydzień dla związku i codzienne ćwiczenia dla par prosto na maila:
          rozmowa albo wspólna aktywność. Żeby w przedświątecznym biegu między
          prezentami a rodzinnymi planami został czas na Was dwoje.
        </p>

        <div className="mt-12 md:mt-20">
          <a
            href="#zapisy"
            className="inline-flex items-center justify-center rounded-full bg-[#FDF9F2] px-10 py-5 text-[11px] font-extrabold uppercase tracking-[0.2em] text-foreground shadow-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
          >
            Dołączam do bezpłatnego wyzwania
          </a>
          <p className="mt-5 max-w-sm text-sm text-[#FDF9F2]/80">
            Bezpłatnie. Zadania zajmują 15 minut dziennie i przychodzą prosto na
            Twojego maila.
          </p>
        </div>
      </div>
    </section>
  );
}
