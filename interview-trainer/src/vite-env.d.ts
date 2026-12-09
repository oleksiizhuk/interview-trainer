/// <reference types="vite/client" />

// true, когда dev-сервер проксирует /api/anthropic с ключом из .env (vite.config.ts)
declare const __AI_PROXY__: boolean;

// Learn Path: адрес NEST-бэкенда (по умолчанию — прод на Vercel, см. learnpath/api.ts)
interface ImportMetaEnv {
  readonly VITE_LEARN_PATH_API?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
