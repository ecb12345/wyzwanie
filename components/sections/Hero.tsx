import Image from "next/image";
import Countdown from "@/components/Countdown";
import SignupForm from "@/components/SignupForm";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative isolate flex min-h-[calc(100vh-3.5rem)] items-center overflow-hidden bg-stone-900 text-[#FDF9F2] md:min-h-[calc(100vh-5rem)]"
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
        className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/35 max-md:bg-black/65"
        aria-hidden
      />
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-black/55 to-transparent"
        aria-hidden
      />

      <div className="mx-auto grid w-full max-w-[1440px] items-center gap-6 px-5 py-7 md:px-16 md:py-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        <div>
          <div className="mb-3 flex flex-wrap items-center gap-2.5 md:mb-4">
            <Countdown />
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#E3CFA6] md:text-xs">
              Bezpłatne wyzwanie · 6–12 grudnia
            </p>
          </div>

          <h1
            id="hero-heading"
            className="max-w-2xl text-[1.95rem] leading-[1.15] sm:text-4xl md:text-5xl md:leading-[1.12]"
          >
            Zanim usiądziecie do wigilijnego stołu —{" "}
            <em>usiądźcie do rozmowy ze sobą</em>
          </h1>

          <p className="mt-3 max-w-xl text-base leading-snug text-[#FDF9F2]/90 md:mt-4 md:text-lg">
            Tydzień dla związku i codzienne ćwiczenia dla par prosto na maila:
            rozmowa albo wspólna aktywność. Zajmują 15 minut dziennie, żeby w
            przedświątecznym biegu został czas na Was dwoje.
          </p>
        </div>

        <div id="hero-form" className="w-full max-w-md lg:ml-auto">
          <SignupForm variant="hero" showSocialProof />
        </div>
      </div>
    </section>
  );
}
