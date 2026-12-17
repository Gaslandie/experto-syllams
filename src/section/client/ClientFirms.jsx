import { Link } from "react-router-dom";
import Layout from "../../layouts/Layout";
import { firms, overviewPhoto } from "./firms";
import { contactAddress, contactEmail, contactPhones } from "./holdingContact";
import "../../assets/css/experto-firms.css";

function Arrow() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12h17m-7-7 7 7-7 7" />
  </svg>;
}

function FirmLogo({ firm }) {
  return <span className={`firm-logo firm-logo--${firm.slug}`}>
    <img src={`${import.meta.env.BASE_URL}images/${firm.logo}`} alt="" />
  </span>;
}

export function FirmsPage() {
  return <div className="page-wrapper"><Layout>
    <main className="firms-page">
      <header className="firms-cover">
        <figure>
          <img src={overviewPhoto.src} alt="" fetchPriority="high" />
          <figcaption>Photo d’illustration</figcaption>
        </figure>
        <div className="firms-inner">
          <div className="firms-heading">
            <h1>Nos cabinets</h1>
            <p>En Afrique de l’Ouest, la Holding Experto-Syllams réunit six cabinets autour de l’audit, du conseil et de la formation.</p>
          </div>
        </div>
      </header>
      <div className="firms-inner">
        <ul className="firms-grid" aria-label="Cabinets de la holding">
          {firms.map(firm => <li key={firm.slug}>
            <Link id={firm.slug} to={firm.to} className="firm-link">
              <FirmLogo firm={firm} />
              <span className="firm-link-title">{firm.title} <Arrow /></span>
            </Link>
          </li>)}
        </ul>
      </div>
    </main>
  </Layout></div>;
}

function FirmRequests({ firm }) {
  return <details className="firm-requests">
    <summary>Que souhaitez-vous présenter sur la page de {firm.title} ?</summary>
    <p className="mb-3 fs-6 fst-italic">Vous pouvez nous communiquer les éléments dont vous disposez, selon ce que vous souhaitez faire apparaître sur cette page.</p>
    <dl>
      <div>
        <dt>Présentation du cabinet</dt>
        <dd>Souhaitez-vous présenter l’histoire du cabinet, ses implantations ou ses particularités ? Disposez-vous déjà d’un texte de présentation ?</dd>
      </div>
      <div>
        <dt>Expertises et secteurs d’intervention</dt>
        <dd>Quelles prestations et quels secteurs d’activité souhaitez-vous mettre en avant pour ce cabinet ?</dd>
      </div>
      <div>
        <dt>Notre équipe</dt>
        <dd>Souhaitez-vous présenter les responsables du cabinet avec leurs noms, leurs fonctions et éventuellement leurs photos ?</dd>
      </div>
      <div>
        <dt>Coordonnées</dt>
        <dd>{firm.contactQuestion ?? "Souhaitez-vous conserver les coordonnées de la holding ou afficher celles du cabinet ?"}</dd>
      </div>
    </dl>
  </details>;
}

function FirmCard({ title, photo, wide = false, children }) {
  return <article className={wide ? "firm-card firm-card-wide" : "firm-card"}>
    <img src={photo.src} alt="" style={{ objectPosition: photo.position }} />
    <div className="firm-card-body">
      <h2>{title}</h2>
      {children}
    </div>
  </article>;
}

export function FirmPage({ firm }) {
  return <div className="page-wrapper"><Layout>
    <main className="firms-page firm-profile" data-firm={firm.slug}>
      <header className="firm-masthead">
        <div className="firms-inner">
          <div className="firm-identity">
            <Link className="firms-back" to={`/nos-cabinets#${firm.slug}`}><Arrow /> Tous les cabinets</Link>
            <h1>{firm.title}</h1>
            <p>{firm.signature ?? "Cabinet de la Holding Experto-Syllams"}</p>
          </div>
          <FirmLogo firm={firm} />
        </div>
      </header>
      <div className="firms-inner">
        <figure className="firm-gallery">
          <div className="firm-cards">
            <FirmCard title="Présentation du cabinet" photo={firm.photos.intro} wide>
              <p><span>{firm.introName ?? firm.title}</span> fait partie des six cabinets de la Holding <span>Experto-Syllams</span> en Afrique de l’Ouest.</p>
            </FirmCard>
            <FirmCard title="Nos expertises" photo={firm.photos.expertise}>
              <p>{firm.expertise ?? "La holding intervient en comptabilité, en finance et en gestion des risques."}</p>
            </FirmCard>
            <FirmCard title="Nos secteurs d’intervention" photo={firm.photos.sectors}>
              <p>La holding accompagne des banques, des assureurs, des ONG et des industriels.</p>
            </FirmCard>
            <FirmCard title="Nos services" photo={firm.photos.services} wide>
              <p>Les cabinets de la holding aident les dirigeants à créer leur société, à tenir leurs comptes et à préparer leur budget.</p>
            </FirmCard>
            <FirmCard title="Notre équipe" photo={firm.photos.team}>
              <p>Pour joindre notre équipe, indiquez « <span>{firm.title}</span> » dans l’objet de votre message.</p>
            </FirmCard>
            <FirmCard title="Nous contacter" photo={firm.photos.contact}>
              <address className="firm-contact">
                <strong>Holding Experto-Syllams</strong>
                {contactPhones.map(({ label }) => <span key={label}>{label}</span>)}
                <span>{contactEmail}</span>
                <span>{contactAddress.building}, {contactAddress.district}, {contactAddress.city}</span>
              </address>
            </FirmCard>
          </div>
          <figcaption>Photos d’illustration</figcaption>
        </figure>
        <FirmRequests firm={firm} />
      </div>
    </main>
  </Layout></div>;
}
