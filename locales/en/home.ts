const home = {
  about: {
    /** one line per row of the large word */
    heading: ["About"],
    lead: "I started out in visual design, animation and film. These days I study HBO-ICT at The Hague University of Applied Sciences, where I’m learning how software and the systems behind it work.",
    body: [
      "A lot of what I make starts with a question. Who should be able to see each part of a member’s profile? What would it be like to try on a hoodie online and see how a different size changes the fit?",
      "Those questions led me to Circles, a private membership network, and a separate experiment with 3D clothing. Eventually, I’d like to build a business of my own. Right now, I’m trying out ideas and looking for people I can learn from along the way.",
    ],
    stackLabel: "What I work with",
    stack: [
      "TypeScript", "React", "Next.js", "PostgreSQL", "Supabase", "Git / GitHub",
      "UI / UX", "Visual design", "Motion design", "Learning: Java & SQL",
    ],
  },
  work: {
    marker: "Selected work",
    /** inside the lens that follows the pointer over a preview */
    lens: "Read more",
    items: {
      circles: {
        category: "Product / Full-Stack Development",
        summary:
          "Circles is a private membership network. I designed how people apply, join and decide which parts of their profile other members can see.",
        action: "Read the case study",
        alt: "The Circles homepage: a white ring with a blue dot above the line “Life, well connected.” on a night-blue background",
      },
      "web-collection": {
        category: "Web Design / Development",
        summary:
          "A collection of websites I’ve designed and developed for different businesses, starting with BEBO Betonboren and Bagel Alley.",
        action: "Browse the collection",
        alt: "Two homepages, one in front of the other: BEBO Betonboren with holes drilled through a concrete wall, and Bagel Alley with a freshly made bagel",
      },
      modus: {
        category: "Product / Development",
        summary:
          "A business improvement platform built on one idea: the visible problem is rarely the real one. The site explains how it finds the friction, fixes what matters and keeps going, and carries a working demo of the product.",
        action: "Read the case study",
        alt: "withmodus.co: the homepage, with the network of a business resolving behind the opening line",
      },
    } as Record<string, { category: string; summary: string; action: string; alt: string }>,
  },
  focus: {
    heading: "Skills & interests",
    hint: "click me",
    items: [
      {
        id: "technology",
        title: "Technology",
        line: "I’m learning Java and SQL in class. My own projects give me a way to test ideas, like how to make a page load faster or decide who can read a message.",
        rows: [
          { label: "Using", tags: ["TypeScript", "React / Next.js", "PostgreSQL", "Supabase", "Git"] },
          { label: "Learning", tags: ["Java", "SQL", "Architecture"] },
          { label: "Exploring", tags: ["AI-assisted development", "Cybersecurity"] },
        ],
      },
      {
        id: "design",
        title: "Design",
        line: "I pay close attention to type and spacing. They shape what you notice first, where you look next and how easily you find your way around a screen.",
        rows: [
          { label: "Background", tags: ["Visual design", "UI / UX", "Prototyping", "Motion"] },
          { label: "Exploring", tags: ["Product design", "3D interfaces"] },
        ],
      },
      {
        id: "creative",
        title: "Creative",
        line: "Photography, film and fashion keep drawing me back. I’m interested in how the same piece of clothing can feel completely different depending on the light, the setting and the way it’s photographed.",
        rows: [
          { label: "Background", tags: ["Film", "Animation", "Motion graphics"] },
          { label: "Exploring", tags: ["Photography", "Creative direction", "Fashion technology"] },
        ],
      },
      {
        id: "entrepreneurship",
        title: "Entrepreneurship",
        line: "My favourite part of a new idea is working out who might use it and what I could make to find out. Sometimes a small demo is enough to start that conversation.",
        rows: [
          { label: "Experience", tags: ["Independent projects", "Client work"] },
          { label: "Exploring", tags: ["Product validation", "Business strategy"] },
        ],
      },
    ],
  },
  contact: {
    heading: ["Have something", "in mind?"],
    body: "I’m open to new projects and part-time work alongside my studies. If you have an idea you’d like to explore together, I’d love to hear about it.",
    cta: "Get in touch",
  },
  channels: { email: "Email", phone: "Phone", linkedin: "LinkedIn", instagram: "Instagram" },
};
export default home;
