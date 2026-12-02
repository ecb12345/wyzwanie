"use client";

import { useEffect, useState } from "react";

function getChallengeCountdownLabel(): string {
  const now = new Date();
  const warsawParts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Warsaw",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(now);

  const year = Number(warsawParts.find((p) => p.type === "year")?.value);
  const month = Number(warsawParts.find((p) => p.type === "month")?.value);
  const day = Number(warsawParts.find((p) => p.type === "day")?.value);

  const todayUtc = Date.UTC(year, month - 1, day);
  let targetYear = year;
  if (month === 12 && day > 12) {
    targetYear = year + 1;
  }
  const startUtc = Date.UTC(targetYear, 11, 6); // 6 grudnia (0-indexed month 11)
  const diffDays = Math.round((startUtc - todayUtc) / (1000 * 60 * 60 * 24));

  if (diffDays > 1) {
    return `Start za ${diffDays} dni`;
  }
  if (diffDays === 1) {
    return "Start już jutro";
  }
  if (diffDays === 0) {
    return "Startujemy dzisiaj";
  }
  return "Wyzwanie trwa · 6–12 grudnia";
}

export default function Countdown({ className = "" }: { className?: string }) {
  const [label, setLabel] = useState<string>("Start 6 grudnia");

  useEffect(() => {
    setLabel(getChallengeCountdownLabel());
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-primary px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-white shadow-sm ${className}`}
    >
      <span
        className="h-1.5 w-1.5 rounded-full bg-[#FDF9F2]"
        aria-hidden="true"
      />
      {label}
    </span>
  );
}
