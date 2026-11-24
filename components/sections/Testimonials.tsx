const quotes = [
  "Dało mi to chwilę z moim mężem — zatrzymania się i spokojnej rozmowy.",
  "Częściej rozmawiamy skutecznie, a nie tylko »gadamy«. Mówimy o uczuciach i od siebie, a nie przekładając emocje na intencje partnera.",
  "Zaskoczenie, że po tylu latach razem dowiedziałam się o partnerze czegoś nowego.",
  "Świetny pretekst do poruszenia tematów, których na co dzień bałam się zacząć.",
];

export default function Testimonials() {
  return (
    <section
      aria-labelledby="opinions-heading"
      className="section-pad bg-white"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl text-center">
          <h2 id="opinions-heading" className="text-4xl leading-tight">
            Co mówią pary po <em className="text-primary">poprzednim wyzwaniu?</em>
          </h2>
          <p className="mt-4 leading-relaxed text-muted">
            W ankiecie po poprzedniej edycji wzięło udział prawie 50 osób.
            Wszyscy odpowiedzieli, że czekają na kolejne wyzwania.
          </p>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {quotes.map((q) => (
            <figure
              key={q}
              className="flex flex-col rounded-xl border border-black/5 bg-surface px-6 py-5 shadow-sm"
            >
              <span className="font-heading text-3xl leading-none text-primary/30" aria-hidden>
                “
              </span>
              <blockquote className="mt-1 flex-grow font-heading text-xl italic leading-snug">
                „{q}”
              </blockquote>
            </figure>
          ))}
        </div>

        <p className="mt-5 text-center text-sm text-muted">
          Opinie pochodzą z anonimowej ankiety po wyzwaniu.
        </p>
      </div>
    </section>
  );
}
