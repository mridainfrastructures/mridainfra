"use client";

import React, { useEffect, useRef } from "react";

type Vec3 = [number, number, number];

type Projected = {
  x: number;
  y: number;
  z: number;
};

type EdgeDef = {
  a: Vec3;
  b: Vec3;
  start: number;
  end: number;
  weight?: number;
  overshoot?: number;
  dashed?: boolean;
};

type SolidFace = {
  pts: Vec3[];
  fill: string;
  stroke: string;
  strokeWidth?: number;
  cullBack?: boolean;
  /** Render crisp detail strokes over this face once opaque */
  detailLines?: [Vec3, Vec3][];
};

type SolidLayer = {
  layer: number;
  phaseStart: number;
  phaseEnd: number;
  faces: SolidFace[];
};

function boxEdges(
  min: Vec3,
  max: Vec3,
  start: number,
  end: number,
  weight = 1.0,
  overshoot = 4
): EdgeDef[] {
  const [x0, y0, z0] = min;
  const [x1, y1, z1] = max;
  const v: Vec3[] = [
    [x0, y0, z0],
    [x1, y0, z0],
    [x1, y0, z1],
    [x0, y0, z1],
    [x0, y1, z0],
    [x1, y1, z0],
    [x1, y1, z1],
    [x0, y1, z1],
  ];
  const pairs: [number, number][] = [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 0],
    [0, 4],
    [1, 5],
    [2, 6],
    [3, 7],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 4],
  ];
  const span = Math.max(0.01, end - start);
  return pairs.map(([i, j], idx) => {
    const s = start + (idx / pairs.length) * span * 0.72;
    return {
      a: v[i],
      b: v[j],
      start: s,
      end: Math.min(end, s + span * 0.34),
      weight,
      overshoot,
    };
  });
}

function rectEdges(
  pts: [Vec3, Vec3, Vec3, Vec3],
  start: number,
  end: number,
  weight = 0.95,
  overshoot = 2
): EdgeDef[] {
  const span = Math.max(0.01, end - start);
  return [0, 1, 2, 3].map((i) => {
    const s = start + (i / 4) * span * 0.65;
    return {
      a: pts[i],
      b: pts[(i + 1) % 4],
      start: s,
      end: Math.min(end, s + span * 0.42),
      weight,
      overshoot,
    };
  });
}

// Consistently outward-wound (CCW) box faces for 2D screen back-face culling
function solidBoxFaces(
  min: Vec3,
  max: Vec3,
  shades: {
    top: string;
    front: string;
    left: string;
    right: string;
    back?: string;
  },
  stroke = "#18181B",
  strokeWidth = 1.15
): SolidFace[] {
  const [x0, y0, z0] = min;
  const [x1, y1, z1] = max;
  return [
    // Front (+Z)
    {
      pts: [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
      fill: shades.front,
      stroke,
      strokeWidth,
      cullBack: true,
    },
    // Right (+X)
    {
      pts: [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]],
      fill: shades.right,
      stroke,
      strokeWidth,
      cullBack: true,
    },
    // Left (-X)
    {
      pts: [[x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0]],
      fill: shades.left,
      stroke,
      strokeWidth,
      cullBack: true,
    },
    // Back (-Z)
    {
      pts: [[x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0]],
      fill: shades.back ?? shades.left,
      stroke,
      strokeWidth,
      cullBack: true,
    },
    // Top (+Y)
    {
      pts: [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]],
      fill: shades.top,
      stroke,
      strokeWidth,
      cullBack: true,
    },
  ];
}

// ── PHASE 1..3: ARCHITECTURAL GRAPHITE CONSTRUCTION WIREFRAME (0.00 -> 0.56) ───────────
const PLOT_EDGES: EdgeDef[] = (() => {
  const edges: EdgeDef[] = [];
  for (let i = -3; i <= 3; i++) {
    const t = 0.01 + ((i + 3) / 6) * 0.07;
    edges.push({
      a: [i * 1.25, 0, -2.9],
      b: [i * 1.25, 0, 3.1],
      start: t,
      end: t + 0.035,
      weight: 0.65,
      dashed: true,
    });
    edges.push({
      a: [-4.0, 0, i * 0.95],
      b: [4.0, 0, i * 0.95],
      start: t + 0.01,
      end: t + 0.04,
      weight: 0.65,
      dashed: true,
    });
  }
  edges.push(
    { a: [-3.9, 0.01, -2.4], b: [3.9, 0.01, -2.4], start: 0.04, end: 0.095, weight: 0.9, overshoot: 8 },
    { a: [3.9, 0.01, -2.4], b: [3.9, 0.01, 2.75], start: 0.055, end: 0.11, weight: 0.9, overshoot: 8 },
    { a: [3.9, 0.01, 2.75], b: [-3.9, 0.01, 2.75], start: 0.07, end: 0.125, weight: 0.9, overshoot: 8 },
    { a: [-3.9, 0.01, 2.75], b: [-3.9, 0.01, -2.4], start: 0.085, end: 0.135, weight: 0.9, overshoot: 8 },
    // Front entrance garden walkway
    { a: [-0.85, 0.01, 1.95], b: [-0.85, 0.01, 2.75], start: 0.1, end: 0.14, weight: 0.85 },
    { a: [0.35, 0.01, 1.95], b: [0.35, 0.01, 2.75], start: 0.11, end: 0.145, weight: 0.85 },
  );
  return edges;
})();

const GROUND_WIRE_EDGES: EdgeDef[] = [
  // Main stone foundation plinth
  ...boxEdges([-3.25, 0.0, -1.85], [3.25, 0.24, 1.85], 0.14, 0.21, 1.05, 6),
  // Front terrace entry steps
  ...boxEdges([-0.95, 0.0, 1.85], [0.45, 0.08, 2.3], 0.18, 0.23, 0.9, 3),
  ...boxEdges([-0.95, 0.08, 1.85], [0.45, 0.16, 2.08], 0.2, 0.24, 0.9, 3),
  // Left/Center 2-story villa ground volume
  ...boxEdges([-2.95, 0.24, -1.55], [0.9, 1.48, 0.85], 0.21, 0.3, 1.15, 5),
  // Right living wing
  ...boxEdges([0.9, 0.24, -1.25], [2.95, 1.48, 1.2], 0.24, 0.33, 1.1, 5),
  // Porch canopy + columns
  { a: [-1.1, 0.24, 1.48], b: [-1.1, 1.42, 1.48], start: 0.28, end: 0.34, weight: 1.1, overshoot: 3 },
  { a: [0.6, 0.24, 1.48], b: [0.6, 1.42, 1.48], start: 0.29, end: 0.35, weight: 1.1, overshoot: 3 },
  ...boxEdges([-1.28, 1.38, 0.85], [0.78, 1.52, 1.6], 0.3, 0.36, 1.05, 4),
];

const UPPER_WIRE_EDGES: EdgeDef[] = [
  // Upper floor master suite
  ...boxEdges([-2.95, 1.48, -1.55], [0.9, 2.58, 0.85], 0.34, 0.43, 1.15, 5),
  // Main pitched gable roof
  { a: [-3.22, 2.56, -1.82], b: [1.12, 2.56, -1.82], start: 0.41, end: 0.47, weight: 1.2, overshoot: 6 },
  { a: [-3.22, 2.56, 1.12], b: [1.12, 2.56, 1.12], start: 0.42, end: 0.48, weight: 1.2, overshoot: 6 },
  { a: [-3.22, 3.36, -0.35], b: [1.12, 3.36, -0.35], start: 0.43, end: 0.5, weight: 1.3, overshoot: 7 },
  { a: [-3.22, 2.56, -1.82], b: [-3.22, 3.36, -0.35], start: 0.44, end: 0.51, weight: 1.15, overshoot: 3 },
  { a: [-3.22, 2.56, 1.12], b: [-3.22, 3.36, -0.35], start: 0.45, end: 0.52, weight: 1.15, overshoot: 3 },
  { a: [1.12, 2.56, -1.82], b: [1.12, 3.36, -0.35], start: 0.46, end: 0.52, weight: 1.15, overshoot: 3 },
  { a: [1.12, 2.56, 1.12], b: [1.12, 3.36, -0.35], start: 0.47, end: 0.53, weight: 1.15, overshoot: 3 },
  // Chimney
  ...boxEdges([-2.25, 2.7, -1.15], [-1.8, 3.58, -0.75], 0.48, 0.54, 1.0, 3),
  // Right living wing pitched hip roof
  { a: [0.9, 1.48, -1.48], b: [3.18, 1.48, -1.48], start: 0.45, end: 0.51, weight: 1.1, overshoot: 5 },
  { a: [0.9, 1.48, 1.42], b: [3.18, 1.48, 1.42], start: 0.46, end: 0.52, weight: 1.1, overshoot: 5 },
  { a: [3.18, 1.48, -1.48], b: [3.18, 1.48, 1.42], start: 0.47, end: 0.53, weight: 1.1, overshoot: 5 },
  { a: [0.9, 2.02, -0.03], b: [2.65, 2.02, -0.03], start: 0.48, end: 0.54, weight: 1.15, overshoot: 4 },
  { a: [3.18, 1.48, -1.48], b: [2.65, 2.02, -0.03], start: 0.49, end: 0.55, weight: 1.1, overshoot: 2 },
  { a: [3.18, 1.48, 1.42], b: [2.65, 2.02, -0.03], start: 0.5, end: 0.56, weight: 1.1, overshoot: 2 },
  // Doors & windows preview strokes
  ...rectEdges([[-0.6, 0.24, 0.86], [0.1, 0.24, 0.86], [0.1, 1.26, 0.86], [-0.6, 1.26, 0.86]], 0.5, 0.55, 1.0, 2),
  ...rectEdges([[-2.55, 0.42, 0.86], [-1.35, 0.42, 0.86], [-1.35, 1.28, 0.86], [-2.55, 1.28, 0.86]], 0.51, 0.56, 1.0, 2),
  ...rectEdges([[1.2, 0.24, 1.21], [2.65, 0.24, 1.21], [2.65, 1.32, 1.21], [1.2, 1.32, 1.21]], 0.52, 0.57, 1.0, 2),
];

const WIREFRAME_EDGES: EdgeDef[] = [
  ...PLOT_EDGES,
  ...GROUND_WIRE_EDGES,
  ...UPPER_WIRE_EDGES,
];

// ── PHASE 4: LAYERED SOLID MONOCHROME VILLA SURFACES (0.52 -> 0.86, HIDDEN-LINE REMOVAL) ─
const SOLID_VILLA_LAYERS: SolidLayer[] = [
  // Layer 0: Plinth & Front Terrace Steps
  {
    layer: 0,
    phaseStart: 0.52,
    phaseEnd: 0.62,
    faces: [
      ...solidBoxFaces(
        [-3.25, 0.0, -1.85],
        [3.25, 0.24, 1.85],
        { top: "#F4F4F5", front: "#E4E4E7", left: "#D4D4D8", right: "#D4D4D8" },
        "#27272A",
        1.1
      ),
      ...solidBoxFaces(
        [-0.95, 0.0, 1.85],
        [0.45, 0.08, 2.3],
        { top: "#FAFAFA", front: "#D4D4D8", left: "#D4D4D8", right: "#D4D4D8" },
        "#27272A",
        1.0
      ),
      ...solidBoxFaces(
        [-0.95, 0.08, 1.85],
        [0.45, 0.16, 2.08],
        { top: "#FAFAFA", front: "#E4E4E7", left: "#D4D4D8", right: "#D4D4D8" },
        "#27272A",
        1.0
      ),
    ],
  },
  // Layer 1: Ground Floor Main House + Living Wing + Windows & Doors
  {
    layer: 1,
    phaseStart: 0.55,
    phaseEnd: 0.68,
    faces: [
      // Right single-story living pavilion
      ...solidBoxFaces(
        [0.9, 0.24, -1.25],
        [2.95, 1.48, 1.2],
        { top: "#FFFFFF", front: "#FFFFFF", left: "#E4E4E7", right: "#EBEBED" },
        "#18181B",
        1.2
      ),
      // Left & Center 2-story villa ground floor
      ...solidBoxFaces(
        [-2.95, 0.24, -1.55],
        [0.9, 1.48, 0.85],
        { top: "#FFFFFF", front: "#FFFFFF", left: "#E4E4E7", right: "#F1F1F3" },
        "#18181B",
        1.2
      ),
      // Right pavilion floor-to-ceiling sliding glass door panel
      {
        pts: [[1.2, 0.24, 1.205], [2.65, 0.24, 1.205], [2.65, 1.32, 1.205], [1.2, 1.32, 1.205]],
        fill: "#E4E4E7",
        stroke: "#18181B",
        strokeWidth: 1.15,
        cullBack: true,
        detailLines: [
          [[1.56, 0.24, 1.208], [1.56, 1.32, 1.208]],
          [[1.92, 0.24, 1.208], [1.92, 1.32, 1.208]],
          [[2.28, 0.24, 1.208], [2.28, 1.32, 1.208]],
          // Subtle glass reflection diagonal lines
          [[1.3, 0.45, 1.208], [1.5, 0.95, 1.208]],
          [[2.0, 0.5, 1.208], [2.2, 1.0, 1.208]],
        ],
      },
      // Ground-floor left triple living room window
      {
        pts: [[-2.55, 0.42, 0.855], [-1.35, 0.42, 0.855], [-1.35, 1.28, 0.855], [-2.55, 1.28, 0.855]],
        fill: "#E4E4E7",
        stroke: "#18181B",
        strokeWidth: 1.15,
        cullBack: true,
        detailLines: [
          [[-2.15, 0.42, 0.858], [-2.15, 1.28, 0.858]],
          [[-1.75, 0.42, 0.858], [-1.75, 1.28, 0.858]],
          [[-2.42, 0.58, 0.858], [-2.22, 1.02, 0.858]],
        ],
      },
      // Grand Double Front Entrance Door
      {
        pts: [[-0.6, 0.24, 0.855], [0.1, 0.24, 0.855], [0.1, 1.26, 0.855], [-0.6, 1.26, 0.855]],
        fill: "#D4D4D8",
        stroke: "#18181B",
        strokeWidth: 1.2,
        cullBack: true,
        detailLines: [
          [[-0.25, 0.24, 0.858], [-0.25, 1.26, 0.858]],
          [[-0.33, 0.7, 0.858], [-0.33, 0.86, 0.858]],
          [[-0.17, 0.7, 0.858], [-0.17, 0.86, 0.858]],
        ],
      },
    ],
  },
  // Layer 2: Entrance Porch Pillars & Canopy + Upper Floor Suite & Balcony
  {
    layer: 2,
    phaseStart: 0.58,
    phaseEnd: 0.72,
    faces: [
      // Left & Right front porch slender square columns
      ...solidBoxFaces(
        [-1.16, 0.24, 1.42],
        [-1.04, 1.38, 1.54],
        { top: "#FFFFFF", front: "#FAFAFA", left: "#D4D4D8", right: "#E4E4E7" },
        "#18181B",
        1.0
      ),
      ...solidBoxFaces(
        [0.54, 0.24, 1.42],
        [0.66, 1.38, 1.54],
        { top: "#FFFFFF", front: "#FAFAFA", left: "#D4D4D8", right: "#E4E4E7" },
        "#18181B",
        1.0
      ),
      // Entrance portico slab canopy
      ...solidBoxFaces(
        [-1.28, 1.38, 0.85],
        [0.78, 1.52, 1.6],
        { top: "#F4F4F5", front: "#E4E4E7", left: "#D4D4D8", right: "#D4D4D8" },
        "#18181B",
        1.15
      ),
      // Upper floor master suite box
      ...solidBoxFaces(
        [-2.95, 1.48, -1.55],
        [0.9, 2.58, 0.85],
        { top: "#FFFFFF", front: "#FFFFFF", left: "#E4E4E7", right: "#EFEFF1" },
        "#18181B",
        1.2
      ),
      // Upper floor master wide window
      {
        pts: [[-2.48, 1.66, 0.855], [-1.18, 1.66, 0.855], [-1.18, 2.36, 0.855], [-2.48, 2.36, 0.855]],
        fill: "#E4E4E7",
        stroke: "#18181B",
        strokeWidth: 1.15,
        cullBack: true,
        detailLines: [
          [[-1.83, 1.66, 0.858], [-1.83, 2.36, 0.858]],
          [[-2.32, 1.82, 0.858], [-2.12, 2.18, 0.858]],
        ],
      },
      // Upper floor balcony French door over portico
      {
        pts: [[-0.55, 1.52, 0.855], [0.55, 1.52, 0.855], [0.55, 2.36, 0.855], [-0.55, 2.36, 0.855]],
        fill: "#E4E4E7",
        stroke: "#18181B",
        strokeWidth: 1.15,
        cullBack: true,
        detailLines: [
          [[0.0, 1.52, 0.858], [0.0, 2.36, 0.858]],
        ],
      },
      // Right-wing gable wall window (+X)
      {
        pts: [[0.905, 1.68, 0.25], [0.905, 1.68, -0.95], [0.905, 2.32, -0.95], [0.905, 2.32, 0.25]],
        fill: "#D4D4D8",
        stroke: "#18181B",
        strokeWidth: 1.05,
        cullBack: true,
        detailLines: [
          [[0.908, 1.68, -0.35], [0.908, 2.32, -0.35]],
        ],
      },
      // Portico balcony railing front posts
      {
        pts: [[-1.24, 1.52, 1.56], [0.74, 1.52, 1.56], [0.74, 1.84, 1.56], [-1.24, 1.84, 1.56]],
        fill: "rgba(255, 255, 255, 0.45)",
        stroke: "#27272A",
        strokeWidth: 1.0,
        detailLines: [
          [[-0.75, 1.52, 1.56], [-0.75, 1.84, 1.56]],
          [[-0.25, 1.52, 1.56], [-0.25, 1.84, 1.56]],
          [[0.25, 1.52, 1.56], [0.25, 1.84, 1.56]],
        ],
      },
    ],
  },
  // Layer 3: Pitched Roofs (Right Hip Roof + Main Gable Roof + Chimney seated cleanly on slope)
  {
    layer: 3,
    phaseStart: 0.62,
    phaseEnd: 0.78,
    faces: [
      // Right-wing Hip Roof triangles & slopes
      {
        pts: [[0.9, 1.48, -1.48], [3.18, 1.48, -1.48], [2.65, 2.02, -0.03], [0.9, 2.02, -0.03]],
        fill: "#E4E4E7",
        stroke: "#18181B",
        strokeWidth: 1.2,
        cullBack: true,
      },
      {
        pts: [[3.18, 1.48, 1.42], [3.18, 1.48, -1.48], [2.65, 2.02, -0.03]],
        fill: "#E4E4E7",
        stroke: "#18181B",
        strokeWidth: 1.2,
        cullBack: true,
      },
      {
        pts: [[0.9, 1.48, 1.42], [3.18, 1.48, 1.42], [2.65, 2.02, -0.03], [0.9, 2.02, -0.03]],
        fill: "#F4F4F5",
        stroke: "#18181B",
        strokeWidth: 1.25,
        cullBack: true,
        detailLines: [
          [[1.3, 1.48, 1.42], [1.26, 2.02, -0.03]],
          [[1.75, 1.48, 1.42], [1.7, 2.02, -0.03]],
          [[2.2, 1.48, 1.42], [2.15, 2.02, -0.03]],
          [[2.65, 1.48, 1.42], [2.6, 2.02, -0.03]],
        ],
      },
      // Chimney rising out of back roof slope (drawn before front main roof slope!)
      ...solidBoxFaces(
        [-2.25, 2.8, -1.15],
        [-1.8, 3.58, -0.75],
        { top: "#F4F4F5", front: "#FFFFFF", left: "#D4D4D8", right: "#E4E4E7" },
        "#18181B",
        1.1
      ),
      // Main Wing Left & Right Gable Triangles
      {
        pts: [[-2.95, 2.58, 0.85], [-2.95, 2.58, -1.55], [-2.95, 3.34, -0.35]],
        fill: "#E4E4E7",
        stroke: "#18181B",
        strokeWidth: 1.15,
        cullBack: true,
      },
      {
        pts: [[0.9, 2.58, -1.55], [0.9, 2.58, 0.85], [0.9, 3.34, -0.35]],
        fill: "#EFEFF1",
        stroke: "#18181B",
        strokeWidth: 1.15,
        cullBack: true,
      },
      // Back Gable Roof Slope (-Z)
      {
        pts: [[1.12, 2.56, -1.82], [-3.22, 2.56, -1.82], [-3.22, 3.36, -0.35], [1.12, 3.36, -0.35]],
        fill: "#E4E4E7",
        stroke: "#18181B",
        strokeWidth: 1.3,
        cullBack: true,
      },
      // Front Gable Roof Slope (+Z) with crisp standing-seam architectural lines
      {
        pts: [[-3.22, 2.56, 1.12], [1.12, 2.56, 1.12], [1.12, 3.36, -0.35], [-3.22, 3.36, -0.35]],
        fill: "#F4F4F5",
        stroke: "#18181B",
        strokeWidth: 1.35,
        cullBack: true,
        detailLines: [
          [[-2.7, 2.56, 1.12], [-2.7, 3.36, -0.35]],
          [[-2.1, 2.56, 1.12], [-2.1, 3.36, -0.35]],
          [[-1.5, 2.56, 1.12], [-1.5, 3.36, -0.35]],
          [[-0.9, 2.56, 1.12], [-0.9, 3.36, -0.35]],
          [[-0.3, 2.56, 1.12], [-0.3, 3.36, -0.35]],
          [[0.3, 2.56, 1.12], [0.3, 3.36, -0.35]],
          [[0.85, 2.56, 1.12], [0.85, 3.36, -0.35]],
        ],
      },
    ],
  },
];

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function easeInOut(t: number) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}

// Right-handed +Z-toward-viewer perspective projection
function projectPoint(
  [x, y, z]: Vec3,
  width: number,
  height: number,
  yawRad: number,
  pitchRad: number
): Projected {
  const cosY = Math.cos(yawRad);
  const sinY = Math.sin(yawRad);
  const rx = x * cosY - z * sinY;
  const rz1 = x * sinY + z * cosY;

  const cosP = Math.cos(pitchRad);
  const sinP = Math.sin(pitchRad);
  const ry = y * cosP - rz1 * sinP;
  const rz = y * sinP + rz1 * cosP;

  const camDist = 13.5;
  const perspective = camDist / Math.max(2, camDist - rz);
  const baseScale = Math.min(width * 0.098, height * 0.138);
  const scale = baseScale * perspective;

  const offsetX = width >= 768 ? width * 0.57 : width * 0.5;
  const offsetY = width >= 768 ? height * 0.67 : height * 0.6;

  return {
    x: offsetX + rx * scale,
    y: offsetY - (ry - 1.1) * scale,
    z: rz,
  };
}

function isFrontFacing(pts: Projected[]): boolean {
  if (pts.length < 3) return false;
  const a = pts[0];
  const b = pts[1];
  const c = pts[2];
  const cross = (b.x - a.x) * (c.y - a.y) - (b.y - a.y) * (c.x - a.x);
  return cross < -0.5;
}

function drawMonochromePencil(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-Math.PI / 4.2);
  ctx.globalAlpha = alpha;

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(10, -3.8);
  ctx.lineTo(10, 3.8);
  ctx.closePath();
  ctx.fillStyle = "#E4E4E7";
  ctx.fill();
  ctx.strokeStyle = "#52525B";
  ctx.lineWidth = 0.7;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(4.2, -1.6);
  ctx.lineTo(4.2, 1.6);
  ctx.closePath();
  ctx.fillStyle = "#18181B";
  ctx.fill();

  ctx.fillStyle = "#27272A";
  ctx.fillRect(10, -3.8, 34, 7.6);
  ctx.fillStyle = "#A1A1AA";
  ctx.fillRect(44, -3.8, 5.5, 7.6);

  ctx.restore();
}

function drawSketchedTree(
  ctx: CanvasRenderingContext2D,
  base: Projected,
  top: Projected,
  radius: number,
  drawProgress: number,
  alpha: number
) {
  if (drawProgress <= 0) return;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.strokeStyle = "#27272A";
  ctx.lineCap = "round";

  const trunkP = clamp01(drawProgress / 0.4);
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(base.x, base.y);
  ctx.lineTo(
    base.x + (top.x - base.x) * trunkP,
    base.y + (top.y - base.y) * trunkP
  );
  ctx.stroke();

  if (drawProgress > 0.35) {
    const canopyP = clamp01((drawProgress - 0.35) / 0.65);
    ctx.fillStyle = `rgba(244, 244, 245, ${0.9 * canopyP})`;
    ctx.strokeStyle = "#27272A";
    ctx.lineWidth = 1.0;

    ctx.beginPath();
    ctx.ellipse(top.x, top.y - radius * 0.25, radius, radius * 0.74, -0.15, 0, Math.PI * 2 * canopyP);
    if (canopyP > 0.85) ctx.fill();
    ctx.stroke();

    ctx.beginPath();
    ctx.ellipse(
      top.x + radius * 0.24,
      top.y - radius * 0.42,
      radius * 0.7,
      radius * 0.56,
      0.2,
      0,
      Math.PI * 2 * canopyP
    );
    if (canopyP > 0.85) ctx.fill();
    ctx.stroke();
  }
  ctx.restore();
}

export default function VillaSketchBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const CYCLE_MS = 15000;
    let rafId = 0;
    let lastDraw = 0;
    const startTime = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = window.innerWidth;
      const h = window.innerHeight;
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawScene = (now: number) => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      const elapsed = (now - startTime) % CYCLE_MS;
      const progress = reducedMotion ? 0.82 : elapsed / CYCLE_MS;

      let cycleOpacity = 1;
      if (progress > 0.9) {
        cycleOpacity = clamp01(1 - (progress - 0.9) / 0.1);
      } else if (progress < 0.03) {
        cycleOpacity = clamp01(progress / 0.03);
      }

      // Camera stays strictly on the front-left three-quarter angle (-31deg..-22deg)
      const orbitAngle = progress * Math.PI * 2;
      const yawRad = (-26 + Math.sin(orbitAngle) * 5) * (Math.PI / 180);
      const pitchRad = (15 + Math.cos(orbitAngle) * 2) * (Math.PI / 180);

      // Keep wireframe fainter once solid architectural planes render so zero X-ray clutter shows
      const solidBlend = clamp01((progress - 0.56) / 0.16);
      const wireBaseAlpha = (0.58 * (1 - solidBlend * 0.72)) * cycleOpacity;

      // 1. Phase 1..3: Progressive Construction Pencil Wireframe
      let activePencilTip: { x: number; y: number } | null = null;

      for (const edge of WIREFRAME_EDGES) {
        const raw = clamp01((progress - edge.start) / (edge.end - edge.start));
        if (raw <= 0) continue;

        const eased = easeInOut(raw);
        const p1 = projectPoint(edge.a, w, h, yawRad, pitchRad);
        const p2 = projectPoint(edge.b, w, h, yawRad, pitchRad);

        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        const len = Math.hypot(dx, dy) || 1;
        const ux = dx / len;
        const uy = dy / len;

        const endX = p1.x + dx * eased;
        const endY = p1.y + dy * eased;

        if (raw > 0.02 && raw < 0.99) {
          activePencilTip = { x: endX, y: endY };
        }

        // Keep plot ground guidelines gently visible underneath the finished villa
        const isGroundPlot = edge.dashed || edge.a[1] <= 0.02 && edge.b[1] <= 0.02;
        const edgeAlpha = isGroundPlot ? 0.34 * cycleOpacity : wireBaseAlpha * 0.9;
        if (edgeAlpha < 0.02) continue;

        ctx.save();
        ctx.globalAlpha = edge.dashed ? edgeAlpha * 0.65 : edgeAlpha;
        ctx.strokeStyle = edge.dashed ? "#71717A" : "#27272A";
        ctx.lineWidth = edge.weight ?? 1.0;
        ctx.lineCap = "round";
        if (edge.dashed) ctx.setLineDash([4, 5]);

        const ext =
          edge.overshoot && raw > 0.96
            ? edge.overshoot * ((raw - 0.96) / 0.04)
            : 0;

        ctx.beginPath();
        ctx.moveTo(p1.x - ux * ext * 0.5, p1.y - uy * ext * 0.5);
        ctx.lineTo(endX + ux * ext, endY + uy * ext);
        ctx.stroke();
        ctx.restore();
      }

      // 2. Phase 4 (0.52 -> 0.90): Opaque Solid Monochrome Architectural Villa (Hidden-Surface Removal!)
      if (progress >= 0.52) {
        for (const layerGroup of SOLID_VILLA_LAYERS) {
          const layerAlpha = clamp01(
            (progress - layerGroup.phaseStart) /
              (layerGroup.phaseEnd - layerGroup.phaseStart)
          );
          if (layerAlpha <= 0) continue;

          // Back-to-front sort within each architectural layer using +Z depth (smallest Z first)
          const sortedFaces = layerGroup.faces
            .map((face) => {
              const pts = face.pts.map((p) =>
                projectPoint(p, w, h, yawRad, pitchRad)
              );
              const avgZ = pts.reduce((s, pt) => s + pt.z, 0) / pts.length;
              return { face, pts, avgZ };
            })
            .filter(({ face, pts }) => !face.cullBack || isFrontFacing(pts))
            .sort((a, b) => a.avgZ - b.avgZ);

          const groupAlpha = easeInOut(layerAlpha) * cycleOpacity;

          for (const { face, pts } of sortedFaces) {
            ctx.save();
            ctx.globalAlpha = groupAlpha;
            ctx.beginPath();
            ctx.moveTo(pts[0].x, pts[0].y);
            for (let k = 1; k < pts.length; k++) ctx.lineTo(pts[k].x, pts[k].y);
            ctx.closePath();

            ctx.fillStyle = face.fill;
            ctx.fill();

            ctx.strokeStyle = face.stroke;
            ctx.lineWidth = face.strokeWidth ?? 1.15;
            ctx.lineJoin = "round";
            ctx.stroke();

            if (face.detailLines) {
              ctx.lineWidth = 0.85;
              ctx.strokeStyle = "#3F3F46";
              for (const [dA, dB] of face.detailLines) {
                const dpA = projectPoint(dA, w, h, yawRad, pitchRad);
                const dpB = projectPoint(dB, w, h, yawRad, pitchRad);
                ctx.beginPath();
                ctx.moveTo(dpA.x, dpA.y);
                ctx.lineTo(dpB.x, dpB.y);
                ctx.stroke();
              }
            }
            ctx.restore();
          }
        }
      }

      // 3. Monochrome Sketched Courtyard Villa Trees (left & right lawn flanks)
      if (progress >= 0.64) {
        const treeScale = Math.min(w, h) * 0.04;
        drawSketchedTree(
          ctx,
          projectPoint([-3.45, 0.0, 1.45], w, h, yawRad, pitchRad),
          projectPoint([-3.45, 1.35, 1.45], w, h, yawRad, pitchRad),
          treeScale,
          clamp01((progress - 0.64) / 0.14),
          0.62 * cycleOpacity
        );
        drawSketchedTree(
          ctx,
          projectPoint([3.4, 0.0, 1.35], w, h, yawRad, pitchRad),
          projectPoint([3.4, 1.08, 1.35], w, h, yawRad, pitchRad),
          treeScale * 0.8,
          clamp01((progress - 0.68) / 0.14),
          0.62 * cycleOpacity
        );
      }

      // 4. Monochrome Graphite Pencil Nib during Sketching phase
      if (activePencilTip && !reducedMotion && progress < 0.6) {
        drawMonochromePencil(
          ctx,
          activePencilTip.x,
          activePencilTip.y,
          Math.min(0.85, cycleOpacity)
        );
      }
    };

    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (document.hidden) return;
      if (now - lastDraw < 32) return;
      lastDraw = now;
      drawScene(now);
    };

    drawScene(performance.now());
    if (!reducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      style={{
        backgroundColor: "#FFFFFF",
        backgroundImage:
          "linear-gradient(to right, rgba(17,17,20,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(17,17,20,0.028) 1px, transparent 1px)",
        backgroundSize: "48px 48px",
      }}
    >
      <canvas ref={canvasRef} className="block h-full w-full opacity-[0.62]" />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 63% 50%, rgba(255,255,255,0) 30%, rgba(255,255,255,0.62) 86%)",
        }}
      />
    </div>
  );
}
