// Страж мини-лекций Claude AI: карта связна и читаема, оба языка на месте,
// тексты короткие, каждая страница рендерится и все шаги кликаются.
import { fireEvent, render, screen, within } from "@testing-library/react";
import { describe, expect, test } from "vitest";
import { LangContext } from "../LangContext";
import { CCDVF_DOMAINS } from "../topics/assessment/ccdvf/types";
import { LECTURES, LECTURE_TOPICS } from "../topics/claude/lectures";
import type { Lecture, T } from "../topics/claude/types";

const key = (from: string, to: string) => [from, to].sort().join("|");
const isT = (value: object): value is T => "ru" in value && "en" in value;
const texts = (value: unknown, path = ""): [string, T][] => {
  if (typeof value !== "object" || value === null) return [];
  if (isT(value)) return [[path, value]];
  return Object.entries(value).flatMap(([key, child]) => texts(child, `${path}.${key}`));
};

test("по лекции на каждый домен экзамена", () => {
  expect(LECTURES.map((lecture) => lecture.domain)).toEqual([...CCDVF_DOMAINS]);
});

describe.each(LECTURES.map((lecture): [string, Lecture] => [lecture.domain, lecture]))("%s", (domain, lecture) => {
  const { nodes, roads, scenes } = lecture.map;
  const ids = nodes.map((node) => node.id);

  test("объём: коротко, но полно", () => {
    expect(nodes.length).toBeGreaterThanOrEqual(5);
    expect(nodes.length).toBeLessThanOrEqual(8);
    expect(scenes.length).toBeGreaterThanOrEqual(3);
    expect(scenes.length).toBeLessThanOrEqual(4);
    for (const scene of scenes) {
      expect(scene.steps.length, scene.id).toBeGreaterThanOrEqual(3);
      expect(scene.steps.length, scene.id).toBeLessThanOrEqual(7);
    }
    expect(lecture.sections.length).toBeGreaterThanOrEqual(3);
    expect(lecture.sections.length).toBeLessThanOrEqual(5);
    expect(lecture.examples.length).toBeGreaterThanOrEqual(3);
    expect(lecture.examples.some((example) => example.bad)).toBe(true);
    expect(lecture.traps.length).toBeGreaterThanOrEqual(3);
    expect(lecture.check.length).toBeGreaterThanOrEqual(3);
    expect(lecture.links.length).toBeGreaterThanOrEqual(1);
  });

  test("тексты: есть оба языка, без украинского, короткие", () => {
    for (const [path, t] of texts(lecture)) {
      expect(t.ru.trim() && t.en.trim(), path).toBeTruthy();
      expect(t.en, path).not.toMatch(/[а-яё]/i);
      expect(t.ru, path).not.toMatch(/[іїєґ]/i);
      if (/\.(code|bad)$/.test(path)) {
        expect(t.ru.split("\n").length, `${path}: строк в ru и en поровну`).toBe(t.en.split("\n").length);
        for (const line of [...t.ru.split("\n"), ...t.en.split("\n")]) expect(line.length, `${path}: ${line}`).toBeLessThanOrEqual(110);
        continue;
      }
      const limit = path.endsWith(".cargo") ? 26 : /nodes\.\d+\.name$/.test(path) ? 24 : 300;
      expect(t.ru.length, `${path}: ${t.ru}`).toBeLessThanOrEqual(limit);
      expect(t.en.length, `${path}: ${t.en}`).toBeLessThanOrEqual(limit);
    }
  });

  test("карта: здания не слипаются, дороги и шаги существуют", () => {
    expect(new Set(ids).size).toBe(ids.length);
    nodes.forEach((a, i) => {
      expect(a.x >= 90 && a.x <= 910 && a.y >= 70 && a.y <= 430, a.id).toBe(true);
      for (const b of nodes.slice(i + 1)) {
        expect(Math.abs(a.x - b.x) >= 170 || Math.abs(a.y - b.y) >= 150, `${a.id} и ${b.id} слишком близко`).toBe(true);
      }
    });
    const known = roads.map((road) => key(road.from, road.to));
    expect(new Set(known).size, "дублирующиеся дороги").toBe(known.length);
    for (const road of roads) expect(ids).toEqual(expect.arrayContaining([road.from, road.to]));
    const used = new Set<string>();
    for (const scene of scenes) for (const step of scene.steps) {
      expect(known, `${scene.id}: нет дороги ${step.from} → ${step.to}`).toContain(key(step.from, step.to));
      used.add(key(step.from, step.to));
    }
    expect(known.filter((road) => !used.has(road)), "дорога не используется ни в одной сцене").toEqual([]);
    expect(ids.filter((id) => !roads.some((road) => road.from === id || road.to === id)), "здание без дорог").toEqual([]);
  });

  test("дорога не проходит сквозь чужое здание", () => {
    for (const road of roads) {
      const a = nodes[ids.indexOf(road.from)], b = nodes[ids.indexOf(road.to)];
      const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2 + (road.bend ?? 0);
      for (const other of nodes) {
        if (other === a || other === b) continue;
        for (let t = 0; t <= 1; t += 0.05) {
          const x = (1 - t) ** 2 * a.x + 2 * t * (1 - t) * mx + t ** 2 * b.x;
          const y = (1 - t) ** 2 * a.y + 2 * t * (1 - t) * my + t ** 2 * b.y;
          expect(Math.abs(x - other.x) < 60 && Math.abs(y - other.y) < 50, `${road.from}–${road.to} задевает ${other.id}`).toBe(false);
        }
      }
    }
  });

  test("подпись груза не закрывает здания", () => {
    // Примерные размеры в единицах карты при ширине ~800px
    const half = (text: string, max: number) => Math.min(max, text.length * 3.7 + 9) * 1.25;
    for (const scene of scenes) for (const step of scene.steps) {
      const a = nodes[ids.indexOf(step.from)], b = nodes[ids.indexOf(step.to)];
      const road = roads.find((r) => key(r.from, r.to) === key(step.from, step.to));
      const x = (a.x + b.x) / 2, y = (a.y + b.y) / 2 + (road?.bend ?? 0) / 2 - 30;
      for (const lang of ["ru", "en"] as const) for (const n of nodes) {
        const icon = Math.abs(x - n.x) < half(step.cargo[lang], 95) + 42 && Math.abs(y - (n.y - 14)) < 50;
        const name = Math.abs(x - n.x) < half(step.cargo[lang], 95) + half(n.name[lang], 75) && Math.abs(y - (n.y + 42)) < 32;
        expect(icon || name, `${scene.id}: «${step.cargo[lang]}» закрывает ${n.id}`).toBe(false);
      }
    }
  });

  test.each(["ru", "en"] as const)("страница рендерится, сцены и шаги листаются (%s)", (lang) => {
    const topic = LECTURE_TOPICS.find((item) => item.id === `cl-${domain}`);
    if (!topic) throw new Error("topic not found");
    const { container, unmount } = render(<LangContext.Provider value={lang}><topic.C /></LangContext.Provider>);
    for (const scene of scenes) {
      fireEvent.click(screen.getByRole("button", { name: scene.name[lang] }));
      const list = container.querySelector<HTMLElement>(".px-steps");
      if (!list) throw new Error("no steps");
      for (const button of within(list).getAllByRole("button")) {
        fireEvent.click(button);
        expect(button.getAttribute("aria-current")).toBe("step");
      }
    }
    unmount();
  });
});
