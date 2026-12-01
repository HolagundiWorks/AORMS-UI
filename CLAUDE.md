# AORMS-UI (formerly MynaUI): rules for coding agents

> **AORMS-UI (2026-12-01).** This repository is AORMS-UI: all design tokens of the AORMS Suite live here, for web, desktop and mobile.
> Change colours, type, spacing and borders in `design-tokens/tokens/aorms.tokens.json`, run `npm run build` and `npm test` in
> `design-tokens/`, and copy the generated files into the apps; never set a token value in an app. The suite's colour rule (AORMS ADR-0008,
> owner answer Q-6) is ink and white for structure and Radiant Orange for activity only, with no per-app accent fills. **Not adopted yet in
> `O.Ui`:** its `Themes/` still hold the pure-white/pure-black themes and per-app accents described below; replacing them with the
> generated XAML changes every app that references `O.Ui`, so it is its own step with all three builds.

This repository (`HolagundiWorks/AORMS-UI`, renamed from `MynaUI` on 2026-12-01) holds the shared WinUI 3 library of the former Myna suite (assembly `O.Ui`): themes, controls, brand art and the brand generator. It is consumed by MynaHub (frozen; successor AORMS-Hub), MynaOps and MynaCAD (archived; successor AORMS-Works, which keeps its own copy) through relative project references (`..\..\..\MynaUI`), so the clone folder must stay named `MynaUI` beside the other repos, whatever the repository's name. Keep `O.Ui`, `SuiteBrand` and the brand art on the Myna names until the token adoption step replaces them. Brand guide: `docs/BRANDING.md` in any app repo (identical copies).

## Rules
- **A change here changes three apps.** After editing `O.Ui`, build all three: `dotnet build native/Adms.Desktop/Adms.Desktop.csproj -c Release -p:Platform=x64` (MynaHub), `dotnet build BBSDesktop/BBSApp/BBSApp.csproj -c Release -p:Platform=x64 -p:WindowsPackageType=None` (MynaOps), `dotnet build apps/aad-winui/Aad.WinUi.csproj -c Release -p:Platform=x64` (MynaCAD). Build this library with `dotnet build O.Ui/O.Ui.csproj`.
- **Colours only in `O.Ui/Themes/`.** Two themes: pure white (`#FFFFFF` surfaces, `#000000` text) and pure black; accents are per app (`SuiteAccent.<App>.xaml`). Do not hard-code colours in controls; code-built controls take brushes from theme resources with a fallback equal to the theme value.
- **Brand art is generated.** Marks, icons and lockups come from `tools/Brand` (`dotnet run --project tools/Brand -- <dir>`), then are copied into `brand/` and each app's Assets. Do not hand-edit generated PNG/ICO. Three-circle mark on each app's colour; the orb is the AI agent's symbol.
- **`external/` is vendored** (WindowsCommunityToolkit, WinUI-Gallery): never edit it.
- **Accessibility.** Contrast pairs are checked by `tools/a11y/contrast.mjs` in MynaHub; keep WCAG 2.2 AA (text 4.5:1, component edges 3:1).
- Say only what you built or ran. Git: add files by name, never `git add -A`; the default branch is `master`.
