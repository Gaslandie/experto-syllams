import { useId, useState } from "react";
import { Link } from "react-router-dom";
import { navigation } from "./NavLinks";
import { MenuLink } from "./OfferMenu";

function MobileItem({ item, closeMenu }) {
  const [open, setOpen] = useState(false);
  const submenuId = useId();
  return <li className={item.children ? "dropdown" : undefined}>
    <Link to={item.to} onClick={closeMenu}>{item.title}</Link>
    {item.children && <>
      <button type="button" className="dropdown-btn" aria-label={`${open ? "Fermer" : "Ouvrir"} : ${item.title}`}
        aria-expanded={open} aria-controls={submenuId} onClick={() => setOpen(!open)}>
        <i className="fa fa-angle-down" aria-hidden="true" />
      </button>
      <div id={submenuId} className={`mobile-submenu-reveal${open ? " is-open" : ""}`} inert={!open} aria-hidden={!open}>
        <div className="mobile-submenu-inner">
          <ul className="sub-menu">
            {item.children.map(child => <li key={child.to}><MenuLink item={child} onClick={closeMenu} /></li>)}
          </ul>
        </div>
      </div>
    </>}
  </li>;
}

export default function MobileMenu() {
  const closeMenu = () => document.body.classList.remove("mobile-menu-visible");
  return navigation.map(item => <MobileItem key={item.to} item={item} closeMenu={closeMenu} />);
}
