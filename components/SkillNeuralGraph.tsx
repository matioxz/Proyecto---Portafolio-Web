"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import type { Language } from "@/content/schema";

interface SkillNeuralGraphProps {
  locale: Language;
}

interface SkillDef {
  id: string;
  label: string;
  description: string;
}

interface RuntimeNode {
  id: string;
  label: string;
  description: string;
  baseX: number;
  baseY: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  phase: number;
}

// Expanded layout so nodes travel across most of the container.
const baseLayout: Array<{ x: number; y: number }> = [
  { x: 0.5, y: 0.5 },
  { x: 0.35, y: 0.24 },
  { x: 0.65, y: 0.24 },
  { x: 0.24, y: 0.48 },
  { x: 0.76, y: 0.48 },
  { x: 0.34, y: 0.82 },
  { x: 0.66, y: 0.82 },
  { x: 0.5, y: 0.18 },
  { x: 0.5, y: 0.9 },
  { x: 0.2, y: 0.35 },
  { x: 0.8, y: 0.35 }
];

const connections: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [0, 5],
  [0, 6],
  [0, 7],
  [0, 8],
  [1, 7],
  [2, 7],
  [3, 9],
  [4, 10],
  [5, 8],
  [6, 8]
];

function getSkills(locale: Language): SkillDef[] {
  if (locale === "es") {
    return [
      { id: "qa-core", label: "QA Core", description: "Enfoque integral de calidad, riesgo y criterio de negocio." },
      { id: "postman", label: "Postman", description: "Testing de APIs, validacion de endpoints y analisis de respuestas." },
      { id: "sql", label: "SQL", description: "Consultas a base de datos y validacion de datos." },
      { id: "swagger", label: "Swagger", description: "Validacion de endpoints y revision de contratos." },
      { id: "insomnia", label: "Insomnia", description: "Pruebas API para escenarios edge y requests complejos." },
      { id: "playwright", label: "Playwright", description: "Automatizacion UI en progreso para cobertura regresiva." },
      { id: "github", label: "GitHub", description: "Versionado, colaboracion y trazabilidad tecnica." },
      { id: "devtools", label: "DevTools", description: "Herramientas de inspeccion para debugging, red, DOM y performance." },
      { id: "json", label: "JSON", description: "Validacion de payloads y consistencia de estructura." },
      { id: "azure", label: "Azure DevOps", description: "Gestion de casos, bugs y seguimiento QA." },
      { id: "excel", label: "Excel", description: "Matrices de casos, evidencia y control de cobertura." }
    ];
  }

  return [
    { id: "qa-core", label: "QA Core", description: "End-to-end quality focus with risk and business awareness." },
    { id: "postman", label: "Postman", description: "API testing, endpoint validation, and response analysis." },
    { id: "sql", label: "SQL", description: "Database queries and data validation." },
    { id: "swagger", label: "Swagger", description: "Endpoint validation and contract review." },
    { id: "insomnia", label: "Insomnia", description: "API testing for edge scenarios and complex requests." },
    { id: "playwright", label: "Playwright", description: "UI automation in progress for regression coverage." },
    { id: "github", label: "GitHub", description: "Version control, collaboration, and technical traceability." },
    { id: "devtools", label: "DevTools", description: "Debugging, network inspection, DOM, and performance analysis." },
    { id: "json", label: "JSON", description: "Payload validation and structural consistency." },
    { id: "azure", label: "Azure DevOps", description: "Case, bug, and QA workflow management." },
    { id: "excel", label: "Excel", description: "Case matrices, evidence tracking, and coverage organization." }
  ];
}

export function SkillNeuralGraph({ locale }: SkillNeuralGraphProps) {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const skills = useMemo(() => getSkills(locale), [locale]);

  const [nodes, setNodes] = useState<RuntimeNode[]>(() =>
    skills.map((skill, index) => ({
      ...skill,
      baseX: baseLayout[index].x,
      baseY: baseLayout[index].y,
      x: baseLayout[index].x,
      y: baseLayout[index].y,
      vx: 0,
      vy: 0,
      phase: index * 0.8
    }))
  );
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [lockedId, setLockedId] = useState<string | null>(null);

  useEffect(() => {
    setNodes(
      skills.map((skill, index) => ({
        ...skill,
        baseX: baseLayout[index].x,
        baseY: baseLayout[index].y,
        x: baseLayout[index].x,
        y: baseLayout[index].y,
        vx: 0,
        vy: 0,
        phase: index * 0.8
      }))
    );
    setHoveredId(null);
    setLockedId(null);
  }, [skills]);

  useEffect(() => {
    if (reduceMotion) return;

    let rafId = 0;
    const tick = (time: number) => {
      const t = time / 1000;
      setNodes((prev) =>
        prev.map((node) => {
          const driftX = Math.sin(t * 0.7 + node.phase) * 0.012;
          const driftY = Math.cos(t * 0.62 + node.phase * 1.35) * 0.014;
          const targetX = node.baseX + driftX;
          const targetY = node.baseY + driftY;

          const ax = (targetX - node.x) * 0.13;
          const ay = (targetY - node.y) * 0.13;
          const vx = (node.vx + ax) * 0.84;
          const vy = (node.vy + ay) * 0.84;

          return {
            ...node,
            x: node.x + vx,
            y: node.y + vy,
            vx,
            vy
          };
        })
      );

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [reduceMotion]);

  useEffect(() => {
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest("[data-skill-node]") || target.closest("[data-skill-popup]")) {
        return;
      }
      setLockedId(null);
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, []);

  const activeId = hoveredId;
  const popupNode = nodes.find((n) => n.id === lockedId) ?? null;

  return (
    <section
      ref={containerRef}
      className="relative min-h-[24rem] overflow-hidden rounded-[2.2rem] border border-white/10 bg-black/25 md:min-h-[30rem]"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(34,211,238,0.16),transparent_36%),radial-gradient(circle_at_64%_58%,rgba(251,191,36,0.10),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(145deg,rgba(255,255,255,0.04)_0%,transparent_48%)]" />

      <svg className="absolute inset-0 h-full w-full">
        {connections.map(([from, to]) => {
          const a = nodes[from];
          const b = nodes[to];
          if (!a || !b) return null;

          const isActive = activeId === a.id || activeId === b.id;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const mx = (a.x + b.x) / 2 + dy * 0.03;
          const my = (a.y + b.y) / 2 - dx * 0.03;

          return (
            <motion.path
              key={`${a.id}-${b.id}`}
              d={`M ${a.x * 100} ${a.y * 100} Q ${mx * 100} ${my * 100} ${b.x * 100} ${b.y * 100}`}
              stroke={isActive ? "rgba(34,211,238,0.72)" : "rgba(151,170,198,0.24)"}
              strokeWidth={isActive ? 1.8 : 1.1}
              fill="none"
              animate={reduceMotion ? undefined : { strokeOpacity: [0.34, 0.62, 0.34] }}
              transition={reduceMotion ? undefined : { duration: 3.4 + ((from + to) % 3), repeat: Infinity, ease: "easeInOut" }}
            />
          );
        })}
      </svg>

      {nodes.map((node) => {
        const isActive = activeId === node.id || lockedId === node.id;
        const style = {
          left: `${node.x * 100}%`,
          top: `${node.y * 100}%`
        };

        return (
          <motion.button
            key={node.id}
            type="button"
            data-skill-node="true"
            style={style}
            whileHover={reduceMotion ? undefined : { scale: 1.04 }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border px-3 py-2 text-xs backdrop-blur-xl transition ${
              isActive
                ? "border-cyan/70 bg-cyan/15 text-text shadow-[0_0_24px_rgba(34,211,238,0.28)]"
                : "border-white/15 bg-black/45 text-mute hover:border-cyan/40 hover:text-text"
            } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan/70 focus-visible:ring-offset-2 focus-visible:ring-offset-bg`}
            onMouseEnter={() => setHoveredId(node.id)}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => setLockedId((prev) => (prev === node.id ? null : node.id))}
          >
            {node.label}
          </motion.button>
        );
      })}

      <AnimatePresence>
        {popupNode ? (
          <motion.div
            key={popupNode.id}
            data-skill-popup="true"
            initial={reduceMotion ? undefined : { opacity: 0, scale: 0.95, y: 6 }}
            animate={reduceMotion ? undefined : { opacity: 1, scale: 1, y: 0 }}
            exit={reduceMotion ? undefined : { opacity: 0, scale: 0.96, y: 4 }}
            transition={reduceMotion ? undefined : { duration: 0.18, ease: "easeOut" }}
            className="absolute z-20 w-[18rem] max-w-[90%] rounded-2xl border border-white/15 bg-[#090F1A]/95 p-4 shadow-[0_14px_42px_rgba(0,0,0,0.45)] backdrop-blur-xl"
            style={{
              left: `${popupNode.x * 100}%`,
              top: `${popupNode.y * 100}%`,
              transform: popupNode.y < 0.28 ? "translate(-50%, 24px)" : "translate(-50%, -118%)"
            }}
          >
            <p className="text-xs uppercase tracking-[0.2em] text-cyan">{popupNode.label}</p>
            <p className="mt-2 text-sm leading-relaxed text-mute">{popupNode.description}</p>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
