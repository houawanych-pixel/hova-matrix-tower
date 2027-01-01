// Plays one game inside the tower's frame, with a way back to the screen you walked in through.
import { GAMES } from './games.js';
const $ = i => document.getElementById(i), id = new URLSearchParams(location.search).get('g'), g = GAMES[id], home = './?from=' + (g ? id : '');
if (!g) location.replace('./'); else {
  document.title = g.n + ' \u00b7 Hova Matrix Tower'; $('name').textContent = 'Entering ' + g.n;
  const f = document.createElement('iframe'); f.title = g.n; f.allow = 'autoplay; fullscreen; gamepad; microphone; camera; accelerometer; gyroscope; magnetometer; xr-spatial-tracking; clipboard-write; screen-wake-lock; cross-origin-isolated'; 
  const t0 = performance.now(), calm = matchMedia('(prefers-reduced-motion:reduce)').matches; let out = false; const leave = () => { if (out) return; out = true; setTimeout(() => { $('wave').classList.add('off'); $('name').classList.add('off'); f.focus(); setTimeout(() => { stop = true; $('wave').remove(); }, 1000); }, Math.max(300, 1700 - (performance.now() - t0))); };
  f.onload = leave; setTimeout(leave, 9000); f.src = g.u; document.body.prepend(f);
  // the picture keeps rippling while the game loads
  let stop = false; const c = $('wave'), gl = c.getContext('webgl', { antialias: false }), im = new Image(); im.src = './assets/games/' + id + '.webp';
  if (!gl) c.style.cssText = `background:url(${im.src}) center/cover`; else im.onload = () => {
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, p = gl.createProgram(); gl.attachShader(p, sh(gl.VERTEX_SHADER, 'attribute vec2 a;varying vec2 u;void main(){u=a*.5+.5;gl_Position=vec4(a,0.,1.);}'));
    gl.attachShader(p, sh(gl.FRAGMENT_SHADER, 'precision highp float;uniform sampler2D m;uniform float t,k,r;varying vec2 u;float w(vec2 p){float d=length(p);return sin(d*26.-t*5.5)*exp(-d*1.6);}void main(){vec2 p=(u-.5)*vec2(r,1.);float e=.006,a=w(p);vec2 g=vec2(w(p+vec2(e,0.))-a,w(p+vec2(0.,e))-a)/e;vec2 s=r>1.7778?vec2(1.,1.7778/r):vec2(r/1.7778,1.);vec2 q=(u-.5)*s*(.78+.12*exp(-t))+.5-g*k*.0016;vec3 c=texture2D(m,vec2(q.x,1.-q.y)).rgb;float h=pow(max(0.,dot(normalize(vec3(-g*k*.06,1.)),normalize(vec3(.45,.6,.75)))),22.);c=c*(.92+.16*a*k)+vec3(.3,.6,.9)*h*k*.5;c=mix(c,vec3(.6,.85,1.),exp(-t*3.)*.7);gl_FragColor=vec4(c,1.);}')); gl.linkProgram(p); gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.bindAttribLocation(p, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(p, 'a'), 2, gl.FLOAT, false, 0, 0);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
    const U = n => gl.getUniformLocation(p, n), s0 = performance.now(), draw = () => { if (stop) { gl.getExtension('WEBGL_lose_context')?.loseContext(); return; } const d = Math.min(1.5, devicePixelRatio || 1), W = innerWidth * d | 0, H = innerHeight * d | 0; if (c.width !== W || c.height !== H) { c.width = W; c.height = H; } gl.viewport(0, 0, W, H); gl.uniform1f(U('t'), (performance.now() - s0) / 1000); gl.uniform1f(U('k'), calm ? .2 : 1); gl.uniform1f(U('r'), W / H); gl.drawArrays(gl.TRIANGLES, 0, 3); requestAnimationFrame(draw); }; draw(); };
  const open = v => { $('more').hidden = !v; $('tab').setAttribute('aria-expanded', v); if (!v) f.focus(); };
  $('tab').onclick = () => open($('more').hidden); $('stay').onclick = () => open(false); $('back').onclick = () => { f.remove(); location.replace(home); };
}
