import { Link } from 'react-router-dom'

export default function HomePage() {
  return (
    <section className="page-panel">
      <div className="page-header">
        <p className="eyebrow">Accueil</p>
        <h1>Bienvenue sur votre espace digital</h1>
      </div>

      <div className="hero-panel">
        <div className="hero-copy">
          <h2>Créer une présence forte et claire.</h2>
          <p>Une plateforme pensée pour informer, convaincre et engager vos visiteurs.</p>
        </div>
      </div>

      <div className="info-grid">
        <article className="info-card">
          <h3>Stratégie</h3>
          <p>Des contenus structurés pour mieux guider l’attention et améliorer le parcours utilisateur.</p>
        </article>
        <article className="info-card">
          <h3>Design</h3>
          <p>Un style lisible, moderne et élégant qui équilibre esthétique et performance.</p>
        </article>
        <article className="info-card">
          <h3>Conversion</h3>
          <p>Des actions claires adaptées à chaque visiteur pour transformer l’intérêt en engagement.</p>
        </article>
      </div>

      <Link to="/article" className="primary-link">
        Lire l&apos;article
      </Link>
    </section>
  )
}
