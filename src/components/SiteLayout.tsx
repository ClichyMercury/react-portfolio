import { useState, useEffect, useRef, type ReactNode } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import CustomCursor from "./CustomCursor";
import ScrollProgress from "./ScrollProgress";
import Terminal from "./fx/Terminal";
import SoundToggle from "./fx/SoundToggle";
import Magnetic from "./fx/Magnetic";
import LanguageSwitcher from "./LanguageSwitcher";
import { useLocale, type Localized } from "@/i18n";
import { SERVICE_KEYS, routeKeyFromPath, type PageKey, type RouteKey } from "@/i18n/routes";

export const LOGO_SRC = "/images/logo-gs.png";

export const NAV: { key: PageKey; label: Localized; num: string }[] = [
  { key: "home", label: { fr: "accueil", en: "home" }, num: "00" },
  { key: "projects", label: { fr: "projets", en: "projects" }, num: "01" },
  { key: "cases", label: { fr: "etudes_de_cas", en: "case_studies" }, num: "02" },
  { key: "about", label: { fr: "a_propos", en: "about" }, num: "03" },
  { key: "contact", label: { fr: "contact", en: "contact" }, num: "04" },
];

const SERVICE_LABELS: Partial<Record<RouteKey, Localized>> = {
  web: { fr: "Création de site web à Abidjan", en: "Web development in Abidjan" },
  mobile: { fr: "Application mobile en Côte d'Ivoire", en: "Mobile app development in Ivory Coast" },
  freelance: { fr: "Développeur freelance en Afrique de l'Ouest", en: "Freelance developer in West Africa" },
};

const SOCIALS = [
  { name: "GitHub", href: "https://github.com/ClichyMercury", icon: "M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" },
  { name: "LinkedIn", href: "https://www.linkedin.com/in/gael-yad-eugene-sassan-17a69b1b6/", icon: "M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" },
];

const SiteLayout = ({ children }: { children: ReactNode }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const { pathname, hash } = useLocation();
  const { pick, route } = useLocale();
  const current = routeKeyFromPath(pathname);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      const delta = y - lastY.current;
      if (Math.abs(delta) > 6) {
        setHidden(delta > 0 && y > 140);
        lastY.current = y;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) setHidden(false);
  }, [menuOpen]);

  useEffect(() => {
    setMenuOpen(false);
    setHidden(false);
    if (hash) {
      requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }));
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  const nav = NAV.map((n) => ({ ...n, label: pick(n.label), to: route(n.key) }));

  return (
    <div className="min-h-screen" style={{ background: "var(--bg)", color: "var(--fg)" }}>
      <CustomCursor />
      <ScrollProgress />
      <Terminal />
      <SoundToggle />

      <motion.header
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-700 ${scrolled ? "backdrop-blur-xl" : ""}`}
        style={{
          background: scrolled ? "rgba(5,6,10,0.85)" : "transparent",
          borderBottom: scrolled ? "1px solid var(--border-subtle)" : "1px solid transparent",
        }}
        initial={{ y: -100 }}
        animate={{ y: hidden ? "-110%" : 0 }}
        transition={{ duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
      >
        <div className="max-w-7xl mx-auto px-6 py-3.5">
          <div className="flex justify-between items-center">
            <Magnetic strength={0.25}>
              <Link to={route("home")} className="flex items-center gap-2.5" aria-label={pick({ fr: "Accueil", en: "Home" })}>
                <img src={LOGO_SRC} alt="" width={28} height={28} className="h-7 w-7 rounded-md object-cover" />
                <span className="font-mono text-[11px] tracking-[0.15em]" style={{ color: "var(--fg-muted)" }}>
                  gs<span style={{ color: "var(--accent)" }}>.</span>dev
                </span>
              </Link>
            </Magnetic>

            <nav className="hidden lg:flex items-center gap-6">
              {nav.slice(1).map((i) => {
                const active = current === i.key;
                return (
                  <Link key={i.key} to={i.to} aria-current={active ? "page" : undefined}
                    className="relative font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-300 hover:text-[var(--accent)]"
                    style={{ color: active ? "var(--accent)" : "var(--fg-muted)" }}
                  >
                    <span style={{ color: active ? "var(--accent)" : "var(--fg-faint)" }}>{i.num}.</span>{i.label}
                    {active && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute -bottom-1.5 left-0 right-0 h-[1px]"
                        style={{ background: "var(--accent)", boxShadow: "0 0 8px rgba(0,229,255,0.6)" }}
                      />
                    )}
                  </Link>
                );
              })}
              <LanguageSwitcher />
              <Link
                to={route("cv")}
                className="px-3 py-1.5 rounded font-mono text-[10px] uppercase tracking-[0.15em] transition-colors duration-300 hover:text-[var(--bg)] hover:bg-[var(--accent)]"
                style={{ border: "1px solid var(--accent)", color: "var(--accent)" }}
              >
                cv
              </Link>
            </nav>

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? pick({ fr: "Fermer le menu", en: "Close menu" }) : pick({ fr: "Ouvrir le menu", en: "Open menu" })}
              className="relative z-[200] flex lg:hidden items-center gap-2 transition-colors"
              style={{ color: "var(--fg-muted)" }}
            >
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] hidden sm:block">
                {menuOpen ? pick({ fr: "fermer", en: "close" }) : "menu"}
              </span>
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-[150] flex items-center justify-center"
            style={{ background: "var(--bg)" }}
            initial={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 40px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 40px) 40px)" }}
            transition={{ duration: 0.6, ease: [0.19, 1, 0.22, 1] }}
          >
            <nav className="flex flex-col items-start gap-1 px-8">
              {nav.map((item, i) => (
                <motion.div key={item.key}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ delay: i * 0.06, duration: 0.5, ease: [0.19, 1, 0.22, 1] }}
                >
                  <Link to={item.to} onClick={() => setMenuOpen(false)} className="group flex items-baseline gap-5 py-2.5">
                    <span className="font-mono text-[10px]" style={{ color: "var(--accent)" }}>{item.num}</span>
                    <span
                      className="font-mono text-3xl sm:text-5xl uppercase tracking-tight transition-all duration-300 group-hover:text-[var(--accent)] group-hover:translate-x-2"
                      style={{ color: current === item.key ? "var(--accent)" : "var(--fg-muted)" }}
                    >{item.label}</span>
                  </Link>
                </motion.div>
              ))}
            </nav>
            <motion.div className="absolute bottom-12 flex items-center gap-8"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
            >
              {SOCIALS.map((l) => (
                <a key={l.name} href={l.href} target="_blank" rel="noopener noreferrer"
                  className="font-mono text-[11px] uppercase tracking-[0.2em] transition-colors animated-underline"
                  style={{ color: "var(--fg-faint)" }}
                >{l.name.toLowerCase()}</a>
              ))}
              <Link to={route("cv")} className="font-mono text-[11px] uppercase tracking-[0.2em]" style={{ color: "var(--accent)" }}>cv</Link>
              <span onClick={() => setMenuOpen(false)}>
                <LanguageSwitcher className="text-[11px]" />
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-[1]">{children}</main>

      <footer className="relative overflow-hidden" style={{ borderTop: "1px solid var(--border-subtle)" }}>
        <div className="relative flex flex-col items-center pt-20 pb-8 px-6">
          <p aria-hidden="true" className="font-semibold uppercase tracking-tight leading-none text-center select-none pointer-events-none mb-10 text-[70px] sm:text-[110px] lg:text-[180px]"
            style={{ color: "transparent", WebkitTextStroke: "1px var(--border-medium)" }}
          >
            SASSAN
          </p>

          <div className="relative z-10 w-full max-w-7xl mx-auto">
            <nav aria-label={pick({ fr: "Pages", en: "Pages" })} className="flex flex-wrap justify-center gap-6 mb-10">
              {nav.map((l) => (
                <Link key={l.key} to={l.to}
                  className="font-mono text-[10px] uppercase tracking-[0.2em] transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--fg-faint)" }}
                >{l.label}</Link>
              ))}
            </nav>

            <nav aria-label="Services" className="flex flex-col items-center gap-3 mb-10">
              <span className="font-mono text-[9px] uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
                // services
              </span>
              <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
                {SERVICE_KEYS.map((key) => (
                  <Link key={key} to={route(key)}
                    className="font-mono text-[10px] tracking-[0.1em] transition-colors hover:text-[var(--accent)]"
                    style={{ color: "var(--fg-faint)" }}
                  >{SERVICE_LABELS[key] ? pick(SERVICE_LABELS[key]) : key}</Link>
                ))}
              </div>
            </nav>

            <div className="flex justify-center gap-4 mb-10">
              {SOCIALS.map((s) => (
                <Magnetic key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.name}
                    className="flex p-3 rounded-lg transition-all duration-300 hover:text-[var(--accent)] hud-corners"
                    style={{ border: "1px solid var(--border-subtle)", color: "var(--fg-faint)" }}
                  >
                    <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 24 24"><path d={s.icon} /></svg>
                  </a>
                </Magnetic>
              ))}
            </div>

            <div className="tentacle-line mb-6" />

            <div className="flex flex-col sm:flex-row justify-between items-center gap-3 font-mono text-[10px] tracking-wider" style={{ color: "var(--fg-faint)" }}>
              <div className="flex items-center gap-3">
                <img src={LOGO_SRC} alt="" width={16} height={16} className="h-4 w-4 rounded-sm object-cover opacity-60" />
                <span>© {new Date().getFullYear()} gael_sassan — {pick({ fr: "tous droits réservés", en: "all rights reserved" })}</span>
              </div>
              <span className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#28C840" }} />
                {pick({ fr: "système opérationnel — conçu avec react + caféine", en: "system operational — built with react + caffeine" })}
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default SiteLayout;
