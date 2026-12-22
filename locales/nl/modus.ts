import type { ProjectText } from "@/content/projects";

const modus: ProjectText = {
  subtitle: "Een platform voor bedrijfsverbetering: vind de frictie, verbeter wat telt en blijf bijsturen.",
  type: "Product / Platform",
  role: ["Productontwikkeling", "Full-stackontwikkeling", "Automatisering", "UI / UX"],
  year: "2026",
  heroAlt: "De homepage van MODUS: een netwerk van punten dat samenkomt in een bol, naast de regel “Find the friction. Move forward.”",

  context: [
    "MODUS is een platform voor bedrijfsverbetering. Het omschrijft zichzelf als infrastructuur om een bedrijf te optimaliseren en te verbeteren: iets dat doorlopend inefficiënties opspoort en oplost in processen, technologie, data, automatisering en klantervaring.",
    "De openingszin is “Business, without the friction”. De gedachte daarachter is dat de meeste bedrijven niet nóg een tool nodig hebben. Ze willen zien wat hen afremt, en waar tijd, geld en aandacht verloren gaan.",
  ],

  problems: [
    {
      title: "Het symptoom is zelden het probleem",
      body: "Het product rust op één idee, en de site zegt het zonder omwegen: bedrijven zijn systemen. Een probleem bij de klantenservice kan eigenlijk een probleem in de workflow zijn. Een verkoopprobleem kan eigenlijk een opvolgprobleem zijn. Een rapportageprobleem kan in de data-architectuur zitten. En een automatiseringsprobleem kan voortkomen uit een slecht ontworpen proces. Wie alleen het zichtbare symptoom aanpakt, laat het systeem erachter ongemoeid.",
    },
    {
      title: "Verbetering stopt als de opdracht stopt",
      body: "Een diagnose is een document. MODUS bestaat daarom uit drie fasen in plaats van één oplevering: vaststellen wat het bedrijf afremt, verbeteren wat telt, en daarna blijven leren van de dagelijkse praktijk om te bepalen wat er volgt. Door die derde fase is het infrastructuur en geen rapport.",
    },
  ],

  product: {
    body: [
      "MODUS kijkt naar het hele bedrijf en niet naar één hoek ervan: verkoop, processen, financiën, service en de tools daaronder, als één samenhangend geheel in plaats van vijf losse.",
      "Het werk is verdeeld in vijf disciplines. Process, om werk te stroomlijnen en frictie te verminderen. Technology, om de software-infrastructuur te verbeteren en onnodige complexiteit weg te halen. Intelligence, om versnipperde informatie bruikbaar te maken voor beslissingen. Automation, om herhaalwerk weg te nemen en AI toe te passen waar dat echt praktisch is. Customer, om het klanten makkelijker te maken een bedrijf te vinden, er iets te kopen en te blijven.",
      "Het platform zelf heet MODUS OS: de staat van het bedrijf, signalen, lopend werk en gemeten uitkomsten op één plek, in plaats van een inbox waar iemand op wacht. De site bevat een werkende demo met Overview, Signals en Workflow, die één aanvraag volgt van een rommelige intake tot een concrete volgende stap.",
      "De demo is eerlijk over wat hij is en zegt dat ook op het scherm: voorbeelddata, lokaal, zonder live-integraties en zonder AI erachter. Welke functies beschikbaar zijn, hangt af van de afgesproken scope. Bij het netwerk op de homepage staat dezelfde kanttekening: het laat zien naar wat voor signalen een diagnose zoekt, en analyseert niemands bedrijf.",
    ],
  },

  result: {
    body: [
      "De site staat live op withmodus.co, gebouwd met Next.js en React en gehost op Vercel.",
      "Het openbare deel is compleet: de positionering, de drie fasen, de vijf disciplines, een diagnose die begint met de vraag wat er beter zou kunnen, de demo van MODUS OS en de prijzen.",
      "Hier staan geen resultaatcijfers. MODUS noemt zijn eigen voorbeeldtraject illustratief en zijn demo voorbeelddata, en zo hoort het ook. Die cijfers hier als resultaat herhalen zou niet kloppen.",
    ],
  },

  seo: {
    title: "MODUS, een platform voor bedrijfsverbetering",
    description:
      "MODUS is een platform voor bedrijfsverbetering dat frictie opspoort in processen, technologie, data, automatisering en klantervaring.",
  },
};
export default modus;
