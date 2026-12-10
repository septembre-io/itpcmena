// Produit le JSON de préremplissage d'une page projet à partir du repli du front.
//   node --experimental-strip-types scripts/projet-seed-json.mjs lancer > scripts/seed/projet-lancer.json
//   node --experimental-strip-types scripts/projet-seed-json.mjs learning-hub-mena > scripts/seed/projet-learning-hub-mena.json
// (Node 22.6 ou plus ; le drapeau n'est plus nécessaire à partir de Node 23.6.)
// Sans argument : lancer (comportement d'origine).
import { lancerContent } from "../src/data/lancer.ts";
import { learningHubContent } from "../src/data/learning-hub-mena.ts";

// Titres des pages WP (liste Pages de l'admin), une par langue.
const PROJETS = {
  lancer: {
    content: lancerContent,
    titles: { fr: "L.A.N.C.E.R.", en: "L.A.N.C.E.R. (EN)", ar: "L.A.N.C.E.R. (AR)" },
  },
  "learning-hub-mena": {
    content: learningHubContent,
    titles: { fr: "Learning Hub MENA", en: "Learning Hub MENA (EN)", ar: "Learning Hub MENA (AR)" },
  },
};

const slug = process.argv[2] ?? "lancer";
const projet = PROJETS[slug];
if (!projet) {
  process.stderr.write(`Projet inconnu : ${slug} (attendu : ${Object.keys(PROJETS).join(", ")})\n`);
  process.exit(1);
}

const out = {
  slug,
  titles: projet.titles,
  content: Object.fromEntries(["fr", "en", "ar"].map((l) => [l, projet.content(l)])),
};
process.stdout.write(JSON.stringify(out, null, 2) + "\n");
