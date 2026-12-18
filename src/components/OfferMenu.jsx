import { Link } from "react-router-dom";

export function Arrow({ back = false }) {
  return <svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d={back ? "M21 12H3m8-8-8 8 8 8" : "M3 12h18m-8-8 8 8-8 8"} />
  </svg>;
}

export default function OfferMenu({ items, id, className, onNavigate }) {
  return <ul id={id} className={className}>
    {items.map(item => <li key={item.to}>
      {item.external
        ? <a href={item.to} onClick={onNavigate}>{item.title}</a>
        : <Link to={item.to} onClick={onNavigate}>{item.title}</Link>}
    </li>)}
  </ul>;
}
