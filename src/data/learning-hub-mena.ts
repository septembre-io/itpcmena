// Learning Hub MENA (Fonds mondial, GC8) : contenu de REPLI de la page
// /{locale}/programmes/learning-hub-mena. Le contenu en ligne se modifie dans
// WordPress (page « Learning Hub MENA », modèle « Page projet (site) », mu-plugin
// scripts/itpc-projets.php) ; src/lib/projet.ts fusionne champ par champ.
//
// Source : article 02 de la lettre trimestrielle n° 0 (décembre 2026), texte FR
// repris tel quel. EN et AR : propositions de traduction du 10/12/2026, à faire
// valider par ITPC MENA (l'arabe en priorité). Repères du bandeau, titre du
// contexte et bloc contact : ajouts de mise en page, à valider aussi.
// Le formulaire inscrit à la liste « learning-hub » (double opt-in, voir
// src/lib/brevo.ts). Sert aussi au préremplissage des pages WP
// (scripts/projet-seed-json.mjs learning-hub-mena).
// Arabe : les périodes s'écrivent avec un trait d'union simple (2027-2029). Avec un
// tiret demi-cadratin, l'algorithme bidirectionnel inverse les deux années.

import type { Locale, ProjetFallback } from "@/lib/projet";

type T = Record<Locale, string>;

const CONTACT_HREF = "mailto:contact@itpcmena.org?subject=Learning%20Hub%20MENA";

const HUB = {
  meta: {
    title: {
      fr: "Learning Hub MENA du Fonds mondial — ITPC MENA",
      en: "MENA Learning Hub of the Global Fund — ITPC MENA",
      ar: "مركز التعلّم الإقليمي للصندوق العالمي — ITPC MENA",
    },
    description: {
      fr: "ITPC-MENA héberge à partir de janvier 2027 le Learning Hub régional du Fonds mondial pour le Moyen-Orient et l'Afrique du Nord. Inscription à la lettre mensuelle.",
      en: "From January 2027, ITPC-MENA hosts the Global Fund's regional Learning Hub for the Middle East and North Africa. Sign up for its monthly newsletter.",
      ar: "تستضيف ITPC-MENA اعتبارًا من يناير/كانون الثاني 2027 مركز التعلّم الإقليمي للصندوق العالمي لمنطقة الشرق الأوسط وشمال أفريقيا. اشتركوا في نشرته الشهرية.",
    },
  },
  shortName: {
    fr: "Learning Hub MENA",
    en: "MENA Learning Hub",
    ar: "مركز التعلّم الإقليمي",
  },
  hero: {
    eyebrow: {
      fr: "Coopération régionale / 2027–2029",
      en: "Regional cooperation / 2027–2029",
      ar: "التعاون الإقليمي / 2027-2029",
    },
    title: {
      fr: "Learning Hub MENA",
      en: "MENA Learning Hub",
      ar: "مركز التعلّم الإقليمي لمنطقة الشرق الأوسط وشمال أفريقيا",
    },
    lede: {
      fr: "À partir de janvier 2027, ITPC-MENA reprendra l'hébergement du Learning Hub régional du Fonds mondial pour le Moyen-Orient et l'Afrique du Nord, pour toute la durée du huitième cycle de subvention (GC8).",
      en: "From January 2027, ITPC-MENA will once again host the Global Fund's regional Learning Hub for the Middle East and North Africa, for the entire eighth grant cycle (GC8).",
      ar: "اعتبارًا من يناير/كانون الثاني 2027، تستأنف ITPC-MENA استضافة مركز التعلّم الإقليمي التابع للصندوق العالمي لمنطقة الشرق الأوسط وشمال أفريقيا، طوال مدة دورة المنح الثامنة (GC8).",
    },
    facts: [
      {
        label: { fr: "Hébergement", en: "Host", ar: "الاستضافة" },
        value: { fr: "ITPC-MENA", en: "ITPC-MENA", ar: "ITPC-MENA" },
      },
      {
        label: { fr: "Cadre", en: "Framework", ar: "الإطار" },
        value: {
          fr: "Fonds mondial, 8e cycle de subvention (GC8)",
          en: "Global Fund, eighth grant cycle (GC8)",
          ar: "الصندوق العالمي، دورة المنح الثامنة (GC8)",
        },
      },
      {
        label: { fr: "Période", en: "Period", ar: "الفترة" },
        value: { fr: "2027–2029", en: "2027–2029", ar: "2027-2029" },
      },
      {
        label: { fr: "Thèmes", en: "Focus", ar: "المجالات" },
        value: {
          fr: "VIH, tuberculose, paludisme",
          en: "HIV, tuberculosis, malaria",
          ar: "فيروس نقص المناعة البشرية، السل، الملاريا",
        },
      },
    ],
  },
  context: {
    tag: { fr: "Le Hub", en: "The Hub", ar: "المركز" },
    title: {
      fr: "Historique et priorités",
      en: "Background and priorities",
      ar: "الخلفية والأولويات",
    },
    paragraphs: [
      {
        fr: "Après trois cycles durant lesquels ITPC-MENA a accueilli le Hub, MENAHRA et MENA Rosa en ont assuré la coordination au cours du septième cycle (GC7). Nous les remercions pour le travail mené avec les réseaux de la région et souhaitons poursuivre cette collaboration.",
        en: "After three cycles during which ITPC-MENA hosted the Hub, MENAHRA and MENA Rosa coordinated it during the seventh cycle (GC7). We thank them for their work with the region's networks and look forward to continuing this collaboration.",
        ar: "بعد ثلاث دورات استضافت خلالها ITPC-MENA المركز، تولّت MENAHRA وMENA Rosa تنسيقه خلال دورة المنح السابعة (GC7). نشكرهما على العمل الذي أُنجز مع شبكات المنطقة، ونتطلّع إلى مواصلة هذا التعاون.",
      },
      {
        fr: "Dès janvier, nous inviterons les organisations engagées dans la lutte contre le VIH, la tuberculose et le paludisme à définir ensemble les priorités du Hub. Comment intervenir dans les arbitrages budgétaires nationaux ? Comment obtenir que les ruptures de stock documentées par les communautés soient prises en compte lors des prochains achats ?",
        en: "From January, we will invite organisations working on HIV, tuberculosis and malaria to set the Hub's priorities together. How can we weigh in on national budget decisions? How can we make sure that stock-outs documented by communities are taken into account in future procurement?",
        ar: "ابتداءً من يناير/كانون الثاني، سندعو المنظمات العاملة في مكافحة فيروس نقص المناعة البشرية والسل والملاريا إلى تحديد أولويات المركز معًا. كيف يمكن التأثير في قرارات توزيع الموازنات الوطنية؟ وكيف نضمن أن تؤخذ حالات نفاد المخزون التي توثّقها المجتمعات بعين الاعتبار في عمليات الشراء المقبلة؟",
      },
    ],
  },
  subscribe: {
    tag: { fr: "Lettre mensuelle", en: "Monthly newsletter", ar: "النشرة الشهرية" },
    title: {
      fr: "Recevoir la lettre du Learning Hub",
      en: "Get the Learning Hub newsletter",
      ar: "تلقَّ النشرة الشهرية لمركز التعلّم",
    },
    body: {
      fr: "Le Learning Hub MENA lancera en janvier sa propre lettre mensuelle. Vous y trouverez les consultations régionales, les appels à participation et les ressources proposées par les réseaux.",
      en: "The MENA Learning Hub will launch its own monthly newsletter in January. It will feature regional consultations, calls for participation and resources shared by the networks.",
      ar: "سيُطلق مركز التعلّم الإقليمي نشرته الشهرية الخاصة في يناير/كانون الثاني. ستجدون فيها المشاورات الإقليمية، والدعوات إلى المشاركة، والموارد التي تقترحها الشبكات.",
    },
    placeholder: {
      fr: "Votre adresse e-mail",
      en: "Your email address",
      ar: "بريدك الإلكتروني",
    },
    cta: { fr: "Je m'inscris", en: "Subscribe", ar: "اشترك" },
    consent: {
      fr: "En vous inscrivant, vous acceptez de recevoir la lettre mensuelle du Learning Hub MENA. Un e-mail vous sera envoyé pour confirmer votre inscription. Vous pourrez vous désinscrire à tout moment.",
      en: "By subscribing, you agree to receive the MENA Learning Hub monthly newsletter. We will send you an email to confirm your subscription. You can unsubscribe at any time.",
      ar: "باشتراكك، توافق على تلقّي النشرة الشهرية لمركز التعلّم الإقليمي. سنرسل إليك رسالة إلكترونية لتأكيد اشتراكك، ويمكنك إلغاء الاشتراك في أي وقت.",
    },
    success: {
      fr: "Merci ! Un e-mail de confirmation vient de vous être envoyé.",
      en: "Thank you! We have just sent you a confirmation email.",
      ar: "شكرًا! أرسلنا إليك للتوّ رسالة لتأكيد اشتراكك.",
    },
    error: {
      fr: "L'inscription n'a pas pu être enregistrée. Vérifiez votre adresse ou réessayez dans quelques minutes.",
      en: "Your subscription could not be saved. Please check your address or try again in a few minutes.",
      ar: "تعذّر تسجيل اشتراكك. يُرجى التحقق من عنوانك أو المحاولة مجددًا بعد بضع دقائق.",
    },
    confirmed: {
      fr: "Merci, votre inscription est confirmée. Vous recevrez la prochaine lettre du Learning Hub MENA.",
      en: "Thank you, your subscription is confirmed. You will receive the next MENA Learning Hub newsletter.",
      ar: "شكرًا، تم تأكيد اشتراكك. ستصلك النشرة القادمة لمركز التعلّم الإقليمي.",
    },
  },
  contact: {
    title: {
      fr: "Une question sur le Learning Hub ?",
      en: "A question about the Learning Hub?",
      ar: "سؤال حول مركز التعلّم الإقليمي؟",
    },
    body: {
      fr: "Pour participer à la définition des priorités du Hub ou pour toute question, écrivez-nous à contact@itpcmena.org.",
      en: "To take part in setting the Hub's priorities, or for any question, write to us at contact@itpcmena.org.",
      ar: "للمشاركة في تحديد أولويات المركز أو لأي سؤال، راسلونا على العنوان contact@itpcmena.org.",
    },
    cta: { fr: "Nous écrire", en: "Write to us", ar: "راسلونا" },
  },
};

export function learningHubContent(loc: Locale): ProjetFallback {
  const d = HUB;
  const t = (v: T) => v[loc];
  return {
    meta: { title: t(d.meta.title), description: t(d.meta.description) },
    shortName: t(d.shortName),
    hero: {
      eyebrow: t(d.hero.eyebrow),
      title: t(d.hero.title),
      lede: t(d.hero.lede),
      facts: d.hero.facts.map((f) => ({ label: t(f.label), value: t(f.value) })),
    },
    context: {
      tag: t(d.context.tag),
      title: t(d.context.title),
      paragraphs: d.context.paragraphs.map(t),
    },
    targets: { tag: "", items: [] },
    approach: { tag: "", title: "", intro: "", steps: [], pillars: [] },
    governance: { tag: "", title: "", paragraphs: [] },
    milestones: { tag: "", title: "", items: [] },
    productions: { tag: "", title: "", intro: "", items: [] },
    learnings: { tag: "", title: "", source: "", items: [] },
    partners: { tag: "", items: [] },
    contact: {
      title: t(d.contact.title),
      body: t(d.contact.body),
      cta: t(d.contact.cta),
      href: CONTACT_HREF,
      injectionPrompt: "",
      injectionLink: "",
      injectionHref: "",
    },
    subscribe: {
      list: "learning-hub",
      tag: t(d.subscribe.tag),
      title: t(d.subscribe.title),
      body: t(d.subscribe.body),
      placeholder: t(d.subscribe.placeholder),
      cta: t(d.subscribe.cta),
      consent: t(d.subscribe.consent),
      success: t(d.subscribe.success),
      error: t(d.subscribe.error),
      confirmed: t(d.subscribe.confirmed),
    },
  };
}
