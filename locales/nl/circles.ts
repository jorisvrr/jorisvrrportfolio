import type { ProjectText } from "@/content/projects";

const circles: ProjectText = {
  subtitle:
    "Een besloten ledennetwerk. Ik ontwierp het aanmeldproces en de manier waarop leden bepalen wie welke delen van hun profiel kan zien.",
  type: "Product / Full-stackontwikkeling",
  role: ["Oprichter", "product owner", "ontwikkelaar"],
  year: "2026–heden",
  live: "joincircles.vip",
  labels: { decisions: "Technische keuzes", result: "Mijn rol en het resultaat" },
  heroAlt:
    "De homepage van Circles: een witte ring met een blauwe stip boven de regel “Life, well connected.” en een knop om je aan te melden",

  context: [
    "De meeste sociale netwerken zijn standaard openbaar en gemaakt om zo veel mogelijk mensen te bereiken. Ik wilde weten hoe een netwerk eruitziet als je aan de andere kant begint: iemand bepaalt wie er binnenkomt, en ieder lid bepaalt wie wat te zien krijgt.",
    "Daarom beoordeel ik aanmeldingen persoonlijk. Mensen vertellen wie ze zijn en waar ze aan werken, en ik lees dat voordat iemand toegang krijgt. Dat duurt langer dan een knop waarmee je meteen lid bent. Bij een besloten netwerk vond ik dat juist op zijn plek.",
    "De openbare website en het aanmeldformulier staan sinds december 2026 online. Het ledenplatform erachter werkt en draait in productie, maar is nog gesloten. Voorlopig ben ik de enige gebruiker en heb ik nog geen leden uitgenodigd. Iedereen die je op de schermen van het platform ziet, is fictief.",
  ],

  problems: [
    {
      title: "Wanneer ben je eigenlijk lid?",
      body: "Een aanmelding goedkeuren en iemand toegang geven, dat klinkt als hetzelfde. Ik heb er twee losse beslissingen van gemaakt. Na een ja maak ik het account in een aparte stap aan en gaat er een uitnodigingscode de deur uit per mail. Die werkt één keer en verloopt vanzelf. Wat iemand in de aanmelding schreef, blijft daar en komt nooit op het profiel terecht.",
    },
    {
      title: "Wie krijgt wat te zien?",
      body: "Eén knop voor openbaar of privé was te grof. Misschien mag ieder lid weten wat je doet, maar deel je andere dingen alleen met mensen met wie je verbonden bent. Daarom kies je per onderdeel van je profiel wie het ziet. Bij bijeenkomsten werkt het net zo: je ziet dat er iets gepland staat, maar het precieze adres verschijnt alleen voor gasten die bevestigd zijn.",
    },
    {
      title: "Kan een website als een app voelen?",
      body: "Circles is een webapp die je op je beginscherm zet, met pushmeldingen. Staat hij eenmaal tussen je andere apps, dan verwacht je ook dat hij zich zo gedraagt. Duurt het bijna een halve seconde om van tabblad te wisselen, dan merk je dat je op een pagina wacht.",
    },
  ],

  product: {
    body: [],
    sequences: [
      {
        id: "joining",
        title: "Van aanmelding tot eerste keer inloggen",
        body: "Je begint op de openbare site met een korte aanmelding. Die komt binnen in een aparte beoordelingsruimte, waar ik hem lees en goedkeur, afwijs of op de wachtlijst zet. Is het een ja, dan krijg je een uitnodigingscode, kies je een wachtwoord en vul je je profiel in.",
        layout: "phones",
        shots: [
          { src: "circles-city-mobile", alt: "Een stap in de aanmelding: een stad typen, met suggesties onder het veld", caption: "De aanmelding vraagt één ding tegelijk. Typ een paar letters en kies je stad." },
          { src: "circles-interests-mobile", alt: "Een stap na de uitnodiging: interesses kiezen, met Design, Architecture en Food & wine geselecteerd", caption: "Na je uitnodiging kies je waarop andere leden je kunnen vinden. Niets hiervan is verplicht." },
          { src: "circles-card-mobile", alt: "De laatste stap: “You’re in.” boven de lidmaatschapskaart van een fictief lid", caption: "Bij de laatste stap krijg je je lidmaatschapskaart. Daarna vind je hem altijd terug in je account." },
        ],
      },
      {
        id: "review",
        title: "Elke aanmelding wordt gelezen",
        body: "De beoordelingsruimte is gemaakt voor één persoon die een beslissing moet nemen. Je ziet wie er wacht, en van elke beslissing blijven de datum en de geschiedenis bewaard.",
        layout: "wide",
        shots: [
          { src: "circles-applications-desktop", alt: "De beoordelingsruimte op een desktop: een lijst fictieve aanmeldingen met rol, stad en status", caption: "In de lijst zie je wie er wacht en hoe ver elke aanmelding is. Deze aanmelders zijn fictief." },
          { src: "circles-review-desktop", alt: "Een fictieve aanmelding: links de antwoorden, rechts een privébeoordeling met status en notitie", caption: "Ik beslis met de antwoorden ernaast. Een beoordeling opslaan verstuurt niets en maakt geen account aan." },
        ],
      },
      {
        id: "today",
        title: "Een plek om te beginnen",
        body: "Today is de eerste pagina die je ziet. Daar staat bij elkaar wat eraan komt, wie contact met je wil en welke gesprekken op je wachten.",
        layout: "wide",
        shots: [
          { src: "circles-today-desktop", alt: "De pagina Today op een desktop, met een welkom, komende bijeenkomsten, gesprekken en voorgestelde leden", caption: "Op een breed scherm krijgen gesprekken en mensen die je misschien kent een eigen kolom." },
        ],
      },
      {
        id: "profile",
        title: "Een profiel dat je stukje bij beetje openzet",
        body: "Bij elk onderdeel van je profiel kies je wie het mag zien. Wie je pagina bekijkt, krijgt alleen de delen te zien die voor diegene bedoeld zijn.",
        layout: "phones",
        shots: [
          { src: "circles-profile-mobile", alt: "Het profiel van een fictief lid op een telefoon, met bovenaan wat je gemeen hebt", caption: "Een profiel begint met wat je gemeen hebt." },
          { src: "circles-terms-mobile", alt: "Privacykeuzes bij het aanmaken van je profiel: wie je kan vinden en wie een gesprek kan beginnen", caption: "Nog voor je binnen bent, bepaal je wie je kan vinden en wie je mag schrijven." },
        ],
      },
      {
        id: "network",
        title: "Bijpraten zonder volgers te tellen",
        body: "De netwerkfeed bestaat vooral uit tekst, met ruimte voor foto’s en antwoorden. Alleen de schrijver ziet wie er op een bericht reageert met een emoji.",
        layout: "phones",
        shots: [
          { src: "circles-timeline-mobile", alt: "De netwerkfeed op een telefoon, met fictieve berichten. Onder het eerste staat wie het waardeert", caption: "De berichten zijn verzonnen, ook dat van mij. Onder je eigen bericht zie je wie het waardeert. Verder ziet niemand dat." },
          { src: "circles-replies-mobile", alt: "Een bericht met een foto en antwoorden van fictieve leden", caption: "Je kunt antwoorden op een bericht of op iemands reactie." },
        ],
      },
      {
        id: "messages",
        title: "Onder vier ogen",
        body: "Voor alles wat niet het hele netwerk hoeft te lezen, zijn er privéberichten. Op een telefoon ga je vanuit de inbox naar een gesprek. Op een groter scherm staan ze naast elkaar.",
        layout: "wide",
        shots: [
          { src: "circles-messages-desktop", alt: "Privéberichten op een desktop: links de inbox, rechts een gesprek", caption: "Je kunt een ander bericht bekijken zonder je gesprek kwijt te raken." },
        ],
      },
      {
        id: "gatherings",
        title: "Elkaar in het echt zien",
        body: "Leden kunnen zelf een bijeenkomst organiseren. Bevestigde gasten krijgen het adres en kunnen de afspraak in hun agenda zetten. In je persoonlijke plannen houd je bij wat je zelf nog wilt doen.",
        layout: "phones",
        shots: [
          { src: "circles-gatherings-mobile", alt: "Een lijst met bijeenkomsten op een telefoon, met per bijeenkomst alleen de buurt", caption: "In de lijst zie je de buurt, niet het adres." },
          { src: "circles-gathering-mobile", alt: "Een bijeenkomst voor een bevestigde gast, met de precieze plek in een apart blok “For confirmed guests”", caption: "Zeg je ja en is er plek, dan verschijnt de precieze locatie." },
        ],
      },
    ],
  },

  decisionsIntro: [
    "Circles is gebouwd met Next.js 16, React en TypeScript en draait op Vercel, met een PostgreSQL-database bij Supabase. De mails gaan via Resend. Deze keuzes hebben het project het meest gevormd.",
  ],
  engineeringDecisions: [
    {
      id: "access",
      area: "De database bepaalt wie erbij mag",
      problem: "Pagina’s, live-updates en foto’s halen dezelfde gegevens elk langs een andere weg op. Als ze allemaal zelf moeten controleren wie er iets vraagt, is één vergeten controle genoeg om iemand het verkeerde te laten zien.",
      decision: "Ik heb de regels in PostgreSQL gelegd, met row-level security. De database controleert voor elke afzonderlijke rij of dit lid die mag lezen of aanpassen.",
      implementation: "Een lid vraagt gegevens altijd op onder de eigen naam. Supabase Realtime volgt dezelfde regels, dus een nieuw bericht bereikt alleen de mensen in dat gesprek. Zit er een fout in de code van de website, dan zegt de database nog steeds nee.",
      result: "De databasetests controleren wie waar wel en niet bij kan. Eén daarvan faalt zodra een tabel helemaal geen regels heeft.",
    },
    {
      id: "badge",
      area: "Een badge opent geen deuren",
      problem: "Met een verificatiebadge komt iemand betrouwbaar over. Die badge mag niet stilletjes ook extra rechten geven.",
      decision: "Hoe iemand getoond wordt en wat iemand mag, staat op twee verschillende plekken. De badge zegt alleen dat ik deze persoon heb geverifieerd.",
      implementation: "Alleen de oprichter kan een badge geven of intrekken, en elke wijziging wordt vastgelegd. Leden kunnen die tabellen niet aanpassen, ook niet voor zichzelf.",
      result: "Met een badge mag je precies evenveel als zonder. De databasetests bevestigen dat omwegen worden geweigerd.",
    },
    {
      id: "messages",
      area: "Twee keer proberen, één keer aankomen",
      problem: "Met slecht bereik weet je niet altijd of je bericht verstuurd is. Je tikt op opnieuw en de ander krijgt het dubbel.",
      decision: "Elk bericht krijgt op je eigen apparaat al een ID, nog voor het vertrekt. Kent de database dat ID al, dan stuurt die het bestaande bericht terug en slaat hij geen tweede op.",
      implementation: "Je bericht staat meteen in beeld als “Sending…”. Lukt het niet, dan zie je dat en kun je het opnieuw proberen. De ander ziet het via Realtime, of krijgt via Web Push een melding dat er een bericht is, zonder de inhoud.",
    },
    {
      id: "speed",
      area: "Minder wachten tussen tabbladen",
      problem: "Teruggaan naar een tabblad dat je net had verlaten, duurde 363–399 ms. Elke klik laadde een hele pagina opnieuw, en de adressen van foto’s veranderden steeds, waardoor de browser niets kon bewaren.",
      decision: "Bewaar tabbladen die je net hebt bekeken in de browser, laad de belangrijkste alvast vooruit en geef elke foto een vast adres.",
      implementation: "Dat bewaren gaf een nieuw probleem: na één reactie werd alles weggegooid en opnieuw geladen, goed voor 21–22 verzoeken aan Supabase. Nu ververst een kleine actie alleen de pagina die je voor je hebt.",
      result: "Teruggaan naar een tabblad duurt nu 48–63 ms, en een reactie kost 2–3 verzoeken. Dat heb ik gemeten met een lokale productiebuild, gesimuleerde gegevens en 20 ms netwerkvertraging per verzoek. Het live platform heb ik niet gemeten.",
    },
    {
      id: "testing",
      area: "Controleren waar ik niet kijk",
      problem: "Een kleine wijziging op het ene scherm kan een ander scherm stukmaken, op een telefoon die ik niet in mijn hand heb.",
      decision: "Test de regels, de database en de hele route van uitnodiging tot bericht automatisch, bij elke wijziging.",
      implementation: "Playwright loopt als lid door de app in twee browsers, één op desktopformaat en één op iPhone-formaat, en controleert onderweg de toegankelijkheid. Een aparte controle zoekt naar onderdelen die breder zijn dan het scherm.",
      result: "Bij de versie die nu in productie staat slaagden 29 unittests, 35 databasetests voor toegangsrechten en 50 browsertests. De breedtecontrole besloeg 576 weergaven: 18 schermen op 16 breedtes in twee browsers.",
    },
  ],

  result: {
    body: [
      "Ik bedacht het concept en bepaalde wat er wel en niet in Circles thuishoort. Per fase schreef ik de eisen op, ook wat het platform nooit mag doen. De keuzes over privacy en beveiliging heb ik zelf gemaakt.",
      "AI-agents schreven het grootste deel van de code, onder mijn leiding. Ik beoordeelde het resultaat, testte het op mijn eigen Mac en iPhone en stuurde het terug als het niet klopte. Ook heb ik de productiediensten ingesteld en elke release zelf goedgekeurd.",
      "Ik heb ervan geleerd dat een duidelijke opdracht echt werk is. Je moet weten wat je wilt, maar ook doorhebben wanneer iets af lijkt en dat nog niet is. Eén keer bleek een trage pagina een fout in de meting zelf te zijn.",
      "Aanmelden kan nu al. Het ledenplatform gaat open als ik vind dat het klaar is.",
    ],
    link: "Bekijk joincircles.vip",
  },

  seo: {
    title: "Circles, een besloten ledennetwerk",
    description:
      "Hoe ik Circles ontwierp: aanmeldingen die ik persoonlijk beoordeel, profielen met een eigen publiek per onderdeel en toegangsregels in de database.",
  },
};
export default circles;
