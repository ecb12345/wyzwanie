import { ChevronDown } from "lucide-react";

const faqs = [
  {
    q: "Ile to kosztuje?",
    a: "Nic. Całe wyzwanie jest w 100% bezpłatne.",
  },
  {
    q: "Ile czasu dziennie to zajmuje?",
    a: "Zwykle od 15 do 30 minut. Niektóre rozmowy i wspólne aktywności zrobicie przy kolacji, podczas parzenia herbaty albo na wieczornym spacerze.",
  },
  {
    q: "Co, jeśli w jakiś dzień nie zdążymy?",
    a: "Nic się nie dzieje. Wszystkie maile zostają w Twojej skrzynce. Możecie zrobić dwa ćwiczenia w weekend albo wrócić do nich po 12 grudnia, kiedy w domu zrobi się spokojniej.",
  },
  {
    q: "Mój partner nie lubi „rozmów o związku”. Czy to w ogóle ma sens?",
    a: "Tak, właśnie dlatego te materiały są tak pomyślane. Zamiast zapowiedzi „musimy porozmawiać”, dostajesz jedno konkretne, ciekawe pytanie do przeczytania. Zadania przypominają raczej dobrą zabawę we dwoje niż psychologiczną analizę.",
  },
  {
    q: "Jesteśmy razem od kilkunastu lat. Czy dowiemy się czegoś nowego?",
    a: "W poprzedniej edycji to było najczęstsze zaskoczenie osób z długim stażem. Często wydaje nam się, że wiemy o partnerze wszystko, a wystarczy zadać pytanie spoza codziennej rutyny, żeby znowu się zaciekawić.",
  },
  {
    q: "A jeśli przechodzimy poważny kryzys?",
    a: "Wtedy to wyzwanie nie wystarczy. Krótkie maile z pytaniami nie zastąpią regularnej psychoterapii par. Jeśli czujecie, że sytuacja Was przerasta, potraktujcie to jako sygnał, by poszukać pomocy u specjalisty w gabinecie.",
  },
];

export default function FAQ() {
  return (
    <section
      aria-labelledby="faq-heading"
      className="section-pad bg-surface-low"
    >
      <div className="mx-auto max-w-3xl">
        <h2 id="faq-heading" className="text-center text-4xl leading-tight">
          Pytania <em className="text-primary">i odpowiedzi</em>
        </h2>

        <div className="mt-7 space-y-2.5">
          {faqs.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-black/5 bg-white px-5 py-4 open:shadow-card"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-bold [&::-webkit-details-marker]:hidden">
                {f.q}
                <ChevronDown
                  className="h-5 w-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="mt-2 leading-snug text-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
