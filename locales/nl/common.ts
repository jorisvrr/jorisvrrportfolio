import type en from "@/locales/en/common";

const common: typeof en = {
  skip: "Direct naar de inhoud",
  nav: {
    label: "Onderdelen",
    about: "Over mij",
    work: "Werk",
    contact: "Contact",
    toTop: "terug naar boven",
    toIndex: "terug naar de homepage",
  },
  language: "Taal",
  meta: {
    title: "Joris van Rijn — Technologie, ontwerp en creatieve projecten",
    description:
      "HBO-ICT-student met een achtergrond in visueel ontwerp en animatie. Ik verdiep me in softwareontwikkeling, ondernemerschap, mode en creatieve projecten.",
    keywords: [
      "Joris van Rijn", "Joris van Rijn portfolio", "HBO-ICT-student", "softwareontwikkeling",
      "webdesign", "webontwikkeling", "visueel ontwerp", "animatie", "creatieve projecten",
    ],
    imageAlt: "Joris van Rijn: technologie, ontwerp, fotografie en ondernemen, in grote Engelse letters",
    person:
      "HBO-ICT-student aan De Haagse Hogeschool met een achtergrond in visueel ontwerp en animatie.",
    knowsAbout: ["Softwareontwikkeling", "Webontwikkeling", "Visueel ontwerp", "Animatie", "Interfaceontwerp"],
  },
  notFound: {
    metaTitle: "Pagina niet gevonden",
    heading: ["Hier is", "niets"],
    body: "Deze pagina bestaat niet, of niet meer. Mijn werk staat nog gewoon op de homepage.",
    action: "Terug naar het begin",
  },
  failed: {
    heading: ["Dat ging", "mis"],
    body: "Er ging iets mis bij het laden van deze pagina. Opnieuw proberen helpt meestal.",
    action: "Probeer opnieuw",
  },
};
export default common;
