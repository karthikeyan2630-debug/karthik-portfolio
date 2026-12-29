import * as THREE from 'three';

export interface PBRSet {
  map: THREE.CanvasTexture;
  bumpMap: THREE.CanvasTexture;
  roughnessMap: THREE.CanvasTexture;
}

function makeCanvas(w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')!];
}

function toTex(canvas: HTMLCanvasElement, srgb: boolean, rx = 1, ry = 1): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  if (srgb) tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(rx, ry);
  return tex;
}

export function createGrassPBR(c1: string, c2: string): PBRSet {
  const [aC, a] = makeCanvas(512, 512);
  const [bC, b] = makeCanvas(512, 512);
  const [rC, r] = makeCanvas(512, 512);

  const tiles = 16;
  const size = 512 / tiles;
  for (let y = 0; y < tiles; y++) {
    for (let x = 0; x < tiles; x++) {
      a.fillStyle = (x + y) % 2 === 0 ? c1 : c2;
      a.fillRect(x * size, y * size, size, size);
    }
  }

  b.fillStyle = '#808080';
  b.fillRect(0, 0, 512, 512);
  r.fillStyle = '#d8d8d8';
  r.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 4500; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 512;
    a.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.08)';
    a.fillRect(x, y, 2, 3);
    const v = 100 + Math.floor(Math.random() * 110);
    b.fillStyle = `rgb(${v},${v},${v})`;
    b.fillRect(x, y, 2, 3);
  }

  return {
    map: toTex(aC, true, 2, 2),
    bumpMap: toTex(bC, false, 2, 2),
    roughnessMap: toTex(rC, false, 2, 2),
  };
}

export function createStoneMasonryPBR(): PBRSet {
  const [aC, a] = makeCanvas(256, 256);
  const [bC, b] = makeCanvas(256, 256);
  const [rC, r] = makeCanvas(256, 256);

  a.fillStyle = '#6f6c66';
  a.fillRect(0, 0, 256, 256);
  b.fillStyle = '#d0d0d0';
  b.fillRect(0, 0, 256, 256);
  r.fillStyle = '#cccccc';
  r.fillRect(0, 0, 256, 256);

  const rows = 8;
  const rowH = 256 / rows;
  for (let row = 0; row < rows; row++) {
    const y = row * rowH;
    const offset = (row % 2) * 32;
    for (let col = -1; col < 5; col++) {
      const x = col * 64 + offset;
      const shade = ((row + col) % 3) * 8 - 8;
      a.fillStyle = `rgb(${115 + shade},${112 + shade},${106 + shade})`;
      a.fillRect(x + 2, y + 2, 60, rowH - 4);
    }
    b.fillStyle = '#242424';
    b.fillRect(0, y, 256, 3);
  }

  return {
    map: toTex(aC, true, 2, 2),
    bumpMap: toTex(bC, false, 2, 2),
    roughnessMap: toTex(rC, false, 2, 2),
  };
}

export function createTimberPBR(): PBRSet {
  const [aC, a] = makeCanvas(256, 256);
  const [bC, b] = makeCanvas(256, 256);
  const [rC, r] = makeCanvas(256, 256);

  a.fillStyle = '#6e4729';
  a.fillRect(0, 0, 256, 256);
  b.fillStyle = '#b8b8b8';
  b.fillRect(0, 0, 256, 256);
  r.fillStyle = '#9a9a9a';
  r.fillRect(0, 0, 256, 256);

  for (let i = 0; i < 8; i++) {
    const y = i * 32;
    const delta = (i % 2) * 8 - 4;
    a.fillStyle = `rgb(${110 + delta},${71 + delta},${41 + delta})`;
    a.fillRect(0, y + 2, 256, 29);
    b.fillStyle = '#2a2a2a';
    b.fillRect(0, y, 256, 2);
  }

  return {
    map: toTex(aC, true, 1, 1),
    bumpMap: toTex(bC, false, 1, 1),
    roughnessMap: toTex(rC, false, 1, 1),
  };
}

export function createRuneEmissiveMap(): THREE.CanvasTexture {
  const [c, ctx] = makeCanvas(256, 256);
  ctx.fillStyle = '#050508';
  ctx.fillRect(0, 0, 256, 256);

  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 4;
  ctx.strokeRect(24, 24, 208, 208);
  ctx.beginPath();
  ctx.arc(128, 128, 64, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(128, 36);
  ctx.lineTo(128, 220);
  ctx.moveTo(36, 128);
  ctx.lineTo(220, 128);
  ctx.stroke();

  return toTex(c, true);
}
