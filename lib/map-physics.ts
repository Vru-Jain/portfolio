/**
 * The hero map's physics, kept pure so it can be tested without WebGL.
 *
 * Every body is anchored to its home by a spring, and every node is joined to
 * the ideas it carries by a spring whose rest length is its home distance, so
 * the rest state is exactly the designed layout. Focusing an idea shortens
 * and stiffens that idea's springs and loosens its nodes' anchors: the work
 * that carries the idea gathers around it, which is what the map means.
 */

export type Vec = { x: number; y: number; z: number };
export type Body = { id: string; kind: "idea" | "node"; home: Vec; p: Vec; v: Vec; mass: number };
type Spring = { a: number; b: number; rest: number; idea: string };
export type Sim = { bodies: Body[]; springs: Spring[]; focus: string | null };

const K_HOME = { idea: 6, node: 1.4 };
const K_EDGE = 1.2;
const DAMPING = 4.5; // per second
const MIN_GAP = 0.55; // bodies closer than this repel
const K_REPEL = 30;

const len = (x: number, y: number, z: number) => Math.hypot(x, y, z) || 1e-9;

export function createSim(
  nodes: { id: string; home: Vec }[],
  ideas: { id: string; home: Vec }[],
  edges: [string, string][],
): Sim {
  const bodies: Body[] = [
    ...ideas.map((i) => ({ id: i.id, kind: "idea" as const, home: { ...i.home }, p: { ...i.home }, v: { x: 0, y: 0, z: 0 }, mass: 3 })),
    ...nodes.map((n) => ({ id: n.id, kind: "node" as const, home: { ...n.home }, p: { ...n.home }, v: { x: 0, y: 0, z: 0 }, mass: 1 })),
  ];
  const index = new Map(bodies.map((b, i) => [b.id, i]));
  const springs = edges.map(([node, idea]) => {
    const a = index.get(node)!;
    const b = index.get(idea)!;
    const h = bodies[a].home;
    const g = bodies[b].home;
    return { a, b, idea, rest: len(h.x - g.x, h.y - g.y, h.z - g.z) };
  });
  return { bodies, springs, focus: null };
}

export function setFocus(sim: Sim, idea: string | null) {
  sim.focus = idea;
}

/** An instant shove away from `point` (in the map plane), fading to nothing at `radius`. */
export function push(sim: Sim, point: { x: number; y: number }, radius: number, strength: number) {
  for (const b of sim.bodies) {
    const dx = b.p.x - point.x;
    const dy = b.p.y - point.y;
    const d = Math.hypot(dx, dy);
    if (d >= radius || d < 1e-6) continue;
    const f = (strength * (1 - d / radius)) / b.mass;
    b.v.x += (dx / d) * f;
    b.v.y += (dy / d) * f;
  }
}

/** A click: add velocity to one body. */
export function flick(sim: Sim, id: string, impulse: Vec) {
  const b = sim.bodies.find((x) => x.id === id);
  if (!b) return;
  b.v.x += impulse.x / b.mass;
  b.v.y += impulse.y / b.mass;
  b.v.z += impulse.z / b.mass;
}

/** Advance by dt seconds (clamped, so a backgrounded tab cannot explode it). Returns kinetic energy. */
export function step(sim: Sim, dt: number): number {
  const h = Math.min(dt, 1 / 30);
  const n = sim.bodies.length;
  const f = sim.bodies.map(() => ({ x: 0, y: 0, z: 0 }));
  const focusedNodes = new Set(sim.springs.filter((s) => s.idea === sim.focus).map((s) => s.a));

  sim.bodies.forEach((b, i) => {
    let k = K_HOME[b.kind];
    if (focusedNodes.has(i)) k *= 0.15;
    f[i].x += -k * (b.p.x - b.home.x);
    f[i].y += -k * (b.p.y - b.home.y);
    f[i].z += -k * (b.p.z - b.home.z);
  });

  for (const s of sim.springs) {
    const focused = s.idea === sim.focus;
    const rest = focused ? s.rest * 0.55 : s.rest;
    const k = focused ? K_EDGE * 2.5 : K_EDGE;
    const A = sim.bodies[s.a].p;
    const B = sim.bodies[s.b].p;
    const dx = B.x - A.x, dy = B.y - A.y, dz = B.z - A.z;
    const d = len(dx, dy, dz);
    const mag = k * (d - rest);
    const ux = dx / d, uy = dy / d, uz = dz / d;
    f[s.a].x += mag * ux; f[s.a].y += mag * uy; f[s.a].z += mag * uz;
    f[s.b].x -= mag * ux; f[s.b].y -= mag * uy; f[s.b].z -= mag * uz;
  }

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const P = sim.bodies[i].p, Q = sim.bodies[j].p;
      const dx = P.x - Q.x, dy = P.y - Q.y, dz = P.z - Q.z;
      const d = len(dx, dy, dz);
      if (d >= MIN_GAP) continue;
      const mag = K_REPEL * (MIN_GAP - d);
      f[i].x += (mag * dx) / d; f[i].y += (mag * dy) / d; f[i].z += (mag * dz) / d;
      f[j].x -= (mag * dx) / d; f[j].y -= (mag * dy) / d; f[j].z -= (mag * dz) / d;
    }
  }

  const decay = Math.exp(-DAMPING * h);
  let energy = 0;
  sim.bodies.forEach((b, i) => {
    b.v.x = (b.v.x + (f[i].x / b.mass) * h) * decay;
    b.v.y = (b.v.y + (f[i].y / b.mass) * h) * decay;
    b.v.z = (b.v.z + (f[i].z / b.mass) * h) * decay;
    b.p.x += b.v.x * h;
    b.p.y += b.v.y * h;
    b.p.z += b.v.z * h;
    energy += 0.5 * b.mass * (b.v.x ** 2 + b.v.y ** 2 + b.v.z ** 2);
  });
  return energy;
}
