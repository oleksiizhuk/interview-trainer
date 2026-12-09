// Контент Learn Path: три трека (порядок важен — так они идут в UI).
// Сами данные — в data/*.ts; страж — src/__tests__/learnpath-data.test.ts.
import type { PathTrack } from "./types";
import { RN_TRACK } from "./data/rn";
import { HEALTH_TRACK } from "./data/health";
import { CAREER_TRACK } from "./data/career";

export const TRACKS: PathTrack[] = [RN_TRACK, HEALTH_TRACK, CAREER_TRACK];
