const steps = [
  {
    title: "Zapisujesz się na listę",
    text: "Wpisujesz poniżej swoje imię i adres e-mail. To wystarczy, żeby zająć miejsce.",
  },
  {
    title: "Codziennie rano odbierasz jedną wiadomość",
    text: "Od 30 listopada do 6 grudnia, przez cały tydzień dla związku, na Twoją skrzynkę wpada jedno ćwiczenie dla par: rozmowa albo wspólna aktywność.",
  },
  {
    title: "Rozmawiacie wtedy, kiedy macie chwilę",
    text: "Wieczorem przy herbacie, podczas spaceru z psem albo przy wspólnej kolacji. Jeśli miniecie się danego dnia, materiały czekają w skrzynce i możecie do nich wrócić w weekend.",
  },
];

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-heading"
      className="px-6 py-10 md:px-16 md:py-12"
    >
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[3rem] bg-primary p-10 text-white shadow-2xl lg:p-16">
        <div
          className="pointer-events-none absolute right-0 top-0 -translate-y-1/4 translate-x-1/4 opacity-10"
          aria-hidden
        >
          <svg
            width="300"
            height="300"
            viewBox="0 0 200 200"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              fill="#ffffff"
              d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,81.3,-46.3C90.8,-33.5,96.8,-18,97.7,-2.1C98.6,13.8,94.4,30.1,84.7,43.1C75,56.1,59.8,65.8,44.1,72.5C28.4,79.2,12.2,82.9,-3.5,88.7C-19.2,94.5,-34.4,102.4,-47.9,96.4C-61.4,90.4,-73.2,70.5,-80.6,50.7C-88,30.9,-91,11.2,-87.3,-6.9C-83.6,-25,-73.2,-41.5,-60.2,-53.4C-47.2,-65.3,-31.6,-72.6,-16.9,-75.6C-2.2,-78.6,11.6,-77.3,30.6,-83.6Z"
              transform="translate(100 100)"
            />
          </svg>
        </div>
        <h2
          id="how-heading"
          className="relative text-center text-4xl leading-tight"
        >
          Jak wygląda <em>udział w wyzwaniu?</em>
        </h2>

        <ol className="relative mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
          {steps.map((s, i) => (
            <li key={s.title}>
              <span
                className="font-heading text-7xl italic leading-none text-white/90"
                aria-hidden
              >
                {i + 1}
              </span>
              <h3 className="mt-3 text-2xl leading-snug text-white">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-pink-100">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
