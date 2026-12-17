import { trainingLinks } from "./training";

// The four descriptions also appear on the home page.
export const clientServices = [
  ["Comptabilité", "Notre cabinet dématérialisé vous propose des solutions en ligne pour une comptabilité accessible. Scannez vos factures à l'aide de votre smartphone et laissez-vous guider par nos outils."],
  ["Juridique", "Chaque société est soumise à des obligations juridiques. Nous vous accompagnons dans vos démarches : de la création à la cession, en passant par la gestion des actes courants de la vie de votre société."],
  ["Gestion sociale", "Vous avez des salariés ? Une solution complète pour le suivi de votre personnel : suivi des absences, protection des données et digitalisation des bulletins de paie."],
  ["Gestion et optimisation", "Besoin d'un tableau de bord, d'un prévisionnel, d'un budget ou d'un dossier de financement ? Contactez votre expert-comptable pour établir ensemble la liste de vos besoins."],
];

const paths = ["audit", "conseil", "comptabilite", "juridique", "gestion-sociale", "gestion-et-optimisation"];
export const services = [
  ["Audit", "Vous souhaitez faire examiner vos comptes ou vos procédures de contrôle ? Précisez le périmètre et la période concernés pour que la holding vous oriente vers un cabinet."],
  ["Conseil", "Pour un projet de financement, une décision de gestion ou une analyse des risques, présentez votre situation et la décision à prendre à nos équipes."],
  ...clientServices,
].map(([title, description], index) => ({ title, description, to: `/nos-services#${paths[index]}` }));

export const serviceLinks = [trainingLinks[0], ...services];
