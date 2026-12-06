// Draw the Cutest Puppy — a make.fun image entry.
// A tiny program that draws one cute puppy face with code and writes it
// to $MAKEFUN_OUTPUT_DIR/entry.png (1024x1024, under 1 MiB) for the
// sealed scorer. No photos, no copied art, no network — just circles,
// ellipses and triangles painted onto a pixel buffer by hand, then
// encoded as a real PNG with node:zlib and a hand-rolled CRC32.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { deflateSync } from "node:zlib";

const W = 1024;
const H = 1024;
const px = new Uint8Array(W * H * 3);
type RGB = [number, number, number];

function fill(c: RGB): void {
  for (let i = 0; i < W * H; i++) {
    px[i * 3] = c[0];
    px[i * 3 + 1] = c[1];
    px[i * 3 + 2] = c[2];
  }
}
function set(x: number, y: number, c: RGB): void {
  if (x < 0 || y < 0 || x >= W || y >= H) return;
  const i = (y * W + x) * 3;
  px[i] = c[0];
  px[i + 1] = c[1];
  px[i + 2] = c[2];
}
function ellipse(cx: number, cy: number, rx: number, ry: number, c: RGB): void {
  for (let y = Math.floor(cy - ry); y <= cy + ry; y++) {
    for (let x = Math.floor(cx - rx); x <= cx + rx; x++) {
      const dx = (x + 0.5 - cx) / rx;
      const dy = (y + 0.5 - cy) / ry;
      if (dx * dx + dy * dy <= 1) set(x, y, c);
    }
  }
}
function circle(cx: number, cy: number, r: number, c: RGB): void {
  ellipse(cx, cy, r, r, c);
}
function rect(x0: number, y0: number, x1: number, y1: number, c: RGB): void {
  for (let y = Math.max(0, y0); y < Math.min(H, y1); y++)
    for (let x = Math.max(0, x0); x < Math.min(W, x1); x++) set(x, y, c);
}
function line(x0: number, y0: number, x1: number, y1: number, w: number, c: RGB): void {
  const d = Math.hypot(x1 - x0, y1 - y0);
  const n = Math.ceil(d * 2);
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    circle(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, w / 2, c);
  }
}
function tri(ax: number, ay: number, bx: number, by: number, cx: number, cy: number, c: RGB): void {
  const minX = Math.floor(Math.min(ax, bx, cx));
  const maxX = Math.ceil(Math.max(ax, bx, cx));
  const minY = Math.floor(Math.min(ay, by, cy));
  const maxY = Math.ceil(Math.max(ay, by, cy));
  const d = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const a = ((by - cy) * (x - cx) + (cx - bx) * (y - cy)) / d;
      const b = ((cy - ay) * (x - cx) + (ax - cx) * (y - cy)) / d;
      const g = 1 - a - b;
      if (a >= 0 && b >= 0 && g >= 0) set(x, y, c);
    }
  }
}
function heart(cx: number, cy: number, s: number, c: RGB): void {
  circle(cx - s * 0.45, cy - s * 0.2, s * 0.5, c);
  circle(cx + s * 0.45, cy - s * 0.2, s * 0.5, c);
  tri(cx - s * 0.9, cy - s * 0.1, cx + s * 0.9, cy - s * 0.1, cx, cy + s, c);
}

// ---- paint the scene ----
const CREAM: RGB = [253, 235, 208];
const SUN: RGB = [255, 214, 140];
const GOLD: RGB = [232, 169, 79];
const GOLD_DARK: RGB = [185, 123, 52];
const EAR: RGB = [122, 74, 33];
const MUZZLE: RGB = [255, 244, 220];
const DARK: RGB = [43, 26, 18];
const PINK: RGB = [242, 139, 168];
const BLUSH: RGB = [245, 168, 184];
const COLLAR: RGB = [217, 79, 79];
const TAG: RGB = [255, 209, 102];

fill(CREAM);
circle(830, 170, 90, SUN); // warm sun
circle(830, 170, 62, [255, 226, 170]);
heart(120, 130, 34, PINK); // little hearts
heart(900, 330, 26, PINK);
heart(140, 330, 22, BLUSH);

// floppy ears (behind the head)
ellipse(252, 470, 92, 185, EAR);
ellipse(772, 470, 92, 185, EAR);
ellipse(252, 470, 62, 140, [101, 58, 24]);
ellipse(772, 470, 62, 140, [101, 58, 24]);

// head
ellipse(512, 520, 305, 285, GOLD);
// darker patch over one eye
ellipse(648, 420, 105, 78, GOLD_DARK);

// red collar under the chin
ellipse(512, 800, 250, 62, COLLAR);
circle(512, 862, 34, TAG);
circle(512, 862, 20, [255, 230, 150]);

// muzzle
ellipse(512, 655, 175, 125, MUZZLE);
// tongue lolling out
ellipse(512, 770, 72, 92, PINK);
line(512, 720, 512, 830, 6, [214, 96, 130]);

// eyes: huge, glossy, begging
circle(398, 468, 56, DARK);
circle(626, 468, 56, DARK);
circle(382, 448, 19, [255, 255, 255]);
circle(610, 448, 19, [255, 255, 255]);
circle(414, 484, 8, [255, 255, 255]);
circle(642, 484, 8, [255, 255, 255]);
// blush cheeks
circle(322, 600, 34, BLUSH);
circle(702, 600, 34, BLUSH);

// nose + mouth
ellipse(512, 600, 56, 40, DARK);
ellipse(500, 590, 16, 10, [120, 90, 80]);
line(512, 640, 512, 678, 7, DARK);
line(512, 678, 468, 706, 7, DARK);
line(512, 678, 556, 706, 7, DARK);

// a little bone waiting at the bottom-left
circle(150, 880, 22, MUZZLE);
circle(150, 920, 22, MUZZLE);
circle(250, 880, 22, MUZZLE);
circle(250, 920, 22, MUZZLE);
rect(150, 878, 250, 922, MUZZLE);

// front paws at the bottom
ellipse(370, 985, 115, 62, MUZZLE);
ellipse(654, 985, 115, 62, MUZZLE);
line(340, 950, 340, 1000, 5, GOLD_DARK);
line(400, 950, 400, 1000, 5, GOLD_DARK);
line(624, 950, 624, 1000, 5, GOLD_DARK);
line(684, 950, 684, 1000, 5, GOLD_DARK);

// ---- encode a real PNG (filter 0, zlib, CRC32) ----
const crcTable = new Int32Array(256);
for (let n = 0; n < 256; n++) {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  crcTable[n] = c;
}
function crc32(buf: Buffer): number {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type: string, data: Buffer): Buffer {
  const out = Buffer.alloc(12 + data.length);
  out.writeUInt32BE(data.length, 0);
  out.write(type, 4, "ascii");
  data.copy(out, 8);
  out.writeUInt32BE(crc32(Buffer.concat([Buffer.from(type, "ascii"), data])), 8 + data.length);
  return out;
}
function encodePNG(): Buffer {
  const raw = Buffer.alloc(H * (1 + W * 3));
  for (let y = 0; y < H; y++) {
    raw[y * (1 + W * 3)] = 0;
    Buffer.from(px.buffer, y * W * 3, W * 3).copy(raw, y * (1 + W * 3) + 1);
  }
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(W, 0);
  ihdr.writeUInt32BE(H, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 2; // truecolour
  const idat = deflateSync(raw, { level: 9 });
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("IDAT", idat),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

const png = encodePNG();
const outDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.png"), png);
console.log(`wrote entry.png (${png.length} bytes, ${W}x${H})`);
if (png.length > 1048576) throw new Error("entry.png exceeds 1 MiB");
