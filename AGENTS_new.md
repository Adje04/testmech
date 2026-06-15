<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->


# AGENTS.md

## Objectif

Ce document définit les règles et conventions pour concevoir, développer et maintenir des projets Next.js modernes. Il est rédigé de manière générale afin d'être utilisable sur plusieurs applications, sans imposer des dossiers ou des composants spécifiques à un seul projet.

## Principes généraux

- Utiliser l'App Router `app/` de Next.js.
- Favoriser les composants fonctionnels React + TypeScript.
- Respecter les alias `@/*` définis dans `tsconfig.json`.
- Séparer clairement : pages, composants UI, utilitaires, constantes, styles, et assets.
- Préférer les imports absolus via `@/...`.
- Maintenir un code lisible, modulaire et réutilisable.
- Préférer les Server Components par défaut et utiliser `use client` uniquement pour l'interaction.

## Structure recommandée

### Dossiers et fichiers de haut niveau

- `app/` - App Router (routage principal)
- `public/` - Assets statiques servies directement
- `src/` - (optionnel) Dossier source de l'application

### Fichiers de configuration de haut niveau

- `next.config.ts` - Configuration Next.js
- `tsconfig.json` - Configuration TypeScript
- `jsconfig.json` - Configuration JavaScript (si sans TypeScript)
- `package.json` - Dependances et scripts
- `eslint.config.mjs` - Configuration ESLint
- `postcss.config.mjs` - Configuration PostCSS (pour Tailwind, etc.)
- `proxy.ts` - (optionnel) Proxy Next.js pour routage avance
- `instrumentation.ts` - (optionnel) OpenTelemetry et instrumentation
- `.env`, `.env.local`, `.env.production`, `.env.development` - Variables d'environnement
- `next-env.d.ts` - Declarations TypeScript Next.js (generees automatiquement, ne pas commiter)

### Structure interne de `app/`

- `globals.css` - Styles globaux
- `layout.tsx` - Layout racine (Server Component par defaut)
- `page.tsx` - Page d'accueil (`/`)
- `[lang]/layout.tsx` - Layout avec parametre lang (pour i18n)
- `about/page.tsx`, `projects/page.tsx` - Pages secondaires
- `api/` - (optionnel) Routes API (handlers)
- `_components/` - (dossier prive) Composants locaux non routables
- `_lib/` - (dossier prive) Utilitaires locaux non routables

### Structure des composants reutilisables

- `components/`
  - `ui/` - Composants UI elementaires
  - `layout/` - Composants de mise en page (Header, Footer, Sidebar)
  - `widgets/` - Widgets complexes et reutilisables
  - `shared/` - Composants partages

### Autres repertoires

- `constants/` - Constantes et configuration
- `lib/` ou `utils/` - Utilitaires et fonctions helpers
- `types/` - (optionnel) Definitions de types TypeScript

Cette structure est un cadre general : certains projets peuvent ajouter des dossiers specifiques (`dashboard/`, `blog/`, etc.), mais il faut rester coherent et eviter d'utiliser des repertoires projet-specifiques comme regle generale.

## Routes et pages

- `app/page.tsx` est la page d'accueil (route `/`).
- Les pages secondaires sont creees comme `app/about/page.tsx`, `app/projects/page.tsx`, etc.
- `app/layout.tsx` contient le wrapper global, les providers et les metadonnees. C'est un **Server Component par defaut**.
- Les routes dynamiques utilisent les crochets : `app/blog/[slug]/page.tsx` pour `/blog/my-post`.
- Les catch-all routes : `app/docs/[...slug]/page.tsx` pour `/docs/a/b/c` et descendants.
- Les routes optionnelles : `app/[[...slug]]/page.tsx` pour `/` et `/a/b/c`.

### Conventions de fichiers de routage

- `layout` - Wrapper partage pour un segment
- `page` - Cree une route publique et affichable
- `loading` - Skeleton ou state de chargement (Suspense boundary)
- `error` - Error boundary pour la gestion d'erreurs
- `global-error` - Error boundary global (racine du layout)
- `not-found` - Page 404 personnalisee
- `route` - API endpoint (handlers GET, POST, etc.)
- `template` - Layout re-rendu a chaque navigation (contrairement a layout)
- `default` - Fallback pour parallel routes

### Navigation et images

- Utiliser `next/link` pour la navigation interne (client-side).
- Utiliser `next/image` pour les images optimisees lorsque c'est pertinent.
- Utiliser des chemins absolus pour les assets publics : `/images/photo.jpg`.

## Server Components et Client Components

### Principes generaux

- **Par defaut**, les pages (`page.tsx`) et layouts (`layout.tsx`) sont des **Server Components**.
- Les Server Components permettent d'acceder a des ressources cote serveur (base de donnees, API privees, secrets).
- Utiliser `'use client'` au debut d'un fichier pour creer un **Client Component**.
- Limiter l'usage de `'use client'` : ajouter la directive uniquement pour les composants qui en ont reellement besoin.

### Quand utiliser Server Components

- Recuperer des donnees depuis une base de donnees ou une API privee.
- Acceder a des variables d'environnement sensibles ou des API keys.
- Reduire la taille du bundle JavaScript envoye au client.
- Ameliorer les performances (First Contentful Paint, etc.).

### Quand utiliser Client Components

- Etat local (`useState`, `useReducer`).
- Hooks de cycle de vie (`useEffect`, `useLayoutEffect`).
- Evenements utilisateur (`onClick`, `onChange`, etc.).
- APIs navigateur (`localStorage`, `window`, `Navigator.geolocation`).
- Custom hooks utilisant les hooks React ci-dessus.

### Composition recommandee

- Isoler les Client Components dans des fichiers dedies (ex: `like-button.tsx`).
- Composants serveur parent peuvent passer des props a des composants client enfants.
- Preferer passer des donnees pre-traitees plutot que du code complexe aux Client Components.

## Alias et configuration TypeScript

- L'alias `@/*` doit etre defini dans `tsconfig.json` et utilise systematiquement pour :
  - `@/components/...`
  - `@/constants/...`
  - `@/lib/...`
  - `@/styles/...`
  - `@/app/...`
- Exemple d'import :
  - `import Navbar from '@/components/Navbar'`
  - `import { NAV_LINKS } from '@/constants'`
  - `import { fetchProjects } from '@/lib/api'`

## Composants et conventions React

- Placer les composants reutilisables dans `components/`.
- Les composants clients doivent commencer par `'use client'`.
- Ne pas ajouter `'use client'` dans les composants qui peuvent rester serveurs.
- Privilegier les composants statiques et server first.
- Les composants avec etat local ou effets doivent etre isoles dans des composants client.
- Garder les composants petits, specialises et bien types.

## Styles

### Options principales

- **Tailwind CSS** - Framework utilitaire (recommande)
- **CSS Modules** - Styles scoped par fichier
- **Sass** - Pre-processeur CSS
- **CSS-in-JS** - Styled-components, Emotion, etc.

### Configuration Tailwind CSS

- Installer : `npm install -D tailwindcss @tailwindcss/postcss`
- Configurer `postcss.config.mjs` avec `@tailwindcss/postcss`
- Importer dans `app/globals.css` : `@import 'tailwindcss';`
- Utiliser les classes utilitaires pour limiter le CSS personnalise

### Styles globaux et locaux

- Les styles globaux sont dans `app/globals.css`.
- Utiliser des classes utilitaires pour le styling coherent.
- Si des styles specifiques sont necessaires, les placer dans des fichiers modulaires propres au composant.
- Respecter la coherence des couleurs, de l'espacement et de la typographie.

## Metadata et SEO

- Utiliser `export const metadata: Metadata = { ... }` pour les metadonnees statiques dans `app/layout.tsx` ou des pages.
- Utiliser `generateMetadata()` pour les metadonnees dynamiques qui dependent de donnees (ex: parametres d'URL).
- Inclure `title`, `description`, `openGraph`, `twitter`, et `icons` si necessaire.
- Utiliser des conventions speciales pour les fichiers metadata : `favicon.ico`, `opengraph-image.png`, `robots.txt`, `sitemap.xml`.
- Garder les metadonnees claires et adaptees au contenu de la page.
- Les metadonnees ne peuvent etre exportees que depuis des Server Components.

## Assets et images

- Placer les assets statiques dans `public/`.
- Utiliser des chemins absolus commencant par `/`.
- Preferer `next/image` pour les images necessitant optimisation.
- Les SVG simples peuvent etre importes en tant que composants si cela simplifie l'usage.

## Proxy et routage avance

- `proxy.ts` est optionnel et remplace `middleware.ts` dans Next.js 15+.
- Si utilise, le proxy doit rester minimal et cible pour le routage et l'internationalisation.
- Utiliser `proxy.ts` plutot que `middleware.ts` pour les nouvelles applications.
- Exclure systematiquement `_next`, `api`, les fichiers statiques et `favicon.ico` du matcher.
- Exemple de matcher :
  - `matcher: ['/((?!api|static|.*\..*|_next|favicon.ico|robots.txt).*)']`

## Internationalisation

- L'internationalisation est facultative.
- Utiliser `proxy.ts` avec `Accept-Language` pour detecter les preferences de locale.
- Implementer le routage par sous-chemin (`/en-US/products`) ou domaine (`my-site.fr/products`).
- Utiliser des parametres de route : `app/[lang]/page.tsx` pour acceder a la locale via `params.lang`.
- Ne pas imposer une structure de dossiers localises si le projet n'en a pas besoin.
- Utiliser un dossier `locales/` uniquement pour stocker les fichiers de traduction (non pour le routage).
- Choisir une solution i18n claire et coherente (ex: `next-intl`, `i18next`), puis l'appliquer de facon consistante.

## Bonnes pratiques de migration React -> Next.js

- Convertir les pages React en fichiers `app/page.tsx` et `app/layout.tsx`.
- Supprimer `react-router-dom` et utiliser le routeur Next.js.
- Reutiliser les composants UI existants autant que possible.
- Reecrire le routage et les donnees cote serveur si necessaire.
- Favoriser les Server Components pour les sections statiques.

## Qualite du code

- Utiliser TypeScript strict dans la mesure du possible.
- Eviter `any` sauf justification claire.
- Ajouter des verifications lint / format automatiquement.
- Ne pas utiliser de chemins relatifs profonds ; preferer les alias.
- Documenter les composants et les fonctions complexes.

## Workflow de developpement recommande

1. Creer ou modifier une page dans `app/`.
2. Ajouter des composants reutilisables dans `components/`.
3. Ajouter les utilitaires dans `lib/` ou `utils/`.
4. Ajouter les constantes dans `constants/`.
5. Importer via alias `@/...`.
6. Tester en `npm run dev`.
7. Construire avec `npm run build`.

## Evolutions futures

- Ajouter des pages secondaires depuis `app/`.
- Creer des layouts imbriques si necessaire.
- Ajouter des API routes dans `app/api/` lorsque le backend interne est requis.
- Ajouter `proxy.ts` uniquement si un traitement global de requete/routage est necessaire.
- Etendre la structure avec des dossiers fonctionnels (`dashboard/`, `blog/`, etc.) sans briser la coherence.

## Notes techniques importantes

- Ce guide est concu pour une application Next.js moderne, basee sur la version stable la plus recente de `next@15`.
- Les alias sont declares dans `tsconfig.json`.
- `next.config.ts` doit rester minimal tant que la configuration standard suffit.
- Adopter une architecture modulaire et evolutive pour simplifier les futurs projets.

---

## Resume des regles a suivre

- Structure generique `app/` + `components/` + `lib/` + `constants/`.
- Alias `@/*` pour les imports.
- `use client` uniquement la ou l'interaction est necessaire.
- `next/image` et `next/link` pour optimisation et navigation.
- Styles geres globalement et localement selon les besoins.
- Une architecture modulaire, evolutive et applicable a plusieurs projets.
