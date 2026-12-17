import analysis from "../../assets/images/experto/analyse.webp";
import collaboration from "../../assets/images/experto/collaboration.webp";
import colleagues from "../../assets/images/experto/collegues.webp";
import meeting from "../../assets/images/experto/groupe-echange.webp";
import team from "../../assets/images/experto/groupe-equipe.webp";
import training from "../../assets/images/experto/formation.webp";
import industries from "../../assets/images/experto/professionnel.webp";
import contact from "../../assets/images/experto/proximite-accueil.webp";
import overview from "../../assets/images/experto/equipe.webp";

// Keep the focal point with the illustration, whether the card is wide or narrow.
export const overviewPhoto = { src: overview, position: "center top" };
const collaborationPhoto = { src: collaboration, position: "center 30%" };
const sharedPhotos = {
  expertise: { src: analysis, position: "center 12%" },
  sectors: { src: industries, position: "center 12%" },
  services: { src: training, position: "center 21%" },
  team: { src: team, position: "center top" },
  contact: { src: contact, position: "center 57%" },
};

// Only ACES and NOVEO have a service line on their supplied logos.
const signature = "Audit · Consulting · Expertise & Services";

export const firms = [
  {
    slug: "aces-guinea", title: "ACES-GUINEA", logo: "aces-guinea.png", signature,
    expertise: "ACES-GUINEA réalise des missions d’audit et de conseil.",
    photos: { intro: sharedPhotos.expertise, expertise: collaborationPhoto },
  },
  {
    slug: "life-partners", title: "LIFE-PARTNERS", logo: "life-partners.png",
    introName: "LIFE-PARTNERS (LIP)",
    photos: { intro: { src: meeting, position: "center 25%" } },
  },
  {
    slug: "panaudex", title: "PANAUDEX", logo: "panaudex.jpeg",
    photos: { intro: { src: colleagues, position: "center 8%" } },
  },
  {
    slug: "noveo", title: "NOVEO BJ & GN", logo: "noveo.jpeg", signature,
    introName: "NOVEO (Bénin et Guinée)",
    expertise: "NOVEO réalise des missions d’audit et de conseil.",
    photos: { intro: collaborationPhoto },
    contactQuestion: "Souhaitez-vous afficher des coordonnées distinctes pour le Bénin et la Guinée ? Faut-il aussi ajouter un lien vers le site de NOVEO, s’il existe ?",
  },
  {
    slug: "syllams-expertise", title: "SYLLAMS EXPERTISE", logo: "syllams-expertise.png",
    photos: { intro: sharedPhotos.services, services: collaborationPhoto },
  },
  {
    slug: "panaudit", title: "PANAUDIT", logo: "panaudit-guinee.svg",
    photos: { intro: sharedPhotos.team, team: overviewPhoto },
  },
].map(firm => ({
  ...firm,
  to: `/nos-cabinets/${firm.slug}`,
  photos: { ...sharedPhotos, ...firm.photos },
}));
