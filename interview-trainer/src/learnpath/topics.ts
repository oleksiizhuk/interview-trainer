// Заголовки тем таба PATH в сайдбаре — из TRACKS, если трек уже есть в data.ts.
import { TRACKS } from "./data";

export function trackTopicTitle(id: string, ru: string, en: string): { title: string; title_en: string } {
  const t = TRACKS.find((x) => x.id === id);
  return t ? { title: `${t.emoji} ${t.title.ru}`, title_en: `${t.emoji} ${t.title.en}` } : { title: ru, title_en: en };
}
