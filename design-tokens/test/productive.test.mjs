// SPDX-License-Identifier: MIT
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { buildProductive, loadProductive } from '../src/productive.mjs';
import { loadTokens, parseColor } from '../src/build.mjs';

const p = loadProductive();
const lum = (hex) => {
  const { r, g, b } = parseColor(hex);
  return [r,g,b].map((v) => v/255).map((v) => v <= 0.04045 ? v/12.92 : ((v+0.055)/1.055)**2.4)
    .reduce((sum,v,i)=>sum+v*[0.2126,0.7152,0.0722][i],0);
};
const contrast = (a,b) => (Math.max(lum(a),lum(b))+0.05)/(Math.min(lum(a),lum(b))+0.05);
const keys = (markup) => [...markup.matchAll(/x:Key="([^"]+)"/g)].map((m)=>m[1]);

test('productive themes define matching roles and preserve legacy brand activity', () => {
  assert.deepEqual(Object.keys(p.light),Object.keys(p.dark));
  assert.equal(p.light.Background,'#F4F4F4');
  assert.equal(p.dark.Background,'#161616');
  assert.equal(p.light.Action,'#0F62FE');
  assert.equal(p.dark.Action,'#0F62FE');
  assert.equal(loadTokens().light.activity,'#ff4f18');
});
for (const mode of ['light','dark']) {
  test(`${mode}: productive text, links, focus and primary actions have contrast`, () => {
    const c = p[mode];
    for (const surface of ['Background','Layer01','Layer02','Layer03']) {
      for (const role of ['TextPrimary','TextSecondary',surface==='Layer03' ? 'LinkOnLayer03' : 'Link']) {
        assert.ok(contrast(c[role],c[surface]) >= 4.5,`${role} on ${surface}`);
      }
      assert.ok(contrast(c.Focus,c[surface]) >= 3,`focus on ${surface}`);
    }
    for (const state of ['Action','ActionHover','ActionPressed']) {
      assert.ok(contrast(c.TextOnAction,c[state]) >= 4.5,state);
    }
  });
}
test('grid scale uses the five content breakpoints and Carbon spacing', () => {
  const values = Object.values(loadTokens().space).map((value)=>parseInt(value,10));
  assert.deepEqual(p.grid.map(g=>[g.min,g.columns,g.margin,g.gutter]),[
    [0,4,16,16], [672,8,24,16], [1056,16,24,24], [1312,16,32,24], [1584,16,32,32],
  ]);
  for (const gap of Object.values(p.spacing)) assert.ok(values.includes(gap),gap);
  assert.deepEqual(Object.values(p.typography.sizes),[12,14,16,20,24,32]);
  assert.deepEqual(Object.values(p.motion.duration),[70,110,150,240,240,400]);
});
test('productive artifacts are fresh and contrast mode uses only Windows brushes', () => {
  const tmp = mkdtempSync(join(tmpdir(),'aorms-productive-'));
  try {
    const files = buildProductive(tmp);
    for (const [name,content] of Object.entries(files)) {
      assert.equal(readFileSync(new URL('../../Aorms.Ui/'+name,import.meta.url),'utf8'),content,name);
    }
    const xaml=files['Themes/Productive/ProductiveColors.xaml'];
    const hc=xaml.split('x:Key="HighContrast">')[1].split('</ResourceDictionary>')[0];
    assert.deepEqual(keys(hc).filter(k=>k.startsWith('Productive')),Object.keys(p.light).map(k=>'Productive'+k+'Brush'));
    assert.equal((hc.match(/Color="\{ThemeResource SystemColor\w+Color\}"/g)||[]).length,Object.keys(p.light).length+8);
    assert.doesNotMatch(hc, /#[\da-f]{6}/);
    assert.match(xaml, /x:Key="AccentButtonBackgroundPointerOver"/);
    assert.match(xaml, /x:Key="AccentButtonForegroundDisabled"/);
    const styles=files['Themes/Productive/ProductiveStyles.xaml'];
    assert.equal(keys(styles).length,new Set(keys(styles)).size);
    assert.match(styles,/BasedOn="\{StaticResource AccentButtonStyle\}"/);
    assert.doesNotMatch(styles,/ControlTemplate|CornerRadius/);
  } finally { rmSync(tmp,{recursive:true,force:true}); }
});
