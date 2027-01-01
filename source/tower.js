// The floors around the office: loading, furniture, doors, signs, walk maps, what to draw from where you stand.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import DATA from '../../out/tdata.json';
import { GAMES } from './games.js';
export const FLOORS = [
  { k: 'lobby', n: 'Lobby', d: 'The grand lobby. The lifts and stairs are at the back.' },
  { k: 'club', n: 'Club', d: 'The club floor: pool, spa, golf, home theater and the chef\u2019s kitchen.' },
  { k: 'museum', n: 'Treasure museum', d: 'The treasure museum: golden swords, crowns, gems and old armor.' },
  { k: 'show', n: 'Showcase', d: 'The showcase floor: game bays, arcade, screening room and shop.' },
  { k: 'game', n: 'Hova Matrix 1', d: 'The Hova Matrix 1 floor. Walk into a screen to play that game.', g: 'm1' },
  { k: 'game', n: 'Hova Matrix 2', d: 'The Hova Matrix 2 floor. Walk into a screen to play that game.', g: 'm2' },
  { k: 'game', n: 'Hova Matrix 3', d: 'The Hova Matrix 3 floor. Walk into a screen to play that game.', g: 'm3' },
  { k: 'game', n: 'Echo Vision', d: 'The Echo Vision floor. Walk into the screen to go in.', g: 'ev', set: [14, 14, 15] },
  { k: 'game', n: 'Chronicle Clash', d: 'The Chronicle Clash floor. Walk into the screen to play.', g: 'cc', set: [1, 5] },
  { k: 'game', n: 'Homelancer', d: 'The Homelancer floor. Walk into the screen to play.', g: 'hl', set: [0, 4, 3, 6] },
  { k: 'vault', n: 'Hidden vault', d: 'The hidden vault, right under the office. The tablet waits here.' },
  { k: 'boss', n: 'Boss floor', d: 'The boss floor. Hova\u2019s office is through the big doors.' }];
const HI = { lobby: 8, club: 8, museum: 8 }; // most floors are 4 m, these are taller
export const TOP = FLOORS.length - 1, VAULT = TOP - 1; FLOORS[TOP].z = 0; for (let i = TOP - 1; i >= 0; i--) FLOORS[i].z = FLOORS[i + 1].z - (FLOORS[i].h = HI[FLOORS[i].k] ?? 4);
export const GROUND = FLOORS[0].z, ix = k => FLOORS.findIndex(f => f.k === k); const LOW = ix('museum'); // the open middle runs from the museum up to the top game floor
const title = s => s.toLowerCase().replace(/(^|\s)\w/g, c => c.toUpperCase()).replace('Wc', 'Washrooms').replace('Link', 'Side Hallway');
const GAIN = { boss: 1.55, lobby: 1.2, vault: 1.15, club: 1.25, museum: 1.3 };
export function makeTower({ scene, T, M, lit, patch, std, led, LM_MAX, kit, boss, loadGlb, tex, SND }) {
  for (const k in DATA) DATA[k].gain = GAIN[k] ?? 1;
  const walkMap = {}; for (const k in DATA) { const s = atob(DATA[k].walk), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); walkMap[k] = a; }
  const wallMap = {}; for (const k in DATA) { const s = atob(DATA[k].wall), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); wallMap[k] = a; }
  const at = z => { let b = 0; for (let i = 0; i < FLOORS.length; i++) if (z > FLOORS[i].z - .6) b = i; return b; };
  const bit = (k, x, y) => { const i = Math.floor(x * 10), j = Math.floor(y * 10); if (i < 0 || j < 0 || i > 399 || j > 399) return false; const n = j * 400 + i; return !!(walkMap[k][n >> 3] >> (n & 7) & 1); };
  // materials: baked rooms get their own light map, furniture carries its light in its corners
  const vl = o => patch(std(o), { vl: true }), C = (r, g, b) => new THREE.Color(r, g, b);
  const shared = { gold: M.gold, bronze: M.bronze, steel: M.steel, glass_black: M.glass_black, window: M.window, led_warm: M.led_warm, led_soft: M.led_soft, led_blue: led(.5, 2, 5), clear: std({ color: C(.55, .7, .8), roughness: .04, transparent: true, opacity: .13, depthWrite: false, envMapIntensity: 1.4 }), mirror: std({ color: C(.7, .72, .75), roughness: .06, metalness: 1, envMapIntensity: 1.2 }) };
  const F = { ...shared, dark: vl({ color: C(.024, .025, .03), roughness: .42 }), leather: vl({ color: C(.05, .046, .05), roughness: .4, envMapIntensity: .8 }), marble_black: vl({ map: T.black, roughness: .14, envMapIntensity: .7 }), marble_wall: vl({ map: T.wall, roughness: .22, envMapIntensity: .7 }), walnut: vl({ map: T.walnut, roughness: .34 }), fabric: vl({ color: C(.16, .145, .13), roughness: .9 }), velvet: vl({ color: C(.22, .012, .03), roughness: .8 }), plant: vl({ color: C(.035, .115, .03), roughness: .55, side: THREE.DoubleSide }), white: vl({ color: C(.72, .7, .67), roughness: .35 }), cardboard: vl({ color: C(.36, .24, .13), roughness: .85 }), parquet: vl({ map: T.parquet, roughness: .3 }) };
  Object.assign(F, { silver: std({ color: C(.62, .64, .68), roughness: .28, metalness: 1, envMapIntensity: 1.5 }), ruby: std({ color: C(.5, .01, .03), roughness: .08, envMapIntensity: 2, emissive: C(.10, 0, .004) }), sapph: std({ color: C(.02, .08, .55), roughness: .08, envMapIntensity: 2, emissive: C(.002, .012, .10) }), emer: std({ color: C(.01, .34, .10), roughness: .08, envMapIntensity: 2, emissive: C(.001, .05, .012) }), glow: led(.35, 1.5, 2.2), water: std({ color: C(.05, .34, .40), roughness: .04, transparent: true, opacity: .42, depthWrite: false, envMapIntensity: 1.6 }),
    cedar: vl({ roughness: .5 }), slate: vl({ roughness: .3 }), mosaic: vl({ roughness: .2 }), turf: vl({ roughness: .95, envMapIntensity: .2 }), golfpic: std({ side: THREE.DoubleSide, color: 0, roughness: .7, emissive: 0xffffff, emissiveIntensity: 1.5, envMapIntensity: .1 }), video: std({ side: THREE.DoubleSide, color: 0, roughness: .6, emissive: 0xffffff, emissiveIntensity: 1.7, envMapIntensity: .15 }) });
  const scr = t => std({ color: 0, roughness: .18, emissive: 0xffffff, emissiveMap: t, emissiveIntensity: 1.5, envMapIntensity: .22 });
  const screens = { all: scr(T.screens) }; const atlas = set => { const im = T.screens.image, w = 320, h = 180, c = document.createElement('canvas'); c.width = w * 4; c.height = h * 4; const g = c.getContext('2d'), sw = im.width / 4, sh = im.height / 4; for (let i = 0; i < 16; i++) { const s = set[i % set.length]; g.drawImage(im, (s % 4) * sw, (s >> 2) * sh, sw, sh, (i % 4) * w, (i >> 2) * h, w, h); } const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return scr(t); };
  const name = m => m.name.replace(/^E_HM_/, '').replace(/\.\d+$/, '');
  // kit pieces as plain geometry, one per material
  const kitG = {};
  const addKit = kit => { kit.scene.updateMatrixWorld(true); kit.scene.traverse(o => { if (!o.isMesh) return; let p = o; while (p && !p.name.startsWith('K_')) p = p.parent; const k = p.name.slice(2), s = o.geometry, g = new THREE.BufferGeometry();
    for (const [n, c] of [['position', 3], ['normal', 3], ['uv', 2], ['color', 3]]) { const a = s.attributes[n], b = new Float32Array(s.attributes.position.count * c); if (a) for (let i = 0; i < a.count; i++) for (let q = 0; q < c; q++) b[i * c + q] = a.getComponent(i, q); else b.fill(n === 'color' ? .7 : 0); g.setAttribute(n, new THREE.BufferAttribute(b, c)); }
    g.setIndex([...s.index.array]); g.applyMatrix4(o.matrixWorld); (kitG[k] ??= []).push([name(o.material), g]); }); }; addKit(kit);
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
    const mk = { marble_floor: () => lit({ ...L, map: T.floor, roughness: .14 }, { mir: true }), marble_wall: () => R({ map: T.wall, roughness: .28 }), marble_black: () => lit({ ...L, map: T.black, roughness: .14, envMapIntensity: 1.15 }, { mir: true }), walnut: () => R({ map: T.walnut, roughness: .34 }), parquet: () => lit({ ...L, map: T.parquet, roughness: .22 }, { mir: true }), carpet: () => R({ map: T.carpet, roughness: .95, envMapIntensity: .2 }), plaster: () => R({ color: C(.62, .59, .55), roughness: .9 }), concrete: () => R({ color: C(.12, .125, .15), roughness: .7 }), cedar: () => R({ map: T.cedar, roughness: .5 }), mosaic: () => R({ map: T.mosaic, roughness: .2 }), slate: () => lit({ ...L, map: T.slate, roughness: .3 }, { mir: true }), water: () => patch(std({ color: C(.03, .30, .36), roughness: .04, transparent: true, opacity: .40, depthWrite: false, envMapIntensity: 1.6 }), { mir: true, wat: true }) };
    g.scene.traverse(o => { if (!o.isMesh) return; const n = name(o.material); o.material = own[n] ??= mk[n]?.() ?? shared[n] ?? F[n]; if (!o.material) console.error('no material', k, n); });
    if (k === 'lobby') wrapPillars(g.scene);
    return level[k] = { g: g.scene, fur: furniture(DATA[k]) };
  }
  // marble runs around the round pillars in one piece
  function wrapPillars(root) { const PIL = DATA.lobby.pillars; const v = new THREE.Vector3(); root.traverse(o => { if (!o.isMesh || o.material.map !== T.wall) return; const g = o.geometry, p = g.attributes.position, ix = g.index, uv0 = g.attributes.uv, uv = new THREE.BufferAttribute(new Float32Array(uv0.count * 2), 2); for (let i = 0; i < uv0.count; i++) uv.setXY(i, uv0.getX(i), uv0.getY(i)); g.setAttribute('uv', uv); o.updateWorldMatrix(true, false);
    for (let t = 0; t < ix.count; t += 3) { const id = [ix.getX(t), ix.getX(t + 1), ix.getX(t + 2)], w = id.map(i => v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld).toArray()), q = PIL.find(c => w.every(a => Math.hypot(a[0] - c[0], -a[2] - c[1]) < .75)); if (!q || w.every(a => a[1] < .2)) continue; const u = w.map(a => Math.atan2(-a[2] - q[1], a[0] - q[0]) / Math.PI / 2 + .5), hi = Math.max(...u) > .75; id.forEach((i, n) => uv.setXY(i, (hi && u[n] < .25 ? u[n] + 1 : u[n]) + q[0] * .13, w[n][1] / 3.77 + q[1] * .07)); } }); }
  // game screens you can walk into: gold frame, light strip, and a picture that ripples like water
  const SW = 3.5, SH = SW * 9 / 16, rim = (w, h, t, c) => { const P = (S, a, b, k) => { S.moveTo(-a + k, -b); S.lineTo(a - k, -b); S.lineTo(a, -b + k); S.lineTo(a, b - k); S.lineTo(a - k, b); S.lineTo(-a + k, b); S.lineTo(-a, b - k); S.lineTo(-a, -b + k); S.closePath(); return S; }, s = P(new THREE.Shape(), w / 2 + t, h / 2 + t, c); s.holes.push(P(new THREE.Path(), w / 2, h / 2, .001)); return s; };
  const frameG = new THREE.ExtrudeGeometry(rim(SW, SH, .13, .16), { depth: .07, bevelThickness: .025, bevelSize: .02, bevelSegments: 2 }), stripG = new THREE.ExtrudeGeometry(rim(SW - .05, SH - .05, .025, .001), { depth: .03, bevelEnabled: false }), screenG = new THREE.PlaneGeometry(SW, SH), blank = new THREE.DataTexture(new Uint8Array([8, 12, 24, 255]), 1, 1); blank.needsUpdate = true;
  const portalMat = () => new THREE.ShaderMaterial({ uniforms: { map: { value: blank }, t: { value: 0 }, amp: { value: 0 }, hit: { value: new THREE.Vector2(.5, .5) }, go: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `uniform sampler2D map;uniform float t,amp,go;uniform vec2 hit;varying vec2 u;
      float wave(vec2 p){float d=length(p);return (sin(d*30.-t*6.)*exp(-d*2.2)+.35*sin(d*52.-t*9.+1.)*exp(-d*3.5));}
      void main(){vec2 p=(u-hit)*vec2(1.7778,1.);float e=.006,w=wave(p);vec2 g=vec2(wave(p+vec2(e,0.))-w,wave(p+vec2(0.,e))-w)/e;
      vec2 q=clamp(u-g*amp*.0011-p*go*.25*(1.+w),.002,.998);vec3 c=texture2D(map,q).rgb;
      float s=pow(max(0.,dot(normalize(vec3(-g*amp*.05,1.)),normalize(vec3(.45,.6,.75)))),24.);c=c*(1.15+.18*w*amp)+vec3(.35,.7,1.)*s*amp*.8;
      vec2 b=min(u,1.-u);c+=vec3(.15,.45,1.)*amp*.9*exp(-min(b.x*1.78,b.y)*14.);c=mix(c,vec3(.75,1.15,1.7),go*go*go*.85);
      gl_FragColor=vec4(c,1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });
  function makePortals(f, G) { if (!f.g) return []; return Object.entries(GAMES).filter(([, g]) => g.f === f.g).map(([id, g], n, all) => { const x = (all.length === 1 ? [15.3] : [15.3, 24.7, 11.1, 28.9, 6.9, 33.1])[n], P = new THREE.Group(), m = portalMat(), s = new THREE.Mesh(screenG, m); P.add(new THREE.Mesh(frameG, M.gold), new THREE.Mesh(stripG, led(.6, 1.9, 4.6)), s); s.position.z = .035;
      const pl = new THREE.Mesh(plate, signMat('', g.n)); pl.scale.set(1.9, .36, 1); pl.position.set(0, SH / 2 + .36, .03); P.add(pl); P.position.set(x, .17 + SH / 2, -16.2); P.rotation.y = Math.PI; G.add(P); return { id, n: g.n, x, y: 16.2, m, amp: 0 }; }); }
  function raise(i) { const f = FLOORS[i], l = level[f.k], G = new THREE.Group(); G.position.y = f.z; const base = l.used ? l.g.clone() : l.g; l.used = true; G.add(base); let cap; base.traverse(o => { if (o.name.startsWith('T_cap')) cap = o; }); if (cap) { if (!cap.userData.t) { cap.userData.t = 1; const p = cap.parent, w = new THREE.Group(); p.add(w); w.position.z = -16; w.scale.z = -1; w.add(cap); } }
    const sm = f.k === 'game' ? atlas(f.set ?? [15]) : screens.all, fur = new THREE.Group(); for (const [m, g] of l.fur) fur.add(new THREE.Mesh(g, m === 'screens' ? sm : F[m])); G.add(fur);
    const doors = doorSet(f.k), by = {}; for (const d of doors) (by[d.p] ??= []).push(d); const inst = []; for (const p in by) for (const [m, g0] of kitG[p]) { const g = g0.clone(); { const c = g.attributes.color; for (let q = 0; q < c.count; q++) { const s = Math.sqrt(1.6 * .5 / LM_MAX); c.setXYZ(q, c.getX(q) * s, c.getY(q) * s * .92, c.getZ(q) * s * .82); } four(g); } const I = new THREE.InstancedMesh(g, F[m], by[p].length); I.frustumCulled = false; I.userData.d = by[p]; inst.push(I); G.add(I); }
    const sg = new THREE.Mesh(plate, signMat(String(i + 1), f.n)); sg.scale.set(1.7, .53, 1); sg.position.set(17.2, 1.75, -23.80); const s2 = new THREE.Mesh(plate, stairSign); s2.scale.set(.62, .194, 1); s2.position.set(20, 2.38, -23.79); const s3 = sg.clone(); s3.position.x = 22.8; G.add(sg, s2, s3);
    const portals = makePortals(f, G);
    G.visible = false; scene.add(G); floor[i] = { def: f, G, doors, inst, fur, cap, portals, sm, dirty: true }; }
  const dress = f => { if (f.dressed) return; f.dressed = 1; const own = !f.def.set; Promise.all(f.portals.map(p => tex('games/' + p.id + '.webp', { rep: false }).then(t => { t.flipY = false; p.m.uniforms.map.value = flip(t); return t.image; }))).then(im => { if (!own || !im.length) return; const t = f.sm.emissiveMap, c = t.image, g = c.getContext('2d'), w = c.width / 4, h = c.height / 4; for (let i = 0; i < 16; i++) g.drawImage(im[i % im.length], (i % 4) * w, (i >> 2) * h, w, h); t.needsUpdate = true; }).catch(e => { f.dressed = 0; console.error(e); }); };
  const flip = t => { const u = new THREE.Texture(t.image); u.colorSpace = THREE.SRGBColorSpace; u.anisotropy = 8; u.generateMipmaps = true; u.minFilter = THREE.LinearMipmapLinearFilter; u.needsUpdate = true; t.dispose(); return u; };
  // the club and the museum bring their own pieces, stone and wood
  let more; const extra = k => k !== 'club' && k !== 'museum' ? null : more ??= Promise.all([loadGlb('kit2'), ...['cedar', 'slate', 'mosaic', 'turf'].map(f => tex(f + '.webp').then(t => { T[f] = t; F[f].map = t; F[f].needsUpdate = true; })), ...[['golfpic', 'golfpic.webp'], ['video', 'film/mecha.webp']].map(([m, f]) => tex(f, { rep: false }).then(t => { F[m].emissiveMap = t; F[m].needsUpdate = true; }))]).then(([g]) => addKit(g)).catch(e => { more = null; throw e; });
  // home theater: the film runs while you are in the room
  let vid, seen = false; const film = (me, i) => { const inn = FLOORS[i].k === 'club' && me.x < 16 && me.y > 31.9; if (inn === seen) { if (inn && vid) vid.muted = !SND.on; return; } seen = inn; if (!inn) { vid?.pause(); return; }
    if (!vid) { vid = document.createElement('video'); vid.src = new URL('./assets/film/mecha.mp4', import.meta.url).href; vid.loop = true; vid.playsInline = true; vid.volume = .55; vid.addEventListener('playing', () => { const t = new THREE.VideoTexture(vid); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; F.video.emissiveMap = t; F.video.needsUpdate = true; }, { once: true }); }
    vid.muted = !SND.on; vid.play().catch(() => { vid.muted = true; vid.play().catch(() => { }); }); };
  const loading = {}; const need = i => { const k = FLOORS[i].k; return loading[k] ??= Promise.all([loadGlb(k), tex('lm_' + k + '.webp', { rep: false }), extra(k)]).then(([g, t]) => { assemble(k, g, t); FLOORS.forEach((f, j) => f.k === k && raise(j)); }).catch(e => { delete loading[k]; throw e; }); };
  assemble('boss', boss, T.lm_boss); raise(TOP); loading.boss = Promise.resolve();
  // street level outside
  const gc = document.createElement('canvas'); gc.width = gc.height = 512; const g = gc.getContext('2d'); g.fillStyle = '#0b0e18'; g.fillRect(0, 0, 512, 512); for (let i = 0; i < 512; i += 32) { g.fillStyle = '#141a2b'; g.fillRect(i, 0, 1, 512); g.fillRect(0, i, 512, 1); } g.globalCompositeOperation = 'lighter'; for (let a = 0; a < 40; a++) { const t = a / 40 * Math.PI * 2, x = 256 + 105 * Math.cos(t), y = 256 + 105 * Math.sin(t), r = g.createRadialGradient(x, y, 0, x, y, 16); r.addColorStop(0, 'rgba(255,190,110,.8)'); r.addColorStop(1, 'rgba(255,160,80,0)'); g.fillStyle = r; g.fillRect(x - 16, y - 16, 32, 32); }
  const gt = new THREE.CanvasTexture(gc); gt.colorSpace = THREE.SRGBColorSpace; const plaza = new THREE.Mesh(new THREE.CircleGeometry(109, 64).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: gt })); plaza.position.set(20, GROUND - .12, -20); scene.add(plaza);
  const tw = { wall: (i, x, y) => { const a = Math.floor(x * 10), b = Math.floor(y * 10); if (a < 0 || b < 0 || a > 399 || b > 399) return true; const n = b * 400 + a; return !!(wallMap[FLOORS[i].k][n >> 3] >> (n & 7) & 1); }, light(x, y, z) { const d = DATA[FLOORS[at(z + .2)].k], r = roomAt(d, x, y); if (!r) return [.8, 1, .97, .94]; const m = Math.max(r[5], .05); return [Math.min(1.6, Math.max(.2, m * d.gain)), 1, Math.max(.9, .85 + .15 * r[6] / m), Math.max(.84, .76 + .24 * r[7] / m)]; }, data: i => DATA[FLOORS[i].k], at, shut: false, v: new THREE.Vector2(), calm: matchMedia('(prefers-reduced-motion:reduce)').matches, portal: (i, id) => floor[i]?.portals.find(p => p.id === id),  need, floor,
    walk: (i, x, y) => !!floor[i] && bit(FLOORS[i].k, x, y) && !(tw.shut && y > 23.8 && y < 24.4),
    room(me) { const d = DATA[FLOORS[me.fl].k], r = roomAt(d, me.x, me.y); return r ? title(r[0]) : ''; },
    soft: me => ['THEATER', 'GOLF', 'GEM ROOM', 'ARCADE', 'SCREENING', 'LOUNGE', 'MEETING', 'REVIEW', 'SOUND'].includes(roomAt(DATA[FLOORS[me.fl].k], me.x, me.y)?.[0]),
    cab: me => me.y > 24.35 && me.y < 27.9 && (me.x > 12.1 && me.x < 15.9 || me.x > 24.1 && me.x < 27.9),
    alone(me, on) { if (on) { tw.hid = floor.filter((f, i) => f && f.G.visible && i !== me.fl && i < VAULT); for (const f of tw.hid) f.G.visible = false; } else for (const f of tw.hid) f.G.visible = true; },
    snap(me) { tw.update(me, 9, false); },
    async rest() { for (const i of ['show', 'game', 'museum', 'club', 'vault'].map(ix)) { try { await need(i); } catch (e) { console.error(e); } } },
    update(me, dt, hatch) {
      const c = me.fl, last = VAULT - 1, now = performance.now() / 1000, stairs = me.y > 24.15 && me.y < 27.85 && me.x > 16.15 && me.x < 23.85, open = c >= LOW && c < VAULT && me.y < 24 && me.y > -1; film(me, c);
      floor.forEach((f, i) => { if (!f) return; const on = i === c || open && i >= LOW && i < VAULT && (i - c < 3 && c - i < 3) || stairs && Math.abs(i - c) === 1 || i === VAULT && hatch; f.G.visible = on; f.fur.visible = on && (i === c || !stairs && (i === c - 1 && i >= LOW && me.y < 15.9 || i === VAULT)); if (!on) return; if (f.cap) f.cap.visible = i === last || i === c + 2; if (i === c) dress(f);
        for (const p of f.portals) { const d = i === c ? Math.hypot(Math.max(0, Math.abs(me.x - p.x) - 1.4), me.y - p.y) : 9, a = p.diving ? 2.2 : Math.max(0, 1 - Math.max(0, d - .5) / 2.6); p.amp += (a - p.amp) * Math.min(1, dt * 3); const u = p.m.uniforms; u.t.value = now % 1000; u.amp.value = tw.calm ? p.amp * .3 : p.amp; u.go.value = p.diving ?? 0; if (i === c && !p.diving) u.hit.value.lerp(tw.v.set(Math.min(.9, Math.max(.1, .5 - (me.x - p.x) / SW)), .55), Math.min(1, dt * 5)); }
        for (const d of f.doors) { const was = d.near, near = d.near = i === c && (Math.hypot(me.x - d.x, me.y - d.y) < (d.t === 'main' ? 3.4 : d.t === 'lift' ? 2.1 : 1.9) || !!tw.also?.().some(q => Math.hypot(q[0] - d.x, q[1] - d.y) < 3)) && Math.abs(me.z - FLOORS[i].z) < 1 && !(tw.shut && d.t === 'lift'), v = Math.min(1, Math.max(0, d.v + (near ? 1 : -1) * dt * 2.4)); if (near && !was && d.v < .1 && dt < 1 && !(d.a >= Math.PI)) tw.onDoor?.(d.t); if (v !== d.v) { d.v = v; f.dirty = true; } }
        if (f.dirty) { f.dirty = false; for (const I of f.inst) { I.userData.d.forEach((d, n) => { const e = d.v * d.v * (3 - 2 * d.v) * d.s; I.setMatrixAt(n, mat4(d.x + Math.cos(d.a) * e, d.y + Math.sin(d.a) * e, d.a)); }); I.instanceMatrix.needsUpdate = true; } } });
      plaza.visible = c < VAULT;
    } };
  return tw;
}
