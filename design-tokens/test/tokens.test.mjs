// SPDX-License-Identifier: MIT
import { test } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { argb, build, loadTokens, parseColor, pascal } from "../src/build.mjs";

const t = loadTokens();

// WCAG 2.x relative luminance and contrast ratio.
const lum = (hex) => {
  const { r, g, b } = parseColor(hex);
  const ch = (c) => {
    const s = c / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * ch(r) + 0.7152 * ch(g) + 0.0722 * ch(b);
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

test("light and dark define the same colour tokens", () => {
  assert.deepEqual(Object.keys(t.dark).sort(), Object.keys(t.light).sort());
});

test("every colour parses and converts to #AARRGGBB", () => {
  for (const set of [t.light, t.dark]) for (const v of Object.values(set)) assert.match(argb(v), /^#[0-9A-F]{8}$/);
  assert.equal(argb("rgba(255, 79, 24, 0.12)"), "#1FFF4F18");
});

test("values match the sources they cite", () => {
  // AORMS web (web/app/globals.scss)
  assert.equal(t.light.ink, "#161616");
  assert.equal(t.light.rule, "#c6c6c6");
  assert.equal(t.light.activity, "#ff4f18");
  assert.equal(t.light["activity-text"], "#c2310a");
  // Carbon v11 white / g100 (@carbon/themes 11.86.0)
  assert.equal(t.light["layer-01"], "#f4f4f4");
  assert.equal(t.dark.background, "#161616");
  assert.equal(t.dark.rule, "#525252");
  assert.equal(t.dark.focus, "#ffffff");
});

for (const theme of ["light", "dark"]) {
  const c = t[theme];
  test(`${theme}: text meets WCAG AA (primary 7:1, secondary 4.5:1, helper 4.5:1 on background)`, () => {
    assert.ok(contrast(c["text-primary"], c.background) >= 7);
    assert.ok(contrast(c["text-secondary"], c.background) >= 4.5);
    assert.ok(contrast(c["text-helper"], c.background) >= 4.5, `helper ${contrast(c["text-helper"], c.background).toFixed(2)}`);
  });
  test(`${theme}: orange as text uses activity-text, which meets 4.5:1`, () => {
    assert.ok(contrast(c["activity-text"], c.background) >= 4.5, contrast(c["activity-text"], c.background).toFixed(2));
  });
  test(`${theme}: ink fill carries text-on-color at 4.5:1 or more (primary buttons)`, () => {
    assert.ok(contrast(c["text-on-color"], c.ink) >= 4.5);
  });
  test(`${theme}: focus ring is at least 3:1 against the background`, () => {
    assert.ok(contrast(c.focus, c.background) >= 3);
  });
}

test("the activity orange is not a text background: white on it is below 4.5:1 (why the rule exists)", () => {
  const r = contrast("#ffffff", t.light.activity);
  assert.ok(r < 4.5);
  assert.equal(r.toFixed(2), "3.29");
});

test("build writes every token to every platform", () => {
  const out = mkdtempSync(join(tmpdir(), "aorms-tokens-"));
  const files = build(out);
  assert.equal(files.length, 4);
  const css = readFileSync(join(out, "css/aorms-tokens.css"), "utf8");
  const light = readFileSync(join(out, "xaml/AormsTokens.Light.xaml"), "utf8");
  const dark = readFileSync(join(out, "xaml/AormsTokens.Dark.xaml"), "utf8");
  const kt = readFileSync(join(out, "compose/AormsTokens.kt"), "utf8");
  for (const k of Object.keys(t.light)) {
    assert.ok(css.includes(`--aorms-${k}:`), `css ${k}`);
    assert.ok(light.includes(`x:Key="Aorms${pascal(k)}Brush"`), `xaml light ${k}`);
    assert.ok(dark.includes(`x:Key="Aorms${pascal(k)}Brush"`), `xaml dark ${k}`);
    const field = pascal(k)[0].toLowerCase() + pascal(k).slice(1);
    assert.ok(kt.includes(`${field} = Color(0x`), `compose ${k}`);
  }
  // CSS: light on :root, dark under the system preference and under the explicit attribute.
  assert.match(css, /@media \(prefers-color-scheme: dark\)[\s\S]*:root:not\(\[data-aorms-theme="light"\]\)/);
  assert.match(css, /:root\[data-aorms-theme="dark"\]/);
  // XAML: well-formed enough to have one root element, balanced tags.
  for (const x of [light, dark]) {
    assert.equal((x.match(/<ResourceDictionary\b/g) ?? []).length, 1);
    assert.equal((x.match(/<\/ResourceDictionary>/g) ?? []).length, 1);
  }
  // Kotlin: the package is not a keyword.
  assert.match(kt, /^package aorms\.ui\.tokens$/m);
});

test("the committed dist/ is what the token file generates (rebuild after changing tokens)", () => {
  const out = mkdtempSync(join(tmpdir(), "aorms-tokens-"));
  build(out);
  const here = fileURLToPath(new URL("..", import.meta.url));
  for (const rel of ["css/aorms-tokens.css", "xaml/AormsTokens.Light.xaml", "xaml/AormsTokens.Dark.xaml", "compose/AormsTokens.kt"]) {
    assert.equal(readFileSync(join(here, "dist", rel), "utf8").replace(/\r\n/g, "\n"), readFileSync(join(out, rel), "utf8"), `dist/${rel} is stale: run npm run build`);
  }
});

test("WinUI accent source preserves the shipped roles in both themes", () => {
  const root = new URL("../../", import.meta.url);
  const source = JSON.parse(readFileSync(new URL("design-tokens/tokens/aorms.tokens.json", root), "utf8"));
  const palettes = source.$extensions["com.holagundi.aorms.winuiAccentPalettes"];
  assert.deepEqual(Object.keys(palettes).sort(), ["Mirage", "Orange", "Sand", "Sea"]);
  const keys = {
    accent: "SuiteAccent", hover: "SuiteAccentHover", pressed: "SuiteAccentPressed",
    text: "SuiteAccentText", wash: "SuiteAccentWash", on: "SuiteOnAccent",
  };
  for (const [name, palette] of Object.entries(palettes)) {
    for (const [mode, suffix] of [["light", ""], ["dark", ".Dark"]]) {
      const colors = palette[mode];
      const xaml = readFileSync(new URL(`Aorms.Ui/Themes/SuiteAccent.${name}${suffix}.xaml`, root), "utf8");
      for (const [role, key] of Object.entries(keys)) {
        assert.match(colors[role], /^#[0-9A-F]{6}$/);
        assert.ok(xaml.includes(`<Color x:Key="${key}">${colors[role]}</Color>`), `${name} ${mode} ${role}`);
      }
      for (const key of ["accent", "hover", "pressed"]) {
        assert.ok(contrast(colors.on, colors[key]) >= 4.5, `${name} ${mode} ${key}`);
      }
      assert.ok(contrast(colors.text, colors.wash) >= 4.5, `${name} ${mode} wash`);
    }
  }
});

test("WinUI uses Carbon neutrals with accessible ink", () => {
  const root = new URL("../../", import.meta.url);
  const tokenPath = new URL("design-tokens/tokens/aorms.tokens.json", root);
  const tokens = JSON.parse(readFileSync(tokenPath, "utf8"));
  const neutrals = tokens.$extensions["com.holagundi.aorms.winuiNeutrals"];
  assert.equal(neutrals.light.SuiteBackground, "#F4F4F4");
  assert.equal(neutrals.dark.SuiteBackground, "#161616");
  for (const [mode, suffix] of [["light", ""], ["dark", ".Dark"]]) {
    const colors = neutrals[mode];
    assert.ok(contrast(colors.SuiteInk, colors.SuiteBackground) >= 4.5);
    assert.ok(contrast(colors.SuiteInkSoft, colors.SuiteSurface) >= 4.5);
    const xaml = readFileSync(new URL("Aorms.Ui/Themes/SuiteColors" + suffix + ".xaml", root), "utf8");
    for (const [key, value] of Object.entries(colors))
      assert.ok(xaml.includes('<Color x:Key="' + key + '">' + value + '</Color>'), mode + " " + key);
  }
});
