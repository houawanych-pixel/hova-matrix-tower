// Recorded sounds and the lobby music. Nothing plays until the first tap, and one switch turns it all off.
const base = f => new URL('./assets/snd/' + f + '.mp3', import.meta.url).href, buf = {}; let ac, out, music, on = true; try { on = localStorage.getItem('tower-sound') !== 'off'; } catch { }
const NAMES = ['door', 'chime', 'ride', 'vault', 'portal', 'step', 'click'];
export const SND = { get on() { return on; },
  start() { if (ac) { if (ac.state === 'suspended') ac.resume(); return; } try { ac = new (window.AudioContext || window.webkitAudioContext)(); out = ac.createGain(); out.gain.value = on ? 1 : 0; out.connect(ac.destination);
    for (const n of NAMES) fetch(base(n)).then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b)).then(b => buf[n] = b).catch(() => { });
    music = new Audio(base('lobby')); music.loop = true; music.volume = .2; if (on) music.play().catch(() => { }); } catch { } },
  play(n, v = 1, rate = 1, at = 0) { if (!ac || !on || !buf[n]) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf[n]; s.playbackRate.value = rate; g.gain.value = v; s.connect(g).connect(out); s.start(ac.currentTime + at); },
  toggle() { on = !on; try { localStorage.setItem('tower-sound', on ? 'on' : 'off'); } catch { } if (out) out.gain.value = on ? 1 : 0; if (music) on ? music.play().catch(() => { }) : music.pause(); return on; },
  hush() { music?.pause(); }, back() { if (on) music?.play().catch(() => { }); } };
for (const e of ['pointerup', 'keydown', 'touchend']) addEventListener(e, () => SND.start(), { passive: true });
