import * as THREE from "three";

// Every surface is a small canvas texture with nearest-neighbour filtering.
// The result is the chunky, low-detail look of a PlayStation 2-era game.

let seed = 917;
function rand(): number {
  seed = (seed * 1664525 + 1013904223) % 4294967296;
  return seed / 4294967296;
}

function canvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const el = document.createElement("canvas");
  el.width = size;
  el.height = size;
  const ctx = el.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  return [el, ctx];
}

function finish(el: HTMLCanvasElement): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(el);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 1;
  return tex;
}

type Painter = (ctx: CanvasRenderingContext2D, s: number) => void;

const painters: Record<string, Painter> = {
  grass: (ctx, s) => {
    ctx.fillStyle = "#5f7147";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 220; i++) {
      ctx.fillStyle = rand() > 0.5 ? "#66794c" : "#556642";
      const x = Math.floor(rand() * s);
      const y = Math.floor(rand() * s);
      ctx.fillRect(x, y, 2, rand() > 0.7 ? 4 : 2);
    }
  },
  asphalt: (ctx, s) => {
    ctx.fillStyle = "#464a4d";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 260; i++) {
      const v = Math.floor(rand() * 22);
      ctx.fillStyle = `rgb(${60 + v},${64 + v},${66 + v})`;
      ctx.fillRect(Math.floor(rand() * s), Math.floor(rand() * s), 2, 2);
    }
  },
  concrete: (ctx, s) => {
    ctx.fillStyle = "#9c9689";
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "#8a8477";
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, s, s);
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = "rgba(70,66,58,0.18)";
      ctx.fillRect(Math.floor(rand() * s), Math.floor(rand() * s), 3, 2);
    }
  },
  brick: (ctx, s) => {
    ctx.fillStyle = "#6d3d33";
    ctx.fillRect(0, 0, s, s);
    const h = s / 8;
    for (let row = 0; row < 8; row++) {
      const offset = row % 2 === 0 ? 0 : s / 8;
      for (let col = 0; col < 4; col++) {
        const x = col * (s / 4) + offset;
        const v = Math.floor(rand() * 18);
        ctx.fillStyle = `rgb(${112 + v},${64 + v},${52 + v})`;
        ctx.fillRect(x + 1, row * h + 1, s / 4 - 2, h - 2);
      }
    }
  },
  stone: (ctx, s) => {
    ctx.fillStyle = "#b3ac9b";
    ctx.fillRect(0, 0, s, s);
    ctx.strokeStyle = "rgba(120,113,99,0.55)";
    ctx.lineWidth = 2;
    for (let row = 0; row < 4; row++) {
      ctx.beginPath();
      ctx.moveTo(0, row * (s / 4));
      ctx.lineTo(s, row * (s / 4));
      ctx.stroke();
      const offset = row % 2 === 0 ? s / 4 : 0;
      for (let col = 0; col < 2; col++) {
        ctx.beginPath();
        const x = col * (s / 2) + offset;
        ctx.moveTo(x, row * (s / 4));
        ctx.lineTo(x, (row + 1) * (s / 4));
        ctx.stroke();
      }
    }
    for (let i = 0; i < 26; i++) {
      ctx.fillStyle = "rgba(90,85,74,0.12)";
      ctx.fillRect(Math.floor(rand() * s), Math.floor(rand() * s), 4, 2);
    }
  },
  siding: (ctx, s) => {
    ctx.fillStyle = "#8d9080";
    ctx.fillRect(0, 0, s, s);
    for (let row = 0; row < 8; row++) {
      ctx.fillStyle = row % 2 === 0 ? "#949786" : "#86897a";
      ctx.fillRect(0, row * (s / 8), s, s / 8 - 2);
    }
  },
  wood: (ctx, s) => {
    ctx.fillStyle = "#6a4a2f";
    ctx.fillRect(0, 0, s, s);
    for (let row = 0; row < 6; row++) {
      ctx.fillStyle = row % 2 === 0 ? "#725033" : "#5f422a";
      ctx.fillRect(0, row * (s / 6), s, s / 6 - 1);
      ctx.fillStyle = "rgba(40,26,14,0.28)";
      ctx.fillRect(Math.floor(rand() * s), row * (s / 6) + 2, 10, 1);
    }
  },
  carpet: (ctx, s) => {
    ctx.fillStyle = "#4b3f4c";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 420; i++) {
      ctx.fillStyle = rand() > 0.5 ? "#544753" : "#433843";
      ctx.fillRect(Math.floor(rand() * s), Math.floor(rand() * s), 1, 2);
    }
  },
  books: (ctx, s) => {
    ctx.fillStyle = "#2a1d14";
    ctx.fillRect(0, 0, s, s);
    const colours = ["#7d2f2a", "#3f5b3a", "#7a5c2a", "#2f4459", "#5a3a55", "#8a7a4a"];
    let x = 2;
    while (x < s - 3) {
      const w = 3 + Math.floor(rand() * 3);
      const h = s * 0.55 + rand() * s * 0.3;
      ctx.fillStyle = colours[Math.floor(rand() * colours.length)];
      ctx.fillRect(x, s - h, w, h);
      ctx.fillStyle = "rgba(240,230,200,0.35)";
      ctx.fillRect(x + 1, s - h + 3, w - 2, 1);
      x += w + 1;
    }
  },
  papers: (ctx, s) => {
    ctx.fillStyle = "#c9bfa6";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = "rgba(60,50,36,0.35)";
      ctx.fillRect(4, 6 + i * 7, s - 8 - rand() * 10, 1);
    }
  },
  lawn: (ctx, s) => {
    ctx.fillStyle = "#55683f";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = rand() > 0.5 ? "#5d7144" : "#4c5e38";
      ctx.fillRect(Math.floor(rand() * s), Math.floor(rand() * s), 2, 2);
    }
  },
  shingle: (ctx, s) => {
    ctx.fillStyle = "#3d3a35";
    ctx.fillRect(0, 0, s, s);
    for (let row = 0; row < 8; row++) {
      const offset = row % 2 ? s / 8 : 0;
      for (let col = 0; col < 5; col++) {
        const v = Math.floor(rand() * 14);
        ctx.fillStyle = `rgb(${64 + v},${60 + v},${54 + v})`;
        ctx.fillRect(col * (s / 4) + offset + 1, row * (s / 8) + 1, s / 4 - 2, s / 8 - 2);
      }
    }
  },
  gravel: (ctx, s) => {
    ctx.fillStyle = "#6a675d";
    ctx.fillRect(0, 0, s, s);
    for (let i = 0; i < 240; i++) {
      const v = Math.floor(rand() * 26);
      ctx.fillStyle = `rgb(${96 + v},${92 + v},${84 + v})`;
      ctx.fillRect(Math.floor(rand() * s), Math.floor(rand() * s), 2, 2);
    }
  },
  tile: (ctx, s) => {
    ctx.fillStyle = "#b9ae95";
    ctx.fillRect(0, 0, s, s);
    const half = s / 2;
    for (let row = 0; row < 2; row++) {
      for (let col = 0; col < 2; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? "#c2b79e" : "#a89d84";
        ctx.fillRect(col * half + 1, row * half + 1, half - 2, half - 2);
      }
    }
  },
};

const cache = new Map<string, THREE.Texture>();

export function baseTexture(name: keyof typeof painters | string): THREE.Texture {
  const key = String(name);
  const hit = cache.get(key);
  if (hit) return hit;
  const painter = painters[key] ?? painters.asphalt;
  const [el, ctx] = canvas(64);
  painter(ctx, 64);
  const tex = finish(el);
  cache.set(key, tex);
  return tex;
}

/** Clone a texture so one surface can repeat differently from another. */
export function surface(
  name: string,
  repeatX = 1,
  repeatY = 1,
): THREE.Texture {
  const tex = baseTexture(name).clone();
  tex.needsUpdate = true;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  return tex;
}

/** County court seal for the wall behind the bench. */
export function sealTexture(): THREE.CanvasTexture {
  const size = 128;
  const el = document.createElement("canvas");
  el.width = size;
  el.height = size;
  const ctx = el.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.fillStyle = "#101a24";
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "#c8a24a";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 52, 0, Math.PI * 2);
  ctx.stroke();
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, 42, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = "#c8a24a";
  ctx.textAlign = "center";
  ctx.font = "bold 11px monospace";
  ctx.fillText("COUNTY COURT", size / 2, 32);
  ctx.fillText("EST. 1891", size / 2, 102);
  // Scales of justice, reduced to a few bright strokes.
  ctx.strokeStyle = "#d8c48a";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(size / 2, 48);
  ctx.lineTo(size / 2, 80);
  ctx.moveTo(size / 2 - 20, 56);
  ctx.lineTo(size / 2 + 20, 56);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(size / 2 - 20, 70, 8, 0, Math.PI);
  ctx.arc(size / 2 + 20, 70, 8, 0, Math.PI);
  ctx.stroke();
  ctx.fillStyle = "#d8c48a";
  ctx.beginPath();
  ctx.arc(size / 2, 44, 3, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(el);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Faded roadside advert, the sort that sits above every small-town lot. */
export function adTexture(): THREE.CanvasTexture {
  const el = document.createElement("canvas");
  el.width = 256;
  el.height = 128;
  const ctx = el.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.fillStyle = "#7a2f28";
  ctx.fillRect(0, 0, 256, 128);
  ctx.fillStyle = "#e8dcc0";
  ctx.fillRect(6, 6, 244, 116);
  ctx.fillStyle = "#7a2f28";
  ctx.fillRect(10, 10, 236, 108);
  ctx.fillStyle = "#f2e6c8";
  ctx.textAlign = "center";
  ctx.font = "bold 40px monospace";
  ctx.fillText("MARS COLA", 128, 58);
  ctx.font = "bold 20px monospace";
  ctx.fillStyle = "#e3c274";
  ctx.fillText("ICE COLD · 25¢", 128, 88);
  ctx.fillStyle = "#d8c48a";
  ctx.font = "12px monospace";
  ctx.fillText("SOLD AT RITE STOP", 128, 108);
  const tex = new THREE.CanvasTexture(el);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** Painted sign board with blocky lettering. */
export function signTexture(
  text: string,
  options: { bg?: string; fg?: string; width?: number; height?: number; sub?: string } = {},
): THREE.CanvasTexture {
  const width = options.width ?? 256;
  const height = options.height ?? 64;
  const el = document.createElement("canvas");
  el.width = width;
  el.height = height;
  const ctx = el.getContext("2d");
  if (!ctx) throw new Error("2D canvas unavailable");
  ctx.fillStyle = options.bg ?? "#17211d";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = options.fg ?? "#d8c48a";
  ctx.lineWidth = 4;
  ctx.strokeRect(3, 3, width - 6, height - 6);
  ctx.fillStyle = options.fg ?? "#d8c48a";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `bold ${options.sub ? Math.floor(height * 0.34) : Math.floor(height * 0.46)}px monospace`;
  ctx.fillText(text.toUpperCase(), width / 2, options.sub ? height * 0.42 : height / 2 + 2);
  if (options.sub) {
    ctx.font = `${Math.floor(height * 0.19)}px monospace`;
    ctx.globalAlpha = 0.8;
    ctx.fillText(options.sub.toUpperCase(), width / 2, height * 0.76);
  }
  const tex = new THREE.CanvasTexture(el);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
