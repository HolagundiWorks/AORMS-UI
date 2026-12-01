# Architecture

- `design-tokens/` every AORMS Suite design token (one W3C token file) and its generated CSS, XAML and Compose outputs.
- `Aorms.Ui/` the WinUI class library: `Themes/` (light and dark themes; per-app accents in `SuiteAccent.<Name>.xaml`, to be replaced by the
  generated tokens), controls, widgets, `SuiteBrand.cs`.
- `brand/` generated marks, icons and tiles per app (`hub`, `works`, `form`), the suite mark (`suite`) and the AI orb (`ai`).
- `tools/Brand` generates the brand art; `tools/make-variants.mjs` generates the theme variants.
- `external/` is vendored (WindowsCommunityToolkit, WinUI-Gallery) and never edited.
