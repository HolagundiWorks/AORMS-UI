# @aorms/ui-tokens — AORMS-UI design tokens

The one token source of the AORMS Suite, kept in AORMS-UI for the web, desktop and mobile apps alike (owner decision 2026-12-01; AORMS
repository `docs/04-design/DESIGN_TOKENS.md`, ADR-0008). It generates each platform's native theme:

| Output | Consumer | Use |
|---|---|---|
| `dist/css/aorms-tokens.css` | AORMS-Hub web | `--aorms-*` custom properties; light on `:root`, dark under the system preference or `data-aorms-theme="dark"` |
| `dist/xaml/AormsTokens.Light.xaml`, `.Dark.xaml` | AORMS-Works (WinUI 3) | `Aorms<Name>Color` / `Aorms<Name>Brush`, `AormsSpace01…09`, `AormsBorder*`, `AormsRadiusSurface`, `AormsFont*` |
| `dist/compose/AormsTokens.kt` | AORMS-Mobile (Jetpack Compose) | `AormsTokens.light` / `.dark` (`AormsColors`), spacing in `dp` |

The values are the existing ones, not new choices: AORMS-Hub web (`HolagundiWorks/AORMS-Hub`, `web/app/globals.scss`, `docs/esti/AORMS-WEB-BRANDING-GUIDE.md`) and IBM
Carbon v11 themes white and g100 (`@carbon/themes` 11.86.0, read from the installed package). Three dark-theme values with no existing
source use Carbon palette colours (Gray 20, Gray 30, Orange 40) and are marked in the token file.

The colour rule they encode: **ink and white are structure; `activity` (Radiant Orange) marks what is selected, current or live and never
carries text, links or buttons** (white on it is 3.29:1). Orange text uses `activity-text`.

```sh
npm run build   # regenerate dist/ after changing tokens/aorms.tokens.json
npm test        # parity, contrast (WCAG AA), source values, every token on every platform, dist/ freshness
```

`dist/` is committed so that each app's repository (AORMS for the web Hub, AORMS-Works, AORMS-Mobile) copies a pinned version of the
generated files; no app keeps its own colour values. MIT licence, like the rest of AORMS-UI.
