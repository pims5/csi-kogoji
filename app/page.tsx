"use client";

import { useState } from "react";

type Locale = "FR" | "EN" | "WO";

const copy = {
  FR: {
    navVision: "Vision", navServices: "Expertises", navPrinciple: "Notre engagement",
    access: "Accès plateforme", eyebrow: "CSI  /  CƆUSƆUM INC",
    label: "INTELLIGENCE PORTUAIRE & LOGISTIQUE TERRESTRE",
    headline: "La maîtrise des flux,",
    accent: "la confiance en mouvement.",
    intro: "Une lecture claire des opérations portuaires terrestres. Des missions suivies, des infrastructures documentées et des preuves qui donnent du sens à chaque décision.",
    explore: "Découvrir KƆGƆJI", proof: "Notre engagement",
    note: "Univers visuel conceptuel. Aucune donnée maritime en temps réel n’est représentée.",
    sectionKicker: "KƆGƆJI  /  V1.5",
    sectionTitle: "La complexité, rendue lisible.",
    sectionIntro: "Un environnement de travail conçu pour relier les opérations, les infrastructures et la conformité dans une expérience cohérente.",
    card1: "Opérations", card1d: "Missions, transporteurs, affectations et unités de marchandises réunis dans un espace maîtrisé.",
    card2: "Infrastructures", card2d: "Zones, terminaux et actifs documentés, avec une traçabilité claire de leurs sources.",
    card3: "Conformité", card3d: "Références douanières, fiscales et portuaires structurées autour des textes vérifiables.",
    principleKicker: "LE STANDARD KƆGƆJI", principle: "PREUVE D’ABORD",
    principleText: "Chaque information doit pouvoir être vérifiée. Chaque action importante doit laisser une trace.",
    footer: "Une plateforme de CSI | CƆUSƆUM INC",
    footerNote: "Coordination logistique terrestre & intelligence portuaire",
  },
  EN: {
    navVision: "Vision", navServices: "Capabilities", navPrinciple: "Our commitment",
    access: "Platform access", eyebrow: "CSI  /  CƆUSƆUM INC",
    label: "PORT INTELLIGENCE & LAND LOGISTICS",
    headline: "Command of every flow,",
    accent: "confidence in motion.",
    intro: "A clear view of land-based port operations. Traceable missions, documented infrastructure and evidence that brings clarity to every decision.",
    explore: "Discover KƆGƆJI", proof: "Our commitment",
    note: "Conceptual visual environment. No live maritime data is represented.",
    sectionKicker: "KƆGƆJI  /  V1.5",
    sectionTitle: "Complexity, made clear.",
    sectionIntro: "A working environment connecting operations, infrastructure and compliance through one coherent experience.",
    card1: "Operations", card1d: "Missions, carriers, assignments and cargo units brought together in a controlled workspace.",
    card2: "Infrastructure", card2d: "Zones, terminals and assets documented with clear source traceability.",
    card3: "Compliance", card3d: "Customs, tax and port references structured around verifiable legal texts.",
    principleKicker: "THE KƆGƆJI STANDARD", principle: "EVIDENCE FIRST",
    principleText: "Every piece of information must be verifiable. Every critical action must leave a trace.",
    footer: "A platform by CSI | CƆUSƆUM INC",
    footerNote: "Land logistics coordination & port intelligence",
  },
  WO: {
    navVision: "Xalaat", navServices: "Liggéey yi", navPrinciple: "Sunu yoon",
    access: "Dugg ci plateforme bi", eyebrow: "CSI  /  CƆUSƆUM INC",
    label: "XAM-XAMU PORT AK LOGISTIK BU SUUF",
    headline: "Saytu yoonu yëngu-yëngu yi,",
    accent: "ak kóolute ci jëfandikoo.",
    intro: "Xool bu leer ci liggéeyu port yi ci suuf. Missions yuñ man a topp, infrastructure yuñ bindal, ak seede yuñ man a seet.",
    explore: "Xool KƆGƆJI", proof: "Sunu yoon",
    note: "Nataal ngir taar rekk. Dafañu joxeul ay xibaaru gaal yu dëgg-dëgg.",
    sectionKicker: "KƆGƆJI  /  V1.5",
    sectionTitle: "Liggéey bu jafe, xool bu leer.",
    sectionIntro: "Béréb bu benn dayo ngir boole liggéey yi, infrastructure yi ak yoon yi.",
    card1: "Liggéey yi", card1d: "Missions, transporteurs, assignations ak yëf yi ci benn béréb.",
    card2: "Infrastructure", card2d: "Barab yi, terminaux yi ak jumtukaay yi ak seede yu leer.",
    card3: "Yoon ak sàrt", card3d: "Xibaaru douane, xaalis ak port yi teñc ci téere yuñ man a seet.",
    principleKicker: "Yoonu KƆGƆJI", principle: "SEede JËKK",
    principleText: "Xibaar bu nekk war na am seede. Jëf ju am solo war na bàyyi màndarga.",
    footer: "Plateforme bu CSI | CƆUSƆUM INC",
    footerNote: "Toppatoo logistik bu suuf ak xam-xamu port",
  },
} satisfies Record<Locale, Record<string, string>>;

const locales: Locale[] = ["FR", "EN", "WO"];

export default function HomePage() {
  const [locale, setLocale] = useState<Locale>("FR");
  const t = copy[locale];

  return (
    <main>
      <header className="topbar">
        <a className="brand" href="#" aria-label="KƆGƆJI — accueil">
          <span className="brand-name">KƆGƆJI</span>
          <span className="brand-divider" />
          <span className="brand-owner">CSI | CƆUSƆUM INC</span>
        </a>

        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#vision">{t.navVision}</a>
          <a href="#services">{t.navServices}</a>
          <a href="#principle">{t.navPrinciple}</a>
          <a href="/dashboard">Tableau de bord</a>
          <a href="/reseau">Réseau & itinéraires</a>
        </nav>

        <details className="mobile-menu">
          <summary aria-label="Ouvrir le menu"><span className="menu-lines"><i /><i /></span><span>Menu</span></summary>
          <nav className="mobile-nav" aria-label="Navigation mobile">
            <a href="#vision">{t.navVision}</a>
            <a href="#services">{t.navServices}</a>
            <a href="#principle">{t.navPrinciple}</a>
            <a href="#access">{t.access}</a>
            <a href="/dashboard">Tableau de bord</a>
            <a href="/reseau">Réseau & itinéraires</a>
          </nav>
        </details>

        <div className="top-actions">
          <div className="locale-switch" aria-label="Choisir la langue">
            {locales.map((item) => (
              <button key={item} type="button" className={locale === item ? "locale active" : "locale"} onClick={() => setLocale(item)} aria-pressed={locale === item}>{item}</button>
            ))}
          </div>
          <a className="login-link" href="#access">{t.access}<span aria-hidden="true">↗</span></a>
        </div>
      </header>

      <section className="hero" id="vision">
        <div className="hero-atmosphere" aria-hidden="true" />
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" />{t.eyebrow}</p>
          <p className="overline">{t.label}</p>
          <h1>{t.headline}<br /><em>{t.accent}</em></h1>
          <p className="hero-intro">{t.intro}</p>
          <div className="hero-actions">
            <a className="primary-button" href="#services">{t.explore}<span aria-hidden="true">↗</span></a>
            <a className="secondary-button" href="#principle">{t.proof}<span aria-hidden="true">↓</span></a>
          </div>
          <div className="hero-footnote"><span className="line" />{t.note}</div>
        </div>

        <div className="visual-stage" role="img" aria-label="Illustration conceptuelle d’un horizon portuaire au crépuscule">
          <div className="visual-grain" />
          <div className="sun-halo" />
          <div className="sun-disc" />
          <div className="horizon-glow" />
          <div className="distant-shore"><i /><i /><i /><i /><i /><i /></div>
          <div className="sea sea-back" />
          <div className="sea sea-front" />
          <div className="ship-illustration" aria-hidden="true">
            <div className="ship-top"><span /><span /><span /></div>
            <div className="ship-deck" />
            <div className="ship-hull" />
            <div className="ship-shadow" />
          </div>
          <div className="visual-caption"><span>01 — 03</span><span>PORT HORIZON / VISUAL STUDY</span></div>
          <div className="visual-vertical">TERRE · FLUX · TRAÇABILITÉ</div>
          <div className="visual-orbit" />
        </div>
        <div className="hero-bottomline"><span>DAKAR · SÉNÉGAL</span><span>Since 31 août 2022</span><span>01 / 03</span></div>
      </section>

      <section className="services-section" id="services">
        <div className="section-heading">
          <div><p className="overline">{t.sectionKicker}</p><h2>{t.sectionTitle}</h2></div>
          <p>{t.sectionIntro}</p>
        </div>
        <div className="service-grid">
          <article className="service-card">
            <div className="card-top"><span className="card-number">01 / 03</span><span className="card-symbol" aria-hidden="true">↗</span></div>
            <h3>{t.card1}</h3><p>{t.card1d}</p><span className="card-rule" />
          </article>
          <article className="service-card">
            <div className="card-top"><span className="card-number">02 / 03</span><span className="card-symbol" aria-hidden="true">⌖</span></div>
            <h3>{t.card2}</h3><p>{t.card2d}</p><span className="card-rule" />
          </article>
          <article className="service-card">
            <div className="card-top"><span className="card-number">03 / 03</span><span className="card-symbol" aria-hidden="true">◇</span></div>
            <h3>{t.card3}</h3><p>{t.card3d}</p><span className="card-rule" />
          </article>
        </div>
      </section>

      <section className="principle-section" id="principle">
        <div className="principle-orbit" aria-hidden="true" />
        <p className="overline">{t.principleKicker}</p>
        <h2>{t.principle}</h2>
        <p>{t.principleText}</p>
        <span className="principle-signature">CSI <i /> CƆUSƆUM INC</span>
      </section>

      <footer className="footer" id="access">
        <div className="footer-branding"><a className="brand footer-brand" href="#"><span className="brand-name">KƆGƆJI</span></a><span>{t.footerNote}</span></div>
        <span>{t.footer}</span>
        <span>Since 31 août 2022</span>
      </footer>
    </main>
  );
}
