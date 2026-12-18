import { Link } from "react-router-dom";

export function Arrow({ back = false }) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={back ? "M21 12H3m8-8-8 8 8 8" : "M3 12h18m-8-8 8 8-8 8"} />
  </svg>;
}

export default function OfferMenu({ menu, id, className, onNavigate, onClose }) {
  const links = menu.children.map(item => <li key={item.to}>
    {item.external
      ? <a href={item.to} onClick={onNavigate}>{item.title}</a>
      : <Link to={item.to} onClick={onNavigate}>{item.title}</Link>}
  </li>);

  if (!menu.intro) return <ul id={id} className={className}>{links}</ul>;

  return <div id={id} className="offer-menu">
    <div className="offer-columns">
      <div className="offer-intro">
        <strong>{menu.title}</strong>
        <p>{menu.intro}</p>
      </div>
      <ul className="offer-choices">{links}</ul>
    </div>
    {onClose && <button type="button" className="offer-collapse" aria-label={`Replier le menu ${menu.title}`} onClick={onClose}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m3.5 12 5.5-5.5 5.5 5.5" />
      </svg>
    </button>}
  </div>;
}
