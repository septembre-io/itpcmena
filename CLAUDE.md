# ITPC-MENA — Next.js Front-End

Projet Next.js headless connecté au WordPress live sur https://itpcmena.org.  
Design de référence : `index-v7-radiant.html` dans le dossier `claude/Projects/dev web/itpc/`.

## Stack

- **Next.js 16** (16.4.6, Turbopack) — App Router, TypeScript
- **Tailwind CSS v4**
- **next-intl** — i18n FR/EN/AR avec support RTL
- **WordPress REST API** — source de données (posts, médias)
- **next/font/local** — Plus Jakarta Sans et Newsreader auto-hébergées dans `src/fonts/` (aucun appel à Google Fonts au build, voir `src/fonts/README.md`)
- **next/image** — optimisation images depuis `itpcmena.org` et `i0.wp.com`

## Design system

```ts
colors: { ink: '#0B0F0E', red: '#C1272D', teal: '#0E9F76', cream: '#F7F6F2' }
fontFamily: { sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'] }
borderRadius: { '4xl': '2rem', '5xl': '2.75rem' }
```

## Locales

`['fr', 'en', 'ar']` — défaut `fr` — arabe en `dir="rtl"`

## Variables d'environnement

```
NEXT_PUBLIC_WP_URL=https://itpcmena.org
NEXT_PUBLIC_SITE_URL=https://[à-définir]
```

## Structure cible

```
src/
  app/[locale]/
    layout.tsx       # html dir, fonts, providers
    page.tsx         # Home (Server Component)
    actualites/
      page.tsx
      [slug]/page.tsx
    programmes/
      [slug]/page.tsx
  components/
    layout/   Navbar.tsx  Footer.tsx
    sections/ Hero.tsx  LogoCloud.tsx  About.tsx  Programmes.tsx  News.tsx  ResourcesCTA.tsx
    ui/       RadiantMesh.tsx  RevealWrapper.tsx  CountUp.tsx
  lib/
    wordpress.ts     # getPosts, getPost, getMedia + types WPPost
    utils.ts
  messages/  fr.json  en.json  ar.json
  middleware.ts
```

## Phases

Voir `claude/Projects/dev web/itpc/plan.md` pour le détail complet.

- **Phase 1** — Scaffold + design system + i18n skeleton
- **Phase 2** — Composants statiques pixel-perfect vs v7-Radiant
- **Phase 3** — Connexion WP REST (news, posts, médias)
- **Phase 4** — i18n complet + RTL arabe
- **Phase 5** — Polish, meta, déploiement

## Pour déclencher le scaffold

Depuis Cowork, avec ce repo ouvert dans le dossier connecté :

> "Scaffold la Phase 1 du projet itpcmena selon le CLAUDE.md"

Claude exécutera : `create-next-app`, config Tailwind, next-intl, composants UI de base.

## i18n des libellés UI (header / footer)

Deux sources distinctes, à ne pas confondre :

0. **Point d'entrée unique du header** : toutes les pages appellent
   `getHeaderMenu(locale)` (`src/lib/menu.ts`) = menu WP prioritaire + repli
   localisé. Ne pas recréer de liste de liens en dur dans une page.
   Aucun menu n'est assigné à l'emplacement `v3-header` côté WP à ce jour :
   c'est donc `getHeaderFallback` qui est servi, où « À propos » est un parent
   avec les entrées « Mission » (ancre `#apropos`) et « L'équipe » (`/equipe`).

1. **Menus de navigation** (colonne « Navigation » du footer, liens du header) →
   gérés dans **WordPress** (Apparence → Menus, un menu par langue via Polylang),
   servis par l'endpoint mu-plugin `GET /wp-json/itpc/v1/menu?location=v3-header|v3-footer&lang={locale}`.
   Repli localisé en cas d'échec : `getHeaderFallback` / `getFooterFallback` dans `src/lib/menu.ts`.
2. **Tous les autres libellés fixes** (description de marque, titres de colonnes,
   liens « Nous rejoindre », copyright…) → **next-intl**, fichiers `messages/{fr,en,ar}.json`.
   Le footer utilise le namespace `"footer"` via `getTranslations({ locale, namespace: "footer" })`
   dans `src/components/v3/layout/Footer.tsx` (composant serveur async, prop `locale` obligatoire
   à chaque point d'appel, `dir="rtl"` auto en arabe).

Pour modifier une traduction du footer : éditer la clé correspondante dans
`messages/en.json` / `messages/ar.json` (source FR : `messages/fr.json`).
Clés : `description`, `nav`, `join`, `joinPartners`, `joinInvolved`, `joinCalls`,
`contact`, `contactPrompt`, `address` (adresse postale, colonne Contact), `registration`
(ICU, `{number}` = `REGISTRATION_NUMBER` dans `Footer.tsx`, « Gueliz 04/15 »), `rights`
(l'année du © est calculée dans le code), `location`. L'adresse figure aussi dans
`organizationSchema()` (`src/lib/seo.ts`). Adresse arabe : proposition non validée (19/11/2026).

Les traductions du bloc marque + « Nous rejoindre » sont **validées par le client
(juillet 2026)** : description trilingue (« La Coalition Internationale pour la
Préparation au Traitement » / « The International Treatment Preparedness Coalition » /
« الائتلاف العالمي للاستعداد للعلاج »), EN « Calls for tenders », AR « انضموا إلينا ».
Les autres clés (`nav`, `contact`, `contactPrompt`, `rights`, `location`) restent
des propositions de Claude non soumises au client.
⚠️ Les liens « S'impliquer » et « Appels d'offres » du bloc « Nous rejoindre »
pointent encore vers `https://itpcmena.org/` (placeholders à remplacer).

## Blocs WordPress rendus côté front

Le front ne charge pas `wp-block-library.css` : **un bloc Gutenberg sort non
stylé** si sa mise en page n'est pas définie dans `src/app/globals.css`
(section « Blocs WordPress », portée `.article-body`). Sont couverts :
`wp-block-media-text` (grille responsive + RTL) et `wp-block-columns`.

Fiches équipe : `buildTeamCards()` (`src/lib/content.ts`) reconnaît le motif
éditorial « photo → nom — fonction → bio » et le reformate en cartes
`.equipe-membre`, appliqué uniquement sur la route `/equipe`. Un bloc « Média et
texte » portant la classe `equipe-membre` donne le même rendu. La transformation
se désactive d'elle-même si elle ne reconnaît pas le contenu.
Voir `docs/wp-equipe/README.md`.

Route `/equipe` → page WP « L'ÉQUIPE » (slug FR `lequipe`, traductions Polylang).
`WpPageView` applique `fixUploadHosts` au contenu : sans ça les images
pointant sur l'apex `itpcmena.org` renvoient un 308 vers le front (aout.app) et cassent.

## Points d'attention

- Images WP : autoriser les domaines `itpcmena.org` et `i0.wp.com` dans `next.config.ts`
- CORS : vérifier les headers WP pour le domaine front
- Polylang : actif sur itpcmena.org — toujours passer `?lang={locale}` sur les endpoints REST `/wp/v2/posts`
- Programmes : données statiques dans `src/data/programmes.ts` — pas de CPT WP

## Bloc op-ed « La tribune à la une »

⚠️ **Deux séries de maquettes op-ed coexistent, avec des numéros qui se recouvrent.**
Juillet 2026 : `itpc/propositions-oped/` — P1 « Éditorial en une » … P5 « Manifeste
sombre », plus les intégrations A/B/C. C'est l'intégration **P5-B « Chapitre sombre
pleine largeur »** qui a été en ligne jusqu'au 7 septembre 2026.
Septembre 2026 : `ITPC/Claude outputs/opeds-home/` — série renumérotée 01…05, dont la
**01 « La tribune à la une »**, retenue et intégrée ici. Toujours citer le nom, pas le
numéro seul.

`src/components/v3/sections/OpEd.tsx` (`OpEdChapter`), section `#blog`, **placée
juste après le hero** dans `src/app/[locale]/page.tsx` — avant les stats, et non
après les actualités : la prise de position du moment est la première chose lue
après le hero. Déplacer le bloc = déplacer l'appel `<OpEdChapter locale={locale} />`.

Données : `getSectionPosts(locale, "blog", 4)` → 1 tribune à la une + 3 dans le
rail « Également signé ». Fail-closed : section vide ⇒ message `oped.empty`.
En arabe la catégorie Opinion ne contient que 2 tribunes, le rail s'affiche donc
avec un seul rappel — le `grid` le gère sans trou.

Signature et chapô : mu-plugin **`scripts/itpc-tribunes.php`**
(dans ce repo, calqué sur `itpc/wp-mu-plugin/itpc-appels.php`) — enregistre le groupe ACF
« Tribune — signature » en code, cadré sur la catégorie « Opinion » (1179 + EN 1181 /
AR 976), et l'expose en REST sous la clé **`itpc_tribune`** (`null` hors Opinion).
Les mu-plugins **écrits à partir de septembre 2026 vivent dans `scripts/`** de ce repo,
pour être versionnés avec le front ; les précédents (appels, sections, polylang-rest,
opinions-lock…) sont restés dans `itpc/wp-mu-plugin/`, hors dépôt. Une copie de
`itpc-tribunes.php` y traîne aussi : **la version de référence est celle du repo**.
Cahier de saisie client : `scripts/cahier-de-saisie-tribunes.md`.

| Champ ACF | Clé REST | Repli si vide |
|---|---|---|
| `tribune_auteur` | `itpc_tribune.auteur` | signature masquée |
| `tribune_fonction` | `itpc_tribune.fonction` | ligne masquée |
| `tribune_chapo` | `itpc_tribune.chapo` | extrait WP nettoyé, coupé à 190 car. |
| `tribune_portrait` | `itpc_tribune.portrait` | initiales sur pastille (**le portrait n'est pas encore affiché** : vérifier `next.config.ts` avant de le brancher — les médias sont servis par `wphead.itpcmena.org`, pas par l'apex autorisé) |

`getByline()` / `getLede()` lisent `itpc_tribune` en priorité, puis retombent sur
les champs ACF bruts (`acf.tribune_auteur`, `auteur`, `signature`… — liste dans
`src/lib/wordpress.ts`) pour le cas où le mu-plugin ne serait pas déployé. Tant
qu'aucun champ n'est rempli, le bloc s'affiche sans signature : jamais de libellé
« à renseigner » en public.

`getReadingMinutes()` calcule le temps de lecture (200 mots/min) depuis
`content.rendered` — pas de champ WP à créer. Sous 60 mots : rien n'est affiché.

Typographie : les titres de tribune sont en `font-serif` (Newsreader, déjà chargé
dans `layout.tsx`) **sauf en arabe** — Newsreader n'a pas de jeu arabe, `titleClasses()`
bascule alors sur la sans en `font-extrabold`. Toute nouvelle zone serif doit faire
de même.

RTL : le rail utilise les utilitaires logiques (`md:border-s`, `md:ps-8`), rien à
surcharger en arabe. Les flèches des libellés `oped.seeAll` / `oped.read` sont
dans les messages : `→` en FR/EN, `←` en AR.

Libellés : namespace `oped` de `messages/{fr,en,ar}.json` —
`eyebrow`, `title`, `seeAll`, `tag`, `readingTime` (ICU `{minutes}`), `read`,
`alsoSigned`, `empty`.

## Bibliothèque de ressources (`/bibliotheque`)

Source unique : le dossier d'équipe « Bibliotheque_itpc_mena » de la Dropbox
(catalogue `.xlsx` + PDF + couvertures). Le site ne copie rien : `src/lib/bibliotheque.ts`
lit le dossier (Dropbox en prod, `BIBLIO_LOCAL_DIR` en dev). Fiches indexables
`/{locale}/bibliotheque/[slug]`, PDF servis par le site sous `/bibliotheque/pdf/RES-xxx.pdf`
(cache disque sur le serveur aout.app, `.cache/bibliotheque/`), couvertures sous `/bibliotheque/couverture/RES-xxx.jpg` ; JSON-LD et
balises citation_* dans `src/lib/bibliothequeView.ts`. Libellés EN/AR des thématiques, types et pays : `src/lib/bibliothequeLabels.ts`.
Mise en place Dropbox, format du catalogue et gestion courante : `docs/bibliotheque/README.md`.

Header : 8 entrées depuis l'ajout de « Bibliothèque », la navigation desktop ne
s'affiche qu'à partir de `xl` (1280 px) ; en dessous, menu burger. Avant, elle
démarrait à `md` et les libellés se chevauchaient entre 768 et ~1200 px.

## Redirections des anciennes adresses WordPress

Trois étages, dans l'ordre où Next les applique :

1. **`next.config.ts` → `redirects()`** : domaine canonique (règle provisoire),
   puis `legacyRedirects` (anciennes accueils `/language/en|ar` → `/en|ar` ;
   archives de catégories, étiquettes, auteurs, dates, pagination → rubrique
   équivalente via `ARCHIVE_FAMILIES`, sinon `/{langue}/actualites`), puis la
   table `src/redirects.data.json` (articles et pages de l'inventaire WP,
   générée par `scripts/gen-redirects.mjs` ; cibles dédiées des pages dans
   `PAGE_TARGETS`, slugs nettoyés par `cleanSlug`). Les adresses portant le
   paramètre de spam `ertthndxbcvs` sont exclues (`missing`) et restent en 404.
2. **`src/proxy.ts` → `resolveLegacyArticle()`** (`src/lib/legacyRedirect.ts`) :
   ancienne adresse d'article absente de la table (`/slug`, `/language/en/slug`,
   page de pièce jointe `/article/piece-jointe`) → recherche du slug dans WP,
   301 vers `/{langue}/actualites/{slug}`. Cache mémoire (24 h trouvé, 1 h
   absent), 60 recherches/min au plus, puis routage i18n normal (404).
3. Anciens documents (`/wp-content/uploads`, `/IMG`) : `src/app/wp-content/`.

Origine : rapport « Erreur serveur (5xx) » de la Search Console du 13/11/2026
(`ITPC/Site-itpcmena/itpcmena.org-Coverage-Drilldown-2026-11-13/`).
Liens e-mail saisis sans `mailto:` : corrigés au rendu par `fixBareEmailLinks`
(`src/lib/content.ts`).

## Mesure d'audience (Umami, atom.septembre.io)

- Script chargé dans `src/app/layout.tsx` si `NEXT_PUBLIC_UMAMI_WEBSITE_ID` est défini, limité aux
  domaines de production (`data-domains`), précédé du filtre `src/lib/umamiFilter.ts`
  (`data-before-send="umamiAvantEnvoi"`).
- Filtre (depuis le 13/11/2026) : rien n'est envoyé par un navigateur automatisé
  (`navigator.webdriver`, agent « Headless ») ni depuis un écran typique des robots ; sinon rien
  avant un premier geste (souris, toucher, molette, clavier), retenu pour l'onglet
  (`sessionStorage`). Une visite fermée sans aucun geste n'est plus comptée : rupture de série
  à signaler dans les notes de fréquentation.
- Événements : `partage` (`ShareButtons.tsx`, attributs `data-umami-event`) et `lecture`
  (`src/components/v3/ReadingTracker.tsx`, articles : 30 s de page visible ou trois quarts du
  corps lus ; propriétés `declencheur` duree|defilement, `page`, `langue`).
- Testé dans Chromium (Playwright, envois interceptés) : rien avant le geste, rien pour un
  robot, page vue au geste, navigation côté client et rechargement suivis.

## Pages projet (`/programmes/[slug]`), première : L.A.N.C.E.R.

Page de présentation du projet PrEP injectable au Maroc, adaptée le 20/11/2026 de la
maquette `Maquette_page_LANCER.html` au gabarit V3. Route générique
`src/app/[locale]/programmes/[slug]/page.tsx` (le dossier vide `programmes/lancer/`
est un reliquat sans effet).

- **Contenu éditable dans WordPress** : mu-plugin `scripts/itpc-projets.php`
  (modèle de page « Page projet (site) » déclaré par filtre, groupe ACF « Page
  projet » en code, onglets, listes en champs FIXES numérotés comme
  `itpc-home-v3.php`, ACF gratuit). Endpoints `GET /wp-json/itpc/v1/projet?slug=&lang=`
  (une page WP par langue, slug de la page FR + traduction Polylang ; 404 si la
  traduction manque) et `GET /wp-json/itpc/v1/projets` (slugs publiés, pour le sitemap).
- **Repli** : `src/data/lancer.ts` (FR de la maquette, EN et AR = propositions non
  validées) converti par `lancerContent(loc)` ; registre `FALLBACKS` dans
  `src/lib/projet.ts`. `getProjet()` fusionne champ par champ : chaîne vide côté WP
  → repli ; liste non vide côté WP → remplace celle du repli. Projet inconnu des
  deux côtés ou slug invalide → 404. Un bloc sans contenu n'est pas rendu.
- **Préremplissage** : `scripts/projet-seed-json.mjs` (Node 22.6+, strip-types)
  produit `scripts/seed/projet-lancer.json` depuis le repli ; `scripts/seed-projet.php`
  (WP-CLI) crée et relie les pages FR/EN/AR (slugs `lancer`, `lancer-en`, `lancer-ar`),
  pose le modèle et remplit les champs vides (argument `ecraser` pour tout réécrire). Testé
  sur un WordPress simulé : aller-retour identique dans les 3 langues, relance sans effet.
- Cahier de saisie client : `scripts/cahier-de-saisie-projets.md`.
- Déployé le 20/11/2026 sur wphead (racine WP : `/var/www/vhosts/itpcmena.org/httpdocs`, propriétaire `mnd_itpc_`, PHP-FPM `plesk-php84-fpm`) ; pages préremplies FR #31244, EN #31245, AR #31246 ; endpoint contrôlé identique au repli dans les 3 langues.
- Hero `id="v3-hero"` (navbar sombre au-dessus). Sans serif partout ; en arabe,
  eyebrows sans capitales ni interlettrage, titres sans `tracking-tight`. Grilles
  adaptées au nombre d'éléments saisis (`factCols`, `stepCols`…).
- **Accueil, version B (23/11/2026)** : `PROJET_A_LA_UNE = "lancer"` dans
  `src/app/[locale]/page.tsx` ouvre l'accueil avec `ProjetUne`
  (`src/components/v3/sections/ProjetUne.tsx` : bandeau de la page projet lu via
  `getProjet`, donc modifiable dans WP, sans fil d'Ariane, bouton « Découvrir le
  projet », porte `#v3-hero`, titre en h2, pas de RevealWrapper ; remonte sous la
  navbar collante par `-mt-24` compensé en `pt-44 md:pt-48`, pour que le fond
  sombre aille jusqu'en haut de page sans bande crème derrière le menu). Le hero habituel
  passe en clair (`HERO_TONE.light`, sans `#v3-hero`, garde le h1), les tribunes
  restent sombres. `PROJET_A_LA_UNE = null` rétablit le hero sombre en tête.
  Simulations écartées (A avec filet, tribunes en clair) :
  `ITPC/Site-itpcmena/travail/lancer-apercu/`.
- Menu et cartes « Notre travail » non modifiés : l'accueil est le seul lien entrant.

## Page Learning Hub MENA et listes d'inscription (10/12/2026)

- Deuxième page projet : `/{locale}/programmes/learning-hub-mena`. Repli
  `src/data/learning-hub-mena.ts` (texte FR de l'article 02 de la lettre n° 0 ;
  EN et AR = propositions non validées), registre `FALLBACKS` de `src/lib/projet.ts`.
  Préremplissage : `node --experimental-strip-types scripts/projet-seed-json.mjs
  learning-hub-mena` → `scripts/seed/projet-learning-hub-mena.json`, puis
  `seed-projet.php` (slugs `learning-hub-mena`, `-en`, `-ar`).
- Bloc facultatif **Inscription** du modèle projet (mu-plugin `itpc-projets.php`
  1.1.0, onglet « Inscription » ; clé `subscribe` de `ProjetContent`), rendu avant
  le Contact, ancre `#inscription`. `getProjet()` fusionne désormais `EMPTY` puis le
  repli puis WP, pour qu'un bloc absent du repli (LANCER) reste éditable dans WP.
- Listes du site : `src/lib/newsletterLists.ts` (`newsletter`, `learning-hub`) ;
  correspondance Brevo dans `src/lib/brevo.ts` (`subscribeToList`). `/api/newsletter`
  accepte `list` (défaut `newsletter`, valeur inconnue → 422).
  `learning-hub` est en **double opt-in** (`POST /v3/contacts/doubleOptinConfirmation`),
  retour sur `…/learning-hub-mena#inscription-confirmee` (message affiché en CSS
  `:target`, page restée statique). Variables : `BREVO_LIST_ID_LEARNING_HUB`,
  `BREVO_DOI_TEMPLATE_LEARNING_HUB` (« 41 » ou « fr:41,en:42,ar:43 » ; modèle
  transactionnel actif, étiquette `optin`, bouton vers `{{ params.DOIurl }}`).
  Sans modèle : erreur `config`, jamais d'inscription sans confirmation.
- Arabe : périodes avec trait d'union simple (`2027-2029`), le tiret demi-cadratin
  inverse les années à l'affichage RTL.
