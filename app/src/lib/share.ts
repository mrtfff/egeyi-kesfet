import logoUrl from "../../../brand/logo/ege-logo-1200.png";
import waveUrl from "../../../brand/doku/kurumsal-doku.png";
import { Capacitor } from "@capacitor/core";
import { Share } from "@capacitor/share";
import { Filesystem, Directory } from "@capacitor/filesystem";
import type { Lang, Poi } from "./types";
import { CATEGORY_LABELS, formatDate } from "./game";

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export async function renderShareCard(opts: {
  poi: Poi;
  lang: Lang;
  date: number;
  nickname: string;
  note?: string;
}): Promise<Blob> {
  const { poi, lang, date, nickname, note } = opts;
  const W = 1080;
  const H = 1350;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas unsupported");

  try {
    await document.fonts.ready;
  } catch {
    /* noop */
  }

  // background
  const bg = ctx.createLinearGradient(0, 0, W, H);
  bg.addColorStop(0, "#242368");
  bg.addColorStop(0.55, "#191849");
  bg.addColorStop(1, "#0E0E2A");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // subtle grid of circles
  ctx.globalAlpha = 0.08;
  ctx.strokeStyle = "#80CDEC";
  ctx.lineWidth = 1;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(W - 120, 140, 90 + i * 46, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const [logo, wave] = await Promise.all([loadImage(logoUrl), loadImage(waveUrl)]);

  // wave at bottom
  ctx.globalAlpha = 0.9;
  ctx.drawImage(wave, 0, H - 300, W, 300);
  const fade = ctx.createLinearGradient(0, H - 340, 0, H);
  fade.addColorStop(0, "rgba(14,14,42,0)");
  fade.addColorStop(1, "rgba(14,14,42,0.72)");
  ctx.fillStyle = fade;
  ctx.fillRect(0, H - 340, W, 340);
  ctx.globalAlpha = 1;

  // seal
  const seal = 132;
  ctx.drawImage(logo, 72, 72, seal, seal);

  // top labels
  ctx.fillStyle = "#80CDEC";
  ctx.font = "700 26px Montserrat, sans-serif";
  ctx.textAlign = "right";
  ctx.fillText("1955", W - 72, 110);
  ctx.fillStyle = "#A7A7C3";
  ctx.font = "600 22px Montserrat, sans-serif";
  ctx.fillText("EGE'Yİ KEŞFET", W - 72, 146);

  // category
  ctx.textAlign = "left";
  ctx.fillStyle = "#51D6F7";
  ctx.font = "800 24px Montserrat, sans-serif";
  const cat = CATEGORY_LABELS[poi.category][lang].toUpperCase();
  ctx.fillText(cat, 78, 330);

  // title (dynamic size so long faculty names never collide with the story)
  const name = poi.name[lang];
  const titleSize = name.length > 40 ? 48 : name.length > 28 ? 58 : 70;
  ctx.fillStyle = "#FFFFFF";
  ctx.font = `800 ${titleSize}px Montserrat, sans-serif`;
  const titleLines = wrap(ctx, name, W - 156).slice(0, 3);
  let y = 420;
  titleLines.forEach((line) => {
    ctx.fillText(line, 78, y);
    y += titleSize * 1.14;
  });

  // story
  y += 14;
  ctx.fillStyle = "#D3D3E1";
  ctx.font = "400 31px Montserrat, sans-serif";
  const storyLines = wrap(ctx, poi.story[lang], W - 190).slice(0, 6);
  storyLines.forEach((line) => {
    ctx.fillText(line, 78, y);
    y += 46;
  });

  // fact block
  if (poi.fact?.[lang]) {
    y += 34;
    ctx.fillStyle = "#51D6F7";
    ctx.fillRect(78, y - 44, 42, 3);
    ctx.font = "800 20px Montserrat, sans-serif";
    ctx.fillText(lang === "tr" ? "BİLİYOR MUYDUN?" : "DID YOU KNOW?", 78, y);
    y += 36;
    ctx.fillStyle = "#D3D3E1";
    ctx.font = "400 24px Montserrat, sans-serif";
    wrap(ctx, poi.fact[lang], W - 190)
      .slice(0, 2)
      .forEach((line) => {
        ctx.fillText(line, 78, y);
        y += 33;
      });
  }

  // note
  if (note?.trim() && y < 1010) {
    y += 18;
    ctx.fillStyle = "#ECF8FC";
    ctx.font = "italic 400 27px Montserrat, sans-serif";
    wrap(ctx, `“${note.trim()}”`, W - 190)
      .slice(0, 2)
      .forEach((line) => {
        ctx.fillText(line, 78, y);
        y += 36;
      });
  }

  // oversized 1955 watermark fills the lower half
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = "#80CDEC";
  ctx.textAlign = "right";
  ctx.font = "800 230px Montserrat, sans-serif";
  ctx.fillText("1955", W - 60, H - 210);
  ctx.restore();

  // footer band (keeps text readable over the wave)
  const band = ctx.createLinearGradient(0, H - 220, 0, H - 168);
  band.addColorStop(0, "rgba(14,14,42,0)");
  band.addColorStop(1, "rgba(14,14,42,1)");
  ctx.fillStyle = band;
  ctx.fillRect(0, H - 220, W, 52);
  ctx.fillStyle = "#0E0E2A";
  ctx.fillRect(0, H - 168, W, 168);
  ctx.fillStyle = "#51D6F7";
  ctx.font = "800 22px Montserrat, sans-serif";
  ctx.fillText(lang === "tr" ? "BURADA İLK KEZ" : "FIRST TIME HERE", 78, H - 104);
  ctx.fillStyle = "#A7A7C3";
  ctx.font = "500 22px Montserrat, sans-serif";
  ctx.fillText(`${formatDate(date, lang)} · ${nickname || "Ege"}`, 78, H - 64);

  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => (blob ? resolve(blob) : reject(new Error("blob failed"))), "image/png", 0.95);
  });
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = reject;
    r.readAsDataURL(blob);
  });
}

export async function shareBlob(blob: Blob, filename: string, title: string): Promise<boolean> {
  if (Capacitor.isNativePlatform()) {
    const data = await blobToBase64(blob);
    const saved = await Filesystem.writeFile({
      path: filename,
      data,
      directory: Directory.Cache,
      recursive: true,
    });
    await Share.share({ title, dialogTitle: title, files: [saved.uri] });
    return true;
  }
  const file = new File([blob], filename, { type: blob.type });
  const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
  if (nav.share && nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], title });
      return true;
    } catch {
      return false;
    }
  }
  downloadBlob(blob, filename);
  return false;
}
