// Карта-городок: здания = части системы, по дорогам едет груз текущего шага.
// Сцена — короткая история; шаги листаются сами, кнопками или кликом по шагу.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLang } from "../../LangContext";
import { ICONS } from "./icons";
import { Rich } from "./Rich";
import type { LectureMap, MapRoad } from "./types";
import "./lectures.css";

export const MAP_W = 1000;
export const MAP_H = 520;
const STEP_MS = 5000;

const UI = {
  ru: { scenes: "Сценарии", pause: "⏸ Пауза", play: "▶ Играть", prev: "Предыдущий шаг", next: "Следующий шаг", pick: "Нажмите на любое здание, чтобы узнать, что это.", map: "Карта системы" },
  en: { scenes: "Scenarios", pause: "⏸ Pause", play: "▶ Play", prev: "Previous step", next: "Next step", pick: "Click any building to see what it is.", map: "System map" },
};

const prefersStill = () => window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;

export default function PixelMap({ map }: { map: LectureMap }) {
  const lang = useLang();
  const ui = UI[lang];
  const [sceneIndex, setSceneIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [playing, setPlaying] = useState(() => !prefersStill());
  const [picked, setPicked] = useState<string | null>(null);

  const scene = map.scenes[sceneIndex];
  const step = scene.steps[stepIndex];
  const count = scene.steps.length;

  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setStepIndex((i) => (i + 1) % count), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [playing, stepIndex, sceneIndex, count]);

  const node = (id: string) => {
    const found = map.nodes.find((n) => n.id === id);
    if (!found) throw new Error(`map: unknown node ${id}`);
    return found;
  };
  const path = (from: string, to: string, bend = 0) => {
    const a = node(from), b = node(to);
    return `M ${a.x} ${a.y} Q ${(a.x + b.x) / 2} ${(a.y + b.y) / 2 + bend} ${b.x} ${b.y}`;
  };
  const joins = (r: MapRoad, from: string, to: string) =>
    (r.from === from && r.to === to) || (r.from === to && r.to === from);
  const roadOf = (from: string, to: string) => map.roads.find((r) => joins(r, from, to));

  const goTo = (i: number) => { setPlaying(false); setStepIndex((i + count) % count); };
  const pickScene = (i: number) => { setSceneIndex(i); setStepIndex(0); };
  const inScene = (id: string) => scene.steps.some((s) => s.from === id || s.to === id);

  const bend = roadOf(step.from, step.to)?.bend ?? 0;
  const a = node(step.from), b = node(step.to);
  // На телефоне карта шире экрана: держим дорогу текущего шага в кадре
  const scroller = useRef<HTMLDivElement>(null);
  const centre = (a.x + b.x) / 2 / MAP_W;
  useEffect(() => {
    const box = scroller.current;
    if (!box || box.scrollWidth <= box.clientWidth) return;
    box.scrollTo({ left: centre * box.scrollWidth - box.clientWidth / 2, behavior: prefersStill() ? "auto" : "smooth" });
  }, [centre, sceneIndex, stepIndex]);
  const pickedNode = picked ? node(picked) : null;

  return (
    <div className="px-town" data-no-terms>
      <div className="px-scenes" role="group" aria-label={ui.scenes}>
        {map.scenes.map((s, i) => (
          <button key={s.id} type="button" className="px-btn" aria-pressed={i === sceneIndex} onClick={() => pickScene(i)}>
            {s.name[lang]}
          </button>
        ))}
      </div>

      <div className="px-scroll" ref={scroller}>
        <div className="px-map" role="group" aria-label={ui.map}>
          <svg viewBox={`0 0 ${MAP_W} ${MAP_H}`} aria-hidden="true">
            {map.roads.map((r) => {
              const d = path(r.from, r.to, r.bend);
              const used = scene.steps.some((s) => joins(r, s.from, s.to));
              const now = joins(r, step.from, step.to);
              return (
                <g key={`${r.from}-${r.to}`} className={`px-road${used ? " is-used" : ""}${now ? " is-now" : ""}`}>
                  <path d={d} className="px-road-edge" />
                  <path d={d} className="px-road-sand" />
                </g>
              );
            })}
            {/* key перезапускает анимацию с начала дороги на каждом шаге */}
            <g
              key={`${sceneIndex}-${stepIndex}`}
              className={`px-letter${playing ? "" : " is-still"}`}
              style={{ offsetPath: `path("${path(step.from, step.to, bend)}")` } as CSSProperties}
            >
              <rect x={-15} y={-11} width={30} height={22} />
              <path d="M -15 -11 L 0 3 L 15 -11" />
            </g>
          </svg>

          {map.nodes.map((n) => (
            <button
              key={n.id}
              type="button"
              className={`px-node${inScene(n.id) ? " is-on" : ""}${n.id === step.to ? " is-target" : ""}`}
              style={{ left: `${(n.x / MAP_W) * 100}%`, top: `${(n.y / MAP_H) * 100}%` }}
              aria-pressed={picked === n.id}
              onClick={() => setPicked(picked === n.id ? null : n.id)}
            >
              <span className="px-icon" aria-hidden="true">{ICONS[n.icon]}</span>
              <span className="px-name">{n.name[lang]}</span>
            </button>
          ))}

          <span
            className="px-cargo"
            style={{ left: `${((a.x + b.x) / 2 / MAP_W) * 100}%`, top: `${(((a.y + b.y) / 2 + bend / 2 - 30) / MAP_H) * 100}%` }}
          >
            {step.cargo[lang]}
          </span>
        </div>
      </div>

      <div className="px-panel px-card">
        {pickedNode ? <><b>{pickedNode.name[lang]}.</b> <Rich t={pickedNode.text} /></> : ui.pick}
      </div>

      <div className="px-panel">
        <div className="px-controls">
          <button type="button" className="px-btn" aria-label={ui.prev} onClick={() => goTo(stepIndex - 1)}>◀</button>
          <button type="button" className="px-btn" onClick={() => setPlaying((v) => !v)}>{playing ? ui.pause : ui.play}</button>
          <button type="button" className="px-btn" aria-label={ui.next} onClick={() => goTo(stepIndex + 1)}>▶</button>
          <span>{stepIndex + 1} / {count}</span>
        </div>
        <ol className="px-steps">
          {scene.steps.map((s, i) => (
            <li key={i}>
              <button type="button" aria-current={i === stepIndex ? "step" : undefined} onClick={() => goTo(i)}>
                <Rich t={s.text} />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
