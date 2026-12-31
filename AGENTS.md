# AGENTS.md

## Project

Redesign of **https://pttc.com.vn/** — a 6-page bilingual (`VI` / `EN`) B2B website for **PTTC JSC** (Vietnam Petrochemical Technology Joint Stock Company / Công ty Cổ phần Công nghệ Hóa dầu Việt Nam, est. 2014, Quang Ngai, Tax ID `4300731311`).

Core verified business scope represented on the site:
- Exclusive distribution of **BSR Granular Sulfur 99.5%** (Dung Quat Refinery).
- Refinery process chemicals, catalysts/adsorbents, fuel & polymer additives, basic chemicals, and water/textile treatment.
- On-site industrial cleaning, catalyst handling, Belzona anti-corrosion services, and OEM spare parts.
- Three HSE/fire-safety warehouse hubs (Dong Dinh, Tinh Phong IZ in Quang Ngai; Thanh Hoa) serving BSR and NSRP.
- ISO 9001:2015 & ISO 14001:2015 certifications (VIETCERT) and 29 verified client/principal logos.

Keep all company facts, addresses, phone numbers (`0974.609.103` Mr. Duy, `0255 3719 179`, `0903 540 179`), email (`admin@pttc.com.vn`), and partner logos strictly factual to verified PTTC JSC information. Do not create standalone per-chemical pages until verified technical specs and real COA/MSDS documents are available.

## Architecture & Conventions

- **Stack**: Static Astro 5 (6 bilingual routes in `src/pages/` & `src/pages/en/`), React 19 islands (`src/components/*.tsx`), `@base-ui/react` primitives, Tailwind CSS v4 (`@theme` tokens in `src/styles/global.css`), and `nanostores` with `localStorage` persistence for cross-page RFQ state.
- **Bilingual 6-page routes (`src/data/routes.ts`)**:
  - Home: `/` (`vi`) · `/en/` (`en`)
  - BSR Sulfur: `/luu-huynh-bsr` (`vi`) · `/en/bsr-sulfur` (`en`)
  - Chemicals: `/hoa-chat` (`vi`) · `/en/chemicals` (`en`)
  - Equipment & Services: `/vat-tu-dich-vu` (`vi`) · `/en/services` (`en`)
  - Capabilities (Warehouses, ISO, Partners): `/nang-luc` (`vi`) · `/en/capabilities` (`en`)
  - Quotation & Contact: `/lien-he` (`vi`) · `/en/contact` (`en`)
  - Every route sets its own `<html lang>`, `<title>`, `<meta name="description">`, and `hreflang` alternates via `src/layouts/BaseLayout.astro`. Switching `VI`/`EN` in `SiteHeader` navigates to the matching localized route.
- **Cross-page RFQ persistence (`src/stores/siteStore.ts`)**: `$selectedRfqItems` and `$rfqCategory` persist in `localStorage` (`pttc_rfq_items_v1`, `pttc_rfq_category_v1`) via `hydrateRfqStore()` in `useEffect` (hydration-safe, no SSR mismatch) so items picked on `/luu-huynh-bsr`, `/hoa-chat`, or `/vat-tu-dich-vu` carry over to `/lien-he` and `/en/contact`.
- **UI primitives (`@base-ui/react`)**: Build interactive controls with `@base-ui/react` (`Tabs`, `Dialog`, `ToggleGroup`, `Toggle`, `Collapsible`, `Form`, `Field`, `Input`, `Select`, `Button`) and style states through Tailwind v4 + Base UI `data-*` attributes (`data-active`, `data-pressed`, `data-highlighted`, `data-starting-style`, `data-ending-style`). Keep interactive touch targets at `>= 44px`.
- **Bilingual single source of truth**: Put copy in `src/data/i18n.ts` (both `vi` and `en` keys) and domain records in `src/data/*.ts`. Update both languages together whenever adding or editing text. Keep copy concise and free of repetition.
- **React-safe scroll reveals**: `src/scripts/motion.ts` marks revealed elements with `data-revealed="true"` rather than mutating `className`, so React re-renders preserve revealed state.
- **Brand SVG assets**: `src/components/PttcLogo.tsx` and `public/assets/logos/pttc-logo.svg` use pure geometric `<path>` data (`#2F76CA`, zero system-font or `<clipPath>` dependencies) matched to `public/assets/logos/pttc-logo.png`. Keep both files in sync if the logo changes. `public/favicon.svg` is the vector favicon.
- **Static RFQ flow**: `ContactRfqSection.tsx` operates without a backend — it validates inputs, carries persisted items from `$selectedRfqItems`, and builds a bilingual draft for `mailto:admin@pttc.com.vn` and clipboard copy (Zalo).

## Verification

- Run `npm run check` and `npm run build` after changes; require zero TypeScript/Astro errors or warnings.
- For layout, responsive, or component changes, verify the built site via `npm run preview` in a browser at desktop (`1280×800` / `1440×900`) and mobile (`500×900` / `390×844`) viewports: confirm zero console/network errors, zero broken images, single-line header CTA, working VI/EN route switching, and persisted RFQ items across pages.
