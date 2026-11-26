export default function ContactPage() {
  return (
    <section className="page-panel">
      <div className="page-header">
        <p className="eyebrow">Contacts</p>
        <h1>Contactez-nous</h1>
      </div>

      <div className="contact-card">
        <h3>Nous sommes à votre écoute</h3>
        <p>Pour toute demande, merci de remplir le formulaire ci-dessous.</p>

        <form className="contact-form">
          <div className="form-row">
            <div className="field">
              <label htmlFor="name">Nom</label>
              <input id="name" type="text" placeholder="Votre nom" />
            </div>
            <div className="field">
              <label htmlFor="email">Email</label>
              <input id="email" type="email" placeholder="Votre email" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="message">Message</label>
            <textarea id="message" placeholder="Écrivez votre message" />
          </div>

          <button type="submit" className="form-button">Envoyer</button>
        </form>
      </div>
    </section>
  )
}
