import { describe, it, expect } from "vitest";
import { createSim, step, setFocus, push, flick, type Sim } from "@/lib/map-physics";

const ideas = [
  { id: "a", home: { x: -3, y: 1, z: 0 } },
  { id: "b", home: { x: 3, y: 1, z: 0 } },
];
const nodes = [
  { id: "n1", home: { x: -1, y: -1, z: 0 } },
  { id: "n2", home: { x: 0, y: -1.5, z: 0 } },
  { id: "n3", home: { x: 1, y: -1, z: 0 } },
];
const edges: [string, string][] = [["n1", "a"], ["n2", "a"], ["n2", "b"], ["n3", "b"]];

const body = (s: Sim, id: string) => s.bodies.find((b) => b.id === id)!;
const dist = (s: Sim, a: string, b: string) => {
  const p = body(s, a).p, q = body(s, b).p;
  return Math.hypot(p.x - q.x, p.y - q.y, p.z - q.z);
};
const run = (s: Sim, n: number) => { let e = 0; for (let i = 0; i < n; i++) e = step(s, 1 / 60); return e; };

describe("map physics", () => {
  it("settles from a perturbed start", () => {
    const s = createSim(nodes, ideas, edges);
    for (const b of s.bodies) { b.p.x += 0.8; b.p.y -= 0.5; b.p.z += 0.3; }
    expect(run(s, 600)).toBeLessThan(1e-3);
  });

  it("is at rest at home: no motion from the start", () => {
    const s = createSim(nodes, ideas, edges);
    expect(run(s, 10)).toBeLessThan(1e-6);
  });

  it("pulls an idea's work toward it when that idea is in focus", () => {
    const s = createSim(nodes, ideas, edges);
    const before = (dist(s, "n1", "a") + dist(s, "n2", "a")) / 2;
    setFocus(s, "a");
    run(s, 300);
    const after = (dist(s, "n1", "a") + dist(s, "n2", "a")) / 2;
    expect(after).toBeLessThan(before * 0.7);
  });

  it("returns home when focus is cleared", () => {
    const s = createSim(nodes, ideas, edges);
    setFocus(s, "a");
    run(s, 300);
    setFocus(s, null);
    run(s, 900);
    expect(dist(s, "n1", "a")).toBeCloseTo(Math.hypot(2, 2), 1);
  });

  it("a flick moves a node, and it comes back", () => {
    const s = createSim(nodes, ideas, edges);
    flick(s, "n2", { x: 0, y: 4, z: 2 });
    run(s, 20);
    expect(body(s, "n2").p.y).toBeGreaterThan(-1.3);
    run(s, 900);
    expect(Math.abs(body(s, "n2").p.y + 1.5)).toBeLessThan(0.05);
  });

  it("a push moves nearby bodies away from the point and leaves far ones", () => {
    const s = createSim(nodes, ideas, edges);
    push(s, { x: 0, y: -1.2 }, 1, 6);
    run(s, 5);
    expect(body(s, "n2").p.y).toBeLessThan(-1.5);
    expect(body(s, "b").p.x).toBeCloseTo(3, 3);
  });
});
