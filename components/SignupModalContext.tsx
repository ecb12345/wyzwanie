"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react";
import { X } from "lucide-react";
import Countdown from "@/components/Countdown";
import SignupForm from "@/components/SignupForm";

interface SignupModalContextValue {
  openModal: () => void;
  closeModal: () => void;
  isOpen: boolean;
}

const SignupModalContext = createContext<SignupModalContextValue | null>(null);

export function useSignupModal() {
  const ctx = useContext(SignupModalContext);
  if (!ctx) {
    throw new Error("useSignupModal must be used inside SignupModalProvider");
  }
  return ctx;
}

export function SignupModalProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isOpen, setIsOpen] = useState(false);

  const openModal = useCallback(() => setIsOpen(true), []);
  const closeModal = useCallback(() => setIsOpen(false), []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <SignupModalContext.Provider value={{ openModal, closeModal, isOpen }}>
      {children}

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="signup-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-md rounded-3xl bg-[#FDF9F2] p-6 shadow-2xl md:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Zamknij okno zapisu"
              className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full text-muted transition hover:bg-black/5 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <X className="h-5 w-5" aria-hidden />
            </button>

            <div className="mb-3">
              <Countdown />
            </div>

            <span id="signup-modal-title" className="sr-only">
              Zapis na bezpłatne wyzwanie Fajniejszy związek przed świętami
            </span>

            <SignupForm variant="modal" autoFocusEmail />
          </div>
        </div>
      )}
    </SignupModalContext.Provider>
  );
}

export function OpenSignupButton({
  children = "Dołączam do bezpłatnego wyzwania",
  className = "btn-cta",
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  const { openModal } = useSignupModal();

  return (
    <button type="button" onClick={openModal} className={className}>
      {children}
    </button>
  );
}

export function SectionCTA({
  buttonText = "Dołączam do bezpłatnego wyzwania",
  caption = "Bezpłatnie · Startujemy w niedzielę 6 grudnia · Zapisy do soboty",
}: {
  buttonText?: string;
  caption?: string;
}) {
  return (
    <div className="mt-8 flex flex-col items-center text-center">
      <OpenSignupButton>{buttonText}</OpenSignupButton>
      <p className="mt-2.5 text-xs font-medium text-muted">{caption}</p>
    </div>
  );
}
