// one look into every room of a floor
import fs from 'fs';
export default async p => { const fl = process.env.FL.split(',').map(Number); let n = 0; const names = [];
  for (const i of fl) { const V = await p.evaluate(i => { const o = window.office, T = o.tower, out = [], D = T.data(i);
      for (const r of D.rooms) { if (r[0] === 'STAIRS') continue; const cx = (r[1] + r[3]) / 2, cy = (r[2] + r[4]) / 2; let b = null; for (let x = r[1] + .35; x < r[3]; x += .3) for (let y = r[2] + .35; y < r[4]; y += .3) { if (o.ground(x, y, o.FLOORS[i].z) === null) continue; const d = Math.hypot(x - cx, y - cy); if (!b || d > b[0]) b = [d, x, y]; } if (b) out.push([r[0], b[1], b[2], Math.atan2(cx - b[1], b[2] - cy)]); } return out; }, i);
    for (const [r, x, y, yaw] of V) { await p.evaluate(v => { window.office.place(...v); window.office.me.pitch = -.08; }, [i, x, y, yaw]); await p.waitForTimeout(1300); await p.screenshot({ path: `../out/r_${n++}.jpg`, type: 'jpeg', quality: 80 }); } }
  fs.writeFileSync('../out/r_n', String(n)); };
