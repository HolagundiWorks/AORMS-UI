# AORMS-UI

The design system of the **AORMS Suite** (`HolagundiWorks/AORMS-UI`) and the one home of its design tokens for the web, desktop and mobile
apps. Suite plan: `HolagundiWorks/AORMS-Hub`, `docs/README.md`.

See the [AORMS Suite naming standards](https://github.com/HolagundiWorks/AORMS-Hub/blob/main/docs/ecosystem/BRANDING-STANDARDS.md) for current product and service names.

| Folder | What it is |
|---|---|
| [`design-tokens/`](design-tokens/README.md) | The token source (`tokens/aorms.tokens.json`, W3C format) and its generated CSS (AORMS-Hub), XAML (AORMS-Works) and Compose (AORMS-Mobile) |
| `Aorms.Ui/` | WinUI 3 class library: themes, text styles, control defaults, navigation, widgets. AORMS-Works references this project from a shared checkout |
| `brand/`, `tools/Brand` | The three-circle mark per app (`hub`, `works`, `form`), the suite mark and the AI orb, and their generator |

The suite colour rule (ADR-0008): ink and white are structure, **Radiant Orange `#FF4F18` is activity only**. `Aorms.Ui`'s `Themes/` still
hold per-app accents; moving them onto the generated XAML is the next step.

## Carbon × WinUI productive profile

The [design system guide](DESIGN_SYSTEM.md) covers the opt-in Carbon visual layer, native WinUI controls, adaptive form layout, and the [estimate form example](examples/EstimateForm.xaml). Existing app themes are unaffected until a consumer opts in.

## What is in it
| File | What it does |
|---|---|
| `Themes/SuiteColors.xaml`, `SuiteColors.Dark.xaml` | Carbon Gray 10 and Gray 100 WinUI neutrals generated from the token source |
| `Themes/SuiteAccent.Orange.xaml`, `.Mirage.xaml`, `.Sea.xaml`, `.Sand.xaml` | The accent of each app: fill, hover, pressed, text, selection wash, and the text colour on a fill |
| `Themes/SuiteLight.<Accent>.xaml`, `SuiteDark.<Accent>.xaml`, `SuiteHighContrast.xaml` | Light/dark theme dictionaries per accent, plus high contrast. Generated from `Themes/templates` by `tools/make-variants.mjs` |
| `Themes/SuiteStyles.xaml` | Text styles, control defaults, `SuiteCardGap`, `SuiteRailButtonStyle`, card and chip |
| `Themes/SuiteNavigation.<Accent>.xaml`, `SuiteNavigation.cs` | The look of the left navigation pane |
| `SuiteBrand.cs` | Suite and app names (`SuiteApp.Hub`, `.Works`, `.Form`) |
| `SuiteFonts.cs` | The two typefaces: IBM Plex Sans for app text and display typography, bundled under SIL OFL |
| `SuiteLandmarks.cs` | Landmark helpers (`Navigation` / `Main` / `status`) |
| `SuitePageHeader.cs` | Title + supporting line for a page |
| `SuiteIcon.cs`, `SuiteIcons.cs`, `SuiteScale.cs` | Shared glyphs and spacing |
| `SuiteAppearance.cs`, `SuiteMotion.cs`, `Controls/SuiteThemeSwitch.cs` | Shared light/dark preference (`%LOCALAPPDATA%\AORMS\appearance.json`) and motion preference |
| `Widgets/PomodoroWidget.cs`, `Widgets/CalculatorWidget.cs` | Floating suite widgets (`ShowOrFocus`) |
| `brand/`, `tools/Brand` | Marks; run `dotnet run --project tools/Brand -- brand` to redraw |
| `Controls/FlexBar.cs` | A row of buttons that wraps when the page is narrow |

Accent colours are for fills and marks. Use `SuiteAccentText` for text in the accent colour on a white surface. All four accents (Orange `#B83E16`, Mirage `#102C80`, Sea `#166040`, Sand `#0F62FE`) are dark enough for white text and glyphs — no extra border is needed on a filled button for contrast.

## Using it
Reference the project, then in `App.xaml`:

```xml
<ResourceDictionary.MergedDictionaries>
    <XamlControlsResources xmlns="using:Microsoft.UI.Xaml.Controls" />
    <ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/SuiteColors.xaml"/>
    <ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/SuiteAccent.Orange.xaml"/>  <!-- or .Mirage, .Sea, .Sand -->
    <ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/SuiteStyles.xaml"/>
</ResourceDictionary.MergedDictionaries>
<ResourceDictionary.ThemeDictionaries>
    <ResourceDictionary x:Key="Light">
        <ResourceDictionary.MergedDictionaries>
            <ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/SuiteLight.Orange.xaml"/>
        </ResourceDictionary.MergedDictionaries>
    </ResourceDictionary>
    <ResourceDictionary x:Key="Default">
        <ResourceDictionary.MergedDictionaries>
            <ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/SuiteDark.Orange.xaml"/>
        </ResourceDictionary.MergedDictionaries>
    </ResourceDictionary>
    <ResourceDictionary x:Key="Dark">
        <ResourceDictionary.MergedDictionaries>
            <ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/SuiteDark.Orange.xaml"/>
        </ResourceDictionary.MergedDictionaries>
    </ResourceDictionary>
    <ResourceDictionary x:Key="HighContrast">
        <ResourceDictionary.MergedDictionaries>
            <ResourceDictionary Source="ms-appx:///Aorms.Ui/Themes/SuiteHighContrast.xaml"/>
        </ResourceDictionary.MergedDictionaries>
    </ResourceDictionary>
</ResourceDictionary.ThemeDictionaries>
```

On each navigation pane: `Aorms.Ui.SuiteNavigation.Apply(navigationView, Aorms.Ui.SuiteApp.Works);`. Theme: `SuiteThemeSwitch.Attach(window)` or `SuiteAppearance.Apply(window)`.

## Building

```bash
dotnet build Aorms.Ui/Aorms.Ui.csproj        # Windows (WinUI)
cd design-tokens && npm run build && npm test
```

The brand generator uses System.Drawing and runs on Windows: `dotnet run --project tools/Brand -- brand`. It writes marks, icons, tiles and
the name lockups.

## Licence
The code is MIT licensed (`LICENSE`). The marks in `brand/` are not; see `brand/LICENSE.md`.
