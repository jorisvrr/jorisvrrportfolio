import type en from "@/locales/en/home";

const home: typeof en = {
  about: {
    heading: ["Over", "mij"],
    lead: "Mijn achtergrond ligt in visueel ontwerp, animatie en film. Inmiddels studeer ik HBO-ICT aan De Haagse Hogeschool, waar ik leer hoe software en de systemen erachter werken.",
    body: [
      "Veel van mijn projecten beginnen met een vraag. Hoe bepaal je wie welk deel van je profiel mag zien? En hoe zou het zijn als je online een hoodie kon passen en meteen zag hoe een andere maat valt?",
      "Zo ontstonden Circles, een besloten ledennetwerk, en een experiment met kleding in 3D. Op termijn wil ik graag een eigen bedrijf opbouwen. Voor nu probeer ik ideeën uit en werk ik graag samen met mensen van wie ik kan leren.",
    ],
    stackLabel: "Waar ik mee werk",
    stack: [
      "TypeScript", "React", "Next.js", "PostgreSQL", "Supabase", "Git / GitHub",
      "UI / UX", "Visueel ontwerp", "Motion design", "Aan het leren: Java & SQL",
    ],
  },
  work: {
    marker: "Geselecteerd werk",
    lens: "Lees meer",
    items: {
      circles: {
        category: "Product / Full-stackontwikkeling",
        summary:
          "Circles is een besloten netwerk. Ik ontwierp het aanmeldproces en de manier waarop leden bepalen wie welke delen van hun profiel kan zien.",
        action: "Lees de casestudy",
        alt: "De homepage van Circles: een witte ring met een blauwe stip boven de regel “Life, well connected.” op een nachtblauwe achtergrond",
      },
      "web-collection": {
        category: "Webdesign / Webontwikkeling",
        summary:
          "Een verzameling websites die ik voor verschillende bedrijven heb ontworpen en ontwikkeld, met als eerste BEBO Betonboren en Bagel Alley.",
        action: "Bekijk de collectie",
        alt: "Twee homepages, de ene voor de andere: BEBO Betonboren met gaten geboord in een betonnen muur, en Bagel Alley met een versbelegde bagel",
      },
      modus: {
        category: "Product / Ontwikkeling",
        summary:
          "Een platform voor bedrijfsverbetering, gebouwd op één idee: het zichtbare probleem is zelden het echte. De site legt uit hoe het de frictie vindt, verbetert wat telt en blijft bijsturen, en bevat een werkende demo van het product.",
        action: "Lees de casestudy",
        alt: "withmodus.co: de homepage, met het netwerk van een bedrijf dat vorm krijgt achter de openingszin",
      },
    },
  },
  focus: {
    heading: "Vaardigheden en interesses",
    hint: "klik hier",
    items: [
      {
        id: "technology",
        title: "Technologie",
        line: "Tijdens mijn studie leer ik Java en SQL. In mijn eigen projecten zie ik hoe die kennis van pas komt. Wie mag een bericht lezen? En waarom duurt het soms zo lang om een pagina te openen?",
        rows: [
          { label: "Gebruik ik", tags: ["TypeScript", "React / Next.js", "PostgreSQL", "Supabase", "Git"] },
          { label: "Leer ik", tags: ["Java", "SQL", "Architectuur"] },
          { label: "Verken ik", tags: ["Ontwikkelen met AI", "Cybersecurity"] },
        ],
      },
      {
        id: "design",
        title: "Ontwerp",
        line: "Ik let vooral op typografie en witruimte. Daarmee bepaal je wat als eerste opvalt, waar je blik daarna naartoe gaat en hoe makkelijk je je weg vindt op een scherm.",
        rows: [
          { label: "Achtergrond", tags: ["Visueel ontwerp", "UI / UX", "Prototyping", "Motion"] },
          { label: "Verken ik", tags: ["Productontwerp", "3D-interfaces"] },
        ],
      },
      {
        id: "creative",
        title: "Creatief",
        line: "Fotografie, film en mode blijven me trekken. Ik vind het interessant hoe hetzelfde kledingstuk een heel andere uitstraling krijgt door het licht, de omgeving en de manier waarop je het fotografeert.",
        rows: [
          { label: "Achtergrond", tags: ["Film", "Animatie", "Motion graphics"] },
          { label: "Verken ik", tags: ["Fotografie", "Creative direction", "Modetechnologie"] },
        ],
      },
      {
        id: "entrepreneurship",
        title: "Ondernemerschap",
        line: "Bij een nieuw idee ben ik vooral benieuwd wie er iets aan zou hebben en hoe ik daarachter kan komen. Soms is een kleine demo al genoeg om dat gesprek te beginnen.",
        rows: [
          { label: "Ervaring", tags: ["Eigen projecten", "Werk voor klanten"] },
          { label: "Verken ik", tags: ["Productvalidatie", "Bedrijfsstrategie"] },
        ],
      },
    ],
  },
  contact: {
    heading: ["Heb je iets", "in gedachten?"],
    body: "Ik sta open voor nieuwe projecten en een bijbaan naast mijn studie. Heb je een idee dat je samen wilt uitwerken? Dan hoor ik graag van je.",
    cta: "Neem contact op",
  },
  channels: { email: "E-mail", phone: "Telefoon", linkedin: "LinkedIn", instagram: "Instagram" },
};
export default home;
