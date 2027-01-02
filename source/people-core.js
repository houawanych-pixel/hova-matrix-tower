// Shared by the tower and the test page: the owner's motion clips on the owner's characters.
import * as THREE from 'three';
import A from '../../chars/anims.json';
const i16 = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new Int16Array(a.buffer); };
const RAW = {}; export const addClips = C => { for (const k in C) if (!RAW[k]) RAW[k] = { ...C[k], q: i16(C[k].q), h: i16(C[k].h) }; }; addClips(A.clips);
// hip height worked out from this body's own legs, so a shoe always stands on the floor and never in it
const FLOAT = new Set(['jog', 'trot', 'run', 'jump', 'air', 'land']), SEAT = new Set(['sit', 'drive']), V = THREE.Vector3, Q = THREE.Quaternion;
function ground(root, hip, c, k) { const S = hip.userData.sole; if (!S || SEAT.has(k)) return null; const n = A.bones.length, ix = b => A.bones.indexOf('DEF-' + b), q = (f, b) => new Q(c.q[(f * n + b) * 4], c.q[(f * n + b) * 4 + 1], c.q[(f * n + b) * 4 + 2], c.q[(f * n + b) * 4 + 3]).normalize(), pos = b => { const o = root.getObjectByName('DEF-' + b); return new V().fromArray(o.userData.p0 ??= o.position.toArray()); };
  const legs = ['L', 'R'].map((s, i) => ({ b: ['thigh_', 'shin_', 'foot_', 'toe_'].map(b => ix(b + s)), p: ['thigh_', 'shin_', 'foot_', 'toe_'].map(b => pos(b + s)), s: S[i].map(a => new V().fromArray(a)) })), low = [], h = ix('hips');
  for (let f = 0; f < c.f; f++) { let m = 9; for (const L of legs) { const w = q(f, h), o = new V(), at = []; for (let i = 0; i < 4; i++) { o.add(L.p[i].clone().applyQuaternion(w)); w.multiply(q(f, L.b[i])); at.push([o.clone(), w.clone()]); } for (const [i, v] of [[2, L.s[0]], [2, L.s[1]], [3, L.s[2]]]) m = Math.min(m, v.clone().applyQuaternion(at[i][1]).add(at[i][0]).z); } low.push(-m); }
  if (!FLOAT.has(k)) return low; let d = 9; const hop = k === 'trot' ? .3 : 1, y = f => c.h[f * 3 + 2] / 8000 * hop; for (let f = 0; f < c.f; f++) d = Math.min(d, y(f) - low[f]); return low.map((_, f) => y(f) - d); }
export function clipsFor(root, only) { // clips hold bone turns, so they fit any body; only the hip bob is per character
  const hip = root.getObjectByName('DEF-hips'), h0 = new THREE.Vector3().fromArray(hip.userData.rest ??= hip.position.toArray()).add(new THREE.Vector3(0, 0, hip.userData.lift ?? 0)), out = {}, n = A.bones.length;
  for (const k in RAW) { if (only && !only.includes(k)) continue; const c = RAW[k], t = Float32Array.from({ length: c.f }, (_, i) => c.d * i / (c.f - 1)), tr = [];
    for (let b = 1; b < n; b++) { const v = new Float32Array(c.f * 4); for (let f = 0; f < c.f; f++) for (let q = 0; q < 4; q++) v[f * 4 + q] = c.q[(f * n + b) * 4 + q] / 32767; tr.push(new THREE.QuaternionKeyframeTrack(A.bones[b] + '.quaternion', t, v)); }
    const p = new Float32Array(c.f * 3), g = ground(root, hip, c, k); for (let f = 0; f < c.f; f++) for (let q = 0; q < 3; q++) p[f * 3 + q] = q === 2 && g ? g[f] : h0.getComponent(q) + c.h[f * 3 + q] / 8000; tr.push(new THREE.VectorKeyframeTrack('DEF-hips.position', t, p)); out[k] = new THREE.AnimationClip(k, c.d, tr); }
  return out; }
