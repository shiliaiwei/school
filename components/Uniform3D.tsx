"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Box = { x: number; y: number; z: number; w: number; h: number; d: number; color: string };
type Face = { points: { x: number; y: number }[]; depth: number; color: string; shade: number };

function buildCharacter(girl: boolean): Box[] {
  const boxes: Box[] = [];
  const add = (x: number, y: number, z: number, w: number, h: number, d: number, color: string) =>
    boxes.push({ x, y, z, w, h, d, color });
  const skin = "#f2c49b";
  const hair = "#2b1c14";
  const green = "#176b2e";
  const greenDark = "#0f5222";
  const navy = "#16294d";
  const lime = "#8dff57";
  const white = "#ffffff";
  const black = "#191919";

  add(0, 205, -52, 96, 128, 36, navy);
  add(0, 190, -74, 64, 72, 10, "#2fbf0a");
  add(0, 252, -74, 64, 14, 10, lime);
  for (const x of [-30, 30]) {
    add(x, 7, 10, 36, 14, 72, white);
    add(x, 19, 12, 34, 16, 68, black);
    add(x, 58, 0, 27, 66, 27, skin);
    add(x, 34, 0, 29, 22, 29, white);
  }
  if (girl) {
    add(0, 104, 0, 124, 26, 84, greenDark);
    add(0, 126, 0, 110, 24, 76, green);
    add(0, 148, 0, 96, 24, 66, greenDark);
    add(0, 93, 0, 126, 7, 86, lime);
  } else {
    for (const x of [-30, 30]) add(x, 104, 0, 38, 112, 36, navy);
    add(0, 158, 0, 104, 18, 58, navy);
  }
  add(0, 214, 0, 116, 112, 60, green);
  add(0, 222, 31, 46, 96, 5, white);
  add(-36, 222, 31, 28, 96, 5, greenDark);
  add(36, 222, 31, 28, 96, 5, greenDark);
  add(0, 238, 35, 15, 58, 5, navy);
  add(0, 266, 35, 19, 16, 5, lime);
  for (const x of [-74, 74]) {
    add(x, 216, 0, 31, 104, 33, green);
    add(x, 160, 4, 27, 26, 27, skin);
  }
  add(0, 168, 50, 92, 70, 15, navy);
  add(0, 168, 59, 80, 58, 4, green);
  add(0, 276, 0, 30, 22, 28, skin);
  add(0, 318, 0, 86, 82, 74, skin);
  add(-47, 316, 0, 10, 24, 18, skin);
  add(47, 316, 0, 10, 24, 18, skin);
  for (const x of [-20, 20]) {
    add(x, 328, 39, 15, 17, 4, white);
    add(x, 327, 42, 8, 11, 3, black);
  }
  add(0, 364, -2, 94, 20, 82, hair);
  add(0, 358, 34, 90, 14, 12, hair);
  if (girl) {
    add(0, 292, -40, 92, 140, 16, hair);
    add(-50, 306, -4, 14, 112, 58, hair);
    add(50, 306, -4, 14, 112, 58, hair);
    add(30, 378, 8, 22, 14, 22, lime);
  } else {
    add(0, 330, -38, 92, 62, 14, hair);
    add(-48, 338, 0, 12, 52, 66, hair);
    add(48, 338, 0, 12, 52, 66, hair);
  }
  return boxes;
}

function shade(hex: string, factor: number) {
  const value = parseInt(hex.slice(1), 16);
  const channel = (shift: number) => Math.min(255, Math.round(((value >> shift) & 255) * factor));
  return `rgb(${channel(16)},${channel(8)},${channel(0)})`;
}

export function Uniform3D() {
  const [open, setOpen] = useState(false);
  const [girl, setGirl] = useState(true);
  const [angle, setAngle] = useState(-24);
  const [spinning, setSpinning] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const dragRef = useRef<{ active: boolean; x: number }>({ active: false, x: 0 });
  const stateRef = useRef({ angle, girl });
  stateRef.current = { angle, girl };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const width = rect.width;
    const height = rect.height;
    const { angle: currentAngle, girl: isGirl } = stateRef.current;
    const radians = (currentAngle * Math.PI) / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);

    ctx.clearRect(0, 0, width, height);
    const glow = ctx.createRadialGradient(width / 2, height * 0.42, 40, width / 2, height * 0.42, width * 0.62);
    glow.addColorStop(0, "rgba(147,197,253,.28)");
    glow.addColorStop(1, "rgba(147,197,253,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, width, height);
    ctx.save();
    ctx.translate(width / 2, height - 52);
    ctx.scale(1, 0.24);
    ctx.beginPath();
    ctx.arc(0, 0, 150, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(0,0,0,.14)";
    ctx.fill();
    ctx.restore();

    const project = (x: number, y: number, z: number) => {
      const rotatedX = x * cos + z * sin;
      const rotatedZ = -x * sin + z * cos;
      const scale = Math.min(width / 430, height / 500);
      const factor = (980 * scale) / (980 - rotatedZ);
      return { x: width / 2 + rotatedX * factor, y: height - 58 - y * factor, z: rotatedZ };
    };

    const faces: Face[] = [];
    for (const box of buildCharacter(isGirl)) {
      const x0 = box.x - box.w / 2;
      const x1 = box.x + box.w / 2;
      const y0 = box.y - box.h / 2;
      const y1 = box.y + box.h / 2;
      const z0 = box.z - box.d / 2;
      const z1 = box.z + box.d / 2;
      const definitions: [number[][], number][] = [
        [[[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], 1],
        [[[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]], 0.78],
        [[[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]], 0.62],
        [[[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]], 1.14],
        [[[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], 0.5],
      ];
      for (const [corners, factor] of definitions) {
        const projected = corners.map(([x, y, z]) => project(x, y, z));
        faces.push({
          points: projected,
          depth: projected.reduce((sum, point) => sum + point.z, 0) / 4,
          color: box.color,
          shade: factor,
        });
      }
    }
    faces.sort((a, b) => a.depth - b.depth);
    for (const face of faces) {
      ctx.beginPath();
      face.points.forEach((point, index) => (index ? ctx.lineTo(point.x, point.y) : ctx.moveTo(point.x, point.y)));
      ctx.closePath();
      ctx.fillStyle = shade(face.color, face.shade);
      ctx.strokeStyle = shade(face.color, face.shade);
      ctx.lineWidth = 5;
      ctx.lineJoin = "round";
      ctx.fill();
      ctx.stroke();
    }
  }, []);

  useEffect(() => {
    if (open) {
      draw();
      const timer = window.setTimeout(draw, 520);
      window.addEventListener("resize", draw);
      return () => {
        window.clearTimeout(timer);
        window.removeEventListener("resize", draw);
      };
    }
  }, [open, angle, girl, draw]);

  useEffect(() => {
    if (!spinning) return;
    let frameId = 0;
    const loop = () => {
      setAngle((current) => current + 0.8);
      frameId = window.requestAnimationFrame(loop);
    };
    frameId = window.requestAnimationFrame(loop);
    return () => window.cancelAnimationFrame(frameId);
  }, [spinning]);

  useEffect(() => {
    if (window.location.hash === "#uniform3d") setOpen(true);
  }, []);

  const normalized = ((angle % 360) + 360) % 360;
  const side = normalized < 45 || normalized >= 315 ? "Front" : normalized < 135 ? "Right Side" : normalized < 225 ? "Back" : "Left Side";

  return (
    <div className="uniform-3d" id="uniform3d">
      <button type="button" className="button button-royal" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
        {open ? "Close 3D View" : "View 3D Uniform"}
      </button>
      {open ? (
        <div className="uniform-3d-stage">
          <canvas
            ref={canvasRef}
            aria-label="3D SNP student uniform. Drag left or right to rotate."
            onPointerDown={(event) => {
              dragRef.current = { active: true, x: event.clientX };
              setSpinning(false);
              event.currentTarget.setPointerCapture(event.pointerId);
            }}
            onPointerMove={(event) => {
              if (!dragRef.current.active) return;
              setAngle((current) => current + (event.clientX - dragRef.current.x) * 0.55);
              dragRef.current.x = event.clientX;
            }}
            onPointerUp={() => { dragRef.current.active = false; }}
            onPointerCancel={() => { dragRef.current.active = false; }}
          />
          <p className="uniform-3d-angle">{side} {Math.round(normalized)}°</p>
          <div className="uniform-3d-controls">
            <button type="button" onClick={() => setAngle((current) => current - 45)}>Left</button>
            <button type="button" onClick={() => setAngle((current) => current + 45)}>Right</button>
            <button type="button" className={spinning ? "on" : undefined} onClick={() => setSpinning((value) => !value)}>
              {spinning ? "Stop Rotate" : "Auto Rotate"}
            </button>
            <button type="button" onClick={() => setGirl((value) => !value)}>{girl ? "Boy" : "Girl"}</button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
