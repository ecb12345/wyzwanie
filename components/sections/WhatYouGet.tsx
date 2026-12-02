import Image from "next/image";
import { Check, MessagesSquare, Sparkles } from "lucide-react";
import Reveal from "@/components/Reveal";
import { SectionCTA } from "@/components/SignupModalContext";

const cards = [
  {
    icon: MessagesSquare,
    title: "Gotowe scenariusze rozmów",
    text: "Konkretne pytania ułożone krok po kroku. Dostajesz gotowy początek i podpowiedź, jak pociągnąć temat dalej, nawet jeśli na co dzień słyszysz głównie „nie wiem” albo „wszystko jedno”. Nie musisz niczego planować ani wymyślać na siłę. Siadacie z herbatą, czytacie i rozmawiacie o sprawach, które zwykle odkładacie na bliżej nieokreślone „kiedyś”.",
  },
  {
    icon: Sparkles,
    title: "Wspólne aktywności dla dwojga",
    text: "Krótkie ćwiczenia do zrobienia tu i teraz, bez rezerwowania stolików, bez budżetu i bez skomplikowanych przygotowań. To drobne rzeczy, które wprowadzają do domu trochę luzu, śmiechu i przypominają, że jesteście w jednej drużynie.",
  },
];

const extras = [
  "Materiały zostają w Twojej skrzynce, więc jeśli miniecie się w jakiś wieczór, wrócicie do nich w weekend.",
  "Praktyczne, do zrobienia w 15 minut albo 2 godziny - w zależności od tego ile macie czasu",
  "Ćwiczenia sprawdzają się niezależnie od tego, czy znacie się dwa lata, czy dwadzieścia.",
];

export default function WhatYouGet() {
  return (
    <section
      id="program"
      aria-labelledby="get-heading"
      className="section-pad bg-white"
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
          <div>
            <h2 id="get-heading" className="text-4xl leading-tight">
              Co dokładnie znajdziesz w skrzynce przez ten{" "}
              <em className="text-primary">tydzień dla związku</em>
            </h2>
            <p className="mt-3 leading-snug text-muted">
              Od 6 do 12 grudnia codziennie dostaniesz na maila jedno ćwiczenie
              dla par: gotowy scenariusz rozmowy albo wspólną aktywność.
            </p>
            <p className="mt-2 font-semibold leading-snug text-foreground">
              To wyzwanie daje Wam bezpieczny pretekst: konkretne pytania i
              proste zadania, które pomagają zacząć spokojną rozmowę bez
              wielkich przygotowań i bez napięcia.
            </p>
          </div>

          <Reveal className="blob relative aspect-[5/4] overflow-hidden shadow-card">
            <Image
              src="/mugs.png"
              alt="Dwie pary dłoni przy kubkach z herbatą i świątecznymi dekoracjami"
              fill
              sizes="(min-width: 768px) 40vw, 90vw"
              className="object-cover object-[50%_55%]"
            />
          </Reveal>
        </div>

        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {cards.map(({ icon: Icon, title, text }) => (
            <article
              key={title}
              className="rounded-2xl border border-black/5 bg-surface p-6 transition duration-500 hover:-translate-y-1 hover:shadow-card md:p-7"
            >
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-primary text-white">
                <Icon className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="mt-3.5 text-2xl leading-tight">{title}</h3>
              <p className="mt-2 leading-snug text-muted">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-primary/20 bg-primary-soft/50 px-5 py-4 text-center md:px-8 md:py-5">
          <p className="text-sm font-bold uppercase tracking-[0.14em] text-primary">
            Martwisz się, że on się nie zgodzi?
          </p>
          <p className="mx-auto mt-1.5 max-w-2xl leading-snug text-foreground">
            Nie musisz go namawiać na poważną rozmowę o związku. Część zadań to
            po prostu wspólna zabawa albo jedno lekkie pytanie przy herbacie —
            bez presji i bez psychologicznych analiz.
          </p>
        </div>

        <div className="mx-auto mt-7 max-w-3xl">
          <p className="mb-3 text-center text-xs font-bold uppercase tracking-[0.2em] text-primary">
            Do tego bez zbędnych komplikacji
          </p>
          <ul className="space-y-2">
            {extras.map((e) => (
              <li key={e} className="flex items-start gap-3 leading-snug text-muted">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
                {e}
              </li>
            ))}
          </ul>
        </div>

        <SectionCTA />
      </div>
    </section>
  );
}
