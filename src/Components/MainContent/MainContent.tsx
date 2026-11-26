
export default function MainContent() {
  return (
    <main className="main-content">
      <section className="featured-post">
        <p className="eyebrow">A la une</p>
        <h2>Créer une interface moderne qui inspire confiance</h2>
        <div className="hero-visual" aria-label="Image de couverture de l'article" />
        <p>
          Découvrez comment concevoir une interface claire, rapide et agréable à utiliser,
          tout en gardant une identité forte et une expérience utilisateur premium.
        </p>

        <div className="media-actions">
          <button type="button" className="media-pill">
            📷 Photo
          </button>
          <button type="button" className="media-pill">
            🎥 Vidéo
          </button>
        </div>
      </section>

      <section className="comments-section">
        <h3>Commentaires</h3>
        <div className="comment-row">
          <div className="avatar" />
          <div className="comment-text">
            <strong>Marie</strong>
            <p>Très bon article, très clair et utile pour un projet de refonte UX.</p>
          </div>
        </div>
      </section>
    </main>
  )
}