export default async (p, ctx) => { const o = (f, a) => p.evaluate(f, a); const errs = []; p.on('pageerror', e => errs.push(e.message));
  await ctx.route('**/houawanych-pixel.github.io/**', r => r.fulfill({ contentType: 'text/html', body: '<body style="background:#123;color:#fff;font:40px sans-serif">GAME ' + r.request().url() + '<input id=i autofocus>' }));
  // walk the whole way: lift lobby, out into the hall, up to the screen, and through it
  await o(() => { const O = window.office; O.place(6, 15.3, 18.4, .3); }); await p.waitForTimeout(2500);
  console.log('before', await o(() => [document.getElementById('enter').hidden, document.getElementById('where').textContent]));
  await o(() => { window.office.me.yaw = 0; let n = 0; while (!window.office.busy && n++ < 400) window.office.step(1 / 60); window.__n = n; });
  await p.waitForURL(/play\.html/, { timeout: 60000, waitUntil: 'commit' }); console.log('at', p.url()); await p.waitForTimeout(700); await p.screenshot({ path: '../out/w_q0.png' });
  await p.waitForFunction(() => !document.getElementById('wave'), null, { timeout: 20000 }); await p.screenshot({ path: '../out/w_q1.png' });
  await p.click('#tab'); await p.waitForTimeout(400); await p.screenshot({ path: '../out/w_q2.png' }); await p.click('#back'); await p.waitForFunction(() => window.office && !document.getElementById('load'), null, { timeout: 120000 }); await p.waitForTimeout(3000);
  console.log('back', p.url(), await o(() => { const m = window.office.me; return [document.getElementById('where').textContent, m.x, +m.y.toFixed(2), m.z, window.office.busy]; })); await p.screenshot({ path: '../out/w_q3.png' });
  // the phone's own Back button works too
  await p.goBack().catch(() => { }); await p.waitForTimeout(1500); console.log('after Back', p.url());
  await p.goto('http://localhost:8123/?from=nonsense'); await p.waitForFunction(() => window.office && !document.getElementById('load'), null, { timeout: 120000 }); console.log('bad link lands', await o(() => document.getElementById('where').textContent)); await p.goto('http://localhost:8123/play.html?g=zzz'); await p.waitForTimeout(1500); console.log('bad game', p.url()); console.log('errors', errs); };
