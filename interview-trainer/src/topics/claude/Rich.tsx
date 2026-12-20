import type { ReactNode } from "react";
import { L } from "../InterviewBlocks";
import type { T } from "./types";

const parse = (text: string): ReactNode[] =>
  text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g).filter(Boolean).map((part, i) =>
    part.startsWith("**") ? <b key={i}>{parse(part.slice(2, -2))}</b>
    : part.startsWith("`") ? <code key={i}>{part.slice(1, -1)}</code>
    : <span key={i}>{part}</span>);

/** Двуязычный текст с **жирным** и `кодом`. */
export const Rich = ({ t }: { t: T }) => <L ru={<>{parse(t.ru)}</>} en={<>{parse(t.en)}</>} />;
