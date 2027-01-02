// HOVA MATRIX TOWER - the whole tower: office (blueprint v5.1) and seven floors (tower blueprints v4).
// Plan metres (x right, y from the window, z up)  ->  three.js (x, z, -y)
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { makeTower, FLOORS, TOP, VAULT, GROUND } from './tower.js';
import { GAMES } from './games.js';
import { SND } from './sound.js';
import { makePeople, CAST } from './people.js';
import { makeDuel } from './duel.js';

const $ = id => document.getElementById(id);
const LM_MAX = __LM_MAX__, LT_MAX = __LT_MAX__, ENV_MAX = __ENV_MAX__;
const touch = matchMedia('(pointer:coarse)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ss = (a, b, v) => { const t = clamp((v - a) / (b - a)); return t * t * (3 - 2 * t); };

const canvas = $('view');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 0.52;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x03060f);
const cam = new THREE.PerspectiveCamera(70, 1, .05, 900); cam.rotation.order = 'YXZ';

// ---------- loading
let total = 0, done = 0;
const step = () => { done++; const b = $('bar'); if (b) b.style.width = Math.min(100, 100 * done / total) + '%'; };
const texL = new THREE.TextureLoader();
const tex = (f, { srgb = true, rep = true, flip = false } = {}) => { total++; return texL.loadAsync('assets/' + f).then(t => {
  t.flipY = flip; if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = rep ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping; t.anisotropy = 8; step(); return t; }); };
const files = {
  floor: tex('marble_floor.webp'), wall: tex('marble_wall.webp'), black: tex('marble_black.webp'), walnut: tex('walnut.webp'), banner: tex('banner.webp', { rep: false }),
  screen: tex('screen.webp', { rep: false }), tablet: tex('tablet.webp', { rep: false }), tabletE: tex('tablet_e.webp', { rep: false }),
  parquet: tex('parquet.webp'), carpet: tex('carpet.webp'), screens: tex('screens.webp', { rep: false }), lm_boss: tex('lm_boss.webp', { rep: false }), lm: tex('lm_room.webp', { rep: false }), lt: tex('lm_tablet.webp', { rep: false }), env: tex('env.webp', { flip: true }),
  sky: tex('sky.webp', { rep: false, flip: true }), far: tex('city_far.webp', { rep: false, flip: true }), mid: tex('city_mid.webp', { rep: false, flip: true }), near: tex('city_near.webp', { rep: false, flip: true }) };
const glbP = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const loadGlb = f => import(new URL('./assets/' + f + '.js', import.meta.url).href).then(m => { const s = atob(m.default), a = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) a[i] = s.charCodeAt(i); return glbP.parseAsync(a.buffer, ''); });
total += 4; const [modelP, kitP, bossP] = ['model', 'kit', 'boss'].map(f => loadGlb(f).then(g => { step(); return g; }));

// ---------- planar mirror for the polished floor
const mirror = { rt: new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, samples: 4 }), cam: new THREE.PerspectiveCamera(), mat: { value: new THREE.Matrix4() }, tex: { value: null }, on: { value: 1 }, y: { value: 0 } };
mirror.tex.value = mirror.rt.texture;
function renderMirror() {
  const m = mirror.cam, n = new THREE.Vector3(0, 1, 0), p = cam.position;
  const Y = mirror.y.value; m.position.set(p.x, 2 * Y - p.y, p.z);
  const look = new THREE.Vector3(0, 0, -1).applyQuaternion(cam.quaternion).add(p); look.y = 2 * Y - look.y;
  m.up.set(0, 1, 0).applyQuaternion(cam.quaternion).reflect(n); m.lookAt(look);
  m.near = cam.near; m.far = cam.far; m.updateMatrixWorld(); m.projectionMatrix.copy(cam.projectionMatrix);
  mirror.mat.value.set(.5, 0, 0, .5, 0, .5, 0, .5, 0, 0, .5, .5, 0, 0, 0, 1).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
  const pl = new THREE.Plane(n, -Y - .004).applyMatrix4(m.matrixWorldInverse), c = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), P = m.projectionMatrix, e = P.elements;
  const q = new THREE.Vector4((Math.sign(c.x) + e[8]) / e[0], (Math.sign(c.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]); c.multiplyScalar(2 / c.dot(q));
  e[2] = c.x; e[6] = c.y; e[10] = c.z + 1; e[14] = c.w;
  mirror.on.value = 0; mirror.tex.value = null; const tm = renderer.toneMapping; renderer.toneMapping = THREE.NoToneMapping;
  renderer.setRenderTarget(mirror.rt); renderer.clear(); tower.alone(me, true); renderer.render(scene, m); tower.alone(me, false); renderer.setRenderTarget(null);
  renderer.toneMapping = tm; mirror.on.value = 1; mirror.tex.value = mirror.rt.texture;
}
// baked light does all the diffuse work; reflections are shaded by it, and the floor uses the mirror
const maps = THREE.ShaderChunk.lights_fragment_maps;
const clock = { value: 0 };
function patch(mat, { lm = false, mir = false, vl = false, wat = false } = {}) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { mTex: mirror.tex, mMat: mirror.mat, mOn: mirror.on, mY: mirror.y, mT: clock });
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;').replace('#include <project_vertex>', '#include <project_vertex>\nvWP=(modelMatrix*vec4(transformed,1.)).xyz;');
    let m = maps; if (lm) m = m.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/, '');
    m += lm ? '\nradiance*=clamp(dot(texture2D(lightMap,vLightMapUv).rgb,vec3(.33))*lightMapIntensity*.55+.06,0.,1.);' : '';
    if (vl) { m = m.replace(/iblIrradiance \+= getIBLIrradiance\([^;]*;/, 'irradiance+=vLit*vLit*' + (LM_MAX * Math.PI).toFixed(4) + ';') + '\nradiance*=clamp(dot(vLit*vLit,vec3(.33))*' + (LM_MAX * 1.6).toFixed(3) + '+.30,0.,1.);'; s.vertexShader = s.vertexShader.replace('varying vec3 vWP;', 'varying vec3 vWP;attribute vec4 color;varying vec3 vLit;').replace('vWP=(', 'vLit=color.rgb;vWP=('); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vLit;'); }
    if (mir) m += `
      if(mOn>.5 && abs(vWP.y-mY)<.03){
        vec4 q=mMat*vec4(vWP,1.); vec2 u=q.xy/q.w; float d=length(vWP-cameraPosition);
        vec3 r=texture2D(mTex,u,.6).rgb*.5; vec2 o=vec2(.0016,.0045);
        r+=texture2D(mTex,u+vec2(0.,o.y),1.6).rgb*.17+texture2D(mTex,u-vec2(0.,o.y),1.6).rgb*.17+texture2D(mTex,u+vec2(o.x,0.),1.6).rgb*.08+texture2D(mTex,u-vec2(o.x,0.),1.6).rgb*.08;
        radiance=mix(min(r,vec3(12.))*1.9,radiance*1.5+vec3(.55,.5,.42),metalnessFactor*.72);
      }`;
    if (wat) m = m.replace('float d=length(vWP-cameraPosition);', 'float d=length(vWP-cameraPosition);vec2 wp=vWP.xz;u+=vec2(sin(wp.x*2.1+wp.y*1.3+mT*1.1)+.6*sin(wp.y*4.7-mT*1.7+wp.x),cos(wp.y*2.3-wp.x*1.1+mT*.9)+.6*cos(wp.x*5.1+mT*1.4))*.022/(1.+d*.12);');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;uniform sampler2D mTex;uniform mat4 mMat;uniform float mOn,mY,mT;').replace('#include <lights_fragment_maps>', m);
  };
  mat.customProgramCacheKey = () => 'hm' + lm + mir + vl + wat; return mat;
}
const std = o => new THREE.MeshStandardMaterial(o);

const none = new Set(); let duel; const G = {}, office = new THREE.Group(); let tower, people, screenMat, stoneMat, stoneSide, ledBlue, beam, seam, dust, ships = [];
async function build() {
  const T = {}; await Promise.all(Object.entries(files).map(async ([k, p]) => T[k] = await p)); const g = await modelP;
  T.env.mapping = THREE.EquirectangularReflectionMapping; const pm = new THREE.PMREMGenerator(renderer); scene.environment = pm.fromEquirectangular(T.env).texture; scene.environmentIntensity = ENV_MAX;
  T.lm.channel = T.lm_boss.channel = T.lt.channel = 1;
  const L = { lightMap: T.lm, lightMapIntensity: LM_MAX * Math.PI };
  const lit = (o, x = {}) => patch(std({ ...L, ...o }), { lm: true, ...x });
  const led = (r, gg, b) => new THREE.MeshBasicMaterial({ color: new THREE.Color(r, gg, b) });
  ledBlue = led(.5, 2.0, 5);
  screenMat = new THREE.MeshStandardMaterial({ color: 0x000308, roughness: .12, emissive: 0xffffff, emissiveMap: T.screen, emissiveIntensity: .7, envMapIntensity: .22 });
  stoneMat = patch(std({ map: T.tablet, roughness: .85, envMapIntensity: .25, lightMap: T.lt, lightMapIntensity: 0, emissive: 0xffffff, emissiveMap: T.tabletE, emissiveIntensity: 0 }), { lm: true });
  stoneSide = patch(std({ color: new THREE.Color(.36, .28, .17), roughness: .9, envMapIntensity: .2, lightMap: T.lt, lightMapIntensity: 0 }), { lm: true });
  const gold = patch(std({ color: new THREE.Color(.90, .60, .25), roughness: .26, metalness: 1, envMapIntensity: 1.15 }), { mir: true });
  const M = {
    marble_floor: lit({ map: T.floor, roughness: .14 }, { mir: true }), marble_wall: lit({ map: T.wall, roughness: .28 }), marble_black: lit({ map: T.black, roughness: .14, envMapIntensity: .7 }, { mir: true }),
    walnut: lit({ map: T.walnut, roughness: .34 }), plaster: lit({ color: new THREE.Color(.62, .59, .55), roughness: .9 }), concrete: lit({ color: new THREE.Color(.05, .055, .075), roughness: .8 }),
    leather: patch(std({ color: new THREE.Color(.05, .046, .05), roughness: .36, envMapIntensity: 1.6 }), { vl: true }), statue: patch(std({ color: new THREE.Color(.50, .37, .25), roughness: .30, metalness: .86, envMapIntensity: 1.25 }), { vl: true }), banner: lit({ map: T.banner, roughness: .95, side: THREE.DoubleSide }),
    gold, bronze: std({ color: new THREE.Color(.035, .03, .028), roughness: .35, metalness: .6 }), steel: std({ color: new THREE.Color(.16, .17, .20), roughness: .35, metalness: .9 }),
    glass_black: std({ color: 0x020304, roughness: .05, envMapIntensity: .7 }), window: std({ color: 0x000000, roughness: .02, transparent: true, opacity: .10, depthWrite: false }),
    led_warm: led(4.6, 3.0, 1.5), led_soft: led(2.2, 1.35, .62), led_ring: led(5.2, 3.7, 2.1), led_blue: ledBlue, screen: screenMat, stone: stoneMat, stone_side: stoneSide };
  const blackPlain = patch(std({ map: T.black, roughness: .14 }), { mir: true });
  g.scene.traverse(o => {
    if (o.name.startsWith('W_')) G[o.name.slice(2)] = o;
    if (!o.isMesh) return; const n = o.material.name.replace(/^E_HM_/, '').replace(/\.\d+$/, '');
    let mov = false; for (let p = o; p; p = p.parent) if (/hatch|lift/.test(p.name)) mov = true;
    o.material = (mov && n === 'marble_black') ? blackPlain : M[n]; if (!o.material) console.error('no material', n);
  });
  scene.add(office); office.add(g.scene);
  for (const n of ['hatch_L', 'hatch_R', 'tablet', 'lift']) { const p = new THREE.Group(); p.add(G[n]); (n === 'tablet' || n === 'lift' ? scene : office).add(p); G[n] = p; }
  tower = makeTower({ scene, T, M, lit, patch, std, led, LM_MAX, kit: await kitP, boss: await bossP, loadGlb, tex, SND, arcTex: [T.sky, T.far, T.mid, T.near] });
  people = makePeople({ scene, loader: glbP, tower, FLOORS, lightAt: tower.light });
  duel = makeDuel({ scene, people, $, SND, calm, hint, height: (x, y) => y < 19.1 ? platform(x, y) : 0, size: () => [W, H], inside: inOffice, soul: v => { if (v > .01) { stoneMat.emissiveIntensity += v * 1.6; } },
    raised: () => { if (S.dir > 0 && S.t < 8) S.t = 8; }, raise: () => { S.dir = 1; SND.play('vault', .8); }, fade: (on, t) => { $('fade').firstElementChild.textContent = t ?? ''; $('fade').classList.toggle('on', on); }, enter: () => { busy = false; panel(false); choose(false); S.t = S.dir = 0; if (!inOffice() || me.sit || me.y < 17.5) { me.fl = TOP; me.sit = false; me.x = 20; me.y = 18.9; me.yaw = 0; me.pitch = .06; me.gz = me.z = 0; } me.x = me.x > 20 ? 23.4 : 16.6; me.y = 18.7; me.vx = me.vy = 0; if (people.hero) people.hero.rot = null; ui(); }, leave: end => { ui(); hint(end ? 'To be continued. Press Watch the duel to see it again.' : 'Press Watch the duel any time to see it from the start.', 6000); } });
  people.away = () => duel.on ? duel.cast : none; people.extra = duel.block; tower.also = duel.doors;
  // city outside: three cut-out layers that slide against each other as you walk
  const arc = (t, R, h0, h1, A, k) => { for (const back of [0, 1]) { const s = 48, W = back ? Math.PI - A : A, pos = [], uv = [], ix = []; for (const [z, v] of [[h0, 0], [h1, 1]]) for (let i = 0; i <= s; i++) { const a = (back ? Math.PI : 0) - W + 2 * W * i / s; pos.push(20 + R * Math.sin(a), z, -(8 - R * Math.cos(a))); uv.push(back ? i / s : 1 - i / s, v); }
    for (let i = 0; i < s; i++) ix.push(i, i + 1, i + s + 1, i + 1, i + s + 2, i + s + 1); const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); b.setIndex(ix);
    const m = new THREE.Mesh(b, new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(k, k, k), side: THREE.DoubleSide, transparent: h1 < 200, alphaTest: h1 < 200 ? .02 : 0, depthWrite: h1 > 200 })); m.renderOrder = -R; scene.add(m); } };
  arc(T.sky, 420, -190, 330, 1.75, 1.15); arc(T.far, 300, -95, 150, 1.35, 2.3); arc(T.mid, 190, -80, 72, 1.35, 2.2); arc(T.near, 110, -66, 27, 1.35, 1.8);
  // small patrol ships
  const sh = new THREE.Shape(); sh.moveTo(-2.6, 0); sh.lineTo(-1.6, .5); sh.lineTo(.6, .62); sh.lineTo(1.5, .3); sh.lineTo(2.9, .05); sh.lineTo(1.2, -.3); sh.lineTo(-1.8, -.35); sh.closePath();
  const hull = new THREE.ExtrudeGeometry(sh, { depth: .7, bevelEnabled: true, bevelSize: .25, bevelThickness: .4, bevelSegments: 1 }), wing = new THREE.Shape(); wing.moveTo(.6, 0); wing.lineTo(-1.6, 2.4); wing.lineTo(-2.2, 2.3); wing.lineTo(-1.5, 0); wing.lineTo(-2.2, -2.3); wing.lineTo(-1.6, -2.4); wing.closePath();
  const wg = new THREE.ExtrudeGeometry(wing, { depth: .12, bevelEnabled: false }), hm = new THREE.MeshBasicMaterial({ color: 0x0c1430 });
  const gc = document.createElement('canvas'); gc.width = gc.height = 64; const x = gc.getContext('2d'), gr = x.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, '#fff'); gr.addColorStop(.25, 'rgba(255,255,255,.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 64, 64); const glow = new THREE.CanvasTexture(gc);
  const spr = (c, s) => { const p = new THREE.Sprite(new THREE.SpriteMaterial({ map: glow, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true })); p.scale.setScalar(s); return p; };
  for (let i = 0; i < 5; i++) { const s = new THREE.Group(), a = new THREE.Mesh(hull, hm), b = new THREE.Mesh(wg, hm); a.position.z = -.35; b.rotation.x = -Math.PI / 2; const e = spr(new THREE.Color(1, 2.6, 5), 2), n = spr(new THREE.Color(4, 1.2, .5), 1.3); e.position.set(-3.6, .1, 0); n.position.set(1.4, .6, 0); s.add(a, b, e, n); s.userData = { R: 62 + i * 17, h: 5 + i * 5.2, v: (i % 2 ? -1 : 1) * (.022 + .006 * i), o: i * .47 }; scene.add(s); ships.push(s); }
  // light from the open floor
  const bg = new THREE.BufferGeometry(), bp = [], ba = []; const ring = [[-2.45, -1.2], [2.45, -1.2], [2.45, 1.2], [-2.45, 1.2]]; for (let i = 0; i < 4; i++) { const [a, b] = [ring[i], ring[(i + 1) % 4]]; const q = (p, h, k, e) => { bp.push(20 + p[0] * (1 + h * .035), h, -(11.5 + p[1] * (1 + h * .07))); ba.push(k, e); }; q(a, -.3, 1, 0); q(b, -.3, 1, 1); q(b, 4.6, 0, 1); q(a, -.3, 1, 0); q(b, 4.6, 0, 1); q(a, 4.6, 0, 0); }
  bg.setAttribute('position', new THREE.Float32BufferAttribute(bp, 3)); bg.setAttribute('k', new THREE.Float32BufferAttribute(ba, 2));
  beam = new THREE.Mesh(bg, new THREE.ShaderMaterial({ uniforms: { a: { value: 0 } }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, vertexShader: 'attribute vec2 k;varying vec2 v;void main(){v=k;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float a;varying vec2 v;void main(){float e=smoothstep(0.,.3,v.y)*smoothstep(1.,.7,v.y);gl_FragColor=vec4(vec3(.22,.62,1.5)*v.x*v.x*v.x*e*a,1.);}' })); beam.visible = false; scene.add(beam);
  const sg = new THREE.PlaneGeometry(.05, 2.5); sg.rotateX(-Math.PI / 2); seam = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ color: 0, blending: THREE.AdditiveBlending, transparent: true, depthWrite: false })); seam.position.set(20, .006, -11.5); scene.add(seam);
  const dp = []; for (let i = 0; i < 160; i++) dp.push((Math.random() - .5) * 4.6, Math.random() * 4.2, (Math.random() - .5) * 2.4); const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.Float32BufferAttribute(dp, 3)); dust = new THREE.Points(dg, new THREE.PointsMaterial({ map: glow, color: new THREE.Color(.8, 1.7, 3), size: .05, transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending })); dust.position.set(20, 0, -11.5); scene.add(dust);
}

// ---------- the big moment: one number (seconds) runs forward to raise, backward to lower
const LEN = 9; const S = { t: 0, dir: 0, lit: 0, shake: 0, up: 0 };
function pose() {
  const t = S.t, drop = ss(1.0, 1.7, t), slide = ss(1.6, 3.6, t), rise = ss(3.0, 8.3, t);
  for (const [n, k] of [['hatch_L', -1], ['hatch_R', 1]]) G[n].position.set(k * 2.55 * slide, -.34 * drop, 0);
  const y = -3.95 * (1 - rise); G.tablet.position.y = G.lift.position.y = y; G.tablet.visible = G.lift.visible = t > .9 || me.fl === VAULT;
  const b = ss(-3.4, -.4, y); stoneMat.lightMapIntensity = stoneSide.lightMapIntensity = LT_MAX * Math.PI * (.10 + .90 * b);
  stoneMat.emissiveIntensity = .5 * rise + 2.2 * ss(7.6, 9, t); const f = ss(.9, 2.4, t) * (1 - .72 * ss(7.6, 9, t));
  beam.material.uniforms.a.value = f * .4; beam.visible = f > .01; dust.material.opacity = ss(2, 4, t) * .8; dust.visible = t > 1.5;
  const s = ss(.25, .9, t) * (1 - ss(1.6, 2.2, t)); seam.material.color.setRGB(1.2 * s, 3.2 * s, 7 * s); seam.visible = s > .01;
  S.shake = S.dir ? (ss(1, 1.6, t) * (1 - ss(8, 8.6, t))) : 0;
}
function tapDesk() { if (!ready || duel.on || duel.load) return; S.dir = S.dir ? -S.dir : (S.t > LEN / 2 ? -1 : 1); S.lit = 1; SND.play('click', .5); SND.play('vault', .8); hint(S.dir > 0 ? 'The floor is opening' : 'The tablet is going back down', 3500); }


// ---------- camera behind the character: shortens at walls, slides back out
let third = true, boom = 2.6, want3 = 2.9; try { third = localStorage.getItem('tower-view') !== 'first'; } catch { }
const wallAt = (x, y) => me.fl === TOP && inR(x, y, 4, .3, 36, 19.85) ? false : inStairs(x, y) ? false : tower.wall(me.fl, x, y);
function behind(dt) { const st = inStairs(me.x, me.y), portrait = W < H, max = st ? 1.5 : portrait ? 3.2 : 2.8, pt = clamp(me.pitch - .10, -1.1, .55), side = st ? 0 : portrait ? .12 : .42, cy = Math.cos(me.yaw), sy = Math.sin(me.yaw), cp = Math.cos(pt), bx = -sy * cp, by = cy * cp, hx = me.x - cy * 0, hy = me.y; // straight back from where you look
  let d = max; for (let r = .25; r <= max; r += .08) { const k = r / max, x = hx + bx * r - cy * side * k, y = hy + by * r - sy * side * k; if (wallAt(x, y) || wallAt(x + .14, y) || wallAt(x - .14, y) || wallAt(x, y + .14) || wallAt(x, y - .14)) { d = Math.max(.1, r - .2); break; } }
  if (me.dive) d = Math.min(d, max * .8); boom = d < boom ? d : boom + (d - boom) * Math.min(1, dt * 3.2); const k = boom / max, f = FLOORS[me.fl], top = (inOffice() ? 7.6 : f.h === 8 ? 7.5 : me.fl === TOP ? 7.5 : 3.45) + f.z, head = me.z + me.j * .6 + 1.5 + .22 * k; let h = head - Math.sin(pt) * boom; h = Math.max(me.z + .25, st ? h : Math.min(top, h));
  cam.position.set(hx + bx * boom - cy * side * k, h, -(hy + by * boom - sy * side * k)); cam.rotation.x = pt; }

// ---------- walking
const me = { vx: 0, vy: 0, j: 0, vj: 0, run: false, x: 20, y: 18.4, z: 0, yaw: 0, pitch: .06, sit: false, eye: 1.68, fl: TOP }, key = {}, joy = { x: 0, y: 0 };
const inR = (x, y, a, b, c, d) => x > a && x < c && y > b && y < d;
const inOffice = () => me.fl === TOP && inR(me.x, me.y, 4, -1, 36, 20.02);
const platform = (x, y) => { const d = Math.max(10 - x, x - 30, y - 6.4); return d <= 0 ? .9 : Math.max(0, .9 - .18 * Math.ceil(d / .36)); };
const hatchBusy = () => S.t > .8 || S.dir > 0;
function free(x, y) { // inside the office
  if (x < 4.95 || x > 35.05 || y > 19.05) return false;
  if (y < 4.95 && (x < 10.45 || x > 29.55)) return false;
  if (y < 5 && Math.hypot(x - 20, y - 14.5) > 13.8) return false;
  if (inR(x, y, 13.65, 3.85, 26.35, 5.75) || Math.hypot(x - 20, y - 3.3) < .85) return false;
  for (const s of [6.6, 33.4]) if (inR(x, y, s - 1.15, 5.85, s + 1.15, 8.15)) return false;
  return !(hatchBusy() && inR(x, y, 17.1, 9.85, 22.9, 13.15));
}
// the stairwell: corridor and landing at every floor, two flights and a half landing between floors
const inStairs = (x, y) => inR(x, y, 16.15, Math.abs(x - 20) < .3 ? 23.9 : 24.15, 23.85, 27.85), B0 = GROUND;
function stairZ(x, y, z) {
  if (x < 16.42 || x > 23.6 || y > 27.62) return null; const c = [];
  if (x > 18.32 && Math.abs(y - 25.21) < .2 || inR(x, y, 18.3, 26.35, 21.38, 26.71)) return null;
  if (y < 25.2 || x <= 18.3) for (const f of FLOORS) c.push(f.z);
  for (const f of FLOORS) if (f.h === 8) { if (x <= 18.3 && y >= 25.2) c.push(f.z + 4); if (x < 18.32 && Math.abs(y - 25.21) < .2 && Math.abs(z - f.z - 4) < .5) return null; } // tall floors have a landing halfway
  if (y > 25.2) for (let b = B0; b < 0; b += 4) { if (x > 21.38) c.push(b + 2); else if (x > 18.3) c.push(y < 26.53 ? b + 2 * (x - 18.3) / 3.08 : b + 2 + 2 * (21.38 - x) / 3.08); }
  let r = null; for (const v of c) if (Math.abs(v - z) < .5 && (r === null || Math.abs(v - z) < Math.abs(r - z))) r = v; return r;
}
// height of the ground at a spot, or null when you cannot stand there
function ground(x, y, z) {
  if (inStairs(x, y)) return stairZ(x, y, z);
  const i = tower.at(z), f = FLOORS[i]; if (Math.abs(z - f.z) > 1.3) return null;
  if (i === TOP && free(x, y)) return platform(x, y);
  return tower.walk(i, x, y) ? f.z : null;
}
const floorAt = (x, y) => me.fl === TOP && y < 19.1 ? platform(x, y) : FLOORS[me.fl].z;
function go(where) { if (typeof where === 'number') return place(where, 20, 21.8, 0); me.fl = TOP; me.sit = where === 'chair'; if (me.sit) { me.x = 20; me.y = 3.22; me.yaw = Math.PI; me.pitch = W < H ? .02 : -.12; } else { me.x = 20; me.y = 18.4; me.yaw = 0; me.pitch = .06; if (people?.hero) people.hero.rot = null; } me.gz = me.z = floorAt(me.x, me.y); ui(); }
function place(i, x, y, yaw) { me.sit = false; me.fl = i; me.x = x; me.y = y; me.gz = me.z = FLOORS[i].z; me.yaw = yaw; me.pitch = .02; me.vx = me.vy = me.j = me.vj = 0; boom = 2.8; if (people?.hero) people.hero.rot = null; tower.snap(me); ui(); }
let label = '', wasIn = false;
function ui() {
  const o = inOffice(); if (duel) { if (o && !wasIn && ready && !duel.seen && !me.sit && !busy) duel.start(); wasIn = o; duel.ui(); } $('chair').hidden = !o || me.sit || duel?.on; $('stand').hidden = !me.sit;
  const n = FLOORS[me.fl].n + ' \u00b7 ' + (o ? 'Hova\u2019s office' : tower.room(me)); if (n !== label) $('where').textContent = label = n;
  const c = tower.cab(me); if (c && !cabIn && !busy) panel(true, true); if (!c && cabIn) panel(false); cabIn = c;
}
let cabIn = false, busy = false;
function panel(on, lift = false) { $('panel').hidden = !on; $('ptitle').textContent = lift ? 'Lift: choose a floor' : 'Go to a floor'; if (on) document.querySelectorAll('#floors button').forEach(b => b.setAttribute('aria-current', +b.dataset.f === me.fl)); }
const wait = ms => new Promise(r => setTimeout(r, ms));
async function travel(i) {
  if (busy || duel.load) return; if (duel.on) duel.stop(); panel(false); if (i === me.fl && !me.sit) { if (!cabIn) place(i, 20, 21.8, 0); return; } busy = true;
  const cab = cabIn, x = me.x, y = me.y; if (cab) { tower.shut = true; await wait(700); SND.play('ride', 2.2); }
  $('fade').classList.add('on'); $('fade').firstElementChild.textContent = (i > me.fl ? 'Going up to ' : 'Going down to ') + FLOORS[i].n; await wait(450);
  try { await tower.need(i); } catch (e) { console.error(e); $('fade').classList.remove('on'); tower.shut = busy = false; hint('That floor could not load. Check your connection and try again.', 6000); return; }
  await wait(cab ? 1100 : 250); place(i, cab ? x : 20, cab ? y : 21.8, cab ? me.yaw : 0); await wait(80); $('fade').classList.remove('on'); busy = false; if (cab) { cabIn = true; tower.shut = true; SND.play('chime', .8); await wait(500); tower.shut = false; me.faceDoor = 1; } hint(FLOORS[i].d, 5000);
}
function move(dt) {
  if (me.dive) return; if (me.step > 0) { const d = Math.min(me.step, dt * 2.2); me.step -= d; if (ground(me.x, me.y + d, me.z) !== null) me.y += d; }
  let f = (key.KeyW || key.ArrowUp ? 1 : 0) - (key.KeyS || key.ArrowDown ? 1 : 0) - joy.y, r = (key.KeyD || key.ArrowRight ? 1 : 0) - (key.KeyA || key.ArrowLeft ? 1 : 0) + joy.x; const l = Math.hypot(f, r);
  if (me.faceDoor) { const d = Math.atan2(Math.sin(-me.yaw), Math.cos(me.yaw)); me.yaw += d * Math.min(1, dt * 4); if (Math.abs(d) < .03 || l > .08) me.faceDoor = 0; }
  // speed follows how far the stick is pushed; all the way out, the Run button or Shift runs. Starts and stops are smooth.
  if (l > .08) duel.walkOff(); const on = l > .08 && !busy && !duel.load, m = Math.min(1, l), fast = on && (key.ShiftLeft || key.ShiftRight || me.run || joy.full), sp = on ? (fast ? 6.2 : 1.1 + 2.3 * m) : 0; me.fast = fast && sp > 0;
  { const s = Math.sin(me.yaw), c = Math.cos(me.yaw), k = Math.min(1, dt * (on ? 11 : 14)), F = on ? f / l : 0, K = on ? r / l : 0; me.vx += ((s * F - c * K) * sp - me.vx) * k; me.vy += (-(c * F + s * K) * sp - me.vy) * k; } // yaw 0 looks at the window
  if (me.j > 0 || me.vj > 0) { me.vj -= 13 * dt; me.j = Math.max(0, me.j + me.vj * dt); if (!me.j) { me.vj = 0; SND.play('step', tower.soft(me) ? .2 : .5, .8); } }
  const speed = Math.hypot(me.vx, me.vy); if (on && me.sit) stand();
  if (speed > .05 && !busy && !me.sit) { const v = speed * dt, dx = me.vx * dt, dy = me.vy * dt, ox = me.x, oy = me.y;
    let n = Math.max(1, Math.ceil(v / .12)); while (n--) { const k = Math.max(1, Math.ceil(v / .12)), a = dx / k, b = dy / k; for (const [p, q] of [[a, b], [a, 0], [0, b]]) { if (!p && !q) continue; const g = ground(me.x + p, me.y + q, me.gz ?? me.z); if (g !== null && !people.hit(me.fl, me.x + p, me.y + q, me.x, me.y)) { me.x += p; me.y += q; me.gz = g; break; } } }
    me.fl = tower.at(me.gz ?? me.z); ui(); walked += Math.hypot(me.x - ox, me.y - oy); if (walked > (me.fast ? 1.35 : .82)) { walked = 0; if (!me.j) SND.play('step', tower.soft(me) ? .1 : .34, .92 + Math.random() * .16); } me.bob = (me.bob ?? 0) + v;
    atScreen(dt, dy < -v * .35); } else atScreen(dt, false);
  if (!me.sit && inOffice() && hatchBusy() && inR(me.x, me.y, 17.1, 9.85, 22.9, 13.15)) me.y += (me.y > 11.5 ? 1 : -1) * dt * 3.5; // step off before it opens
  const g = ground(me.x, me.y, me.z); me.gz = g ?? me.gz ?? me.z; if (me.sit) me.gz = .9; me.z += (me.gz - me.z) * Math.min(1, dt * 11);
}
function jump() { if (busy || me.dive) return; if (me.sit) return stand(); if (me.j > 0 || me.vj > 0) return; me.vj = 4.7; me.j = .001; SND.play('step', .25, 1.35); }
// walk into a game screen: it ripples, you pass through, and the game opens
let push = 0, walked = 0; const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function atScreen(dt, toward) { const p = tower.floor[me.fl]?.portals.find(p => Math.abs(me.x - p.x) < 1.75 && me.y < p.y + 1.15); $('enter').hidden = !p || busy; if (p && $('enter').dataset.id !== p.id) { $('enter').dataset.id = p.id; $('enter').textContent = 'Enter ' + p.n; }
  push = p && toward && me.y < p.y + .62 ? push + dt : 0; if (push > .1) dive(p); }
async function dive(p) { if (busy) return; me.step = 0; busy = true; push = 0; $('enter').hidden = true; panel(false); tower.need(me.fl); const a = { x: me.x, y: me.y, yaw: Math.atan2(Math.sin(me.yaw), Math.cos(me.yaw)), pitch: me.pitch }, T = calm ? 500 : 1500, t0 = performance.now(); SND.play('portal', 1.1, .9); navigator.vibrate?.(30); $('dive').style.backgroundImage = `url(${new URL('./assets/games/' + p.id + '.webp', import.meta.url).href})`; me.dive = true;
  await new Promise(done => { const s = () => { const k = Math.min(1, (performance.now() - t0) / T), e = k * k * (3 - 2 * k); me.x = a.x + (p.x - a.x) * Math.min(1, e * 1.6); me.y = a.y + (p.y + .1 - a.y) * e * e; me.yaw = a.yaw * (1 - Math.min(1, e * 1.5)); me.pitch = a.pitch * (1 - e); me.z += (FLOORS[me.fl].z - .52 * e - me.z) * .2; p.diving = Math.max(.001, (k - .35) / .65); if (k > .8) $('dive').classList.add('on'); k < 1 ? setTimeout(s, 12) : done(); }; s(); });
  await wait(260); SND.hush(); try { history.replaceState(null, '', '?from=' + p.id); } catch { } location.href = 'play.html?g=' + p.id; }
function emerge(id) { const g = GAMES[id], i = g ? FLOORS.findIndex(f => f.g === g.f) : -1, p = i < 0 ? null : tower.portal(i, id); if (!p) return false; for (const q of tower.floor[i].portals) q.diving = undefined; me.dive = false; busy = false; p.amp = 1.6; place(i, p.x, p.y + .5, 0); me.step = third ? 2.2 : 1.6; $('dive').classList.remove('on'); SND.back(); return true; }
addEventListener('pageshow', e => { if (e.persisted && ready) emerge(new URLSearchParams(location.search).get('from')); });
function stand() { me.sit = false; me.x = 18.6; me.y = 3.1; me.gz = me.z = .9; ui(); }
const ray = new THREE.Raycaster(), desk = new THREE.Box3(new THREE.Vector3(14, .9, -5.4), new THREE.Vector3(26, 1.78, -4.2));
function tapAt(px, py) { if (me.fl < VAULT && !$('enter').hidden && Math.cos(me.yaw) > .5 && py < H * .8) { const p = tower.portal(me.fl, $('enter').dataset.id); if (p && me.y < p.y + 1.15) { dive(p); return true; } } if (!inOffice()) return false; ray.setFromCamera(new THREE.Vector2(px / W * 2 - 1, 1 - py / H * 2), cam); if (ray.ray.intersectsBox(desk)) { tapDesk(); return true; } return false; }
// the page can be turned on its side: screen points become picture points
const pt = e => rot ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY];
const js = $('joy'), nub = $('nub'), ptr = new Map(); let sid = null, sx = 0, sy = 0; const SR = 58;
const stickTo = (x, y) => { js.style.left = x - 62 + 'px'; js.style.top = y - 62 + 'px'; js.style.bottom = 'auto'; }, stickHome = () => { sid = null; joy.x = joy.y = 0; joy.full = false; js.classList.remove('live', 'run'); js.style.left = js.style.top = js.style.bottom = ''; nub.style.transform = ''; };
canvas.addEventListener('pointerdown', e => { const [x, y] = pt(e), stick = e.pointerType === 'touch' && sid === null && x < W * .46 && y > H * .22; ptr.set(e.pointerId, { x, y, m: 0, t: e.timeStamp, stick }); try { canvas.setPointerCapture(e.pointerId); } catch { } if (stick) { sid = e.pointerId; sx = x; sy = y; js.hidden = false; js.classList.add('live'); stickTo(x, y); } });
canvas.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return; const [ex, ey] = pt(e), dx = ex - p.x, dy = ey - p.y; p.m += Math.abs(dx) + Math.abs(dy); p.x = ex; p.y = ey;
  if (p.stick) { let a = ex - sx, b = ey - sy; const l = Math.hypot(a, b); if (l > SR * 1.5) { sx += a * (1 - SR * 1.5 / l); sy += b * (1 - SR * 1.5 / l); stickTo(sx, sy); a = ex - sx; b = ey - sy; } const q = Math.hypot(a, b), k = q < 7 ? 0 : Math.min(1, (q - 7) / (SR - 12)) / q; joy.x = a * k; joy.y = b * k; joy.full = q > SR * 1.28; js.classList.toggle('run', joy.full || me.run); const c = Math.min(1, q / SR) / (q || 1) * 44; nub.style.transform = `translate(${a * c}px,${b * c}px)`; return; }
  if (p.m > 6) { const k = (e.pointerType === 'touch' ? .0058 : .0036) * (1 + Math.min(1, Math.hypot(dx, dy) / 40) * .5); me.yaw += dx * k * look; me.pitch = clamp(me.pitch + dy * k * .85 * look, -1.2, 1.2); me.faceDoor = 0; } });
const up = e => { const p = ptr.get(e.pointerId); ptr.delete(e.pointerId); if (p?.stick) stickHome(); if (p && e.type === 'pointerup' && p.m < 12 && e.timeStamp - p.t < 600) tapAt(...pt(e)); }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
$('jump').addEventListener('pointerdown', e => { e.preventDefault(); jump(); navigator.vibrate?.(12); }); $('jump').addEventListener('click', e => { if (!e.detail) jump(); });
const runBtn = v => { me.run = v; $('run').setAttribute('aria-pressed', v); }; $('run').addEventListener('pointerdown', e => { e.preventDefault(); runBtn(!me.run); navigator.vibrate?.(12); }); $('run').addEventListener('click', e => { if (!e.detail) runBtn(!me.run); });
const fsOn = () => !!(document.fullscreenElement || document.webkitFullscreenElement), app = () => matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches, fsUi = () => { const t = fsOn() ? 'Exit full screen' : 'Full screen'; $('full').textContent = t; $('full').hidden = !fsOn() && app(); $('ffull').hidden = (fsOn() || app()) && !(touch && innerWidth < innerHeight && !want); };
async function goFull(wide) { const r = document.documentElement, f = r.requestFullscreen ?? r.webkitRequestFullscreen; let ok = fsOn(); if (!ok && f) try { await f.call(r, { navigationUI: 'hide' }); ok = true; } catch { } if (wide && touch && innerWidth < innerHeight) { want = true; try { await screen.orientation.lock('landscape'); await wait(350); } catch { } } size(); fsUi(); return ok || app(); }
$('full').onclick = async () => { const d = document; if (fsOn()) { try { await (d.exitFullscreen ?? d.webkitExitFullscreen).call(d); } catch { } } else if (!await goFull()) hint('This browser keeps its bars. Use its menu, choose Add to Home Screen, and open the tower from there: it runs full screen.', 9000); fsUi(); };
// a phone goes full screen on the first touch (browsers only allow it after a touch)
if (touch && !app()) addEventListener('pointerup', async e => { if (!fsOn() && !e.target.closest?.('#full,#ffull,#watch,#pduel,#side')) await goFull(); }, { once: true });
// which way a drag turns the view; the player can swap it
let look = -1; try { look = localStorage.getItem('tower-look') === '1' ? 1 : -1; } catch { } $('flip').onclick = () => { look = -look; try { localStorage.setItem('tower-look', look); } catch { } hint('Look direction swapped', 2000); };
$('ffull').onclick = () => goFull(true);
for (const e of ['fullscreenchange', 'webkitfullscreenchange']) document.addEventListener(e, () => { fsUi(); setTimeout(size, 250); });
addEventListener('keydown', e => { if (e.target.tagName === 'BUTTON' && (e.code === 'Space' || e.code === 'Enter')) return; key[e.code] = 1; if (e.code === 'Escape') { panel(false); choose(false); } if (e.code === 'KeyC' && !e.repeat) choose($('chars').hidden); if (e.code === 'KeyV' && !e.repeat) $('viewb').click(); if (e.code === 'Enter' && !$('enter').hidden) $('enter').click(); if (e.code === 'Space') { e.preventDefault(); if (!e.repeat) jump(); } if (e.code === 'KeyE' && inOffice() && !e.repeat) tapDesk(); if (e.code === 'KeyF' && !e.repeat) $('full').click(); if (e.code.startsWith('Arrow')) e.preventDefault(); }); addEventListener('keyup', e => key[e.code] = 0); addEventListener('blur', () => { for (const k in key) key[k] = 0; });
$('enter').onclick = () => { const p = tower.portal(me.fl, $('enter').dataset.id); if (p) dive(p); };
$('snd').onclick = () => { $('snd').textContent = SND.toggle() ? 'Sound is on' : 'Sound is off'; }; $('snd').textContent = SND.on ? 'Sound is on' : 'Sound is off';
addEventListener('click', e => { if (e.target.closest('button')) SND.play('click', .35); });
$('chair').onclick = () => { go('chair'); hint('Tap your desk', 6000); }; $('stand').onclick = stand;
const viewUi = () => $('viewb').textContent = third ? 'See through the eyes' : 'See from behind'; $('viewb').onclick = () => { third = !third; try { localStorage.setItem('tower-view', third ? 'third' : 'first'); } catch { } viewUi(); }; viewUi();
$('more').onclick = () => { const o = $('extra').hidden; $('extra').hidden = !o; $('more').setAttribute('aria-expanded', o); };
// choose your character
let heroPick = 'B0'; try { heroPick = localStorage.getItem('tower-hero') ?? heroPick; } catch { } if (!CAST.some(c => c[0] === heroPick)) heroPick = 'B0';
CAST.forEach(([id, n, r], i) => { const b = document.createElement('button'); b.dataset.c = id; b.innerHTML = '<i></i><b></b><span></span>'; b.children[0].style.backgroundPosition = `${(i % 10) / 9 * 100}% ${i < 10 ? 0 : 100}%`; b.children[1].textContent = n; b.children[2].textContent = r; b.onclick = () => pick(id); $('cast').append(b); });
const castUi = () => document.querySelectorAll('#cast button').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === heroPick));
async function pick(id) { const old = heroPick; heroPick = id; castUi(); const b = document.querySelector(`#cast [data-c="${id}"]`); b.classList.add('wait'); try { await people.setHero(id); try { localStorage.setItem('tower-hero', id); } catch { } if (!third) { third = true; viewUi(); } choose(false); hint('You are ' + CAST.find(c => c[0] === id)[1], 2500); } catch (e) { console.error(e); heroPick = old; castUi(); hint('That character could not load. Check your connection and try again.', 5000); } b.classList.remove('wait'); }
function choose(on) { $('chars').hidden = !on; if (on) { panel(false); $('extra').hidden = true; castUi(); } }
$('who').onclick = () => choose($('chars').hidden); $('cclose').onclick = () => choose(false);
$('pduel').onclick = async () => { goFull(true); panel(false); if (me.fl !== TOP) { busy = true; $('fade').classList.add('on'); $('fade').firstElementChild.textContent = 'Going up to Hova\u2019s office'; await wait(450); wasIn = true; me.fl = TOP; me.sit = false; me.x = 20; me.y = 18.8; me.gz = me.z = 0; me.yaw = 0; tower.snap(me); busy = false; } duel.start(); };
$('lifts').onclick = () => panel($('panel').hidden, cabIn); $('pclose').onclick = () => panel(false);
for (let i = TOP; i >= 0; i--) { const b = document.createElement('button'), t = document.createElement('b'); t.textContent = i + 1; b.append(t, FLOORS[i].n); b.dataset.f = i; b.onclick = () => travel(i); $('floors').append(b); }
$('watch').onclick = () => { goFull(true); duel.start(); };
// sideways: ask the phone to turn the page; if it will not, turn the picture itself
let rot = false, W = innerWidth, H = innerHeight, want = false;
const orient = () => { rot = want && innerWidth < innerHeight; document.documentElement.classList.toggle('rot', rot); W = rot ? innerHeight : innerWidth; H = rot ? innerWidth : innerHeight; document.documentElement.classList.toggle('low', H < 520); $('stage').style.width = W + 'px'; $('stage').style.height = H + 'px'; $('side').textContent = want ? 'Upright view' : 'Sideways view'; $('side').hidden = !touch || (!want && innerWidth > innerHeight); };
$('side').onclick = async () => { want = !want; if (want) { try { await document.documentElement.requestFullscreen?.(); await screen.orientation.lock('landscape'); await wait(350); } catch { } } else { try { screen.orientation.unlock(); if (document.fullscreenElement) await document.exitFullscreen(); } catch { } } size(); };
let ht; function hint(t, ms) { if (duel?.on) return; $('hint').textContent = t; $('hint').classList.add('on'); clearTimeout(ht); ht = setTimeout(() => $('hint').classList.remove('on'), ms); }

// ---------- drawing, with automatic quality so phones stay smooth
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); composer.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .16, .45, 1.6); composer.addPass(bloom); composer.addPass(new OutputPass());
const Q = [[.7, 0, false, 2], [1, .3, false, 3], [1.35, .4, true, 5], [2, .65, true, 9]]; let q = touch ? 2 : 3; try { const s = localStorage.getItem('tower-quality'); if (s !== null && !window.__lock) q = Math.min(q, Math.max(0, +s + (Math.random() < .25 ? 1 : 0))); } catch { } // sharpness, mirror, glow, people
function size() { orient(); const w = W, h = H, [pr, mr, bl] = Q[q], p = Math.min(devicePixelRatio || 1, pr); renderer.setPixelRatio(p); renderer.setSize(w, h, false); composer.setPixelRatio(p); composer.setSize(w, h); bloom.enabled = bl; if (people) people.cap = Q[q][3]; mirror.rt.setSize(Math.max(4, Math.round(w * p * mr)), Math.max(4, Math.round(h * p * mr))); cam.aspect = w / h; cam.fov = fov0 = w < h ? 82 : h < 520 ? 60 : 66; cam.updateProjectionMatrix(); }
addEventListener('resize', size); addEventListener('orientationchange', () => setTimeout(size, 200));
let slow = 0, settle = 4000; let fov0 = 66; let ready = false, last = 0, acc = 0, fr = 0;
function frame(now) {
  const raw = (now - last) / 1000, dt = clamp(raw, 0, .05); last = now;
  if (S.dir) { S.t += S.dir * dt; if (S.t >= LEN || S.t <= 0) { S.t = clamp(S.t, 0, LEN); const u = S.dir > 0; S.dir = 0; hint(u ? 'Tap the desk again to send it back down' : 'Tap the desk to raise the tablet', 5000); } }
  S.up += ((S.t > 0 || S.dir ? 1 : 0) - S.up) * Math.min(1, dt * 2.2); // you rise from the chair to watch the floor open
  clock.value = now / 1000 % 628; S.lit += ((S.t > 0 || S.dir ? 1 : 0) - S.lit) * Math.min(1, dt * 3); screenMat.emissiveIntensity = 1.5 + .12 * Math.sin(now / 700) * (1 - S.lit) + 2.2 * S.lit; move(dt); pose(); mirror.y.value = FLOORS[me.fl].z; office.visible = me.fl === TOP && me.y < 24.2 || me.fl === VAULT && S.t > .9; tower.update(me, dt, S.t > .9 && inOffice());
  const sh = S.shake * .006 * (matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 1); cam.position.set(me.x + Math.sin(now * .071) * sh, me.z + me.j + (calm ? 0 : .022 * Math.abs(Math.sin((me.bob ?? 0) * 2.1)) * Math.min(1, Math.hypot(me.vx, me.vy) / 3)) + (me.sit ? 1.32 + .56 * S.up : me.eye) + Math.sin(now * .093) * sh, -(me.y + (me.sit ? .5 * S.up : 0))); cam.rotation.set(me.pitch - (me.sit ? .12 * S.up : 0), me.yaw + 0, 0);
  { const fv = fov0 + (me.fast && !calm ? 6 : 0); if (Math.abs(cam.fov - fv) > .05) { cam.fov += (fv - cam.fov) * Math.min(1, dt * 6); cam.updateProjectionMatrix(); } }
  // yaw 0 faces the window (+z in three)
  cam.rotation.y += Math.PI; if (third && people.hero && !me.sit) behind(dt); cam.updateMatrixWorld(); duel.frame(raw, cam); const show = !(duel.on && duel.movie) && third && !me.sit && boom > .55 && !(me.dive && (tower.floor[me.fl].portals.find(p => p.diving)?.diving ?? 0) > .45); people.heroFrame(me, dt, show); if (ready) people.frame(me.fl, me, dt);
  for (const s of ships) { const u = s.userData, a = ((u.o + now / 1000 * u.v) % 2.4 + 2.4) % 2.4 - 1.2; s.position.set(20 + u.R * Math.sin(a), u.h + Math.sin(now / 1900 + u.o * 9) * .5, -(8 - u.R * Math.cos(a))); s.rotation.y = -Math.atan2(u.R * Math.sin(a), u.R * Math.cos(a)) * -1 + (u.v < 0 ? Math.PI : 0); }
  if (dust.visible) { const p = dust.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, (p.getY(i) + dt * (.12 + (i % 7) * .03)) % 4.2); p.needsUpdate = true; }
  if (Q[q][1]) renderMirror(); else mirror.on.value = 0; composer.render();
  if (ready && raw < 2 && !document.hidden && !busy && now > settle) { acc += raw; fr++; if (acc > 1.6 && fr > 2) { const f = fr / acc; acc = fr = 0; slow = f < 26 ? slow + 1 : 0; if (q > 0 && !window.__lock && (slow > 1 || f < 14)) { q = Math.max(0, q - (f < 9 ? 2 : 1)); slow = 0; settle = now + 1500; try { localStorage.setItem('tower-quality', q); } catch { } size(); } } } else if (raw >= 2) acc = fr = 0; // phones that struggle get a lighter picture within seconds
}
build().then(async () => { const id = new URLSearchParams(location.search).get('from'), g = GAMES[id]; tower.onDoor = t => SND.play('door', t === 'lift' ? .5 : .75, t === 'main' ? .85 : 1); total += 1; await Promise.all([0, ...(g ? [FLOORS.findIndex(f => f.g === g.f)] : [])].map(i => tower.need(i).then(step))); await people.setHero(heroPick).catch(e => console.error(e)); size(); if (!emerge(id)) { place(0, 20, 5.4, Math.PI); } pose(); ready = true; last = performance.now(); renderer.setAnimationLoop(frame); $('load').classList.add('off'); setTimeout(() => $('load').remove(), 900); let seenCast = true; try { seenCast = !!localStorage.getItem('tower-hero'); } catch { } if (!seenCast && !id) choose(true); hint(touch ? 'Left thumb walks, push further to run. Right thumb looks around. The lifts are straight ahead.' : 'W A S D walks, Shift runs, Space jumps, F is full screen. Drag to look around.', 9000); if (!touch) $('joy').hidden = $('jump').hidden = $('run').hidden = true; fsUi(); tower.rest(); })
  .catch(e => { console.error(e); $('msg').textContent = 'The tower could not load. Close this page and open it again.'; });
window.office = { get duel() { return duel; }, get camera() { return cam; }, get people() { return people; }, pick, choose, get third() { return third; }, set third(v) { third = v; viewUi(); }, jump, joy, dive, emerge, SND, TOP, VAULT, get busy() { return busy; }, step(dt) { key.KeyW = 1; move(dt); key.KeyW = 0; }, get tower() { return tower; }, ground, travel, place, FLOORS, me, S, go, tapDesk, tapAt, free, floorAt, cam, scene, renderer, G, get q() { return q; } };
