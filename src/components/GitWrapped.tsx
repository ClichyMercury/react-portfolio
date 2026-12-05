import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useLocale } from "@/i18n";

const USERNAME = "ClichyMercury";
const CARD = `https://git-wrapped.com/api/github/wrapped-card?username=${USERNAME}&theme=2`;

const GitWrapped = () => {
  const { pick } = useLocale();
  const [failed, setFailed] = useState(false);
  const [year] = useState(() => new Date().getFullYear());
  const PAGE = `https://git-wrapped.com/${year}/${USERNAME}`;

  if (failed) return null;

  return (
    <motion.div
      className="mt-16"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <div className="flex items-center gap-4 mb-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
          {`// github_wrapped_${year}`}
        </span>
        <div className="flex-1 tentacle-line" />
      </div>
      <a
        href={PAGE}
        target="_blank"
        rel="noopener noreferrer"
        className="group block panel hud-corners rounded-2xl overflow-hidden"
        data-cursor={pick({ fr: "ouvrir", en: "open" })}
      >
        <img
          src={CARD}
          alt={pick({ fr: `GitHub Wrapped ${year} de @${USERNAME}`, en: `@${USERNAME}'s GitHub Wrapped ${year}` })}
          width={1200}
          height={630}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="w-full h-auto block transition-transform duration-700 group-hover:scale-[1.01]"
        />
      </a>
      <a
        href={PAGE}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] hover:text-[var(--accent)] transition-colors"
        style={{ color: "var(--fg-faint)" }}
      >
        git-wrapped.com/{year}/{USERNAME}
        <ArrowUpRight className="h-3 w-3" />
      </a>
    </motion.div>
  );
};

export default GitWrapped;
