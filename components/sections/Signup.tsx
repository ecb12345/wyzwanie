import Image from "next/image";
import Countdown from "@/components/Countdown";
import SignupForm from "@/components/SignupForm";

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

      <div className="mx-auto grid max-w-[1200px] items-center gap-8 px-6 py-10 md:grid-cols-2 md:gap-12 md:px-16 md:py-12">
        <div className="order-2 md:order-1">
          <SignupForm variant="card" />
        </div>

        <div className="order-1 md:order-2">
          <div className="mb-3 flex flex-wrap items-center gap-2.5">
            <Countdown />
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#E3CFA6]">
              6–12 grudnia
            </p>
          </div>
          <h2 id="signup-heading" className="text-4xl leading-tight">
            Zróbcie sobie <em>najlepszy prezent</em>
          </h2>
          <p className="mt-3 max-w-xl leading-snug text-[#FDF9F2]/90">
            Przed Wami tydzień dla związku — od 6 do 12 grudnia będziesz
            otrzymywać na maila ćwiczenia dla par: rozmowę albo wspólną
            aktywność, które pomogą Wam po prostu pobyć razem w przedświątecznym
            zamieszaniu. Startujemy w niedzielę 6 grudnia, a zapisy przyjmuję do
            soboty. Wpisz swój e-mail, a pierwsze ćwiczenie trafi prosto do
            Twojej skrzynki.
          </p>
        </div>
      </div>
    </section>
  );
}
