// Темы «Мини-лекции» для App.tsx: по файлу data/<domain>.ts на домен экзамена.
import type { ComponentType } from "react";
import { CCDVF_DOMAINS, DOMAIN_INFO } from "../assessment/ccdvf/types";
import LecturePage from "./LecturePage";
import type { Lecture } from "./types";

const files = import.meta.glob<Lecture>("./data/*.ts", { eager: true, import: "default" });

/** В порядке доменов экзамена. */
export const LECTURES: Lecture[] = CCDVF_DOMAINS.flatMap((domain) =>
  Object.values(files).filter((lecture) => lecture.domain === domain));

export const LECTURE_TOPICS: { id: string; title: string; title_en: string; C: ComponentType }[] = LECTURES.map((lecture) => ({
  id: `cl-${lecture.domain}`,
  title: `${lecture.emoji} ${DOMAIN_INFO[lecture.domain].label.ru}`,
  title_en: `${lecture.emoji} ${DOMAIN_INFO[lecture.domain].label.en}`,
  C: () => <LecturePage lecture={lecture} />,
}));
