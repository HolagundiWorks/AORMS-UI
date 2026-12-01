# Conventions

- **Tokens live in `design-tokens/` only;** apps copy the generated files and never set a token value themselves.
- **Colour rule:** ink and white are structure; Radiant Orange `#FF4F18` is activity only.
- **Colours only in `Aorms.Ui/Themes/`.** Controls take brushes from theme resources with a fallback equal to the theme value.
- **Brand art is generated** by `tools/Brand`; do not hand-edit generated PNG or ICO files.
- **Accessibility:** WCAG 2.2 AA (text 4.5:1, component edges 3:1).
- **Git.** Add files by name; the default branch is `master`.
