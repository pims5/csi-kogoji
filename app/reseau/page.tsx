import Link from "next/link";
import { createClient } from "../../lib/supabase/server";
import { createPilotWorkspace } from "./actions";

type Locale = "fr" | "en" | "wo";
type PortRow = {
  id: string; workspace_id: string; name: string; code: string; port_type: string;
  country_code: string; city_id: string | null; status: string;
};
type CityRow = {
  id: string; workspace_id: string; name: string; country_code: string;
  admin_area_1: string | null; verification_status: string;
};
type RouteRow = {
  id: string; workspace_id: string; name: string; code: string; status: string;
  verification_status: string; origin_port_id: string; destination_port_id: string;
};
type StopRow = {
  id: string; route_id: string; sequence_no: number; label: string;
  stop_type: string; verification_status: string;
};
type RouteEventRow = {
  id: string; route_id: string; stop_id: string | null; event_type: string;
  occurred_at: string; verification_status: string; evidence_reference: string | null;
};

const copy = {
  fr: {
    home: "Accueil", dashboard: "Tableau de bord", eyebrow: "CSI / KƆGƆJI / INFRASTRUCTURES",
    title: "Réseau & itinéraires", intro: "Relier les ports pilotes à leurs villes de rattachement et suivre les corridors terrestres, étape par étape.",
    scope: "PÉRIMÈTRE", land: "TERRESTRE", workspace: "ESPACES AUTORISÉS",
    ports: "Ports référencés", cities: "Villes rattachées", routes: "Itinéraires", stops: "Étapes enregistrées",
    registry: "Répertoire des ports", citiesTitle: "Villes de rattachement", routeTitle: "Corridors terrestres",
    viewAll: "RÉPERTOIRE", noData: "Aucun enregistrement pour le moment.",
    noDataHint: "Les ports, villes et itinéraires apparaîtront ici après leur création et leur vérification.",
    origin: "Départ", destination: "Arrivée", stages: "ÉTAPES", verification: "VÉRIFICATION",
    verified: "Vérifié", unverified: "Non vérifié", disputed: "Contesté", expired: "Expiré",
    status: "STATUT", source: "SOURCE & FIABILITÉ",
    sourceHint: "Les coordonnées, distances, délais et points de contrôle ne sont pas inventés. Ils devront être rattachés à une source officielle ou à une preuve vérifiable.",
    eventsTitle: "Journal de parcours", eventsEmpty: "Aucun événement enregistré.", evidence: "Preuve jointe", noEvidence: "Preuve non renseignée",
    noAccess: "Aucun espace de travail autorisé", noAccessHint: "Connectez-vous avec un compte membre d'un espace KƆGƆJI pour consulter son réseau.",
    login: "Retour à l'accueil", loadError: "Les données du réseau ne sont pas accessibles actuellement.",
    footer: "PREUVE D'ABORD", created: "Produit de CSI | CƆUSƆUM INC",
    mapTitle: "Vue du réseau", mapHint: "Schéma de navigation — aucune position géographique n'est simulée.",
    allWorkspaces: "Tous vos espaces de travail", type: "TYPE", city: "VILLE", country: "PAYS",
  },
  en: {
    home: "Home", dashboard: "Dashboard", eyebrow: "CSI / KƆGƆJI / INFRASTRUCTURE",
    title: "Network & routes", intro: "Connect pilot ports to their registered cities and follow land corridors, stage by stage.",
    scope: "SCOPE", land: "LAND", workspace: "AUTHORIZED WORKSPACES",
    ports: "Registered ports", cities: "Linked cities", routes: "Routes", stops: "Recorded stages",
    registry: "Port directory", citiesTitle: "Registered cities", routeTitle: "Land corridors",
    viewAll: "DIRECTORY", noData: "No records yet.",
    noDataHint: "Ports, cities and routes will appear here once created and verified.",
    origin: "Origin", destination: "Destination", stages: "STAGES", verification: "VERIFICATION",
    verified: "Verified", unverified: "Unverified", disputed: "Disputed", expired: "Expired",
    status: "STATUS", source: "SOURCE & RELIABILITY",
    sourceHint: "Coordinates, distances, travel times and checkpoints are never fabricated. They must be linked to an official source or verifiable evidence.",
    eventsTitle: "Route activity log", eventsEmpty: "No events recorded.", evidence: "Evidence attached", noEvidence: "No evidence reference",
    noAccess: "No authorized workspace", noAccessHint: "Sign in with an account that belongs to a KƆGƆJI workspace to view its network.",
    login: "Back to home", loadError: "Network data is currently unavailable.",
    footer: "EVIDENCE FIRST", created: "A CSI | CƆUSƆUM INC product",
    mapTitle: "Network overview", mapHint: "Navigation schematic — no geographic positions are simulated.",
    allWorkspaces: "All your workspaces", type: "TYPE", city: "CITY", country: "COUNTRY",
  },
  wo: {
    home: "Dal", dashboard: "Tablo bord", eyebrow: "CSI / KƆGƆJI / INFRASTRUCTURE",
    title: "Réseau ak yoon yi", intro: "Boole port yi ak dëkk yi ñu bokkal, te topp yoonu transport bi ci benn-benn étape.",
    scope: "PÉRIMÈTRE", land: "SUUF", workspace: "ESPACE YUÑ MAY",
    ports: "Port yuñ bind", cities: "Dëkk yuñ boole", routes: "Yoon yi", stops: "Étape yuñ bind",
    registry: "Liste ports yi", citiesTitle: "Dëkk yi", routeTitle: "Yoonu transport",
    viewAll: "LISTE", noData: "Amul benn xibaar fii léegi.",
    noDataHint: "Port yi, dëkk yi ak yoon yi dinañu feeñ boo leen bindee te seetlu leen.",
    origin: "Fu mu tàmbalee", destination: "Fu mu yem", stages: "ÉTAPE YI", verification: "SEETLU",
    verified: "Seetlu nañu ko", unverified: "Seetluwul", disputed: "Am na werante", expired: "Jeex na",
    status: "TAXAWAAY", source: "SOURCE AK WÓOR",
    sourceHint: "Dëkk, distance, waxtu ak barab yuñ seet duñu leen sos. War nañu jóge ci source bu wóor walla seede buñ man a seet.",
    eventsTitle: "Jëf yi ci yoon wi", eventsEmpty: "Amul jëf yuñ bind.", evidence: "Seede am na", noEvidence: "Seede bindagul",
    noAccess: "Amul espace buñ la may", noAccessHint: "Duggal ci compte bu bokk ci espace KƆGƆJI ngir gis réseau bi.",
    login: "Dellusi ci dal", loadError: "Mënunu gis xibaaru réseau bi léegi.",
    footer: "SEEDE JËKK", created: "Produit bu CSI | CƆUSƆUM INC",
    mapTitle: "Xool réseau bi", mapHint: "Schéma rekk — duñu wone fu dëkk yi nekk ci dëgg.",
    allWorkspaces: "Sa espace yépp", type: "MELLO", city: "DËKK", country: "RÉEW",
  },
} satisfies Record<Locale, Record<string, string>>;

function verificationLabel(status: string, t: (typeof copy)[Locale]) {
  if (status === "VERIFIED") return t.verified;
  if (status === "DISPUTED") return t.disputed;
  if (status === "EXPIRED") return t.expired;
  return t.unverified;
}

function eventLabel(type: string, locale: Locale) {
  const labels: Record<string, Record<Locale, string>> = {
    DEPARTED: { fr: "Départ", en: "Departed", wo: "Tàmbali" }, ARRIVED: { fr: "Arrivée", en: "Arrived", wo: "Aggsi" },
    CONTROL_STARTED: { fr: "Contrôle commencé", en: "Control started", wo: "Seetlu tàmbali" }, CONTROL_CLEARED: { fr: "Contrôle terminé", en: "Control cleared", wo: "Seetlu jeex" },
    INCIDENT_REPORTED: { fr: "Incident signalé", en: "Incident reported", wo: "Jafe-jafe buñ yégle" }, DOCUMENT_CHECKED: { fr: "Document contrôlé", en: "Document checked", wo: "Dokimaa seetlu" },
    DELIVERED: { fr: "Livraison", en: "Delivered", wo: "Jox nañu ko" }, NOTE: { fr: "Note", en: "Note", wo: "Bind" },
  };
  return labels[type]?.[locale] ?? type.replaceAll("_", " ");
}

function portTypeLabel(type: string) {
  const labels: Record<string, string> = {
    SEAPORT: "Port maritime", DRY_PORT: "Port sec", BORDER_POST: "Poste frontalier",
    LOGISTICS_PLATFORM: "Plateforme logistique", MULTIMODAL_TERMINAL: "Terminal multimodal",
    SPECIALIZED_DEPOT: "Dépôt spécialisé", INLAND_TERMINAL: "Terminal intérieur",
  };
  return labels[type] ?? type.replaceAll("_", " ").toLowerCase();
}

export default async function NetworkPage({
  searchParams,
}: {
  searchParams: Promise<{ lang?: string; setup?: string }>;
}) {
  const params = await searchParams;
  const locale: Locale = params.lang === "en" || params.lang === "wo" ? params.lang : "fr";
  const t = copy[locale];
  const supabase = await createClient();
  const { data: authData } = await supabase.auth.getUser();

  if (!authData.user) {
    return (
      <main className="network-shell">
        <header className="network-topbar">
          <Link href="/" className="dashboard-brand"><span>KƆGƆJI</span><i /><small>CSI | CƆUSƆUM INC</small></Link>
          <div className="network-languages">{(["fr", "en", "wo"] as Locale[]).map((lang) => <Link key={lang} href={`/reseau?lang=${lang}`} aria-current={locale === lang ? "page" : undefined}>{lang.toUpperCase()}</Link>)}</div>
        </header>
        <section className="network-empty-state"><p className="dashboard-kicker">{t.eyebrow}</p><h1>{t.noAccess}</h1><p>{t.noAccessHint}</p><p className="network-panel-note">Connectez-vous pour initialiser votre espace pilote officiel et commencer à rattacher les villes, les ports et les corridors terrestres.</p><Link className="network-back-link" href="/">{t.login}</Link></section>
      </main>
    );
  }

  const memberships = await supabase.from("port_workspace_memberships")
    .select("workspace_id, role").eq("user_id", authData.user.id).eq("status", "ACTIVE");
  const workspaceIds = [...new Set((memberships.data ?? []).map((item: { workspace_id: string }) => item.workspace_id))];

  if (memberships.error) {
    return <main className="network-shell"><section className="network-empty-state"><p className="dashboard-kicker">{t.eyebrow}</p><h1>{t.loadError}</h1><p>{memberships.error.message}</p></section></main>;
  }

  if (!workspaceIds.length) {
    return (
      <main className="network-shell">
        <header className="network-topbar"><Link href="/" className="dashboard-brand"><span>KƆGƆJI</span><i /><small>CSI | CƆUSƆUM INC</small></Link></header>
        <section className="network-empty-state"><p className="dashboard-kicker">{t.eyebrow}</p><h1>{t.noAccess}</h1><p>{t.noAccessHint}</p><p className="network-panel-note">Votre session est active. Créez votre espace pilote pour devenir son propriétaire et initialiser le réseau Sénégal.</p><form action={createPilotWorkspace}><button className="network-button" type="submit">Créer l’espace pilote CSI | KƆGƆJI — Sénégal</button></form><Link className="network-back-link" href="/">{t.home}</Link></section>
      </main>
    );
  }

  const [workspacesResult, portsResult, citiesResult, routesResult, eventsResult, portCount, cityCount, routeCount, stopCount] = await Promise.all([
    supabase.from("port_workspaces").select("id, name, slug").in("id", workspaceIds).order("name"),
    supabase.from("ports").select("id, workspace_id, name, code, port_type, country_code, city_id, status").in("workspace_id", workspaceIds).order("name").limit(100),
    supabase.from("cities").select("id, workspace_id, name, country_code, admin_area_1, verification_status").in("workspace_id", workspaceIds).order("name").limit(100),
    supabase.from("land_routes").select("id, workspace_id, name, code, status, verification_status, origin_port_id, destination_port_id").in("workspace_id", workspaceIds).order("name").limit(100),
    supabase.from("land_route_events").select("id, route_id, stop_id, event_type, occurred_at, verification_status, evidence_reference").in("workspace_id", workspaceIds).order("occurred_at", { ascending: false }).limit(12),
    supabase.from("ports").select("id", { count: "exact", head: true }).in("workspace_id", workspaceIds),
    supabase.from("cities").select("id", { count: "exact", head: true }).in("workspace_id", workspaceIds),
    supabase.from("land_routes").select("id", { count: "exact", head: true }).in("workspace_id", workspaceIds),
    supabase.from("land_route_stops").select("id", { count: "exact", head: true }).in("workspace_id", workspaceIds),
  ]);

  const hasReadError = [workspacesResult, portsResult, citiesResult, routesResult, eventsResult, portCount, cityCount, routeCount, stopCount].some((result) => result.error);
  const ports = (portsResult.data ?? []) as PortRow[];
  const cities = (citiesResult.data ?? []) as CityRow[];
  const routes = (routesResult.data ?? []) as RouteRow[];
  const events = (eventsResult.data ?? []) as RouteEventRow[];
  const workspaces = workspacesResult.data ?? [];
  const portById = new Map(ports.map((port) => [port.id, port]));
  const cityById = new Map(cities.map((city) => [city.id, city]));
  const routeIds = routes.map((route) => route.id);
  const stopsResult = routeIds.length
    ? await supabase.from("land_route_stops").select("id, route_id, sequence_no, label, stop_type, verification_status").in("route_id", routeIds).order("sequence_no")
    : { data: [], error: null };
  const stops = (stopsResult.data ?? []) as StopRow[];
  const stopsByRoute = new Map<string, StopRow[]>();
  for (const stop of stops) stopsByRoute.set(stop.route_id, [...(stopsByRoute.get(stop.route_id) ?? []), stop]);
  const workspaceNames = workspaces.map((workspace: { name: string }) => workspace.name).join(" · ");
  const total = (value: number | null) => value === null ? "—" : value.toLocaleString(locale);
  const displayError = hasReadError || Boolean(stopsResult.error);

  return (
    <main className="network-shell">
      <header className="network-topbar">
        <Link href="/" className="dashboard-brand" aria-label="KƆGƆJI — accueil"><span>KƆGƆJI</span><i /><small>CSI | CƆUSƆUM INC</small></Link>
        <nav className="network-nav"><Link href="/">{t.home}</Link><Link href="/dashboard">{t.dashboard}</Link><Link href="/reseau" aria-current="page">{t.title}</Link></nav>
        <div className="network-languages">{(["fr", "en", "wo"] as Locale[]).map((lang) => <Link key={lang} href={`/reseau?lang=${lang}`} aria-current={locale === lang ? "page" : undefined}>{lang.toUpperCase()}</Link>)}</div>
      </header>

      <div className="network-content">
        <div className="network-heading">
          <div><p className="dashboard-kicker">{t.eyebrow}</p><h1>{t.title}<span>.</span></h1><p className="dashboard-lead">{t.intro}</p></div>
          <div className="network-scope"><span>{t.scope}</span><strong>{t.land}</strong><small>{t.workspace}: {workspaceNames || workspaces.length}</small></div>
        </div>

        {params.setup === "created" && <div className="network-alert"><strong>{locale === "en" ? "Pilot workspace created." : locale === "wo" ? "Espace pilote sos nañu ko." : "Espace pilote créé."}</strong><span>{locale === "en" ? "You are now registered as its owner." : locale === "wo" ? "Yaa nekk moom espace bi." : "Votre compte en est le propriétaire."}</span></div>}
        {params.setup === "error" && <div className="network-alert"><strong>{locale === "en" ? "Workspace creation failed." : locale === "wo" ? "Sos espace bi antuwul." : "La création de l’espace a échoué."}</strong><span>{locale === "en" ? "Check your session and retry." : locale === "wo" ? "Seet sa connexion te nga jéemaat." : "Vérifiez votre session puis réessayez."}</span></div>}\n        {displayError && <div className="network-alert"><strong>{t.loadError}</strong><span>{t.sourceHint}</span></div>}

        <section className="network-kpis" aria-label="Indicateurs du réseau">
          {[
            [t.ports, total(portCount.count), "01"],
            [t.cities, total(cityCount.count), "02"],
            [t.routes, total(routeCount.count), "03"],
            [t.stops, total(stopCount.count), "04"],
          ].map(([label, value, number]) => <article className="network-kpi" key={number}><span>{number} / DATA</span><strong>{value}</strong><small>{label}</small></article>)}
        </section>

        <section className="network-panel">
          <div className="network-panel-heading"><div><p className="dashboard-kicker">01 / {t.registry.toUpperCase()}</p><h2>{t.mapTitle}</h2></div><span>{t.allWorkspaces}</span></div>
          <div className="network-schematic">
            <div className="network-schematic-line" />
            {ports.length ? ports.slice(0, 6).map((port, index) => {
              const city = port.city_id ? cityById.get(port.city_id) : undefined;
              return <div className="network-node" key={port.id}><i /><strong>{port.name}</strong><small>{city?.name ?? "Ville non renseignée"} · {port.country_code}</small><em>{portTypeLabel(port.port_type)}</em></div>;
            }) : <div className="network-schematic-empty"><b>—</b><span>{t.noData}</span></div>}
          </div>
          <p className="network-panel-note">{t.mapHint}</p>
        </section>

        <section className="network-panel">
          <div className="network-panel-heading"><div><p className="dashboard-kicker">02 / PORT REGISTRY</p><h2>{t.registry}</h2></div><span>{total(portCount.count)} · {t.ports}</span></div>
          {ports.length ? <div className="network-table-wrap"><table className="network-table"><thead><tr><th>{t.type}</th><th>{t.city}</th><th>{t.country}</th><th>{t.verification}</th></tr></thead><tbody>
            {ports.map((port) => {
              const city = port.city_id ? cityById.get(port.city_id) : undefined;
              return <tr key={port.id}><td><strong>{port.name}</strong><small>{port.code} · {portTypeLabel(port.port_type)}</small></td><td>{city?.name ?? "—"}<small>{city?.admin_area_1 ?? ""}</small></td><td>{port.country_code}</td><td><span className="network-status">{verificationLabel(city?.verification_status ?? "UNVERIFIED", t)}</span></td></tr>;
            })}
          </tbody></table></div> : <div className="network-empty-inline"><strong>{t.noData}</strong><p>{t.noDataHint}</p></div>}
        </section>

        <section className="network-panel">
          <div className="network-panel-heading"><div><p className="dashboard-kicker">03 / CITY REGISTRY</p><h2>{t.citiesTitle}</h2></div><span>{total(cityCount.count)} · {t.cities}</span></div>
          {cities.length ? <div className="network-city-grid">{cities.map((city) => <article className="network-city-card" key={city.id}><span>{city.country_code}</span><strong>{city.name}</strong><small>{city.admin_area_1 ?? "—"}</small><em>{verificationLabel(city.verification_status, t)}</em></article>)}</div> : <div className="network-empty-inline"><strong>{t.noData}</strong><p>{t.noDataHint}</p></div>}
        </section>

        <section className="network-panel">
          <div className="network-panel-heading"><div><p className="dashboard-kicker">04 / ROUTE BUILDER</p><h2>{t.routeTitle}</h2></div><span>{total(routeCount.count)} · {t.routes}</span></div>
          {routes.length ? <div className="network-route-list">{routes.map((route) => {
            const origin = portById.get(route.origin_port_id);
            const destination = portById.get(route.destination_port_id);
            const routeStops = stopsByRoute.get(route.id) ?? [];
            return <article className="network-route-card" key={route.id}>
              <div className="network-route-meta"><span>{route.code}</span><em>{verificationLabel(route.verification_status, t)}</em></div>
              <h3>{route.name}</h3>
              <div className="network-route-endpoints"><div><small>{t.origin}</small><strong>{origin?.name ?? "—"}</strong></div><span>→</span><div><small>{t.destination}</small><strong>{destination?.name ?? "—"}</strong></div></div>
              <div className="network-route-stops"><span>{t.stages} · {routeStops.length}</span>{routeStops.map((stop) => <span key={stop.id} title={stop.label}>{stop.sequence_no}. {stop.label}</span>)}</div>
            </article>;
          })}</div> : <div className="network-empty-inline"><strong>{t.noData}</strong><p>{t.noDataHint}</p></div>}
        </section>

        <section className="network-panel">
          <div className="network-panel-heading"><div><p className="dashboard-kicker">05 / ROUTE EVENTS</p><h2>{t.eventsTitle}</h2></div><span>{events.length} · 12</span></div>
          {events.length ? <div className="network-event-list">{events.map((event) => {
            const route = routes.find((item) => item.id === event.route_id);
            const stop = stops.find((item) => item.id === event.stop_id);
            return <article className="network-event" key={event.id}><i /><div><strong>{eventLabel(event.event_type, locale)}</strong><small>{route?.name ?? event.route_id.slice(0, 8)}{stop ? ` · ${stop.label}` : ""}</small></div><time dateTime={event.occurred_at}>{new Date(event.occurred_at).toLocaleString(locale, { timeZone: "Africa/Dakar", dateStyle: "medium", timeStyle: "short" })}</time><span className="network-event-proof">{event.evidence_reference ? t.evidence : t.noEvidence}</span></article>;
          })}</div> : <div className="network-empty-inline"><strong>{t.eventsEmpty}</strong><p>{t.noDataHint}</p></div>}
        </section>

        <section className="network-source-note"><div><p className="dashboard-kicker">06 / {t.source}</p><h2>PREUVE D’ABORD</h2></div><p>{t.sourceHint}</p></section>
        <footer className="dashboard-footer"><span>{t.footer}</span><span>{t.created} · Since 31 août 2022</span><Link href="/">{t.home} ↗</Link></footer>
      </div>
    </main>
  );
}
