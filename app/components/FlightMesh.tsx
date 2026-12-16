"use client";

import { useEffect, useRef, useState } from "react";
import type { DocLanguage } from "@/content/docs";

type Point = { x: number; y: number; z: number; height: number };
const size = 72;
const half = size / 2;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (x: number) => x * x * (3 - 2 * x);

function terrain(x: number, z: number) {
  const ridge = (u: number, v: number, k: number) => Math.exp(-k * ((x-u)**2 + (z-v)**2));
  const rock = Math.sin(23*x + 9*z) * Math.cos(13*z + 8*x) + .4 * Math.sin(44*x - 21*z);
  return Math.max(0, .78 * ridge(-.29, -.19, 12) + .97 * ridge(.11, -.06, 22)
    + .64 * ridge(.37, .15, 16) + .36 * ridge(-.28, .33, 36)
    + .2 * ridge(.5, -.32, 10) + .082 * rock - .025);
}

// Parameterize a sphere in meridians. The central patch keeps its own UVs
// as the rest of the globe leaves the view and curvature approaches zero.
function paint(canvas: HTMLCanvasElement, progress: number, yaw: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const w = canvas.width, h = canvas.height;
  const approach = smooth(Math.min(1, progress * 2));
  const landing = smooth(Math.max(0, progress * 2 - 1));
  const arc = mix(Math.PI, 1.02, approach) * (1 - landing);
  const extent = mix(1, .29, approach);
  const flat = arc < .001;
  const stretch = mix(.5, .96, approach);
  const scale = Math.min(w * .41, h * .435) * mix(1, 1.23, approach);
  const pitch = mix(.32, 1.035, approach) + landing * .09;
  const spin = yaw * (1 - approach);
  const turn = yaw * approach;
  const shade = mix(.08, .45, approach) + landing * .08;
  const project = (x: number, z: number): Point => {
    const u = x * extent / .29, v = z * extent / .29;
    const height = terrain(u, v) * Math.min(1, Math.max(0, (1-Math.max(Math.abs(u),Math.abs(v))) * 5));
    const heightScale = 1 + shade * height * Math.sin(Math.min(arc, Math.PI / 2));
    const r = 1 / Math.sin(Math.max(.001, Math.min(arc, Math.PI / 2)));
    const lat = z * arc * stretch;
    const lon = x * arc + spin;
    const a = flat ? x : Math.sin(lon) * Math.cos(lat) * r * heightScale;
    const b = flat ? z * stretch : Math.sin(lat) * r * heightScale;
    const front = flat ? shade * height : (Math.cos(lon) * Math.cos(lat) * heightScale - approach) * r;
    const px = a * Math.cos(turn) + b * Math.sin(turn);
    const py = b * Math.cos(turn) - a * Math.sin(turn);
    const depth = py * Math.sin(pitch) + front * Math.cos(pitch);
    const perspective = 1 / (1 - depth * .095);
    return {
      x: w / 2 + scale * px * perspective,
      y: h * (.51 - .111 * approach + .122 * landing) + scale * (py * Math.cos(pitch) - front * Math.sin(pitch)) * perspective,
      z: depth, height,
    };
  };

  ctx.clearRect(0, 0, w, h);
  const resolution = Math.min(w,h);
  const glow = ctx.createRadialGradient(w/2,h/2,0,w/2,h/2,resolution*.6);
  glow.addColorStop(0, "#21467055");
  glow.addColorStop(.72, "#32619a24");
  glow.addColorStop(1, "#24476c00");
  ctx.fillStyle = glow;
  ctx.fillRect(0,0,w,h);
  const rows = Array.from({ length: size+1 }, (_, y) =>
    Array.from({ length: size+1 }, (_, x) => project(x/half-1,y/half-1)));
  // Fit the entire projected mesh, including the back corners of a tilted tile.
  let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
  for (const row of rows) for (const p of row) {
    minX = Math.min(minX,p.x); maxX = Math.max(maxX,p.x);
    minY = Math.min(minY,p.y); maxY = Math.max(maxY,p.y);
  }
  const fit = Math.min(w * .92 / (maxX-minX), h * .87 / (maxY-minY));
  for (const row of rows) for (const p of row) {
    p.x = (p.x - (minX+maxX)/2) * fit + w/2;
    p.y = (p.y - (minY+maxY)/2) * fit + h/2;
  }
  const faces = [];
  const limit = Math.round(half * .29 / extent);
  for (let row = 0; row < size; row++) {
    for (let col = 0; col < size; col++) {
      const a = rows[row][col], b = rows[row][col+1];
      const c = rows[row+1][col+1], d = rows[row+1][col];
      const signedArea = (b.x-a.x)*(d.y-a.y) - (d.x-a.x)*(b.y-a.y);
      const patch = Math.abs(col+.5-half) < limit && Math.abs(row+.5-half) < limit;
      if (signedArea <= 0 && (!patch || approach < .85)) continue;
      faces.push({ a,b,c,d,patch,depth:a.z+b.z+c.z+d.z, row, col });
    }
  }
  faces.sort((a,b) => a.depth-b.depth);
  ctx.lineJoin = "round";
  for (const { a,b,c,d,patch,depth,col,row } of faces) {
    const light = Math.min(1,Math.max(0, .48 + (a.height-b.height)*2.8 + (a.height-d.height)*1.8 + a.height*.34));
    const level = Math.min(1,Math.max(0, .32 + depth*.16));
    ctx.fillStyle = patch ? `rgb(${7+light*32} ${18+light*63} ${31+light*92})` : "#07111f";
    ctx.beginPath();
    ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y);ctx.lineTo(c.x,c.y);ctx.lineTo(d.x,d.y);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = patch ? `rgba(170,218,255,${.25+light*.48})` : `rgba(92,156,216,${.14+level*.43})`;
    ctx.lineWidth = Math.max(.65,resolution / (patch ? 750 : 910));
    ctx.stroke();
    if (patch && Math.max(Math.abs(col+.5-half),Math.abs(row+.5-half)) === limit-.5) {
      ctx.beginPath();
      if (col===half-limit) { ctx.moveTo(a.x,a.y);ctx.lineTo(d.x,d.y); }
      if (col===half+limit-1) { ctx.moveTo(b.x,b.y);ctx.lineTo(c.x,c.y); }
      if (row===half-limit) { ctx.moveTo(a.x,a.y);ctx.lineTo(b.x,b.y); }
      if (row===half+limit-1) { ctx.moveTo(c.x,c.y);ctx.lineTo(d.x,d.y); }
      ctx.strokeStyle = "#cdeaff";ctx.lineWidth = Math.max(1.6,resolution/340);ctx.stroke();
    }
  }
}

const labels = ["Orbit", "Transition", "Ground"];
const captions = {
  ko: [
    "밝은 영역이 한 구역의 프록시입니다. 궤도에서는 베이크한 메시로 산맥과 계곡의 윤곽을 보여 줍니다.",
    "가까이 다가가면 행성 표면의 구역과 레벨의 좌표를 연결합니다. 이 구간에서 지표로 시점이 넘어갑니다.",
    "착륙하면 원래의 평면 레벨에서 플레이합니다. 충돌, 내비게이션, 액터와 게임 로직은 이 레벨에 그대로 남습니다.",
  ],
  en: [
    "The bright patch is one section. From orbit, its baked mesh preserves the outline of the ridges and valleys below.",
    "On approach, PlanetX maps the section on the sphere to coordinates in your level and hands the view over to the surface.",
    "Land in the original flat level. Its collision, navigation, actors and gameplay logic remain in place.",
  ],
};

export function FlightMesh({ language, travel, dragging, onChange }: {
  language: DocLanguage;
  travel: number;
  dragging: boolean;
  onChange: (position: { travel: number; dragging: boolean }) => void;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [rotation,setRotation] = useState(-.42);
  const stage = Math.round(travel / 50);
  const camera = useRef(travel/100);
  const [visible,setVisible] = useState(false);
  useEffect(() => {
    const node = canvas.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "120px" });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  const pointer = useRef<{ x: number; angle: number } | null>(null);
  const ko = language === "ko";

  useEffect(() => {
    const node = canvas.current;
    if (!node || !visible) return;
    let frame = 0;
    const target = travel/100;
    const start = camera.current;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const duration = reduced || dragging ? 0 : Math.abs(target-start)*760;
    const now = performance.now();
    const update = (time: number) => {
      const t = duration ? Math.max(0,Math.min(1,(time-now)/duration)) : 1;
      camera.current = mix(start, target, smooth(t));
      paint(node, camera.current, rotation);
      if (t < 1) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(() => {
      const dpr = Math.min(2,devicePixelRatio);
      const width = Math.max(1,Math.round(node.clientWidth * dpr));
      const height = Math.max(1,Math.round(node.clientHeight * dpr));
      if (node.width === width && node.height === height) return;
      node.width = width;
      node.height = height;
      paint(node, camera.current, rotation);
    });
    observer.observe(node);
    frame = requestAnimationFrame(update);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [travel, rotation, dragging, visible]);

  function choose(index: number) { onChange({ travel: index * 50, dragging: false }); }

  return (
    <section id="flight" className="projection section-grid" aria-labelledby="flight-title">
      <div className="projection-copy">
        <p className="kicker">{ko ? "프록시와 원본 레벨" : "The proxy and the level"}</p>
        <h2 id="flight-title">{ko ? "같은 지형, 세 가지 시점" : "One landscape, three views"}</h2>
        <p aria-live="polite">{captions[language][stage]}</p>
        <div className="flight-control">
          <input type="range" min="0" max="100" value={travel} aria-label={ko ? "궤도에서 지표까지 이동" : "Move from orbit to ground"}
            aria-valuetext={labels[stage]} onChange={(e) => {
              const value = e.currentTarget.valueAsNumber;
              onChange({ travel: value, dragging: true });
            }} />
          <div>{labels.map((label,index) =>
            <button key={label} type="button" aria-pressed={index===stage} onClick={() => choose(index)}>{label}</button>)}</div>
        </div>
      </div>
      <figure className="model">
        <canvas ref={canvas} tabIndex={0} role="slider" aria-label={ko ? "지형 메시 회전" : "Rotate the terrain mesh"}
          aria-valuemin={-180} aria-valuemax={180} aria-valuenow={Math.round(rotation*180/Math.PI)}
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            pointer.current = { x:e.clientX, angle:rotation };
          }}
          onPointerMove={e => {
            if (!pointer.current || !e.currentTarget.hasPointerCapture(e.pointerId)) return;
            const value = pointer.current.angle + (e.clientX-pointer.current.x)*.011;
            setRotation(Math.atan2(Math.sin(value),Math.cos(value)));
          }}
          onLostPointerCapture={() => { pointer.current = null; }}
          onKeyDown={e => {
            const value: Record<string,number> = { ArrowLeft:rotation-.1, ArrowDown:rotation-.1, ArrowRight:rotation+.1, ArrowUp:rotation+.1, Home:-Math.PI, End:Math.PI };
            if (e.key in value) {
              e.preventDefault();setRotation(Math.max(-Math.PI,Math.min(Math.PI,value[e.key])));
            }
          }}>{captions[language][stage]}</canvas>
        <figcaption>
          <span>{ko ? "원리 설명용 메시 · 드래그해서 회전" : "Illustrative mesh · Drag to rotate"}</span>
          <button type="button" onClick={() => {setRotation(-.42); choose(0);}}>{ko ? "처음으로" : "Reset view"}</button>
        </figcaption>
      </figure>
    </section>
  );
}
