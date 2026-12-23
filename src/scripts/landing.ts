// Escenas de la landing. Todo sale de la posición del scroll: no hay reloj propio, salvo la entrada de la portada.
// Con «reducir movimiento», ahorro de datos o sin JavaScript, <html> no lleva la clase «live» y se ven capturas fijas.
import candles from './candles.json';

type Box = [number, number, number, number];
type Cam = [number, number, number];
type Key = [number, number, number, number];

const root = document.querySelector<HTMLElement>('[data-frames]')!;
const { story, replay, base } = JSON.parse(root.dataset.frames!) as { story: string[]; replay: string[]; base: string };
const $ = <T extends HTMLElement>(s: string) => root.querySelector<T>(s)!;
const pinA = $('[data-pin=a]'), pinB = $('[data-pin=b]'), stageA = $<HTMLCanvasElement>('[data-stage=a]'), stageB = $<HTMLCanvasElement>('[data-stage=b]');
const stageR = $<HTMLCanvasElement>('[data-stage=r]'), hero = $('[data-hero]'), note = $('[data-note]'), clock = $('[data-clock]'), keysBox = $('[data-keys]');
const caps = [...root.querySelectorAll<HTMLElement>('[data-cap]')], keys = [...root.querySelectorAll<HTMLElement>('[data-key]')];

const INK = '#0c0f13', IW = 1920, IH = 1120; // las capturas miden 1920 × 1120
const LEN_A = 6.6; // pantallas de scroll de la primera escena: igual que en landing.css
const ZOOM = 1.25; // pantalla en la que la app ya se ve entera
// Pantalla en la que entra cada cuadro grabado: [momento, cuadro]
const FRAMES = [[0, 0], [1.62, 1], [1.7, 2], [1.78, 3], [1.86, 4], [2.02, 5], [2.36, 6], [2.44, 7], [2.52, 8], [2.66, 9], [3, 10], [3.16, 11], [3.86, 12], [4, 13], [4.12, 14], [4.22, 15], [4.5, 16], [4.62, 17], [5, 18], [5.42, 19], [5.62, 20]];
// Cámara sobre la captura: [momento, centro x, centro y, ancho]
const CAMERA: Record<'wide' | 'tall', Key[]> = {
  wide: [[1.25, 960, 560, 1920], [1.42, 960, 560, 1920], [1.6, 1470, 860, 900], [1.94, 1470, 860, 900], [2.16, 960, 560, 1920], [2.98, 960, 560, 1920], [3.24, 640, 440, 1276], [3.66, 640, 440, 1276], [3.88, 450, 860, 900], [4.18, 450, 860, 900], [4.42, 900, 560, 1800], [5.2, 900, 560, 1800], [5.42, 1500, 860, 840], [5.6, 1500, 860, 840], [5.8, 1500, 740, 840], [6.6, 1500, 740, 840]],
  tall: [[1.25, 640, 500, 1040], [1.42, 640, 500, 1040], [1.6, 1600, 780, 650], [1.94, 1600, 780, 650], [2.16, 760, 350, 640], [2.3, 760, 350, 640], [2.42, 1600, 780, 650], [2.6, 1600, 780, 650], [2.76, 760, 350, 640], [2.98, 760, 350, 640], [3.2, 830, 350, 690], [3.66, 830, 350, 690], [3.88, 415, 680, 840], [5.2, 415, 680, 840], [5.42, 1600, 800, 650], [5.6, 1600, 800, 650], [5.8, 1600, 740, 650], [6.6, 1600, 740, 650]],
};
const CAPTIONS = [[1.3, 2.84], [2.94, 3.72], [3.82, 5.24], [5.34, 9]]; // cuándo se ve cada texto

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
const rgb = (a: number[], b: number[], t: number) => `rgb(${a.map((v, i) => Math.round(mix(v, b[i], t))).join(',')})`;
const GREEN = [46, 204, 113], BLACK = [12, 15, 19], RISE = [52, 196, 114], FALL = [242, 72, 63], BODY = [15, 38, 28];

const calm = matchMedia('(prefers-reduced-motion: reduce)'), narrow = matchMedia('(max-width: 820px)');
let live = false, tall = false, raf = 0, born = 0;
const pos = { a: 0, b: 0, r: 0 };

const images = new Map<string, HTMLImageElement>();
const ready = (i?: HTMLImageElement) => !!i && i.complete && i.naturalWidth > 0;
function load(url: string) {
  if (images.has(url)) return;
  const i = new Image();
  images.set(url, i);
  i.onload = kick;
  i.src = url;
}
/** El cuadro pedido o, mientras carga, el anterior que ya esté. */
function frame(list: string[], n: number) {
  for (let i = n; i >= 0; i--) if (ready(images.get(list[i]))) return images.get(list[i])!;
}

function begin(cv: HTMLCanvasElement): [CanvasRenderingContext2D, number, number] {
  const w = cv.clientWidth, h = cv.clientHeight, d = Math.min(devicePixelRatio || 1, 2), W = Math.round(w * d), H = Math.round(h * d);
  if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
  const g = cv.getContext('2d')!;
  g.setTransform(d, 0, 0, d, 0, 0);
  g.clearRect(0, 0, w, h);
  g.imageSmoothingQuality = 'high';
  return [g, w, h];
}
function clip(g: CanvasRenderingContext2D, [x, y, w, h]: Box, radius: number) {
  g.beginPath();
  g.roundRect(x, y, w, h, radius);
  g.clip();
}

/** Ventana donde vive la app. El hueco del texto lo reserva landing.css (.copy). */
function windowBox(W: number, H: number, side: 'left' | 'right', ratio: number): Box {
  if (tall) return [0, 0, W, H * 0.58];
  const m = Math.max(W * 0.03, 20), w = Math.min(W - 2 * m - W * 0.255, (H - 96) * ratio), h = w / ratio;
  return [side === 'right' ? W - m - w : m, (H - h) / 2, w, h];
}
function camera(q: number): Cam {
  const K = CAMERA[tall ? 'tall' : 'wide'];
  let i = 0;
  while (i < K.length - 2 && q > K[i + 1][0]) i++;
  const a = K[i], b = K[i + 1], t = ease(clamp((q - a[0]) / (b[0] - a[0])));
  return [mix(a[1], b[1], t), mix(a[2], b[2], t), mix(a[3], b[3], t)];
}

/** Velas gigantes que se alejan hasta coincidir con las de la captura, y después la app en marcha. */
function drawStory(grow: number) {
  const q = pos.a, [g, W, H] = begin(stageA), z = ease(clamp((q - 0.06) / (ZOOM - 0.06)));
  const end = windowBox(W, H, 'right', IW / IH), v = [0, 0, W, H].map((n, i) => mix(n, end[i], z)) as Box;
  const w0 = tall ? 150 : 372, h0 = (w0 * H) / W, x0 = tall ? 602 : 388, y0 = tall ? 150 - h0 * 0.6 : 118;
  const from: Cam = [x0 + w0 / 2, y0 + h0 / 2, w0], to = camera(Math.max(q, ZOOM));
  let cam = to;
  if (z < 1) { // el ancho crece de forma exponencial y el centro lo acompaña: se siente como un zoom recto
    const w = w0 * Math.pow(to[2] / w0, z), u = (w - w0) / (to[2] - w0);
    cam = [mix(from[0], to[0], u), mix(from[1], to[1], u), w];
  }
  const s = v[2] / cam[2], ch = v[3] / s;
  let cx = cam[0] - cam[2] / 2, cy = cam[1] - ch / 2;
  if (z === 1) { cx = clamp(cx, 0, Math.max(0, IW - cam[2])); cy = clamp(cy, 0, Math.max(0, IH - ch)); }
  const dark = clamp((z - 0.25) / 0.4), shot = clamp((z - 0.8) / 0.2);

  g.save();
  clip(g, v, tall ? 0 : 8 * z);
  g.fillStyle = rgb(GREEN, BLACK, dark);
  g.fillRect(...v);
  g.translate(v[0] - cx * s, v[1] - cy * s);
  g.scale(s, s);
  if (shot < 1) {
    const up = rgb(BLACK, RISE, dark), down = rgb(BLACK, FALL, dark), hollow = rgb(GREEN, BODY, dark);
    g.lineWidth = 1.6;
    candles.forEach(([o, h, l, c], i) => {
      const x = 25 + i * 20, seen = grow === 1 ? 1 : ease(clamp(grow * 2.6 - ((x - cx) / cam[2]) * 1.6));
      if (!seen || x < cx - 20 || x > cx + cam[2] + 20) return;
      const y = (n: number) => o + (n - o) * seen, top = Math.min(o, y(c)), body = Math.max(Math.abs(y(c) - o), 1);
      g.strokeStyle = c <= o ? up : down;
      g.fillStyle = c <= o ? hollow : down;
      g.beginPath(); g.moveTo(x, y(h)); g.lineTo(x, y(l)); g.stroke();
      g.fillRect(x - 6.2, top, 12.4, body);
      g.strokeRect(x - 6.2, top, 12.4, body);
    });
  }
  if (shot) {
    let n = 0;
    for (const [at, f] of FRAMES) if (q >= at) n = f;
    const im = frame(story, n);
    if (im) { g.globalAlpha = shot; g.drawImage(im, 0, 0, IW, IH); }
  }
  g.restore();

  const o = live ? clamp(1 - q / 0.34) : 1;
  hero.style.opacity = String(o);
  hero.style.transform = live ? `translateY(${-q * 90}px)` : '';
  hero.style.visibility = o ? 'visible' : 'hidden';
  note.style.opacity = String(clamp((q - 1.2) * 6));
  caps.forEach((c, i) => {
    const [a, b] = CAPTIONS[i], k = Math.min(clamp((q - a) / 0.1), clamp((b - q) / 0.1));
    c.style.opacity = String(k);
    c.style.visibility = k ? 'visible' : 'hidden';
    c.style.transform = `translateY(${(q < (a + b) / 2 ? 1 : -1) * (1 - k) * 26}px)`;
  });
}

/** Un cuadro grabado por vela. Los cuadros solo traen el gráfico (1280 × 866); el resto de la app es fijo. */
function drawReplay() {
  const n = Math.round(clamp(pos.b * 1.08 - 0.03) * (replay.length - 1));
  const [g, W, H] = begin(stageB), v = windowBox(W, H, 'left', 1280 / 866), im = frame(replay, n), back = images.get(base);
  const w = tall ? Math.min((866 * v[2]) / v[3], 860) : 1280, s = v[2] / w;
  g.save();
  clip(g, v, tall ? 0 : 8);
  g.fillStyle = INK;
  g.fillRect(...v);
  g.translate(v[0] - (tall ? 1275 - w : 0) * s, v[1]);
  g.scale(s, s);
  if (ready(back)) g.drawImage(back!, 0, 0, IW, IH);
  if (im) g.drawImage(im, 0, 0, 1280, 866);
  g.restore();
  const hour = 12 + n, text = clock.dataset.day!.replace('#', String(21 + Math.floor(hour / 24))) + `\n${String(hour % 24).padStart(2, '0')}:00`;
  if (clock.textContent !== text) clock.textContent = text;
}

/** Ilustración: el saldo cae hacia el límite y las órdenes nuevas se bloquean antes de tocarlo. */
function drawRisk() {
  const [g, W, H] = begin(stageR), step = clamp(W / 26, 24, 54), n = Math.ceil(W / step), body = step * 0.62;
  const big = W > 700, font = big ? 20 : 15, edge = Math.max(W * 0.04, 20), line = H * 0.86, warn = H * 0.66, shown = pos.r * n * 1.05;
  const path = (i: number) => H * ((big ? 0.12 : 0.34) + ((big ? 0.6 : 0.4) * i) / n) + Math.sin(i * 1.7) * H * 0.07 + Math.sin(i * 0.63) * H * 0.05;
  g.strokeStyle = g.fillStyle = INK;
  g.lineWidth = big ? 4 : 2.5;
  g.font = `700 ${font}px "JetBrains Mono Variable", monospace`;
  g.setLineDash([12, 9]);
  g.beginPath(); g.moveTo(0, line); g.lineTo(W, line); g.stroke();
  g.setLineDash([]);
  g.fillText(stageR.dataset.limit!, edge, line + font + 9);
  let near = false;
  for (let i = 0; i < Math.min(n, shown); i++) {
    const o = path(i), c = path(i + 1), k = ease(clamp(shown - i)), x = i * step + step / 2, y = Math.min(mix(o, c, k), line - 12);
    const top = Math.min(o, y), h = Math.max(Math.abs(y - o), 3), wick = step * 0.28 * k;
    if (y > warn) near = true;
    g.beginPath(); g.moveTo(x, top - wick); g.lineTo(x, top); g.moveTo(x, top + h); g.lineTo(x, Math.min(top + h + wick, line - 5)); g.stroke();
    if (c > o) g.fillRect(x - body / 2, top, body, h);
    g.strokeRect(x - body / 2, top, body, h);
  }
  if (!near) return;
  const text = stageR.dataset.blocked!, w = g.measureText(text).width + 32, x = W - edge - w, y = big ? H * 0.12 : 0;
  g.fillRect(x, y, w, font + 26);
  g.fillStyle = '#fff';
  g.fillText(text, x + 16, y + font + 10);
}

const visible = (e: HTMLElement) => { const r = e.getBoundingClientRect(); return r.bottom > -200 && r.top < innerHeight + 200; };
const progress = (pin: HTMLElement, stage: HTMLElement) => clamp(-pin.getBoundingClientRect().top / Math.max(1, pin.offsetHeight - stage.clientHeight));

function tick() {
  raf = 0;
  born ||= performance.now();
  const want = live
    ? { a: progress(pinA, stageA) * LEN_A, b: progress(pinB, stageB), r: clamp((innerHeight - stageR.getBoundingClientRect().top) / (innerHeight * 0.65)) }
    : { a: 0, b: 1, r: 1 };
  let moving = false;
  for (const k of ['a', 'b', 'r'] as const) { // un poco de inercia: la rueda del ratón va a saltos
    const d = want[k] - pos[k];
    if (!live || Math.abs(d) < 0.0008 || Math.abs(d) > 2) pos[k] = want[k];
    else { pos[k] += d * 0.2; moving = true; }
  }
  const grow = live ? clamp((performance.now() - born) / 1300) : 1;
  if (grow < 1) moving = true;
  if (visible(pinA)) drawStory(grow);
  if (live && pinB.getBoundingClientRect().top < innerHeight * 3.5) [base, ...replay].forEach(load);
  if (live && visible(pinB)) drawReplay();
  if (visible(stageR)) drawRisk();
  if (visible(keysBox)) {
    const at = live ? clamp((innerHeight * 0.85 - keysBox.getBoundingClientRect().top) / (innerHeight * 0.75)) * 10 - 0.5 : -1;
    keys.forEach((k, i) => { k.style.transform = `translateY(${8 * clamp(1 - Math.abs(at - i) * 1.1)}px)`; });
  }
  if (moving) kick();
}
function kick() { raf ||= requestAnimationFrame(tick); }

function setup() {
  live = document.documentElement.classList.toggle('live', !calm.matches && !(navigator as { connection?: { saveData?: boolean } }).connection?.saveData);
  tall = narrow.matches;
  if (live) story.forEach(load);
  kick();
}
calm.addEventListener('change', setup);
narrow.addEventListener('change', setup);
addEventListener('resize', kick);
addEventListener('scroll', kick, { passive: true });
document.fonts.ready.then(kick);
setup();
