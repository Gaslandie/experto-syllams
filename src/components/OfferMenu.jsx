import { Link } from "react-router-dom";

export function Arrow({ back = false }) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={back ? "M21 12H3m8-8-8 8 8 8" : "M3 12h18m-8-8 8 8-8 8"} />
  </svg>;
}

export function MenuLink({ item, shortcut = false, onClick }) {
  const label = <>
    <span>{item.title}{item.detail && <small>{item.detail}</small>}</span>
    {!shortcut && <Arrow />}
  </>;
  return item.external
    ? <a href={item.to} onClick={onClick}>{label}</a>
    : <Link to={item.to} onClick={onClick}>{label}</Link>;
}

export default function OfferMenu({ id, item, onClose }) {
  return <div id={id} className="offer-menu">
    <div className="offer-columns">
      <div className="offer-intro">
        <strong>{item.title}</strong>
        <p>{item.intro}</p>
        {item.action && <Link className="offer-explore" to={item.to}>{item.action}</Link>}
      </div>
      <div className="offer-choices">
        {item.children.map(link => <MenuLink key={link.to} item={link} />)}
      </div>
      <div className="offer-shortcuts">
        <span className="offer-label">{item.shortcutTitle ?? "Liens utiles"}</span>
        {item.shortcuts.map(link => <MenuLink key={link.to} item={link} shortcut />)}
      </div>
    </div>
    <button type="button" className="offer-collapse" aria-label={`Replier le menu ${item.title}`} onClick={onClose}>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="m3.5 12 5.5-5.5 5.5 5.5" />
      </svg>
    </button>
  </div>;
}
