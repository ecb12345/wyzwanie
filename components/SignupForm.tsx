"use client";

import { FormEvent, useId, useState } from "react";
import { CheckCircle2, Loader2 } from "lucide-react";

const MAILERLITE_SUBSCRIBE_URL =
  "https://assets.mailerlite.com/jsonp/2343740/forms/203831141110646146/subscribe";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function generateGuid(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

interface MailerLiteResponse {
  success?: boolean;
  errors?: {
    fields?: {
      email?: string[];
    };
  };
}

function submitViaJsonp(url: string): Promise<MailerLiteResponse> {
  return new Promise((resolve, reject) => {
    const win = window as unknown as Record<string, unknown>;
    const previousCb = win.mlWebformSubmitted;
    const script = document.createElement("script");
    let settled = false;

    const cleanup = () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script);
      }
      if (previousCb === undefined) {
        delete win.mlWebformSubmitted;
      } else {
        win.mlWebformSubmitted = previousCb;
      }
    };

    const timer = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        cleanup();
        reject(new Error("timeout"));
      }
    }, 12000);

    win.mlWebformSubmitted = (data: MailerLiteResponse) => {
      if (!settled) {
        settled = true;
        window.clearTimeout(timer);
        cleanup();
        resolve(data);
      }
    };

    script.onerror = () => {
      if (!settled) {
        settled = true;
        window.clearTimeout(timer);
        cleanup();
        reject(new Error("jsonp_error"));
      }
    };

    script.src = `${url}&callback=mlWebformSubmitted`;
    script.async = true;
    document.head.appendChild(script);
  });
}

async function submitToMailerLite(email: string): Promise<MailerLiteResponse> {
  const params = new URLSearchParams({
    "fields[email]": email,
    "ml-submit": "1",
    anticsrf: "true",
    ajax: "1",
    guid: generateGuid(),
  });

  const url = `${MAILERLITE_SUBSCRIBE_URL}?${params.toString()}`;

  try {
    const response = await fetch(url, {
      method: "GET",
      headers: { Accept: "application/json" },
    });
    const text = await response.text();
    const cleaned = text
      .trim()
      .replace(/^\/\*\*\/mlWebformSubmitted\(/, "")
      .replace(/\);?$/, "");
    return JSON.parse(cleaned) as MailerLiteResponse;
  } catch {
    return submitViaJsonp(url);
  }
}

export interface SignupFormProps {
  variant?: "hero" | "modal" | "card";
  autoFocusEmail?: boolean;
  onSuccess?: () => void;
  showSocialProof?: boolean;
}

export default function SignupForm({
  variant = "card",
  autoFocusEmail = false,
  onSuccess,
  showSocialProof = false,
}: SignupFormProps) {
  const uid = useId();
  const emailId = `${uid}-email`;
  const consentId = `${uid}-consent`;

  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedEmail = email.trim();

    if (!trimmedEmail || !EMAIL_REGEX.test(trimmedEmail)) {
      setErrorMsg("Wpisz poprawny adres e-mail, abym mogła wysłać Ci ćwiczenia.");
      setStatus("error");
      return;
    }

    if (!consent) {
      setErrorMsg("Zaznacz zgodę, abym mogła wysłać Ci zadania z wyzwania.");
      setStatus("error");
      return;
    }

    setStatus("submitting");
    setErrorMsg(null);

    try {
      const result = await submitToMailerLite(trimmedEmail);
      if (result.success) {
        setStatus("success");
        onSuccess?.();
      } else {
        const emailErr = result.errors?.fields?.email?.[0];
        setErrorMsg(
          emailErr
            ? "Sprawdź proszę adres e-mail — wygląda na niepoprawny."
            : "Coś poszło nie tak. Spróbuj ponownie za chwilę.",
        );
        setStatus("error");
      }
    } catch {
      setErrorMsg("Nie udało się wysłać formularza. Sprawdź połączenie i spróbuj ponownie.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-2xl bg-[#FDF9F2] p-6 text-foreground shadow-card md:p-7"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-primary" aria-hidden />
          <div>
            <h3 className="font-heading text-2xl leading-tight text-foreground">
              Dziękuję! Prawie gotowe
            </h3>
            <p className="mt-2 text-sm leading-snug text-muted md:text-base">
              Zajrzyj teraz do swojej skrzynki i kliknij link w mailu ode mnie,
              żeby potwierdzić zapis. Pierwsze ćwiczenie dostaniesz 6 grudnia.
            </p>
            <p className="mt-2.5 rounded-xl bg-surface-low px-3.5 py-2.5 text-xs leading-snug text-foreground md:text-sm">
              <strong>Nie widzisz maila? Sprawdź spam i zakładkę Oferty.</strong>{" "}
              Mail przychodzi od Eli Cwynar-Budzińskiej (biuro@elacb.pl).
            </p>
          </div>
        </div>
      </div>
    );
  }

  const wrapperClasses =
    variant === "modal"
      ? "text-foreground"
      : "rounded-2xl bg-[#FDF9F2] p-5 text-foreground shadow-card md:p-7";

  return (
    <div className={wrapperClasses}>
      {variant !== "hero" && (
        <div className="mb-4">
          <h3 className="font-heading text-2xl leading-tight text-foreground md:text-[1.7rem]">
            Zapisz się na bezpłatne wyzwanie
          </h3>
          <p className="mt-1 text-sm leading-snug text-muted">
            Zadania zajmują 15 minut dziennie i przychodzą prosto na Twojego maila.
          </p>
        </div>
      )}

      {variant === "hero" && (
        <div className="mb-3.5">
          <p className="font-heading text-xl leading-tight text-foreground md:text-2xl">
            Dołącz bezpłatnie — pierwsze ćwiczenie 6 grudnia
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-3">
        <div>
          <label htmlFor={emailId} className="sr-only">
            Twój adres e-mail
          </label>
          <input
            id={emailId}
            name="fields[email]"
            type="email"
            autoComplete="email"
            inputMode="email"
            autoFocus={autoFocusEmail}
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") {
                setErrorMsg(null);
                setStatus("idle");
              }
            }}
            placeholder="Wpisz swój adres e-mail"
            aria-invalid={status === "error" && !EMAIL_REGEX.test(email.trim())}
            className="w-full rounded-xl border border-black/15 bg-white px-4 py-3.5 text-base text-foreground placeholder:text-muted/65 transition focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/25"
          />
        </div>

        <label
          htmlFor={consentId}
          className="flex cursor-pointer items-start gap-2.5 text-left text-xs leading-snug text-muted"
        >
          <input
            id={consentId}
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              setConsent(e.target.checked);
              if (status === "error") {
                setErrorMsg(null);
                setStatus("idle");
              }
            }}
            className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer rounded border-black/25 accent-primary focus:ring-2 focus:ring-primary/30"
          />
          <span>
            Wyślę Ci zadania z wyzwania i czasem newsletter. Wypiszesz się jednym
            kliknięciem.
          </span>
        </label>

        {errorMsg && (
          <p role="alert" className="text-xs font-semibold text-primary-deep">
            {errorMsg}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 text-xs font-extrabold uppercase tracking-[0.16em] text-white shadow-cta transition duration-200 hover:-translate-y-0.5 hover:bg-primary-hover focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-75"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
              Zapisuję…
            </>
          ) : (
            "Dołączam do wyzwania"
          )}
        </button>

        <p className="text-center text-xs font-semibold leading-snug text-foreground">
          Startujemy w niedzielę 6 grudnia. Zapisy przyjmuję do soboty.
        </p>

        {showSocialProof && (
          <div className="border-t border-black/10 pt-3 text-center">
            <p className="text-xs font-semibold text-primary">
              Prawie 50 osób z poprzedniej edycji czeka na kolejną.
            </p>
            <p className="mt-1 font-heading text-[15px] italic leading-snug text-foreground">
              „Dowiedziałam się o partnerze czegoś nowego po tylu latach”
            </p>
          </div>
        )}
      </form>
    </div>
  );
}
