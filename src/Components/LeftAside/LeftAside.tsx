import { Link } from 'react-router-dom'

const articles = [
  'Le futur de l&apos;IA dans le web',
  'Design minimaliste pour les marques',
  'Comment améliorer l&apos;expérience mobile',
  'Les bonnes pratiques du développement React',
]

export default function LeftAside() {
  return (
    <aside className="sidebar left-sidebar">
      <h3>Derniers articles</h3>
      <ul className="article-list">
        {articles.map((article) => (
          <li key={article}>
            <Link to="/article">{article}</Link>
          </li>
        ))}
      </ul>

      <Link to="/article" className="cta-button secondary">
        Tous les articles
      </Link>
    </aside>
  )
}