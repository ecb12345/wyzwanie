import Image from "next/image";
import Reveal from "@/components/Reveal";

export default function Problem() {
  return (
    <section
      aria-labelledby="problem-heading"
      className="section-pad bg-surface-low"
    >
      <div className="mx-auto grid max-w-[1280px] items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div className="blob relative mx-auto aspect-[10/9] w-full max-w-2xl overflow-hidden shadow-card lg:sticky lg:top-28">
          <Image
            src="/market.png"
            alt="Para na jarmarku bożonarodzeniowym z prezentem"
            fill
            sizes="(min-width: 1024px) 50vw, 95vw"
            className="object-cover object-[42%_45%]"
          />
        </div>

        <Reveal>
          <h2
            id="problem-heading"
            className="text-4xl leading-tight"
          >
            Kiedy para zamienia się w{" "}
            <em className="text-primary">dwuosobowy dział logistyki</em>
          </h2>

          <div className="mt-10 space-y-6 leading-relaxed text-muted">
            <p>
              Wtorek, 21:40. Dzieci wreszcie śpią. On przewija telefon na
              kanapie, Ty odhaczasz w głowie listę: prezent dla teściowej,
              paczkomat przed pracą i ubrania dla dzieci na Wigilię.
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
          </div>
        </Reveal>
      </div>
    </section>
  );
}
