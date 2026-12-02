import Image from "next/image";

export default function AboutMe() {
  return (
    <section
      aria-labelledby="about-heading"
      className="section-pad bg-surface"
    >
      <div className="mx-auto grid max-w-[1200px] items-center gap-8 md:grid-cols-[0.85fr_1.15fr] lg:gap-12">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-sm">
          <Image
            src="/ela.jpg"
            alt="Ela Cwynar-Budzińska"
            fill
            sizes="(min-width: 768px) 40vw, 90vw"
            className="blob-mirror object-cover object-[65%_62%] shadow-card"
          />
        </div>

        <div>
          <h2
            id="about-heading"
            className="text-4xl leading-tight"
          >
            Kto przygotował <em className="text-primary">to wyzwanie?</em>
          </h2>
          <div className="mt-4 space-y-2.5 leading-snug text-muted">
            <p>
              Nazywam się Ela Cwynar-Budzińska, a w sieci znajdziesz mnie jako{" "}
              <a
                href="https://www.instagram.com/jaksiedogadac/"
                className="font-semibold text-primary underline-offset-4 hover:underline"
              >
                @jaksiedogadac
              </a>
              .
            </p>
            <p>
              Od 17 lat uczę ludzi, jak rozmawiać ze sobą bez ranienia się i bez
              zamykania w sobie. Z wykształcenia jestem psycholożką i
              socjolożką po Uniwersytecie Jagiellońskim. Ukończyłam Szkołę
              Psychoterapii Gestalt, szkolenia z terapii par skoncentrowanej na
              emocjach (EFT) oraz certyfikację coacha ICF. Od ponad 8 lat
              pracuję z parami w prywatnym gabinecie i przeszkoliłam ponad
              15 000 osób.
            </p>
            <p>
              A prywatnie jestem mamą bliźniaków. Doskonale wiem, jak wygląda
              grudzień, w którym na rozmowę o Was dwojgu zostaje dokładnie 7
              minut między kąpielą dzieci a padnięciem ze zmęczenia na kanapę.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
