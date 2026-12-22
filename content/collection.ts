import type { Lang } from "@/lib/i18n/config";

/**
 * WEB COLLECTION — the websites, in the order they are shown.
 *
 * One record is one website. Adding one is adding a record here and its
 * images in media/work/ (then `python3 scripts/encode-media.py`): the page,
 * its numbering, its index and its sections follow from this list.
 *
 * Unlike the rest of the site, the words live with the record, in both
 * languages, so a website is added in one place. Leave out what is not
 * confirmed: an absent field is simply not shown.
 */

type Text = {
  industry?: string;
  description: string[];
  /** only when it differs from "Design and development" */
  contribution?: string;
};

type Shot = { src: string } & Record<Lang, { alt: string; caption: string }>;

export type Website = {
  /** also its anchor: /work/web-collection#bebo */
  id: string;
  name: string;
  url?: string;
  year?: string;
  technologies?: string[];
  /** the large preview */
  lead: Shot;
  /** a phone, beside the text */
  phone?: Shot;
  /** further images, in the gallery */
  gallery?: Shot[];
} & Record<Lang, Text>;

export const COLLECTION: Website[] = [
  {
    // Read off bebobetonboren.nl and the project's own repository, 2026-12-22.
    id: "bebo",
    name: "BEBO Betonboren",
    url: "https://www.bebobetonboren.nl",
    year: "2026",
    technologies: ["Python", "Flask", "JavaScript", "React"],
    en: {
      industry: "Concrete drilling and sawing",
      description: [
        "BEBO drills, saws and removes concrete for contractors, installers and private clients in Zuid-Holland. Not everyone who needs a hole in a wall knows what the technique is called, so the site explains the work in six short services.",
        "From there it’s a small step to a quotation. In the form you tick what needs to be done, add a location and describe the job. I kept the design as direct as the trade: large photos of real work, heavy type, and red for the next thing to do.",
      ],
    },
    nl: {
      industry: "Betonboren en -zagen",
      description: [
        "BEBO boort, zaagt en sloopt in beton voor aannemers, installateurs en particulieren in Zuid-Holland. Niet iedereen die een gat in een muur nodig heeft, weet hoe die techniek heet. Daarom legt de site het werk uit in zes korte diensten.",
        "Daarna is een offerte aanvragen nog maar een kleine stap. In het formulier vink je aan wat er moet gebeuren, vul je de locatie in en beschrijf je de klus. Het ontwerp is net zo direct als het vak: grote foto’s van echt werk, stevige letters en rood voor de volgende stap.",
      ],
    },
    lead: {
      src: "bebo-home-desktop",
      en: { alt: "The BEBO homepage: “Een sterke start voor ieder project.” over a concrete wall with a row of drilled holes", caption: "The homepage opens with the work itself." },
      nl: { alt: "De homepage van BEBO: “Een sterke start voor ieder project.” over een betonnen muur met een rij geboorde gaten", caption: "De homepage begint bij het werk zelf." },
    },
    phone: {
      src: "bebo-home-mobile",
      en: { alt: "The BEBO homepage on a phone, with a large red button to request a quotation", caption: "On a phone, the quotation button is within reach of your thumb." },
      nl: { alt: "De homepage van BEBO op een telefoon, met een grote rode knop om een offerte aan te vragen", caption: "Op je telefoon zit de offerteknop binnen bereik van je duim." },
    },
    gallery: [
      {
        src: "bebo-services-desktop",
        en: { alt: "Six services in a grid: drilling, wall sawing, floor sawing, milling, precision demolition and anchoring", caption: "Six services, each explained in a sentence or two." },
        nl: { alt: "Zes diensten in een raster: betonboren, wandzagen, vloerzagen, sleuven frezen, precisiesloop en ankers", caption: "Zes diensten, elk uitgelegd in een of twee zinnen." },
      },
      {
        src: "bebo-quote-mobile",
        en: { alt: "The top of the quotation form on a phone, with the services as buttons", caption: "The form starts with a choice, not an empty text field." },
        nl: { alt: "Het begin van het offerteformulier op een telefoon, met de diensten als knoppen", caption: "Het formulier begint met een keuze, niet met een leeg tekstveld." },
      },
      {
        src: "bebo-quote-desktop",
        en: { alt: "The quotation form on a desktop, on a dark background with red beams of light", caption: "Everything needed for a quotation fits on one screen." },
        nl: { alt: "Het offerteformulier op een desktop, op een donkere achtergrond met rode lichtbanen", caption: "Alles wat nodig is voor een offerte past op één scherm." },
      },
    ],
  },
  {
    // Read off www.bagelalley.nl and the project's own repository, 2026-12-22.
    id: "bagel-alley",
    name: "Bagel Alley",
    url: "https://www.bagelalley.nl",
    year: "2026",
    technologies: ["Python", "Flask", "JavaScript"],
    en: {
      industry: "Café and lunchroom",
      description: [
        "Bagel Alley is a breakfast and lunch café on the Langstraat in Wassenaar. Before you go, you mostly want to know three things: what’s on the menu, when it’s open and how to book a table. The site answers those first.",
        "The food does most of the talking, in large, close-up photos. Purple comes from their logo and marks the buttons. The bagel of the month has its own place on the homepage, with a countdown to the next one.",
      ],
    },
    nl: {
      industry: "Ontbijt- en lunchcafé",
      description: [
        "Bagel Alley is een ontbijt- en lunchcafé aan de Langstraat in Wassenaar. Voordat je erheen gaat, wil je vooral drie dingen weten: wat staat er op de kaart, wanneer zijn ze open en hoe reserveer je een tafel? Daar begint de site dus mee.",
        "Het eten doet het meeste werk, in grote foto’s van dichtbij. Het paars komt uit hun logo en geeft de knoppen hun kleur. De bagel van de maand heeft een eigen plek op de homepage, met een teller tot de volgende.",
      ],
    },
    lead: {
      src: "bagel-home-desktop",
      en: { alt: "The Bagel Alley homepage: “Elke hap een verhaal.” over a close-up of a bagel with avocado", caption: "Close enough to make you hungry." },
      nl: { alt: "De homepage van Bagel Alley: “Elke hap een verhaal.” over een close-up van een bagel met avocado", caption: "Zo dichtbij dat je er trek van krijgt." },
    },
    phone: {
      src: "bagel-month-mobile",
      en: { alt: "The bagel of the month on a phone: The Spanish Classic, with its ingredients and a countdown", caption: "The bagel of the month, with a reason to come back." },
      nl: { alt: "De bagel van de maand op een telefoon: The Spanish Classic, met de ingrediënten en een aftelklok", caption: "De bagel van de maand, met een reden om terug te komen." },
    },
    gallery: [
      {
        src: "bagel-hours-desktop",
        en: { alt: "Opening hours per day beside a photo of a table on the terrace", caption: "Opening hours you can read at a glance, closed on Tuesday." },
        nl: { alt: "Openingstijden per dag naast een foto van een tafel op het terras", caption: "Openingstijden in één oogopslag, op dinsdag gesloten." },
      },
      {
        src: "bagel-home-mobile",
        en: { alt: "The Bagel Alley homepage on a phone", caption: "Calling and the menu come first on a phone." },
        nl: { alt: "De homepage van Bagel Alley op een telefoon", caption: "Op je telefoon staan bellen en de kaart voorop." },
      },
      {
        src: "bagel-month-desktop",
        en: { alt: "The bagel of the month on a desktop: a large photo with a slanted edge beside the ingredients", caption: "The same bagel with more room around it." },
        nl: { alt: "De bagel van de maand op een desktop: een grote foto met een schuine rand naast de ingrediënten", caption: "Dezelfde bagel, met meer ruimte eromheen." },
      },
      {
        src: "bagel-menu-mobile",
        en: { alt: "The full menu on a phone", caption: "The full menu, on a page of its own." },
        nl: { alt: "De volledige menukaart op een telefoon", caption: "De volledige menukaart, op een eigen pagina." },
      },
    ],
  },
];
