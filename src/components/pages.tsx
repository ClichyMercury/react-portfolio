import { useState, type ComponentType } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import HeroSection from "./HeroSection";
import ProfessionalBio from "./ProfessionalBio";
import ProjectsGrid, { PROJECTS, PROJECT_COUNT } from "./ProjectsGrid";
import SkillsSection from "./SkillsSection";
import ExperienceSection from "./ExperienceSection";
import TeamProjects from "./TeamProjects";
import OpenSourceSection from "./OpenSourceSection";
import ServerRoom, { BACKEND_NODES } from "./ServerRoom";
import MissionDebriefs from "./MissionDebriefs";
import ImperviousSection from "./ImperviousSection";
import KawaidaSection from "./KawaidaSection";
import FintrumitesSection from "./FintrumitesSection";
import ContactSection from "./ContactSection";
import { PageTitle } from "./SectionHeader";
import { useLocale, type Localized } from "@/i18n";
import { projectTitle } from "@/data/projectsI18n";
import type { PageKey } from "@/i18n/routes";
import { sample } from "@/lib/utils";

const COUNTRY_COUNT = new Set(PROJECTS.flatMap((p) => p.countries ?? [])).size;

const CLIENTS = ["Bridge Bank Group", "Transfert CI", "Ma Cantine", "Yemo", "Adjemin", "Jèko", "MaCom", "Medical Technology Partners"];

const PERSONAL_IDS = new Set(["2", "6", "8", "9", "17", "35", "36", "37", "67"]);
const WEB_POOL = PROJECTS.filter((p) => p.featured && !p.isPortrait && !PERSONAL_IDS.has(p.id));
const MOBILE_POOL = PROJECTS.filter((p) => p.isPortrait && !PERSONAL_IDS.has(p.id));

const pickFeatured = () => {
  const [mobile, extraMobile] = sample(MOBILE_POOL, 2);
  const [web, extraWeb] = sample(WEB_POOL, 2);
  return sample([mobile, web, Math.random() < 0.5 ? extraMobile : extraWeb], 3);
};

const Eyebrow = ({ children }: { children: string }) => (
  <div className="flex items-center gap-4 mb-6">
    <span className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>[ {children} ]</span>
    <div className="flex-1 tentacle-line" />
  </div>
);

const ProofStrip = () => {
  const { pick } = useLocale();
  const stats: { value: string; label: Localized }[] = [
    { value: "6+", label: { fr: "ans d'expérience", en: "years of experience" } },
    { value: `${PROJECT_COUNT}+`, label: { fr: "projets livrés", en: "projects delivered" } },
    { value: String(COUNTRY_COUNT), label: { fr: "pays de clients", en: "client countries" } },
    { value: String(BACKEND_NODES.length), label: { fr: "APIs en production", en: "APIs in production" } },
  ];

  return (
    <section aria-label={pick({ fr: "Chiffres clés", en: "Key figures" })} className="px-6 pt-8 pb-16 relative">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-px rounded-2xl overflow-hidden" style={{ background: "var(--border-subtle)", border: "1px solid var(--border-subtle)" }}>
          {stats.map((s, i) => (
            <motion.div key={s.value + i} className="flex flex-col gap-1 p-6 sm:p-8" style={{ background: "var(--bg)" }}
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}
            >
              <span className="text-4xl sm:text-5xl font-semibold tracking-tight" style={{ color: "var(--accent)" }}>{s.value}</span>
              <span className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--fg-muted)" }}>{pick(s.label)}</span>
            </motion.div>
          ))}
        </div>
        <p className="mt-8 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.2em] leading-loose" style={{ color: "var(--fg-faint)" }}>
          <span style={{ color: "var(--accent)" }}>{pick({ fr: "ils m'ont confié leurs produits", en: "trusted by" })} →</span>{" "}
          {CLIENTS.join(" · ")}
        </p>
      </div>
    </section>
  );
};

const FeaturedWork = () => {
  const { locale, pick, route } = useLocale();
  const [featured] = useState(pickFeatured);

  return (
    <section className="px-6 py-24 lg:py-32 relative">
      <div className="max-w-7xl mx-auto">
        <Eyebrow>{pick({ fr: "réalisations_récentes", en: "recent_work" })}</Eyebrow>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight uppercase">
            {pick({ fr: "Projets à la une", en: "Featured projects" })}
          </h2>
          <Link to={route("projects")} className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] hover:text-[var(--accent)]" style={{ color: "var(--fg-muted)" }}>
            {pick({ fr: `voir les ${PROJECT_COUNT} projets`, en: `see all ${PROJECT_COUNT} projects` })}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {featured.map((p, i) => (
            <motion.div key={p.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <Link to={route("projects")} className="group block panel hud-corners rounded-2xl overflow-hidden" data-cursor={pick({ fr: "voir", en: "view" })}>
                <div className="aspect-[16/10] overflow-hidden"
                  style={p.isPortrait ? { background: "radial-gradient(ellipse at 50% 60%, rgba(0,229,255,0.10), transparent 70%), var(--bg-elevated)" } : undefined}
                >
                  <img src={p.imageUrl} alt={projectTitle(p.id, locale, p.title)} loading="lazy"
                    className={`w-full h-full transition-transform duration-700 group-hover:scale-105 ${p.isPortrait ? "object-contain py-4" : "object-cover object-top"}`} />
                </div>
                <div className="p-5">
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] mb-2" style={{ color: "var(--accent)" }}>{p.category}</p>
                  <p className="font-medium leading-snug">{projectTitle(p.id, locale, p.title)}</p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Explore = () => {
  const { pick, route } = useLocale();
  const cards: { key: PageKey; num: string; title: Localized; text: Localized }[] = [
    {
      key: "cases", num: "02",
      title: { fr: "Études de cas", en: "Case studies" },
      text: { fr: `${BACKEND_NODES.length} APIs en production et les coulisses de mes missions : migrations, performances, sécurité.`, en: `${BACKEND_NODES.length} production APIs and the story behind my missions: migrations, performance, security.` },
    },
    {
      key: "about", num: "03",
      title: { fr: "À propos", en: "About" },
      text: { fr: "Mon parcours, mes compétences et les équipes avec qui j'ai travaillé.", en: "My background, my skills and the teams I've worked with." },
    },
    {
      key: "contact", num: "04",
      title: { fr: "Un projet ?", en: "A project?" },
      text: { fr: "Site web, application mobile ou plateforme : parlons-en. Réponse en moins de 24 h.", en: "Website, mobile app or platform: let's talk. Reply within 24 hours." },
    },
  ];

  return (
    <section className="px-6 py-16 relative">
      <div className="max-w-7xl mx-auto grid gap-5 md:grid-cols-3">
        {cards.map((c, i) => (
          <motion.div key={c.key} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <Link to={route(c.key)} className="group flex flex-col h-full gap-4 p-7 rounded-2xl panel hud-corners transition-shadow duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.12)]"
              style={c.key === "contact" ? { borderColor: "var(--accent)" } : undefined}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>{c.num} //</span>
              <span className="text-2xl font-semibold tracking-tight">{pick(c.title)}</span>
              <span className="flex-1 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>{pick(c.text)}</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" style={{ color: "var(--accent)" }} />
            </Link>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

const Products = () => {
  const { pick } = useLocale();
  return (
    <section aria-labelledby="products-title" className="py-16 relative">
      <div className="px-6">
        <div className="max-w-7xl mx-auto">
          <Eyebrow>{pick({ fr: "mes_produits", en: "my_products" })}</Eyebrow>
          <h2 id="products-title" className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight uppercase mb-10">
            {pick({ fr: "Mes produits", en: "My products" })}
          </h2>
        </div>
      </div>
      <KawaidaSection />
      <ImperviousSection />
      <FintrumitesSection />
    </section>
  );
};

export const HomePage = () => (
  <>
    <section id="hero"><HeroSection /></section>
    <ProofStrip />
    <FeaturedWork />
    <Explore />
    <Products />
  </>
);

export const ProjectsPage = () => (
  <>
    <PageTitle>
      <ProjectsGrid />
    </PageTitle>
    <Products />
    <TeamProjects />
    <OpenSourceSection />
  </>
);

export const CasesPage = () => (
  <>
    <PageTitle>
      <ServerRoom />
    </PageTitle>
    <MissionDebriefs />
  </>
);

export const AboutPage = () => (
  <>
    <PageTitle>
      <ProfessionalBio />
    </PageTitle>
    <SkillsSection />
    <ExperienceSection />
  </>
);

export const ContactPage = () => <ContactSection />;

export const PAGES: Record<PageKey, ComponentType> = {
  home: HomePage,
  projects: ProjectsPage,
  cases: CasesPage,
  about: AboutPage,
  contact: ContactPage,
};
