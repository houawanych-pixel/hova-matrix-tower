import { NodeIO } from '@gltf-transform/core'; import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions'; import { weld, reorder, quantize, prune } from '@gltf-transform/functions'; import { MeshoptEncoder } from 'meshoptimizer'; import fs from 'fs';
await MeshoptEncoder.ready; const { Logger } = await import('@gltf-transform/core'); const io = new NodeIO().setLogger(new Logger(Logger.Verbosity.ERROR)).registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.encoder': MeshoptEncoder });
const TW = JSON.parse(fs.readFileSync('../data/tower.json'));
function mend(d, k) { // open the side-hallway archways; dark shadow gaps behind plaster panels
  const R = TW[k].runs, bronze = d.getRoot().listMaterials().find(m => /bronze/.test(m.getName())); let cut = 0, gap = 0;
  for (const n of d.getRoot().listNodes()) for (const p of n.getMesh()?.listPrimitives() ?? []) { const m = p.getMaterial().getName(), gold = /gold/.test(m), pl = /plaster/.test(m) || k !== 'lobby' && k !== 'boss' && /marble_wall/.test(m); if (!gold && !pl) continue;
    const P = p.getAttribute('POSITION'), I = p.getIndices().getArray(), keep = [], move = [], a = [], M = n.getWorldMatrix(), at = i => { P.getElement(i, a); return [a[0] + M[12], -(a[2] + M[14]), a[1] + M[13]]; };
    for (let t = 0; t < I.length; t += 3) { const id = [I[t], I[t + 1], I[t + 2]], v = id.map(at);
      if (gold && k !== 'vault' && v.every(q => (q[0] > 8.1 && q[0] < 11.9 || q[0] > 28.1 && q[0] < 31.9) && (k !== 'boss' && Math.abs(q[1] - 20) < .25 || Math.abs(q[1] - 28) < .25) && q[2] < 2.95) && v.some(q => q[2] < 2.7)) { cut++; continue; }
      if (pl && R.some(r => v.every(q => { const x = q[0] - r.o[0], y = q[1] - r.o[1], w = x * r.n[0] + y * r.n[1], u = x * r.u[0] + y * r.u[1]; return Math.abs(w - .014) < .003 && u > -.02 && u < r.L + .02; }))) { gap++; move.push(...id); continue; }
      keep.push(...id); }
    const buf = d.getRoot().listBuffers()[0], mk = x => d.createAccessor().setType('SCALAR').setArray(new Uint32Array(x)).setBuffer(buf); p.setIndices(mk(keep)); if (move.length) { const q = p.clone(); q.setIndices(mk(move)).setMaterial(bronze); n.getMesh().addPrimitive(q); } }
  console.log(k, 'archway pieces removed', cut, 'gap pieces', gap); }
for (const [src, out] of process.argv.slice(2).map(a => a.split(':'))) {
  const d = await io.read(src); if (/^kit/.test(out)) { const use = ks => new Set(ks.flatMap(k => TW[k].fur.map(q => q[0]))), low = use(['club', 'museum']), base = use(['lobby', 'show', 'game', 'vault', 'boss']); for (const n of d.getRoot().listNodes()) { const k = n.getName().replace(/^K_/, '').replace(/(?<=screen|arcade|work)\d+$/, ''), nu = low.has(k) && !base.has(k); if (nu !== (out === 'kit2')) n.dispose(); } } if (TW[out]) mend(d, out); if (out !== 'model') await d.transform(weld(), prune({ keepAttributes: true }), reorder({ encoder: MeshoptEncoder }), quantize({ quantizePosition: 16, quantizeNormal: 10, quantizeTexcoord: 16, quantizeColor: 8 }));
  d.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
  const b = Buffer.from(await io.writeBinary(d)); fs.writeFileSync(`../dist/assets/${out}.js`, 'export default "' + b.toString('base64') + '"'); console.log(out, (b.length * 1.333 / 1024 | 0) + ' kb');
}
