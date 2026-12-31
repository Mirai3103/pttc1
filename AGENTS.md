# AGENTS.md

## Project

Redesign of **https://pttc.com.vn/** — the bilingual (`VI` / `EN`) B2B landing page for **PTTC JSC** (Vietnam Petrochemical Technology Joint Stock Company / Công ty Cổ phần Công nghệ Hóa dầu Việt Nam, est. 2014, Quang Ngai, Tax ID `4300731311`).

Core verified business scope represented on the site:
- Exclusive distribution of **BSR Granular Sulfur 99.5%** (Dung Quat Refinery).
- Refinery process chemicals, catalysts/adsorbents, fuel & polymer additives, basic chemicals, and water/textile treatment.
- On-site industrial cleaning, catalyst handling, Belzona anti-corrosion services, and OEM spare parts.
- Three HSE/fire-safety warehouse hubs (Dong Dinh, Tinh Phong IZ in Quang Ngai; Thanh Hoa) serving BSR and NSRP.
- ISO 9001:2015 & ISO 14001:2015 certifications (VIETCERT) and 29 verified client/principal logos.

Keep all company facts, addresses, phone numbers (`0974.609.103` Mr. Duy, `0255 3719 179`, `0903 540 179`), email (`admin@pttc.com.vn`), and partner logos strictly factual to verified PTTC JSC information.

## Architecture & Conventions

- **Stack**: Static Astro 5 (`src/pages/index.astro`), React 19 islands (`src/components/*.tsx`), `@base-ui/react` primitives, Tailwind CSS v4 (`@theme` tokens in `src/styles/global.css`), and `nanostores` for cross-island state.
- **Island hydration & shared state**: `src/stores/siteStore.ts` owns `$lang`, `$selectedRfqItems`, `$rfqCategory`, and `$activeProof`. `SiteHeader` and `HeroProofStrip` hydrate with `client:load`; all remaining sections hydrate with `client:idle` so toggling `VI`/`EN` updates every section immediately without blocking first paint.
- **UI primitives (`@base-ui/react`)**: Build interactive controls with `@base-ui/react` (`Tabs`, `Dialog`, `ToggleGroup`, `Toggle`, `Collapsible`, `Form`, `Field`, `Input`, `Select`, `Button`) and style states through Tailwind v4 + Base UI `data-*` attributes (`data-active`, `data-pressed`, `data-highlighted`, `data-starting-style`, `data-ending-style`). Keep interactive touch targets at `>= 44px`.
- **Bilingual single source of truth**: Put copy in `src/data/i18n.ts` (both `vi` and `en` keys) and domain records in `src/data/*.ts`. Update both languages together whenever adding or editing text.
- **React-safe scroll reveals**: `src/scripts/motion.ts` marks revealed elements with `data-revealed="true"` rather than mutating `className`, so React re-renders (such as language switches) preserve revealed state.
- **Brand SVG assets**: `src/components/PttcLogo.tsx` and `public/assets/logos/pttc-logo.svg` use pure geometric `<path>` data (`#2F76CA`, zero system-font or `<clipPath>` dependencies) matched to `public/assets/logos/pttc-logo.png`. Keep both files in sync if the logo changes. `public/favicon.svg` is the vector favicon.
- **Static RFQ flow**: `ContactRfqSection.tsx` operates without a backend — it validates inputs, carries selected items from `$selectedRfqItems`, and builds a bilingual draft for `mailto:admin@pttc.com.vn` and clipboard copy (Zalo).

## Verification

- Run `npm run check` and `npm run build` after changes; require zero TypeScript/Astro errors or warnings.
- For layout, responsive, or component changes, verify the built site via `npm run preview` in a browser at desktop (`1280×800`) and mobile viewports: confirm zero console/network errors, zero broken images, single-line header CTA, and working VI/EN toggle + Base UI interactions.
