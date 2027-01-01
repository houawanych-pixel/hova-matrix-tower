// Recorded sounds and the lobby music. Nothing plays until the first tap, and one switch turns it all off.
const base = f => new URL('./assets/snd/' + f + '.mp3', import.meta.url).href, buf = {}; let ac, out, music, on = true; try { on = localStorage.getItem('tower-sound') !== 'off'; } catch { }
const NAMES = ['door', 'chime', 'ride', 'vault', 'portal', 'step', 'click', 'duel_card_draw', 'duel_summon', 'duel_dragon_roar', 'duel_trap', 'duel_shatter', 'duel_spirit', 'duel_disk_on'];
const V = {}, want = []; let cueing = false, tune = null; async function pump() { if (cueing || !ac) return; cueing = true; while (want.length) { const id = want.shift(); if (V[id]) continue; try { V[id] = await ac.decodeAudioData(await (await fetch(new URL('./assets/duel/v/' + id + '.mp3', import.meta.url).href)).arrayBuffer()); } catch (e) { V[id] = 'none'; } } cueing = false; }
export const SND = { get on() { return on; },
  start() { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = on ? 1 : 0; out.connect(ac.destination);
    for (const n of NAMES) fetch(base(n)).then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => buf[n] = b).catch(() => { });
    pump(); music = new Audio(base('lobby')); music.loop = true; music.volume = .2; if (on) music.play().catch(() => { }); } catch { } },
  play(n, v = 1, rate = 1, at = 0) { if (!ac || !on || !buf[n]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; s.playbackRate.value = rate; g.gain.value = v; s.connect(g).connect(out); s.start(ac.currentTime + at); },
  toggle() { on = !on; try { localStorage.setItem('tower-sound', on ? 'on' : 'off'); } catch { } if (out) out.gain.value = on ? 1 : 0; const m = tune ?? (document.documentElement.classList.contains('indie') ? null : music); if (m) on ? m.play().catch(() => { }) : m.pause(); return on; },
  // the duel: spoken lines are fetched ahead, and the duel song takes over from the lobby song
  get live() { return !!ac && ac.state === 'running'; }, cue(l) { want.push(...l); pump(); }, ready: id => !!V[id], line(id, v = 1) { if (!ac || !on || !V[id] || V[id] === 'none') return null; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = V[id]; g.gain.value = v; s.connect(g).connect(out); s.start(); return s; },
  track(n) { tune?.pause(); tune = null; if (n === null) { if (on) music?.play().catch(() => { }); return; } music?.pause(); if (n !== 'hush') { tune = new Audio(base(n)); tune.loop = true; tune.volume = .16; if (on) tune.play().catch(() => { }); } },
  hush() { music?.pause(); }, back() { if (on) music?.play().catch(() => { }); } };
for (const e of ['pointerup', 'keydown', 'touchend']) addEventListener(e, () => SND.start(), { passive: true });
