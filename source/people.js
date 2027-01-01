// The owner's characters: the one you play, and the people who live in the tower.
import * as THREE from 'three';
import { clipsFor } from './people-core.js';
export const CAST = [
  ['A0', 'Vance', 'Security'], ['A1', 'Violet Crane', 'Director'], ['A2', 'Ryker Vale', 'Duelist'], ['A3', 'Blaze Corso', 'Duelist'], ['A4', 'Atlas', 'Security'], ['A5', 'Noa Reyes', 'Agent'], ['A6', 'Aiden Frost', 'Duelist'], ['A7', 'Morwen', 'Mystic'], ['A8', 'Don Castellan', 'Club owner'], ['A9', 'Pixie Rush', 'Streamer'],
  ['B0', 'Jae', 'Game maker'], ['B1', 'Mika', 'Artist'], ['B2', 'Khepri', 'Keeper'], ['B3', 'Esmera', 'Fortune teller'], ['B4', 'Dorian Ash', 'Writer'], ['B5', 'Soren Kade', 'Rival'], ['B6', 'Cole Mercer', 'Security chief'], ['B7', 'Hana', 'Front desk'], ['B8', 'Lord Valentin', 'Collector'], ['B9', 'Sable', 'Agent']];
// who is on which floor: [who, x, y, stays put and faces (radians) or nothing = walks around]
const CREW = {
  lobby: [['A0', 17.3, 1.9, 3.14], ['A4', 22.7, 1.9, 3.14], ['B7', 29.4, 15.0, 0], ['B0', 13, 9], ['A1', 26.5, 10], ['B6', 20, 14.5], ['A9', 7, 15]],
  club: [['A8', 12.5, 14.6], ['B1', 2, 3], ['B3', 24, 14], ['A3', 36, 30]], museum: [['B2', 20, 13.5], ['B8', 11, 6], ['A7', 29, 10], ['B4', 15, 18]],
  show: [['A9', 11, 8], ['B0', 29, 7], ['A6', 20, 18]], m1: [['B1', 20, 18], ['B0', 14.5, 8], ['A5', 30, 18]], m2: [['A6', 12, 18], ['B4', 26, 18], ['B1', 14.5, 7]], m3: [['A3', 28, 18], ['A2', 18, 18], ['B7', 25.5, 8]],
  ev: [['A1', 18, 18], ['B3', 26, 18]], cc: [['A7', 24, 18], ['B8', 12, 18]], hl: [['B6', 26, 18], ['A5', 14, 18], ['A2', 25.5, 7]], vault: [['A4', 17, 22], ['A7', 12, 16]], boss: [['B9', 17.4, 21, 3.14], ['A0', 22.6, 21, 3.14], ['B5', 24, 30], ['A1', 8, 30]] };
const key = f => f.g ?? f.k, STRIDE = { walk: 1.25, jog: 3.1, run: 5.2 };
export function makePeople({ scene, loader, tower, FLOORS, lightAt, glow }) {
  const models = {}, load = id => models[id] ??= loader.loadAsync(new URL('./assets/people/' + id + '.glb', import.meta.url).href).catch(e => { delete models[id]; throw e; });
  const blobT = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 2, 32, 32, 31); r.addColorStop(0, 'rgba(0,0,0,.62)'); r.addColorStop(.55, 'rgba(0,0,0,.28)'); r.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new THREE.CanvasTexture(c); })(), blobG = new THREE.PlaneGeometry(1.25, 1.25).rotateX(-Math.PI / 2), blobM = new THREE.MeshBasicMaterial({ map: blobT, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 });
  async function body(id) { // one character can only be in one place, so each model is used directly
    const g = await load(id), root = new THREE.Group(), o = g.scene, mat = new THREE.MeshBasicMaterial({ side: THREE.DoubleSide }); mat.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>').replace('#include <project_vertex>', '#include <project_vertex>\n{vec3 nn=normal;\n#ifdef USE_SKINNING\nnn=(skinMatrix*vec4(nn,0.)).xyz;\n#endif\nvUp=normalize(nn).y;}'); s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vUp;').replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb*=.90+.16*vUp;'); };
    o.traverse(m => { if (m.isMesh) { mat.map ??= m.material.map; mat.map.anisotropy = 4; m.material = mat; m.frustumCulled = false; } }); const blob = new THREE.Mesh(blobG, blobM); blob.position.y = .012; blob.renderOrder = 1; o.parent?.remove(o); root.add(o, blob); scene.add(root);
    const mix = new THREE.AnimationMixer(o), clips = clipsFor(o), act = {}; for (const k in clips) { act[k] = mix.clipAction(clips[k]); if (k === 'jump' || k === 'land' || k === 'use') { act[k].setLoop(THREE.LoopOnce); act[k].clampWhenFinished = true; } }
    const b = { id, root, o, mat, blob, mix, act, now: null, lum: 1, play(k, rate = 1, fade = .18, from = 0) { const a = act[k]; if (b.now !== k) { const was = b.now && act[b.now]; a.reset(); a.time = from * clips[k].duration; a.play(); if (was) a.crossFadeFrom(was, fade, false); b.now = k; } a.timeScale = rate; },
      light(dt) { const L = lightAt(root.position.x, -root.position.z, root.position.y), t = Math.min(1.5, .78 + .5 * L[0]); b.lum += (t - b.lum) * Math.min(1, dt * 4); mat.color.setRGB(1.55 * b.lum, 1.5 * b.lum * L[2], 1.47 * b.lum * L[3]); }, gone() { scene.remove(root); mix.stopAllAction(); } };
    b.play('idle', 1, 0, Math.random()); return b; }
  // ---- the one you play
  let hero = null, heroId = null, want = null;
  async function setHero(id) { want = id; for (const k in folk) folk[k].forEach(n => { if (n.id === id && n.b) { n.b.gone(); n.b = null; } }); const b = await body(id); if (want !== id) { b.gone(); return; } hero?.gone(); hero = b; heroId = id; b.rot = null; }
  const turn = (a, b, k) => a + Math.atan2(Math.sin(b - a), Math.cos(b - a)) * k;
  function heroFrame(me, dt, show) { if (!hero) return; const r = hero.root, v = Math.hypot(me.vx, me.vy), step = me.step > 0; r.visible = show; r.position.set(me.x, me.z + me.j, -me.y); hero.blob.position.y = .012 - me.j; hero.rot ??= me.yaw;
    if (step) hero.rot = Math.PI; else if (me.dive) hero.rot = turn(hero.rot, 0, Math.min(1, dt * 8)); else if (v > .25) hero.rot = turn(hero.rot, Math.atan2(me.vx, -me.vy), Math.min(1, dt * 11)); r.rotation.y = hero.rot;
    if (me.j > 0) { if (hero.now !== 'air') hero.play('air', 1, .1); } else if (step || me.dive) hero.play('walk', 1.2); else if (v > 4.6) hero.play('run', v / STRIDE.run, .2); else if (v > 2.1) hero.play('jog', v / STRIDE.jog, .2); else if (v > .2) hero.play('walk', Math.max(.6, v / STRIDE.walk), .2); else hero.play('idle', 1, .25);
    hero.mix.update(dt); hero.light(dt); }
  // ---- everyone else
  const folk = {}; let live = -1, cap = 9;
  const open = (i, x, y) => tower.walk(i, x, y) && !(y > 23.6 && y < 28.2), clear = (i, x0, y0, x1, y1) => { const d = Math.hypot(x1 - x0, y1 - y0), n = Math.ceil(d / .12); for (let k = 1; k <= n; k++) { const x = x0 + (x1 - x0) * k / n, y = y0 + (y1 - y0) * k / n; if (!open(i, x, y) || !open(i, x + .22, y) || !open(i, x - .22, y) || !open(i, x, y + .22) || !open(i, x, y - .22)) return false; } return true; };
  function near(i, x, y) { for (let r = 0; r < 4; r += .25) for (let a = 0; a < 12; a++) { const p = x + r * Math.cos(a * .524), q = y + r * Math.sin(a * .524); if (clear(i, p, q, p + .01, q)) return [p, q]; } return [x, y]; }
  function arrive(i) { const f = FLOORS[i], k = key(f); if (!folk[k]) folk[k] = (CREW[k] ?? []).map(([id, x, y, face]) => { const p = face === undefined ? near(i, x, y) : [x, y]; return { id, x: p[0], y: p[1], face, rot: face ?? Math.random() * 6.28, wait: 1 + Math.random() * 3, v: 0, i, pace: .95 + Math.random() * .35 }; }); return folk[k]; }
  let busy = 0;
  function frame(i, me, dt) { const list = arrive(i); if (live !== i) { if (live >= 0) for (const n of folk[key(FLOORS[live])] ?? []) if (n.b) n.b.root.visible = false; live = i; }
    list.forEach((n, q) => { if (n.id === want || q >= cap) { if (n.b) n.b.root.visible = false; return; } if (!n.b) { if (!n.load && !busy) { n.load = busy = 1; // a person may still be standing on another floor's list
            for (const k in folk) for (const m of folk[k]) if (m !== n && m.id === n.id && m.b) { m.b.gone(); m.b = null; } body(n.id).then(b => { n.b = b; }).catch(e => console.error(e)).finally(() => { n.load = busy = 0; }); } return; }
      const d = Math.hypot(me.x - n.x, me.y - n.y), close = d < 1.9 && !me.sit; let go = 0;
      if (n.face !== undefined || close) { n.to = null; if (close) n.rot = turn(n.rot, Math.atan2(me.x - n.x, -(me.y - n.y)), Math.min(1, dt * 4)); else n.rot = turn(n.rot, n.face, Math.min(1, dt * 3)); if (close && n.wait < .5) n.wait = .5 + Math.random(); }
      else if (n.to) { const dx = n.to[0] - n.x, dy = n.to[1] - n.y, l = Math.hypot(dx, dy); if (l < .15) { n.to = null; n.wait = 1.5 + Math.random() * 6; n.chat = Math.random() < .35; } else { const other = list.some(m => m !== n && m.b && Math.hypot(m.x - n.x - dx / l * .5, m.y - n.y - dy / l * .5) < .55); if (other) { n.to = null; n.wait = .6 + Math.random() * 2; } else { go = n.pace; n.rot = turn(n.rot, Math.atan2(dx, -dy), Math.min(1, dt * 5)); const s = n.v * dt; n.x += dx / l * Math.min(l, s); n.y += dy / l * Math.min(l, s); } } }
      else if ((n.wait -= dt) < 0) { n.wait = .4; for (let t = 0; t < 14; t++) { const a = Math.random() * 6.283, r = 2 + Math.random() * 9, x = n.x + r * Math.cos(a), y = n.y + r * Math.sin(a); if (clear(i, n.x, n.y, x, y)) { n.to = [x, y]; break; } } }
      n.v += (go - n.v) * Math.min(1, dt * 6); const b = n.b; b.root.visible = true; b.root.position.set(n.x, FLOORS[i].z, -n.y); b.root.rotation.y = n.rot; if (n.v > .15) b.play('walk', n.v / STRIDE.walk, .25); else b.play(close || n.chat ? 'talk' : 'idle', 1, .35); b.mix.update(dt); b.light(dt); }); }
  return { setHero, heroFrame, frame, get hero() { return hero; }, get id() { return heroId; }, set cap(v) { cap = v; }, folk,
    hit: (i, x, y, x0, y0) => (folk[key(FLOORS[i])] ?? []).some(n => n.b && n.b.root.visible && Math.hypot(x - n.x, y - n.y) < .55 && Math.hypot(x - n.x, y - n.y) < Math.hypot(x0 - n.x, y0 - n.y)),
    hide() { for (const k in folk) for (const n of folk[k]) if (n.b) n.b.root.visible = false; live = -1; } }; }
