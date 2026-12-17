import { Link } from "react-router-dom";
import Layout from "../../layouts/Layout";
import { firms } from "./firms";
import overviewPhoto from "../../assets/images/experto/equipe.webp";
import "../../assets/css/experto-firms.css";

function Arrow() {
  return <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 12h17m-7-7 7 7-7 7" />
  </svg>;
}

function FirmLogo({ firm }) {
  return <span className={`firm-logo firm-logo--${firm.slug}`}>
    {firm.logo
      ? <img src={`${import.meta.env.BASE_URL}images/${firm.logo}`} alt="" />
      : <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor"
          strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M4 42h40M9 42V12l18-6v36m0-25 12 4v21M15 18h5m-5 7h5m-5 7h5m13-5h1m-1 6h1" />
        </svg>}
    {!firm.logo && <span>Logo à fournir</span>}
    {firm.confirmLogo && <span>Logo à confirmer</span>}
  </span>;
}

function FirmsLayout({ firm, children }) {
  return <div className="page-wrapper"><Layout>
    <main className="firms-page">
      <header className="firms-cover" data-cover={firm?.slug ?? "overview"}>
        <figure>
          <img src={firm?.photo ?? overviewPhoto} alt="" fetchPriority="high" />
          <figcaption>Photo d’illustration</figcaption>
        </figure>
        <div className="firms-inner">
          <div className="firms-heading">
            {firm && <Link className="firms-back" to={`/nos-cabinets#${firm.slug}`}><Arrow /> Tous les cabinets</Link>}
            <h1>{firm?.title ?? "Nos cabinets"}</h1>
            {firm
              ? <>
                <p>{firm.signature ?? "Cabinet de la Holding Experto-Syllams"}</p>
                <Link className="firm-contact" to="/contacts">Contacter la holding <Arrow /></Link>
              </>
              : <p>En Afrique de l’Ouest, la Holding Experto-Syllams réunit six cabinets autour de l’audit, du conseil et de la formation.</p>}
          </div>
        </div>
      </header>
      <div className="firms-inner">{children}</div>
    </main>
  </Layout></div>;
}

export function FirmsPage() {
  return <FirmsLayout>
    <ul className="firms-grid" aria-label="Cabinets de la holding">
      {firms.map(firm => <li key={firm.slug}>
        <Link id={firm.slug} to={firm.to} className="firm-link">
          <FirmLogo firm={firm} />
          <span className="firm-link-title">{firm.title} <Arrow /></span>
        </Link>
      </li>)}
    </ul>
  </FirmsLayout>;
}

function FirmRequests({ firm }) {
  return <section className="firm-requests" aria-labelledby="requested-info">
    <h2 id="requested-info">Informations à fournir</h2>
    <dl>
      <div>
        <dt>Présentation</dt>
        <dd>Quelques lignes sur l’histoire du cabinet, ses implantations et ce qui le distingue.</dd>
      </div>
      <div>
        <dt>Expertises et secteurs</dt>
        <dd>Les {firm.signature ? "prestations d’audit et de conseil" : "principales prestations"}, les secteurs d’activité concernés et un exemple de mission sans nom de client.</dd>
      </div>
      <div>
        <dt>Équipe</dt>
        <dd>Les noms et fonctions des responsables et une photo de l’équipe ou des locaux, avec autorisation de publication.</dd>
      </div>
      <div>
        <dt>Coordonnées</dt>
        <dd>{firm.contactRequest ?? "L’adresse, le téléphone, l’e-mail et, le cas échéant, le site web du cabinet."}</dd>
      </div>
    </dl>
  </section>;
}

export function FirmPage({ firm }) {
  return <FirmsLayout firm={firm}>
    <section className="firm-intro" aria-labelledby="firm-about">
      <FirmLogo firm={firm} />
      <div>
        <h2 id="firm-about">Le cabinet</h2>
        <p>{firm.title} fait partie des six cabinets de la Holding Experto-Syllams. En Afrique de l’Ouest, la holding accompagne les entreprises, les ONG et les institutions financières en comptabilité, en gestion et en finance.</p>
        <Link to="/qui-sommes-nous">Découvrir la holding <Arrow /></Link>
      </div>
    </section>
    <FirmRequests firm={firm} />
  </FirmsLayout>;
}
