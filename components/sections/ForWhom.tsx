import { Check, X } from "lucide-react";

const yes = [
  "Większość Waszych rozmów kręci się wokół tego, kto odbiera dzieci, co kupić na obiad i kiedy zrobić pranie.",
  "Masz ochotę pogadać o czymś więcej niż logistyka, ale brakuje Ci pomysłu, jak zacząć bez wywoływania spięć.",
  "Chcesz, żeby te święta były spokojniejsze i cieplejsze, a nie tylko odhaczone z listy zadań.",
  "Jesteście razem dwa lata albo dwadzieścia i chcecie po prostu przypomnieć sobie, jak fajnie się ze sobą gada.",
  "Twój partner nie ma ochoty na długie debaty o relacji, ale na jedno proste pytanie przy kolacji chętnie odpowie.",
];

const no = [
  "Jesteście w ostrym kryzysie lub potrzebujecie terapii par. Tygodniowe wyzwanie mailowe nie zastąpi gabinetu specjalisty.",
  "Szukasz sposobu na to, żeby w tydzień zmienić drugą osobę. Te ćwiczenia zmieniają tylko to, w jaki sposób do siebie podchodzicie.",
];

export default function ForWhom() {
  return (
    <section
      aria-labelledby="forwhom-heading"
      className="section-pad bg-surface-low"
    >
      <div className="mx-auto max-w-6xl">
        <h2
          id="forwhom-heading"
          className="mx-auto max-w-3xl text-center text-4xl leading-tight"
        >
          Sprawdź, czy to wyzwanie <em className="text-primary">jest dla Was</em>
        </h2>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
          <div className="rounded-2xl bg-white p-6 shadow-sm md:p-8">
            <h3 className="text-2xl leading-tight">To wyzwanie pomoże Wam, jeśli:</h3>
            <ul className="mt-3.5 space-y-2">
              {yes.map((t) => (
                <li key={t} className="flex items-start gap-3 leading-snug text-muted">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                    <Check className="h-4 w-4" aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-black/10 p-6 md:p-8">
            <h3 className="text-2xl leading-tight">To wyzwanie NIE jest dla Was, jeśli:</h3>
            <ul className="mt-3.5 space-y-2">
              {no.map((t) => (
                <li key={t} className="flex items-start gap-3 leading-snug text-muted">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-foreground/80 text-white">
                    <X className="h-4 w-4" aria-hidden />
                  </span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
