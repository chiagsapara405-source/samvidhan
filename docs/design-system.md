# Samvidhan Design System

Stage A establishes a shared visual identity and design system. It does not redesign the
screens, the home page or the startup screen. All existing routes, data and features stay the
same.

**Brand tagline:** "A living record of the Republic."

**Visual direction:** Premium Editorial Library. Use an editorial hierarchy, generous
whitespace, restrained rounded corners, subtle borders and minimal iconography. Avoid
dashboard layouts, heavy gradients, glassmorphism and decorative 3D elements.

## Where the system lives

| Path                              | Purpose                                                                              |
| --------------------------------- | ------------------------------------------------------------------------------------ |
| `src/theme/tokens.ts`             | Colour palettes, typography, spacing, radii, borders, elevation, layout, icons       |
| `src/theme/motion.ts`             | Motion durations, easing, distances, stagger and reduced-motion helper               |
| `src/theme/brand.ts`              | Brand name, wordmark text, tagline and locked brand colours                          |
| `src/theme/index.ts`              | `DesignTheme`, `lightTheme`, `darkTheme`, `getDesignTheme`, compatibility exports    |
| `src/hooks/use-theme.tsx`         | `useTheme`, `useDesignTheme`, `useThemeMode`, `ThemeOverrideProvider`                |
| `src/hooks/use-reduced-motion.ts` | `useReducedMotion()` for system Reduce Motion                                        |
| `src/components/ui/`              | Theme-aware primitives: `Screen`, typography, `Button`, `Surface`, `Divider`, `Icon` |
| `src/constants/theme.ts`          | Compatibility re-exports of the old `Colors`, `Fonts`, `Spacing` and layout names    |
| `src/global.css`                  | Web font fallback stacks                                                             |

Never write raw hex, `rgba()` or font family strings in a screen. Import tokens or use the
theme through `useDesignTheme()`.

## Colour tokens

The brand colours are locked:

| Brand token               | Light     | Role                                  |
| ------------------------- | --------- | ------------------------------------- |
| Background / Paper        | `#F4F0E7` | App background in light               |
| Primary / Midnight Navy   | `#172333` | Primary action and brand ink          |
| Accent / Burnished Copper | `#B66A45` | Brand accent, rules, decorative marks |
| Border / Soft Stone       | `#DCD3C3` | Default subtle border                 |
| Primary text              | `#252A30` | Main text in light                    |

### Semantic tokens

Use the semantic name, not the raw colour. The full list is in `src/theme/tokens.ts`.

| Token                       | Light                    | Dark                   | Use                                            |
| --------------------------- | ------------------------ | ---------------------- | ---------------------------------------------- |
| `background`                | `#F4F0E7`                | `#10151D`              | Screen background                              |
| `surface`                   | `#FBF8F2`                | `#181F2A`              | Cards and panels                               |
| `surfaceReading`            | `#FCFAF5`                | `#1A212C`              | Official text cards                            |
| `surfaceSelected`           | `#E9E2D5`                | `#243040`              | Selected chips and controls                    |
| `surfaceMuted`              | `#EFE9DE`                | `#141B24`              | Low-emphasis grouped areas                     |
| `border`                    | `#DCD3C3`                | `#2D3644`              | Default borders and dividers                   |
| `borderStrong`              | `#B8AB96`                | `#3D4A5C`              | Decorative strong rules                        |
| `controlBorder`             | `#8D806B`                | `#69768A`              | Input and secondary button borders (meets 3:1) |
| `text`                      | `#252A30`                | `#F1ECE2`              | Primary text                                   |
| `textSecondary`             | `#5A6068`                | `#B7B3AA`              | Supporting text and metadata                   |
| `accent`                    | `#B66A45`                | `#C68B66`              | Copper for decoration, borders and large marks |
| `accentText`                | `#8A4B2D`                | `#D9A27F`              | Copper for text and icons (meets 4.5:1)        |
| `accentSoft`                | `#EFE0D5`                | `#2A211B`              | Soft copper tint surface                       |
| `actionPrimaryBackground`   | `#172333`                | `#E8E1D3`              | Primary button fill                            |
| `actionPrimaryText`         | `#FBF8F2`                | `#172333`              | Primary button label                           |
| `actionSecondaryBackground` | `#FBF8F2`                | `#1D2531`              | Secondary button fill                          |
| `actionSecondaryText`       | `#252A30`                | `#F1ECE2`              | Secondary button label                         |
| `scrim`                     | `rgba(17, 22, 31, 0.56)` | `rgba(4, 7, 11, 0.72)` | Modal backdrop                                 |
| `focusRing`                 | `#B66A45`                | `#D9A27F`              | Keyboard focus outline                         |

### Contrast rules

- The locked copper `#B66A45` is 3.59:1 on light paper. Do not use it for small text on light
  surfaces. Use `accentText` (`#8A4B2D`, 5.9–6.3:1) for copper text and icons.
- `textSecondary` meets 4.5:1 on both `background` and `surface` in both themes.
- `controlBorder` meets 3:1 against the light and dark backgrounds and surfaces.
- The dark palette is a separate deep navy/charcoal design with warm-white text and muted
  copper. It is not an inverted light theme.
- Legacy keys `backgroundElement`, `backgroundReading` and `backgroundSelected` remain as
  aliases of `surface`, `surfaceReading` and `surfaceSelected`. New code uses the new names.

## Typography

Fonts are loaded in `src/app/_layout.tsx` with `expo-font` from `@expo-google-fonts/lora` and
`@expo-google-fonts/inter`. The splash screen stays visible until the fonts load.

- **Editorial headings:** Lora (`Lora_400Regular`, `Lora_500Medium`, `Lora_600SemiBold`,
  `Lora_700Bold`).
- **Body, buttons and navigation:** Inter (`Inter_400Regular`, `Inter_500Medium`,
  `Inter_600SemiBold`, `Inter_700Bold`).
- **Metadata:** Inter Medium (`Inter_500Medium`).

Each weight is a separate family. Do not combine a custom family with `fontWeight`: Android can
fall back to a system font. `ThemedText` maps legacy `fontWeight` values to the matching family
for existing screens; new code should select the family through a typography token.

| Token           | Family         | Size / line height    | Use                                  |
| --------------- | -------------- | --------------------- | ------------------------------------ |
| `display`       | Lora SemiBold  | 40 / 48               | Home wordmark and hero               |
| `h1`            | Lora SemiBold  | 32 / 40               | Page and article title               |
| `h2`            | Lora SemiBold  | 26 / 34               | Section and feature title            |
| `h3`            | Lora SemiBold  | 21 / 29               | Sub-section and screen header        |
| `bodyLarge`     | Inter Regular  | 18 / 29               | Reading text, large body             |
| `body`          | Inter Regular  | 16 / 26               | Standard body                        |
| `bodySmall`     | Inter Regular  | 14 / 22               | Supporting copy                      |
| `button`        | Inter SemiBold | 15 / 20               | Button labels                        |
| `navigation`    | Inter Medium   | 13 / 18               | Bottom navigation and secondary menu |
| `metadata`      | Inter Medium   | 12 / 16, tracking 1.2 | Eyebrows, counters, control labels   |
| `metadataSmall` | Inter Medium   | 11 / 15, tracking 1.4 | Small metadata labels                |
| `eyebrow`       | Inter SemiBold | 12 / 18, tracking 1.6 | Editorial eyebrow                    |

Reader text sizes are in `readingSizes`: small 16/26, medium 18/29, large 21/34. The reader
text-size control keeps using these values.

## Spacing, radii, borders and elevation

- **Spacing:** `none 0`, `xxs 2`, `xs 4`, `sm 8`, `md 12`, `lg 16`, `xl 20`, `2xl 24`,
  `3xl 32`, `4xl 40`, `5xl 48`, `6xl 64`.
- **Radii:** `none 0`, `xs 2`, `sm 4`, `md 8` (buttons, inputs), `lg 12` (cards),
  `xl 16` (feature surfaces), `pill 999` (chips). Prefer `md` and `lg`; avoid large rounding.
- **Borders:** `none 0`, `hairline`, `thin 1`, `accent 2`, `strong 3`.
- **Elevation:** `none`, `sm`, `md`. Prefer a border over a shadow. Android uses low
  `elevation` values (1 and 3). Dark surfaces rely on tone and borders.
- **Layout:** `contentMaxWidth 720`, horizontal screen padding 24, top padding 20, bottom 36,
  screen gap 24, minimum touch target 44, control height 48. `bottomNavHeight` (64) and
  `bottomNavContentInset` (96) are reserved for Stage B.

## Theme usage

```tsx
import { useDesignTheme, useTheme, useThemeMode } from '@/hooks/use-theme';

const { colors, spacing, radii, typography, motion } = useDesignTheme(); // full theme
const colorsOnly = useTheme(); // palette only (existing API)
const mode = useThemeMode(); // 'light' | 'dark', includes reader override
```

- `app.json` uses `userInterfaceStyle: "automatic"`, so the system appearance drives the theme.
- `ThemeOverrideProvider` keeps the reader's manual light/dark choice working per session.
- `lightTheme` and `darkTheme` from `@/theme` are stable objects for non-hook use.
- The root layout also builds the Expo Router navigation theme from the active palette.

## Primitives

Import from `@/components/ui`.

### Screen

```tsx
import { Screen } from '@/components/ui';

<Screen contentStyle={{ gap: 16 }}>{children}</Screen>;
```

Provides the background, safe area, centered 720 px measure, 24 px side padding and standard
vertical rhythm. Set `scroll={false}` for fixed layouts. `ScreenShell` from
`@/components/screen-shell` is now an alias of `Screen` for existing screens.

### Editorial headings and text

```tsx
import { BodyText, EditorialHeading, MetadataLabel, SectionHeading } from '@/components/ui';

<EditorialHeading level="h1">Article 21</EditorialHeading>
<EditorialHeading level="h2">Protection of life and personal liberty</EditorialHeading>
<BodyText>Body copy in Inter.</BodyText>
<BodyText size="sm" tone="muted">Supporting copy.</BodyText>
<MetadataLabel>Article 21</MetadataLabel>
<MetadataLabel tone="accent">Amendment 42</MetadataLabel>
<SectionHeading eyebrow="Part III" title="Fundamental Rights" description="Articles 12–35." />;
```

- `EditorialHeading`: `level` = `display | h1 | h2 | h3`, `color` = any palette token, default
  `text`. Uses Lora and the header accessibility role.
- `BodyText`: `size` = `sm | md | lg`, `tone` = `default | muted | accent`. Uses Inter.
- `MetadataLabel`: `size` = `sm | md`, `tone` = `muted | default | accent`, uppercase by default.
- `SectionHeading`: optional `eyebrow`, Lora `title`, optional muted `description`.

### Buttons

```tsx
import { Button, PrimaryButton, SecondaryButton } from '@/components/ui';

<PrimaryButton label="Read the Constitution" onPress={openParts} />
<SecondaryButton label="Go back" onPress={goBack} fullWidth />
<Button label="Share" variant="secondary" size="sm" icon={<Icon name="share" />} onPress={share} />;
```

- Variants: `primary` and `secondary`. Sizes: `sm` (44 px), `md` (48 px), `lg` (52 px).
- Use one primary button per action group. Use secondary buttons for alternative actions.
- Press feedback is opacity only, so reduced motion needs no special case.
- `disabled` sets opacity to 0.5 and exposes the disabled accessibility state.

### Surface / Card

```tsx
import { Card, Surface } from '@/components/ui';

<Surface tone="default" padding="lg">
  <BodyText>Card content</BodyText>
</Surface>;

<Card onPress={openArticle} accessibilityLabel="Article 21">
  <EditorialHeading level="h3">Article 21</EditorialHeading>
</Card>;
```

- `tone`: `default | reading | selected | accent`.
- `padding`: any spacing token. `elevation`: `none | sm | md`. `bordered`: true by default.
- When `onPress` is set, the surface is an accessible button with restrained press opacity.

### Divider

```tsx
import { Divider } from '@/components/ui';

<Divider />
<Divider tone="strong" inset={16} />
<Divider tone="accent" vertical />
```

Hairline rule, hidden from screen readers. Defaults to the `border` token.

## Iconography

Use `Icon` from `@/components/ui`. The icon set lives in `src/components/ui/icon.tsx`.

```tsx
import { Icon } from '@/components/ui';

<Icon name="arrowRight" />
<Icon name="bookmark" size="sm" color="accentText" />
<Icon name="search" label="Search" />
```

- Current style: minimal Inter Medium glyphs from one set, one size scale
  (`sm 16`, `md 20`, `lg 24`, `xl 32`) and theme colours.
- Available names: `back`, `forward`, `arrowRight`, `arrowLeft`, `arrowUpRight`, `arrowUp`,
  `chevronDown`, `search`, `close`, `check`, `bookmark`, `bookmarkFilled`, `share`, `menu`,
  `home`.
- Decorative icons are hidden from accessibility. Pass `label` only when the icon is the only
  content of a control.
- Keep the icon name API stable if the glyphs are later replaced by a vector set.
- Future vector set rules: 24 px grid, 1.5 px strokes, rounded caps and joins, outline as the
  default and a filled variant only for selected states. Do not mix icon families.

## Brand emblem and wordmark requirements

The emblem and custom wordmark are a locked brand decision, but the artwork is **not created
in Stage A**. Do not present the Expo placeholder icons as the Samvidhan brand. The planned
artwork must follow these rules:

### Original constitutional emblem

- Must be original artwork. Do not copy or imitate the State Emblem of India, the official
  Ashoka Chakra rendering, a government seal or any State crest. The app is independent and
  not affiliated with the Government of India.
- Concept direction: a compact editorial seal. For example, a fine-line open book or page
  within a circular ring, or a simplified 24-spoke wheel motif paired with a lamp or pillar
  abstracted into original geometry. Any wheel motif must be clearly original, not the
  official Ashoka Chakra.
- Style: flat vector geometry, fine lines, no gradients, no shadows, no 3D, no tricolour.
- Colours: Midnight Navy `#172333` on paper `#F4F0E7`; warm white `#F1ECE2` on dark
  `#10151D`; Burnished Copper `#B66A45` as a small accent only. Provide a single-colour
  monochrome version for Android themed icons and small sizes.
- Clear space: at least the width of one emblem spoke unit (or 25% of the emblem width) on
  all sides. Minimum size: 24 px for the full emblem; 16 px only with the simplified
  favicon variant.
- Accessibility: mark the emblem decorative when it sits beside the wordmark; never rely on
  the emblem alone to explain the app.

### Custom SAMVIDHAN wordmark

- Custom drawn lettering for **SAMVIDHAN** in uppercase. Do not simply typeset Lora as the
  final wordmark. Start from Lora's editorial contrast and refine spacing, terminals and
  unique letter details so the wordmark is recognisable on its own.
- Wide, calm tracking; strong baseline; no outlines, bevels, gradients or shadows.
- Primary colour: Midnight Navy on light, warm white on dark. Copper is reserved for a thin
  rule or small mark, not for the whole wordmark.
- Lockups: horizontal (emblem left, wordmark right) is primary; stacked (emblem above
  wordmark above tagline) is for the startup and home use; standalone emblem for the app icon.
  The tagline "A living record of the Republic." is set in Inter Medium, sentence case, below
  the wordmark.
- Clear space: one emblem width around the lockup. Minimum horizontal lockup width: 120 px.
  Do not use the wordmark below 10 px cap height.
- Planned deliverables (not yet created): SVG masters plus PNG exports at 1x/2x/3x for light,
  dark and monochrome in `assets/images/brand/`. App icon, adaptive icon, splash and favicon
  updates belong to a later stage. Current `assets/images/icon.png` and the Expo tab icons are
  still placeholder assets from the template.

## Motion

Tokens are in `src/theme/motion.ts` and are also available from `useDesignTheme().motion`.

| Group      | Values                                                                                              |
| ---------- | --------------------------------------------------------------------------------------------------- |
| `duration` | `instant 0`, `fast 120`, `quick 180`, `base 240`, `moderate 280`, `slow 420`, `deliberate 600` (ms) |
| `easing`   | `standard`, `enter`, `exit`, `inOut`, `gentle`, `linear`                                            |
| `distance` | `xs 4`, `sm 8`, `md 12`, `lg 20`, `readerTransition 28` (px)                                        |
| `stagger`  | `fast 32`, `base 48`, `slow 64` (ms)                                                                |
| `opacity`  | `pressed 0.72`, `disabled 0.5`                                                                      |
| `scale`    | `press 0.985`                                                                                       |

Conventions for Stage B and later:

- Use React Native `Animated` with `useNativeDriver: true` for opacity and transform.
  `react-native-reanimated` is already a dependency but is not required; do not add another
  animation library.
- Animate only opacity and transform on Android. Do not animate layout properties such as
  height, width or margin.
- Use `fast` for press feedback, `quick` for small reveals, `base` or `moderate` for content
  and reader transitions, and `slow` only for deliberate page transitions.
- No continuous, looping or decorative animation. No parallax or 3D.
- Respect reduced motion: call `useReducedMotion()` and pass durations through
  `resolveMotionDuration(ms, reduceMotion)`. Remove translation distances and use instant
  opacity changes when reduced motion is on. Scroll-to-top should jump without animation.
- The existing article reader transition (`280 ms`, `28 px`, cubic ease-out) and scroll-to-top
  reveal (`180 ms`) now use these tokens and the reduced-motion hook. Schedule and detail
  screens have no custom animation.

## Navigation direction (Stage B, not implemented)

The locked direction is **Hybrid navigation**: a bottom navigation bar with an elegant
secondary menu for the full directory. It is not built in Stage A. Routes, screen names and
existing navigation behaviour are unchanged. Layout tokens `bottomNavHeight` and
`bottomNavContentInset` are reserved for it, and `navigation` typography (Inter Medium 13/18)
is defined for its labels.

## Accessibility rules

- Interactive targets are at least 44 × 44 px. Buttons use 44/48/52 px heights.
- Keep 4.5:1 contrast for body text and 3:1 for control borders and large text. Use
  `accentText`, not `accent`, for copper text on light surfaces.
- Give every icon-only control an `accessibilityLabel` and hide decorative icons.
- Support system dark mode and the reader theme override. Never hardcode a light-only colour.
- Honour Reduce Motion with `useReducedMotion`.

## Rules for new screens

1. Start with `<Screen>` and place content in this order: screen header, editorial heading,
   supporting body, controls, surfaces, metadata/source block.
2. Use `EditorialHeading`, `SectionHeading`, `BodyText` and `MetadataLabel` instead of
   ad-hoc font sizes.
3. Use `Surface` for cards and `PrimaryButton` / `SecondaryButton` for actions. Do not invent
   a third button style; add a documented variant to the primitive if truly needed.
4. Use spacing, radii, borders, elevation, motion and icon tokens. Raw hex and raw font family
   names in screens are not allowed.
5. Existing screens still use `ThemedText`, `ScreenShell` and legacy colour aliases. They are
   compatible wrappers, not a second design system. Migrate them to the primitives during
   Stage B when a screen is redesigned, and remove the old local styles then.
6. Add a token only when the value has a reusable role. Update this document with any new
   token or primitive.

## Stage A scope and known limitations

- No screen layouts were redesigned. Existing screens now read the new palette, typography and
  border tokens, and the not-found actions use `PrimaryButton`. Their local spacing, radius and
  type sizes are not fully migrated to tokens yet.
- The emblem, custom wordmark, app icon, splash art and web favicon are not created yet.
  Existing icon images remain the template placeholders. `app.json` only updates the system
  appearance to automatic and the splash/adaptive background to the light paper token.
- Icons are text glyphs, not a vector icon font. Some glyphs render through system fallback.
- Bottom navigation and the secondary menu are not implemented.
- `react-native-reanimated` remains installed but unused; no animation dependency was added.
- Fonts are loaded at runtime through `expo-font`; they are not embedded offline beyond the
  package assets.
