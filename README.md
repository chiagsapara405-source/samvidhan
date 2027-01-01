# Samvidhan

Samvidhan is an independent educational and reference app for reading the Constitution of India.

## Tech stack

- React Native with Expo
- TypeScript with strict checking
- Expo Router for file-based navigation
- React Native built-in components and `StyleSheet`
- ESLint and Prettier for code quality

## Setup

Install dependencies with `npm install`, then run `npm run start`.

You can also use `npm run android`, `npm run ios`, or `npm run web`. In the Expo terminal, press `a` or `i` to open an available emulator, or scan its QR code with Expo Go. Web can be started with `npm run web`.

## Offline visual preview

If npm dependencies are unavailable, `phase1-preview.html` provides a clickable browser mock of the Phase 1 screens. Run `node preview-server.cjs` and open `http://127.0.0.1:4173`. This preview is separate from the Expo app.

## Design system (Stage A)

The brand and design system are documented in [docs/design-system.md](docs/design-system.md). Stage A adds a central token and theme system in `src/theme/` (colours, typography, spacing, radii, borders, elevation, icons and motion), theme-aware UI primitives in `src/components/ui/`, Lora and Inter font loading, and automatic light/dark appearance. It does not redesign the screens or add the branded startup screen.

Use the tokens and primitives from `@/theme` and `@/components/ui` for new screens. Do not add raw colours or font family names to a screen.

## Current phase: Phase 8

The app represents Parts I–XXII, including inserted Parts IVA, IXA, IXB and XIVA and the historical/repealed Part VII. Article metadata is bundled offline and sourced from the Government of India Legislative Department's sixth pocket-size English-Hindi diglot edition, as on 1 May 2026. Source metadata is stored in `src/data/sources.ts`; structured article paragraphs and clauses are in `src/data/constitution.ts`.

Only Articles 1–35 currently have bundled constitutional text verified from an official Legislative Department edition. All other articles remain discoverable by their verified structural placement, but deliberately show as text unavailable until their wording is audited and transcribed. Amendment histories are not yet reader content.

The Home screen now includes an Articles directory. It lists every Article in catalog order, with its number, title, Part and status. Users can search by exact Article number (such as 21, 21A or 371-I) or by title, filter by Part, and clear the filters. Title text is available only for Articles 1–35; other Articles show the pending-transcription title until their wording is verified.

The Home screen now also includes a Schedules directory. All 12 Schedules are listed in constitutional order with their official title, a short subject description and printed source pages. Users can search by Schedule number or ordinal (`5`, `5th`, `Fifth`, `schedule 5`) or by title and subject (`oaths`, `languages`, `Panchayats`, `defection`), and clear the search.

Each Schedule opens a dedicated offline reader with the full text from the sixth edition PDF (as on 1 May 2026, printed pages 253–350), its article reference, edition notes and footnotes, source details, text-size and dark/light theme controls, a Back to all Schedules control, and Previous/Next Schedule navigation. The Schedule text is stored separately from Article data. Footnote reference markers from the PDF stay inline, and tables are shown as entry text. Amendment Acts are covered separately by the Amendments directory.

The Home screen now also includes a Constitutional Amendments directory. It lists the First to the 106th Amendment Acts in newest-to-oldest order, with the amendment number, official Act title, year, a short explanation and the main affected provisions. Users can search by amendment number (`42`, `42nd`, `amendment 42`), year (`1976`) or keyword (`GST`, `Panchayati Raj`, `Fundamental Duties`). Number searches match one amendment exactly, so `1` does not match every record that contains the digit 1.

Each amendment opens a detail screen with its summary, detailed explanation, important changes, affected Articles, Parts and Schedules, Presidential assent and commencement information with a verification status, source attribution, Previous/Next navigation and a Back to all amendments control. The directory is an informational reference about amendment Acts and is separate from the consolidated constitutional text.

Coverage stops at the 106th Amendment Act, matching the Legislative Department edition as on 1 May 2026. The 107th Amendment Act is outside this cutoff. Act titles follow the official titles listed by the Legislative Department. A date is shown as confirmed only when it is supported by an accessible official Act or Gazette notification. Public-record dates that were not checked against an official copy are kept for transparency but are shown as not verified. Each amendment shows a verification status: Verified (all dates shown are supported by official records), Partially verified (some dates are verified and others are not), or Unverified (no date shown is supported by an official record). Where an Act was brought into force in stages, the verified commencement stages are listed separately.

The article reader includes dynamic previous and next navigation, calculated progress, session-only text-size controls, dark and light reading themes, and source notes. The Part I screen includes a jump-to-article control for Articles 1-4. Bookmarks work for the current app session and reset on restart.

## Quality commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test:search
npm run test:schedules
npm run test:amendments
```

## Project structure

```text
src/
  app/                 Expo Router screens
  components/          Shared UI components
  components/ui/       Theme-aware design system primitives
  constants/           Compatibility re-exports of theme values
  data/                Offline Constitution data and source metadata
  hooks/               Theme, color-scheme and reduced-motion hooks
  theme/               Design tokens, motion, brand constants and theme objects
  types/               Constitution data types
docs/                  Design system documentation
assets/                App icons and images
```

Later phases may add other Constitution Parts after verifying each against an authoritative source. No backend, authentication, AI, quizzes, notifications, analytics, or payments are included in Phase 2.
