"use client";

import * as THREE from "three";

/** Deterministic PRNG so textures never use Math.random() inconsistently. */
function mulberry32(seed: number) {
  let a = seed;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

/**
 * Rebuilds the bottle label crisply at 1024x2048 using the supplied logo
 * (/brand/malikki-group-logo.png) and cropped mango artwork
 * (/textures/label-mango-crop.png) for razor-sharp 4K rendering.
 */
export function createBottleLabelTexture(
  onUpdate?: (tex: THREE.CanvasTexture) => void
): THREE.CanvasTexture {
  const width = 1024;
  const height = 1480;
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 16;

  if (!ctx) return texture;

  const paintBase = (
    logoImg: HTMLImageElement | null,
    mangoImg: HTMLImageElement | null
  ) => {
    ctx.clearRect(0, 0, width, height);

    // Outer rounded label silhouette with transparent corners
    ctx.save();
    drawRoundedRect(ctx, 16, 16, width - 32, height - 32, 76);
    ctx.clip();

    // Rich matte black-charcoal gradient base
    const bgGrad = ctx.createLinearGradient(0, 0, width, height);
    bgGrad.addColorStop(0, "#181613");
    bgGrad.addColorStop(0.5, "#0d0d0d");
    bgGrad.addColorStop(1, "#16130e");
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, width, height);

    // Subtle mango golden splash flecks at top-right & bottom-left corners
    const rand = mulberry32(4219);
    for (let i = 0; i < 65; i++) {
      const topRight = i < 32;
      const cx = topRight
        ? width - 50 - rand() * 210
        : 50 + rand() * 220;
      const cy = topRight
        ? 35 + rand() * 190
        : height - 35 - rand() * 190;
      const rad = 5 + rand() * 18;
      const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
      g.addColorStop(0, "rgba(255, 189, 24, 0.52)");
      g.addColorStop(0.7, "rgba(255, 160, 0, 0.22)");
      g.addColorStop(1, "rgba(255, 160, 0, 0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, rad, 0, Math.PI * 2);
      ctx.fill();
    }

    // Subtle fine condensation droplets on the label surface
    for (let i = 0; i < 140; i++) {
      const dx = 36 + rand() * (width - 72);
      const dy = 36 + rand() * (height - 72);
      const dr = 1.4 + rand() * 3.8;
      ctx.fillStyle = `rgba(255, 255, 255, ${0.03 + rand() * 0.08})`;
      ctx.beginPath();
      ctx.arc(dx, dy, dr, 0, Math.PI * 2);
      ctx.fill();
    }

    // White circular MG badge at top
    const badgeX = width / 2;
    const badgeY = 175;
    const badgeR = 96;
    ctx.save();
    ctx.beginPath();
    ctx.arc(badgeX, badgeY, badgeR, 0, Math.PI * 2);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.lineWidth = 4;
    ctx.strokeStyle = "#C59A43";
    ctx.stroke();
    ctx.clip();
    if (logoImg) {
      const size = badgeR * 1.82;
      ctx.drawImage(
        logoImg,
        badgeX - size / 2,
        badgeY - size / 2 + 4,
        size,
        size
      );
    }
    ctx.restore();

    // Gold gradient helper
    const goldGrad = ctx.createLinearGradient(160, 0, width - 160, 0);
    goldGrad.addColorStop(0, "#B8892D");
    goldGrad.addColorStop(0.5, "#FFE082");
    goldGrad.addColorStop(1, "#D6AA42");

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    // "MALIKKI"
    ctx.fillStyle = goldGrad;
    ctx.font = '600 84px Georgia, "Times New Roman", serif';
    ctx.fillText("MALIKKI", width / 2, 350);

    // "JUICE"
    ctx.font = '500 52px Georgia, "Times New Roman", serif';
    ctx.fillText("JUICE", width / 2, 418);

    // "BY MALIKKI GROUP"
    ctx.fillStyle = "#E4C475";
    ctx.font = "600 24px system-ui, -apple-system, sans-serif";
    ctx.fillText("BY MALIKKI GROUP", width / 2, 470);

    // Large gold serif "MANGO"
    ctx.fillStyle = goldGrad;
    ctx.font = '700 116px Georgia, "Times New Roman", serif';
    ctx.fillText("MANGO", width / 2, 580);

    // Crisp white "JUICE"
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "600 44px system-ui, -apple-system, sans-serif";
    ctx.fillText("JUICE", width / 2, 655);

    // Cropped mango artwork from the supplied ad/sheet
    if (mangoImg) {
      const imgW = 520;
      const imgH = (mangoImg.height / mangoImg.width) * imgW;
      const imgX = (width - imgW) / 2;
      const imgY = 695;

      ctx.save();
      const tempCanvas = document.createElement("canvas");
      tempCanvas.width = imgW;
      tempCanvas.height = imgH;
      const tCtx = tempCanvas.getContext("2d");
      if (tCtx) {
        tCtx.drawImage(mangoImg, 0, 0, imgW, imgH);
        tCtx.globalCompositeOperation = "destination-in";
        const mask = tCtx.createRadialGradient(
          imgW / 2,
          imgH / 2,
          imgW * 0.28,
          imgW / 2,
          imgH / 2,
          imgW * 0.51
        );
        mask.addColorStop(0, "rgba(0,0,0,1)");
        mask.addColorStop(0.8, "rgba(0,0,0,0.9)");
        mask.addColorStop(1, "rgba(0,0,0,0)");
        tCtx.fillStyle = mask;
        tCtx.fillRect(0, 0, imgW, imgH);
        ctx.drawImage(tempCanvas, imgX, imgY);
      }
      ctx.restore();
    }

    // Divider line
    ctx.strokeStyle = "rgba(197, 154, 67, 0.55)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(180, 1170);
    ctx.lineTo(width - 180, 1170);
    ctx.stroke();

    // "SPIRIT IN EACH SIP"
    ctx.fillStyle = "#FFFFFF";
    ctx.font = '600 34px Georgia, "Times New Roman", serif';
    ctx.fillText("SPIRIT IN EACH SIP", width / 2, 1220);

    // "100% NATURAL" & "NO PRESERVATIVES"
    ctx.fillStyle = "#E8C97B";
    ctx.font = "700 26px system-ui, -apple-system, sans-serif";
    ctx.fillText("100% NATURAL", width / 2, 1285);
    ctx.font = "600 22px system-ui, -apple-system, sans-serif";
    ctx.fillText("NO PRESERVATIVES", width / 2, 1325);

    // "250 ml"
    ctx.fillStyle = "#F3D98B";
    ctx.font = '700 44px Georgia, "Times New Roman", serif';
    ctx.fillText("250 ml", width / 2, 1390);

    // Subtle gold inner hairline border
    ctx.strokeStyle = "rgba(197, 154, 67, 0.8)";
    ctx.lineWidth = 6;
    drawRoundedRect(ctx, 24, 24, width - 48, height - 48, 70);
    ctx.stroke();

    ctx.restore();
    texture.needsUpdate = true;
    onUpdate?.(texture);
  };

  paintBase(null, null);

  let loadedLogo: HTMLImageElement | null = null;
  let loadedMango: HTMLImageElement | null = null;

  const tryRepaint = () => {
    paintBase(loadedLogo, loadedMango);
  };

  const logo = new Image();
  logo.crossOrigin = "anonymous";
  logo.onload = () => {
    loadedLogo = logo;
    tryRepaint();
  };
  logo.src = "/brand/malikki-group-logo.png";

  const mango = new Image();
  mango.crossOrigin = "anonymous";
  mango.onload = () => {
    loadedMango = mango;
    tryRepaint();
  };
  mango.src = "/textures/label-mango-crop.png";

  return texture;
}

/**
 * Condensation droplet bump & roughness maps for realistic chilled PET bottle.
 */
export function createCondensationBumpMap(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = mulberry32(9973);

  if (ctx) {
    ctx.fillStyle = "#000000";
    ctx.fillRect(0, 0, size, size);

    for (let i = 0; i < 420; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 1.5 + rand() * 5.2;
      const grad = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, 0, x, y, r);
      grad.addColorStop(0, "rgba(255,255,255,0.95)");
      grad.addColorStop(0.65, "rgba(180,180,180,0.65)");
      grad.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  return tex;
}

/**
 * Rich Alphonso/Kesar mango gradient skin texture (red-orange-yellow) with tiny pores.
 */
export function createMangoSkinTexture(): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = mulberry32(731);

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 0, size);
    grad.addColorStop(0, "#D96A14"); // warm reddish-orange blush near stem
    grad.addColorStop(0.32, "#FF990A");
    grad.addColorStop(0.68, "#FFBD18");
    grad.addColorStop(1, "#E5A00D");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Soft blush highlight
    const blush = ctx.createRadialGradient(
      size * 0.35,
      size * 0.3,
      20,
      size * 0.35,
      size * 0.3,
      size * 0.45
    );
    blush.addColorStop(0, "rgba(220, 62, 18, 0.38)");
    blush.addColorStop(1, "rgba(220, 62, 18, 0)");
    ctx.fillStyle = blush;
    ctx.fillRect(0, 0, size, size);

    // Tiny natural mango pores & golden speckles
    for (let i = 0; i < 900; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const r = 0.7 + rand() * 1.4;
      ctx.fillStyle =
        rand() > 0.5 ? "rgba(255, 240, 175, 0.25)" : "rgba(130, 65, 5, 0.16)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Juicy golden mango flesh texture for hedgehog cubes and slices.
 */
export function createMangoFleshTexture(): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const rand = mulberry32(319);

  if (ctx) {
    const grad = ctx.createRadialGradient(
      size / 2,
      size / 2,
      10,
      size / 2,
      size / 2,
      size * 0.75
    );
    grad.addColorStop(0, "#FFD233");
    grad.addColorStop(0.6, "#FFAE08");
    grad.addColorStop(1, "#F08A00");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, size, size);

    // Subtle juicy fiber strokes
    for (let i = 0; i < 220; i++) {
      const x = rand() * size;
      const y = rand() * size;
      const len = 6 + rand() * 18;
      ctx.strokeStyle = "rgba(255, 242, 168, 0.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len * 0.6, y + len);
      ctx.stroke();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
