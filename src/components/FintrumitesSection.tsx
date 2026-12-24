import ProductPanel, { type Product } from "./ProductPanel";

export const FINTRUMITES: Product = {
  id: "fintrumites",
  name: "Fintrumites",
  site: "https://fintrumites.gsdot.dev",
  signal: "#12996B",
  logo: "/images/logo-fintrumites.svg",
  tagline: {
    fr: "La suite finance pour l'UEMOA : conformité LBC/FT avec Vigie, apprentissage du trading avec FinSim.",
    en: "The finance suite for the WAEMU zone: AML/CFT compliance with Vigie, learning to trade with FinSim.",
  },
  intro: {
    fr: "Trois outils indépendants qui partagent la même identité et la même exigence. Chacun a son serveur et son app mobile, pour travailler au bureau comme en déplacement.",
    en: "Three independent tools sharing the same identity and the same standards. Each has its own server and mobile app, for work at the office or on the move.",
  },
  apps: [
    {
      name: "Vigie",
      logo: "/images/logos-outils/vigie.svg",
      note: { fr: "Conformité, avec démo publique", en: "Compliance, with a public demo" },
      platforms: ["web", "android", "iphoneBeta"],
      text: {
        fr: "Surveille les opérations, compare les clients aux listes de sanctions et prépare les déclarations. L'app mobile permet d'approuver ou de refuser un décaissement retenu.",
        en: "Monitors transactions, checks customers against sanctions lists and prepares reports. The mobile app lets a manager approve or refuse a payout on hold.",
      },
      tech: ["Python", "SQLite", "Flutter"],
      url: "https://vigie.fintrumites.gsdot.dev",
    },
    {
      name: "FinSim",
      logo: "/images/logos-outils/finsim.svg",
      note: { fr: "Simulateur de trading", en: "Trading simulator" },
      platforms: ["web", "android", "iphoneBeta"],
      text: {
        fr: "Apprendre le trading sans risque, avec de l'argent fictif et de vrais prix crypto. Une seule base de code Kotlin sert les trois plateformes.",
        en: "Learn to trade without risk, with virtual money and real crypto prices. A single Kotlin codebase serves all three platforms.",
      },
      tech: ["Kotlin Multiplatform", "Compose", "Ktor", "PostgreSQL", "Redis"],
      url: "https://finsim.fintrumites.gsdot.dev",
    },
    {
      name: "Flair",
      logo: "/images/logos-outils/flair.svg",
      note: { fr: "En test interne", en: "In internal testing" },
      text: {
        fr: "L'actualité des marchés décodée : annonces économiques et mouvements brutaux expliqués en français par une IA, avec des résultats mesurés après frais.",
        en: "Market news decoded: economic announcements and sudden moves explained in French by an AI, with results measured after fees.",
      },
      tech: ["Python", "Claude", "Flutter"],
    },
  ],
};

const FintrumitesSection = () => <ProductPanel product={FINTRUMITES} />;

export default FintrumitesSection;
