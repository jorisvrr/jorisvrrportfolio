import type en from "@/locales/en/contact";

const contact: typeof en = {
  meta: {
    title: "Neem contact op",
    description:
      "Vertel me waar je aan werkt. Ik sta open voor nieuwe projecten, creatieve samenwerkingen en een bijbaan naast mijn studie HBO-ICT.",
  },
  heading: ["Neem", "contact op"],
  lead: "Vertel me kort waar je aan werkt en wat ik voor je zou kunnen betekenen. Een paar zinnen zijn genoeg. Je bericht komt rechtstreeks bij mij terecht.",
  fields: {
    label: "Waar je over kunt schrijven",
    items: [
      { id: "projects", title: "Projecten", line: "Een website, app of ander digitaal product dat je samen wilt ontwikkelen." },
      { id: "design", title: "Ontwerp", line: "Een interface, huisstijl of digitale ervaring die nog vorm moet krijgen." },
      { id: "creative", title: "Creatieve samenwerkingen", line: "Fotografie, mode, film of iets anders dat je wilt maken." },
      { id: "business", title: "Ondernemen en ideeën", line: "Een eerste concept waar je over wilt sparren, of een idee dat je wilt uitproberen." },
      { id: "opportunities", title: "Mogelijkheden", line: "Een bijbaan, een plek om ervaring op te doen of later een stage." },
    ],
  },
  expect: {
    label: "Wat je kunt verwachten",
    steps: ["Jij schrijft", "Ik lees het", "We praten verder"],
    note: "Je hebt vanaf het eerste bericht met mij te maken. Ben ik er niet de juiste persoon voor, dan zeg ik dat eerlijk.",
  },
  form: {
    label: "Het bericht",
    name: "Je naam",
    email: "E-mail",
    org: "Bedrijf of project",
    optional: "Niet verplicht",
    topic: "Waar gaat het over?",
    message: "Bericht",
    messagePlaceholder: "Waar werk je aan?",
    topics: {
      projects: "Projecten",
      design: "Ontwerp",
      creative: "Creatieve samenwerkingen",
      business: "Ondernemen en ideeën",
      opportunities: "Mogelijkheden",
      other: "Iets anders",
    },
    send: "Verstuur bericht",
    sent: {
      heading: "Je bericht staat klaar",
      body: "Als het goed is, is je mailapp geopend met je bericht erin. Druk daar op verzenden en het komt mijn kant op. Is er niets geopend? Mail dan naar",
      again: "Schrijf nog een bericht",
    },
    errors: {
      name: "Hoe mag ik je noemen?",
      email: "Vul een e-mailadres in waarop ik je kan antwoorden.",
      message: "Vertel me kort waar het over gaat. Eén zin is genoeg.",
    },
    mail: { from: "Van", org: "Bedrijf of project", about: "Onderwerp", reply: "Antwoorden naar" },
  },
  direct: "Of neem direct contact op",
  location: "Nederland",
  cue: "Scroll verder",
};
export default contact;
