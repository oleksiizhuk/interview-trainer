/// <reference types="vite/client" />

// true, когда dev-сервер проксирует /api/anthropic с ключом из .env (vite.config.ts)
declare const __AI_PROXY__: boolean;
