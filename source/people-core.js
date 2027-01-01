// Shared by the tower and the test page: the owner's motion clips on the owner's characters.
import * as THREE from 'three';
import A from '../../chars/anims.json';
const i16 = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return new Int16Array(a.buffer); };
const RAW = {}; export const addClips = C => { for (const k in C) if (!RAW[k]) RAW[k] = { ...C[k], q: i16(C[k].q), h: i16(C[k].h) }; }; addClips(A.clips);
export function clipsFor(root, only) { // clips hold bone turns, so they fit any body; only the hip bob is per character
  const hip = root.getObjectByName('DEF-hips'), h0 = new THREE.Vector3().fromArray(hip.userData.rest ??= hip.position.toArray()).add(new THREE.Vector3(0, 0, hip.userData.lift ?? 0)), out = {}, n = A.bones.length;
  for (const k in RAW) { if (only && !only.includes(k)) continue; const c = RAW[k], t = Float32Array.from({ length: c.f }, (_, i) => c.d * i / (c.f - 1)), tr = [];
    for (let b = 1; b < n; b++) { const v = new Float32Array(c.f * 4); for (let f = 0; f < c.f; f++) for (let q = 0; q < 4; q++) v[f * 4 + q] = c.q[(f * n + b) * 4 + q] / 32767; tr.push(new THREE.QuaternionKeyframeTrack(A.bones[b] + '.quaternion', t, v)); }
    const p = new Float32Array(c.f * 3); for (let f = 0; f < c.f; f++) for (let q = 0; q < 3; q++) p[f * 3 + q] = h0.getComponent(q) + c.h[f * 3 + q] / 8000; tr.push(new THREE.VectorKeyframeTrack('DEF-hips.position', t, p)); out[k] = new THREE.AnimationClip(k, c.d, tr); }
  return out; }
