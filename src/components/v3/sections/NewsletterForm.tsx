"use client";

import { useState, type FormEvent } from "react";
import type { NewsletterList } from "@/lib/newsletterLists";

type Status = "idle" | "loading" | "success" | "error";

// Messages de retour, pour les 3 locales réelles du site (fr par défaut).
const MESSAGES: Record<string, { success: string; error: string }> = {
  fr: {
    success: "Merci ! Votre inscription est bien prise en compte.",
    error: "Une erreur est survenue. Réessayez dans un instant.",
  },
  en: {
    success: "Thanks! Your subscription is confirmed.",
    error: "Something went wrong. Please try again in a moment.",
  },
  ar: {
    success: "شكراً! تم تسجيل اشتراكك.",
    error: "حدث خطأ ما. يُرجى المحاولة مرة أخرى بعد قليل.",
  },
};

/**
 * Formulaire newsletter — poste vers /api/newsletter (route serveur qui parle à
 * Brevo). La `locale` est transmise pour être enregistrée comme contexte de
 * langue du contact côté Brevo.
 *
 * Options (pages projet, ex. Learning Hub MENA) : `list` choisit la liste du site
 * (défaut « newsletter »), `messages` remplace les textes de retour, `consent`
 * ajoute une mention sous le champ, `align="start"` cale le bloc à gauche
 * (à droite en arabe) au lieu de le centrer.
 */
export function NewsletterForm({
  locale,
  placeholder,
  cta,
  list,
  messages,
  consent,
  align = "center",
}: {
  locale: string;
  placeholder: string;
  cta: string;
  list?: NewsletterList;
  messages?: { success?: string; error?: string };
  consent?: string;
  align?: "center" | "start";
}) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const base = MESSAGES[locale] ?? MESSAGES.fr;
  const m = {
    success: messages?.success || base.success,
    error: messages?.error || base.error,
  };
  const centered = align === "center";

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (status === "loading") return;
    // Honeypot lu directement dans le DOM (champ non contrôlé) : on capte ce
    // qu'un bot y aurait injecté, même sans passer par React.
    const website =
      (e.currentTarget.elements.namedItem("website") as HTMLInputElement | null)
        ?.value ?? "";
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, locale, website, list }),
      });
      setStatus(res.ok ? "success" : "error");
      if (res.ok) setEmail("");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <p
        role="status"
        className={`mt-8 max-w-md text-sm font-semibold text-teal ${centered ? "mx-auto" : ""}`}
        dir={locale === "ar" ? "rtl" : undefined}
      >
        {m.success}
      </p>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className={`mt-8 flex max-w-md flex-wrap items-center gap-2 ${centered ? "mx-auto justify-center" : "justify-start"}`}
    >
      {/* Honeypot anti-bot : hors écran, ignoré des humains, rempli par les bots. */}
      <input
        type="text"
        name="website"
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute left-[-9999px] top-[-9999px] h-0 w-0 overflow-hidden opacity-0"
      />
      <input
        type="email"
        required
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder={placeholder}
        aria-label={placeholder}
        className="min-w-0 flex-1 rounded-full border border-ink/15 bg-white/90 px-5 py-3 text-sm outline-none backdrop-blur placeholder:text-ink/40 focus:border-ink/40"
      />
      <button
        type="submit"
        disabled={status === "loading"}
        className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-white transition hover:brightness-110 disabled:opacity-60"
      >
        {cta}
      </button>
      {consent && (
        <p className="w-full text-xs leading-relaxed text-ink/55">{consent}</p>
      )}
      {status === "error" && (
        <p role="alert" className="w-full text-sm font-medium text-red">
          {m.error}
        </p>
      )}
    </form>
  );
}
