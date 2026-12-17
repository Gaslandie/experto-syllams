import analysis from "../../assets/images/experto/analyse.webp";
import collaboration from "../../assets/images/experto/collaboration.webp";
import colleagues from "../../assets/images/experto/collegues.webp";
import meeting from "../../assets/images/experto/groupe-echange.webp";
import team from "../../assets/images/experto/groupe-equipe.webp";
import training from "../../assets/images/experto/formation.webp";

// Only ACES and NOVEO have a service line on their supplied logos.
const signature = "Audit · Consulting · Expertise & Services";

export const firms = [
  {
    slug: "aces-guinea", title: "ACES-GUINEA", logo: "aces-guinea.png",
    photo: analysis, signature,
  },
  {
    slug: "life-partners", title: "LIFE-PARTNERS", photo: meeting,
  },
  {
    slug: "panaudex", title: "PANAUDEX", logo: "panaudex.jpeg",
    photo: colleagues,
  },
  {
    slug: "noveo", title: "NOVEO BJ & GN", logo: "noveo.jpeg",
    photo: collaboration, signature,
    contactRequest: "Les adresses, téléphones et e-mails à publier pour BJ et GN, ainsi que le lien vers le site de NOVEO, s’il existe.",
  },
  {
    slug: "syllams-expertise", title: "SYLLAMS EXPERTISE", photo: training,
  },
  {
    slug: "panaudit", title: "PANAUDIT", photo: team,
    // This image comes from the client references, pending confirmation.
    logo: "references/panaudit.webp", confirmLogo: true,
  },
].map(firm => ({ ...firm, to: `/nos-cabinets/${firm.slug}` }));
