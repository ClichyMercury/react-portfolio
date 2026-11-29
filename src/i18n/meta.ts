import type { Locale, Localized } from "./index";
import type { RouteKey } from "./routes";
import { SERVICES } from "@/content/services";

type Meta = { title: Localized; description: Localized };

const PAGES: Record<"home" | "projects" | "cases" | "about" | "contact" | "cv", Meta> = {
  home: {
    title: {
      fr: "Gaël Sassan — Développeur web & mobile à Abidjan, Côte d'Ivoire",
      en: "Gaël Sassan — Web & Mobile Developer in Abidjan, Ivory Coast",
    },
    description: {
      fr: "Développeur freelance à Abidjan. 6+ ans à créer des sites web, des plateformes (React, SvelteKit) et des applications mobiles (Flutter) pour des banques, la santé et des startups en Côte d'Ivoire et en Afrique de l'Ouest. 90+ projets livrés.",
      en: "Freelance software developer in Abidjan. 6+ years building websites, web platforms (React, SvelteKit) and mobile apps (Flutter) for banks, health services and startups across Ivory Coast and West Africa. 90+ projects delivered.",
    },
  },
  projects: {
    title: {
      fr: "Projets — sites web, applications mobiles et plateformes | Gaël Sassan",
      en: "Projects — websites, mobile apps and platforms | Gaël Sassan",
    },
    description: {
      fr: "90+ projets livrés en Côte d'Ivoire et en Afrique de l'Ouest : applications Flutter, plateformes React et SvelteKit, fintech, santé, e-commerce et back-offices.",
      en: "90+ projects delivered across Ivory Coast and West Africa: Flutter apps, React and SvelteKit platforms, fintech, health, e-commerce and back-offices.",
    },
  },
  cases: {
    title: {
      fr: "Études de cas — APIs, migrations et coulisses techniques | Gaël Sassan",
      en: "Case studies — APIs, migrations and engineering notes | Gaël Sassan",
    },
    description: {
      fr: "Les APIs et backends en production (AdonisJS, Laravel, Supabase) et les comptes rendus de missions : migrations, performances, sécurité et choix d'architecture.",
      en: "Production APIs and backends (AdonisJS, Laravel, Supabase) and mission debriefs: migrations, performance, security and architecture decisions.",
    },
  },
  about: {
    title: {
      fr: "À propos — parcours et compétences de Gaël Sassan, développeur à Abidjan",
      en: "About — background and skills of Gaël Sassan, developer in Abidjan",
    },
    description: {
      fr: "Développeur web et mobile basé à Abidjan depuis 6+ ans : parcours, compétences (Flutter, React, SvelteKit, Laravel, cloud) et expériences en entreprise et en freelance.",
      en: "Web and mobile developer based in Abidjan for 6+ years: background, skills (Flutter, React, SvelteKit, Laravel, cloud) and company and freelance experience.",
    },
  },
  contact: {
    title: {
      fr: "Contact — discutons de votre projet | Gaël Sassan, développeur à Abidjan",
      en: "Contact — let's talk about your project | Gaël Sassan, developer in Abidjan",
    },
    description: {
      fr: "Un site, une application mobile ou une plateforme à construire ? Écrivez-moi par e-mail ou sur LinkedIn, réponse en moins de 24 h.",
      en: "A website, mobile app or platform to build? Reach me by email or LinkedIn, reply within 24 hours.",
    },
  },
  cv: {
    title: {
      fr: "CV — Gaël Sassan, développeur web & mobile à Abidjan",
      en: "Resume — Gaël Sassan, Software Developer in Abidjan",
    },
    description: {
      fr: "CV de Gaël Sassan, développeur basé à Abidjan, Côte d'Ivoire : 6+ ans de Flutter, React et SvelteKit, produits web et mobiles pour la banque, la santé et les startups.",
      en: "Resume of Gaël Sassan, software developer based in Abidjan, Ivory Coast: 6+ years of Flutter, React and SvelteKit, web and mobile products for banking, health and startups.",
    },
  },
};

export const pageMeta = (key: RouteKey, locale: Locale) => {
  const meta = key in PAGES ? PAGES[key as keyof typeof PAGES] : SERVICES[key as keyof typeof SERVICES];
  return { title: meta.title[locale], description: meta.description[locale] };
};
