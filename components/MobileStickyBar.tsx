"use client";

import { useEffect, useState } from "react";
import { useSignupModal } from "@/components/SignupModalContext";

export default function MobileStickyBar() {
  const { openModal, isOpen } = useSignupModal();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroForm = document.getElementById("hero-form");
    const bottomSignup = document.getElementById("zapisy");

    const inView = {
      hero: true,
      bottom: false,
    };

    const updateVisibility = () => {
      setVisible(!inView.hero && !inView.bottom);
    };

    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.target.id === "hero-form") {
            inView.hero = entry.isIntersecting;
          } else if (entry.target.id === "zapisy") {
            inView.bottom = entry.isIntersecting;
          }
        }
        updateVisibility();
      },
      { threshold: 0.1 },
    );

    if (heroForm) observer.observe(heroForm);
    if (bottomSignup) observer.observe(bottomSignup);

    return () => observer.disconnect();
  }, []);

  if (!visible || isOpen) {
    return null;
  }

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-black/10 bg-[#FDF9F2]/95 px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-10px_28px_-14px_rgba(28,28,24,0.28)] backdrop-blur-md md:hidden">
      <button
        type="button"
        onClick={openModal}
        className="flex w-full items-center justify-center rounded-full bg-primary px-6 py-3.5 text-xs font-extrabold uppercase tracking-[0.16em] text-white shadow-cta transition active:scale-[0.99]"
      >
        Dołączam – start 6.12
      </button>
    </div>
  );
}
