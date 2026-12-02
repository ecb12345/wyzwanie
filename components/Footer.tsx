const socials = [
  {
    href: "https://www.facebook.com/jaksiedogadacblog/",
    label: "Facebook",
    path: "M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z",
  },
  {
    href: "https://www.instagram.com/jaksiedogadac/",
    label: "Instagram",
    path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z",
  },
  {
    href: "https://www.linkedin.com/in/elzbietacwynarbudzinska/",
    label: "LinkedIn",
    path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z",
  },
];

const links = [
  { href: "https://elacb.pl/", label: "elacb.pl" },
  { href: "#", label: "Polityka prywatności" },
  { href: "#", label: "Regulamin" },
];

export default function Footer() {
  return (
    <footer className="border-t border-black/5 bg-surface px-6 pt-8 pb-24 md:px-16 md:py-8">
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="max-w-md">
            <h2 className="font-heading text-3xl">Ela Cwynar-Budzińska</h2>
            <p className="mt-2.5 text-sm leading-snug text-muted">
              Pomagam ludziom odzyskać głos w relacjach, budować asertywność i
              rozwiązywać konflikty za pomocą empatii. Komunikacja to sztuka,
              której możesz się nauczyć.
            </p>
            <ul className="mt-4 flex gap-4">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    aria-label={s.label}
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-black/15 text-muted transition hover:border-primary hover:bg-primary hover:text-white"
                  >
                    <svg viewBox="0 0 24 24" className="h-5 w-5 fill-current" aria-hidden>
                      <path d={s.path} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Linki w stopce">
            <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
              Dokumenty i linki
            </p>
            <ul className="space-y-2 text-sm">
              {links.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-muted transition hover:text-primary">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-8 text-[10px] font-bold uppercase tracking-widest text-muted/70 md:flex-row">
          <p>© {new Date().getFullYear()} Ela Cwynar-Budzińska. Wszelkie prawa zastrzeżone.</p>
          <p>
            Zrobione z <span className="mx-1 text-primary">❤</span> dla lepszych relacji.
          </p>
        </div>
      </div>
    </footer>
  );
}
