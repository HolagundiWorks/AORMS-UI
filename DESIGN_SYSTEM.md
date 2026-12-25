# AORMS productive UI: Carbon visuals, native interaction

Carbon governs the content's color, typography, spacing, layout and optional motion. WinUI 3 owns the desktop shell, control templates, behavior, focus, keyboard operation and OS integration. Web and Android keep their native component stacks. The canonical token document is unchanged in location; its opt-in `productiveWinUI` profile supersedes per-app accents **inside adopted desktop content only**. Neither product marks nor the existing default themes and pinned app outputs change on this branch.

## Fit and adoption

| Guideline | AORMS-UI implementation | Remaining adoption work |
| --- | --- | --- |
| Gray 10 / Gray 100 and Blue 60 actions | Generated, page-scoped semantic dictionaries; one blue action family; Windows system colors in High Contrast | Install in a real page; Windows theme and control-state smoke test |
| Productive type and Carbon spacing | Plex Sans/Mono font stacks, 12–32 DIP named text styles, spacing resources | Ensure Plex is installed or packaged by the host; test fallback and text scaling |
| Adaptive form composition | Shared five-band content metrics and native form panel; [estimate example](examples/EstimateForm.xaml) | Bind fields, validation and actions in the real Esti screen |
| Windows-native interaction | Built-in accent Button and native field controls; no replacement templates or geometry overrides | Test Tab/Shift+Tab, keyboard shortcuts, focus and automation on a real page |
| Productive motion | Generated timings and Bézier points; native motion unchanged | Custom effects must be disabled when Windows animation effects are off |
| Other compositions and charts | Composition rules below | Implement and validate dashboard, list-detail, data workspace, editor/inspector and charts in consuming apps |

## Install the opt-in profile

Merge these in the **page's** resources (see the estimate example), after the host has loaded `XamlControlsResources`. The two files are additive; do not globally replace `SuiteStyles.xaml` or the existing accent files.

```xml
<ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/Productive/ProductiveColors.xaml"/>
<ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/Productive/ProductiveStyles.xaml"/>
```

Use `ThemeResource` for colors and `StaticResource` for non-themed type and spacing. Use `ProductivePrimaryButtonStyle` for the primary action; it is based on the native `AccentButtonStyle` and the theme maps regular, hover, pressed and disabled colors without a custom template. Native input, selection and focus behavior remain in place. In High Contrast the productive brushes use Windows system colors and the native button uses the Windows highlight and disabled system colors. Use native control or OS-supported states rather than painting focus or disabled state yourself.

Use `ProductiveLinkBrush` on the background and first two layers, and `ProductiveLinkOnLayer03Brush` on the darkest raised surface. The light link uses Blue 70 to clear normal-text contrast; Blue 60 remains the primary button fill and light focus color. Pair support colors with labels, icons and neutral text; do not use them as general text foregrounds. Show only one primary action per task context. Use `ElementTheme.Default` for System preference, or `Light`/`Dark` at the host root; the legacy two-choice switch is unchanged.

IBM Plex Sans and Mono are resolved by installed family name; if absent, the profile uses the documented Windows fallback fonts. Brand wordmark type remains separate. For redistributed Plex fonts, include the IBM license and ship tested font files with the application.

## Compose the content, not the shell

Measure the content viewport after navigation and inspectors. Grid breakpoints are 672, 1056, 1312 and 1584 DIPs; the generated metrics provide 4, 8 or 16 columns and the requested margins and gutters. For a structured form, use one vertical scroll, section headings and short groups of related fields. The form grid places two fields side by side when the viewport permits; at compact widths it stacks them in the same reading and keyboard order.

- **Dashboard:** align key numbers, charts and recent work in grid modules; use layers, not nested cards.
- **List–detail:** keep search with the list; show details beside it when wide and as a separate view when compact.
- **Data workspace:** give the table the available width; group filters and selection actions instead of boxing each control.
- **Editor–inspector:** allow the work surface to grow; dock the inspector when wide and move it to a contextual pane when compact.
- **Shell:** use native NavigationView, Frame, CommandBar, BreadcrumbBar, TabView, MenuFlyout, ContentDialog and InfoBar as appropriate. Keep Fluent icons and Windows window management.
- **Charts:** prefer a compatible WinUI chart or custom layer; pick only after testing licensing, keyboard access and high contrast. Standardize labels, units, number formats, legends and tooltips. Offer a data table alternative. Use blue for single-series data; use semantic colors only for status.
- **Motion:** use generated timings and easing for useful feedback, not decorative effects. Before starting a custom transition, use `ProductiveMotion.EffectiveDuration` and apply the final state immediately when it returns zero. Keep the native control animations.

Adopt the Esti structured-form pattern first. Before wider rollout, run the sample in a consuming Windows app, check widths just below and above each breakpoint, exercise keyboard/focus order, and verify Light, Dark, Windows Contrast Themes, display scaling and text scaling. Build a Windows gallery and versioned NuGet package only after the native pilot is verified. The sample is a layout reference; it is not a wired screen or published package.

```sh
cd design-tokens
npm run build:productive
npm test
```

Reference: [Carbon color tokens](https://www.carbondesignsystem.com/building-blocks/foundations/color/tokens), [Carbon typography](https://www.carbondesignsystem.com/building-blocks/foundations/typography/overview), [Carbon 2x Grid](https://www.carbondesignsystem.com/building-blocks/foundations/2x-grid/overview), [Carbon motion](https://www.carbondesignsystem.com/building-blocks/foundations/motion/overview), and [WinUI XAML theme resources](https://learn.microsoft.com/windows/apps/develop/platform/xaml/xaml-theme-resources).
