export const contactEmail = "manager@experto-syllams.com";
export const contactPhones = ["+224 628 21 69 75", "+229 01 97 59 03 10"].map(label => ({
  label,
  number: label.replaceAll(" ", ""),
}));
export const contactAddress = {
  building: "4ème étage, Immeuble Archevêché",
  district: "Almamya / Kaloum",
  city: "Conakry, Rép. de Guinée",
};
