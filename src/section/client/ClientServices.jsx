import { clientServices } from "./services";

export default function ClientServices() {
  return <section className="services-overview" aria-labelledby="client-services-title">
    <header className="services-overview-heading">
      <p className="services-overview-label">Nos services</p>
      <h2 id="client-services-title">Une expertise complète à votre disposition</h2>
    </header>
    <div className="services-overview-grid">
      {clientServices.map(([title, text]) => <article className="services-overview-card" key={title}>
        <h3>{title}</h3>
        <p>{text}</p>
      </article>)}
    </div>
  </section>;
}
