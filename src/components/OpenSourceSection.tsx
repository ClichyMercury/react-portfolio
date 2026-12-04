import { motion } from "framer-motion";
import { GitMerge, GitPullRequest, ArrowUpRight } from "lucide-react";
import SectionHeader from "./SectionHeader";
import SectionRail from "./fx/SectionRail";
import { useLocale, type Localized } from "@/i18n";

interface PullRequest {
  number: number;
  title: string;
  merged: boolean;
  additions: number;
  deletions: number;
}

interface Contribution {
  repo: string;
  language: string;
  languageColor: string;
  description: Localized<string>;
  pulls: PullRequest[];
}

const CONTRIBUTIONS: Contribution[] = [
  {
    repo: "Tz-dev0/orberus",
    language: "Rust",
    languageColor: "#DEA584",
    description: {
      fr: "Outil macOS qui choisit automatiquement le bon compte Claude Code ou Codex selon le dossier dans lequel on travaille. Une commande et une app de barre des menus.",
      en: "macOS tool that automatically picks the right Claude Code or Codex account for the folder you are working in. A command and a menu bar app.",
    },
    pulls: [
      { number: 58, title: "fix: end quietly when the output is closed, instead of panicking", merged: false, additions: 37, deletions: 0 },
      { number: 55, title: "fix: keep a user status line that ends in statusline, and stop chained loops", merged: true, additions: 102, deletions: 6 },
      { number: 54, title: "refactor: hash the keychain entry name with sha2 instead of shasum", merged: true, additions: 202, deletions: 42 },
      { number: 48, title: "fix: clearer doctor check for the default profile, and rule count grammar", merged: false, additions: 34, deletions: 3 },
      { number: 47, title: "fix: warn when a path rule names a folder that does not exist", merged: true, additions: 64, deletions: 4 },
      { number: 46, title: "fix: warn when a signed-in profile's keychain entry is not found", merged: true, additions: 125, deletions: 20 },
      { number: 45, title: "fix: call shasum, security, ps and plutil by their full path", merged: true, additions: 31, deletions: 5 },
      { number: 44, title: "fix: let an empty .orberus-profile fall through to the parent folder", merged: true, additions: 16, deletions: 2 },
    ],
  },
  {
    repo: "mooosmad/oraimo-island-mac",
    language: "Swift",
    languageColor: "#F05138",
    description: {
      fr: "App de barre des menus pour Mac qui affiche une popup à la connexion des écouteurs et casques Oraimo, avec la photo du modèle et le niveau de batterie de chaque appareil.",
      en: "Mac menu bar app that shows a popup when Oraimo earbuds and headphones connect, with the model's photo and each device's battery level.",
    },
    pulls: [
      { number: 4, title: "feat: replace blank app icon with a drawn icon", merged: true, additions: 72, deletions: 0 },
      { number: 3, title: "feat: support SpaceBuds Neo and fix battery and device selection", merged: true, additions: 146, deletions: 43 },
    ],
  },
];

const ALL_PULLS = CONTRIBUTIONS.flatMap((c) => c.pulls);
const MERGED_COUNT = ALL_PULLS.filter((p) => p.merged).length;

const OpenSourceSection = () => {
  const { pick } = useLocale();

  return (
    <section id="open-source" className="py-32 lg:py-44 px-6 relative">
      <SectionRail index="01.3" label="open_source" motif="leds" />
      <div className="relative z-10 max-w-5xl mx-auto">
        <SectionHeader
          index="01.3"
          label="open_source"
          title={pick({ fr: "Contributions", en: "Open Source" })}
          titleHighlight={pick({ fr: "Open Source", en: "Contributions" })}
          description={pick({
            fr: "Des pull requests envoyées à des projets open source d'autres développeurs, relues puis fusionnées par leurs mainteneurs.",
            en: "Pull requests sent to other developers' open source projects, reviewed and merged by their maintainers.",
          })}
        />

        <div className="space-y-6">
          {CONTRIBUTIONS.map((c, i) => {
            const merged = c.pulls.filter((p) => p.merged).length;
            return (
              <motion.div
                key={c.repo}
                className="panel rounded-xl overflow-hidden hud-corners"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <a
                  href={`https://github.com/${c.repo}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex flex-col gap-3 px-5 sm:px-6 py-5 transition-colors duration-300 hover:bg-[rgba(0,229,255,0.03)]"
                  style={{ background: "var(--bg-elevated)", borderBottom: "1px solid var(--border-subtle)" }}
                  data-cursor={pick({ fr: "ouvrir", en: "open" })}
                >
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                    <span className="font-mono text-sm sm:text-base font-medium group-hover:text-[var(--accent)] transition-colors">{c.repo}</span>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px]" style={{ color: "var(--fg-muted)" }}>
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: c.languageColor }} />
                      {c.language}
                    </span>
                    <span className="ml-auto inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.15em]" style={{ color: "var(--fg-faint)" }}>
                      {pick({
                        fr: `${c.pulls.length} PR · ${merged} fusionnée${merged > 1 ? "s" : ""}`,
                        en: `${c.pulls.length} PRs · ${merged} merged`,
                      })}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>{pick(c.description)}</p>
                </a>

                <ul>
                  {c.pulls.map((pr, idx) => (
                    <li key={pr.number} style={{ borderBottom: idx < c.pulls.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
                      <a
                        href={`https://github.com/${c.repo}/pull/${pr.number}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 px-5 sm:px-6 py-3 transition-colors duration-300 hover:bg-[rgba(0,229,255,0.03)]"
                        data-cursor="PR"
                      >
                        {pr.merged ? (
                          <GitMerge className="h-4 w-4 flex-shrink-0" style={{ color: "#A371F7" }} />
                        ) : (
                          <GitPullRequest className="h-4 w-4 flex-shrink-0" style={{ color: "#3FB950" }} />
                        )}
                        <span className="flex-1 min-w-0 font-mono text-[11px] sm:text-xs leading-relaxed sm:truncate" style={{ color: "var(--fg)" }}>{pr.title}</span>
                        <span className="hidden sm:inline flex-shrink-0 font-mono text-[10px]">
                          <span style={{ color: "#3FB950" }}>+{pr.additions}</span>{" "}
                          <span style={{ color: "#F85149" }}>−{pr.deletions}</span>
                        </span>
                        <span className="flex-shrink-0 font-mono text-[10px] w-10 text-right" style={{ color: "var(--fg-faint)" }}>#{pr.number}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-6 font-mono text-[10px]" style={{ color: "var(--fg-faint)" }}>
          <span style={{ color: "var(--accent)" }}>$</span>{" "}
          {pick({
            fr: `${ALL_PULLS.length} pull requests · ${MERGED_COUNT} fusionnées · ${CONTRIBUTIONS.length} dépôts`,
            en: `${ALL_PULLS.length} pull requests · ${MERGED_COUNT} merged · ${CONTRIBUTIONS.length} repositories`,
          })}
        </div>
      </div>
    </section>
  );
};

export default OpenSourceSection;
