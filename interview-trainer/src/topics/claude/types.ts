// Контракт мини-лекции раздела Claude AI. Одна лекция = один файл в data/,
// рендерит LecturePage.tsx. Страж — src/__tests__/claude-lectures.test.ts.
import type { CcdvfDomain } from "../assessment/ccdvf/types";
import type { IconName } from "./icons";

/** Текст на двух языках. Внутри можно **жирный** и `код`. */
export type T = { ru: string; en: string };

export type MapNode = {
  id: string;
  /** Центр здания в поле 1000×520; держать x в 90–910, y в 70–430. */
  x: number;
  y: number;
  icon: IconName;
  name: T;
  /** Что это и зачем — показывается по клику. 1–2 предложения. */
  text: T;
};

/** Дорога между зданиями. bend выгибает её вниз (минус — вверх), чтобы обойти чужое здание. */
export type MapRoad = { from: string; to: string; bend?: number };

/** Шаг истории: груз едет from → to по существующей дороге (направление любое). */
export type MapStep = { from: string; to: string; cargo: T; text: T };

export type MapScene = { id: string; name: T; steps: MapStep[] };

export type LectureMap = { nodes: MapNode[]; roads: MapRoad[]; scenes: MapScene[] };

export type LectureSection = { title: T; points: T[] };

/** Готовый пример: код целиком можно скопировать. bad — как делают неправильно. */
export type LectureExample = { title: T; bad?: T; code: T; note: T };

export type Lecture = {
  domain: CcdvfDomain;
  emoji: string;
  /** Главная мысль лекции в 1–2 предложениях. */
  idea: T;
  map: LectureMap;
  sections: LectureSection[];
  examples: LectureExample[];
  /** «Ловушка на экзамене»: что выбирают по ошибке и почему это неверно. */
  traps: { wrong: T; right: T }[];
  /** Вопрос — сначала ответь сам, потом открой. */
  check: { q: T; a: T }[];
  /** Только официальная документация. */
  links: { title: string; url: string }[];
};
