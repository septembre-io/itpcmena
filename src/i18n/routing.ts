import { defineRouting } from "next-intl/routing";

export const routing = defineRouting({
  locales: ["fr", "en", "ar"],
  defaultLocale: "fr",
  // Pas d'en-tête HTTP Link hreflang : next-intl y déclarait le même chemin dans
  // les trois langues (faux pour les articles, slugs propres à chaque langue,
  // réponses en 308) et un x-default sans préfixe (308 vers /fr). Les hreflang
  // sont déclarés dans le sitemap (src/app/sitemap.ts).
  alternateLinks: false,
});
