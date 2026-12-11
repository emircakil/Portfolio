import React from "react";
import me from "./assets/avatar.png";
import cv from "./assets/cv.pdf";
import thumbProject1 from "./assets/thumbs/project1.jpg";
import thumbProject2 from "./assets/thumbs/project2.jpg";
import thumbProject3 from "./assets/thumbs/project3.jpg";

// ——————————————————————————————————————————
// Icons
// ——————————————————————————————————————————
type IconProps = React.SVGProps<SVGSVGElement>;

const GitHubIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path fill="currentColor" d="M12 2a10 10 0 0 0-3.162 19.494c.5.092.684-.216.684-.482 0-.237-.009-.866-.013-1.7-2.782.604-3.369-1.342-3.369-1.342-.455-1.156-1.11-1.464-1.11-1.464-.908-.62.07-.607.07-.607 1.004.07 1.533 1.032 1.533 1.032.892 1.53 2.341 1.088 2.91.833.091-.647.35-1.088.636-1.339-2.222-.253-4.557-1.111-4.557-4.946 0-1.092.39-1.986 1.03-2.687-.103-.253-.447-1.272.098-2.65 0 0 .84-.269 2.75 1.026A9.56 9.56 0 0 1 12 6.844c.85.004 1.706.115 2.504.337 1.91-1.295 2.749-1.026 2.749-1.026.546 1.378.202 2.397.1 2.65.64.701 1.028 1.595 1.028 2.687 0 3.844-2.339 4.69-4.566 4.938.36.31.68.92.68 1.854 0 1.337-.012 2.417-.012 2.747 0 .268.18.58.69.481A10 10 0 0 0 12 2Z" />
  </svg>
);
const LinkedinIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path fill="currentColor" d="M4.984 3.5a2.25 2.25 0 1 1 0 4.5 2.25 2.25 0 0 1 0-4.5ZM3.5 9h2.97v11.25H3.5V9Zm6.045 0h2.847v1.53h.04c.397-.752 1.367-1.545 2.815-1.545 3.01 0 3.565 1.982 3.565 4.557v6.708h-2.97v-5.951c0-1.42-.025-3.245-1.977-3.245-1.98 0-2.283 1.547-2.283 3.145v6.051H9.545V9Z" />
  </svg>
);
const GamepadIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path fill="currentColor" d="M6 7h12a3 3 0 0 1 3 3v4a4 4 0 0 1-4 4h-1a2 2 0 0 1-2-2v-1H10v1a2 2 0 0 1-2 2H7a4 4 0 0 1-4-4v-4a3 3 0 0 1 3-3Zm3.5 2.5h-1v1h-1v1h1v1h1v-1h1v-1h-1v-1Zm6.75 1.5a1 1 0 1 0 0 2 1 1 0 0 0 0-2Zm2.5 0a1 1 0 1 0 .001 2.001A1 1 0 0 0 18.75 11Z" />
  </svg>
);
const DownloadIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...props}>
    <path fill="currentColor" d="M12 3a1 1 0 0 1 1 1v8.586l2.293-2.293a1 1 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-4-4A1 1 0 0 1 8.707 10.293L11 12.586V4a1 1 0 0 1 1-1Zm-7 14a1 1 0 0 1 1 1v1h12v-1a1 1 0 1 1 2 0v2a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1v-2a1 1 0 0 1 1-1Z" />
  </svg>
);

// ——————————————————————————————————————————
// Data
// ——————————————————————————————————————————
type Engine = "Unreal Engine" | "Unity" | "Other";

interface Project {
  title: string;
  engine: Engine;
  tech: string;
  year: string;
  description: string;
  youtube: string; // video ID
  image?: string; // optional local thumbnail, otherwise the YouTube one is used
  github?: string;
  itch?: string;
  extraVideo?: { label: string; youtube: string };
}

interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  current?: boolean;
  points: string[];
}

const experiences: Experience[] = [
  {
    company: "Skyfect Entertainment",
    role: "Game Developer",
    period: "Feb 2026 – Present",
    location: "Remote · Full Time",
    current: true,
    points: [
      "Leading development of a mobile game in Unity, moving between Unity and Unreal Engine as project needs change.",
      "Implementing and optimizing gameplay mechanics in Unreal Engine with both C++ and Blueprints.",
      "Contributing across multiple projects and adapting quickly to different engine architectures and pipelines.",
    ],
  },
  {
    company: "Superwolf Games",
    role: "Game Developer Intern",
    period: "Aug 2024 – Sep 2024",
    location: "Malatya, Türkiye",
    points: [
      "Supported development of hyper-casual mobile games in Unity.",
      "Implemented gameplay mechanics, levels, UI elements and core game loops.",
      "Debugged, optimized and maintained game systems for mobile performance.",
    ],
  },
];

const projects: Project[] = [
  {
    title: "Carpenter Game",
    engine: "Unreal Engine",
    tech: "Unreal Engine · Blueprints",
    year: "2026",
    description:
      "Case project for MYM Games. A 4-player listen-server production loop with dynamic orders, item carving, painting and a shared economy, all replicated across clients.",
    youtube: "zOIypL-29X4",
  },
  {
    title: "Multiplayer Inventory System",
    engine: "Unreal Engine",
    tech: "Unreal Engine · Blueprints",
    year: "2026",
    description:
      "Server-authoritative multiplayer inventory with item pickup, drop and slot swapping, built on Unreal Engine replication.",
    youtube: "UUEddKC9ueg",
    github: "https://github.com/emircakil/InventorySystem",
  },
  {
    title: "Battle Blaster",
    engine: "Unreal Engine",
    tech: "Unreal Engine · C++",
    year: "2025",
    description: "A top-down tank battle game with its gameplay written in C++.",
    youtube: "a1xwA3_m5Vc",
    github: "https://github.com/emircakil/BattleBlaster",
  },
  {
    title: "Dungeon Escape",
    engine: "Unreal Engine",
    tech: "Unreal Engine · C++",
    year: "2025",
    description: "A dungeon escape game built in Unreal Engine with C++ gameplay logic.",
    youtube: "6PVPkyvfMdI",
    github: "https://github.com/emircakil/DungeonEscape",
  },
  {
    title: "Obstacle Assault",
    engine: "Unreal Engine",
    tech: "Unreal Engine 5.7 · C++",
    year: "2025",
    description: "An obstacle course game built in Unreal Engine 5.7 with C++.",
    youtube: "eKIoe9O-OXk",
    github: "https://github.com/emircakil/ObstacleAssault",
  },
  {
    title: "FPS Target Shooter",
    engine: "Unreal Engine",
    tech: "Unreal Engine 5.5 · Blueprints",
    year: "2025",
    description:
      "My first Unreal Engine project, built entirely with Blueprints and focused on shooting mechanics and game flow.",
    youtube: "EGHD9-Z6It8",
    image: thumbProject1,
    github: "https://github.com/emircakil/FpsShooter",
    itch: "https://emiraydin-9.itch.io/fps-shooter-target-game",
  },
  {
    title: "Smash Ball",
    engine: "Unity",
    tech: "Unity · C#",
    year: "2024",
    description:
      "A hyper-casual pinball-style game from my internship, with a save system, a shop system and AdMob integration.",
    youtube: "6J8hD11YeW0",
    image: thumbProject3,
  },
  {
    title: "Paint Copy Game",
    engine: "Unity",
    tech: "Unity · C#",
    year: "2024",
    description: "A paint copy game with a save system that stores your drawings as JSON data.",
    youtube: "Ix8Wzr3dsRk",
    image: thumbProject2,
  },
  {
    title: "Günahsız",
    engine: "Unity",
    tech: "Unity · C#",
    year: "2023",
    description: "Our Magara Jam #6 entry, made by a team of three computer engineers. Run, roll, shoot and power up your drone.",
    youtube: "eEZzcVlHBo4",
  },
  {
    title: "Yolculuk",
    engine: "Unity",
    tech: "Unity · C#",
    year: "2023",
    description:
      "A game jam project for Oyun ve Uygulama Akademisi, made by a team of five. I mostly worked on the mechanics.",
    youtube: "PadHvD-sk1c",
    github: "https://github.com/Emre-Gelen/OUA_GameJam",
    itch: "https://emiraydin-9.itch.io/yolculuk",
    extraVideo: { label: "Demo", youtube: "bFe03Hpx8NA" },
  },
  {
    title: "Crystal Runner",
    engine: "Unity",
    tech: "Unity · C#",
    year: "2022",
    description: "A personal endless runner project that I also published on Google Play.",
    youtube: "aJgEMZ3B10M",
  },
  {
    title: "Pong Copy",
    engine: "Unity",
    tech: "Unity · C#",
    year: "2022",
    description: "A Pong remake built while taking the Complete C# Masterclass course.",
    youtube: "iw5mN7Bnp_4",
  },
  {
    title: "Cepheid",
    engine: "Unity",
    tech: "Unity · C#",
    year: "2022",
    description: "A game our team made for the NASA Space Apps Challenge.",
    youtube: "WocOOXXJPJE",
  },
  {
    title: "Insatiable Death",
    engine: "Unity",
    tech: "Unity · C#",
    year: "2022",
    description:
      "Our Magara Jam #5 entry, where you play the bad guy. Made in three days by a team of three, and I mostly worked on Unity and scripting.",
    youtube: "6ft5dFP2XIk",
    github: "https://github.com/emircakil/InsatiableDeath",
    itch: "https://emiraydin-9.itch.io/insatiable-death",
  },
  {
    title: "Swarm UAV Simulation",
    engine: "Other",
    tech: "Java · JavaFX",
    year: "2022",
    description:
      "A simulation of task distribution in a swarm of UAVs, made for a Research and Development Techniques course.",
    youtube: "UQS7TzCbV9I",
    github: "https://github.com/emircakil/Simulation_R-D",
  },
  {
    title: "Words of Wonders Copy",
    engine: "Other",
    tech: "Java",
    year: "2022",
    description: "A word puzzle game written in Java, modeled on Words of Wonders.",
    youtube: "DvBMmCjvdD8",
    github: "https://github.com/emircakil/WordsOfWonders_Copy",
  },
];

const FILTERS: ("All" | Engine)[] = ["All", "Unreal Engine", "Unity", "Other"];
const INITIAL_COUNT = 6;

const skills = ["C++", "C#", "Java", "SQL", "Unreal Engine", "Blueprints", "Unity", "Aseprite", "Pixel Art", "Git", "Jira", "Trello", "PostgreSQL"];

const education: { school: string; degree: string; years: string; note?: string }[] = [
  { school: "Fırat University", degree: "Bachelor of Engineering, Computer Engineering", years: "Jan 2021 – Jan 2026" },
  { school: "Fırat University", degree: "English Preparatory", years: "Oct 2020 – Jun 2021" },
  {
    school: "Google Game and App Academy",
    degree: "Participant",
    years: "Nov 2022 – Aug 2023",
  },
];

const LINKS = {
  github: "https://github.com/emircakil",
  linkedin: "https://www.linkedin.com/in/emirhan-aydın-çakıl-0b1aa41bb/",
  itch: "https://emiraydin-9.itch.io",
};

// ——————————————————————————————————————————
// Helpers
// ——————————————————————————————————————————
function useReveal() {
  React.useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.1 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

// ——————————————————————————————————————————
// CPU circuit background
// Procedural PCB traces and chips. The board drifts against the mouse,
// wires light up around the cursor, and small signals run along them.
// ——————————————————————————————————————————
type Pt = { x: number; y: number };
type Trace = { pts: Pt[]; len: number; chip?: number }; // chip = index of the chip the wire leaves from
type Board = { traces: Trace[]; chips: { x: number; y: number; w: number; h: number }[] };

const DIRS: Pt[] = [
  { x: 1, y: 0 }, { x: 1, y: 1 }, { x: 0, y: 1 }, { x: -1, y: 1 },
  { x: -1, y: 0 }, { x: -1, y: -1 }, { x: 0, y: -1 }, { x: 1, y: -1 },
];

function buildBoard(W: number, H: number, cell: number): Board {
  const cols = Math.ceil(W / cell) + 1;
  const rows = Math.ceil(H / cell) + 1;
  const used = new Uint8Array(cols * rows);
  const inside = (c: number, r: number) => c >= 0 && r >= 0 && c < cols && r < rows;
  const free = (c: number, r: number) => inside(c, r) && !used[r * cols + c];
  const mark = (c: number, r: number) => {
    if (inside(c, r)) used[r * cols + c] = 1;
  };
  const board: Board = { traces: [], chips: [] };

  // Grow one wire from a cell, turning 45° between segments
  const grow = (c0: number, r0: number, d0: number, maxSegs: number, chip?: number) => {
    let c = c0, r = r0, d = d0;
    const cells: Pt[] = [{ x: c, y: r }];
    for (let s = 0; s < maxSegs; s++) {
      const segLen = 2 + Math.floor(Math.random() * 7);
      let moved = 0;
      for (let k = 0; k < segLen; k++) {
        const nc = c + DIRS[d].x, nr = r + DIRS[d].y;
        if (!free(nc, nr)) break;
        c = nc; r = nr; mark(c, r); moved++;
      }
      if (moved === 0) break;
      cells.push({ x: c, y: r });
      d = (d + (Math.random() < 0.5 ? 1 : 7)) % 8;
    }
    if (cells.length < 2) return;
    const pts = cells.map((p) => ({ x: p.x * cell, y: p.y * cell }));
    let len = 0;
    for (let i = 1; i < pts.length; i++) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    if (len > cell * 2) board.traces.push({ pts, len, chip });
  };

  // Chips with pins that send wires outward
  const chipCount = Math.max(2, Math.round((W * H) / 420000));
  for (let i = 0; i < chipCount * 3 && board.chips.length < chipCount; i++) {
    const cw = 4 + Math.floor(Math.random() * 3);
    const ch = 4 + Math.floor(Math.random() * 3);
    const cx = 2 + Math.floor(Math.random() * Math.max(1, cols - cw - 4));
    const cy = 2 + Math.floor(Math.random() * Math.max(1, rows - ch - 4));
    let clear = true;
    for (let y = cy - 2; y <= cy + ch + 2 && clear; y++)
      for (let x = cx - 2; x <= cx + cw + 2; x++) if (inside(x, y) && !free(x, y)) { clear = false; break; }
    if (!clear) continue;
    for (let y = cy; y <= cy + ch; y++) for (let x = cx; x <= cx + cw; x++) mark(x, y);
    const id = board.chips.length;
    board.chips.push({ x: cx * cell, y: cy * cell, w: cw * cell, h: ch * cell });
    for (let x = cx + 1; x < cx + cw; x++) {
      if (Math.random() < 0.85) grow(x, cy, 6, 4, id);
      if (Math.random() < 0.85) grow(x, cy + ch, 2, 4, id);
    }
    for (let y = cy + 1; y < cy + ch; y++) {
      if (Math.random() < 0.85) grow(cx, y, 4, 4, id);
      if (Math.random() < 0.85) grow(cx + cw, y, 0, 4, id);
    }
  }

  // Loose wires across the board
  const loose = Math.round((cols * rows) / 36);
  for (let i = 0; i < loose; i++) {
    const c = Math.floor(Math.random() * cols);
    const r = Math.floor(Math.random() * rows);
    if (!free(c, r)) continue;
    mark(c, r);
    grow(c, r, Math.floor(Math.random() * 4) * 2, 2 + Math.floor(Math.random() * 3));
  }
  return board;
}

function paintBoard(ctx: CanvasRenderingContext2D, board: Board, color: string, alpha: number) {
  ctx.strokeStyle = color;
  ctx.globalAlpha = alpha;
  ctx.lineJoin = "miter";
  ctx.lineCap = "square";
  ctx.lineWidth = 3;
  for (const t of board.traces) {
    ctx.beginPath();
    ctx.moveTo(t.pts[0].x, t.pts[0].y);
    for (let i = 1; i < t.pts.length; i++) ctx.lineTo(t.pts[i].x, t.pts[i].y);
    ctx.stroke();
    const e = t.pts[t.pts.length - 1]; // via at the end of the wire
    ctx.beginPath();
    ctx.arc(e.x, e.y, 4, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (const c of board.chips) {
    ctx.lineWidth = 1.4;
    ctx.strokeRect(c.x, c.y, c.w, c.h);
    ctx.globalAlpha = alpha * 0.4;
    ctx.strokeRect(c.x + 8, c.y + 8, c.w - 16, c.h - 16);
    ctx.globalAlpha = alpha;
  }
  ctx.globalAlpha = 1;
}

function pointAt(t: Trace, d: number): Pt {
  let acc = 0;
  for (let i = 1; i < t.pts.length; i++) {
    const a = t.pts[i - 1], b = t.pts[i];
    const seg = Math.hypot(b.x - a.x, b.y - a.y);
    if (acc + seg >= d) {
      const k = (d - acc) / seg;
      return { x: a.x + (b.x - a.x) * k, y: a.y + (b.y - a.y) * k };
    }
    acc += seg;
  }
  return t.pts[t.pts.length - 1];
}

// Soft round glow, pre-rendered once per colour so drawing it every frame is cheap
function makeGlow(rgb: string, size = 64) {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const grad = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, `rgba(${rgb},0.9)`);
  grad.addColorStop(0.25, `rgba(${rgb},0.35)`);
  grad.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
}

const SIGNAL_COLORS = [
  { rgb: "57,255,136", weight: 0.65 }, // phosphor green
  { rgb: "255,196,0", weight: 0.22 }, // amber
  { rgb: "255,62,165", weight: 0.13 }, // hot pink
];

type Signal = {
  t: Trace;
  d: number;
  speed: number;
  trail: number;
  rev: boolean;
  color: number;
};
type Flash = { x: number; y: number; age: number; color: number };

function CircuitBackground() {
  const ref = React.useRef<HTMLCanvasElement | null>(null);

  React.useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext("2d")!;
    const base = document.createElement("canvas");
    const bright = document.createElement("canvas");
    const spot = document.createElement("canvas");
    const glows = SIGNAL_COLORS.map((c) => makeGlow(c.rgb));
    // Windows "animation effects off" sets prefers-reduced-motion. The signals keep
    // running anyway, so the board looks the same on PC and phone.

    const MARGIN = 60; // extra board around the viewport for the parallax
    const SPOT = 220; // radius of the cursor glow
    let dpr = 1, W = 0, H = 0, raf = 0;
    let board: Board = { traces: [], chips: [] };
    let loosePool: Trace[] = [];
    let chipTraces: Trace[][] = [];
    let chipEnergy: number[] = [];
    let signals: Signal[] = [];
    let flashes: Flash[] = [];
    let maxSignals = 14;
    let spawnTimer = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0, active: false };

    const pickColor = () => {
      let r = Math.random();
      for (let i = 0; i < SIGNAL_COLORS.length; i++) {
        r -= SIGNAL_COLORS[i].weight;
        if (r <= 0) return i;
      }
      return 0;
    };
    const makeSignal = (t: Trace, rev: boolean, color: number, delay = 0): Signal => ({
      t,
      d: -delay, // negative distance = waiting to start
      speed: 110 + Math.random() * 110,
      trail: 70 + Math.random() * 60,
      rev,
      color,
    });

    // Either a chip "fires" a small burst out of its pins, or a lone pulse runs along a loose wire
    function spawn() {
      const chipIds = chipTraces.map((l, i) => (l.length ? i : -1)).filter((i) => i >= 0);
      if (chipIds.length && Math.random() < 0.55) {
        const id = chipIds[Math.floor(Math.random() * chipIds.length)];
        const wires = chipTraces[id];
        const n = Math.min(wires.length, 1 + Math.floor(Math.random() * 3));
        const color = pickColor();
        chipEnergy[id] = 1;
        for (let i = 0; i < n; i++) {
          const t = wires[Math.floor(Math.random() * wires.length)];
          signals.push(makeSignal(t, false, color, i * 18));
        }
      } else if (loosePool.length) {
        const t = loosePool[Math.floor(Math.random() * loosePool.length)];
        signals.push(makeSignal(t, Math.random() < 0.5, pickColor()));
      }
    }

    // Tallest the visible area gets on a phone (address bar hidden), so the
    // fixed canvas always reaches the bottom of the screen.
    const probe = document.createElement("div");
    probe.style.cssText = "position:fixed;top:0;left:0;width:0;height:100vh;height:100lvh;visibility:hidden;pointer-events:none";
    document.body.appendChild(probe);
    const viewportH = () => Math.max(window.innerHeight, probe.offsetHeight);

    function setup() {
      dpr = 1 / 3;
      W = window.innerWidth;
      H = viewportH();
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      canvas.style.width = W + "px";
      canvas.style.height = H + "px";

      const bw = W + MARGIN * 2, bh = H + MARGIN * 2 + 160;
      board = buildBoard(bw, bh, W < 640 ? 20 : 24);
      const layers: [HTMLCanvasElement, string, number][] = [
        [base, "#1f9d55", 0.55],
        [bright, "#7dffb0", 1],
      ];
      for (const [cv, color, a] of layers) {
        cv.width = Math.floor(bw * dpr);
        cv.height = Math.floor(bh * dpr);
        const c = cv.getContext("2d")!;
        c.setTransform(dpr, 0, 0, dpr, 0, 0);
        paintBoard(c, board, color, a);
      }
      spot.width = spot.height = Math.floor(SPOT * 2 * dpr);

      loosePool = board.traces.filter((t) => t.chip === undefined && t.len > 120);
      chipTraces = board.chips.map((_, i) => board.traces.filter((t) => t.chip === i));
      chipEnergy = board.chips.map(() => 0);
      maxSignals = W < 640 ? 7 : 14;
      signals = [];
      flashes = [];
      for (let i = 0; i < maxSignals; i++) spawn();
      // spread the first wave along the wires so the board doesn't start empty
      for (const sg of signals) sg.d = Math.random() * sg.t.len * 0.8;
      if (!mouse.active) {
        mouse.x = mouse.tx = W / 2;
        mouse.y = mouse.ty = H / 2;
      }
    }

    // Point on a wire, measured from either end
    const at = (sg: Signal, d: number) => pointAt(sg.t, sg.rev ? sg.t.len - d : d);

    let last = performance.now();
    function frame(now: number) {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      mouse.x += (mouse.tx - mouse.x) * 0.07;
      mouse.y += (mouse.ty - mouse.y) * 0.07;

      // Board drifts slightly against the cursor
      const ox = -MARGIN + ((W / 2 - mouse.x) / (W / 2 || 1)) * MARGIN * 0.7;
      const oy = -MARGIN + ((H / 2 - mouse.y) / (H / 2 || 1)) * MARGIN * 0.7;

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(base, ox * dpr, oy * dpr);

      // Wires light up around the cursor
      if (mouse.active) {
        const s = spot.getContext("2d")!;
        const size = spot.width;
        s.globalCompositeOperation = "source-over";
        s.clearRect(0, 0, size, size);
        s.drawImage(bright, (ox - (mouse.x - SPOT)) * dpr, (oy - (mouse.y - SPOT)) * dpr);
        s.globalCompositeOperation = "destination-in";
        const g = s.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
        g.addColorStop(0, "rgba(0,0,0,0.85)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        s.fillStyle = g;
        s.fillRect(0, 0, size, size);
        ctx.drawImage(spot, (mouse.x - SPOT) * dpr, (mouse.y - SPOT) * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.globalCompositeOperation = "lighter"; // light adds up like real glow
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Chips glow when they fire, with a faint idle shimmer
      board.chips.forEach((c, i) => {
        chipEnergy[i] = Math.max(0, chipEnergy[i] - dt * 1.4);
        const idle = 0.05 + 0.04 * Math.sin(now / 900 + i * 1.7);
        const e = Math.max(idle, chipEnergy[i]);
        const x = c.x + ox, y = c.y + oy;
        ctx.fillStyle = `rgba(57,255,136,${e * 0.1})`;
        ctx.fillRect(x, y, c.w, c.h);
        ctx.strokeStyle = `rgba(57,255,136,${e * 0.8})`;
        ctx.lineWidth = 1.4;
        ctx.strokeRect(x, y, c.w, c.h);
        ctx.strokeStyle = `rgba(57,255,136,${e * 0.45})`;
        ctx.strokeRect(x + 8, y + 8, c.w - 16, c.h - 16);
        if (chipEnergy[i] > 0.05) {
          const r = Math.max(c.w, c.h) * (1.6 - chipEnergy[i] * 0.4);
          ctx.globalAlpha = chipEnergy[i] * 0.5;
          ctx.drawImage(glows[0], x + c.w / 2 - r / 2, y + c.h / 2 - r / 2, r, r);
          ctx.globalAlpha = 1;
        }
      });

      // Pulses with a tapered trail that follows the wire around corners
      const STEPS = 10;
      signals = signals.filter((sg) => {
        sg.d += sg.speed * dt;
        if (sg.d < 0) return true; // still waiting in a burst
        const head = Math.min(sg.d, sg.t.len);
        const rgb = SIGNAL_COLORS[sg.color].rgb;
        let prev = at(sg, head);
        for (let i = 1; i <= STEPS; i++) {
          const dd = head - (sg.trail * i) / STEPS;
          if (dd < 0) break;
          const p = at(sg, dd);
          const k = 1 - (i - 1) / STEPS;
          ctx.strokeStyle = `rgba(${rgb},${0.85 * k * k})`;
          ctx.lineWidth = 3 + 3 * k;
          ctx.beginPath();
          ctx.moveTo(prev.x + ox, prev.y + oy);
          ctx.lineTo(p.x + ox, p.y + oy);
          ctx.stroke();
          prev = p;
        }
        const hp = at(sg, head);
        const hx = hp.x + ox, hy = hp.y + oy;
        const flicker = 0.85 + Math.random() * 0.15;
        ctx.globalAlpha = flicker;
        ctx.drawImage(glows[sg.color], hx - 18, hy - 18, 36, 36);
        ctx.globalAlpha = 1;
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        ctx.beginPath();
        ctx.arc(hx, hy, 3, 0, Math.PI * 2);
        ctx.fill();

        // Arrived: flash the pad, keep the trail draining into it, then retire
        if (sg.d >= sg.t.len) {
          if (sg.d - sg.speed * dt < sg.t.len) flashes.push({ x: hp.x, y: hp.y, age: 0, color: sg.color });
          return sg.d < sg.t.len + sg.trail;
        }
        return true;
      });

      // Pad flashes: expanding ring + glow
      flashes = flashes.filter((f) => {
        f.age += dt;
        const k = 1 - f.age / 0.7;
        if (k <= 0) return false;
        const rgb = SIGNAL_COLORS[f.color].rgb;
        const x = f.x + ox, y = f.y + oy;
        ctx.strokeStyle = `rgba(${rgb},${k * 0.9})`;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x, y, 2.6 + (1 - k) * 12, 0, Math.PI * 2);
        ctx.stroke();
        ctx.globalAlpha = k;
        ctx.drawImage(glows[f.color], x - 18, y - 18, 36, 36);
        ctx.globalAlpha = 1;
        return true;
      });
      ctx.globalCompositeOperation = "source-over";

      // Keep the board busy, but not crowded
      spawnTimer -= dt;
      if (spawnTimer <= 0 && signals.length < maxSignals) {
        spawn();
        spawnTimer = 0.12 + Math.random() * 0.5;
      }

      raf = requestAnimationFrame(frame);
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      if (!mouse.active) {
        mouse.active = true;
        mouse.x = e.clientX;
        mouse.y = e.clientY;
      }
    };
    let resizeTimer = 0;
    const onResize = () => {
      // Phones change innerHeight while scrolling (address bar). Only rebuild
      // the board when the width changes or the height changes a lot.
      if (window.innerWidth === W && Math.abs(viewportH() - H) < 160) {
        // Just grow/shrink the canvas to the new height. The board was built
        // 160px taller than the screen, so there are wires to fill the gap.
        H = viewportH();
        canvas.height = Math.floor(H * dpr);
        canvas.style.height = H + "px";
        return;
      }
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        setup();
      }, 150);
    };
    // Pause when the tab is hidden
    const onVisibility = () => {
      if (document.hidden) cancelAnimationFrame(raf);
      else {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    };

    setup();
    raf = requestAnimationFrame(frame);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(resizeTimer);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      probe.remove();
    };
  }, []);

  return <canvas id="circuit-canvas" ref={ref} aria-hidden />;
}

// ——————————————————————————————————————————
// Components
// ——————————————————————————————————————————
function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="section-title reveal">{children}</h2>;
}

const ytWatch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

function ProjectCard({ p }: { p: Project }) {
  const [hover, setHover] = React.useState(false);
  const [thumb, setThumb] = React.useState(p.image || `https://i.ytimg.com/vi/${p.youtube}/maxresdefault.jpg`);
  const fallback = `https://i.ytimg.com/vi/${p.youtube}/mqdefault.jpg`;
  const useFallback = () => setThumb((t) => (t === fallback ? t : fallback));
  return (
    <article
      className="project"
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <a className="project__media" href={ytWatch(p.youtube)} target="_blank" rel="noreferrer" aria-label={`Watch ${p.title} on YouTube`}>
        <img
          src={thumb}
          alt={`${p.title} gameplay`}
          loading="lazy"
          className={hover ? "is-hidden" : ""}
          onError={useFallback}
          onLoad={(e) => {
            // YouTube serves a 120px placeholder when the HD thumbnail doesn't exist
            if (e.currentTarget.naturalWidth <= 120) useFallback();
          }}
        />
        {hover && (
          <iframe
            src={`https://www.youtube.com/embed/${p.youtube}?autoplay=1&mute=1&controls=0&modestbranding=1&rel=0&playsinline=1&loop=1&playlist=${p.youtube}`}
            title={`${p.title} gameplay`}
            allow="autoplay; encrypted-media"
            tabIndex={-1}
          />
        )}
        <span className="project__tech">{p.tech}</span>
      </a>
      <div className="project__body">
        <h3 className="project__title">{p.title}</h3>
        <p className="project__year">{p.year}</p>
        <p className="project__desc">{p.description}</p>
        <div className="project__links">
          <a href={ytWatch(p.youtube)} target="_blank" rel="noreferrer">Video</a>
          {p.extraVideo && (
            <a href={ytWatch(p.extraVideo.youtube)} target="_blank" rel="noreferrer">{p.extraVideo.label}</a>
          )}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer">Source</a>}
          {p.itch && <a href={p.itch} target="_blank" rel="noreferrer">Play</a>}
        </div>
      </div>
    </article>
  );
}

function Projects() {
  const [filter, setFilter] = React.useState<(typeof FILTERS)[number]>("All");
  const [expanded, setExpanded] = React.useState(false);
  const list = filter === "All" ? projects : projects.filter((p) => p.engine === filter);
  const shown = filter === "All" && !expanded ? list.slice(0, INITIAL_COUNT) : list;
  return (
    <>
      <div className="filters" role="tablist" aria-label="Filter projects">
        {FILTERS.map((f) => {
          const count = f === "All" ? projects.length : projects.filter((p) => p.engine === f).length;
          return (
            <button key={f} role="tab" aria-selected={filter === f} className={filter === f ? "is-active" : ""} onClick={() => setFilter(f)}>
              {f} <span>{count}</span>
            </button>
          );
        })}
      </div>
      <div className="projects">
        {shown.map((p) => (
          <ProjectCard key={p.youtube} p={p} />
        ))}
      </div>
      {filter === "All" && list.length > INITIAL_COUNT && (
        <div className="projects__more">
          <button className="btn btn--outline" onClick={() => setExpanded((v) => !v)}>
            {expanded ? "Show fewer" : `Show all ${list.length} projects`}
          </button>
        </div>
      )}
    </>
  );
}

// ——————————————————————————————————————————
// App
// ——————————————————————————————————————————
export default function App() {
  useReveal();
  const [scrolled, setScrolled] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <Style />
      <CircuitBackground />

      <nav className={`nav ${scrolled || menuOpen ? "is-scrolled" : ""} ${menuOpen ? "is-open" : ""}`}>
        <div className="container nav__inner">
          <a href="#top" className="nav__name" onClick={() => setMenuOpen(false)}>Emirhan Aydın Çakıl</a>
          <div className="nav__links" onClick={() => setMenuOpen(false)}>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </div>
          <a className="btn btn--outline btn--sm nav__cv" href={cv} download="EmirhanCakil_CV.pdf">
            Download CV
          </a>
          <button
            className="nav__toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      <main id="top">
        {/* ——— HERO ——— */}
        <header className="container hero">
          <img className="hero__avatar" src={me} alt="Emirhan Aydın Çakıl" />
          <div>
            <p className="hero__status">
              <span className="dot" /> Game Developer at Skyfect Entertainment
            </p>
            <h1 className="hero__name">Emirhan Aydın Çakıl</h1>
            <p className="hero__role">Computer Engineer · Mid-Level Game Developer</p>
            <p className="hero__blurb">
              I enjoy writing clean code and building gameplay systems that actually feel fun. Solving problems is kind of my
              obsession, to the point where I can’t stop until I figure it out.
            </p>
            <div className="hero__actions">
              <a className="btn btn--primary" href={cv} download="EmirhanCakil_CV.pdf">
                <DownloadIcon /> Download CV
              </a>
              <a className="icon-btn" href={LINKS.github} target="_blank" rel="noreferrer" aria-label="GitHub"><GitHubIcon /></a>
              <a className="icon-btn" href={LINKS.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon /></a>
              <a className="icon-btn" href={LINKS.itch} target="_blank" rel="noreferrer" aria-label="itch.io"><GamepadIcon /></a>
            </div>
          </div>
        </header>

        {/* ——— EXPERIENCE ——— */}
        <section className="container section" id="experience">
          <SectionTitle>Experience</SectionTitle>
          <div className="xp">
            {experiences.map((e) => (
              <article key={e.company} className="xp__item reveal">
                <div className="xp__when">
                  <span>{e.period}</span>
                  {e.current && <span className="xp__now">Current</span>}
                </div>
                <div>
                  <h3 className="xp__role">{e.role}</h3>
                  <p className="xp__company">
                    {e.company} <span>· {e.location}</span>
                  </p>
                  <ul>
                    {e.points.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ——— PROJECTS ——— */}
        <section className="container section" id="projects">
          <SectionTitle>Projects</SectionTitle>
          <Projects />
        </section>

        {/* ——— ABOUT ——— */}
        <section className="band" id="about">
          <div className="container about">
            <div className="reveal">
              <h2 className="about__title">About</h2>
              <p className="about__lead">
                Hi, I’m Emirhan. I’m a 25 year old mid-level game developer, currently building games at Skyfect Entertainment
                with Unity and Unreal Engine.
              </p>
              <p>
                I describe myself as a problem solver who looks for chances to learn new things while constantly improving my
                skills. I enjoy creating games that feel great to play, with clean code that is easy to read. I thrive on
                difficult challenges, maybe a little too much sometimes, as I have a hard time letting go until I find a
                solution.
              </p>
            </div>
            <div className="about__side reveal">
              <h3 className="about__sub">Skills &amp; Tools</h3>
              <ul className="skills">
                {skills.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
              <h3 className="about__sub">Education</h3>
              <ul className="edu">
                {education.map((e) => (
                  <li key={e.school + e.degree}>
                    <strong>{e.school}</strong>
                    <span className="edu__degree">{e.degree}</span>
                    <span className="edu__years">{e.years}</span>
                    {e.note && <span className="edu__note">{e.note}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ——— CONTACT ——— */}
        <section className="container contact" id="contact">
          <h2 className="reveal">Contact</h2>
          <p className="reveal">Interested in working together? Feel free to reach out. My email is in my CV.</p>
          <div className="contact__links reveal">
            <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><LinkedinIcon /> LinkedIn</a>
            <a href={LINKS.github} target="_blank" rel="noreferrer"><GitHubIcon /> GitHub</a>
            <a href={LINKS.itch} target="_blank" rel="noreferrer"><GamepadIcon /> itch.io</a>
          </div>
        </section>

        <footer className="container footer">© {new Date().getFullYear()} Emirhan Aydın Çakıl</footer>
      </main>
    </>
  );
}

// ——————————————————————————————————————————
// Styles
// ——————————————————————————————————————————
function Style() {
  return (
    <style>{`
:root{
  --bg:#0c0d10;
  --band:#16171b;
  --line:rgba(255,255,255,.08);
  --text:#eceef3;
  --muted:#9497a3;
  --accent:#3b9eff;
  --accent-hover:#5cb0ff;
  --green:#4ade80;
  --font:'Inter',ui-sans-serif,system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;
}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:72px}
body{margin:0;-webkit-tap-highlight-color:transparent;background:var(--bg);color:var(--text);font-family:var(--font);font-size:16px;line-height:1.65;-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
img{display:block;max-width:100%}
::selection{background:rgba(59,158,255,.35)}

#circuit-canvas{position:fixed;inset:0;z-index:0;pointer-events:none;image-rendering:pixelated}
main{position:relative;z-index:1}
.container{max-width:1040px;margin:0 auto;padding-left:24px;padding-right:24px}

.reveal{opacity:0;transform:translateY(14px);transition:opacity .6s ease,transform .6s ease}
.reveal.is-visible{opacity:1;transform:none}

/* Buttons */
.btn{display:inline-flex;align-items:center;gap:8px;padding:12px 24px;border-radius:999px;font-weight:600;font-size:15px;transition:background .2s,border-color .2s,transform .2s}
.btn svg{width:18px;height:18px}
.btn--primary{background:var(--accent);color:#fff}
.btn--primary:hover{background:var(--accent-hover);transform:translateY(-1px)}
.btn--outline{border:1px solid rgba(255,255,255,.28);border-radius:8px}
.btn--outline:hover{border-color:#fff}
.btn--sm{padding:7px 14px;font-size:14px}
.icon-btn{width:44px;height:44px;display:grid;place-items:center;border-radius:50%;border:1px solid var(--line);background:rgba(12,13,16,.6);color:var(--muted);transition:color .2s,border-color .2s}
.icon-btn:hover{color:var(--text);border-color:rgba(255,255,255,.3)}
.icon-btn svg{width:19px;height:19px}

/* Nav */
.nav{position:fixed;top:0;left:0;right:0;z-index:10;border-bottom:1px solid transparent;transition:background .25s,border-color .25s}
.nav.is-scrolled{background:rgba(12,13,16,.85);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border-bottom-color:var(--line)}
.nav__inner{display:flex;align-items:center;gap:28px;height:64px}
.nav__name{font-weight:700;font-size:17px}
.nav__links{display:flex;gap:26px;margin-left:auto;font-size:14px;color:var(--muted)}
.nav__links a:hover{color:var(--text)}
.nav__toggle{display:none;width:42px;height:42px;margin-left:4px;border:1px solid var(--line);border-radius:10px;background:transparent;cursor:pointer;position:relative}
.nav__toggle span{position:absolute;left:12px;right:12px;height:2px;border-radius:2px;background:var(--text);transition:transform .25s,top .25s}
.nav__toggle span:first-child{top:16px}
.nav__toggle span:last-child{top:23px}
.nav.is-open .nav__toggle span:first-child{top:19.5px;transform:rotate(45deg)}
.nav.is-open .nav__toggle span:last-child{top:19.5px;transform:rotate(-45deg)}

/* Hero */
.hero{display:grid;grid-template-columns:170px 1fr;gap:44px;align-items:center;min-height:88vh;padding-top:80px;padding-bottom:40px}
.hero__avatar{width:170px;height:170px;border-radius:50%;object-fit:cover;border:1px solid rgba(255,255,255,.15)}
.hero__status{display:inline-flex;align-items:center;gap:9px;margin:0 0 14px;font-size:14px;color:var(--muted)}
.dot{width:8px;height:8px;border-radius:50%;background:var(--green);box-shadow:0 0 10px rgba(74,222,128,.7)}
.hero__name{margin:0;font-size:clamp(36px,5.4vw,54px);line-height:1.1;font-weight:700;letter-spacing:-1px}
.hero__role{margin:10px 0 0;font-size:18px;color:var(--accent);font-weight:500}
.hero__blurb{margin:18px 0 0;max-width:560px;color:#b8bbc6}
.hero__actions{display:flex;align-items:center;flex-wrap:wrap;gap:12px;margin-top:28px}

/* Sections */
.section{padding-top:56px;padding-bottom:56px}
.section-title{margin:0 0 32px;padding-left:14px;border-left:2px solid var(--text);font-size:15px;font-weight:500;letter-spacing:2.5px;text-transform:uppercase;line-height:1.2}

/* Experience */
.xp__item{display:grid;grid-template-columns:200px 1fr;gap:28px;padding:26px 0;border-top:1px solid var(--line)}
.xp__item:last-child{border-bottom:1px solid var(--line)}
.xp__when{display:flex;flex-direction:column;align-items:flex-start;gap:8px;color:var(--muted);font-size:14px;padding-top:3px}
.xp__now{font-size:12px;font-weight:600;color:var(--green);padding:2px 10px;border:1px solid rgba(74,222,128,.35);border-radius:999px}
.xp__role{margin:0;font-size:20px;font-weight:600}
.xp__company{margin:2px 0 0;font-weight:500}
.xp__company span{color:var(--muted);font-weight:400}
.xp ul{margin:12px 0 0;padding-left:18px;color:#b8bbc6}
.xp li{margin:4px 0}
.xp li::marker{color:var(--accent)}

/* Projects */
.filters{display:flex;flex-wrap:wrap;gap:8px;margin:-8px 0 28px}
.filters button{font:inherit;font-size:14px;font-weight:500;color:var(--muted);background:rgba(12,13,16,.6);border:1px solid var(--line);border-radius:999px;padding:7px 16px;cursor:pointer;transition:color .2s,border-color .2s,background .2s}
.filters button span{opacity:.6;margin-left:4px;font-size:12px}
.filters button:hover{color:var(--text);border-color:rgba(255,255,255,.25)}
.filters button.is-active{color:#fff;background:var(--accent);border-color:var(--accent)}
.filters button.is-active span{opacity:.85}
.projects{display:grid;grid-template-columns:repeat(3,1fr);gap:32px 28px}
.project{display:flex;flex-direction:column;animation:fadeUp .45s ease both}
@keyframes fadeUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.project__media{position:relative;display:block;aspect-ratio:16/9;border-radius:14px;overflow:hidden;background:#15161a;box-shadow:0 12px 30px -12px rgba(0,0,0,.7);transition:transform .3s ease,box-shadow .3s ease}
.project:hover .project__media{transform:translateY(-4px);box-shadow:0 20px 40px -14px rgba(59,158,255,.35)}
.project__media img,.project__media iframe{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;border:0;transition:opacity .3s}
.project__media iframe{width:118%;height:118%;left:-9%;top:-9%;pointer-events:none}
.project__media img.is-hidden{opacity:0}
.project__tech{position:absolute;left:10px;bottom:10px;padding:3px 10px;border-radius:999px;font-size:12px;font-weight:500;background:rgba(12,13,16,.78);backdrop-filter:blur(6px);transition:opacity .2s}
.project:hover .project__tech{opacity:0}
.project__body{display:flex;flex-direction:column;flex:1;padding-top:14px}
.project__title{margin:0;font-size:18px;font-weight:600}
.project__year{margin:2px 0 0;font-size:13px;color:var(--muted)}
.project__desc{margin:8px 0 0;font-size:14.5px;color:#a9acb8;flex:1}
.project__links{display:flex;flex-wrap:wrap;gap:14px;margin-top:12px;font-size:14px;font-weight:500}
.project__links a{color:var(--accent)}
.project__links a:hover{color:var(--accent-hover);text-decoration:underline}
.projects__more{display:flex;justify-content:center;margin-top:36px}
.projects__more .btn{font:inherit;font-weight:600;font-size:14px;color:var(--text);background:rgba(12,13,16,.6);cursor:pointer;padding:10px 22px}

/* About band */
.band{background:var(--band);border-top:1px solid var(--line);border-bottom:1px solid var(--line);margin-top:56px}
.about{display:grid;grid-template-columns:1.1fr 1fr;gap:56px;padding-top:72px;padding-bottom:72px}
.about__title{margin:0 0 18px;font-size:34px;font-weight:700}
.about p{color:#b8bbc6;margin:0 0 16px}
.about .about__lead{color:var(--text);font-size:18px}
.about .btn{margin-top:12px}
.about__side{border-left:1px solid var(--line);padding-left:48px}
.about__sub{margin:0 0 14px;font-size:13px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:var(--muted)}
.about__sub:not(:first-child){margin-top:32px}
.skills{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:0;padding:0}
.skills li{padding:7px 14px;border-radius:8px;background:rgba(255,255,255,.04);border:1px solid var(--line);font-size:14px;font-weight:500}
.edu{list-style:none;margin:0;padding:0;display:grid;gap:16px}
.edu li{display:flex;flex-direction:column;padding-left:14px;border-left:2px solid var(--line)}
.edu strong{color:var(--text)}
.edu__degree{color:#c4c7d4}
.edu__years{color:var(--muted);font-size:.9em}
.edu__note{color:var(--muted);font-size:.9em;margin-top:4px}

/* Contact */
.contact{text-align:center;padding-top:96px;padding-bottom:64px}
.contact h2{margin:0 0 12px;font-size:34px;font-weight:700}
.contact p{margin:0;color:#b8bbc6}
.contact__links{display:flex;justify-content:center;flex-wrap:wrap;gap:12px;margin-top:26px}
.contact__links a{display:inline-flex;align-items:center;gap:8px;padding:10px 18px;border-radius:999px;border:1px solid var(--line);background:rgba(12,13,16,.6);font-weight:500;font-size:15px;transition:border-color .2s,color .2s}
.contact__links a:hover{border-color:var(--accent);color:var(--accent)}
.contact__links svg{width:18px;height:18px}

.footer{padding-top:24px;padding-bottom:32px;text-align:center;font-size:13px;color:var(--muted)}

/* Responsive */
@media (max-width:900px){
  .projects{grid-template-columns:repeat(2,1fr)}
  .about{grid-template-columns:1fr;gap:40px}
  .about__side{border-left:0;padding-left:0}
}
@media (max-width:720px){
  .nav__inner{gap:10px}
  .nav__cv{margin-left:auto}
  .nav__toggle{display:block}
  .nav__links{position:absolute;top:64px;left:0;right:0;flex-direction:column;gap:0;margin:0;padding:8px 24px 16px;background:rgba(12,13,16,.96);border-bottom:1px solid var(--line);font-size:16px;transform:translateY(-8px);opacity:0;pointer-events:none;transition:opacity .2s,transform .2s}
  .nav.is-open .nav__links{opacity:1;transform:none;pointer-events:auto}
  .nav__links a{padding:12px 0;border-bottom:1px solid var(--line);color:var(--text)}
  .nav__links a:last-child{border-bottom:0}
  .hero{grid-template-columns:1fr;text-align:center;justify-items:center;gap:24px;min-height:auto;padding-top:120px}
  .hero__avatar{width:140px;height:140px}
  .hero__blurb{margin-left:auto;margin-right:auto}
  .hero__actions{justify-content:center}
  .xp__item{grid-template-columns:1fr;gap:8px}
  .xp__when{flex-direction:row;align-items:center}
}
@media (max-width:560px){
  .projects{grid-template-columns:1fr}
  .nav__name{font-size:15px}
  .section{padding-top:40px;padding-bottom:40px}
  .hero{padding-top:100px}
  .hero__role{font-size:16px}
  .hero__status{display:block;font-size:13px}
  .hero__status .dot{display:inline-block;vertical-align:middle;margin:-2px 6px 0 0}
  .hero__actions .btn--primary{width:100%;justify-content:center}
  .about{padding-top:56px;padding-bottom:56px}
  .about__title,.contact h2{font-size:28px}
  .contact{padding-top:72px}
  .filters{flex-wrap:nowrap;overflow-x:auto;margin-left:-24px;margin-right:-24px;padding:0 24px 4px;scrollbar-width:none}
  .filters::-webkit-scrollbar{display:none}
  .filters button{flex:none}
}
@media (max-width:380px){
  .nav__cv{display:none}
  .nav__toggle{margin-left:auto}
}
@media (hover:none){
  .project:hover .project__media{transform:none}
  .project:hover .project__tech{opacity:1}
}

/* ================= RETRO THEME ================= */
:root{
  --bg:#0a0a14;
  --band:#12122a;
  --line:#2a2a55;
  --text:#e9f5e1;
  --muted:#8f9bb8;
  --accent:#39ff88;
  --accent-hover:#7dffb0;
  --amber:#ffc400;
  --pink:#ff3ea5;
  --pixel:'Press Start 2P',monospace;
  --font:'VT323',ui-monospace,monospace;
}
body{font-size:22px;line-height:1.35;letter-spacing:.3px}
/* CRT scanlines + vignette */
body::after{content:"";position:fixed;inset:0;z-index:20;pointer-events:none;
  background:repeating-linear-gradient(to bottom,rgba(0,0,0,0) 0 2px,rgba(0,0,0,.22) 2px 3px),
             radial-gradient(ellipse at center,transparent 60%,rgba(0,0,0,.55) 100%)}
h1,h2,h3,.nav__name,.btn,.section-title,.about__sub,.xp__now,.filters button,.project__tech{font-family:var(--pixel);font-weight:400;letter-spacing:0}
.nav__name{font-size:12px;color:var(--amber);text-shadow:2px 2px 0 #7a3b00}
.nav__links{font-size:20px}
.nav.is-scrolled{background:rgba(10,10,20,.92);border-bottom:3px solid var(--line)}
.btn{border-radius:0;font-size:11px;padding:14px 18px;box-shadow:4px 4px 0 #000;transition:transform .08s,box-shadow .08s}
.btn:hover{transform:translate(-1px,-1px);box-shadow:5px 5px 0 #000}
.btn:active{transform:translate(4px,4px);box-shadow:0 0 0 #000}
.btn--primary{background:var(--accent);color:#0a0a14}
.btn--primary:hover{background:var(--accent-hover)}
.btn--outline{border:3px solid var(--accent);color:var(--accent);background:transparent}
.btn--sm{padding:9px 12px;font-size:10px}
.icon-btn{border-radius:0;border:3px solid var(--line);box-shadow:3px 3px 0 #000;color:var(--text)}
.icon-btn:hover{border-color:var(--amber);color:var(--amber)}
.hero__avatar{border-radius:0;border:4px solid var(--accent);box-shadow:8px 8px 0 #000,0 0 0 4px var(--bg),0 0 0 8px var(--pink)}
.hero__status{font-size:20px;color:var(--amber)}
.dot{border-radius:0;background:var(--accent);animation:blink 1s steps(2) infinite}
@keyframes blink{50%{opacity:0}}
.hero__name{font-size:clamp(22px,3.6vw,40px);line-height:1.35;color:#fff;text-shadow:4px 4px 0 var(--pink),8px 8px 0 #000}
.hero__role{font-size:24px;color:var(--accent)}
.hero__role::before{content:"> "}
.hero__role::after{content:"_";animation:blink 1s steps(2) infinite}
.hero__blurb{color:#c9d3e8;font-size:22px}
.section-title{font-size:14px;color:var(--amber);border-left:6px solid var(--amber);padding-left:14px}
.section-title::before{content:"▶ "}
.xp__item{border-top:3px dashed var(--line)}
.xp__item:last-child{border-bottom:3px dashed var(--line)}
.xp__when{font-size:20px}
.xp__now{font-size:9px;border-radius:0;border:2px solid var(--accent);color:var(--accent);padding:5px 8px}
.xp__role{font-size:15px;line-height:1.5;color:#fff}
.xp__company{color:var(--amber);font-size:21px}
.xp ul{color:#c9d3e8;list-style:none;padding-left:0}
.xp li::before{content:"■ ";color:var(--pink)}
.filters button{border-radius:0;font-size:10px;border:3px solid var(--line);padding:10px 12px;box-shadow:3px 3px 0 #000}
.filters button span{font-size:9px}
.filters button.is-active{background:var(--amber);border-color:var(--amber);color:#0a0a14}
.project__media{border-radius:0;border:4px solid #fff;box-shadow:6px 6px 0 #000}
.project:hover .project__media{transform:translate(-2px,-2px);box-shadow:8px 8px 0 var(--pink)}
.project__media img{image-rendering:pixelated}
.project__tech{border-radius:0;font-size:8px;padding:6px 8px;background:#000;color:var(--accent)}
.project__title{font-size:12px;line-height:1.6;color:#fff;margin-top:6px}
.project__year{font-size:19px;color:var(--amber)}
.project__desc{font-size:20px;color:#c9d3e8;line-height:1.25}
.project__links{font-size:20px}
.project__links a{color:var(--accent)}
.project__links a::before{content:"[";color:var(--muted)}
.project__links a::after{content:"]";color:var(--muted)}
.projects__more .btn{color:var(--accent)}
.band{border-top:4px solid var(--pink);border-bottom:4px solid var(--pink);background:
  repeating-linear-gradient(90deg,rgba(255,255,255,.02) 0 2px,transparent 2px 24px),var(--band)}
.about__title,.contact h2{font-size:24px;color:var(--amber);text-shadow:3px 3px 0 #7a3b00}
.about__lead{font-size:24px!important}
.about p{color:#c9d3e8}
.about__side{border-left:3px dashed var(--line)}
.about__sub{font-size:10px;color:var(--pink)}
.edu li{border-left:3px solid var(--accent)}
.edu__years{color:var(--amber)}
.skills li{border-radius:0;border:2px solid var(--accent);color:var(--accent);background:rgba(57,255,136,.06);font-size:20px;padding:4px 10px}
.contact__links a{border-radius:0;border:3px solid var(--line);box-shadow:3px 3px 0 #000;font-size:20px}
.contact__links a:hover{border-color:var(--accent)}
.footer{font-size:18px}
.footer::before{content:"GAME OVER? PRESS START  ";color:var(--pink)}
.nav__toggle{border-radius:0;border:3px solid var(--line)}
.nav__toggle span{border-radius:0;height:3px;background:var(--accent)}
@media (max-width:720px){
  .nav__name{font-size:11px;line-height:1.5}
  .nav__links a{font-size:22px}
  .nav__toggle span{left:10px;right:10px}
}
@media (max-width:560px){
  .nav__cv{display:none}
  .nav__toggle{margin-left:auto}
}
@media (max-width:560px){
  .hero__name{font-size:22px}
  .hero__role{font-size:20px}
  .about__title,.contact h2{font-size:18px}
  .footer::before{content:"PRESS START  "}
}
@media (prefers-reduced-motion:reduce){
  html{scroll-behavior:auto}
  .reveal{opacity:1;transform:none;transition:none}
}
`}</style>
  );
}
