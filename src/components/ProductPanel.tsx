import { useId, useState, type ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Globe, QrCode, Server, Terminal, type LucideIcon } from "lucide-react";
import { useLocale, type Localized } from "@/i18n";
import { PLATFORM_ICONS, PLATFORM_LABELS, toolIcon, type PlatformKey } from "@/lib/productIcons";

export interface ProductApp {
  name: string | Localized;
  logo?: string;
  note: Localized;
  platforms?: PlatformKey[];
  text: Localized;
  tech: string[];
  url?: string;
}

export interface Product {
  id: string;
  name: string;
  site: string;
  signal: string;
  logo: string;
  tagline: Localized;
  intro: Localized;
  apps: ProductApp[];
}

const PLATFORM_GLYPHS: Partial<Record<PlatformKey, LucideIcon>> = { web: Globe, qr: QrCode, server: Server, terminal: Terminal };

const IconRow = ({ title, children }: { title: string; children: ReactNode }) => (
  <div>
    <p className="mb-2 text-xs" style={{ color: "var(--fg-muted)" }}>{title}</p>
    <ul className="flex flex-wrap gap-2">{children}</ul>
  </div>
);

const IconChip = ({ label, src, glyph: Glyph }: { label: string; src?: string; glyph?: LucideIcon }) => (
  <li className="inline-flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs" style={{ background: "var(--bg)", border: "1px solid var(--border-subtle)" }}>
    {src && <img src={src} alt="" width={16} height={16} loading="lazy" className="h-4 w-4 object-contain" />}
    {Glyph && <Glyph className="h-4 w-4" aria-hidden="true" />}
    {label}
  </li>
);

const ProductPanel = ({ product }: { product: Product }) => {
  const { pick } = useLocale();
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const label = (v: string | Localized) => (typeof v === "string" ? v : pick(v));
  const { id, name, site, signal, logo, tagline, intro, apps } = product;

  return (
    <section id={id} className="px-6 py-2.5 relative">
      <motion.div
        className="relative z-10 max-w-7xl mx-auto rounded-xl panel hud-corners"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="flex flex-col lg:flex-row lg:items-center gap-6 p-6 sm:p-8">
          <img
            src={logo}
            alt=""
            width={56}
            height={56}
            className="h-14 w-14 flex-shrink-0 rounded-xl"
            style={{ boxShadow: "0 0 0 1px var(--border-subtle)" }}
          />
          <div className="flex-1">
            <p className="font-mono text-[10px] uppercase tracking-[0.25em] mb-2" style={{ color: signal }}>
              {pick({ fr: "// mon produit", en: "// my product" })}
            </p>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight leading-tight">
              {name}<span style={{ color: signal }}>.</span>{" "}
              <span style={{ color: "var(--fg-muted)" }}>{pick(tagline)}</span>
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 lg:flex-col lg:items-stretch">
            <a
              href={site}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${pick({ fr: "Découvrir", en: "Discover" })} ${name}`}
              className="flex items-center justify-between gap-2 px-5 py-2.5 rounded font-mono text-[11px] uppercase tracking-[0.15em] text-white transition-opacity hover:opacity-90"
              style={{ background: signal }}
              data-cursor={pick({ fr: "visiter", en: "visit" })}
            >
              {pick({ fr: "découvrir", en: "discover" })}<ArrowUpRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls={panelId}
              className="flex items-center justify-between gap-2 px-5 py-2.5 rounded font-mono text-[11px] uppercase tracking-[0.15em] transition-colors hover:bg-white/5"
              style={{ border: "1px solid var(--border-subtle)" }}
            >
              {pick({ fr: "comment c'est fait", en: "how it's built" })}
              <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
            </button>
          </div>
        </div>

        <div
          id={panelId}
          className={`grid transition-all duration-500 motion-reduce:transition-none ${open ? "grid-rows-[1fr] visible" : "grid-rows-[0fr] invisible"}`}
        >
          <div className="overflow-hidden">
            <div className="px-6 sm:px-8 pt-6 pb-8" style={{ borderTop: "1px solid var(--border-subtle)" }}>
              <p className="max-w-3xl text-base leading-relaxed mb-6" style={{ color: "var(--fg-muted)" }}>{pick(intro)}</p>
              <ul className={`grid gap-4 md:grid-cols-2 ${apps.length === 3 ? "lg:grid-cols-3" : ""}`}>
                {apps.map((app) => (
                  <li key={label(app.name)} className="flex flex-col gap-4 p-5 rounded-lg" style={{ background: "var(--bg-elevated)", border: "1px solid var(--border-subtle)" }}>
                    <div className="flex items-center gap-4">
                      {app.logo && (
                        <img src={app.logo} alt="" width={48} height={48} loading="lazy" className="h-12 w-12 flex-shrink-0 rounded-[11px]" style={{ boxShadow: "0 0 0 1px var(--border-subtle)" }} />
                      )}
                      <div>
                        <h4 className="text-lg font-semibold tracking-tight">
                          {app.url ? (
                            <a href={app.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline">
                              {label(app.name)}<ArrowUpRight className="h-4 w-4" style={{ color: signal }} />
                            </a>
                          ) : label(app.name)}
                        </h4>
                        <p className="mt-1 text-xs" style={{ color: signal }}>{pick(app.note)}</p>
                      </div>
                    </div>
                    <p className="flex-1 text-sm leading-relaxed" style={{ color: "var(--fg-muted)" }}>{pick(app.text)}</p>
                    {app.platforms && (
                      <IconRow title={pick({ fr: "Disponible sur", en: "Available on" })}>
                        {app.platforms.map((key) => (
                          <IconChip key={key} label={pick(PLATFORM_LABELS[key])} src={PLATFORM_ICONS[key]} glyph={PLATFORM_GLYPHS[key]} />
                        ))}
                      </IconRow>
                    )}
                    <IconRow title={pick({ fr: "Construit avec", en: "Built with" })}>
                      {app.tech.map((name) => <IconChip key={name} label={name} src={toolIcon(name)} />)}
                    </IconRow>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default ProductPanel;
