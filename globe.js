// A small globe you can spin. Used by the surf view and the normal page. Spots live in spots.js.
import { SPOTS } from './spots.js';
export const LAND = new URL('land.webp', import.meta.url).href;

// Colour of the toy planet at unit direction n (y is north). uLand stores distance to the coast.
export const PLANET = `
 float ph(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float pn(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
  return mix(mix(mix(ph(i),ph(i+vec3(1,0,0)),f.x),mix(ph(i+vec3(0,1,0)),ph(i+vec3(1,1,0)),f.x),f.y),mix(mix(ph(i+vec3(0,0,1)),ph(i+vec3(1,0,1)),f.x),mix(ph(i+vec3(0,1,1)),ph(i+vec3(1,1,1)),f.x),f.y),f.z);}
 vec3 planet(sampler2D land,vec3 n,float t,float px){
  vec2 uv=vec2(atan(n.x,n.z)/6.2831853+.5,.5-asin(clamp(n.y,-1.,1.))/3.1415927);
  float d=(texture2D(land,uv).r*255.-128.)/127.*24.,m=pn(n*9.),k=pn(n*26.);
  vec3 c=mix(vec3(.16,.87,.69),vec3(.02,.48,.72),smoothstep(0.,7.,-d+m*2.));c=mix(c,vec3(.023,.21,.74),smoothstep(5.,19.,-d+m*4.));
  float rip=abs(fract(-d*.17-t*.10+m*.5)-.5);c=mix(c,vec3(1.),(1.-smoothstep(.05,.05+px*.12,rip))*step(d,-2.)*smoothstep(8.,2.,-d)*step(.42,k)*.85*smoothstep(.88,.78,abs(n.y)));
  float e=px*.7;c=mix(c,vec3(1.),smoothstep(-1.25-e,-1.25+e,d+(k-.5)*.8));
  vec3 g=mix(vec3(.025,.35,.10),vec3(.15,.60,.07),smoothstep(.3,.7,m));g=mix(g,vec3(1.),smoothstep(.90,.94,abs(n.y)+k*.05));
  vec3 l=mix(vec3(1.,.69,.33),g,smoothstep(1.1-e,1.1+e,d+(k-.5)*1.2));
  return mix(mix(c,l,smoothstep(-e,e,d)),vec3(1.),smoothstep(.945,.955,abs(n.y)+k*.03));}`;

const VERT = 'attribute vec2 p;varying vec2 v;void main(){v=p;gl_Position=vec4(p,0.,1.);}';
const FRAG = `precision highp float;varying vec2 v;uniform sampler2D uLand;uniform vec2 c;uniform float t,R,zoom;${PLANET}
 void main(){vec2 p=v/.94;float r=length(p),w=1.2*zoom/R,a=1.-smoothstep(1.-w,1.+w,r);if(a<=0.){gl_FragColor=vec4(0.);return;}
 p/=zoom;r/=zoom;
 vec3 N=vec3(p,sqrt(max(0.,1.-r*r)));float cs=cos(c.y),sn=sin(c.y);
 vec3 q=vec3(N.x,N.y*cs+N.z*sn,-N.y*sn+N.z*cs);cs=cos(c.x);sn=sin(c.x);
 vec3 n=vec3(q.x*cs+q.z*sn,q.y,-q.x*sn+q.z*cs);
 vec3 b=planet(uLand,n,t,min(3.,326./R/max(.35,N.z)));
 float cl=pn(n*vec3(4.,7.,4.)+vec3(t*.05,0.,0.))*.65+pn(n*13.+t*.04)*.35-.12*(zoom-1.);b=mix(b,vec3(1.),smoothstep(.70,.72,cl)*.92);
 vec3 S=vec3(v/.94,0.);S.z=sqrt(max(0.,1.-dot(S,S)));N=S;
 float L=dot(N,normalize(vec3(-.45,.55,.62)));
 b=mix(b*1.06,b*vec3(.17,.11,.86),smoothstep(.22,-.02,L));
 b+=vec3(.10,.30,.36)*pow(1.-N.z,3.)*smoothstep(-.1,.7,L);
 gl_FragColor=vec4(pow(min(b,1.),vec3(.4545))*a,a);}`;

const CSS = `.globe{position:relative}.globe-ball{position:relative;aspect-ratio:1;margin:0 auto;touch-action:pan-y;cursor:grab;user-select:none;-webkit-user-select:none}.globe-ball:active{cursor:grabbing}
.globe canvas{position:absolute;inset:0;width:100%;height:100%;opacity:1;transition:none}
.globe-pin{position:absolute;left:0;top:0;width:30px;height:30px;margin:-15px;padding:0;border:0;background:none;cursor:pointer;transition:opacity .2s}
.globe-pin::before{content:"";position:absolute;inset:8px;border-radius:50%;background:#ff4d5e;border:2.5px solid #fff;box-shadow:0 2px 5px #1a0f5080;transition:inset .3s cubic-bezier(.2,1.6,.35,1)}
.globe-pin:hover::before,.globe-pin.sel::before{inset:4px}
.globe-pin span{position:absolute;left:50%;bottom:30px;padding:6px 11px;border-radius:9px;background:#fff;color:#2a1a63;font:700 15px/1.1 Figtree,system-ui,sans-serif;white-space:nowrap;box-shadow:0 3px 12px #1a0f5059;transform:translateX(-50%) scale(0);transform-origin:50% 120%;transition:transform .35s cubic-bezier(.2,1.5,.35,1)}
.globe-pin.sel span,.globe-pin:hover span{transform:translateX(-50%)}.globe-pin.sel{z-index:1}.globe-pin:hover{z-index:2}
.globe-list{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0;padding:0;list-style:none}
.globe-list button{font:700 16px/1 Figtree,system-ui,sans-serif;min-height:40px;padding:0 15px;border:2px solid #2a1a63;border-radius:20px;background:none;color:#2a1a63;cursor:pointer}
.globe-list button:hover{background:#2a1a6318}.globe-list button[aria-pressed=true]{background:#2a1a63;color:#fff}
.globe .globe-say{margin:12px 0 0;min-height:1.5em}
@media(prefers-reduced-motion:reduce){.globe *,.globe *::before{transition:none!important}}`;

export function mountGlobe(root) {
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rad = Math.PI / 180, el = (t, c, x) => Object.assign(document.createElement(t), { className: c || '', textContent: x || '' });
  if (!document.getElementById('globe-css')) document.head.append(Object.assign(el('style', '', CSS), { id: 'globe-css' }));
  root.classList.add('globe');
  const ball = el('div', 'globe-ball'), canvas = el('canvas'), list = el('ul', 'globe-list'), say = el('p', 'globe-say'); say.setAttribute('aria-live', 'polite');
  canvas.setAttribute('aria-hidden', 'true'); ball.append(canvas);
  const hello = `${SPOTS.length} spots so far. Spin the globe or pick one.`;
  // spots a short paddle apart share one pin; clicking it steps through them
  const groups = []; for (const s of SPOTS) { const g = groups.find(g => Math.hypot(g[0].lat - s.lat, g[0].lon - s.lon) < .3); g ? g.push(s) : groups.push([s]); }
  const pins = groups.map(all => { const pin = el('button', 'globe-pin'), tag = el('span', '', all.map(s => s.name).join(', ')); pin.type = 'button'; pin.tabIndex = -1; pin.setAttribute('aria-hidden', 'true'); pin.append(tag); ball.append(pin);
    const o = { all, pin, tag, s: all[0] }; pin.onclick = () => { const i = all.indexOf(now); pick(i < 0 ? all[0] : all[i + 1] || null); }; return o; });
  let now = null; const chips = new Map(SPOTS.map(s => { const li = el('li'), b = el('button', '', s.name); b.type = 'button'; b.setAttribute('aria-pressed', 'false'); b.onclick = () => pick(s === now ? null : s); li.append(b); list.append(li); return [s, b]; }));
  say.textContent = hello; root.replaceChildren(ball, say, list);

  const gl = canvas.getContext('webgl', { alpha: true, antialias: false }); let ready = false, U = {};
  if (!gl) { ball.remove(); say.textContent = ''; for (const [s, b] of chips) b.textContent = `${s.name}, ${s.place}`; return { play() {}, pause() {} }; }
  const pr = gl.createProgram(); for (const [k, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(s)); gl.attachShader(pr, s); }
  gl.linkProgram(pr); gl.useProgram(pr); for (const k of ['c', 't', 'R', 'zoom']) U[k] = gl.getUniformLocation(pr, k);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW); const at = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(at); gl.vertexAttribPointer(at, 2, gl.FLOAT, false, 0, 0);
  const img = new Image(); img.onload = () => { gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, img); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT); for (const f of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, f, gl.LINEAR); ready = true; }; img.src = LAND;

  // view centre in radians, its speed, and where it is flying to
  let x = -62 * rad, y = 24 * rad, vx = 0, vy = 0, to = null, drag = null, idle = true, on = true, seen = true, last = 0, raf = 0, t = 0, z = 1, zv = 0;
  const ZOOM = 2.3, near = a => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI;
  function pick(s) { now = s; idle = false; for (const [q, b] of chips) b.setAttribute('aria-pressed', q === s);
    for (const o of pins) { const has = o.all.includes(s); o.pin.classList.toggle('sel', has); o.tag.textContent = has ? s.name : o.all.map(q => q.name).join(', '); }
    if (!s) { to = null; say.textContent = hello; if (calm) z = 1; return; }
    to = { x: x + near(s.lon * rad - x), y: s.lat * rad }; if (calm) { x = to.x; y = to.y; z = ZOOM; } say.textContent = `${s.name}, ${s.place}. ${s.note || ''}`; }
  ball.addEventListener('pointerdown', e => { if (e.target.closest('.globe-pin')) return; if (now) pick(null); ball.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY }; idle = false; to = null; vx = vy = 0; });
  ball.addEventListener('pointermove', e => { if (!drag) return; const k = 2 / canvas.clientWidth / z, dx = -(e.clientX - drag.x) * k, dy = (e.clientY - drag.y) * k; x += dx; y += dy; vx = vx * .6 + dx * 60 * .4; vy = vy * .6 + dy * 60 * .4; drag = { x: e.clientX, y: e.clientY }; });
  for (const n of ['pointerup', 'pointercancel']) ball.addEventListener(n, () => { drag = null; if (calm) vx = vy = 0; });
  function frame(ms) {
    raf = 0; if (!on || !seen) return; raf = requestAnimationFrame(frame); const dt = Math.min(.05, (ms - last) / 1000 || .016); last = ms; if (!calm) t += dt;
    if (to) { const f = 22, c = 8.8; for (let i = 0; i < 4; i++) { vx += ((to.x - x) * f - vx * c) * dt / 4; vy += ((to.y - y) * f - vy * c) * dt / 4; x += vx * dt / 4; y += vy * dt / 4; } }
    else if (!drag) { if (idle && !calm) vx += (.10 - vx) * dt; else vx *= Math.exp(-2.2 * dt); vy *= Math.exp(-2.6 * dt); x += vx * dt; y += vy * dt; }
    if (!calm) { const q = to ? ZOOM : 1; zv += ((q - z) * 24 - zv * 9) * dt; z += zv * dt; }
    y = Math.max(-1.2, Math.min(1.2, y));
    const w = canvas.clientWidth, s = Math.round(w * Math.min(2, devicePixelRatio)); if (!w) return; if (canvas.width !== s) { canvas.width = canvas.height = s; gl.viewport(0, 0, s, s); }
    if (ready) { gl.uniform2f(U.c, near(x), y); gl.uniform1f(U.t, t); gl.uniform1f(U.R, s * .47 * z); gl.uniform1f(U.zoom, z); gl.drawArrays(gl.TRIANGLES, 0, 3); }
    for (const o of pins) { const a = o.s.lon * rad - x, b = o.s.lat * rad, X = Math.cos(b) * Math.sin(a), Y0 = Math.sin(b), Z0 = Math.cos(b) * Math.cos(a), Y = Y0 * Math.cos(y) - Z0 * Math.sin(y), Z = Y0 * Math.sin(y) + Z0 * Math.cos(y), k = w * .47 * z;
      o.pin.style.transform = `translate(${w / 2 + X * k}px,${w / 2 - Y * k}px)`; const v = ready && Z > .12 && Math.hypot(X, Y) * z < .97; o.pin.style.opacity = v ? 1 : 0; o.pin.style.pointerEvents = v ? '' : 'none'; }
  }
  const kick = () => { if (!raf && on && seen) { last = 0; raf = requestAnimationFrame(frame); } };
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; kick(); }).observe(ball); kick();
  return { play() { on = true; kick(); }, pause() { on = false; } };
}
