const contact = {
  meta: {
    title: "Get in touch",
    description:
      "Tell me what you’re working on. I’m open to new projects, creative collaborations and part-time work alongside my HBO-ICT studies.",
  },
  heading: ["Get in", "touch"],
  lead: "Tell me a little about what you’re working on and where you think I could help. A few lines are enough. Your message comes straight to me.",
  fields: {
    label: "What to write about",
    items: [
      { id: "projects", title: "Projects", line: "A website, an app or another digital product you’d like to develop together." },
      { id: "design", title: "Design", line: "An interface, a visual identity or a digital experience that still needs its shape." },
      { id: "creative", title: "Creative collaborations", line: "Photography, fashion, film, or something else you want to make." },
      { id: "business", title: "Business & ideas", line: "An early concept you’d like to talk through, or an idea you want to try out." },
      { id: "opportunities", title: "Opportunities", line: "Part-time work, a place to gain experience, or an internship later on." },
    ],
  },
  expect: {
    label: "What to expect",
    steps: ["You write", "I read it", "We talk"],
    note: "You’ll be talking to me from the first message. If I’m not the right person for it, I’ll tell you.",
  },
  form: {
    label: "The message",
    name: "Your name",
    email: "Email",
    org: "Company or project",
    optional: "Optional",
    topic: "What is it about?",
    message: "Message",
    messagePlaceholder: "What are you working on?",
    /** keyed by the value the form uses; the label is only what is shown */
    topics: {
      projects: "Projects",
      design: "Design",
      creative: "Creative collaborations",
      business: "Business & ideas",
      opportunities: "Opportunities",
      other: "Something else",
    },
    send: "Send message",
    sent: {
      heading: "It’s ready to send",
      body: "Your mail app should have opened with your message in it. Press send there and it’s on its way to me. Nothing opened? You can also write to",
      again: "Write another",
    },
    errors: {
      name: "What should I call you?",
      email: "I need an email address I can reply to.",
      message: "Tell me a little about it. One line is enough.",
    },
    /** the lines under the message, in the visitor's own mail app */
    mail: { from: "From", org: "Company or project", about: "About", reply: "Reply to" },
  },
  direct: "Or reach me directly",
  location: "The Netherlands",
  cue: "Scroll down",
};
export default contact;
