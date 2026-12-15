"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { concepts, mapNodes, type ConceptId } from "@/content/data";
import { createSim, flick, push, setFocus, step, type Sim } from "@/lib/map-physics";
import { IDEA_COLOR, LAYOUTS, hasRow, label, tagWidth } from "@/components/site/semantic-map";

const L = LAYOUTS.wide;
const S = 10 / L.w; // layout px -> world units: the map is 10 units wide
const toWorld = (x: number, y: number) => ({ x: (x - L.w / 2) * S, y: -(y - L.h / 2) * S, z: 0 });
const ideaHome = (id: ConceptId) => toWorld(L.ideas[id].x + tagWidth(label(id), L.font) / 2, L.ideas[id].y);

/**
 * The hero map as physical objects (Lusion's "object click momentum"). Ideas
 * are tags, the four projects with a result row are cubes, the rest spheres;
 * springs join each project to its ideas. The pointer pushes what it passes
 * through, a click flicks a project or toggles an idea, and the focused idea
 * pulls its work in. Labels are real links laid over the canvas. The loop
 * sleeps once everything is at rest and while the stage is off screen.
 */
export default function MapScene({
  focus,
  onToggle,
  onReady,
}: {
  focus: ConceptId | null;
  onToggle: (id: ConceptId) => void;
  onReady: () => void;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const labels = useRef<Record<string, HTMLElement | null>>({});
  const api = useRef<{ setFocus: (f: ConceptId | null) => void } | null>(null);
  const toggleRef = useRef(onToggle);
  useEffect(() => {
    toggleRef.current = onToggle;
  }, [onToggle]);

  useEffect(() => {
    const el = wrap.current!;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas.current!, antialias: true, alpha: true });
    } catch {
      // No WebGL after all (blocklisted GPU, lost context): onReady never
      // fires, so the hero keeps showing the SVG map.
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;

    const scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    const key = new THREE.DirectionalLight(0xffffff, 1.6);
    key.position.set(-4, 6, 8);
    scene.add(key);

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);

    const sim: Sim = createSim(
      mapNodes.map((n) => ({ id: n.id, home: toWorld(L.nodes[n.id].x, L.nodes[n.id].y) })),
      concepts.map((c) => ({ id: c.id, home: ideaHome(c.id) })),
      mapNodes.flatMap((n) => n.concepts.map((c) => [n.id, c] as [string, string])),
    );
    // Arrive scattered and fall into place: the map assembles on load.
    for (const b of sim.bodies) {
      b.p.x += (Math.random() - 0.5) * 3;
      b.p.y += (Math.random() - 0.5) * 2;
      b.p.z = -3 - Math.random() * 3;
    }

    const disposables: { dispose(): void }[] = [];
    const meshes = new Map<string, THREE.Mesh>();
    const materials = new Map<string, THREE.MeshPhysicalMaterial>();
    for (const b of sim.bodies) {
      let geo: THREE.BufferGeometry;
      let color: string;
      if (b.kind === "idea") {
        geo = new RoundedBoxGeometry(tagWidth(label(b.id as ConceptId), L.font) * S, 0.46, 0.34, 4, 0.12);
        color = IDEA_COLOR[b.id as ConceptId].base;
      } else if (hasRow.has(b.id)) {
        geo = new RoundedBoxGeometry(0.42, 0.42, 0.42, 4, 0.1);
        color = "#E9EBF3";
      } else {
        geo = new THREE.SphereGeometry(0.2, 32, 16);
        color = "#6B7186";
      }
      const mat = new THREE.MeshPhysicalMaterial({ color, roughness: 0.32, metalness: 0.05, clearcoat: 0.6, transparent: true });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.id = b.id;
      scene.add(mesh);
      meshes.set(b.id, mesh);
      materials.set(b.id, mat);
      disposables.push(geo, mat);
    }

    const springCount = sim.springs.length;
    const linePos = new Float32Array(springCount * 6);
    const lineCol = new Float32Array(springCount * 6);
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute("position", new THREE.BufferAttribute(linePos, 3));
    lineGeo.setAttribute("color", new THREE.BufferAttribute(lineCol, 3));
    const lineMat = new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.9 });
    scene.add(new THREE.LineSegments(lineGeo, lineMat));
    disposables.push(lineGeo, lineMat, pmrem);

    const nodeIdeas = new Map(mapNodes.map((n) => [n.id, n.concepts as string[]]));
    let focusNow: string | null = null;
    const dimC = new THREE.Color("#454B5E");
    const paint = () => {
      sim.springs.forEach((s, i) => {
        const lit = focusNow === s.idea;
        const c = lit ? new THREE.Color(IDEA_COLOR[s.idea as ConceptId].stage) : dimC;
        lineCol.set([c.r, c.g, c.b, c.r, c.g, c.b], i * 6);
      });
      lineGeo.attributes.color.needsUpdate = true;
      for (const b of sim.bodies) {
        const lit = !focusNow || b.id === focusNow || (b.kind === "node" && nodeIdeas.get(b.id)!.includes(focusNow));
        materials.get(b.id)!.opacity = lit ? 1 : 0.28;
        const tag = labels.current[b.id];
        if (tag) tag.dataset.dim = lit ? "false" : "true";
      }
    };
    paint();

    const v = new THREE.Vector3();
    let W = 1;
    let H = 1;
    const sync = (dt: number) => {
      sim.springs.forEach((s, i) => {
        const a = sim.bodies[s.a].p;
        const b = sim.bodies[s.b].p;
        linePos.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
      });
      lineGeo.attributes.position.needsUpdate = true;
      const level = Math.exp(-1.6 * dt);
      for (const b of sim.bodies) {
        const m = meshes.get(b.id)!;
        m.position.set(b.p.x, b.p.y, b.p.z);
        // Tilt with motion, then level out: momentum you can see.
        m.rotation.x = (m.rotation.x - b.v.y * dt * 0.9) * level;
        m.rotation.y = (m.rotation.y + b.v.x * dt * 0.9) * level;
        const tag = labels.current[b.id];
        if (tag) {
          v.set(b.p.x, b.p.y, b.p.z).project(camera);
          tag.style.transform = `translate(${((v.x + 1) / 2) * W}px, ${((1 - v.y) / 2) * H}px)`;
        }
      }
    };

    const resize = () => {
      W = el.clientWidth;
      H = el.clientHeight;
      renderer.setSize(W, H, false);
      camera.aspect = W / H;
      // Fit 11 units across, and at least 6.2 units of height.
      const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      camera.position.set(0, 0, Math.max(11 / camera.aspect / 2 / half, 6.2 / 2 / half));
      camera.updateProjectionMatrix();
      wake();
    };

    let raf = 0;
    let running = false;
    let visible = true;
    let last = 0;
    let still = 0;
    let readyFired = false;
    const frame = (t: number) => {
      const dt = Math.min((t - last) / 1000, 1 / 20);
      last = t;
      const energy = step(sim, dt);
      sync(dt);
      renderer.render(scene, camera);
      if (!readyFired) {
        readyFired = true;
        el.dataset.live = "";
        onReady();
      }
      still = energy < 1e-4 ? still + 1 : 0;
      if (still > 45 || !visible) {
        running = false;
        return;
      }
      raf = requestAnimationFrame(frame);
    };
    function wake() {
      if (running || !visible) return;
      running = true;
      still = 0;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    // Pointer: pushes scale with how fast the cursor moves through the map.
    const ray = new THREE.Raycaster();
    const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
    const ndc = new THREE.Vector2();
    const hit = new THREE.Vector3();
    let prev: { x: number; y: number; t: number } | null = null;
    const toPlane = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
      ray.setFromCamera(ndc, camera);
      return ray.ray.intersectPlane(plane, hit) ? { x: hit.x, y: hit.y } : null;
    };
    const onMove = (e: PointerEvent) => {
      const p = toPlane(e);
      if (!p) return;
      const now = performance.now();
      if (prev) {
        const speed = Math.hypot(p.x - prev.x, p.y - prev.y) / Math.max((now - prev.t) / 1000, 1 / 120);
        if (speed > 0.5) push(sim, p, 1.1, Math.min(speed * 0.22, 2.6));
        wake();
      }
      prev = { ...p, t: now };
    };
    const onLeave = () => (prev = null);
    const onDown = (e: PointerEvent) => {
      toPlane(e);
      const [first] = ray.intersectObjects([...meshes.values()], false);
      if (!first) return;
      const id = first.object.userData.id as string;
      if (concepts.some((c) => c.id === id)) toggleRef.current(id as ConceptId);
      else flick(sim, id, { x: (Math.random() - 0.5) * 3, y: 2.5, z: 4 });
      wake();
    };
    el.addEventListener("pointermove", onMove);
    el.addEventListener("pointerleave", onLeave);
    el.addEventListener("pointerdown", onDown);

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    io.observe(el);
    resize();

    api.current = {
      setFocus: (f) => {
        focusNow = f;
        setFocus(sim, f);
        paint();
        wake();
      },
    };

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
      el.removeEventListener("pointerdown", onDown);
      disposables.forEach((d) => d.dispose());
      scene.environment?.dispose();
      renderer.dispose();
      api.current = null;
    };
    // onReady is called once; the scene is built once per mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    api.current?.setFocus(focus);
  }, [focus]);

  return (
    <div ref={wrap} className="map-scene absolute inset-0 cursor-grab touch-pan-y active:cursor-grabbing">
      <canvas ref={canvas} aria-hidden="true" className="block h-full w-full" />
      <div className="pointer-events-none absolute inset-0 font-data text-[0.8125rem] text-on-stage">
        {concepts.map((c) => (
          <span
            key={c.id}
            ref={(n) => {
              labels.current[c.id] = n;
            }}
            aria-hidden="true"
            className="map-tag absolute left-0 top-0 whitespace-nowrap"
          >
            <span className="block -translate-x-1/2 -translate-y-[calc(100%+18px)]">{c.label}</span>
          </span>
        ))}
        {mapNodes.map((n) => {
          const end = L.nodes[n.id].anchor === "end";
          return (
            <a
              key={n.id}
              href={n.href}
              ref={(node) => {
                labels.current[n.id] = node;
              }}
              aria-label={`${n.label}: ${n.concepts.map(label).join(", ")}`}
              className="map-tag pointer-events-auto absolute left-0 top-0 whitespace-nowrap"
            >
              <span
                className={`block -translate-y-1/2 py-3 underline decoration-transparent underline-offset-4 transition-colors hover:decoration-on-stage ${
                  end ? "-translate-x-[calc(100%+18px)]" : "translate-x-[18px]"
                }`}
              >
                {n.label}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
