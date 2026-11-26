import Reveal from "@/components/Reveal";

export default function Problem() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="section-pad bg-surface-low"
    >
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <h2
            id="problem-heading"
            className="text-center text-4xl leading-tight"
          >
            Kiedy para zamienia się w{" "}
            <em className="text-primary">dwuosobowy dział logistyki</em>
          </h2>

          <div className="mt-10 space-y-6 leading-relaxed text-muted">
            <p>
              Wtorek, 21:40. Dzieci wreszcie śpią. On scroluje telefon na
              kanapie, Ty odhaczasz w głowie listę to do.
            </p>

            <div className="space-y-1 italic text-foreground">
              <p>— Kochanie, zamówiłeś to, o co prosiłam?</p>
              <p>— Jutro rano ogarnę.</p>
            </div>

            <p className="font-bold text-foreground">
              I na tym kończy się Wasz dzień.
            </p>
            <p>
              Grudzień potrafi niepostrzeżenie zamienić związek w firmę
              transportowo-zaopatrzeniową. Rozmawiacie o zakupach, terminach,
              rachunkach i rodzinnych obiadach. O sobie nawzajem — prawie wcale.
              A potem siadacie do wigilijnego stołu zmęczeni, trochę obok
              siebie, z poczuciem, że znowu gdzieś uciekła bliskość.
            </p>
            <p className="font-semibold text-foreground">
              To wyzwanie daje Wam bezpieczny pretekst: konkretne pytania i
              proste zadania, które pomagają zacząć spokojną rozmowę bez
              wielkich przygotowań i bez napięcia.
            </p>
            <p className="pt-4 text-center font-heading text-3xl leading-tight text-foreground md:text-4xl">
              Te święta mogą być <em className="text-primary">o Was</em>, a nie
              tylko o karpiu i prezentach
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
