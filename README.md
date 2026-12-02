# Meallable

> Interactive mobile-first web prototype exploring **Malleable UI** patterns for recipe customization — adapting ingredients, quantities, dietary constraints, and step-by-step cooking instructions non-destructively around a user's context.

**[Live Web App](https://meallable.netlify.app)**

## Overview

**Meallable** explores how a static recipe can behave as a malleable interface rather than a fixed document. Users can reshape a recipe through dietary preferences, community/editorial remixes, natural-language or photo prompts, and direct ingredient substitutions while keeping the original recipe intact side by side (`Original Recipe` vs `My Version`). Every modification propagates automatically into both the scaled ingredient list and the inline text of the preparation and step-by-step cooking views.

## Key Capabilities

- **Non-destructive Dual View (`Original Recipe` / `My Version`):** Preserves the immutable baseline recipe alongside the user's active version, highlighting modified ingredients with visual indicators across both lists and preparation steps.
- **Persistent Dietary Preference Mapping:** Users select dietary profiles (`Vegan`, `Vegetarian`, `Gluten-Free`, `Dairy-Free`, `Keto`, `Low Carb`, `Halal`, `Kosher`, etc.) on their profile (`localStorage`-persisted) and apply them in one tap via **Follow My Diet Preference** inside the Remixes drawer.
- **Community & Editorial Recipe Remixes:** Toggleable preset variations (e.g. *Make it extra chocolatey*, *Make it less sweet*, *Make it easier*, *Make it more nutritious*) plus simulated multimodal **Voice Input** and **Image Input** keyword extraction.
- **Direct Ingredient Editing & Substitutions:** Tapping any ingredient in `My Version` opens a bottom drawer to adjust quantities or swap in curated alternatives, maintaining proportional scaling across servings.
- **Proportional & Fraction-Aware Servings Scaler:** Dynamically scales whole numbers, decimals, Unicode fractions (`½`, `¼`, `⅔`), and parenthetical unit conversions (e.g. `460 g (2 cups)` → `230 g (1 cup)`) for any target yield.
- **Full-Screen Step-by-Step Cooking Mode:** Swipeable and tap-navigable 11-step guided cooking drawer with video demonstrations and live inline substitution highlighting.
- **Responsive Mobile Frame:** Renders edge-to-edge on mobile viewports and centers inside a `430px` mobile shell on desktop screens for portfolio demonstrations.

## Project Structure

- `src/app/App.tsx` — Root state management for servings, customized ingredients, active remixes, dietary preference application, and navigation (`Discover` / `Profile` / `Diet Preference`).
- `src/app/components/`
  - `RemixControlPanel.tsx` — Remixes bottom drawer (dietary quick-apply, multimodal triggers, and preset cards).
  - `CustomInputDialog.tsx` — Simulated voice and camera/photo ingredient prompt drawer with keyword extraction.
  - `IngredientsSection.tsx` & `IngredientEditDrawer.tsx` — Scaled ingredient list and per-ingredient quantity/alternative editor.
  - `RecipeSteps.tsx` & `StepByStepDrawer.tsx` — Dynamic inline ingredient interpolation inside preparation steps and full-screen guided cooking view.
  - `ProfilePage.tsx`, `DietPreferencePage.tsx`, `RecipeIntro.tsx`, `RecipeHeader.tsx`, `BottomNav.tsx` — Profile, preference configuration, recipe overview, and navigation shell.
- `src/app/utils/scaleIngredient.ts` — Fraction, decimal, and parenthetical unit scaling utilities.
- `src/app/components/ui/` — Accessible UI primitives built on Radix UI and Vaul (`shadcn/ui`).
- `src/styles/` — Tailwind CSS v4 theme tokens and global styles.

## Tech Stack

- **Framework:** React 18 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **UI Primitives:** Radix UI, Vaul (mobile bottom drawers), Sonner (toast notifications), Lucide React icons

## Local Setup

### 1. Clone the repository

```bash
git clone https://github.com/GolAndrea/meallable.git
cd meallable
```

### 2. Install dependencies

```bash
npm install
```

### 3. Run development server

```bash
npm run dev
```

### 4. Build for production

```bash
npm run build
npm run preview
```

## Deployment

- **Netlify (Production):** Live at [meallable.netlify.app](https://meallable.netlify.app) (`netlify.toml` configured for `npm run build` → `dist`, with relative asset paths via `base: './'` in `vite.config.ts`).

## Attributions

- UI primitives adapted from [shadcn/ui](https://ui.shadcn.com/) (MIT License).
- Photography from [Unsplash](https://unsplash.com/license).

## License

Released under the [MIT License](./LICENSE).
