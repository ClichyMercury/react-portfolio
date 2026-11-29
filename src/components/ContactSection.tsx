import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import SectionRail from "./fx/SectionRail";
import DecodeText from "./fx/DecodeText";
import { useLocale } from "@/i18n";

const ContactSection = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const headingY = useTransform(scrollYProgress, [0, 0.4], [60, 0]);
  const headingOpacity = useTransform(scrollYProgress, [0, 0.3], [0, 1]);
  const formY = useTransform(scrollYProgress, [0.1, 0.5], [40, 0]);
  const formOpacity = useTransform(scrollYProgress, [0.1, 0.4], [0, 1]);
  const { locale, pick, route } = useLocale();

  return (
    <section ref={ref} id="contact" className="min-h-screen py-32 lg:py-44 px-6 relative flex items-center">
      <SectionRail index="04" label="transmission" motif="sweep" />
      <div className="relative z-10 max-w-3xl mx-auto w-full">
        <motion.div className="mb-16" style={{ y: headingY, opacity: headingOpacity }}>
          <div className="flex items-center gap-4 mb-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.3em]" style={{ color: "var(--accent)" }}>
              [ 04 // transmission ]
            </span>
            <div className="flex-1 tentacle-line" />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-7xl font-semibold leading-[0.95] tracking-tight uppercase">
            <DecodeText key={`open-${locale}`} text={pick({ fr: "Canal", en: "Open" })} className="block" />
            <span className="block" style={{ color: "transparent", WebkitTextStroke: "1px var(--accent)" }}>
              <DecodeText key={`channel-${locale}`} text={pick({ fr: "Ouvert", en: "Channel" })} delay={250} />
            </span>
          </h1>
          <p className="mt-6 text-sm md:text-base max-w-md leading-relaxed" style={{ color: "var(--fg-muted)" }}>
            {pick({ fr: "Prêt à donner vie à vos idées ? Envoyez une transmission — réponse en moins de 24 h.", en: "Ready to bring your ideas to life? Send a transmission — response time < 24h." })}
          </p>
        </motion.div>

        <motion.div style={{ y: formY, opacity: formOpacity }}>
          <div className="panel rounded-2xl overflow-hidden hud-corners tentacle-glow">
            <div className="flex items-center justify-between px-5 py-3" style={{ borderBottom: "1px solid var(--border-subtle)", background: "var(--bg-elevated)" }}>
              <span className="font-mono text-[10px] uppercase tracking-[0.25em]" style={{ color: "var(--accent)" }}>
                {pick({ fr: "canaux_comm — 3 actifs", en: "comm_channels — 3 active" })}
              </span>
              <span className="flex items-center gap-2 font-mono text-[10px]" style={{ color: "var(--fg-faint)" }}>
                <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: "#28C840" }} />
                {pick({ fr: "signal fort", en: "signal strong" })}
              </span>
            </div>
            <div className="p-4 sm:p-6 grid sm:grid-cols-3 gap-3">
              {[
                {
                  label: "email",
                  value: "gaelelscientifico@gmail.com",
                  action: pick({ fr: "ecrire( )", en: "compose( )" }),
                  href: pick({ fr: "mailto:gaelelscientifico@gmail.com?subject=Discussion%20projet", en: "mailto:gaelelscientifico@gmail.com?subject=Project%20discussion" }),
                  icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm18 2l-10 7L2 6",
                },
                {
                  label: "linkedin",
                  value: "gael-yad-eugene-sassan",
                  action: pick({ fr: "connecter( )", en: "connect( )" }),
                  href: "https://www.linkedin.com/in/gael-yad-eugene-sassan-17a69b1b6/",
                  icon: "M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 2a2 2 0 110 4 2 2 0 010-4z",
                },
                {
                  label: "github",
                  value: "ClichyMercury",
                  action: pick({ fr: "inspecter( )", en: "inspect( )" }),
                  href: "https://github.com/ClichyMercury",
                  icon: "M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22",
                },
              ].map((ch, i) => (
                <motion.a
                  key={ch.label}
                  href={ch.href}
                  target={ch.label === "email" ? undefined : "_blank"}
                  rel="noopener noreferrer"
                  className="group relative flex flex-col gap-3 p-5 rounded-xl transition-all duration-300 hover:shadow-[0_0_30px_rgba(0,229,255,0.12)] hud-corners"
                  style={{ background: "var(--bg)", border: "1px solid var(--border-subtle)" }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  viewport={{ once: true }}
                  whileHover={{ y: -4 }}
                  data-cursor={pick({ fr: "ouvrir", en: "open" })}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.25em]" style={{ color: "var(--fg-faint)" }}>
                      ch_{String(i + 1).padStart(2, "0")} // {ch.label}
                    </span>
                    <svg className="h-4 w-4 transition-colors duration-300 group-hover:text-[var(--accent)]" style={{ color: "var(--fg-faint)" }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d={ch.icon} />
                    </svg>
                  </div>
                  <span className="font-mono text-[11px] break-all" style={{ color: "var(--fg)" }}>{ch.value}</span>
                  <span className="mt-auto font-mono text-[10px] uppercase tracking-[0.2em] transition-colors duration-300 group-hover:text-[var(--accent)]" style={{ color: "var(--fg-muted)" }}>
                    {ch.action} →
                  </span>
                </motion.a>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3 font-mono text-[10px]" style={{ borderTop: "1px solid var(--border-subtle)", color: "var(--fg-faint)" }}>
              <span><span style={{ color: "var(--accent)" }}>$</span> {pick({ fr: "temps_reponse_moyen: < 24h · fuseau: GMT (Abidjan)", en: "avg_response_time: < 24h · timezone: GMT (Abidjan)" })}</span>
              <Link to={route("cv")} className="uppercase tracking-[0.2em] transition-colors hover:text-[var(--accent)]" style={{ color: "var(--fg-muted)" }}>
                {pick({ fr: "ouvrir cv.pdf →", en: "open resume.pdf →" })}
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
