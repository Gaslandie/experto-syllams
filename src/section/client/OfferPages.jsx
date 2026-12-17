import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import Layout from "../../layouts/Layout";
import { Arrow } from "../../components/OfferMenu";
import trainingPhoto from "../../assets/images/experto/formation.webp";
import servicesPhoto from "../../assets/images/experto/collegues.webp";
import { services, serviceLinks } from "./services";
import { catalogue, courses, normalize, trainingLinks } from "./training";
import TrainingRequest from "./TrainingRequest";

function Cover({ title, photo, children }) {
  return <header className="offer-cover">
    <figure>
      <img src={photo} alt="" fetchPriority="high" />
      <figcaption>Photo d’illustration</figcaption>
    </figure>
    <div className="offer-inner"><div className="offer-title">
      <h1>{title}</h1>
      {children}
    </div></div>
  </header>;
}

export function ServicesPage() {
  const { hash } = useLocation();
  const active = services.find(service => service.to.endsWith(hash)) ?? services[0];
  return <div className="page-wrapper"><Layout>
    <main className="offer-page">
      <Cover title="Nos services" photo={servicesPhoto}>
        <p>De la création de votre entreprise au suivi de vos comptes, nos cabinets vous accompagnent à chaque étape.</p>
      </Cover>
      <div className="offer-inner offer-content">
        <div className="offer-split">
          <nav className="offer-side" aria-label="Domaines d’intervention">
            {serviceLinks.map(item => <Link key={item.to} to={item.to}
              aria-current={item === active ? "page" : undefined}>{item.title}<Arrow /></Link>)}
          </nav>
          <article tabIndex={-1} id={active.to.split("#")[1]} className="offer-description">
            <h2>{active.title}</h2>
            <p>{active.description}</p>
            <div className="offer-actions">
              <Link className="offer-action" to="/contacts">Nous contacter <Arrow /></Link>
              <Link className="offer-link" to="/nos-cabinets">Découvrir nos cabinets <Arrow /></Link>
            </div>
          </article>
        </div>
      </div>
    </main>
  </Layout></div>;
}

function enrollmentLink(course) {
  return `/formations/inscription?module=${course.slug}`;
}

function TrainingNav({ page, course }) {
  const links = trainingLinks.map(link => <Link key={link.to}
    to={course && link.to === "/formations/inscription" ? enrollmentLink(course) : link.to}
    aria-current={link === page ? "page" : undefined}>
    {link.to.endsWith("/connexion") && <i className="fa-regular fa-user" aria-hidden="true" />}
    {link.title}
  </Link>);
  return <nav className="training-nav" aria-label="Rubriques des formations">
    <div className="offer-inner">
      {links}
      <details className="training-fold" open={page.pending}>
        <summary>Menu des formations</summary>
        {links}
      </details>
    </div>
  </nav>;
}

function CourseLinks({ items, search = false, state }) {
  return <ul className="course-links">
    {items.map((course, index) => <li key={course.to}>
      {!search && course.group && course.group !== items[index - 1]?.group && <h3>{course.group}</h3>}
      <Link to={course.to} state={state}>
        <span>{search && <small>{course.domain}</small>}{course.name}</span><Arrow />
      </Link>
    </li>)}
  </ul>;
}

function Catalogue({ query, domain, onDomain, onClear }) {
  const terms = normalize(query).split(" ").filter(Boolean);
  const searching = terms.length > 0;
  const results = searching ? courses.filter(course => {
    const label = normalize([course.name, course.group, course.domain].join(" "));
    return terms.every(term => label.includes(term));
  }) : domain.courses;
  return <div id="catalogue" tabIndex={-1} className="offer-inner offer-content offer-split">
    <div className="training-domains">
      <h2>Domaines de formation</h2>
      <div className="offer-side">
        {catalogue.map(item => <button type="button" key={item.title} onClick={() => onDomain(item)}
          aria-pressed={!searching && item === domain}>{item.title}<Arrow /></button>)}
      </div>
      <details className="training-fold">
        <summary>{searching ? "Choisir un domaine" : domain.title}</summary>
        {catalogue.map(item => <button key={item.title} type="button"
          aria-pressed={!searching && item === domain}
          onClick={event => {
            const fold = event.currentTarget.closest("details");
            fold.open = false;
            fold.querySelector("summary").focus({ preventScroll: true });
            onDomain(item);
            requestAnimationFrame(() => fold.scrollIntoView({ block: "start", behavior: "instant" }));
          }}>{item.title}</button>)}
      </details>
    </div>
    <section className="training-results">
      <div className={`training-results-head${searching ? "" : " domain-heading"}`} aria-live="polite" aria-atomic="true">
        <h2>{searching ? "Résultats de recherche" : domain.title}</h2>
        <span>{results.length} {searching ? "résultat" : "module"}{results.length > 1 && "s"}</span>
      </div>
      {results.length ? <CourseLinks items={results} search={searching} state={{ query, domain: domain.title }} />
        : <div className="training-empty">
          <p>Aucun module trouvé pour « {query} ». Essayez un autre terme ou choisissez un domaine.</p>
          <button className="offer-link" type="button" onClick={onClear}>Effacer la recherche <Arrow /></button>
        </div>}
    </section>
  </div>;
}

function CourseDetail({ course }) {
  const { state } = useLocation();
  const domain = catalogue.find(item => item.title === course.domain);
  return <div className="offer-inner offer-content">
    <Link className="offer-link" to="/formations#catalogue" state={state || { domain: course.domain }}><Arrow back /> Retour au catalogue</Link>
    <div className="course-detail">
      <article className="offer-description">
        <span className="course-domain">{course.domain}</span>
        <h1>{course.name}</h1>
        <p>{course.question}</p>
        <Link className="offer-action" to={enrollmentLink(course)}>S’inscrire <Arrow /></Link>
      </article>
      <aside className="offer-note">
        <h2>Informations pratiques</h2>
        <p>Le programme détaillé, les prérequis, les dates, la durée, le lieu et le tarif restent à préciser.</p>
        <p>Vous pouvez préparer une demande pour ce module et demander les prochaines dates à la holding.</p>
      </aside>
    </div>
    <div className="course-more">
      <h2>Dans le même domaine</h2>
      <CourseLinks items={domain.courses.filter(item => item !== course)} state={state} />
    </div>
  </div>;
}

const practical = {
  "/formations/certificats": {
    text: "Vous souhaitez obtenir un certificat dans un domaine précis ? Indiquez le module qui vous intéresse pour connaître les possibilités de certification.",
    pending: "La liste des modules certifiants, les conditions d’admission et les modalités d’évaluation restent à préciser.",
    action: "Demander les conditions de certification",
  },
  "/formations/financement": {
    text: "Vous financez vous-même votre formation ou préparez une demande de prise en charge pour votre employeur ? Demandez le tarif et les modalités de règlement du module choisi.",
    pending: "Les tarifs, les possibilités de prise en charge et les pièces à fournir restent à préciser.",
    action: "Demander les modalités de financement",
  },
  "/formations/connexion": {
    text: "L’espace de connexion est en préparation. Pour toute question sur une demande d’inscription, vous pouvez contacter la holding.",
    action: "Nous contacter",
  },
};

function PracticalPage({ page }) {
  const info = practical[page.to];
  return <section className="offer-inner offer-content offer-description">
    <h1>{page.title}</h1>
    <p>{info.text}</p>
    {info.pending && <p>{info.pending}</p>}
    <div className="offer-actions">
      <Link className="offer-action" to={info.pending ? "/formations/inscription" : "/contacts"}
        state={{ topic: info.action }}>{info.action} <Arrow /></Link>
      <Link className="offer-link" to="/formations">Voir le catalogue <Arrow /></Link>
    </div>
  </section>;
}

export function TrainingPage({ course, page = trainingLinks[0] }) {
  const { state } = useLocation();
  const [domain, setDomain] = useState(() => catalogue.find(item => item.title === state?.domain) || catalogue[0]);
  const [query, setQuery] = useState(state?.query || "");
  const home = !course && page === trainingLinks[0];
  return <div className="page-wrapper"><Layout>
    <main className="offer-page">
      {!course && <Cover title={trainingLinks[0].title} photo={trainingPhoto}>
        {home && <form className="training-search" role="search" onSubmit={event => {
          event.preventDefault();
          const results = document.getElementById("catalogue");
          results.focus({ preventScroll: true });
          results.scrollIntoView();
        }}>
          <input type="search" aria-label="Rechercher un module ou un métier" placeholder="Module ou métier…"
            value={query} maxLength={100} onChange={event => setQuery(event.target.value)} />
          <button type="submit" aria-label="Voir les résultats"><i className="fa-regular fa-magnifying-glass" aria-hidden="true" /></button>
        </form>}
      </Cover>}
      <TrainingNav page={page} course={course} />
      {home ? <Catalogue query={query} domain={domain} onClear={() => setQuery("")}
        onDomain={item => { setQuery(""); setDomain(item); }} />
        : course ? <CourseDetail course={course} />
        : page.pending ? <section className="offer-inner offer-content text-center">
          <h2>En construction</h2>
          <p className="mt-2">Cette rubrique est en préparation.</p>
        </section>
        : page.to === "/formations/inscription" ? <TrainingRequest />
        : <PracticalPage page={page} />}
    </main>
  </Layout></div>;
}
