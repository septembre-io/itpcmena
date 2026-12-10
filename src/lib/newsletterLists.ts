// Listes d'inscription proposées par le site (formulaires → /api/newsletter).
// Fichier sans dépendance serveur : importable côté client. La correspondance
// avec les listes Brevo (identifiants, double opt-in) est dans src/lib/brevo.ts.

export const NEWSLETTER_LISTS = ["newsletter", "learning-hub"] as const;

export type NewsletterList = (typeof NEWSLETTER_LISTS)[number];

export const isNewsletterList = (v: unknown): v is NewsletterList =>
  typeof v === "string" && (NEWSLETTER_LISTS as readonly string[]).includes(v);
