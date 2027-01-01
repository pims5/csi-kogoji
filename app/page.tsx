"use client";

import { useState } from "react";

type Locale = "FR" | "EN" | "WO";

const copy = {
  FR: {
    eyebrow: "CSI  |  CƆUSƆUM INC",
    headline: "La logistique terrestre,",
    accent: "en toute maîtrise.",
    intro:
      "Une vision claire des opérations portuaires terrestres. Des informations fiables, des missions traçables et des preuves accessibles.",
    explore: "Explorer KƆGƆJI",
    access: "Accès plateforme",
    label: "INTELLIGENCE PORTUAIRE & LOGISTIQUE",
    proof: "PREUVE D’ABORD",
    card1: "Opérations",
    card1d: "Missions, transporteurs et marchandises réunis dans un même espace.",
    card2: "Infrastructures",
    card2d: "Zones, terminaux et actifs documentés avec leurs sources.",
    card3: "Conformité",
    card3d: "Références douanières, fiscales et portuaires vérifiables.",
    footer: "Une plateforme de CSI | CƆUSƆUM INC",
    note: "Visuel d’ambiance illustratif — aucune position maritime en temps réel.",
  },
  EN: {
    eyebrow: "CSI  |  CƆUSƆUM INC",
    headline: "Land logistics,",
    accent: "under control.",
    intro:
      "A clear view of land-based port operations. Reliable information, traceable missions and accessible evidence.",
    explore: "Explore KƆGƆJI",
    access: "Platform access",
    label: "PORT & LOGISTICS INTELLIGENCE",
    proof: "EVIDENCE FIRST",
    card1: "Operations",
    card1d: "Missions, carriers and cargo brought together in one workspace.",
    card2: "Infrastructure",
    card2d: "Zones, terminals and assets documented with their sources.",
    card3: "Compliance",
    card3d: "Verifiable customs, tax and port references.",
    footer: "A platform by CSI | CƆUSƆUM INC",
    note: "Illustrative visual environment — no live maritime positions.",
  },
  WO: {
    eyebrow: "CSI  |  CƆUSƆUM INC",
    headline: "Yoonu yëngu-yëngu yi,",
    accent: "ci tegu ak maandu.",
    intro:
      "Xoolal liggéeyu logistik bu aju ci wetu port yi. Xibaar yu wóor, liggéey yuñ man a toppatoo, ak seede yiñ man a seet.",
    explore: "Ubbil KƆGƆJI",
    access: "Dugg ci plateforme bi",
    label: "XAM-XAMU PORT AK LOGISTIK",
    proof: "SEede JËKK",
    card1: "Liggéey yi",
    card1d: "Missions, transporteurs ak yëf yi ci benn béréb.",
    card2: "Jëmmalin yi",
    card2d: "Barab yi, terminaux yi ak jumtukaay yi ak seen dëgg-dëgg.",
    card3: "Yoon ak sàrt",
    card3d: "Xibaar yuñ man a seet ci douane, xaalis ak port.",
    footer: "Plateforme bu CSI | CƆUSƆUM INC",
    note: "Nataal ngir taaru rekk — du wone gaal yi ci dëgg-dëgg.",
  },
} satisfies Record<Locale, Record<string, string>>;

const locales: Locale[] = ["FR", "EN", "WO"];

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("FR");
  const t = copy[locale];

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="KƆGƆJI accueil">
          <span className="brand-mark">K</span>
          <span className="brand-name">KƆGƆJI</span>
          <span className="brand-divider" />
          <span className="brand-owner">CSI</span>
        </a>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#vision">{locale === "EN" ? "Vision" : locale === "WO" ? "Xalaat" : "Vision"}</a>
          <a href="#services">{locale === "EN" ? "Services" : locale === "WO" ? "Liggéey yi" : "Services"}</a>
          <a href="#principle">{locale === "EN" ? "Our principle" : locale === "WO" ? "Sunu ndigël" : "Notre principe"}</a>
        </nav>
        <details className="mobile-menu">
          <summary aria-label={locale === "EN" ? "Open navigation" : locale === "WO" ? "Ubbil menu" : "Ouvrir la navigation"}>
            <span className="menu-lines"><i /><i /></span>
            <span>{locale === "EN" ? "Menu" : locale === "WO" ? "Menu" : "Menu"}</span>
          </summary>
          <nav className="mobile-nav" aria-label="Navigation mobile">
            <a href="#vision">{locale === "EN" ? "Vision" : locale === "WO" ? "Xalaat" : "Vision"}</a>
            <a href="#services">{locale === "EN" ? "Services" : locale === "WO" ? "Liggéey yi" : "Services"}</a>
            <a href="#principle">{locale === "EN" ? "Our principle" : locale === "WO" ? "Sunu ndigël" : "Notre principe"}</a>
            <a href="#access">{t.access}</a>
          </nav>
        </details>
        <div className="top-actions">
          <div className="locale-switch" aria-label="Choisir la langue">
            {locales.map((item) => (
              <button
                key={item}
                type="button"
                className={locale === item ? "locale active" : "locale"}
                onClick={() => setLocale(item)}
                aria-pressed={locale === item}
              >
                {item}
              </button>
            ))}
          </div>
          <a className="login-link" href="#access">{t.access}<span>↗</span></a>
        </div>
      </header>

      <section className="hero" id="vision">
        <div className="hero-grid" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</p>
          <p className="overline">{t.label}</p>
          <h1>{t.headline}<br /><em>{t.accent}</em></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#services">{t.explore}<span>↗</span></a>
            <a className="secondary-button" href="#principle">{t.proof}<span>↓</span></a>
          </div>
          <div className="hero-footnote"><span className="line" />{t.note}</div>
        </div>

        <div className="visual-stage" aria-label="Illustration abstraite d'un horizon portuaire">
          <div className="sun-halo" />
          <div className="horizon-glow" />
          <div className="sea sea-back" />
          <div className="sea sea-front" />
          <div className="port-line"><i /><i /><i /><i /><i /></div>
          <div className="ship-illustration" aria-hidden="true">
            <div className="ship-top"><span /><span /><span /></div>
            <div className="ship-deck" />
            <div className="ship-hull" />
            <div className="ship-shadow" />
          </div>
          <div className="visual-caption"><span>01 / 03</span><span>PORT HORIZON — CONCEPT</span></div>
          <div className="visual-vertical">TERRE · FLUX · TRAÇABILITÉ</div>
        </div>
        <div className="hero-index"><span>01</span><span className="index-rule" /><span>03</span></div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <p className="overline">KƆGƆJI V1.5</p>
          <h2>{locale === "EN" ? "One platform. A clearer picture." : locale === "WO" ? "Benn plateforme. Xool bu leer." : "Un espace. Une vision claire."}</h2>
          <p>{locale === "EN" ? "Designed around the realities of land-based port logistics." : locale === "WO" ? "Defar nañu ko ngir logistik bu aju ci liggéeyu port ci suuf." : "Pensé autour des réalités de la logistique portuaire terrestre."}</p>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <span className="card-number">01</span><span className="card-symbol">↗</span>
            <h3>{t.card1}</h3><p>{t.card1d}</p>
          </article>
          <article className="service-card">
            <span className="card-number">02</span><span className="card-symbol">⌖</span>
            <h3>{t.card2}</h3><p>{t.card2d}</p>
          </article>
          <article className="service-card">
            <span className="card-number">03</span><span className="card-symbol">◇</span>
            <h3>{t.card3}</h3><p>{t.card3d}</p>
          </article>
        </div>
      </section>

      <section className="principle-section" id="principle">
        <div className="principle-mark">“</div>
        <p className="overline">THE KƆGƆJI STANDARD</p>
        <h2>{t.proof}</h2>
        <p>{locale === "EN" ? "Every fact has a source. Every action leaves a trace." : locale === "WO" ? "Xibaar bu nekk am na fu mu jóge. Liggéey bu nekk day bàyyi màndarga." : "Chaque information a une source. Chaque action laisse une trace."}</p>
      </section>

      <footer className="footer" id="access">
        <a className="brand footer-brand" href="#"><span className="brand-mark">K</span><span className="brand-name">KƆGƆJI</span></a>
        <span>{t.footer}</span>
        <span>Since 31 août 2022</span>
      </footer>
    </main>
  );
}
