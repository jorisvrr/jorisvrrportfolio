import type { ProjectText } from "@/content/projects";

/**
 * CIRCLES — every fact, state and number here comes from the project’s
 * own records (22 December 2026). The platform is closed to
 * external members; the numbers are local tests, never usage.
 */
const circles: ProjectText = {
  subtitle:
    "A private membership network. I designed how people apply, join and decide which parts of their profile other members can see.",
  type: "Product / Full-Stack Development",
  role: ["Founder", "Product Owner", "Developer"],
  year: "2026–Present",
  live: "joincircles.vip",
  labels: { decisions: "Engineering", result: "My role & result" },
  heroAlt:
    "The Circles homepage: a white ring with a blue dot above the line “Life, well connected.” and a button to apply for membership",

  context: [
    "Most social networks are public by default and built to reach as many people as possible. I wanted to find out what a network looks like when you start from the other side: someone decides who comes in, and every member decides who gets to see what.",
    "That’s why I review applications personally. People describe who they are and what they’re working on, and I read it before anyone gets access. It’s slower than a sign-up button. For a private network, that seemed like the right place to be slow.",
    "The public website and the application form have been live since December 2026. The member platform behind them works and runs in production, but it’s still closed. For now I’m the only person using it, and I haven’t invited any members yet. Everyone you see on the platform’s screens is fictional.",
  ],

  problems: [
    {
      title: "When does someone become a member?",
      body: "Approving an application and giving someone access sound like the same thing. I treated them as two decisions. After a yes, I create the account in a separate step and an invitation code goes out by email. It works once and expires. What someone wrote in their application stays there; it never turns up on their profile.",
    },
    {
      title: "Who gets to see what?",
      body: "One switch between public and private was too blunt. You might want every member to know what you do, while sharing other things only with people you’re connected to. So each section of a profile has its own audience. Gatherings follow the same idea: you can see that something is being planned, but the exact address only appears for guests who are confirmed.",
    },
    {
      title: "Can a website feel at home on a phone?",
      body: "Circles is a web app you can install on your home screen, with push notifications. Once it sits between your other apps, you expect it to behave like one. If switching tabs takes almost half a second, you notice you’re waiting for a page.",
    },
  ],

  product: {
    body: [],
    sequences: [
      {
        id: "joining",
        title: "From application to first login",
        body: "You start on the public site with a short application. It arrives in a separate review room, where I read it and approve it, decline it or put it on the waiting list. If it’s a yes, you receive an invitation code, choose a password and fill in your profile.",
        layout: "phones",
        shots: [
          { src: "circles-city-mobile", alt: "A step in the application: typing a city, with a list of suggestions below the field", caption: "The application asks one thing at a time. Type a few letters and pick your city." },
          { src: "circles-interests-mobile", alt: "A step in onboarding: choosing interests, with Design, Architecture and Food & wine selected", caption: "Once you’re invited, you choose what other members can find you by. Everything here is optional." },
          { src: "circles-card-mobile", alt: "The last step of onboarding: “You’re in.” above the membership card of a fictional member", caption: "The last step hands you your membership card. After that you can always find it in your account." },
        ],
      },
      {
        id: "review",
        title: "Every application gets read",
        body: "I built the review room for one person with a decision to make. The queue shows who is waiting, and every decision is recorded with a date and a history.",
        layout: "wide",
        shots: [
          { src: "circles-applications-desktop", alt: "The review room on a desktop: a list of fictional applications with their role, city and status", caption: "The queue shows who’s waiting and where each application stands. These applicants are fictional." },
          { src: "circles-review-desktop", alt: "One fictional application: the answers on the left, a private review with a status and a note on the right", caption: "I decide next to the answers. Saving a review sends nothing and doesn’t create an account." },
        ],
      },
      {
        id: "today",
        title: "A place to start",
        body: "Today is the first page you see. It brings together what’s coming up, who would like to connect and which conversations are waiting for you.",
        layout: "wide",
        shots: [
          { src: "circles-today-desktop", alt: "The Today page on a desktop, with a welcome, upcoming gatherings, conversations and suggested members", caption: "On a wide screen, conversations and people you may know get a column of their own." },
        ],
      },
      {
        id: "profile",
        title: "A profile you can open up bit by bit",
        body: "For each section of your profile you choose who can see it. Someone looking at your page only gets the parts that are meant for them.",
        layout: "phones",
        shots: [
          { src: "circles-profile-mobile", alt: "The profile of a fictional member on a phone, with what you have in common near the top", caption: "A profile starts with what you have in common." },
          { src: "circles-terms-mobile", alt: "Privacy choices during onboarding: who can find your profile and who can start a conversation", caption: "You decide who can find you and who can write to you before you’re inside." },
        ],
      },
      {
        id: "network",
        title: "Catching up, without a follower count",
        body: "The network feed is mostly text, with room for photos and replies. Reactions are only visible to the person who wrote the post.",
        layout: "phones",
        shots: [
          { src: "circles-timeline-mobile", alt: "The network feed on a phone, with fictional posts. Below the first one it says who appreciated it", caption: "The posts are fictional, mine included. Under your own post you see who appreciated it. Nobody else does." },
          { src: "circles-replies-mobile", alt: "A post with a photo and replies from fictional members", caption: "You can answer a post, or someone else’s reply." },
        ],
      },
      {
        id: "messages",
        title: "Between two people",
        body: "For anything that isn’t meant for the whole network there are direct messages. On a phone you move from the inbox into a conversation. On a larger screen they sit side by side.",
        layout: "wide",
        shots: [
          { src: "circles-messages-desktop", alt: "Direct messages on a desktop: the inbox on the left, a conversation on the right", caption: "You can check another message without losing the conversation you’re in." },
        ],
      },
      {
        id: "gatherings",
        title: "Meeting in person",
        body: "Members can host their own gatherings. Confirmed guests get the address and can add it to their calendar. Personal plans are there to keep track of what you want to do yourself.",
        layout: "phones",
        shots: [
          { src: "circles-gatherings-mobile", alt: "A list of gatherings on a phone, with only the area shown for each one", caption: "The list shows the part of town, not the address." },
          { src: "circles-gathering-mobile", alt: "A gathering for a confirmed guest, with the exact place in a separate block marked “For confirmed guests”", caption: "Say yes and have a place, and the exact location appears." },
        ],
      },
    ],
  },

  decisionsIntro: [
    "Circles is built with Next.js 16, React and TypeScript on Vercel, with a PostgreSQL database at Supabase. Resend sends the emails. These are the choices that shaped it most.",
  ],
  engineeringDecisions: [
    {
      id: "access",
      area: "The database decides who gets in",
      problem: "Pages, live updates and photos all reach the same data by a different route. If each of them has to remember to check who’s asking, one forgotten check is enough to show someone the wrong thing.",
      decision: "I put the rules in PostgreSQL, using row-level security. For every single row, the database checks whether this member may read or change it.",
      implementation: "A member’s request goes to the database under their own name. Supabase Realtime follows the same rules, so a new message only reaches the people in that conversation. If there’s a mistake in the website’s code, the database still says no.",
      result: "The database tests check who can reach what, and one of them fails as soon as a table has no rules at all.",
    },
    {
      id: "badge",
      area: "A badge doesn’t open any doors",
      problem: "A verification badge makes someone look trusted. It shouldn’t quietly give them more rights as well.",
      decision: "How someone is shown and what someone is allowed to do are stored in separate places. The badge only says that I’ve verified this person.",
      implementation: "Only the founder can give or withdraw a badge, and every change is logged. Members can’t edit those tables, not even for themselves.",
      result: "Someone with a badge has exactly the same permissions as before. The database tests confirm that it refuses the ways around that.",
    },
    {
      id: "messages",
      area: "Try twice, arrive once",
      problem: "On a bad connection you can’t always tell whether your message was sent. You tap Retry, and the other person gets it twice.",
      decision: "Every message gets its own ID on your device before it leaves. If the database has already seen that ID, it returns the message it has instead of saving a second one.",
      implementation: "Your message appears straight away as “Sending…”. If it fails, it says so and offers a retry. The other person sees it through Realtime, or gets a Web Push notification that says there’s a message, but not what’s in it.",
    },
    {
      id: "speed",
      area: "Less waiting between tabs",
      problem: "Going back to a tab you’d just left took 363–399 ms. Every click loaded a whole new page, and photo addresses changed each time, so the browser couldn’t keep anything.",
      decision: "Keep recently visited tabs in the browser, load the main ones in advance and give each photo a fixed address.",
      implementation: "Caching brought its own problem: after a reaction, everything was thrown away and loaded again, which took 21–22 requests to Supabase. Now a small action only refreshes the page you’re on.",
      result: "Going back to a tab takes 48–63 ms, and a reaction 2–3 requests. I measured this on a local production build with simulated data and a 20 ms network delay per request. I haven’t measured the live platform.",
    },
    {
      id: "testing",
      area: "Checking what I’m not looking at",
      problem: "A small change to one screen can break another one, on a phone I’m not holding.",
      decision: "Test the rules, the database and the whole route from invitation to message automatically, every time something changes.",
      implementation: "Playwright walks through the app as a member in two browsers, one at desktop size and one at iPhone size, and checks accessibility along the way. A separate check looks for anything wider than the screen.",
      result: "In the version that’s in production, 29 unit tests, 35 database authorisation tests and 50 browser tests passed. The width check covered 576 renders: 18 screens at 16 widths in two browsers.",
    },
  ],

  result: {
    body: [
      "I came up with the concept and decided what belongs in Circles and what doesn’t. For each phase I wrote down the requirements, including what the platform should never do. The choices about privacy and security were mine too.",
      "AI coding agents wrote most of the code, under my direction. I reviewed the result, tested it on my own Mac and iPhone and sent it back when it wasn’t right. I also set up the production services and approved every release myself.",
      "It taught me that a clear brief takes real work. You have to know what you want, but also recognise when something looks finished and isn’t. Once, a slow page turned out to be a mistake in the measurement itself.",
      "People can apply today. The member platform opens when I think it’s ready.",
    ],
    link: "Visit joincircles.vip",
  },

  seo: {
    title: "Circles, a private membership network",
    description:
      "How I designed Circles: applications I review personally, profiles with an audience per section, and access rules that live in the database.",
  },
};
export default circles;
