import { useEffect } from "react";
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from "react-router-dom";
import Home1 from "./pages/index";
import ClientTrustPage from "./section/client/ClientTrustPage";
import ClientAffiliationsPage from "./section/client/ClientAffiliationsPage";
import Layout from "./layouts/Layout";
import { AboutPage, ContactPage } from "./section/client/ClientPages";
import { firms } from "./section/client/firms";
import { FirmsPage, FirmPage } from "./section/client/ClientFirms";
import { TrainingPage, ServicesPage } from "./section/client/OfferPages";
import { otherEntities } from "./section/client/services";
import { courses, trainingLinks } from "./section/client/training";

const pageTitles = new Map([
  ["/nos-services", "Nos services"],
  [otherEntities.to, otherEntities.title],
  ...trainingLinks.map(page => [page.to, page.title]),
  ...courses.map(course => [course.to, course.name]),
  ["/", "Accueil"],
  ["/qui-sommes-nous", "Qui sommes-nous ?"],
  ["/nos-cabinets", "Nos cabinets"],
  ...firms.map(firm => [firm.to, firm.title]),
  ["/references", "Nous font confiance"],
  ["/references/nationales", "Nationaux"],
  ["/references/internationales", "Internationales"],
  ["/contacts", "Contacts"],
]);

function Construction() {
  return <div className="page-wrapper"><Layout hideFooter>
    <main className="pt-120 pb-120"><div className="container text-center">
      <h1>En construction</h1>
      <p className="mt-20 mb-30">Cette page est en préparation.</p>
      <Link className="btn-two" to="/">Retour à l’accueil</Link>
    </div></main>
  </Layout></div>;
}
function SiteRoutes() {
  const { pathname, hash, key } = useLocation();
  useEffect(() => {
    const pageTitle = pageTitles.get(pathname.replace(/\/+$/, "") || "/") ?? "En construction";
    document.title = `${pageTitle} | HOLDING EXPERTO-SYLLAMS`;
    document.body.classList.remove("mobile-menu-visible");
    let targetId = "";
    try {
      targetId = decodeURIComponent(hash.slice(1));
    } catch {
      // Ignore malformed URL fragments and keep normal page navigation.
    }
    const target = targetId ? document.getElementById(targetId) : null;
    if (target) {
      target.scrollIntoView({ behavior: "instant", block: "start" });
      target.focus({ preventScroll: true });
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash, key]);
  return <Routes>
    <Route path="/" element={<Home1 />} />
    <Route path="/qui-sommes-nous" element={<AboutPage />} />
    <Route path="/nos-services" element={<ServicesPage />} />
    <Route path={otherEntities.to} element={<Construction />} />
    <Route path="/audits-expertise" element={<Navigate to="/nos-services#audit" replace />} />
    {trainingLinks.map(page => <Route key={page.to} path={page.to} element={<TrainingPage page={page} />} />)}
    {courses.map(course => <Route key={course.to} path={course.to} element={<TrainingPage key={course.to} course={course} />} />)}
    <Route path="/nos-cabinets" element={<FirmsPage />} />
    {firms.map(firm => <Route key={firm.slug} path={firm.to} element={<FirmPage key={firm.slug} firm={firm} />} />)}
    <Route path="/references" element={<ClientTrustPage />} />
    <Route path="/references/nationales" element={<ClientAffiliationsPage key="nationales" category="nationales" />} />
    <Route path="/references/internationales" element={<ClientAffiliationsPage key="internationales" category="internationales" />} />
    <Route path="/contacts" element={<ContactPage />} />
    <Route path="*" element={<Construction />} />
  </Routes>;
}
export default function App() { return <BrowserRouter basename={import.meta.env.BASE_URL}><SiteRoutes /></BrowserRouter>; }
