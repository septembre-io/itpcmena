import type { PostLang } from "./wordpress";
import type { NewsletterList } from "./newsletterLists";
import { SITE_URL } from "./seo";

const BREVO_CONTACTS_API = "https://api.brevo.com/v3/contacts";
const BREVO_DOI_API = "https://api.brevo.com/v3/contacts/doubleOptinConfirmation";

export type BrevoResult =
  | { ok: true; created: boolean }
  | { ok: false; reason: "config" | "brevo"; status?: number };

/**
 * Inscrit (ou met à jour) un contact dans Brevo, avec la langue de l'inscription
 * stockée dans un attribut de contact — c'est le « contexte de langue » demandé.
 *
 * `updateEnabled: true` fait qu'une ré-inscription MET À JOUR le contact (et sa
 * langue) au lieu d'échouer avec « Contact already exist ».
 *
 * Config via variables d'environnement (serveur only, jamais exposées au client) :
 *   BREVO_API_KEY        clé API v3
 *   BREVO_LIST_ID        id numérique de la liste newsletter
 *   BREVO_LANG_ATTRIBUTE nom de l'attribut langue (défaut « LANG ») — doit
 *                        exister côté Brevo (Contacts → Paramètres → Attributs).
 */
export async function subscribeToBrevo(
  email: string,
  locale: PostLang
): Promise<BrevoResult> {
  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env.BREVO_LIST_ID);
  const langAttr = process.env.BREVO_LANG_ATTRIBUTE || "LANG";

  if (!apiKey || !listId) return { ok: false, reason: "config" };

  try {
    const res = await fetch(BREVO_CONTACTS_API, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        email,
        attributes: { [langAttr]: locale },
        listIds: [listId],
        updateEnabled: true,
      }),
      cache: "no-store",
    });

    // 201 = contact créé, 204 = contact existant mis à jour (updateEnabled)
    if (res.status === 201) return { ok: true, created: true };
    if (res.status === 204) return { ok: true, created: false };
    // Remonte le détail de l'erreur Brevo dans les logs serveur (jamais au client).
    const detail = await res.text().catch(() => "");
    console.error(`[brevo] échec ${res.status}: ${detail}`);
    return { ok: false, reason: "brevo", status: res.status };
  } catch (err) {
    console.error("[brevo] requête échouée:", err);
    return { ok: false, reason: "brevo" };
  }
}

// ---------------------------------------------------------------------------
// Listes du site → listes Brevo
//
// « newsletter »   : lettre générale, inscription directe (subscribeToBrevo,
//                    formulaire de l'accueil). Variable BREVO_LIST_ID.
// « learning-hub » : lettre mensuelle du Learning Hub MENA, en DOUBLE OPT-IN :
//                    Brevo envoie un e-mail de confirmation et n'ajoute le
//                    contact à la liste qu'après le clic.
//   BREVO_LIST_ID_LEARNING_HUB       id numérique de la liste « Learning Hub MENA »
//   BREVO_DOI_TEMPLATE_LEARNING_HUB  modèle(s) de confirmation : un id pour toutes
//                                    les langues (« 41 ») ou un id par langue
//                                    (« fr:41,en:42,ar:43 »). Modèle transactionnel
//                                    ACTIF, étiquette « optin », bouton pointant
//                                    vers {{ params.DOIurl }}.
// Après le clic, retour sur la page du Hub, ancre #inscription-confirmee.
// Sans modèle de confirmation, l'inscription échoue (erreur « config ») : on
// n'inscrit jamais quelqu'un sans confirmation sur une liste prévue en double opt-in.
// ---------------------------------------------------------------------------

interface ListConfig {
  listEnv: string;
  /** Présent = double opt-in. */
  doi?: { templatesEnv: string; redirect: (locale: PostLang) => string };
}

const LIST_CONFIG: Record<NewsletterList, ListConfig> = {
  newsletter: { listEnv: "BREVO_LIST_ID" },
  "learning-hub": {
    listEnv: "BREVO_LIST_ID_LEARNING_HUB",
    doi: {
      templatesEnv: "BREVO_DOI_TEMPLATE_LEARNING_HUB",
      redirect: (locale) =>
        `${SITE_URL}/${locale}/programmes/learning-hub-mena#inscription-confirmee`,
    },
  },
};

/** « 41 » → 41 pour toutes les langues ; « fr:41,en:42,ar:43 » → id de la langue. */
function doiTemplateId(raw: string | undefined, locale: PostLang): number {
  if (!raw) return 0;
  if (!raw.includes(":")) return Number(raw.trim()) || 0;
  const map = Object.fromEntries(
    raw.split(",").map((pair) => {
      const [k, v] = pair.split(":");
      return [(k ?? "").trim(), Number((v ?? "").trim()) || 0];
    })
  );
  return map[locale] || map.fr || 0;
}

/** Inscription à une liste du site (simple ou double opt-in selon la liste). */
export async function subscribeToList(
  email: string,
  locale: PostLang,
  list: NewsletterList
): Promise<BrevoResult> {
  const cfg = LIST_CONFIG[list];
  // Seule la lettre générale est en inscription directe (BREVO_LIST_ID).
  if (!cfg.doi) return subscribeToBrevo(email, locale);

  const apiKey = process.env.BREVO_API_KEY;
  const listId = Number(process.env[cfg.listEnv]);
  const templateId = doiTemplateId(process.env[cfg.doi.templatesEnv], locale);
  const langAttr = process.env.BREVO_LANG_ATTRIBUTE || "LANG";

  if (!apiKey || !listId || !templateId) {
    console.error(`[brevo] configuration incomplète pour la liste « ${list} »`);
    return { ok: false, reason: "config" };
  }

  try {
    const res = await fetch(BREVO_DOI_API, {
      method: "POST",
      headers: {
        "api-key": apiKey,
        "content-type": "application/json",
        accept: "application/json",
      },
      body: JSON.stringify({
        email,
        attributes: { [langAttr]: locale },
        includeListIds: [listId],
        templateId,
        redirectionUrl: cfg.doi.redirect(locale),
      }),
      cache: "no-store",
    });

    // 201 = e-mail de confirmation envoyé ; 204 = contact déjà connu, mis à jour
    if (res.status === 201) return { ok: true, created: true };
    if (res.status === 204) return { ok: true, created: false };
    const detail = await res.text().catch(() => "");
    console.error(`[brevo] double opt-in « ${list} » : échec ${res.status}: ${detail}`);
    return { ok: false, reason: "brevo", status: res.status };
  } catch (err) {
    console.error("[brevo] requête double opt-in échouée:", err);
    return { ok: false, reason: "brevo" };
  }
}
