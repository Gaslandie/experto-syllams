import { useEffect, useId, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { firms } from "../section/client/firms";
import { contactEmail, contactPhones } from "../section/client/holdingContact";
import { serviceLinks } from "../section/client/services";
import OfferMenu from "./OfferMenu";

const about = { title: "Qui sommes-nous", to: "/qui-sommes-nous" };
const services = { title: "Nos services", to: "/nos-services" };
const cabinets = { title: "Nos cabinets", to: "/nos-cabinets" };
const contact = { title: "Nous contacter", to: "/contacts" };
const references = { title: "Ils nous font confiance", to: "/references" };

export const navigation = [
  { title: "Accueil", to: "/" },
  about,
  {
    ...services,
    intro: "La holding accompagne les entreprises, les ONG et les institutions financières en Afrique de l’Ouest.",
    action: "Explorer",
    children: serviceLinks,
    shortcuts: [cabinets, references, contact],
  },
  {
    ...cabinets,
    intro: "La Holding Experto-Syllams réunit six cabinets en Afrique de l’Ouest autour de l’audit, du conseil et de la formation.",
    action: "Tous les cabinets",
    children: firms,
    shortcuts: [about, services, contact],
  },
  {
    title: "Contacts", to: contact.to,
    intro: "Une question sur nos services ou nos formations ? Échangez avec notre équipe à Conakry.",
    action: contact.title,
    children: [
      { title: "Email", detail: contactEmail, to: `mailto:${contactEmail}`, external: true },
      { title: "WhatsApp", detail: contactPhones[0].label, to: `https://wa.me/${contactPhones[0].number.slice(1)}`, external: true },
      { title: "Adresse", detail: "Almamya, Kaloum, Conakry", to: "/contacts#adresse" },
    ],
    shortcutTitle: "Téléphone",
    shortcuts: contactPhones.map(({ label, number }) => ({ title: label, to: `tel:${number}`, external: true })),
  },
  {
    title: "Affiliations & partenaires", to: "/affiliations-partenaires",
    intro: "Retrouvez nos références clients et nos affiliations professionnelles en Afrique et à l’international.",
    children: [
      { title: "Nous font confiance", to: references.to },
      { title: "Nationales", to: "/references/nationales" },
      { title: "Internationales", to: "/references/internationales" },
    ],
    shortcuts: [about, cabinets, contact],
  },
];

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
    const toggle = root.current.querySelector('.offer-trigger > button[aria-expanded="true"]');
    if (root.current.contains(document.activeElement)) toggle?.focus({ preventScroll: true });
    open(null);
  }

  function enter(event, item) {
    if (event.pointerType !== "mouse") return;
    clearTimeout(delay.current);
    const next = item.children ? item : null;
    if (active && active !== next) {
      // Allow the pointer to cross a neighbouring link on its way to the panel.
      delay.current = setTimeout(() => setActive(next), 120);
    } else {
      setActive(next);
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
      return <li key={item.to} className={item.children ? "dropdown offer-trigger" : undefined}
        onPointerEnter={event => enter(event, item)} onPointerLeave={leave}
        onBlur={event => {
          if (expanded && !event.currentTarget.contains(event.relatedTarget)) open(null);
        }}>
        <Link to={item.to}>{item.title}</Link>
        {item.children && <>
          <button type="button" aria-expanded={expanded} aria-controls={expanded ? id : undefined}
            aria-label={`${expanded ? "Fermer" : "Ouvrir"} le menu ${item.title}`}
            onClick={() => open(expanded ? null : item)}><i className="fa fa-angle-down" aria-hidden="true" /></button>
          {expanded && <OfferMenu item={item} id={id} onClose={closeMenu} />}
        </>}
      </li>;
    })}
  </ul>;
}
