import { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "./SectionHeader";
import SectionRail from "./fx/SectionRail";
import Counter from "./fx/Counter";
import { useLocale, type Locale } from "@/i18n";

type Framework = "laravel" | "adonis" | "nest" | "fastify" | "ktor" | "python";

interface BackendNode {
  id: string;
  name: string;
  framework: Framework;
  summary: string;
  endpoints: number;
  approx?: boolean;
  migrations?: number;
  tests: number;
  stack: string[];
  clients: string[];
  infra: string[];
  highlights: string[];
  sample: [string, string, number];
  en: { summary: string; highlights: string[] };
}

const TERMS_FR: Record<string, string> = {
  "mobile app": "app mobile",
  "cabin space": "espace cabines",
  "merchant app": "app marchande",
  partners: "partenaires",
  "public site": "site public",
  "member space": "espace membres",
  "citizen portal": "portail usagers",
  dashboard: "tableau de bord",
  "client apps": "apps clientes",
  "SvelteKit front": "front SvelteKit",
  "web app": "app web",
  "banking system": "système bancaire",
  "web console": "console web",
  "client app": "app client",
  "restaurant app": "app restaurateur",
  "QR menu": "menu QR",
  "staff space": "espace personnel",
  "showcase site": "site vitrine",
  "field teams": "équipes terrain",
  "client space": "espace client",
  "company space": "espace entreprise",
  "entry tablet": "tablette d'entrée",
  "supervisor app": "app chef de dispositif",
  "citizen app": "app citoyenne",
  "agent app": "app agents",
  "Media storage": "Stockage médias",
  "Document storage": "Stockage documents",
  "SQL database": "Base SQL",
  "Reverb websockets": "WebSockets Reverb",
  "Uploads · Sharp": "Fichiers · Sharp",
  "Mail · SMS": "E-mail · SMS",
  "Image storage": "Stockage images",
  "File storage": "Stockage fichiers",
  Mail: "E-mail",
  "SMS gateway": "Passerelle SMS",
  "NFC client page": "page client NFC",
  "Redis queue": "File Redis",
};

const localizeNode = (node: BackendNode, locale: Locale): BackendNode =>
  locale === "en"
    ? { ...node, summary: node.en.summary, highlights: node.en.highlights }
    : {
        ...node,
        clients: node.clients.map((c) => TERMS_FR[c] ?? c),
        infra: node.infra.map((c) => TERMS_FR[c] ?? c),
      };

const S = "https://cdn.simpleicons.org";

export const FRAMEWORKS: Record<Framework, { label: string; color: string; logo: string }> = {
  laravel: { label: "Laravel", color: "#FF6B5B", logo: `${S}/laravel/FF2D20` },
  adonis: { label: "AdonisJS", color: "#9B7BFF", logo: `${S}/adonisjs/9B7BFF` },
  nest: { label: "NestJS", color: "#F0506E", logo: `${S}/nestjs/E0234E` },
  fastify: { label: "Fastify", color: "#E2E8F0", logo: `${S}/fastify/E2E8F0` },
  ktor: { label: "Ktor", color: "#B07CFF", logo: "/images/icons/ktor.svg" },
  python: { label: "Python", color: "#FFD43B", logo: "/images/icons/python.svg" },
};

export const INSPECT_EVENT = "server-room:inspect";

const FrameworkLogo = ({ framework, size = 14 }: { framework: Framework; size?: number }) => (
  <img
    src={FRAMEWORKS[framework].logo}
    alt={FRAMEWORKS[framework].label}
    width={size}
    height={size}
    loading="lazy"
    className="flex-shrink-0"
    style={{ width: size, height: size }}
  />
);

const STATUS_TEXT: Record<number, string> = { 200: "OK", 201: "Created", 204: "No Content" };

const latency = (seed: string) => {
  let h = 0;
  for (const c of seed) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return 18 + (h % 70);
};

const ServerRoom = ({ nodes: sourceNodes = defaultNodes }: { nodes?: BackendNode[] }) => {
  const { locale, pick } = useLocale();
  const nodes = useMemo(() => sourceNodes.map((n) => localizeNode(n, locale)), [sourceNodes, locale]);
  const [filter, setFilter] = useState<Framework | "all">("all");
  const [activeId, setActiveId] = useState(nodes[0].id);
  const inspectorRef = useRef<HTMLDivElement>(null);

  const inspect = (id: string) => {
    setActiveId(id);
    if (window.innerWidth < 1024) {
      requestAnimationFrame(() => inspectorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    }
  };

  useEffect(() => {
    const onInspect = (e: Event) => {
      const id = (e as CustomEvent<string>).detail;
      setFilter("all");
      setActiveId(id);
      requestAnimationFrame(() => inspectorRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
    };
    window.addEventListener(INSPECT_EVENT, onInspect);
    return () => window.removeEventListener(INSPECT_EVENT, onInspect);
  }, []);

  const visible = useMemo(() => (filter === "all" ? nodes : nodes.filter((n) => n.framework === filter)), [filter, nodes]);
  const active = visible.find((n) => n.id === activeId) ?? visible[0];

  const totals = useMemo(
    () => ({
      endpoints: nodes.reduce((s, n) => s + n.endpoints, 0),
      tests: nodes.reduce((s, n) => s + n.tests, 0),
      frameworks: new Set(nodes.map((n) => n.framework)).size,
    }),
    [nodes]
  );

  const frameworkFilters: (Framework | "all")[] = ["all", ...(Object.keys(FRAMEWORKS) as Framework[]).filter((f) => nodes.some((n) => n.framework === f))];

  return (
    <section id="server-room" className="min-h-screen py-32 lg:py-44 px-6 relative">
      <SectionRail index="02.1" label="server_room" motif="leds" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader
          index="02.1"
          label="server_room"
          title={pick({ fr: "Salle", en: "Server" })}
          titleHighlight={pick({ fr: "des serveurs", en: "Room" })}
          description={pick({
            fr: "Les API derrière mes applications. Aucun code source ici : seulement l'architecture, les volumes et les choix techniques, mesurés à partir des dépôts.",
            en: "The APIs behind my apps. No source code here: only architecture, volumes and technical choices, measured from the repositories.",
          })}
        />

        <motion.div
          className="grid grid-cols-2 lg:grid-cols-4 gap-px mb-10 rounded-xl overflow-hidden"
          style={{ background: "var(--border-subtle)", border: "1px solid var(--border-subtle)" }}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          {[
            { label: pick({ fr: "nœuds en ligne", en: "nodes online" }), value: nodes.length, suffix: "" },
            { label: pick({ fr: "endpoints servis", en: "endpoints served" }), value: totals.endpoints, suffix: "+" },
            { label: pick({ fr: "fichiers de tests", en: "test files" }), value: totals.tests, suffix: "+" },
            { label: "frameworks", value: totals.frameworks, suffix: "" },
          ].map((s) => (
            <div key={s.label} className="px-5 py-5" style={{ background: "var(--bg-card)" }}>
              <Counter value={s.value} suffix={s.suffix} className="block text-2xl lg:text-4xl font-semibold mb-1" />
              <span className="font-mono text-[9px] uppercase tracking-[0.25em]" style={{ color: "var(--fg-faint)" }}>{s.label}</span>
            </div>
          ))}
        </motion.div>

        <div className="flex flex-wrap gap-2 mb-6">
          {frameworkFilters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="flex items-center gap-2 px-4 py-2 rounded font-mono text-[10px] uppercase tracking-[0.15em] transition-all duration-300"
              style={{
                background: filter === f ? "var(--accent)" : "transparent",
                color: filter === f ? "var(--bg)" : "var(--fg-muted)",
                border: `1px solid ${filter === f ? "var(--accent)" : "var(--border-medium)"}`,
              }}
            >
              {f !== "all" && <FrameworkLogo framework={f} size={12} />}
              {f === "all" ? pick({ fr: "tous", en: "all" }) : FRAMEWORKS[f].label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-5 gap-4">
          <div className="lg:col-span-2 panel rounded-xl overflow-hidden hud-corners">
            <div className="flex items-center justify-between px-4 py-2.5" style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-elevated)" }}>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>rack_a // {visible.length} {pick({ fr: "nœuds", en: "nodes" })}</span>
              <span className="flex items-center gap-1.5 font-mono text-[10px]" style={{ color: "var(--fg-faint)" }}>
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#28C840" }} />{pick({ fr: "tous systèmes opérationnels", en: "all systems nominal" })}
              </span>
            </div>
            <div className="max-h-[420px] lg:max-h-[640px] overflow-y-auto" style={{ scrollbarWidth: "thin" }}>
              {visible.map((n, i) => {
                const isActive = n.id === active.id;
                return (
                  <button
                    key={n.id}
                    onClick={() => inspect(n.id)}
                    className="group w-full flex items-center gap-3 px-4 py-3 text-left transition-colors duration-200"
                    style={{
                      borderBottom: "1px solid var(--border-subtle)",
                      background: isActive ? "rgba(0,229,255,0.06)" : "transparent",
                      boxShadow: isActive ? "inset 2px 0 0 var(--accent)" : "none",
                    }}
                    data-cursor="inspect"
                  >
                    <span className="font-mono text-[9px] w-5" style={{ color: "var(--fg-faint)" }}>{String(i + 1).padStart(2, "0")}</span>
                    <span
                      className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isActive ? "animate-pulse" : ""}`}
                      style={{ background: isActive ? "var(--accent)" : "#28C840", boxShadow: isActive ? "0 0 8px var(--accent)" : "none" }}
                    />
                    <span className="flex-1 min-w-0">
                      <span
                        className="block truncate font-mono text-[11px] transition-colors duration-200 group-hover:text-[var(--fg)]"
                        style={{ color: isActive ? "var(--fg)" : "var(--fg-muted)" }}
                      >
                        {n.name}
                      </span>
                    </span>
                    <span className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.1em]" style={{ color: FRAMEWORKS[n.framework].color }}>
                      <FrameworkLogo framework={n.framework} size={12} />
                      <span className="hidden sm:inline">{FRAMEWORKS[n.framework].label}</span>
                    </span>
                    <span className="font-mono text-[10px] w-14 text-right" style={{ color: "var(--fg-faint)" }}>
                      {n.approx ? "~" : ""}{n.endpoints} ep
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div ref={inspectorRef} className="lg:col-span-3 panel rounded-xl overflow-hidden hud-corners tentacle-glow scroll-mt-24">
            <div className="flex items-center justify-between px-4 py-2.5" style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-elevated)" }}>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em] truncate" style={{ color: "var(--accent)" }}>{pick({ fr: "inspection", en: "inspect" })} // {active.id}</span>
              <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] flex-shrink-0" style={{ color: FRAMEWORKS[active.framework].color }}>
                <FrameworkLogo framework={active.framework} size={14} />
                {FRAMEWORKS[active.framework].label}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className="p-5 sm:p-6"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <h3 className="text-xl sm:text-2xl font-medium leading-tight mb-2">{active.name}</h3>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "var(--fg-muted)" }}>{active.summary}</p>

                <div className="grid grid-cols-3 gap-px mb-6 rounded-lg overflow-hidden" style={{ background: "var(--border-subtle)", border: "1px solid var(--border-subtle)" }}>
                  {[
                    { label: "endpoints", value: `${active.approx ? "~" : ""}${active.endpoints}` },
                    { label: "migrations", value: active.migrations ? String(active.migrations) : "—" },
                    { label: pick({ fr: "fichiers de tests", en: "test files" }), value: String(active.tests) },
                  ].map((m) => (
                    <div key={m.label} className="px-3 py-3" style={{ background: "var(--bg)" }}>
                      <span className="block text-lg sm:text-xl font-semibold">{m.value}</span>
                      <span className="font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: "var(--fg-faint)" }}>{m.label}</span>
                    </div>
                  ))}
                </div>

                <span className="block mb-3 font-mono text-[9px] uppercase tracking-[0.25em]" style={{ color: "var(--fg-faint)" }}>{pick({ fr: "// topologie", en: "// topology" })}</span>
                <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-0 mb-6">
                  <div className="flex sm:flex-col flex-wrap gap-1.5 sm:w-[30%]">
                    {active.clients.map((c) => (
                      <span key={c} className="px-2 py-1 rounded font-mono text-[9px] uppercase tracking-[0.1em] text-center" style={{ border: "1px solid var(--border-medium)", color: "var(--fg-muted)" }}>{c}</span>
                    ))}
                  </div>
                  <Wire />
                  <div
                    className="sm:w-[28%] px-3 py-4 rounded-lg text-center"
                    style={{ border: `1px solid ${FRAMEWORKS[active.framework].color}`, boxShadow: `0 0 24px ${FRAMEWORKS[active.framework].color}22`, background: "var(--bg)" }}
                  >
                    <span className="flex justify-center mb-2"><FrameworkLogo framework={active.framework} size={28} /></span>
                    <span className="block font-mono text-[9px] uppercase tracking-[0.2em] mb-1" style={{ color: "var(--fg-faint)" }}>api</span>
                    <span className="block font-mono text-[11px]" style={{ color: FRAMEWORKS[active.framework].color }}>{FRAMEWORKS[active.framework].label}</span>
                  </div>
                  <Wire />
                  <div className="flex sm:flex-col flex-wrap gap-1.5 sm:w-[30%]">
                    {active.infra.map((c) => (
                      <span key={c} className="px-2 py-1 rounded font-mono text-[9px] uppercase tracking-[0.1em] text-center" style={{ background: "var(--bg-elevated)", color: "var(--fg-muted)" }}>{c}</span>
                    ))}
                  </div>
                </div>

                <span className="block mb-3 font-mono text-[9px] uppercase tracking-[0.25em]" style={{ color: "var(--fg-faint)" }}>{pick({ fr: "// ingénierie", en: "// engineering" })}</span>
                <ul className="space-y-2 mb-6">
                  {active.highlights.map((h, i) => (
                    <motion.li
                      key={h}
                      className="flex gap-2.5 text-sm leading-relaxed"
                      style={{ color: "var(--fg-muted)" }}
                      initial={{ opacity: 0, x: -8 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + i * 0.08 }}
                    >
                      <span style={{ color: "var(--accent)" }}>▸</span>{h}
                    </motion.li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 mb-6">
                  {active.stack.map((t) => (
                    <span key={t} className="px-2 py-1 rounded font-mono text-[9px]" style={{ border: "1px solid var(--border-subtle)", color: "var(--fg-faint)" }}>{t}</span>
                  ))}
                </div>

                <div className="rounded-lg px-4 py-3 font-mono text-[10px] sm:text-[11px] leading-relaxed overflow-x-auto" style={{ background: "var(--bg)", border: "1px solid var(--border-subtle)" }}>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.25 }} className="whitespace-nowrap">
                    <span style={{ color: "var(--accent)" }}>$</span>{" "}
                    <span style={{ color: "var(--fg-muted)" }}>curl -X {active.sample[0]} /v1{active.sample[1]}</span>
                  </motion.div>
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }} className="whitespace-nowrap">
                    <span style={{ color: "#28C840" }}>← {active.sample[2]} {STATUS_TEXT[active.sample[2]]}</span>
                    <span style={{ color: "var(--fg-faint)" }}> · {latency(active.id)}ms · {pick({ fr: "trace simulée", en: "simulated trace" })}</span>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="mt-6 font-mono text-[10px]" style={{ color: "var(--fg-faint)" }}>
          <span style={{ color: "var(--accent)" }}>$</span> {pick({
            fr: "volumes comptés dans chaque dépôt · traces fictives · aucun code source, clé ou endpoint réel exposé",
            en: "volumes counted from each repository · traces are fictitious · no source code, keys or real endpoints exposed",
          })}
        </p>
      </div>

      <div className="tentacle-line mt-28 max-w-md mx-auto"></div>
    </section>
  );
};

const Wire = () => (
  <div className="relative hidden sm:block flex-1 h-px mx-2" style={{ background: "var(--border-medium)" }}>
    <motion.span
      className="absolute top-1/2 -translate-y-1/2 w-1.5 h-1.5 rounded-full"
      style={{ background: "var(--accent)", boxShadow: "0 0 8px var(--accent)" }}
      animate={{ left: ["0%", "100%"] }}
      transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
    />
  </div>
);

const defaultNodes: BackendNode[] = [
  {
    id: "rialto-room-api",
    name: "Rialto Room Service API",
    framework: "laravel",
    summary:
      "API du Room Service de l'Hôtel Rialto à San Pédro : les clients commandent en scannant un QR Code et le personnel traite les commandes en temps réel, de la cuisine à la réception.",
    endpoints: 74,
    migrations: 26,
    tests: 322,
    stack: ["Laravel 13", "PHP 8.5", "Sanctum", "Reverb", "PostgreSQL", "Redis", "Spatie Permission", "Spatie Activitylog", "Docker"],
    clients: ["QR menu", "staff space"],
    infra: ["PostgreSQL", "Redis queue", "Reverb websockets", "SMS · WhatsApp"],
    highlights: [
      "QR Codes par chambre, piscine et restaurant, révocables et comptés",
      "Paiement Mobile Money via Jèko avec webhook, prix toujours recalculés côté serveur",
      "Rôles cuisine, réception et administrateur, rapports et journal d'activité",
    ],
    en: {
      summary: "API for Hôtel Rialto's room service in San Pédro: guests order by scanning a QR code and staff handle orders in real time, from the kitchen to the front desk.",
      highlights: [
        "QR codes per room, poolside and restaurant table, revocable and counted",
        "Mobile Money payment through Jèko with a webhook, prices always recomputed on the server",
        "Kitchen, front desk and administrator roles, reports and activity log",
      ],
    },
    sample: ["POST", "/orders", 201],
  },
  {
    id: "kawaida-api",
    name: "Kawaida API",
    framework: "laravel",
    summary:
      "API de Kawaida, plateforme de fidélisation pour restaurants et fast-foods d'Abidjan : le client approche son téléphone d'un tag NFC ou scanne un QR code, sans application à installer.",
    endpoints: 96,
    migrations: 8,
    tests: 25,
    stack: ["Laravel 13", "Sanctum", "PostgreSQL", "Redis", "Query Builder", "Laravel Phone"],
    clients: ["NFC client page", "back-office"],
    infra: ["SQL database", "Redis queue"],
    highlights: [
      "Multi-restaurant avec isolation stricte des données de chaque établissement",
      "Fidélité par tampons, quiz, avis, récompenses et relances WhatsApp",
      "Client reconnu par appareil, sans compte ni mot de passe",
    ],
    en: {
      summary: "API for Kawaida, a loyalty platform for restaurants and fast-food outlets in Abidjan: customers tap an NFC tag or scan a QR code, with no app to install.",
      highlights: [
        "Multi-restaurant with strict per-venue data isolation",
        "Stamp loyalty, quiz, reviews, rewards and WhatsApp follow-ups",
        "Customers recognised by device, no account or password",
      ],
    },
    sample: ["POST", "/public/r/{slug}/identify", 200],
  },
  {
    id: "vigie-api",
    name: "Vigie API",
    framework: "python",
    summary:
      "API de Vigie, l'outil de conformité de la suite Fintrumites. Le système de l'établissement y envoie clients et opérations, et l'app mobile y valide les décaissements retenus.",
    endpoints: 14,
    tests: 3,
    stack: ["Python 3.12", "SQLite", "Jinja2", "httpx", "Docker"],
    clients: ["banking system", "mobile app", "web console"],
    infra: ["SQLite", "Webhooks"],
    highlights: [
      "Contrôle d'un décaissement avant son exécution",
      "Webhooks signés pour prévenir le système de l'établissement",
      "Journal d'audit chaîné, où toute modification se voit",
    ],
    en: {
      summary: "API for Vigie, the compliance tool in the Fintrumites suite. The institution's system sends customers and transactions to it, and the mobile app uses it to approve payouts on hold.",
      highlights: ["Checks a payout before it is executed", "Signed webhooks to notify the institution's system", "Chained audit log in which any change shows"],
    },
    sample: ["POST", "/checks", 201],
  },
  {
    id: "finsim-api",
    name: "FinSim API",
    framework: "ktor",
    summary:
      "API de FinSim, le simulateur de trading de la suite Fintrumites : comptes, marché, ordres fictifs et portefeuille, pour les apps Android, iPhone et web.",
    endpoints: 17,
    migrations: 4,
    tests: 7,
    stack: ["Ktor 2", "Kotlin", "Exposed", "PostgreSQL", "Redis", "Flyway", "JWT", "Docker"],
    clients: ["mobile app", "web app"],
    infra: ["PostgreSQL", "Redis", "CoinGecko"],
    highlights: [
      "Vrais prix crypto, gardés en cache dans Redis",
      "Ordres mis en pause quand un prix est périmé",
      "Sessions renouvelables et révocables sur tous les appareils",
    ],
    en: {
      summary: "API for FinSim, the trading simulator in the Fintrumites suite: accounts, market, simulated orders and portfolio, for the Android, iPhone and web apps.",
      highlights: ["Real crypto prices, cached in Redis", "Orders paused when a price is stale", "Sessions that can be renewed and revoked on every device"],
    },
    sample: ["GET", "/portfolio", 200],
  },
  {
    id: "transfertcm",
    name: "TransfertCM API",
    framework: "adonis",
    summary:
      "API de TransfertCM, plateforme de crédit, forfaits et mobile money au Cameroun. Elle sert l'application mobile, le back-office et l'espace des cabines qui exécutent les recharges.",
    endpoints: 260,
    approx: true,
    migrations: 61,
    tests: 69,
    stack: ["AdonisJS 7", "TypeScript", "Lucid", "VineJS", "PostgreSQL", "Redis", "BullMQ", "Socket.io", "S3"],
    clients: ["mobile app", "back-office", "cabin space"],
    infra: ["PostgreSQL", "Redis · BullMQ", "S3", "Socket.io"],
    highlights: [
      "Circuit breaker sur les prestataires de paiement",
      "Moteur d'attribution automatique des commandes aux cabines",
      "Anti-fraude, limitation de débit et protection de charge",
    ],
    en: {
      summary: "API for TransfertCM, a platform for airtime, data bundles and mobile money in Cameroon. It serves the mobile app, the back-office and the cabin space where top-ups are carried out.",
      highlights: ["Circuit breaker on payment providers", "Engine that automatically assigns orders to cabins", "Anti-fraud, rate limiting and load shedding"],
    },
    sample: ["POST", "/orders", 201],
  },
  {
    id: "jeko-api",
    name: "Jèko API",
    framework: "adonis",
    summary:
      "J'ai travaillé sur l'API de Jèko, plateforme de paiement qui expose des APIs partenaires, privées et d'administration pour les applications marchandes, le cockpit et les intégrations.",
    endpoints: 300,
    approx: true,
    migrations: 317,
    tests: 655,
    stack: ["AdonisJS 7", "TypeScript", "TypeSpec", "PostgreSQL", "Redis", "BullMQ", "OpenTelemetry", "S3"],
    clients: ["merchant app", "cockpit", "partners"],
    infra: ["PostgreSQL", "Redis · BullMQ", "S3", "OpenTelemetry"],
    highlights: [
      "Contrats d'API décrits en TypeSpec",
      "Files de traitement BullMQ instrumentées avec OpenTelemetry",
      "Plus de 650 fichiers de tests",
    ],
    en: {
      summary: "I worked on the API of Jèko, a payment platform exposing partner, private and admin APIs for merchant apps, the cockpit and integrations.",
      highlights: ["API contracts described in TypeSpec", "BullMQ job queues instrumented with OpenTelemetry", "Over 650 test files"],
    },
    sample: ["POST", "/payments", 201],
  },
  {
    id: "apci-api",
    name: "APCI API",
    framework: "laravel",
    summary:
      "API de l'Assemblée des Anciens Parlementaires de Côte d'Ivoire : contenu éditorial, annuaire, mémorial, documents, galeries, espace privé des membres et recherche.",
    endpoints: 207,
    migrations: 33,
    tests: 34,
    stack: ["Laravel 13", "PHP 8.4", "PostgreSQL", "Sanctum", "Spatie Permission", "Media Library", "Activity Log", "Pest"],
    clients: ["public site", "back-office", "member space"],
    infra: ["PostgreSQL", "Media storage"],
    highlights: [
      "Recherche plein texte PostgreSQL (tsvector et index GIN)",
      "Contenus traduits FR/EN stockés en jsonb",
      "Journal d'audit de toutes les actions d'administration",
    ],
    en: {
      summary: "API for the Assembly of Former Members of Parliament of Côte d'Ivoire: editorial content, directory, memorial, documents, galleries, private member space and search.",
      highlights: ["PostgreSQL full-text search (tsvector and GIN index)", "FR/EN translated content stored as jsonb", "Audit log of every administrative action"],
    },
    sample: ["GET", "/members?search=…", 200],
  },
  {
    id: "dgre-api",
    name: "SIGAPE-OH API",
    framework: "laravel",
    summary:
      "API de SIGAPE-OH, le système de gestion des autorisations de prélèvement d'eau de la DGRE (Ministère des Eaux et Forêts) : dépôt des demandes, instruction et délivrance.",
    endpoints: 138,
    migrations: 21,
    tests: 9,
    stack: ["Laravel", "PostgreSQL", "Sanctum", "Spatie Permission", "Activity Log"],
    clients: ["citizen portal", "back-office"],
    infra: ["PostgreSQL", "Document storage"],
    highlights: [
      "Workflow d'instruction en 9 étapes jusqu'à la signature du Ministre",
      "Chaque agent n'agit que sur les dossiers de son étape",
      "Journalisation de chaque transition du workflow",
    ],
    en: {
      summary: "API for SIGAPE-OH, the DGRE (Ministry of Water and Forests) system for managing water abstraction permits: application filing, review and issuance.",
      highlights: ["9-step review workflow up to the Minister's signature", "Each officer can only act on the files at their own step", "Every workflow transition is logged"],
    },
    sample: ["PATCH", "/applications/{id}/step", 200],
  },
  {
    id: "miaba-api",
    name: "MIABA API",
    framework: "laravel",
    summary:
      "API REST de MIABA, marketplace de mobilité. Le backend ne sert que du JSON, consommé par le front SvelteKit.",
    endpoints: 138,
    migrations: 44,
    tests: 37,
    stack: ["Laravel", "Sanctum", "Spatie Permission", "Media Library", "Query Builder", "Activity Log"],
    clients: ["SvelteKit front", "back-office"],
    infra: ["SQL database", "Media storage"],
    highlights: [
      "Filtres et tris déclaratifs avec Spatie Query Builder",
      "Rôles et permissions, journal d'activité",
    ],
    en: {
      summary: "REST API for MIABA, a mobility marketplace. The backend serves JSON only, consumed by the SvelteKit front end.",
      highlights: ["Declarative filters and sorting with Spatie Query Builder", "Roles and permissions, activity log"],
    },
    sample: ["GET", "/listings?filter[city]=…", 200],
  },
  {
    id: "transfertci-backend",
    name: "TransfertCI API",
    framework: "adonis",
    summary:
      "Nouveau backend de TransfertCI, migré depuis Supabase vers AdonisJS : transferts mobile money, gestion des cabines, support client et réseau social interne.",
    endpoints: 55,
    migrations: 141,
    tests: 17,
    stack: ["AdonisJS", "TypeScript", "Lucid", "VineJS", "PostgreSQL", "Redis", "BullMQ", "Socket.io", "S3"],
    clients: ["web app", "mobile app"],
    infra: ["PostgreSQL", "Redis · BullMQ", "S3", "Socket.io"],
    highlights: [
      "Migration de Supabase vers une API AdonisJS dédiée",
      "Webhooks des prestataires de paiement et portefeuille",
      "Temps réel avec Socket.io et adaptateur Redis",
    ],
    en: {
      summary: "New TransfertCI backend, migrated from Supabase to AdonisJS: mobile money transfers, cabin management, customer support and an internal social network.",
      highlights: ["Migration from Supabase to a dedicated AdonisJS API", "Payment provider and wallet webhooks", "Real time with Socket.io and the Redis adapter"],
    },
    sample: ["POST", "/transfers", 201],
  },
  {
    id: "ma-com-backend",
    name: "MaCom API",
    framework: "nest",
    summary:
      "Backend NestJS de MaCom, organisé en Domain-Driven Design avec une authentification complète.",
    endpoints: 143,
    tests: 10,
    stack: ["NestJS", "TypeScript", "Prisma", "Passport JWT", "Swagger"],
    clients: ["client apps"],
    infra: ["Prisma ORM", "SQL database"],
    highlights: [
      "Architecture Domain-Driven Design",
      "52 modèles de données décrits avec Prisma",
      "Documentation OpenAPI générée avec Swagger",
    ],
    en: {
      summary: "NestJS backend for MaCom, organised with Domain-Driven Design and full authentication.",
      highlights: ["Domain-Driven Design architecture", "52 data models described with Prisma", "OpenAPI documentation generated with Swagger"],
    },
    sample: ["POST", "/auth/login", 200],
  },
  {
    id: "lacantine-api",
    name: "Ma Cantine API",
    framework: "fastify",
    summary:
      "J'ai travaillé sur l'API de Ma Cantine, qui alimente l'application client, l'espace restaurateur, le back-office et le site vitrine.",
    endpoints: 42,
    migrations: 4,
    tests: 8,
    stack: ["Fastify", "TypeScript", "MikroORM", "PostgreSQL", "JWT", "TypeBox", "Argon2", "Sharp"],
    clients: ["client app", "restaurant app", "admin"],
    infra: ["PostgreSQL", "Uploads · Sharp", "Mail · SMS"],
    highlights: [
      "Une API pour quatre applications",
      "Validation des schémas avec TypeBox et mots de passe en Argon2",
    ],
    en: {
      summary: "I worked on the Ma Cantine API, which powers the customer app, the restaurant space, the back-office and the showcase site.",
      highlights: ["One API for four applications", "Schema validation with TypeBox and Argon2 password hashing"],
    },
    sample: ["GET", "/dishes?day=tomorrow", 200],
  },
  {
    id: "decor-de-reve",
    name: "Décor de Rêve API",
    framework: "laravel",
    summary:
      "J'ai travaillé sur l'API de Décor de Rêve : catalogue, stock, commandes clients, achats fournisseurs, bons de livraison et site vitrine.",
    endpoints: 117,
    migrations: 36,
    tests: 11,
    stack: ["Laravel", "Sanctum"],
    clients: ["back-office", "showcase site"],
    infra: ["SQL database", "Image storage"],
    highlights: [
      "Produits composés et mouvements de stock",
      "Chaîne complète : bon de commande, vente, livraison",
    ],
    en: {
      summary: "I worked on the Décor de Rêve API: catalogue, stock, customer orders, supplier purchases, delivery notes and showcase site.",
      highlights: ["Composite products and stock movements", "Full chain: purchase order, sale, delivery"],
    },
    sample: ["POST", "/sales-orders", 201],
  },
  {
    id: "agripilote-api",
    name: "AgriPilote API",
    framework: "laravel",
    summary:
      "J'ai travaillé sur l'API d'AgriPilote, qui organise les missions de traitement agricole par drone : parcelles, plantations, équipes de télépilotes et rapports.",
    endpoints: 102,
    migrations: 39,
    tests: 10,
    stack: ["Laravel", "Sanctum"],
    clients: ["back-office", "field teams"],
    infra: ["SQL database", "File storage"],
    highlights: [
      "Planification des missions drone et affectation des télépilotes",
      "Rapports de traitement journaliers par parcelle",
    ],
    en: {
      summary: "I worked on the AgriPilote API, which organises agricultural drone spraying missions: plots, plantations, drone pilot teams and reports.",
      highlights: ["Drone mission planning and pilot assignment", "Daily treatment reports per plot"],
    },
    sample: ["GET", "/missions", 200],
  },
  {
    id: "forage-backend",
    name: "Forage API",
    framework: "adonis",
    summary:
      "API de la plateforme de mise en relation pour les prestations de forage : clients, entreprises et administrateurs autour d'un appel d'offres.",
    endpoints: 55,
    migrations: 18,
    tests: 0,
    stack: ["AdonisJS", "TypeScript", "Lucid", "VineJS", "Nodemailer"],
    clients: ["client space", "company space", "admin"],
    infra: ["SQL database", "Documents", "Mail"],
    highlights: [
      "Workflow d'appel d'offres en 8 étapes",
      "Offres masquées entre prestataires concurrents",
    ],
    en: {
      summary: "API for the matchmaking platform for borehole drilling services: clients, companies and administrators around a call for tenders.",
      highlights: ["8-step call-for-tenders workflow", "Bids hidden between competing providers"],
    },
    sample: ["POST", "/projects/{id}/offers", 201],
  },
  {
    id: "catho-et-fier-api",
    name: "Catho et Fier API",
    framework: "laravel",
    summary:
      "Backend REST de l'application mobile catholique Catho et Fier.",
    endpoints: 62,
    migrations: 26,
    tests: 21,
    stack: ["Laravel 13", "PostgreSQL", "Redis", "JWT", "Laravel Reverb", "Firebase", "Stripe", "PayDunya", "S3"],
    clients: ["mobile app"],
    infra: ["PostgreSQL", "Redis", "S3", "Firebase"],
    highlights: [
      "Paiements Stripe et PayDunya",
      "Temps réel avec Laravel Reverb et notifications Firebase",
    ],
    en: {
      summary: "REST backend for the Catholic mobile app Catho et Fier.",
      highlights: ["Stripe and PayDunya payments", "Real time with Laravel Reverb and Firebase notifications"],
    },
    sample: ["GET", "/feed", 200],
  },
  {
    id: "as-mobile-api",
    name: "Axelle Sanogo API",
    framework: "laravel",
    summary:
      "API REST de la maroquinerie Axelle Sanogo, qui sert deux clients : l'application mobile (catalogue public) et le back-office (administration).",
    endpoints: 71,
    migrations: 19,
    tests: 10,
    stack: ["Laravel", "Sanctum"],
    clients: ["mobile app", "back-office"],
    infra: ["SQL database", "Image storage"],
    highlights: ["Une API pour une app mobile publique et un back-office d'administration"],
    en: {
      summary: "REST API for the Axelle Sanogo leather goods brand, serving two clients: the mobile app (public catalogue) and the back-office (administration).",
      highlights: ["One API for a public mobile app and an admin back-office"],
    },
    sample: ["GET", "/products?collection=…", 200],
  },
  {
    id: "poto-map-api",
    name: "Poto Map API",
    framework: "nest",
    summary:
      "J'ai travaillé sur l'API Poto Map : authentification par code OTP envoyé par SMS et gestion des utilisateurs.",
    endpoints: 6,
    tests: 1,
    stack: ["NestJS", "TypeScript", "TypeORM", "JWT"],
    clients: ["mobile app"],
    infra: ["SQL database", "SMS gateway"],
    highlights: ["Connexion sans mot de passe par OTP SMS"],
    en: {
      summary: "I worked on the Poto Map API: authentication with a one-time code sent by SMS, and user management.",
      highlights: ["Passwordless sign-in with SMS OTP"],
    },
    sample: ["POST", "/auth/otp", 201],
  },
];

export const BACKEND_NODES = defaultNodes;

export default ServerRoom;
