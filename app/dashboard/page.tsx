"use client";

import Link from "next/link";

const metrics = [
  { label: "Missions actives", en: "Active missions", wo: "Missions yu dox", value: "—", unit: "mission", note: "Source opérationnelle non connectée", tone: "orange", icon: "01" },
  { label: "Missions clôturées", en: "Completed missions", wo: "Missions yu jeex", value: "—", unit: "mission", note: "Historique non disponible", tone: "green", icon: "02" },
  { label: "Véhicules référencés", en: "Registered vehicles", wo: "Woto yuñ bind", value: "—", unit: "véhicule", note: "Registre non connecté", tone: "gold", icon: "03" },
  { label: "Incidents ouverts", en: "Open incidents", wo: "Jafe-jafe yu ubbi", value: "—", unit: "incident", note: "Aucun flux d'incidents connecté", tone: "neutral", icon: "04" },
  { label: "Preuves déposées", en: "Evidence records", wo: "Seede yi", value: "—", unit: "document", note: "Dépôt documentaire non connecté", tone: "neutral", icon: "05" },
  { label: "Contrôles conformité", en: "Compliance checks", wo: "Seetlu yoon", value: "—", unit: "contrôle", note: "Référentiel à alimenter", tone: "neutral", icon: "06" },
];

export default function DashboardPage() {
  return (
    <main className="dashboard-shell">
      <header className="dashboard-topbar">
        <Link href="/" className="dashboard-brand" aria-label="Retour à l'accueil KƆGƆJI">
          <span>KƆGƆJI</span><i /> <small>CSI | CƆUSƆUM INC</small>
        </Link>
        <nav aria-label="Navigation du tableau de bord" className="dashboard-nav">
          <Link href="/">Accueil</Link>
          <Link href="/reseau">Réseau & itinéraires</Link>
          <a href="#indicateurs" aria-current="page">Indicateurs</a>
          <a href="#activite">Activité</a>
          <a href="#sources">Sources</a>
        </nav>
        <span className="dashboard-mode"><b /> MODE APERÇU</span>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-heading">
          <div>
            <p className="dashboard-kicker">CSI / KƆGƆJI / VUE OPÉRATIONNELLE</p>
            <h1>Tableau de bord<span>.</span></h1>
            <p className="dashboard-lead">Une lecture synthétique des opérations terrestres portuaires. Les indicateurs seront alimentés par les données vérifiées de votre espace.</p>
          </div>
          <div className="dashboard-date">
            <span>ENVIRONNEMENT</span>
            <strong>TERRESTRE</strong>
            <small>Sénégal · Configuration initiale</small>
          </div>
        </div>

        <section className="dashboard-alert" aria-label="État des données">
          <span className="alert-symbol">i</span>
          <div><strong>Statistiques en attente de connexion</strong><p>Aucune donnée opérationnelle n'est affichée comme réelle. Les tirets indiquent que la source n'est pas encore connectée ; ils ne signifient pas zéro.</p></div>
          <span className="data-badge">DONNÉES NON CONNECTÉES</span>
        </section>

        <section id="indicateurs" className="dashboard-section">
          <div className="dashboard-section-title">
            <div><p className="dashboard-kicker">01 / INDICATEURS CLÉS</p><h2>Vue d'ensemble</h2></div>
            <span className="section-period">PÉRIODE : NON DISPONIBLE</span>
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
            <span className="section-period">GRAPHIQUE EN ATTENTE DES DONNÉES</span>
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
            <div><p className="dashboard-kicker">03 / FIABILITÉ</p><h2>État des sources</h2></div>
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
          <span>KƆGƆJI — PREUVE D'ABORD</span>
          <span>Produit de CSI | CƆUSƆUM INC · Since 31 août 2022</span>
          <Link href="/">Retour à l'accueil ↗</Link>
        </footer>
      </div>
    </main>
  );
}
