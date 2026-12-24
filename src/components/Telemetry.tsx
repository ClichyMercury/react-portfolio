import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import telemetry from "@/data/telemetry.json";
import { useLocale, type Locale, type Localized } from "@/i18n";

type Ring = "core" | "active" | "dormant";

const RING_STYLE: Record<Ring, { label: Localized; color: string }> = {
  core: { label: { fr: "cœur", en: "core" }, color: "var(--accent)" },
  active: { label: { fr: "actif", en: "active" }, color: "var(--fg-muted)" },
  dormant: { label: { fr: "dormant", en: "dormant" }, color: "var(--fg-faint)" },
};

const MONTH_NAMES: Localized<string[]> = {
  fr: ["Janv.", "Févr.", "Mars", "Avr.", "Mai", "Juin", "Juil.", "Août", "Sept.", "Oct.", "Nov.", "Déc."],
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
};

const formatMonth = (key: string, locale: Locale) => {
  const [y, m] = key.split("-");
  return `${MONTH_NAMES[locale][Number(m) - 1]} ${y}`;
};

const monthsBetween = (from: string, to: string) => {
  const [fy, fm] = from.split("-").map(Number);
  const [ty, tm] = to.split("-").map(Number);
  return (ty - fy) * 12 + (tm - fm);
};

const Telemetry = () => {
  const { locale, pick } = useLocale();
  const fmt = (key: string) => formatMonth(key, locale);
  const [hovered, setHovered] = useState<number | null>(null);
  const [showTable, setShowTable] = useState(false);
  const { months, stacks, totals, generatedAt, years } = telemetry;
  const [year, setYear] = useState(years[0].year);
  const current = years.find((y) => y.year === year) ?? years[0];
  const yearMonths = current.months;
  const daysInYear = (year % 4 === 0 && year % 100 !== 0) || year % 400 === 0 ? 366 : 365;

  const max = Math.max(...yearMonths.map((m) => m.contributions), 1);
  const latest = months[months.length - 1].month;
  const busiest = yearMonths.reduce((a, b) => (b.contributions > a.contributions ? b : a), yearMonths[0]);
  const shortMonth = (key: string) => MONTH_NAMES[locale][Number(key.slice(5, 7)) - 1];

  const rings = useMemo(
    () =>
      stacks.map((s) => {
        const share = s.commits / totals.commits;
        const ring: Ring = share >= 0.07 && monthsBetween(s.last, latest) <= 1 ? "core" : monthsBetween(s.last, latest) <= 3 ? "active" : "dormant";
        return { ...s, share, ring };
      }),
    [stacks, totals.commits, latest]
  );
  const stackMax = Math.max(...rings.map((s) => s.commits), 1);

  return (
    <motion.div
      className="mt-24"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center gap-3 mb-6 font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: "var(--fg-faint)" }}>
        <span style={{ color: "var(--accent)" }}>◉</span> {pick({ fr: "télémétrie // activité_git", en: "telemetry // git_activity" })}
        <div className="flex-1 tentacle-line" />
        <span>{pick({ fr: "synchro", en: "synced" })} {generatedAt}</span>
      </div>

      <div className="grid lg:grid-cols-5 gap-4">
        <div className="lg:col-span-3 panel rounded-xl p-5 sm:p-6 hud-corners">
          <div className="flex flex-wrap gap-1.5 mb-6" role="tablist" aria-label={pick({ fr: "Année", en: "Year" })}>
            {years.map((y) => {
              const active = y.year === year;
              return (
                <button
                  key={y.year}
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setYear(y.year);
                    setHovered(null);
                  }}
                  className="px-3 py-1.5 rounded font-mono text-[11px] tracking-[0.1em] transition-colors duration-300"
                  style={{
                    background: active ? "rgba(0,229,255,0.12)" : "transparent",
                    border: `1px solid ${active ? "var(--accent)" : "var(--border-subtle)"}`,
                    color: active ? "var(--accent)" : "var(--fg-muted)",
                  }}
                >
                  {y.year}
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
            {[
              { label: "contributions", value: current.total.toLocaleString(pick({ fr: "fr-FR", en: "en-US" })) },
              { label: pick({ fr: "jours actifs", en: "active days" }), value: `${current.activeDays}/${daysInYear}` },
              { label: pick({ fr: "mois record", en: "peak month" }), value: busiest.contributions ? shortMonth(busiest.month) : "—" },
              { label: pick({ fr: "plus longue série", en: "longest streak" }), value: pick({ fr: `${current.longestStreak} j`, en: `${current.longestStreak} d` }) },
            ].map((k) => (
              <div key={k.label}>
                <span className="block text-xl sm:text-2xl font-semibold leading-tight">{k.value}</span>
                <span className="font-mono text-[9px] uppercase tracking-[0.2em]" style={{ color: "var(--fg-faint)" }}>{k.label}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between mb-2">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--fg-muted)" }}>{pick({ fr: `contributions github par mois · ${year}`, en: `github contributions per month · ${year}` })}</span>
            <button
              onClick={() => setShowTable((v) => !v)}
              className="font-mono text-[10px] uppercase tracking-[0.15em] transition-colors hover:text-[var(--accent)]"
              style={{ color: "var(--fg-faint)" }}
              aria-expanded={showTable}
            >
              {showTable ? pick({ fr: "graphique", en: "chart" }) : pick({ fr: "tableau", en: "table" })}
            </button>
          </div>

          {showTable ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-x-4 gap-y-1 font-mono text-[11px]">
              {yearMonths.map((m) => (
                <div key={m.month} className="flex justify-between gap-2" style={{ color: "var(--fg-muted)" }}>
                  <span style={{ color: "var(--fg-faint)" }}>{shortMonth(m.month)}</span>
                  <span>{m.contributions}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="relative">
              <div className="absolute inset-x-0 bottom-0 h-px" style={{ background: "var(--border-medium)" }} />
              <div key={year} className="relative flex items-end gap-1 sm:gap-1.5 h-44" onMouseLeave={() => setHovered(null)}>
                {yearMonths.map((m, i) => (
                  <div
                    key={m.month}
                    className="relative flex-1 h-full flex items-end"
                    onMouseEnter={() => setHovered(i)}
                    onFocus={() => setHovered(i)}
                    tabIndex={0}
                    aria-label={`${fmt(m.month)}${pick({ fr: " :", en: ":" })} ${m.contributions} contributions`}
                  >
                    <motion.div
                      className="w-full rounded-t"
                      style={{
                        background: "var(--accent)",
                        opacity: hovered === null || hovered === i ? 0.9 : 0.35,
                        minHeight: m.contributions ? 2 : 0,
                      }}
                      initial={{ height: 0 }}
                      whileInView={{ height: `${(m.contributions / max) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: i * 0.03, ease: [0.19, 1, 0.22, 1] }}
                    />
                    {hovered === i && (
                      <div
                        className={`absolute bottom-full mb-2 z-10 px-2.5 py-1.5 rounded whitespace-nowrap font-mono text-[10px] pointer-events-none ${
                          i < 4 ? "left-0" : i > 7 ? "right-0" : "left-1/2 -translate-x-1/2"
                        }`}
                        style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-medium)", color: "var(--fg)" }}
                      >
                        {fmt(m.month)} · <span style={{ color: "var(--accent)" }}>{m.contributions}</span> contributions
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <div className="flex gap-1 sm:gap-1.5 mt-2">
                {yearMonths.map((m) => (
                  <span key={m.month} className="flex-1 text-center font-mono text-[9px]" style={{ color: "var(--fg-faint)" }}>
                    <span className="sm:hidden">{shortMonth(m.month).charAt(0)}</span>
                    <span className="hidden sm:inline">{shortMonth(m.month)}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-2 panel rounded-xl p-5 sm:p-6 hud-corners">
          <div className="flex items-center justify-between mb-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em]" style={{ color: "var(--fg-muted)" }}>{pick({ fr: "radar des stacks · commits", en: "stack radar · commits" })}</span>
            <div className="flex gap-3">
              {(Object.keys(RING_STYLE) as Ring[]).map((r) => (
                <span key={r} className="flex items-center gap-1.5 font-mono text-[9px] uppercase tracking-[0.15em]" style={{ color: "var(--fg-faint)" }}>
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: RING_STYLE[r].color }} />{pick(RING_STYLE[r].label)}
                </span>
              ))}
            </div>
          </div>
          <ul className="space-y-2.5">
            {rings.map((s, i) => (
              <li key={s.name} className="grid grid-cols-[104px_1fr_auto] items-center gap-3" title={pick({ fr: `${s.name} : ${s.commits} commits dans ${s.repos} dépôts, dernier commit ${fmt(s.last)}`, en: `${s.name}: ${s.commits} commits in ${s.repos} repos, last commit ${fmt(s.last)}` })}>
                <span className="flex items-center gap-2 font-mono text-[11px] truncate" style={{ color: "var(--fg)" }}>
                  <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: RING_STYLE[s.ring].color }} />
                  {s.name}
                </span>
                <span className="relative h-1.5 rounded-full overflow-hidden" style={{ background: "var(--bg-elevated)" }}>
                  <motion.span
                    className="absolute inset-y-0 left-0 rounded-full"
                    style={{ background: RING_STYLE[s.ring].color }}
                    initial={{ width: 0 }}
                    whileInView={{ width: `${(s.commits / stackMax) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: 0.1 + i * 0.05 }}
                  />
                </span>
                <span className="font-mono text-[10px] text-right" style={{ color: "var(--fg-muted)" }}>
                  {s.commits} <span style={{ color: "var(--fg-faint)" }}>· {s.repos}r</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 font-mono text-[9px] leading-relaxed" style={{ color: "var(--fg-faint)" }}>
            {pick({
              fr: "cœur : ≥7 % des commits et utilisé ce mois-ci · actif : utilisé ces 3 derniers mois · dormant : plus ancien. Calculé à partir de l'historique git, sans lecture du code.",
              en: "core: ≥7% of commits and used this month · active: used in the last 3 months · dormant: older. Derived from git history, no code read.",
            })}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default Telemetry;
