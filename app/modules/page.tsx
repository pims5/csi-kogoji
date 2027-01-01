import Link from 'next/link';

const modules = [
  { n: '01', title: 'Réseau terrestre & missions', desc: 'Terminaux, villes, corridors, transporteurs, véhicules, missions et preuves.', status: 'SOCLE EXISTANT', href: '/reseau', active: true },
  { n: '02', title: 'Douane & fiscalité', desc: 'Régimes douaniers, tarifs, taxes, exonérations, déclarations et contrôles.', status: 'RÉFÉRENTIEL À ALIMENTER', href: '/reseau', active: true },
  { n: '03', title: 'Maison de transit', desc: 'Dossiers clients, mandats, intervenants, pièces, échéances et responsabilités.', status: 'CONCEPTION MÉTIER', active: false },
  { n: '04', title: 'Comptabilité SYSCOHADA', desc: 'Facturation, journaux, écritures, règlements, rapprochements et états financiers.', status: 'CONCEPTION MÉTIER', active: false },
  { n: '05', title: 'Fluidité logistique', desc: 'Temps d’attente, contrôles, délais de traitement et livraison calculés sur événements réels.', status: 'MESURES À CONNECTER', active: false },
  { n: '06', title: 'Lois, droits & devoirs', desc: 'Textes applicables par juridiction, acteurs, obligations, échéances et voies de recours.', status: 'RÉFÉRENTIEL À SOURCER', active: true },
  { n: '07', title: 'Jurisprudence', desc: 'Décisions officielles, références, articles cités, portée et historique des interprétations.', status: 'SOURCES À INDEXER', active: false },
];

export default function ModulesPage() {
  return <main className="modules-shell">
    <header className="modules-topbar">
      <Link href="/" className="auth-brand"><strong>KƆGƆJI</strong><span>CSI | CƆUSƆUM INC</span></Link>
      <nav className="dashboard-nav"><Link href="/dashboard">Votre univers</Link><Link href="/reseau">Réseau</Link><Link href="/connexion">Connexion ↗</Link></nav>
    </header>
    <div className="modules-content">
      <p className="modules-kicker">CSI / KƆGƆJI / V1.6 · SÉNÉGAL</p>
      <h1>Un seul univers.<br/><span style={{color:'#ff7900'}}>Toutes les opérations.</span></h1>
      <p className="modules-lead">Transport terrestre, maison de transit, douane, comptabilité et droit réunis dans un environnement traçable. Chaque module avance selon ses sources, ses règles et ses contrôles d’accès.</p>
      <div className="modules-grid">
        {modules.map((item) => <article className={item.active ? 'module-card active' : 'module-card'} key={item.n}>
          <small>{item.n} / MODULE</small><h2>{item.title}</h2><p>{item.desc}</p>
          <span className="module-status">{item.status}</span>
          {item.href && <Link className="module-status" href={item.href}>Ouvrir le socle ↗</Link>}
        </article>)}
      </div>
      <aside className="modules-note"><strong>PREUVE D’ABORD.</strong> Un module indiqué en conception n’est pas présenté comme opérationnel. Les montants, délais, obligations et indicateurs ne seront calculés qu’à partir de données réelles, de textes applicables et de preuves vérifiables.</aside>
    </div>
    <footer className="modules-footer"><span>CSI | CƆUSƆUM INC · Since 31 août 2022</span><Link href="/">Accueil ↗</Link></footer>
  </main>;
}