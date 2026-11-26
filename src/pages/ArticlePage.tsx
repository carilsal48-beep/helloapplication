import { Link } from 'react-router-dom'

const articles = [
  {
    title: 'Le futur de l\'IA dans le web',
    meta: 'Marketing digital',
    text: 'Les outils d\'intelligence artificielle changent la manière de concevoir, écrire et personnaliser les expériences web.',
  },
  {
    title: 'Design minimaliste pour les marques',
    meta: 'UX / UI',
    text: 'Un design plus simple est souvent plus fort : il aide à mieux communiquer, à rassurer et à guider les utilisations.',
  },
  {
    title: 'Comment améliorer l\'expérience mobile',
    meta: 'Performance',
    text: 'La vitesse et la lisibilité sur mobile sont des leviers essentiels pour réduire les abandons et améliorer l\'engagement.',
  },
  {
    title: 'Comment améliorer l\'expérience mobile',
    meta: 'Performance',
    text: 'La vitesse et la lisibilité sur mobile sont des leviers essentiels pour réduire les abandons et améliorer l\'engagement.',
  },
]

export default function ArticlePage() {
  return (
    <section className="page-panel">
      <div className="page-header">
        <p className="eyebrow">Articles</p>
        <h1>Nos dernières idées</h1>
      </div>

      <div className="article-grid">
        {articles.map((article) => (
          <article className="article-card" key={article.title}>
            <span className="article-meta">{article.meta}</span>
            <h3>{article.title}</h3>
            <p>{article.text}</p>
            <Link to="/accueil" className="secondary-link">
              En savoir plus
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}
