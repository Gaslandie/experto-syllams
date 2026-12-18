import { useId, useState } from "react";
import { MenuTrigger, navigation } from "./NavLinks";
import OfferMenu from "./OfferMenu";

function MobileItem({ item, closeMenu }) {
  const [open, setOpen] = useState(false);
  const submenuId = useId();
  return <li className={item.children ? "dropdown" : undefined}>
    <MenuTrigger item={item} expanded={open} controls={submenuId}
      onToggle={() => setOpen(!open)} onNavigate={closeMenu} />
    {item.children &&
      <div id={submenuId} className={`mobile-submenu-reveal${open ? " is-open" : ""}`} inert={!open} aria-hidden={!open}>
        <div className="mobile-submenu-inner">
          <OfferMenu className="sub-menu" items={item.children} onNavigate={closeMenu} />
        </div>
      </div>}
  </li>;
}

export default function MobileMenu() {
  const closeMenu = () => document.body.classList.remove("mobile-menu-visible");
  return navigation.map(item => <MobileItem key={item.title} item={item} closeMenu={closeMenu} />);
}
