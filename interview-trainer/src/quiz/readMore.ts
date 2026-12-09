// «📚 Почитать»: по тексту вопроса/вариантов/разбора находим упомянутые
// технологии и даём ссылку на официальную документацию. Только первоисточники
// (доки библиотеки / react.dev / reactnative.dev / OWASP / MDN / javascript.info).
import type { Question } from "./types";

export type ReadLink = { label: string; url: string };

const LINKS: { re: RegExp; label: string; url: string }[] = [
  // ── хранилища и безопасность
  { re: /\bMMKV\b/i, label: "MMKV (react-native-mmkv)", url: "https://github.com/mrousavy/react-native-mmkv" },
  { re: /Keychain|Keystore|react-native-keychain/i, label: "react-native-keychain", url: "https://github.com/oblador/react-native-keychain" },
  { re: /expo-secure-store|SecureStore/i, label: "expo-secure-store", url: "https://docs.expo.dev/versions/latest/sdk/securestore/" },
  { re: /AsyncStorage/i, label: "AsyncStorage", url: "https://react-native-async-storage.github.io/async-storage/" },
  { re: /OWASP|MASVS|pinning/i, label: "OWASP MASVS", url: "https://mas.owasp.org/MASVS/" },
  { re: /\bSQLite\b/i, label: "expo-sqlite", url: "https://docs.expo.dev/versions/latest/sdk/sqlite/" },
  // ── New Architecture и рантайм
  { re: /\bHermes\b/i, label: "Hermes", url: "https://reactnative.dev/docs/hermes" },
  { re: /\bJSI\b|Fabric|New Architecture|Bridgeless/i, label: "RN New Architecture", url: "https://reactnative.dev/architecture/landing-page" },
  { re: /TurboModule|Codegen/i, label: "Turbo Native Modules", url: "https://reactnative.dev/docs/turbo-native-modules-introduction" },
  { re: /Expo Modules/i, label: "Expo Modules API", url: "https://docs.expo.dev/modules/overview/" },
  // ── UI и производительность
  { re: /FlashList/i, label: "FlashList", url: "https://shopify.github.io/flash-list/" },
  { re: /FlatList|getItemLayout|windowSize/i, label: "FlatList", url: "https://reactnative.dev/docs/flatlist" },
  { re: /Reanimated|worklet/i, label: "Reanimated", url: "https://docs.swmansion.com/react-native-reanimated/" },
  { re: /gesture-handler/i, label: "Gesture Handler", url: "https://docs.swmansion.com/react-native-gesture-handler/" },
  { re: /useNativeDriver|Perf Monitor|\bTTI\b|холодн\S* старт|cold start|JS FPS|UI FPS/, label: "RN Performance", url: "https://reactnative.dev/docs/performance" },
  { re: /React Navigation|deep link|linking/i, label: "React Navigation", url: "https://reactnavigation.org/docs/getting-started" },
  // ── состояние и данные
  { re: /TanStack|React Query/i, label: "TanStack Query", url: "https://tanstack.com/query/latest" },
  { re: /RTK Query/i, label: "RTK Query", url: "https://redux-toolkit.js.org/rtk-query/overview" },
  { re: /Redux Toolkit|createSlice|configureStore/i, label: "Redux Toolkit", url: "https://redux-toolkit.js.org/" },
  { re: /Zustand/i, label: "Zustand", url: "https://github.com/pmndrs/zustand" },
  { re: /Apollo/i, label: "Apollo Client", url: "https://www.apollographql.com/docs/react/" },
  { re: /GraphQL/i, label: "GraphQL", url: "https://graphql.org/learn/" },
  // ── тесты, релизы, мониторинг
  { re: /Testing Library|\bRNTL\b/i, label: "RN Testing Library", url: "https://callstack.github.io/react-native-testing-library/" },
  { re: /\bDetox\b/i, label: "Detox", url: "https://wix.github.io/Detox/" },
  { re: /\bMaestro\b/i, label: "Maestro", url: "https://github.com/mobile-dev-inc/maestro" },
  { re: /\bJest\b/i, label: "Jest", url: "https://jestjs.io/docs/getting-started" },
  { re: /EAS Update|\bOTA\b|runtimeVersion/i, label: "EAS Update (OTA)", url: "https://docs.expo.dev/eas-update/introduction/" },
  { re: /Fastlane/i, label: "fastlane", url: "https://docs.fastlane.tools/" },
  { re: /Sentry|Crashlytics/i, label: "Sentry for RN", url: "https://docs.sentry.io/platforms/react-native/" },
  // ── React и JS
  { re: /React Compiler/i, label: "React Compiler", url: "https://react.dev/learn/react-compiler" },
  { re: /\bmemo\b|useMemo|useCallback/i, label: "memo / useMemo", url: "https://react.dev/reference/react/memo" },
  { re: /reconciliation|key=|\bkeys? (в|в элементах|in) (списк|list)|по индексу|index as key/i, label: "Preserving state & keys", url: "https://react.dev/learn/preserving-and-resetting-state" },
  { re: /useEffect/i, label: "useEffect", url: "https://react.dev/reference/react/useEffect" },
  { re: /правил\w* хуков|rules of hooks/i, label: "Rules of Hooks", url: "https://react.dev/reference/rules/rules-of-hooks" },
  { re: /event loop|microtask|macrotask|микрозадач/i, label: "Event loop", url: "https://javascript.info/event-loop" },
  { re: /closure|замыкани/i, label: "Closures (MDN)", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Closures" },
  { re: /TypeScript|\bgeneric/i, label: "TypeScript Handbook", url: "https://www.typescriptlang.org/docs/handbook/intro.html" },
];

const MAX = 4;

export function readMoreFor(q: Question): ReadLink[] {
  // Ищем по обеим языковым версиям: термины обычно латиницей в любой из них
  // Только правильный вариант: дистракторы не должны вести читать чужие доки
  const text = [q.t, q.q, q.o[q.a], q.e, q.en?.q ?? "", q.en?.o[q.a] ?? "", q.en?.e ?? ""].join("\n");
  const out: ReadLink[] = [];
  for (const l of LINKS) {
    if (out.length >= MAX) break;
    if (l.re.test(text) && !out.some((o) => o.url === l.url)) out.push({ label: l.label, url: l.url });
  }
  return out;
}
