# Design System & Architecture (Portfolio)

Ce document détaille le design system, l'architecture technique et l'esthétique du portfolio.

## 1. Thématique et Esthétique

Le site adopte une esthétique **Brutaliste / Terminal / Sci-Fi Industrielle**. 
Les choix sémantiques dans la configuration du site renforcent cette immersion :
- L'utilisation de termes techniques comme **"TÉLÉMÉTRIE EN DIRECT"**, **"SYSTÈMES ACTIFS"**, **"LAT"**, **"LON"**.
- La dénomination des sections sous forme de modules d'un système informatique : **Facilities** (Expériences), **Observation** (Contact/Télémétrie), **Archives** (Réalisations).

L'interface est conçue pour être minimaliste, très contrastée, avec des arêtes vives et une typographie à chasse fixe, rappelant l'affichage d'un terminal ou d'un système de contrôle industriel.

## 2. Typographie

- **Police principale :** `IBM Plex Mono` (monospace). Utilisée globalement pour renforcer l'aspect "code" et "terminal".
- **Police secondaire :** `Geist Pixel`. Utilisée ponctuellement pour des détails ou des accents visuels rappelant l'esthétique rétro/pixel.

## 3. Palette de Couleurs

Le design repose sur un contraste pur et minimaliste (Monochrome / Haut contraste) :
- **Fond principal (Body) :** Noir (`#000000`)
- **Texte principal (Body) :** Blanc (`#ffffff`)

Les variables de thème (CSS/Tailwind) définies dans la racine (`:root`) utilisent un système HSL qui permettrait des inversions de thème. Cependant, le style global force l'affichage en mode sombre pur avec bordures, inputs et rings définis pour s'intégrer à cette charte.

## 4. Éléments d'Interface (UI)

- **Bordures et Arrondis :** Le rayon de bordure global (`--radius`) est fixé à `0px`. Tous les composants ont des angles droits (sharp edges), accentuant l'aspect brutaliste.
- **Composants :** Utilisation de **Radix UI** (via `shadcn/ui`) pour des composants accessibles et sans style par défaut, stylisés ensuite avec Tailwind CSS pour correspondre à la charte.

## 5. Animations et Mouvements

Le site utilise plusieurs bibliothèques et méthodes pour les animations :
- **GSAP (GreenSock) :** Pour des animations complexes, fluides et potentiellement liées au scroll ou au chargement.
- **Tailwind CSS Animate :** Pour les animations d'interface (ex: `accordion-down`, `accordion-up`).
- **Keyframes CSS personnalisés :**
  - `blur-text` : Effet de flou sur le texte (passant de 0px à 4px).
  - `pulse` : Clignotement de l'opacité (1 à 0.3) pour simuler des indicateurs de statut ou de chargement de systèmes.

## 6. Stack Technique Frontend

- **Framework Core :** React 19 + Vite + TypeScript
- **Styling :** Tailwind CSS + PostCSS
- **Composants UI :** Radix UI (Accordion, Dialog, Hover Card, Menubar, etc.), Lucide React (Icônes)
- **Formulaires & Validation :** React Hook Form + Zod
- **Animations :** GSAP, Tailwind Animate, tw-animate-css
- **Routage :** React Router DOM
- **Utilitaires :** date-fns, clsx, tailwind-merge

## 7. Responsivité

La structure est fluide avec des ajustements spécifiques pour le mobile (moins de 768px). Par exemple, la grille des "facilities" (`.facilities-grid`) passe d'un affichage en colonnes multiples à une seule colonne (`1fr`), en ajustant les bordures pour maintenir la cohérence visuelle brutale.
