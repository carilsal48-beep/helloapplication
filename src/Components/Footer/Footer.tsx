export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-column">
        <h4>Logo</h4>
        <div className="socials" aria-label="Réseaux sociaux">
          <span>◉</span>
          <span>◉</span>
          <span>◉</span>
          <span>◉</span>
        </div>
      </div>

      <div className="footer-column">
        <h4>Menu</h4>
        <ul>
          <li>Accueil</li>
          <li>Blog</li>
          <li>Services</li>
        </ul>
      </div>

      <div className="footer-column">
        <h4>Liens utiles</h4>
        <ul>
          <li>FAQ</li>
          <li>Support</li>
          <li>Plan du site</li>
        </ul>
      </div>

      <div className="footer-column">
        <h4>À propos</h4>
        <p>Une marque digitale pensée pour inspirer, vendre et fidéliser.</p>
      </div>
    </footer>
  )
}