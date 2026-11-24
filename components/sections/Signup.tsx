import Image from "next/image";

export default function Signup() {
  return (
    <section
      id="zapisy"
      aria-labelledby="signup-heading"
      className="relative isolate overflow-hidden bg-stone-900 text-[#FDF9F2]"
    >
      <Image
        src="/piano.jpg"
        alt="Świąteczna choinka przy pianinie"
        fill
        sizes="100vw"
        className="-z-20 object-cover object-center"
      />
      <div
        className="absolute inset-0 -z-10 bg-gradient-to-l from-black/80 via-black/55 to-black/30"
        aria-hidden
      />

      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 py-12 md:grid-cols-2 md:gap-16 md:px-16 md:py-16">
        <div className="order-2 md:order-1">
          <div className="ml-embedded" data-form="YN9x5c"></div>
        </div>

        <div className="order-1 md:order-2">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-[#E3CFA6]">
            Wyzwanie: Fajniejszy związek przed świętami · 30 listopada – 6 grudnia
          </p>
          <h2
            id="signup-heading"
            className="text-4xl leading-tight"
          >
            Te święta mogą być <em>o Was</em>, a nie tylko o karpiu i prezentach
          </h2>
          <p className="mt-8 max-w-xl leading-relaxed text-[#FDF9F2]/90">
            Przed Wami tydzień dla związku — od 30 listopada do 6 grudnia
            będziesz otrzymywać na maila ćwiczenia dla par: rozmowę albo wspólną
            aktywność, które pomogą Wam po prostu pobyć razem w przedświątecznym
            zamieszaniu. Startujemy 30 listopada. Wpisz swoje dane, a pierwsze
            ćwiczenie trafi prosto do Twojej skrzynki.
          </p>
        </div>
      </div>
    </section>
  );
}
