import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { contactEmail, contactPhones } from "../section/client/holdingContact";
import { otherEntities } from "../section/client/services";
import { trainingLinks } from "../section/client/training";
import OfferMenu from "./OfferMenu";

const services = { title: "Nos services", to: "/nos-services" };

export const navigation = [
  { title: "Accueil", to: "/" },
  { title: "Qui sommes-nous", to: "/qui-sommes-nous" },
  {
    title: services.title,
    intro: "La holding accompagne les entreprises, les ONG et les institutions financières en Afrique de l’Ouest.",
    children: [
      trainingLinks[0],
      services,
      { title: "Nos cabinets", to: "/nos-cabinets" },
      otherEntities,
    ],
  },
  {
    title: "Contacts", to: "/contacts",
    children: [
      { title: "Email", to: `mailto:${contactEmail}`, external: true },
      { title: "WhatsApp", to: `https://wa.me/${contactPhones[0].number.slice(1)}`, external: true },
      { title: "Adresse", to: "/contacts#adresse" },
    ],
  },
  {
    title: "Affiliations & partenaires",
    children: [
      { title: "Nous font confiance", to: "/references" },
      { title: "Nationales", to: "/references/nationales" },
      { title: "Internationales", to: "/references/internationales" },
    ],
  },
];

export function MenuTrigger({ item, expanded, controls, onToggle, onNavigate }) {
  const arrow = <i className="fa fa-angle-down" aria-hidden="true" />;
  return <>
    {item.to && <Link to={item.to} onClick={onNavigate}>{item.title}</Link>}
    {item.children && <button type="button" className={item.to ? "dropdown-btn" : "menu-toggle"}
      aria-expanded={expanded} aria-controls={controls}
      aria-label={item.to ? `${expanded ? "Fermer" : "Ouvrir"} le menu ${item.title}` : undefined}
      onClick={onToggle}>
      {item.to ? arrow : <>{item.title}<span className="dropdown-btn">{arrow}</span></>}
    </button>}
  </>;
}

export default function Navigation() {
  const { key } = useLocation();
  const [active, setActive] = useState(null);
  const prefix = useId();
  const root = useRef(null);
  const delay = useRef(null);

  function open(item) {
    clearTimeout(delay.current);
    setActive(item);
  }

  function closeMenu() {
    const toggle = root.current.querySelector('.dropdown > button[aria-expanded="true"]');
    if (root.current.contains(document.activeElement)) toggle?.focus({ preventScroll: true });
    open(null);
  }

  function enter(event, item) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(delay.current);
    const next = item.children ? item : null;
    if (active !== next) {
      // A click cancels the pending hover so it doesn't immediately close the menu.
      delay.current = setTimeout(() => setActive(next), 120);
    }
  }

  function leave(event) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(delay.current);
    if (!event.currentTarget.contains(document.activeElement)) {
      delay.current = setTimeout(() => setActive(null), 180);
    }
  }

  useEffect(() => {
    open(null);
    return () => clearTimeout(delay.current);
  }, [key]);

  useEffect(() => {
    if (!active) return;
    function outside(event) {
      if (!root.current?.contains(event.target)) open(null);
    }
    function escape(event) {
      if (event.key === "Escape") closeMenu();
    }
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [active]);

  return <ul ref={root} className="navigation">
    {navigation.map((item, index) => {
      const expanded = active === item;
      const id = prefix + index;
      return <li key={item.title} className={item.children ? "dropdown" : undefined}
        onPointerEnter={event => enter(event, item)} onPointerLeave={leave}
        onBlur={event => {
          if (expanded && !event.currentTarget.contains(event.relatedTarget)) open(null);
        }}>
        <MenuTrigger item={item} expanded={expanded} controls={expanded ? id : undefined}
          onToggle={() => open(expanded ? null : item)} />
        {expanded && <OfferMenu id={id} menu={item} onClose={closeMenu} />}
      </li>;
    })}
  </ul>;
}
