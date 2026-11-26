export default function RightAside() {
  return (
    <aside className="sidebar right-sidebar">
      <h3>Publicités</h3>

      <div className="ad-list">
        <article className="ad-card">
          <div className="ad-visual" />
          <p>Boostez votre visibilité</p>
        </article>
        <article className="ad-card">
          <div className="ad-visual" />
          <p>Des solutions sur mesure</p>
        </article>
        <article className="ad-card">
          <div className="ad-visual" />
          <p>Envie d&apos;aller plus loin ?</p>
        </article>
      </div>

      <button type="button" className="cta-button light">
        Toutes les publicités
      </button>
    </aside>
  )
}