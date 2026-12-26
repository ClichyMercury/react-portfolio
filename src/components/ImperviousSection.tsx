import ProductPanel, { type Product } from "./ProductPanel";

const SITE = "https://impervious.gsdot.dev";

export const IMPERVIOUS: Product = {
  id: "impervious",
  name: "Impervious",
  site: SITE,
  signal: "#E8400C",
  logo: "/images/logo-impervious.webp",
  tagline: { fr: "Le bouclier qui protège ce site contre les robots.", en: "The shield protecting this site from bots." },
  intro: {
    fr: "Une suite de cybersécurité où chaque outil a un rôle : trouver les failles avant la mise en ligne, arrêter les attaques en direct, retrouver leurs traces après coup, ou protéger les personnes contre les arnaques. Chacun est écrit dans le langage le mieux adapté à son terrain.",
    en: "A cybersecurity suite where each tool has one role: finding flaws before going live, stopping attacks live, finding their traces afterwards, or protecting people from scams. Each one is written in the language that best suits its job.",
  },
  apps: [
    {
      name: "Vallorum",
      logo: "/images/logos-outils/vallorum.webp",
      note: { fr: "Rempart et app d'alertes, en bêta", en: "Rampart and alert app, in beta" },
      platforms: ["server", "android", "iphone", "mac", "windows", "linux"],
      text: {
        fr: "Le rempart en direct. Il se place devant un site ou une API sans changer leur code, observe le comportement des visiteurs et bloque les robots. L'app envoie les alertes sur le téléphone.",
        en: "The live rampart. It sits in front of a website or API without changing their code, watches how visitors behave and blocks bots. The app sends alerts to the phone.",
      },
      tech: ["Go", "SQLite", "Flutter"],
      url: `${SITE}/app.html`,
    },
    {
      name: "Nubium",
      logo: "/images/logos-outils/nubium.webp",
      note: { fr: "Service hébergé", en: "Hosted service" },
      platforms: ["web"],
      text: {
        fr: "Le même moteur que Vallorum, sans serveur à gérer, pour les apps créées avec Lovable, Bolt ou Tempo. Un scan montre d'abord ce qui est ouvert à tout le monde.",
        en: "The same engine as Vallorum with no server to manage, for apps built with Lovable, Bolt or Tempo. A scan first shows what is open to everyone.",
      },
      tech: ["Go", "Docker"],
      url: `${SITE}/scanner.html`,
    },
    {
      name: "Scan CI",
      logo: "/images/logos-outils/scan-ci.webp",
      note: { fr: "Contrôle du code avant la mise en ligne", en: "Code check before going live" },
      platforms: ["terminal", "docker"],
      text: {
        fr: "Le contrôle avant la mise en ligne. À chaque pull request, sur GitHub ou GitLab, il cherche les failles du code, les dépendances vulnérables et les secrets oubliés, et peut bloquer le merge. Le code ne quitte jamais la machine.",
        en: "The check before going live. On every pull request, on GitHub or GitLab, it looks for code flaws, vulnerable dependencies and forgotten secrets, and can block the merge. The code never leaves the machine.",
      },
      tech: ["Semgrep", "Trivy", "Gitleaks", "Docker"],
      url: `${SITE}/scan-ci.html`,
    },
    {
      name: "Indicium",
      logo: "/images/logos-outils/indicium.webp",
      note: { fr: "Audit hors ligne, en terminal ou en app de bureau", en: "Offline audit, in the terminal or as a desktop app" },
      platforms: ["terminal", "mac", "windows", "linux", "docker"],
      text: {
        fr: "L'audit après attaque. Il lit les journaux d'un site, d'une API ou d'un serveur et en tire un rapport de preuves. Rien ne sort de la machine.",
        en: "The post-attack audit. It reads the logs of a website, API or server and turns them into an evidence report. Nothing leaves the machine.",
      },
      tech: ["Python", "Sigma", "YARA"],
      url: `${SITE}/artex.html`,
    },
    {
      name: "Invictum",
      logo: "/images/logos-outils/invictum.webp",
      note: { fr: "App grand public, en bêta", en: "Consumer app, in beta" },
      platforms: ["android", "iphone", "mac", "windows"],
      text: {
        fr: "Contre les arnaques au mobile money : sur Android, le téléphone prévient à voix haute quand un appelant réclame un code. Sur ordinateur, il signale ce qui s'installe sans accord.",
        en: "Against mobile money scams: on Android, the phone warns out loud when a caller asks for a code. On computers, it flags anything that installs itself without consent.",
      },
      tech: ["Kotlin", "Swift", "Go"],
      url: `${SITE}/invictum.html`,
    },
  ],
};

const ImperviousSection = () => <ProductPanel product={IMPERVIOUS} />;

export default ImperviousSection;
