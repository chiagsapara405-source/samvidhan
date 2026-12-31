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

## Current phase: Phase 7

The app represents Parts I–XXII, including inserted Parts IVA, IXA, IXB and XIVA and the historical/repealed Part VII. Article metadata is bundled offline and sourced from the Government of India Legislative Department's sixth pocket-size English-Hindi diglot edition, as on 1 May 2026. Source metadata is stored in `src/data/sources.ts`; structured article paragraphs and clauses are in `src/data/constitution.ts`.

Only Articles 1–35 currently have bundled constitutional text verified from an official Legislative Department edition. All other articles remain discoverable by their verified structural placement, but deliberately show as text unavailable until their wording is audited and transcribed. Amendment histories are not yet reader content.

The Home screen now includes an Articles directory. It lists every Article in catalog order, with its number, title, Part and status. Users can search by exact Article number (such as 21, 21A or 371-I) or by title, filter by Part, and clear the filters. Title text is available only for Articles 1–35; other Articles show the pending-transcription title until their wording is verified.

The Home screen now also includes a Schedules directory. All 12 Schedules are listed in constitutional order with their official title, a short subject description and printed source pages. Users can search by Schedule number or ordinal (`5`, `5th`, `Fifth`, `schedule 5`) or by title and subject (`oaths`, `languages`, `Panchayats`, `defection`), and clear the search.

Each Schedule opens a dedicated offline reader with the full text from the sixth edition PDF (as on 1 May 2026, printed pages 253–350), its article reference, edition notes and footnotes, source details, text-size and dark/light theme controls, a Back to all Schedules control, and Previous/Next Schedule navigation. The Schedule text is stored separately from Article data. Footnote reference markers from the PDF stay inline, and tables are shown as entry text. Amendment histories are not yet included.

The article reader includes dynamic previous and next navigation, calculated progress, session-only text-size controls, dark and light reading themes, and source notes. The Part I screen includes a jump-to-article control for Articles 1-4. Bookmarks work for the current app session and reset on restart.

## Quality commands

```bash
npm run typecheck
npm run lint
npm run format:check
npm run test:search
npm run test:schedules
```

## Project structure

```text
src/
  app/                 Expo Router screens
  components/          Shared UI components
  constants/           Theme values
  data/                Offline Constitution data and source metadata
  hooks/               Theme and color-scheme hooks
  types/               Constitution data types
assets/                App icons and images
```

Later phases may add other Constitution Parts after verifying each against an authoritative source. No backend, authentication, AI, quizzes, notifications, analytics, or payments are included in Phase 2.
