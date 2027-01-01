export default async (p, ctx) => {
  const r = await p.evaluate(() => { const o = window.office, s = .2, seen = new Set(), k = (i, j) => i + ',' + j, st = [[100, 92]]; o.S.t = 0; o.S.dir = 0;
    while (st.length) { const [i, j] = st.pop(); if (seen.has(k(i, j)) || !o.free(i * s, j * s)) continue; seen.add(k(i, j)); st.push([i + 1, j], [i - 1, j], [i, j + 1], [i, j - 1]); }
    const at = (x, y) => seen.has(k(Math.round(x / s), Math.round(y / s))); return { cells: seen.size, behindDesk: at(17, 3), byWindow: at(20, 1.6), leftDoors: [6, 10, 14, 18].map(y => at(5.2, y)), rightDoors: [6, 10, 14, 18].map(y => at(34.8, y)), backDoors: [10, 20, 30].map(x => at(x, 18.8)), emblem: at(20, 11.6), heights: [8.3, 8, 7.6, 7.3, 6.9, 6.5, 6.2].map(y => +o.floorAt(20, y).toFixed(2)) }; });
  console.log(JSON.stringify(r));
  await p.evaluate(() => { const o = window.office; o.go('chair'); o.S.t = 0; o.S.dir = 0; }); await p.waitForTimeout(800);
  const v = p.viewportSize(), st = () => p.evaluate(() => { const o = window.office, n = o.G; return { t: +o.S.t.toFixed(2), dir: o.S.dir, tablet: +n.tablet.position.y.toFixed(2), hatch: +n.hatch_R.position.x.toFixed(2), hint: document.getElementById('hint').textContent }; });
  const tap = async (x, y) => ctx._options?.hasTouch || p.touchscreen && v.width < 500 ? p.touchscreen.tap(x, y) : p.mouse.click(x, y);
  const at = () => p.evaluate(() => { const o = window.office, c = o.cam, V = c.position.constructor, q = new V(20, 1.72, -4.9).project(c); return [(q.x + 1) / 2 * innerWidth, (1 - q.y) / 2 * innerHeight]; }); let d = await at();
  console.log('desk on screen at', d.map(Math.round), 'before', JSON.stringify(await st())); await tap(...d);
  await p.waitForFunction(() => window.office.S.t > 4.6, null, { timeout: 200000 }); await p.screenshot({ path: '../out/t_mid.png' }); console.log('mid', JSON.stringify(await st()));
  await p.waitForFunction(() => window.office.S.dir === 0 && window.office.S.t > 8, null, { timeout: 200000 }); await p.waitForTimeout(1200); await p.screenshot({ path: '../out/t_up.png' }); console.log('up', JSON.stringify(await st()));
  d = await at(); await tap(...d); await p.waitForFunction(() => window.office.S.dir === 0 && window.office.S.t === 0, null, { timeout: 200000 }); console.log('down again', JSON.stringify(await st()));
  // a real walk with the keyboard / stick from the doors
  await p.evaluate(() => window.office.go('door')); const a = await p.evaluate(() => [window.office.me.x, window.office.me.y]);
  if (v.width < 500) { const b = await (await p.$('#joy')).boundingBox(); const cx = b.x + b.width / 2, cy = b.y + b.height / 2; const c = await ctx.newCDPSession(p); await c.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: cx, y: cy }] }); await c.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: cx, y: cy - 45 }] }); await p.waitForTimeout(5000); await c.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); }
  else { await p.keyboard.down('KeyW'); await p.waitForTimeout(5000); await p.keyboard.up('KeyW'); }
  console.log('walk', a, '->', await p.evaluate(() => [window.office.me.x, window.office.me.y, window.office.me.z].map(v => +v.toFixed(2))));
  console.log('sideways overflow', await p.evaluate(() => document.documentElement.scrollWidth > innerWidth));
};
