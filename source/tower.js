// The floors around the office: loading, furniture, doors, signs, walk maps, what to draw from where you stand.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import DATA from '../../out/tdata.json';
export const FLOORS = [
  { k: 'lobby', z: -28, n: 'Lobby', d: 'The grand lobby. Look up through all the floors.' },
  { k: 'show', z: -20, n: 'Showcase', d: 'The showcase floor: game bays, arcade, screening room and shop.' },
  { k: 'game', z: -16, n: 'Echo Vision', d: 'The Echo Vision floor.', set: [14, 14, 15] },
  { k: 'game', z: -12, n: 'Chronicle Clash', d: 'The Chronicle Clash floor.', set: [1, 5] },
  { k: 'game', z: -8, n: 'Homelancer', d: 'The Homelancer floor.', set: [0, 4, 3, 6] },
  { k: 'vault', z: -4, n: 'Hidden vault', d: 'The hidden vault, right under the office. The tablet waits here.' },
  { k: 'boss', z: 0, n: 'Boss floor', d: 'The boss floor. Hova\u2019s office is through the big doors.' }];
const title = s => s.toLowerCase().replace(/(^|\s)\w/g, c => c.toUpperCase()).replace('Wc', 'Washrooms').replace('Link', 'Side Hallway');
const GAIN = { boss: 1.55, lobby: 1.2, vault: 1.15 };
export function makeTower({ scene, T, M, lit, patch, std, led, LM_MAX, kit, boss, loadGlb, tex }) {
  for (const k in DATA) DATA[k].gain = GAIN[k] ?? 1;
  const walkMap = {}; for (const k in DATA) { const s = atob(DATA[k].walk), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); walkMap[k] = a; }
  const at = z => { let b = 0; for (let i = 0; i < FLOORS.length; i++) if (z > FLOORS[i].z - .6) b = i; return b; };
  const bit = (k, x, y) => { const i = Math.floor(x * 10), j = Math.floor(y * 10); if (i < 0 || j < 0 || i > 399 || j > 399) return false; const n = j * 400 + i; return !!(walkMap[k][n >> 3] >> (n & 7) & 1); };
  // materials: baked rooms get their own light map, furniture carries its light in its corners
  const vl = o => patch(std(o), { vl: true }), C = (r, g, b) => new THREE.Color(r, g, b);
  const shared = { gold: M.gold, bronze: M.bronze, steel: M.steel, glass_black: M.glass_black, window: M.window, led_warm: M.led_warm, led_soft: M.led_soft, led_blue: led(.5, 2, 5), clear: std({ color: C(.55, .7, .8), roughness: .04, transparent: true, opacity: .13, depthWrite: false, envMapIntensity: 1.4 }), mirror: std({ color: C(.7, .72, .75), roughness: .06, metalness: 1, envMapIntensity: 1.2 }) };
  const F = { ...shared, dark: vl({ color: C(.024, .025, .03), roughness: .42 }), leather: vl({ color: C(.05, .046, .05), roughness: .4, envMapIntensity: .8 }), marble_black: vl({ map: T.black, roughness: .14, envMapIntensity: .7 }), marble_wall: vl({ map: T.wall, roughness: .22, envMapIntensity: .7 }), walnut: vl({ map: T.walnut, roughness: .34 }), fabric: vl({ color: C(.16, .145, .13), roughness: .9 }), velvet: vl({ color: C(.22, .012, .03), roughness: .8 }), plant: vl({ color: C(.035, .115, .03), roughness: .55, side: THREE.DoubleSide }), white: vl({ color: C(.72, .7, .67), roughness: .35 }), cardboard: vl({ color: C(.36, .24, .13), roughness: .85 }), parquet: vl({ map: T.parquet, roughness: .3 }) };
  const scr = t => std({ color: 0, roughness: .18, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 1.5, envMapIntensity: .22 });
  const screens = { all: scr(T.screens) }; const atlas = set => { const im = T.screens.image, w = 320, h = 180, c = document.createElement('canvas'); c.width = w * 4; c.height = h * 4; const g = c.getContext('2d'), sw = im.width / 4, sh = im.height / 4; for (let i = 0; i < 16; i++) { const s = set[i % set.length]; g.drawImage(im, (s % 4) * sw, (s >> 2) * sh, sw, sh, (i % 4) * w, (i >> 2) * h, w, h); } const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return scr(t); };
  const name = m => m.name.replace(/^E_HM_/, '').replace(/\.\d+$/, '');
  // kit pieces as plain geometry, one per material
  const kitG = {}; kit.scene.updateMatrixWorld(true);
  kit.scene.traverse(o => { if (!o.isMesh) return; let p = o; while (p && !p.name.startsWith('K_')) p = p.parent; const k = p.name.slice(2), s = o.geometry, g = new THREE.BufferGeometry();
    for (const [n, c] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) { const a = s.attributes[n], b = new Float32Array(s.attributes.position.count * c); if (a) for (let i = 0; i < a.count; i++) for (let q = 0; q < c; q++) b[i * c + q] = a.getComponent(i, q); else b.fill(n === 'color' ? .7 : 0); g.setAttribute(n, new THREE.BufferAttribute(b, c)); }
    g.setIndex([...s.index.array]); g.applyMatrix4(o.matrixWorld); (kitG[k] ??= []).push([name(o.material), g]); });
  const roomAt = (d, x, y) => d.rooms.find(r => x >= r[1] && y >= r[2] && x <= r[3] && y <= r[4]);
  const shade = (g, d, x, y) => { const r = roomAt(d, x, y) ?? d.rooms[0], k = [5, 6, 7].map(i => Math.sqrt(1.6 * Math.max(r[i] * d.gain, .2) / LM_MAX)), c = g.attributes.color; for (let i = 0; i < c.count; i++) c.setXYZ(i, c.getX(i) * k[0], c.getY(i) * k[1], c.getZ(i) * k[2]); };
  const four = g => { const c = g.attributes.color, b = new Uint8Array(c.count * 4); for (let i = 0; i < c.count; i++) { for (let q = 0; q < 3; q++) b[i * 4 + q] = Math.min(255, c.getComponent(i, q) * 255); b[i * 4 + 3] = 255; } g.setAttribute('color', new THREE.BufferAttribute(b, 4, true)); return g; };
  const mat4 = (x, y, a) => new THREE.Matrix4().makeRotationY(a).setPosition(x, 0, -y);
  const furniture = d => { const by = {}; for (const [n, x, y, a] of d.fur) for (const [m, g0] of kitG[n] ?? (console.error('no piece', n), [])) { const g = g0.clone(); g.applyMatrix4(mat4(x, y, a * Math.PI / 180)); const c = Math.abs(x - 20) > 10 || y > 20 ? [x + 1.2 * Math.sign(20 - x) * 0, y] : [x, y]; shade(g, d, ...c); (by[m] ??= []).push(g); } return Object.entries(by).map(([m, l]) => [m, four(mergeGeometries(l))]); };
  const DOOR = { door: ['door_wood', .97], main: ['door_main', 1.9], lift: ['door_lift', .585] };
  const doorSet = k => { const out = []; for (const [x, y, o, w, t] of DATA[k].doors) { if (t === 'main' && k === 'lobby') continue; const a = o === 'h' ? 0 : Math.PI / 2, glass = k === 'boss' && (x === 4 || x === 36) && y < 20; for (const s of t === 'door' ? [0] : [0, Math.PI]) out.push({ x, y, a: a + s, t, p: glass ? 'door_glass' : DOOR[t][0], s: DOOR[t][1], v: 0 }); } return out; };
  const signTex = (a, b) => { const c = document.createElement('canvas'); c.width = 640; c.height = 200; const g = c.getContext('2d'); g.fillStyle = '#0a090b'; g.fillRect(0, 0, 640, 200); g.strokeStyle = '#c9964a'; g.lineWidth = 6; g.strokeRect(9, 9, 622, 182); g.fillStyle = '#e8bd72'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = '96px Georgia,serif'; if (a) g.fillText(a, 88, 104); let z = 62; do g.font = z-- + 'px Georgia,serif'; while (g.measureText(b).width > (a ? 430 : 580)); g.fillText(b, a ? 390 : 320, 104); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
  const signMat = (a, b) => { const t = signTex(a, b); return std({ map: t, roughness: .5, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: .75 }); };
  const plate = new THREE.PlaneGeometry(1, 1), stairSign = signMat('', 'Stairs');
  const level = {}, floor = FLOORS.map(() => null);
  function assemble(k, g, lm) { // one set of shapes per kind of floor, shared by every floor that uses it
    lm.channel = 1; const L = { lightMap: lm, lightMapIntensity: LM_MAX * Math.PI * (GAIN[k] ?? 1) }, own = {}, R = o => lit({ ...L, ...o });
    const mk = { marble_floor: () => lit({ ...L, map: T.floor, roughness: .14 }, { mir: true }), marble_wall: () => R({ map: T.wall, roughness: .28 }), marble_black: () => lit({ ...L, map: T.black, roughness: .14, envMapIntensity: 1.15 }, { mir: true }), walnut: () => R({ map: T.walnut, roughness: .34 }), parquet: () => lit({ ...L, map: T.parquet, roughness: .22 }, { mir: true }), carpet: () => R({ map: T.carpet, roughness: .95, envMapIntensity: .2 }), plaster: () => R({ color: C(.62, .59, .55), roughness: .9 }), concrete: () => R({ color: C(.12, .125, .15), roughness: .7 }) };
    g.scene.traverse(o => { if (!o.isMesh) return; const n = name(o.material); o.material = own[n] ??= mk[n]?.() ?? shared[n] ?? F[n]; if (!o.material) console.error('no material', k, n); });
    if (k === 'lobby') wrapPillars(g.scene);
    return level[k] = { g: g.scene, fur: furniture(DATA[k]) };
  }
  // marble runs around the round pillars in one piece
  function wrapPillars(root) { const PIL = DATA.lobby.pillars; const v = new THREE.Vector3(); root.traverse(o => { if (!o.isMesh || o.material.map !== T.wall) return; const g = o.geometry, p = g.attributes.position, ix = g.index, uv0 = g.attributes.uv, uv = new THREE.BufferAttribute(new Float32Array(uv0.count * 2), 2); for (let i = 0; i < uv0.count; i++) uv.setXY(i, uv0.getX(i), uv0.getY(i)); g.setAttribute('uv', uv); o.updateWorldMatrix(true, false);
    for (let t = 0; t < ix.count; t += 3) { const id = [ix.getX(t), ix.getX(t + 1), ix.getX(t + 2)], w = id.map(i => v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).toArray()), q = PIL.find(c => w.every(a => Math.hypot(a[0] - c[0], -a[2] - c[1]) < .75)); if (!q || w.every(a => a[1] < .2)) continue; const u = w.map(a => Math.atan2(-a[2] - q[1], a[0] - q[0]) / Math.PI / 2 + .5), hi = Math.max(...u) > .75; id.forEach((i, n) => uv.setXY(i, (hi && u[n] < .25 ? u[n] + 1 : u[n]) + q[0] * .13, w[n][1] / 3.77 + q[1] * .07)); } }); }
  function raise(i) { const f = FLOORS[i], l = level[f.k], G = new THREE.Group(); G.position.y = f.z; const base = l.used ? l.g.clone() : l.g; l.used = true; G.add(base); let cap; base.traverse(o => { if (o.name.startsWith('T_cap')) cap = o; }); if (cap) { cap.visible = i === 4; if (!cap.userData.t) { cap.userData.t = 1; const p = cap.parent, w = new THREE.Group(); p.add(w); w.position.z = -16; w.scale.z = -1; w.add(cap); } }
    const sm = f.set ? atlas(f.set) : screens.all, fur = new THREE.Group(); for (const [m, g] of l.fur) fur.add(new THREE.Mesh(g, m === 'screens' ? sm : F[m])); G.add(fur);
    const doors = doorSet(f.k), by = {}; for (const d of doors) (by[d.p] ??= []).push(d); const inst = []; for (const p in by) for (const [m, g0] of kitG[p]) { const g = g0.clone(); { const c = g.attributes.color; for (let q = 0; q < c.count; q++) { const s = Math.sqrt(1.6 * .5 / LM_MAX); c.setXYZ(q, c.getX(q) * s, c.getY(q) * s * .92, c.getZ(q) * s * .82); } four(g); } const I = new THREE.InstancedMesh(g, F[m], by[p].length); I.frustumCulled = false; I.userData.d = by[p]; inst.push(I); G.add(I); }
    const sg = new THREE.Mesh(plate, signMat(String(i + 1), f.n)); sg.scale.set(1.7, .53, 1); sg.position.set(17.2, 1.75, -23.80); const s2 = new THREE.Mesh(plate, stairSign); s2.scale.set(.62, .194, 1); s2.position.set(20, 2.38, -23.79); const s3 = sg.clone(); s3.position.x = 22.8; G.add(sg, s2, s3);
    G.visible = false; scene.add(G); floor[i] = { G, doors, inst, fur, dirty: true }; }
  const loading = {}; const need = i => { const k = FLOORS[i].k; return loading[k] ??= Promise.all([loadGlb(k), tex('lm_' + k + '.webp', { rep: false })]).then(([g, t]) => { assemble(k, g, t); FLOORS.forEach((f, j) => f.k === k && raise(j)); }).catch(e => { delete loading[k]; throw e; }); };
  assemble('boss', boss, T.lm_boss); raise(6); loading.boss = Promise.resolve();
  // street level outside
  const gc = document.createElement('canvas'); gc.width = gc.height = 512; const g = gc.getContext('2d'); g.fillStyle = '#0b0e18'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 512; i += 32) { g.fillStyle = '#141a2b'; g.fillRect(i, 0, 1, 512); g.fillRect(0, i, 512, 1); } g.globalCompositeOperation = 'lighter'; for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2, x = 256 + 105 * Math.cos(t), y = 256 + 105 * Math.sin(t), r = g.createRadialGradient(x, y, 0, x, y, 16); r.addColorStop(0, 'rgba(255,190,110,.8)'); r.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = r; g.fillRect(x - 16, y - 16, 32, 32); }
  const gt = new THREE.CanvasTexture(gc); gt.colorSpace = THREE.SRGBColorSpace; const plaza = new THREE.Mesh(new THREE.CircleGeometry(109, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: gt })); plaza.position.set(20, -28.12, -20); scene.add(plaza);
  const tw = { data: i => DATA[FLOORS[i].k], at, shut: false, need, floor,
    walk: (i, x, y) => !!floor[i] && bit(FLOORS[i].k, x, y) && !(tw.shut && y > 23.8 && y < 24.4),
    room(me) { const d = DATA[FLOORS[me.fl].k], r = roomAt(d, me.x, me.y); return r ? title(r[0]) : ''; },
    cab: me => me.y > 24.35 && me.y < 27.9 && (me.x > 12.1 && me.x < 15.9 || me.x > 24.1 && me.x < 27.9),
    snap(me) { tw.update(me, 9, false); },
    async rest() { for (const i of [5, 4, 1, 0]) { try { await need(i); } catch (e) { console.error(e); } } },
    update(me, dt, hatch) {
      const c = me.fl, stairs = me.y > 24.15 && me.y < 27.85 && me.x > 16.15 && me.x < 23.85, open = c < 5 && me.y < 24 && me.y > -1;
      floor.forEach((f, i) => { if (!f) return; const on = i === c || open && i < 5 || stairs && Math.abs(i - c) === 1 || i === 5 && hatch; f.G.visible = on; f.fur.visible = on && (i === c || !stairs && (i < 5 && Math.abs(i - c) < 3 || i === 5)); if (!on) return;
        for (const d of f.doors) { const near = i === c && Math.hypot(me.x - d.x, me.y - d.y) < (d.t === 'main' ? 3.4 : d.t === 'lift' ? 2.1 : 1.9) && Math.abs(me.z - FLOORS[i].z) < 1 && !(tw.shut && d.t === 'lift'), v = Math.min(1, Math.max(0, d.v + (near ? 1 : -1) * dt * 2.4)); if (v !== d.v) { d.v = v; f.dirty = true; } }
        if (f.dirty) { f.dirty = false; for (const I of f.inst) { I.userData.d.forEach((d, n) => { const e = d.v * d.v * (3 - 2 * d.v) * d.s; I.setMatrixAt(n, mat4(d.x + Math.cos(d.a) * e, d.y + Math.sin(d.a) * e, d.a)); }); I.instanceMatrix.needsUpdate = true; } } });
      plaza.visible = c < 5;
    } };
  return tw;
}
