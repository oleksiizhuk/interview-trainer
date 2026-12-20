import type { ReactNode } from "react";
import {
  ArchiveIcon, BrowserDesk, ChatHelperIcon, ChecksIcon, ClockIcon, DatabaseIcon, DevOffice, Guard,
  HelperIcon, MagnifierIcon, MailboxHouse, NoiseSieve, ServerIcon, TowerIcon, UnsubscribeIcon,
} from "./sprites";

export const ICONS = {
  /** Claude / модель */
  claude: <ChatHelperIcon scale={4} />,
  /** агент, субагент, робот */
  robot: <HelperIcon scale={4} />,
  /** приложение, API, MCP-сервер */
  server: <ServerIcon scale={4} />,
  database: <DatabaseIcon scale={4} />,
  /** репозиторий, документы, файлы */
  archive: <ArchiveIcon scale={4} />,
  /** тесты, evals, чек-лист, схема */
  checks: <ChecksIcon scale={4} />,
  /** внешний сервис */
  tower: <TowerIcon scale={4} />,
  /** расписание, таймер, кеш с TTL */
  clock: <ClockIcon scale={4} />,
  /** пользователь за экраном */
  user: <BrowserDesk scale={4} />,
  /** команда разработчиков */
  office: <DevOffice scale={2} />,
  /** охрана, hook, права */
  guard: <Guard scale={4} />,
  /** поиск, retrieval, трассировка */
  magnifier: <MagnifierIcon scale={5} />,
  /** почта, входящие данные */
  mail: <MailboxHouse scale={3} roof="#d8483e" />,
  /** фильтр, роутер, сжатие контекста */
  sieve: <NoiseSieve scale={4} />,
  /** запрет, отказ, ошибка */
  stop: <UnsubscribeIcon scale={4} />,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof ICONS;
