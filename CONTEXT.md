# Samvidhan — Agent Handoff Context

This document is a working handoff for another AI agent. Read it before changing the app. The user may switch agents/models and expects the next agent to continue from the current project state.

## Product and scope

Samvidhan is an independent educational/reference app for reading the Constitution of India. It is a React Native + Expo + TypeScript app using Expo Router. Constitutional data is bundled locally so the reader works offline.

The implemented information flow is:

```text
Home → Constitution / Parts → Part page → Article list → Article reader
Home → Articles → Article list (search and Part filter) → Article reader
Home → Schedules → Schedule list (search by number, ordinal, title or subject) → Schedule reader
Home → Search → Part or Article result
```

Current phase: **Phase 7**.

- All Parts I–XXII are represented in the catalog, including inserted Parts IVA, IXA, IXB and XIVA and the historical/repealed Part VII (26 Parts in total).
- Official constitutional text is bundled only for **Articles 1–35**. Articles 1–4 are stored in `src/data/constitution.ts`; Articles 5–35 (including 21A, 31A–31D and 32A) are in `src/data/official-article-text.ts`.
- Articles 31, 31D and 32A are marked `omitted`, matching the source edition. Their edition notes are stored separately in `officialArticleEditionNotes`.
- All other articles are discoverable by their verified structural placement. They show "Official text is unavailable in this offline edition" until their wording is audited and transcribed.
- The Articles directory (`src/app/articles/index.tsx`) lists every Article in catalog order. It has an offline search field (exact Article number, e.g. `21`, `21A`, `371-I`, or a title phrase), a Part filter, a Clear filters control and an empty state. Article cards in this screen also show the Part number. Selecting an Article opens the existing reader.
- All 12 Schedules are reader content. Their official text and footnotes come from the sixth edition PDF (printed pages 253–350) and are stored in `src/data/schedule-content.ts`, separate from the schedule metadata and from Article data. On the Home screen, Parts, Search, Articles and Schedules are available; Amendments is still a disabled "Coming soon" tile.
- Do not add a backend, auth, AI, notifications, analytics or a state-management library unless the user asks.

## Critical user instruction

The user specifically said: **“dont add copy yet just do other improvements.”**

Do not add clipboard support, a Copy button, or a clipboard package unless the user later changes this instruction. Share is implemented separately and is allowed.

## Source metadata

`src/data/sources.ts` defines two sources:

- `constitutionSource` — Government of India, Ministry of Law and Justice, Legislative Department. **Sixth pocket-size English-Hindi diglot edition, as on 1 May 2026.** Used for Part and article catalog metadata and for articles without bundled text.
- `verifiedTextSource` — same department. **Fourth English-Kannada diglot edition, as on 11 November 2025.** Used as `sourceId` for the bundled text of Articles 1–35, which was transcribed from that PDF.

Preserve these records unless the user verifies a correction from the primary source. The `constitutionSource.url` points to a PDF under the Legislative Department's `/uploads/2025/07/` path even though the edition is dated 2026. Confirm the URL on the official site before relying on it.

## Project layout

- `src/app/` — Expo Router screens: `index` (home), `parts/index` (Parts list), `parts/[partId]` (Part page with article list), `articles/index` (Articles directory), `article/[articleId]` (reader), `search` (search screen), `_layout` (root stack and providers).
- `src/components/` — shared screen shell/header, themed text, Part and Article cards.
- `src/context/reader-preferences.tsx` — session-only reader preferences: theme (`dark`/`light`), text size (`small`/`medium`/`large`) and bookmarked article IDs. Provided above the router stack from `src/app/_layout.tsx`.
- `src/data/constitution.ts` — local typed Parts and article metadata, lookups, ordered navigation helpers (`getArticlePosition`, `findArticleByNumber`) and `validateConstitutionLibrary()`.
- `src/data/official-article-text.ts` — structured official paragraphs and edition notes for Articles 5–35.
- `src/data/search.ts` — offline search over Parts and articles, with optional Part and status filters, and text excerpts from bundled paragraphs.
- `src/data/article-directory.ts` — offline Articles directory filter: exact Article number matching (`parseArticleNumberQuery`, `articleNumberKey`) and title search. Number suffixes and punctuation are handled: `21`, `21A`, `371-I` and `371I` are distinct rules.
- `src/data/schedules.ts` — metadata for all 12 Schedules (name, official heading/title, short description, article reference, subject keywords, source pages, verification status), plus `getScheduleById` and `getSchedulePosition` for Previous/Next navigation.
- `src/data/schedule-content.ts` — official Schedule text as ordered blocks (`heading`, `paragraph`, `subparagraph`, `entry`, `quote`) and separate edition-note/footnote lists. Generated from the official sixth-edition PDF without AI summaries.
- `src/data/schedule-directory.ts` — offline Schedule search: number and ordinal matching (`5`, `5th`, `Fifth`, `schedule 5`) and title/subject search.
- `src/app/schedules/index.tsx` — Schedules directory screen with search, count, Clear search and empty state.
- `src/app/schedules/[scheduleId].tsx` — Schedule reader with title, reference, official text blocks, edition notes, source details, text-size and theme controls, Previous/Next and a Back to all Schedules control.
- `src/components/schedule-card.tsx` — Schedule card used by the directory.
- `src/data/sources.ts` — the two source records described above.
- `src/types/constitution.ts` — `Article`, `ArticleParagraph`, `ConstitutionPart` types.
- `src/constants/theme.ts` — centralized light/dark colors, fonts, spacing and layout constants.
- `src/hooks/use-theme.tsx` and color-scheme hooks — theme resolution and reader override.
- `tests/part-number.test.mjs` — unit tests for Part number parsing (`npm run test:search`).
- `tests/article-directory.test.mjs` — unit tests for Articles directory number and title filtering.
- `tests/schedule-directory.test.mjs` — unit tests for Schedule number, ordinal, title and subject search.
- `tests/schedule-content.test.mjs` — data checks for all 12 Schedules, their entry counts and key content.
- `phase_1.md`, `phase_2.md`, `phase_2.5.md`, `phase_3.md` — earlier phase specifications (historical reference).
- `phase1-preview.html` and `preview-server.cjs` — optional standalone browser mock of the Phase 1 screens.

Stack versions in `package.json`: Expo `^58.0.20`, React Native `0.88.0`, React `19.3.0`, Expo Router `~58.0.27`, TypeScript `~6.0.3`. No clipboard package is present or wanted for now.

## Reader features in code

The dynamic article screen (`src/app/article/[articleId].tsx`) includes:

- Dark/light reader theme override, kept per session and across Article route changes.
- Small/medium/large legal-text sizes (16/18/21 px) that affect legal text and clause labels, not the rest of the interface.
- Session-only bookmark state from `useReaderPreferences`. It resets when the app restarts. There is no persistence or database.
- Native React Native `Share.share()` on iOS/Android, and Web Share API with a browser alert fallback on web.
- Official text visually separated from editorial notes and edition notes. Existing notes should not be rewritten without checking the source edition.
- Dynamic previous/next navigation and calculated "Article X of Y" progress, derived from stable article IDs and explicit ordering. Navigation crosses Part boundaries and keeps Article 21A in sequence.
- A restrained 280 ms native-driver horizontal transition for next/previous navigation. The controls are disabled during the transition. The existing native stack animation remains for moving between Part and Article screens.
- Scroll-to-top control that appears after scrolling, animates, and is hidden from accessibility while inactive.
- Source block kept distinct from legal text, including the text-verification status.
- Accessibility labels on key reader controls, with reader action buttons at least 46 px tall. Text-size controls are 40 px tall and can be raised to 44 px in further polish.

Unknown Part or article IDs show fallback screens. `getArticleById` always resolves articles from the central data source.

## Known open items

1. Confirm `constitutionSource.url` in `src/data/sources.ts` against the official Legislative Department site. The edition date and the upload path differ.
2. `README.md` says the bundled articles are sourced from the sixth edition, while the code assigns `verifiedTextSource` (Fourth English-Kannada edition, 11 November 2025) to the Article 1–35 text. Check the wording against the code and the source PDFs.
3. Reader preferences (theme, text size, bookmarks) do not persist across app restarts. AsyncStorage is not installed. Do not claim restart persistence until it is installed and hydration/save logic is complete.
4. Articles 36 onward have catalog metadata only. Add text only after verifying and transcribing it from an authoritative source. Never paraphrase legal text or merge editions silently.
5. Amendment histories are not yet reader content.
6. Text-size control hit targets are 40 px; raise them to at least 44 px if it fits cleanly.
7. Schedule text was extracted from the official sixth-edition PDF. The wording, numbering and footnotes are kept, but the PDF's footnote reference markers stay inline, tables (First and Fourth Schedules) are rendered as `entry — value` text, and entries shown only as asterisks (omitted entries) in the PDF are not displayed. No Schedule text has been checked by a human against the printed page yet.

## Working approach

- Inspect before editing and preserve the Expo Router architecture.
- Keep official constitutional data separate from UI.
- Prefer small changes and existing React Native primitives.
- Do not add packages without a clear need.
- Run `npm run typecheck`, `npm run lint`, `npm run format:check` and `npm run test:search` after changes.
- Manually check screens at narrow phone widths (~320 px) when UI changes. A passing build is not a visual check.

## Verification status at handoff

Typecheck, lint, formatting check, unit tests and Expo web export passed during earlier phases. Phase 7 adds `npm run test:schedules`. Interactive browser/device visual inspection has not been recorded since the latest UI changes.
