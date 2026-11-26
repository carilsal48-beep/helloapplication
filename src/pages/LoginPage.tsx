export default function LoginPage() {
  return (
    <section className="page-panel">
      <div className="page-header">
        <p className="eyebrow">Connexion</p>
        <h1>Se connecter</h1>
      </div>

      <div className="auth-card">
        <form className="auth-form">
          <div className="field">
            <label htmlFor="login-email">Email</label>
            <input id="login-email" type="email" placeholder="exemple@email.com" />
          </div>

          <div className="field">
            <label htmlFor="login-password">Mot de passe</label>
            <input id="login-password" type="password" placeholder="••••••••" />
          </div>

          <button type="submit" className="form-button">Se connecter</button>
        </form>
      </div>
    </section>
  )
}
