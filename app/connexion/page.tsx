import Link from 'next/link';
import { requestMagicLink } from '../auth/actions';

const messages: Record<string, string> = {
  sent: 'Si cette adresse est autorisée, un lien de connexion vient d’être envoyé. Consultez votre boîte e-mail.',
  invalid: 'Saisissez une adresse e-mail valide.',
  expired: 'Ce lien est invalide ou expiré. Demandez-en un nouveau.',
  config: 'La configuration du domaine de connexion est incomplète. Contactez l’administrateur.',
  'no-workspace': 'Votre compte est reconnu, mais aucun espace de travail actif ne lui est encore associé.',
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const message = status ? messages[status] : null;

  return (
    <main className="auth-shell">
      <header className="auth-topbar">
        <Link href="/" className="auth-brand"><strong>KƆGƆJI</strong><span>CSI | CƆUSƆUM INC</span></Link>
        <span className="auth-scope">ESPACE TERRESTRE · SÉNÉGAL</span>
      </header>
      <section className="auth-card">
        <p className="auth-kicker">ACCÈS SÉCURISÉ · PREUVE D’ABORD</p>
        <h1>Votre univers<br /><em>commence ici.</em></h1>
        <p className="auth-intro">Connectez-vous avec l’adresse e-mail autorisée par votre organisation. Un lien sécurisé et temporaire vous sera envoyé.</p>
        {message && <p className={status === 'sent' ? 'auth-message success' : 'auth-message'} role="status">{message}</p>}
        <form action={requestMagicLink} className="auth-form">
          <label htmlFor="email">Adresse e-mail professionnelle</label>
          <input id="email" name="email" type="email" autoComplete="email" placeholder="nom@entreprise.com" required maxLength={254} />
          <button type="submit">Recevoir mon lien sécurisé <span aria-hidden="true">↗</span></button>
        </form>
        <div className="auth-security"><span>⌑</span><p>Accès sur invitation · Lien à usage limité · Autorisations contrôlées par organisation</p></div>
        <Link href="/" className="auth-back">← Retour à l’accueil</Link>
      </section>
      <footer className="auth-footer"><span>PREUVE D’ABORD</span><span>Since 31 août 2022</span></footer>
    </main>
  );
}
