<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->


# AGENTS.md

## Objectif

Ce document définit les règles et conventions pour concevoir, développer et maintenir des projets Next.js modernes. Il est rédigé de manière générale afin d’être utilisable sur plusieurs applications, sans imposer des dossiers ou des composants spécifiques à un seul projet.

## Principes généraux

- Utiliser l’App Router `app/` de Next.js.
- Favoriser les composants fonctionnels React + TypeScript.
- Respecter les alias `@/*` définis dans `tsconfig.json`.
- Séparer clairement : pages, composants UI, utilitaires, constantes, styles, et assets.
- Préférer les imports absolus via `@/...`.
- Maintenir un code lisible, modulaire et réutilisable.
- Préférer les Server Components par défaut et utiliser `use client` uniquement pour l’interaction.

## Structure recommandée

- `app/`
  - `globals.css`
  - `layout.tsx`
  - `page.tsx`
  - `about/page.tsx` (exemple)
  - `projects/page.tsx` (exemple)
  - `api/` (optionnel)
- `components/`
  - `ui/`
  - `layout/`
  - `widgets/`
  - `shared/`
- `constants/`
- `lib/` ou `utils/`
- `types/` (optionnel)
- `public/`
- `middleware.ts` (optionnel)
- `next.config.ts`
- `tsconfig.json`

Cette structure est un cadre général : certains projets peuvent ajouter des dossiers spécifiques (`canvas/`, `posts/`, etc.), mais il faut rester cohérent et éviter d’utiliser des répertoires projet-spécifiques comme règle générale.

## Routes et pages

- `app/page.tsx` est la page d'accueil (route `/`).
- Les pages secondaires sont créées comme `app/about/page.tsx`, `app/projects/page.tsx`, etc.
- `app/layout.tsx` contient le wrapper global, les providers et les métadonnées. C'est un **Server Component par défaut**.
- Les routes dynamiques utilisent les crochets : `app/blog/[slug]/page.tsx` pour `/blog/my-post`.
- Les catch-all routes : `app/docs/[...slug]/page.tsx` pour `/docs/a/b/c` et descendants.
- Les routes optionnelles : `app/[[...slug]]/page.tsx` pour `/` et `/a/b/c`.

### Conventions de fichiers de routage

- `layout` - Wrapper partagé pour un segment
- `page` - Crée une route publique et affichable
- `loading` - Skeleton ou state de chargement (Suspense boundary)
- `error` - Error boundary pour la gestion d'erreurs
- `global-error` - Error boundary global (racine du layout)
- `not-found` - Page 404 personnalisée
- `route` - API endpoint (handlers GET, POST, etc.)
- `template` - Layout re-rendu à chaque navigation (contrairement à layout)
- `default` - Fallback pour parallel routes

### Navigation et images

- Utiliser `next/link` pour la navigation interne (client-side).
- Utiliser `next/image` pour les images optimisées lorsque c'est pertinent.
- Utiliser des chemins absolus pour les assets publics : `/images/photo.jpg`.

## Server Components et Client Components

### Principes généraux

- **Par défaut**, les pages (`page.tsx`) et layouts (`layout.tsx`) sont des **Server Components**.
- Les Server Components permettent d'accéder à des ressources côté serveur (base de données, API privées, secrets).
- Utiliser `'use client'` au début d'un fichier pour créer un **Client Component**.
- Limiter l'usage de `'use client'` : ajouter la directive uniquement pour les composants qui en ont réellement besoin.

### Quand utiliser Server Components

- Récupérer des données depuis une base de données ou une API privée.
- Accéder à des variables d'environnement sensibles ou des API keys.
- Réduire la taille du bundle JavaScript envoyé au client.
- Améliorer les performances (First Contentful Paint, etc.).

### Quand utiliser Client Components

- État local (`useState`, `useReducer`).
- Hooks de cycle de vie (`useEffect`, `useLayoutEffect`).
- Événements utilisateur (`onClick`, `onChange`, etc.).
- APIs navigateur (`localStorage`, `window`, `Navigator.geolocation`).
- Custom hooks utilisant les hooks React ci-dessus.

### Composition recommandée

- Isoler les Client Components dans des fichiers dédiés (ex: `like-button.tsx`).
- Composants serveur parent peuvent passer des props à des composants client enfants.
- Préférer passer des données pré-traitées plutôt que du code complexe aux Client Components.

## Alias et configuration TypeScript

- L’alias `@/*` doit être défini dans `tsconfig.json` et utilisé systématiquement pour :
  - `@/components/...`
  - `@/constants/...`
  - `@/lib/...`
  - `@/styles/...`
  - `@/app/...`
- Exemple d’import :
  - `import Navbar from '@/components/Navbar'`
  - `import { NAV_LINKS } from '@/constants'`
  - `import { fetchProjects } from '@/lib/api'`

## Composants et conventions React

- Placer les composants réutilisables dans `components/`.
- Les composants clients doivent commencer par `'use client'`.
- Ne pas ajouter `'use client'` dans les composants qui peuvent rester serveurs.
- Privilégier les composants statiques et server first.
- Les composants avec état local ou effets doivent être isolés dans des composants client.
- Garder les composants petits, spécialisés et bien typés.

## Styles

### Options principales

- **Tailwind CSS** - Framework utilitaire (recommandé)
- **CSS Modules** - Styles scoped par fichier
- **Sass** - Pré-processeur CSS
- **CSS-in-JS** - Styled-components, Emotion, etc.

### Configuration Tailwind CSS

- Installer : `npm install -D tailwindcss @tailwindcss/postcss`
- Configurer `postcss.config.mjs` avec `@tailwindcss/postcss`
- Importer dans `app/globals.css` : `@import 'tailwindcss';`
- Utiliser les classes utilitaires pour limiter le CSS personnalisé

### Styles globaux et locaux

- Les styles globaux sont dans `app/globals.css`.
- Utiliser des classes utilitaires pour le styling cohérent.
- Si des styles spécifiques sont nécessaires, les placer dans des fichiers modulaires propres au composant.
- Respecter la cohérence des couleurs, de l’espacement et de la typographie.

## Metadata et SEO

- Utiliser `export const metadata: Metadata = { ... }` pour les métadonnées statiques dans `app/layout.tsx` ou des pages.
- Utiliser `generateMetadata()` pour les métadonnées dynamiques qui dépendent de données (ex: paramètres d'URL).
- Inclure `title`, `description`, `openGraph`, `twitter`, et `icons` si nécessaire.
- Utiliser des conventions spéciales pour les fichiers metadata : `favicon.ico`, `opengraph-image.png`, `robots.txt`, `sitemap.xml`.
- Garder les métadonnées claires et adaptées au contenu de la page.
- Les métadonnées ne peuvent être exportées que depuis des Server Components.

## Assets et images

- Placer les assets statiques dans `public/`.
- Utiliser des chemins absolus commençant par `/`.
- Préférer `next/image` pour les images nécessitant optimisation.
- Les SVG simples peuvent être importés en tant que composants si cela simplifie l’usage.

## Proxy et routage avancé

- `proxy.ts` est optionnel et remplace `middleware.ts` dans Next.js 15+.
- Si utilisé, le proxy doit rester minimal et ciblé pour le routage et l'internationalisation.
- Utiliser `proxy.ts` plutôt que `middleware.ts` pour les nouvelles applications.
- Exclure systématiquement `_next`, `api`, les fichiers statiques et `favicon.ico` du matcher.
- Exemple de matcher :
  - `matcher: ['/((?!api|static|.*\..*|_next|favicon.ico|robots.txt).*)']`

## Internationalisation

- L’internationalisation est facultative.
- Utiliser `proxy.ts` avec `Accept-Language` pour détecter les préférences de locale.
- Implémenter le routage par sous-chemin (`/en-US/products`) ou domaine (`my-site.fr/products`).
- Utiliser des paramètres de route : `app/[lang]/page.tsx` pour accéder à la locale via `params.lang`.
- Ne pas imposer une structure de dossiers localisés si le projet n'en a pas besoin.
- Utiliser un dossier `locales/` uniquement pour stocker les fichiers de traduction (non pour le routage).
- Choisir une solution i18n claire et cohérente (ex: `next-intl`, `i18next`), puis l'appliquer de façon consistante.

## Bonnes pratiques de migration React -> Next.js

- Convertir les pages React en fichiers `app/page.tsx` et `app/layout.tsx`.
- Supprimer `react-router-dom` et utiliser le routeur Next.js.
- Réutiliser les composants UI existants autant que possible.
- Réécrire le routage et les données côté serveur si nécessaire.
- Favoriser les Server Components pour les sections statiques.

## Qualité du code

- Utiliser TypeScript strict dans la mesure du possible.
- Éviter `any` sauf justification claire.
- Ajouter des vérifications lint / format automatiquement.
- Ne pas utiliser de chemins relatifs profonds ; préférer les alias.
- Documenter les composants et les fonctions complexes.

## Workflow de développement recommandé

1. Créer ou modifier une page dans `app/`.
2. Ajouter des composants réutilisables dans `components/`.
3. Ajouter les utilitaires dans `lib/` ou `utils/`.
4. Ajouter les constantes dans `constants/`.
5. Importer via alias `@/...`.
6. Tester en `npm run dev`.
7. Construire avec `npm run build`.

## Évolutions futures

- Ajouter des pages secondaires depuis `app/`.
- Créer des layouts imbriqués si nécessaire.
- Ajouter des API routes dans `app/api/` lorsque le backend interne est requis.
- Ajouter `proxy.ts` uniquement si un traitement global de requête/routage est nécessaire.
- Étendre la structure avec des dossiers fonctionnels (`dashboard/`, `blog/`, etc.) sans briser la cohérence.

## Notes techniques importantes

- Ce guide est conçu pour une application Next.js moderne, basée sur la version stable la plus récente de `next@15`.
- Les alias sont déclarés dans `tsconfig.json`.
- `next.config.ts` doit rester minimal tant que la configuration standard suffit.
- Adopter une architecture modulaire et évolutive pour simplifier les futurs projets.

---

## Résumé des règles à suivre

- Structure générique `app/` + `components/` + `lib/` + `constants/`.
- Alias `@/*` pour les imports.
- `use client` uniquement là où l’interaction est nécessaire.
- `next/image` et `next/link` pour optimisation et navigation.
- Styles gérés globalement et localement selon les besoins.
- Une architecture modulaire, évolutive et applicable à plusieurs projets.
