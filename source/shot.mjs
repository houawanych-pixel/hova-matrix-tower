import { chromium } from 'playwright-core'; import http from 'http'; import fs from 'fs'; import path from 'path';
const root = path.resolve('../dist'), T = { '.mp3': 'audio/mpeg', '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.glb': 'model/gltf-binary', '.mp4': 'video/mp4', '.png': 'image/png', '.webmanifest': 'application/manifest+json' };
const srv = http.createServer((q, r) => { const f = path.join(root, q.url.split('?')[0] === '/' ? 'index.html' : q.url.split('?')[0]); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'content-type': T[path.extname(f)] || 'x' }); fs.createReadStream(f).pipe(r); }).listen(8123);
const mode = process.argv[2] || 'desk';
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
const ctx = await b.newContext(mode === 'phone' ? { viewport: { width: 390, height: 780 }, deviceScaleFactor: +(process.env.DPR || 2), hasTouch: true, isMobile: true } : { viewport: { width: +(process.env.VW || 1200), height: +(process.env.VH || 675) } });
const p = await ctx.newPage(); p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|GL Driver/.test(m.text())) console.log(m.type(), m.text().slice(0, 600)); }); p.on('pageerror', e => console.log('PAGEERR', e.message));
await p.addInitScript(() => { window.__lock = true; });
p.on('response', r => { if (r.status() > 399) console.log(r.status(), r.url()); }); await p.goto('http://localhost:8123/'); await p.waitForFunction(() => !document.getElementById('load') , null, { timeout: 120000 }); await p.evaluate(async () => { for (let i = 0; i <= window.office.TOP; i++) await window.office.tower.need(i); });
await p.waitForFunction(() => window.office.tower.floor.every(Boolean), null, { timeout: 200000 }); console.log('floors in'); const V = JSON.parse(process.argv[3] || '[]');
for (const [n, v] of V) { await p.evaluate(v => { const o = window.office; if (v.go) o.go(v.go); Object.assign(o.me, v.me || {}); if (v.me && v.me.x) o.me.z = o.floorAt(o.me.x, o.me.y); if (v.at) { o.place(...v.at); if (v.p !== undefined) o.me.pitch = v.p; if (v.z !== undefined) { o.me.z = v.z; o.me.gz = v.z; } } if (v.t !== undefined) { o.S.dir = 0; o.S.t = v.t; } }, v); await p.waitForTimeout(v.w || 2500); await p.screenshot({ path: `../out/w_${n}.png` }); }
if (process.argv[4]) { const f = (await import(path.resolve(process.argv[4]))).default; await f(p, ctx); }
await b.close(); srv.close();
