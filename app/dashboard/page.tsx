"use client";

import Link from "next/link";

const metrics = [
  { label: "Missions actives", value: "—", unit: "mission", note: "Source opérationnelle non connectée", tone: "orange", icon: "01" },
  { label: "Missions clôturées", value: "—", unit: "mission", note: "Historique non disponible", tone: "green", icon: "02" },
  { label: "Véhicules référencés", value: "—", unit: "véhicule", note: "Registre non connecté", tone: "gold", icon: "03" },
  { label: "Incidents ouverts", value: "—", unit: "incident", note: "Aucun flux d'incidents connecté", tone: "neutral", icon: "04" },
  { label: "Preuves déposées", value: "—", unit: "document", note: "Dépôt documentaire non connecté", tone: "neutral", icon: "05" },
  { label: "Contrôles conformité", value: "—", unit: "contrôle", note: "Référentiel à alimenter", tone: "neutral", icon: "06" },
];

const portals = [
  { number: "01", title: "Réseau & itinéraires", description: "Villes, terminaux terrestres, corridors et parcours de bout en bout.", href: "/reseau", action: "Explorer le réseau", symbol: "↗", featured: true },
  { number: "02", title: "Indicateurs", description: "Une lecture synthétique des données opérationnelles vérifiées.", href: "#indicateurs", action: "Voir les indicateurs", symbol: "◫" },
  { number: "03", title: "Activité", description: "Suivi des tendances, délais et événements dès connexion des données.", href: "#activite", action: "Voir l'activité", symbol: "⌁" },
  { number: "04", title: "Opérations & conformité", description: "Douane, transit, comptabilité, droit et fluidité logistique.", href: "/modules", action: "Explorer les modules", symbol: "⌘" },
];

export default function DashboardPage() {
  return (
    <main className="dashboard-shell">
      <header className="dashboard-topbar">
        <Link href="/" className="dashboard-brand" aria-label="Retour à l'accueil KƆGƆJI">
          <span>KƆGƆJI</span><i /><small>CSI | CƆUSƆUM INC</small>
        </Link>
        <nav aria-label="Navigation principale" className="dashboard-nav">
          <Link href="/">Accueil</Link>
          <Link href="/reseau">Réseau</Link>
          <Link href="/modules">Modules</Link>
          <Link href="/connexion">Connexion</Link>
          <a href="#indicateurs">Indicateurs</a>
          <a href="#sources">Conformité</a>
        </nav>
        <span className="dashboard-mode"><b /> ESPACE TERRESTRE</span>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <p className="dashboard-kicker">CSI / CƆUSƆUM INC / KƆGƆJI</p>
            <h1>Votre univers<span>.</span></h1>
            <p className="dashboard-lead">Tout votre environnement logistique terrestre, organisé en espaces simples. Choisissez une porte d’entrée : le reste s’ouvre à votre rythme.</p>
          </div>
          <div className="dashboard-date">
            <span>VOTRE ENVIRONNEMENT</span>
            <strong>TERRESTRE</strong>
            <small>Sénégal · KƆGƆJI V1.5</small>
          </div>
        </div>

        <section className="portal-section" aria-labelledby="portal-title">
          <div className="portal-heading">
            <div><p className="dashboard-kicker">UN CLIC POUR COMMENCER</p><h2 id="portal-title">Explorer KƆGƆJI</h2></div>
            <span>4 PORTES D’ENTRÉE</span>
          </div>
          <div className="portal-grid">
            {portals.map((portal) => (
              <Link className={portal.featured ? "portal-card portal-featured" : "portal-card"} href={portal.href} key={portal.number}>
                <div className="portal-card-top"><span>{portal.number} / ESPACE</span><span className="portal-symbol" aria-hidden="true">{portal.symbol}</span></div>
                <h3>{portal.title}</h3>
                <p>{portal.description}</p>
                <span className="portal-action">{portal.action}<b aria-hidden="true"> ↗</b></span>
              </Link>
            ))}
          </div>
        </section>

        <section className="dashboard-alert" aria-label="État des données">
          <span className="alert-symbol">i</span>
          <div><strong>Transparence des données</strong><p>Les tirets indiquent une source non connectée. Ils ne signifient jamais zéro. Aucun chiffre fictif n’est affiché.</p></div>
          <span className="data-badge">PREUVE D’ABORD</span>
        </section>

        <section id="indicateurs" className="dashboard-section">
          <div className="dashboard-section-title">
            <div><p className="dashboard-kicker">01 / INDICATEURS CLÉS</p><h2>Vue d'ensemble</h2></div>
            <span className="section-period">SOURCES À CONNECTER</span>
          </div>
          <div className="metric-grid">
            {metrics.map((metric) => (
              <article className={`metric-card metric-${metric.tone}`} key={metric.icon}>
                <div className="metric-top"><span>{metric.icon} / KPI</span><i aria-hidden="true" /></div>
                <p className="metric-label">{metric.label}</p>
                <div className="metric-value">{metric.value}<small>{metric.unit}</small></div>
                <p className="metric-note">{metric.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="activite" className="dashboard-section activity-section">
          <div className="dashboard-section-title">
            <div><p className="dashboard-kicker">02 / TENDANCES</p><h2>Activité opérationnelle</h2></div>
            <span className="section-period">EN ATTENTE DES DONNÉES</span>
          </div>
          <div className="activity-panel">
            <div className="activity-copy"><span className="activity-icon">↗</span><h3>Les évolutions apparaîtront ici.</h3><p>Volume de missions, délais de traitement et incidents seront représentés après connexion des événements réels et validation de leurs sources.</p></div>
            <div className="chart-placeholder" role="img" aria-label="Graphique indisponible, en attente de données réelles">
              <div className="chart-lines"><i /><i /><i /><i /></div>
              <div className="chart-empty"><b>—</b><span>AUCUNE SÉRIE DISPONIBLE</span></div>
              <div className="chart-axis"><span>DONNÉES À CONNECTER</span><span>PREUVE D'ABORD</span></div>
            </div>
          </div>
        </section>

        <section id="sources" className="dashboard-section sources-section">
          <div className="dashboard-section-title">
            <div><p className="dashboard-kicker">03 / FIABILITÉ</p><h2>Sources & conformité</h2></div>
            <span className="section-period">CONTRÔLE DE PROVENANCE</span>
          </div>
          <div className="source-list">
            <div><span className="source-dot pending" /><strong>Missions & affectations</strong><span>À connecter</span></div>
            <div><span className="source-dot pending" /><strong>Transporteurs & véhicules</strong><span>À connecter</span></div>
            <div><span className="source-dot pending" /><strong>Incidents & suivi</strong><span>À connecter</span></div>
            <div><span className="source-dot pending" /><strong>Documents & preuves</strong><span>À connecter</span></div>
            <div><span className="source-dot pending" /><strong>Textes & conformité</strong><span>À connecter</span></div>
          </div>
        </section>

        <footer className="dashboard-footer">
          <span>KƆGƆJI — PREUVE D’ABORD</span>
          <span>Produit de CSI | CƆUSƆUM INC · Since 31 août 2022</span>
          <Link href="/">Retour à l'accueil ↗</Link>
        </footer>
      </div>
    </main>
  );
}
