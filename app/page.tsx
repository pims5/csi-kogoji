"use client";

import { useState } from "react";

type Locale = "FR" | "EN" | "WO";

const copy = {
  FR: {
    access: "Entrer dans KƆGƆJI",
    eyebrow: "CSI  /  CƆUSƆUM INC",
    label: "INTELLIGENCE LOGISTIQUE TERRESTRE",
    headline: "Un clic.",
    accent: "L’univers s’ouvre.",
    intro: "Toute la maîtrise des opérations terrestres, réunie dans un espace clair. Vos missions, vos infrastructures et vos preuves — accessibles au bon moment.",
    note: "Un espace unique. Une lecture simple. Une maîtrise complète.",
    proof: "PREUVE D’ABORD",
    footer: "Depuis le 31 août 2022",
  },
  EN: {
    access: "Enter KƆGƆJI",
    eyebrow: "CSI  /  CƆUSƆUM INC",
    label: "LAND LOGISTICS INTELLIGENCE",
    headline: "One click.",
    accent: "Your world opens.",
    intro: "Complete command of land operations in one clear space. Missions, infrastructure and evidence — available when you need them.",
    note: "One space. Clear insight. Complete control.",
    proof: "EVIDENCE FIRST",
    footer: "Since 31 August 2022",
  },
  WO: {
    access: "Dugg ci KƆGƆJI",
    eyebrow: "CSI  /  CƆUSƆUM INC",
    label: "XAM-XAMU LOGISTIK BU SUUF",
    headline: "Benn clic.",
    accent: "Sa àddina bi ubbeeku.",
    intro: "Saytu liggéeyu transport bu suuf ci benn béréb bu leer. Missions, infrastructure ak seede — fekk leen boo leen soxla.",
    note: "Benn béréb. Xool bu leer. Saytu bu mat.",
    proof: "SEEDE JËKK",
    footer: "Li dale ci 31 août 2022",
  },
} satisfies Record<Locale, Record<string, string>>;

const locales: Locale[] = ["FR", "EN", "WO"];

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("FR");
  const t = copy[locale];

  return (
    <main className="kogoji-entry">
      <header className="topbar">
        <a className="brand" href="/" aria-label="KƆGƆJI — accueil">
          <span className="brand-name">KƆGƆJI</span>
          <span className="brand-divider" />
          <span className="brand-owner">CSI | CƆUSƆUM INC</span>
        </a>
        <div className="top-actions">
          <div className="locale-switch" aria-label="Choisir la langue">
            {locales.map((item) => (
              <button key={item} type="button" className={locale === item ? "locale active" : "locale"} onClick={() => setLocale(item)} aria-pressed={locale === item}>{item}</button>
            ))}
          </div>
        </div>
      </header>

      <section className="hero kogoji-entry-hero">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</p>
          <p className="overline">{t.label}</p>
          <h1>{t.headline}<br /><em>{t.accent}</em></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="primary-button" href="/dashboard">{t.access}<span aria-hidden="true">↗</span></a>
          </div>
          <div className="hero-footnote"><span className="line" />{t.note}</div>
        </div>

        <div className="visual-stage" role="img" aria-label="Schéma conceptuel d'un réseau logistique terrestre KƆGƆJI">
          <div className="visual-grain" />
          <div className="sun-halo" />
          <div className="sun-disc" />
          <div className="horizon-glow" />
          <div className="distant-shore"><i /><i /><i /><i /><i /><i /></div>
          <div className="sea sea-back" />
          <div className="sea sea-front" />
          <div className="land-terminal-visual" aria-hidden="true">
            <div className="terminal-orbit terminal-orbit-one" />
            <div className="terminal-orbit terminal-orbit-two" />
            <div className="terminal-grid" />
            <div className="terminal-route terminal-route-a"><i /><i /><i /></div>
            <div className="terminal-route terminal-route-b"><i /><i /></div>
            <div className="terminal-hub"><span>CSI</span><b>KƆGƆJI</b><small>TERRE · FLUX · PREUVE</small></div>
            <div className="terminal-node terminal-node-one"><i /><span>ORIGINE</span><b>01</b></div>
            <div className="terminal-node terminal-node-two"><i /><span>CONTRÔLE</span><b>02</b></div>
            <div className="terminal-node terminal-node-three"><i /><span>DESTINATION</span><b>03</b></div>
            <div className="terminal-coordinate">14° 43' N&nbsp;&nbsp; 17° 28' W</div>
          </div>
          <div className="visual-caption"><span>KƆGƆJI</span><span>LAND · NETWORK · TRACEABILITY</span></div>
          <div className="visual-vertical">TERRE · FLUX · TRAÇABILITÉ</div>
          <div className="visual-orbit" />
        </div>
        <div className="hero-bottomline"><span>{t.proof}</span><span>{t.footer}</span><span>CSI</span></div>
      </section>
    </main>
  );
}
