import ProductPanel, { type Product } from "./ProductPanel";

export const KAWAIDA: Product = {
  id: "kawaida",
  name: "Kawaida",
  site: "https://kawaida.gsdot.dev",
  signal: "#E85D04",
  logo: "/images/logo-kawaida.webp",
  tagline: {
    fr: "Fidélité, avis Google et quiz pour les restaurants d'Abidjan, d'un tap sur le téléphone.",
    en: "Loyalty cards, Google reviews and quizzes for Abidjan restaurants, in one phone tap.",
  },
  intro: {
    fr: "Un présentoir avec un tag NFC et un QR code est posé sur la table. Le client approche son téléphone et une page web légère s'ouvre, sans application à installer. Le restaurateur suit tout depuis son propre espace.",
    en: "A stand with an NFC tag and a QR code sits on the table. The customer brings their phone close and a lightweight web page opens, with no app to install. The restaurant owner follows everything from their own space.",
  },
  apps: [
    {
      name: { fr: "Page client", en: "Customer page" },
      note: { fr: "Carte de fidélité sans application", en: "Loyalty card with no app" },
      platforms: ["web", "nfc", "qr"],
      text: {
        fr: "La carte de tampons, le quiz de la semaine, les avis et les récompenses. Pensée pour rester rapide en 3G et sur les petits téléphones Android.",
        en: "The stamp card, the weekly quiz, reviews and rewards. Designed to stay fast on 3G and on small Android phones.",
      },
      tech: ["SvelteKit", "TypeScript", "Tailwind CSS"],
    },
    {
      name: { fr: "Kawaida Pro", en: "Kawaida Pro" },
      note: { fr: "Back-office du restaurateur", en: "Back office for restaurant owners" },
      platforms: ["web"],
      text: {
        fr: "Les clients inscrits, les récompenses à remettre, les avis, le classement du quiz et les messages WhatsApp prêts à envoyer.",
        en: "Registered customers, rewards to hand out, reviews, the quiz leaderboard and WhatsApp messages ready to send.",
      },
      tech: ["SvelteKit", "TypeScript", "Tailwind CSS", "Playwright"],
    },
    {
      name: { fr: "API Kawaida", en: "Kawaida API" },
      note: { fr: "Serveur commun aux deux interfaces", en: "Server shared by both interfaces" },
      text: {
        fr: "Les règles de fidélité, les quiz, les avis et le consentement des clients, avec une protection contre les tampons abusifs.",
        en: "Loyalty rules, quizzes, reviews and customer consent, with protection against stamp abuse.",
      },
      tech: ["Laravel", "PHP", "Redis", "Pest"],
    },
  ],
};

const KawaidaSection = () => <ProductPanel product={KAWAIDA} />;

export default KawaidaSection;
