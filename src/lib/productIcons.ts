import type { Localized } from "@/i18n";

const ICONS = "/images/icons";

const TOOL_ICONS: Record<string, string> = {
  Claude: "claude.svg",
  Compose: "compose.svg",
  Docker: "docker.svg",
  Flutter: "flutter.svg",
  Go: "go.svg",
  Kotlin: "kotlin.svg",
  "Kotlin Multiplatform": "kotlin.svg",
  Ktor: "ktor.svg",
  Laravel: "laravel.svg",
  Pest: "pest.svg",
  PHP: "php.svg",
  Playwright: "playwright.svg",
  PostgreSQL: "postgresql.svg",
  Python: "python.svg",
  Redis: "redis.svg",
  Sigma: "sigma.png",
  SQLite: "sqlite.svg",
  SvelteKit: "svelte.svg",
  Swift: "swift.svg",
  "Tailwind CSS": "tailwindcss.svg",
  TypeScript: "typescript.svg",
  YARA: "yara.png",
};

export const toolIcon = (name: string) => (TOOL_ICONS[name] ? `${ICONS}/${TOOL_ICONS[name]}` : undefined);

export type PlatformKey = "web" | "server" | "terminal" | "nfc" | "qr" | "android" | "iphone" | "iphoneBeta" | "mac" | "windows" | "linux" | "docker";

export const PLATFORM_LABELS: Record<PlatformKey, Localized> = {
  web: { fr: "Web", en: "Web" },
  server: { fr: "Serveur", en: "Server" },
  terminal: { fr: "Terminal", en: "Terminal" },
  nfc: { fr: "NFC", en: "NFC" },
  qr: { fr: "QR code", en: "QR code" },
  android: { fr: "Android", en: "Android" },
  iphone: { fr: "iPhone", en: "iPhone" },
  iphoneBeta: { fr: "iPhone (bêta)", en: "iPhone (beta)" },
  mac: { fr: "Mac", en: "Mac" },
  windows: { fr: "Windows", en: "Windows" },
  linux: { fr: "Linux", en: "Linux" },
  docker: { fr: "Docker", en: "Docker" },
};

export const PLATFORM_ICONS: Partial<Record<PlatformKey, string>> = {
  nfc: `${ICONS}/nfc.svg`,
  android: `${ICONS}/android.svg`,
  iphone: `${ICONS}/apple.svg`,
  iphoneBeta: `${ICONS}/apple.svg`,
  mac: `${ICONS}/apple.svg`,
  windows: `${ICONS}/windows.svg`,
  linux: `${ICONS}/linux.png`,
  docker: `${ICONS}/docker.svg`,
};
