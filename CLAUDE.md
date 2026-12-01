# AORMS-UI: rules for coding agents

AORMS-UI is the design system of the AORMS Suite: every design token for web, desktop and mobile, the WinUI library `Aorms.Ui`, and the
brand art with its generator. Suite plan: `HolagundiWorks/AORMS-Hub`, `docs/README.md` (colour rule: ADR-0008).

## Rules
- **Tokens live here only.** Change colours, type, spacing and borders in `design-tokens/tokens/aorms.tokens.json`, run `npm run build` and
  `npm test` in `design-tokens/`, commit the generated `dist/`, and copy the generated files into the apps; never set a token value in an app.
- **Colour rule.** Ink and white are structure; Radiant Orange `#FF4F18` is activity only, never decoration or small text (use
  `activity-text`). `Aorms.Ui/Themes/` still hold per-app accents; replacing them with the generated XAML is its own change.
- **Colours only in `Aorms.Ui/Themes/`.** Code-built controls take brushes from theme resources with a fallback equal to the theme value.
- **`Aorms.Ui` builds on Windows only:** `dotnet build Aorms.Ui/Aorms.Ui.csproj`. AORMS-Works keeps its own copy (`app/Aorms.Ui` in
  `HolagundiWorks/AORMS-Works`); a change meant for it is made there too.
- **Brand art is generated** by `tools/Brand` (Windows): `dotnet run --project tools/Brand -- <dir>`, then copied into `brand/` and the apps'
  assets. Do not hand-edit generated PNG or ICO files.
- **`external/` is vendored** (WindowsCommunityToolkit, WinUI-Gallery): never edit it.
- **Accessibility:** WCAG 2.2 AA (text 4.5:1, component edges 3:1); the token tests check the contrast pairs.
- **Names:** only AORMS Suite names; earlier names are listed in `docs/LEGACY-NAMES.md` of `HolagundiWorks/AORMS-Hub` and nowhere else.
- Say only what you built or ran. Git: add files by name, never `git add -A`; the default branch is `master`.
