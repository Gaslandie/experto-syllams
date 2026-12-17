// Intitulés du document du 17 décembre. Les questions illustrent le thème,
// sans annoncer de programme, de date ni de certification non validés.
const domains = [
  ["Planète SYSCOHADA / SYCEBNL", [
    ["Assistance comptable", "Comment organiser les pièces justificatives et suivre les écritures du quotidien ?"],
    ["Chef comptable", "Comment organiser les travaux de clôture et répartir les contrôles dans une équipe comptable ?"],
    ["Comptabilité des banques", "Comment suivre les dépôts et les opérations de crédit dans les comptes d’une banque ?", "Comptabilité dérivée"],
    ["Comptabilité des assurances", "Comment distinguer les primes, les sinistres et les provisions dans les comptes d’un assureur ?", "Comptabilité dérivée"],
    ["Comptabilité agricole", "Comment suivre les charges et les produits d’une campagne agricole ?", "Comptabilité dérivée"],
    ["Comptabilité des ONG et projets", "Comment rattacher les dépenses aux activités d’un projet et à leurs sources de financement ?", "Comptabilité dérivée"],
    ["Comptabilité des sociétés en participation", "Comment suivre les apports des associés et la répartition des résultats ?", "Comptabilité dérivée"],
    ["Comptabilité budgétaire", "Comment rapprocher les dépenses engagées du budget prévu ?", "Comptabilité dérivée"],
    ["Comptabilité nationale", "Comment les comptes nationaux décrivent-ils l’activité économique d’un pays ?", "Comptabilité dérivée"],
    ["Conseiller en fusion-acquisition", "Quels éléments financiers examiner avant de rapprocher deux entreprises ?", "Restructuration de sociétés"],
    ["Conseiller en scission", "Comment identifier les actifs et les dettes à répartir lors d’une scission ?", "Restructuration de sociétés"],
    ["Conseiller en apports partiels d’actifs", "Quels sont les éléments à recenser lors du transfert d’une branche d’activité ?", "Restructuration de sociétés"],
  ]],
  ["Planète IFRS", [
    ["Comptabilité internationale", "Quels repères utiliser pour comparer des comptes établis selon des référentiels différents ?"],
    ["Regroupement de sociétés", "Comment identifier les actifs et les passifs d’une entreprise acquise ?"],
    ["Goodwill", "Comment interpréter l’écart d’acquisition lors du rachat d’une entreprise ?"],
    ["États financiers IFRS / IPSAS", "Comment lire des états financiers établis selon les normes IFRS ou IPSAS ?"],
  ]],
  ["États financiers", [
    ["Établir et lire les états financiers SYSCOHADA", "Comment passer de la balance comptable aux états financiers et en lire les principaux postes ?"],
    ["Comptes consolidés", "Comment présenter les comptes de plusieurs sociétés comme ceux d’un même groupe ?"],
    ["Comptes combinés", "Quelles entités inclure dans un périmètre de combinaison et comment rapprocher leurs comptes ?"],
  ]],
  ["Planète Finances", [
    ["Montage de business plan", "Comment traduire un projet en hypothèses de ventes, de charges et de trésorerie ?"],
    ["Analyse et diagnostic financier", "Que révèlent le bilan et le compte de résultat sur la situation d’une entreprise ?"],
    ["Gestion de portefeuille", "Comment comparer la performance et les risques de plusieurs placements ?"],
  ]],
  ["Planète Fiscalité", [
    ["Fiscalité des sociétés commerciales et industrielles", "Comment organiser le suivi des obligations fiscales d’une société commerciale ou industrielle ?"],
    ["Fiscalité des sociétés minières", "Quelles opérations de l’activité minière nécessitent un suivi fiscal particulier ?"],
    ["Fiscalité des banques et assurances", "Comment distinguer les enjeux fiscaux des opérations de banque et d’assurance ?"],
    ["Fiscalité des sociétés pétrolières", "Quels éléments fiscaux examiner aux différentes étapes d’un projet pétrolier ?"],
    ["Fiscalité des ONG et projets", "Comment repérer les obligations fiscales liées aux activités et au financement d’un projet ?"],
    ["Fiscalité internationale", "Quelles questions fiscales soulèvent les opérations entre plusieurs pays ?"],
    ["Gestion du contentieux fiscal", "Comment reconstituer le dossier et la chronologie d’un différend fiscal ?"],
  ]],
  ["Planète MACON", [
    ["Analyse des coûts en entreprise", "Comment distinguer les coûts directs et indirects d’un produit ou d’un service ?"],
    ["Le contrôle de gestion pour fixer les prix", "Comment relier le coût de revient, le prix de vente et la marge ?"],
    ["Établir et réaliser des prévisions SMART", "Comment définir des objectifs mesurables et suivre les écarts par rapport aux prévisions ?"],
    ["Le tableau de bord", "Quels indicateurs retenir pour suivre l’activité d’un service ?"],
    ["Le pilotage de la performance", "Comment passer de l’analyse des écarts à un plan d’action ?"],
  ]],
  ["Planète Audit", [
    ["Pratique du commissariat aux comptes", "Quelles sont les étapes d’une mission de commissariat aux comptes ?"],
    ["Management des risques selon COSO / ISO", "Comment structurer l’identification, l’évaluation et le suivi des risques ?"],
    ["Audit interne et management des risques", "Comment relier le plan d’audit interne aux risques de l’organisation ?"],
    ["Audit fiscal et social", "Quelles pièces rapprocher lors de l’examen des déclarations fiscales et sociales ?"],
    ["Audit des ONG", "Comment vérifier le lien entre les dépenses d’un projet et les activités financées ?"],
    ["Audit et fraude", "Quels indices peuvent justifier des vérifications complémentaires lors d’une mission ?"],
    ["Audit de la qualité", "Comment évaluer la conformité d’un processus aux exigences de qualité ?"],
    ["Audit des marchés publics", "Comment retracer les étapes de passation et d’exécution d’un marché public ?"],
  ]],
  ["Planète Banque & Trésorerie", [
    ["Conseiller clientèle", "Comment préparer et conduire un entretien avec un client de la banque ?"],
    ["Chargé de recouvrement", "Comment organiser le suivi des échéances et des relances ?"],
    ["Analyste crédit", "Quels éléments d’un dossier de crédit permettent d’apprécier la capacité de remboursement ?"],
    ["Trader", "Comment suivre une position de marché et en mesurer l’exposition au risque ?"],
    ["Banquier d’affaires", "Comment analyser les besoins de financement d’une entreprise en développement ?"],
    ["Trésorier", "Comment anticiper les besoins de liquidités à partir des encaissements et décaissements prévus ?"],
  ]],
];

export function normalize(value) {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

export const catalogue = domains.map(([title, entries]) => ({
  title,
  courses: entries.map(([name, question, group]) => {
    const slug = normalize(name).replaceAll(" ", "-");
    return { name, question, group, domain: title, slug, to: `/formations/${slug}` };
  }),
}));
export const courses = catalogue.flatMap(domain => domain.courses);
export const courseBySlug = new Map(courses.map(course => [course.slug, course]));
export const trainingLinks = [
  { title: "Nos formations", to: "/formations" },
  { title: "Certificats de spécialisation", to: "/formations/certificats", pending: true },
  { title: "Candidater et s’inscrire", to: "/formations/inscription", pending: true },
  { title: "Financer sa formation", to: "/formations/financement", pending: true },
  { title: "Connexion", to: "/formations/connexion", pending: true },
];
