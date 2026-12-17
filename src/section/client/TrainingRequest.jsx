import { useRef, useState } from "react";
import { Link, useLocation, useSearchParams } from "react-router-dom";
import { Arrow } from "../../components/OfferMenu";
import { catalogue, courseBySlug } from "./training";

const email = "manager@experto-syllams.com";
const standardMessage = "Je souhaite connaître les prochaines dates, le tarif et les modalités d’inscription.";
const questions = {
  "Demander les conditions de certification": "Ce module donne-t-il lieu à un certificat ? Quelles sont les conditions d’admission et d’évaluation ?",
  "Demander les modalités de financement": "Je souhaite connaître le tarif, les possibilités de prise en charge et les modalités de règlement.",
};

export default function TrainingRequest() {
  const [params] = useSearchParams();
  const { state } = useLocation();
  const [selection, setSelection] = useState(courseBySlug.get(params.get("module"))?.slug || "");
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [question, setQuestion] = useState(questions[state?.topic] || standardMessage);
  const [draft, setDraft] = useState(null);
  const [copyNotice, setCopyNotice] = useState("");
  const preview = useRef(null);
  const module = courseBySlug.get(selection);

  function prepare(event) {
    event.preventDefault();
    if (!module) return;
    const subject = `Demande de formation – ${module.name}`;
    const body = [
      "Bonjour,", "",
      `Je suis intéressé(e) par la formation « ${module.name} » (${module.domain}).`,
      question.trim(), "", "Merci d’avance,", name.trim(), address.trim(),
    ].join("\n");
    setDraft({ body, subject });
    setCopyNotice("");
    requestAnimationFrame(() => preview.current?.focus());
  }
  async function copy() {
    try {
      await navigator.clipboard.writeText(draft.body);
      setCopyNotice("Message copié.");
    } catch {
      preview.current.focus();
      preview.current.select();
      setCopyNotice("Copiez le texte sélectionné à l’aide du menu de votre appareil.");
    }
  }

  return <div className="offer-inner offer-content course-detail request-layout">
    <section className="offer-description">
      <h1>Candidater et s’inscrire</h1>
      <p>Préparez votre demande, puis relisez-la avant de l’envoyer depuis votre messagerie.</p>
      <form className="training-request" onSubmit={prepare} onChange={() => setDraft(null)}>
        <label>Module ou métier
          <select required value={selection} onChange={event => setSelection(event.target.value)}>
            <option disabled value="">Choisir une formation</option>
            {catalogue.map(domain => <optgroup key={domain.title} label={domain.title}>
              {domain.courses.map(course => <option value={course.slug} key={course.slug}>{course.name}</option>)}
            </optgroup>)}
          </select>
        </label>
        <label>Prénom et nom
          <input required maxLength={80} pattern=".*\S.*" autoComplete="name" value={name} onChange={event => setName(event.target.value)} />
        </label>
        <label>Adresse e-mail
          <input required maxLength={120} type="email" autoComplete="email" value={address} onChange={event => setAddress(event.target.value)} />
        </label>
        <label>Votre message
          <textarea required maxLength={500} rows="3" value={question} onChange={event => setQuestion(event.target.value)}
            onInput={event => event.target.setCustomValidity(event.target.value.trim() ? "" : "Ajoutez votre demande.")} />
        </label>
        <button type="submit" className="offer-action">Préparer ma demande <Arrow /></button>
      </form>
    </section>
    {draft ? <section className="request-preview offer-note">
      <h2>Relire ma demande</h2>
      <p>Destinataire<br />{email}</p>
      <textarea ref={preview} readOnly aria-label="Aperçu du message" value={draft.body} rows="10" />
      <p>Aucun envoi automatique. Cette demande ne réserve pas de place.</p>
      <div className="offer-actions">
        <a className="offer-action" href={`mailto:${email}?subject=${encodeURIComponent(draft.subject)}&body=${encodeURIComponent(draft.body)}`}>Ouvrir ma messagerie <Arrow /></a>
        <button className="offer-link" type="button" onClick={copy}>Copier le message</button>
      </div>
      <div role="status">{copyNotice}</div>
    </section> : <aside className="offer-note">
      <h2>{module?.domain || "Votre demande"}</h2>
      {module && <p>{module.name}</p>}
      <p>Les dates, les tarifs et les conditions d’admission restent à confirmer. La holding peut vous renseigner sur le module choisi.</p>
      <Link className="offer-link" to={module?.to || "/formations"}>{module ? "Voir la fiche" : "Voir le catalogue"} <Arrow /></Link>
    </aside>}
  </div>;
}
