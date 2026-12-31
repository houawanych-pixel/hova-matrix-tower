// HOVA MATRIX TOWER - the whole tower: office (blueprint v5.1) and seven floors (tower blueprints v4).
// Plan metres (x right, y from the window, z up)  ->  three.js (x, z, -y)
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { makeTower, FLOORS } from './tower.js';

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
total += 3; const [modelP, kitP, bossP] = ['model', 'kit', 'boss'].map(f => loadGlb(f).then(g => { step(); return g; }));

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
  renderer.setRenderTarget(mirror.rt); renderer.clear(); renderer.render(scene, m); renderer.setRenderTarget(null);
  renderer.toneMapping = tm; mirror.on.value = 1; mirror.tex.value = mirror.rt.texture;
}
// baked light does all the diffuse work; reflections are shaded by it, and the floor uses the mirror
const maps = THREE.ShaderChunk.lights_fragment_maps;
function patch(mat, { lm = false, mir = false, vl = false } = {}) {
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, { mTex: mirror.tex, mMat: mirror.mat, mOn: mirror.on, mY: mirror.y });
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
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWP;uniform sampler2D mTex;uniform mat4 mMat;uniform float mOn,mY;').replace('#include <lights_fragment_maps>', m);
  };
  mat.customProgramCacheKey = () => 'hm' + lm + mir + vl; return mat;
}
const std = o => new THREE.MeshStandardMaterial(o);

const G = {}, office = new THREE.Group(); let tower, screenMat, stoneMat, stoneSide, ledBlue, beam, seam, dust, ships = [];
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
  tower = makeTower({ scene, T, M, lit, patch, std, led, LM_MAX, kit: await kitP, boss: await bossP, loadGlb, tex, arcTex: [T.sky, T.far, T.mid, T.near] });
  // city outside: three cut-out layers that slide against each other as you walk
  const arc = (t, R, h0, h1, A, k) => { for (const back of [0, 1]) { const s = 48, W = back ? Math.PI - A : A, pos = [], uv = [], ix = []; for (const [z, v] of [[h0, 0], [h1, 1]]) for (let i = 0; i <= s; i++) { const a = (back ? Math.PI : 0) - W + 2 * W * i / s; pos.push(20 + R * Math.sin(a), z, -(8 - R * Math.cos(a))); uv.push(back ? i / s : 1 - i / s, v); }
    for (let i = 0; i < s; i++) ix.push(i, i + 1, i + s + 1, i + 1, i + s + 2, i + s + 1); const b = new THREE.BufferGeometry(); b.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); b.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); b.setIndex(ix);
    const m = new THREE.Mesh(b, new THREE.MeshBasicMaterial({ map: t, color: new THREE.Color(k, k, k), side: THREE.DoubleSide, transparent: h1 < 200, alphaTest: h1 < 200 ? .02 : 0, depthWrite: h1 > 200 })); m.renderOrder = -R; scene.add(m); } };
  arc(T.sky, 420, -160, 330, 1.75, 1.15); arc(T.far, 300, -75, 150, 1.35, 2.3); arc(T.mid, 190, -58, 72, 1.35, 2.2); arc(T.near, 110, -40, 27, 1.35, 1.8);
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
  const y = -3.95 * (1 - rise); G.tablet.position.y = G.lift.position.y = y; G.tablet.visible = G.lift.visible = t > .9 || me.fl === 5;
  const b = ss(-3.4, -.4, y); stoneMat.lightMapIntensity = stoneSide.lightMapIntensity = LT_MAX * Math.PI * (.10 + .90 * b);
  stoneMat.emissiveIntensity = .5 * rise + 2.2 * ss(7.6, 9, t); const f = ss(.9, 2.4, t) * (1 - .72 * ss(7.6, 9, t));
  beam.material.uniforms.a.value = f * .4; beam.visible = f > .01; dust.material.opacity = ss(2, 4, t) * .8; dust.visible = t > 1.5;
  const s = ss(.25, .9, t) * (1 - ss(1.6, 2.2, t)); seam.material.color.setRGB(1.2 * s, 3.2 * s, 7 * s); seam.visible = s > .01;
  S.shake = S.dir ? (ss(1, 1.6, t) * (1 - ss(8, 8.6, t))) : 0;
}
function tapDesk() { if (!ready) return; S.dir = S.dir ? -S.dir : (S.t > LEN / 2 ? -1 : 1); S.lit = 1; sound(S.dir); hint(S.dir > 0 ? 'The floor is opening' : 'The tablet is going back down', 3500); }

let ac; function sound(d, far = 1) { try {
  ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume(); const t = ac.currentTime, o = (f, a, l, type = 'sine', at = 0) => { const s = ac.createOscillator(), g = ac.createGain(); s.type = type; s.frequency.value = f; g.gain.setValueAtTime(0, t + at); g.gain.linearRampToValueAtTime(a, t + at + .02); g.gain.exponentialRampToValueAtTime(.0001, t + at + l); s.connect(g).connect(ac.destination); s.start(t + at); s.stop(t + at + l + .1); };
  if (d === 0) { o(660, .05, .5); o(70, .10, .9 + far * .15, 'triangle', .1); o(988, .05, .8, 'sine', 1.5); return; } o(880, .06, .5); o(1320, .04, .7, 'sine', .08); const n = ac.createBufferSource(), b = ac.createBuffer(1, ac.sampleRate * 8, ac.sampleRate), c = b.getChannelData(0); let v = 0; for (let i = 0; i < c.length; i++) { v = v * .985 + (Math.random() * 2 - 1) * .12; c[i] = v; }
  n.buffer = b; const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 130; const g = ac.createGain(); g.gain.setValueAtTime(0, t + .9); g.gain.linearRampToValueAtTime(.55, t + 1.6); g.gain.linearRampToValueAtTime(.4, t + 7); g.gain.linearRampToValueAtTime(0, t + 8.3); n.connect(lp).connect(g).connect(ac.destination); n.start(t); n.stop(t + 8.5);
  if (d > 0) { o(110, .16, 3, 'triangle', 8); o(220, .09, 3, 'sine', 8); o(330, .05, 3.4, 'sine', 8.05); }
} catch (e) { } }

// ---------- walking
const me = { x: 20, y: 18.4, z: 0, yaw: 0, pitch: .06, sit: false, eye: 1.68, fl: 6 }, key = {}, joy = { x: 0, y: 0 };
const inR = (x, y, a, b, c, d) => x > a && x < c && y > b && y < d;
const inOffice = () => me.fl === 6 && inR(me.x, me.y, 4, -1, 36, 20.02);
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
const inStairs = (x, y) => inR(x, y, 16.15, Math.abs(x - 20) < .3 ? 23.9 : 24.15, 23.85, 27.85), B0 = -28;
function stairZ(x, y, z) {
  if (x < 16.42 || x > 23.6 || y > 27.62) return null; const c = [];
  if (x > 18.32 && Math.abs(y - 25.21) < .2 || inR(x, y, 18.3, 26.35, 21.38, 26.71)) return null;
  if (y < 25.2 || x <= 18.3) for (const f of FLOORS) c.push(f.z);
  if (x <= 18.3 && y >= 25.2) c.push(-24); if (x < 18.32 && Math.abs(y - 25.21) < .2 && Math.abs(z + 24) < .5) return null;
  if (y > 25.2) for (let b = B0; b < 0; b += 4) { if (x > 21.38) c.push(b + 2); else if (x > 18.3) c.push(y < 26.53 ? b + 2 * (x - 18.3) / 3.08 : b + 2 + 2 * (21.38 - x) / 3.08); }
  let r = null; for (const v of c) if (Math.abs(v - z) < .5 && (r === null || Math.abs(v - z) < Math.abs(r - z))) r = v; return r;
}
// height of the ground at a spot, or null when you cannot stand there
function ground(x, y, z) {
  if (inStairs(x, y)) return stairZ(x, y, z);
  const i = tower.at(z), f = FLOORS[i]; if (Math.abs(z - f.z) > 1.3) return null;
  if (i === 6 && free(x, y)) return platform(x, y);
  return tower.walk(i, x, y) ? f.z : null;
}
const floorAt = (x, y) => me.fl === 6 && y < 19.1 ? platform(x, y) : FLOORS[me.fl].z;
function go(where) { if (typeof where === 'number') return place(where, 20, 21.8, 0); me.fl = 6; me.sit = where === 'chair'; if (me.sit) { me.x = 20; me.y = 3.22; me.yaw = Math.PI; me.pitch = W < H ? .02 : -.12; } else { me.x = 20; me.y = 18.4; me.yaw = 0; me.pitch = .06; } me.gz = me.z = floorAt(me.x, me.y); ui(); }
function place(i, x, y, yaw) { me.sit = false; me.fl = i; me.x = x; me.y = y; me.gz = me.z = FLOORS[i].z; me.yaw = yaw; me.pitch = .02; tower.snap(me); ui(); }
let label = '';
function ui() {
  const o = inOffice(); $('chair').hidden = !o || me.sit; $('stand').hidden = !me.sit;
  const n = FLOORS[me.fl].n + ' \u00b7 ' + (o ? 'Hova\u2019s office' : tower.room(me)); if (n !== label) $('where').textContent = label = n;
  const c = tower.cab(me); if (c && !cabIn && !busy) panel(true, true); if (!c && cabIn) panel(false); cabIn = c;
}
let cabIn = false, busy = false;
function panel(on, lift = false) { $('panel').hidden = !on; $('ptitle').textContent = lift ? 'Lift: choose a floor' : 'Go to a floor'; if (on) document.querySelectorAll('#floors button').forEach(b => b.setAttribute('aria-current', +b.dataset.f === me.fl)); }
const wait = ms => new Promise(r => setTimeout(r, ms));
async function travel(i) {
  if (busy) return; panel(false); if (i === me.fl && !me.sit) { if (!cabIn) place(i, 20, 21.8, 0); return; } busy = true;
  const cab = cabIn, x = me.x, y = me.y; if (cab) { tower.shut = true; await wait(700); sound(0, Math.abs(i - me.fl)); }
  $('fade').classList.add('on'); $('fade').firstElementChild.textContent = (i > me.fl ? 'Going up to ' : 'Going down to ') + FLOORS[i].n; await wait(450);
  try { await tower.need(i); } catch (e) { console.error(e); $('fade').classList.remove('on'); tower.shut = busy = false; hint('That floor could not load. Check your connection and try again.', 6000); return; }
  await wait(cab ? 1100 : 250); place(i, cab ? x : 20, cab ? y : 21.8, cab ? me.yaw : 0); await wait(80); $('fade').classList.remove('on'); busy = false; if (cab) { cabIn = true; tower.shut = true; await wait(500); tower.shut = false; me.faceDoor = 1; } hint(FLOORS[i].d, 5000);
}
function move(dt) {
  let f = (key.KeyW || key.ArrowUp ? 1 : 0) - (key.KeyS || key.ArrowDown ? 1 : 0) - joy.y, r = (key.KeyD || key.ArrowRight ? 1 : 0) - (key.KeyA || key.ArrowLeft ? 1 : 0) + joy.x; const l = Math.hypot(f, r);
  if (me.faceDoor) { const d = Math.atan2(Math.sin(-me.yaw), Math.cos(me.yaw)); me.yaw += d * Math.min(1, dt * 4); if (Math.abs(d) < .03 || l > .08) me.faceDoor = 0; }
  if (l > .08 && !busy) { if (me.sit) stand();
    if (l > 1) { f /= l; r /= l; } const v = (key.ShiftLeft ? 6 : 3.4) * dt, s = Math.sin(me.yaw), c = Math.cos(me.yaw), dx = (s * f - c * r) * v, dy = -(c * f + s * r) * v; // yaw 0 looks at the window
    let n = Math.max(1, Math.ceil(v / .12)); while (n--) { const k = Math.max(1, Math.ceil(v / .12)), a = dx / k, b = dy / k; for (const [p, q] of [[a, b], [a, 0], [0, b]]) { if (!p && !q) continue; const g = ground(me.x + p, me.y + q, me.gz ?? me.z); if (g !== null) { me.x += p; me.y += q; me.gz = g; break; } } }
    me.fl = tower.at(me.gz ?? me.z); ui(); }
  if (!me.sit && inOffice() && hatchBusy() && inR(me.x, me.y, 17.1, 9.85, 22.9, 13.15)) me.y += (me.y > 11.5 ? 1 : -1) * dt * 3.5; // step off before it opens
  const g = ground(me.x, me.y, me.z); me.gz = g ?? me.gz ?? me.z; if (me.sit) me.gz = .9; me.z += (me.gz - me.z) * Math.min(1, dt * 11);
}
function stand() { me.sit = false; me.x = 18.6; me.y = 3.1; me.gz = me.z = .9; ui(); }
const ray = new THREE.Raycaster(), desk = new THREE.Box3(new THREE.Vector3(14, .9, -5.4), new THREE.Vector3(26, 1.78, -4.2));
function tapAt(px, py) { if (!inOffice()) return false; ray.setFromCamera(new THREE.Vector2(px / W * 2 - 1, 1 - py / H * 2), cam); if (ray.ray.intersectsBox(desk)) { tapDesk(); return true; } return false; }
// the page can be turned on its side: screen points become picture points
const pt = e => rot ? [e.clientY, innerWidth - e.clientX] : [e.clientX, e.clientY];
const ptr = new Map(); canvas.addEventListener('pointerdown', e => { const [x, y] = pt(e); ptr.set(e.pointerId, { x, y, m: 0, t: e.timeStamp }); try { canvas.setPointerCapture(e.pointerId); } catch { } });
canvas.addEventListener('pointermove', e => { const p = ptr.get(e.pointerId); if (!p) return; const [ex, ey] = pt(e), dx = ex - p.x, dy = ey - p.y; p.m += Math.abs(dx) + Math.abs(dy); p.x = ex; p.y = ey; if (p.m > 6) { const k = touch ? .0052 : .0036; me.yaw += dx * k; me.pitch = clamp(me.pitch + dy * k, -1.2, 1.2); } });
const up = e => { const p = ptr.get(e.pointerId); ptr.delete(e.pointerId); if (p && e.type === 'pointerup' && p.m < 12 && e.timeStamp - p.t < 600) tapAt(...pt(e)); }; canvas.addEventListener('pointerup', up); canvas.addEventListener('pointercancel', up);
const js = $('joy'), nub = $('nub'); let jid = null; const jm = e => { const b = js.getBoundingClientRect(), R = b.width / 2; let x = (e.clientX - b.left - R) / (R * .7), y = (e.clientY - b.top - R) / (R * .7); if (rot) [x, y] = [y, -x]; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } joy.x = x; joy.y = y; nub.style.transform = `translate(${x * R * .55}px,${y * R * .55}px)`; };
js.addEventListener('pointerdown', e => { jid = e.pointerId; try { js.setPointerCapture(jid); } catch { } jm(e); }); js.addEventListener('pointermove', e => { if (e.pointerId === jid) jm(e); }); const je = e => { if (e.pointerId === jid) { jid = null; joy.x = joy.y = 0; nub.style.transform = ''; } }; js.addEventListener('pointerup', je); js.addEventListener('pointercancel', je);
addEventListener('keydown', e => { if (e.target.tagName === 'BUTTON' && (e.code === 'Space' || e.code === 'Enter')) return; key[e.code] = 1; if (e.code === 'Escape') panel(false); if ((e.code === 'KeyE' || e.code === 'Space') && inOffice()) { e.preventDefault(); if (!e.repeat) tapDesk(); } if (e.code.startsWith('Arrow')) e.preventDefault(); }); addEventListener('keyup', e => key[e.code] = 0); addEventListener('blur', () => { for (const k in key) key[k] = 0; });
$('chair').onclick = () => { go('chair'); hint('Tap your desk', 6000); }; $('stand').onclick = stand;
$('lifts').onclick = () => panel($('panel').hidden, cabIn); $('pclose').onclick = () => panel(false);
for (let i = 6; i >= 0; i--) { const b = document.createElement('button'), t = document.createElement('b'); t.textContent = i + 1; b.append(t, FLOORS[i].n); b.dataset.f = i; b.onclick = () => travel(i); $('floors').append(b); }
// sideways: ask the phone to turn the page; if it will not, turn the picture itself
let rot = false, W = innerWidth, H = innerHeight, want = false;
const orient = () => { rot = want && innerWidth < innerHeight; document.documentElement.classList.toggle('rot', rot); W = rot ? innerHeight : innerWidth; H = rot ? innerWidth : innerHeight; document.documentElement.classList.toggle('low', H < 520); $('stage').style.width = W + 'px'; $('stage').style.height = H + 'px'; $('side').textContent = want ? 'Upright view' : 'Sideways view'; $('side').hidden = !touch || (!want && innerWidth > innerHeight); };
$('side').onclick = async () => { want = !want; if (want) { try { await document.documentElement.requestFullscreen?.(); await screen.orientation.lock('landscape'); await wait(350); } catch { } } else { try { screen.orientation.unlock(); if (document.fullscreenElement) await document.exitFullscreen(); } catch { } } size(); };
let ht; function hint(t, ms) { $('hint').textContent = t; $('hint').classList.add('on'); clearTimeout(ht); ht = setTimeout(() => $('hint').classList.remove('on'), ms); }

// ---------- drawing, with automatic quality so phones stay smooth
const composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(4, 4, { type: THREE.HalfFloatType, samples: 4 })); composer.addPass(new RenderPass(scene, cam)); const bloom = new UnrealBloomPass(new THREE.Vector2(4, 4), .16, .45, 1.6); composer.addPass(bloom); composer.addPass(new OutputPass());
let q = touch ? 1 : 2; const Q = [[1, .35, false], [1.5, .5, true], [2, .75, true]];
function size() { orient(); const w = W, h = H, [pr, mr, bl] = Q[q], p = Math.min(devicePixelRatio || 1, pr); renderer.setPixelRatio(p); renderer.setSize(w, h, false); composer.setPixelRatio(p); composer.setSize(w, h); bloom.enabled = bl; mirror.rt.setSize(Math.round(w * p * mr), Math.round(h * p * mr)); cam.aspect = w / h; cam.fov = w < h ? 82 : h < 520 ? 60 : 66; cam.updateProjectionMatrix(); }
addEventListener('resize', size); addEventListener('orientationchange', () => setTimeout(size, 200));
let ready = false, last = 0, acc = 0, fr = 0;
function frame(now) {
  const raw = (now - last) / 1000, dt = Math.min(.05, raw); last = now;
  if (S.dir) { S.t += S.dir * dt; if (S.t >= LEN || S.t <= 0) { S.t = clamp(S.t, 0, LEN); const u = S.dir > 0; S.dir = 0; hint(u ? 'Tap the desk again to send it back down' : 'Tap the desk to raise the tablet', 5000); } }
  S.up += ((S.t > 0 || S.dir ? 1 : 0) - S.up) * Math.min(1, dt * 2.2); // you rise from the chair to watch the floor open
  S.lit += ((S.t > 0 || S.dir ? 1 : 0) - S.lit) * Math.min(1, dt * 3); screenMat.emissiveIntensity = 1.5 + .12 * Math.sin(now / 700) * (1 - S.lit) + 2.2 * S.lit; move(dt); pose(); mirror.y.value = FLOORS[me.fl].z; office.visible = me.fl === 6 && me.y < 24.2 || me.fl === 5 && S.t > .9; tower.update(me, dt, S.t > .9 && inOffice());
  const sh = S.shake * .006 * (matchMedia('(prefers-reduced-motion:reduce)').matches ? 0 : 1); cam.position.set(me.x + Math.sin(now * .071) * sh, me.z + (me.sit ? 1.32 + .56 * S.up : me.eye) + Math.sin(now * .093) * sh, -(me.y + (me.sit ? .5 * S.up : 0))); cam.rotation.set(me.pitch - (me.sit ? .12 * S.up : 0), me.yaw + 0, 0);
  // yaw 0 faces the window (+z in three)
  cam.rotation.y += Math.PI; cam.updateMatrixWorld();
  for (const s of ships) { const u = s.userData, a = ((u.o + now / 1000 * u.v) % 2.4 + 2.4) % 2.4 - 1.2; s.position.set(20 + u.R * Math.sin(a), u.h + Math.sin(now / 1900 + u.o * 9) * .5, -(8 - u.R * Math.cos(a))); s.rotation.y = -Math.atan2(u.R * Math.sin(a), u.R * Math.cos(a)) * -1 + (u.v < 0 ? Math.PI : 0); }
  if (dust.visible) { const p = dust.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, (p.getY(i) + dt * (.12 + (i % 7) * .03)) % 4.2); p.needsUpdate = true; }
  renderMirror(); composer.render();
  if (ready && raw < .5) { acc += raw; fr++; if (fr >= 50) { const f = fr / acc; acc = fr = 0; if (f < 27 && q > 0 && !window.__lock) { q--; size(); } } }
}
build().then(() => { size(); go('door'); pose(); ready = true; last = performance.now(); renderer.setAnimationLoop(frame); $('load').classList.add('off'); setTimeout(() => $('load').remove(), 900); hint(touch ? 'Walk with the left stick. Drag to look around. Doors open when you walk up to them.' : 'Walk with W A S D. Drag to look around. Doors open when you walk up to them.', 9000); if (!touch) $('joy').hidden = true; tower.rest(); })
  .catch(e => { console.error(e); $('msg').textContent = 'The tower could not load. Close this page and open it again.'; });
window.office = { step(dt) { key.KeyW = 1; move(dt); key.KeyW = 0; }, get tower() { return tower; }, ground, travel, place, FLOORS, me, S, go, tapDesk, tapAt, free, floorAt, cam, scene, renderer, G, get q() { return q; } };
