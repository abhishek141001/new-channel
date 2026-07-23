/**
 * SEED DATA — placeholder, not real reporting.
 *
 * Every item here is illustrative so the UI has something to render before the
 * scraper project is wired up. `isSeed` is true, which makes the app show a
 * "sample data" banner site-wide. The moment real items land in
 * data/updates.json (via POST /api/updates), the banner disappears.
 *
 * Do not ship this to production as-is.
 */

import type {
  Advisory,
  Demand,
  Helpline,
  ProtestSite,
  Rumour,
  Update,
} from "@/lib/types";

export const IS_SEED = true;

export const seedUpdates: Update[] = [
  {
    id: "seed-1",
    headline: "Sample: sit-in continues at Jantar Mantar for a fourth week",
    summary:
      "This is placeholder copy showing how a verified ground update renders. Real entries will carry at least two independent sources before they get a green badge.",
    category: "protest",
    confidence: "verified",
    occurredAt: "2026-07-23T09:15:00+05:30",
    location: "Jantar Mantar",
    sources: [
      {
        name: "Example Wire",
        url: "https://example.com/placeholder",
        publishedAt: "2026-07-23T09:40:00+05:30",
      },
      {
        name: "Example Daily",
        url: "https://example.com/placeholder-2",
        publishedAt: "2026-07-23T10:05:00+05:30",
      },
    ],
    pinned: true,
    scrapedFrom: null,
  },
  {
    id: "seed-2",
    headline: "Sample: traffic advisory issued for roads around Parliament Street",
    summary:
      "Placeholder for an official advisory. Items sourced directly from a police or ministry handle are marked official and skip the two-source rule.",
    category: "logistics",
    confidence: "verified",
    occurredAt: "2026-07-23T07:00:00+05:30",
    location: "Parliament Street",
    sources: [
      {
        name: "@ExampleTrafficPolice",
        url: "https://example.com/placeholder-advisory",
        publishedAt: "2026-07-23T07:02:00+05:30",
        official: true,
      },
    ],
    scrapedFrom: null,
  },
  {
    id: "seed-3",
    headline: "Sample: petition on exam paper leaks listed for hearing",
    summary:
      "Placeholder for a legal update. Court listings and orders are first-party documents, so they publish as verified with a link to the original PDF.",
    category: "legal",
    confidence: "verified",
    occurredAt: "2026-07-22T16:30:00+05:30",
    sources: [
      {
        name: "Example Court Reporter",
        url: "https://example.com/placeholder-listing",
        publishedAt: "2026-07-22T17:10:00+05:30",
        official: true,
      },
    ],
    scrapedFrom: null,
  },
  {
    id: "seed-4",
    headline: "Sample: reports of additional barricading near the venue",
    summary:
      "Placeholder for a developing item — one credible source, not yet corroborated. These render amber so you can tell the difference at a glance.",
    category: "police",
    confidence: "developing",
    occurredAt: "2026-07-22T11:45:00+05:30",
    location: "Jantar Mantar",
    sources: [
      {
        name: "Example Reporter",
        url: "https://example.com/placeholder-thread",
        publishedAt: "2026-07-22T11:50:00+05:30",
      },
    ],
    scrapedFrom: null,
  },
  {
    id: "seed-5",
    headline: "Sample: forwarded claim about a metro station shutdown",
    summary:
      "Placeholder for something circulating on WhatsApp that we could not confirm against any official channel. Marked unverified and cross-listed on the Rumour Check page.",
    category: "logistics",
    confidence: "unverified",
    occurredAt: "2026-07-21T20:10:00+05:30",
    sources: [],
    scrapedFrom: null,
  },
];

export const protestSites: ProtestSite[] = [
  {
    id: "jantar-mantar",
    name: "Jantar Mantar",
    area: "Connaught Place / Parliament Street",
    blurb:
      "Delhi's designated protest ground. Most student demonstrations in the city are permitted here rather than at Parliament itself.",
    status: "active",
    metro: [
      { station: "Patel Chowk", line: "Yellow", walkMins: 10, gate: "Gate 3" },
      { station: "Janpath", line: "Violet", walkMins: 8, gate: "Gate 2" },
      { station: "Rajiv Chowk", line: "Blue / Yellow", walkMins: 15 },
    ],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Jantar+Mantar+New+Delhi",
    notes: [
      "Metro is almost always faster than a cab — roads around here close without much notice.",
      "Check the day's advisory before you leave. Gates at the nearest station are the first thing to get shut.",
      "Carry a printed or offline copy of directions. Mobile data gets congested when crowds are large.",
    ],
  },
  {
    id: "delhi-university",
    name: "North Campus",
    area: "Delhi University",
    blurb:
      "Campus gatherings and marches typically start from the Arts Faculty side before moving out.",
    status: "unknown",
    metro: [
      { station: "Vishwavidyalaya", line: "Yellow", walkMins: 7 },
      { station: "GTB Nagar", line: "Yellow", walkMins: 12 },
    ],
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=Arts+Faculty+Delhi+University",
    notes: [
      "Status here changes fast. Treat anything on this page as needing a same-day check.",
      "Campus security may restrict entry to ID holders on days with announced gatherings.",
    ],
  },
  {
    id: "mandi-house",
    name: "Mandi House",
    area: "Central Delhi",
    blurb: "A common assembly point for marches that route towards Parliament Street.",
    status: "unknown",
    metro: [
      { station: "Mandi House", line: "Blue / Violet", walkMins: 2 },
      { station: "Barakhamba Road", line: "Blue", walkMins: 10 },
    ],
    mapsUrl: "https://www.google.com/maps/search/?api=1&query=Mandi+House+New+Delhi",
    notes: [
      "The circle itself is a traffic roundabout — assembly usually happens on the footpath side.",
      "If you are meeting people, pick a specific exit gate number, not just the station.",
    ],
  },
];

export const advisories: Advisory[] = [
  {
    id: "a-id",
    kind: "do",
    title: "Carry ID and a photo of it",
    body: "Keep a government ID and your student ID. Photograph both and send them to someone you trust, so a copy exists even if your phone doesn't stay with you.",
  },
  {
    id: "a-contact",
    kind: "do",
    title: "Write one phone number on your arm",
    body: "Pick someone who is not at the protest. If your phone dies or is taken, a number on skin is the only contact you still have.",
  },
  {
    id: "a-buddy",
    kind: "do",
    title: "Go with at least one other person",
    body: "Agree on a meeting point and a time to regroup before you arrive. Phone networks get congested exactly when you need them.",
  },
  {
    id: "a-water",
    kind: "do",
    title: "Water, ORS, and something to eat",
    body: "Delhi in these months is genuinely dangerous to stand in for hours. Heat, not anything else, is the most common reason people need medical help at gatherings.",
  },
  {
    id: "a-record",
    kind: "know",
    title: "You may film in a public place",
    body: "Recording in a public space is generally permitted. Being asked to stop is not the same as being legally required to. Keep a copy backed up off your device where you can.",
  },
  {
    id: "a-163",
    kind: "know",
    title: "Check for prohibitory orders",
    body: "Central Delhi frequently has orders restricting assembly of five or more people. Whether one is in force on a given day changes the legal picture. Check the day's police notification before you go.",
  },
  {
    id: "a-detained",
    kind: "know",
    title: "If you are detained",
    body: "You are entitled to know the grounds, to inform someone of your whereabouts, and to speak to a lawyer. Detention is not arrest. Stay calm, do not resist physically, and ask that your contact be informed.",
  },
  {
    id: "a-no-rumour",
    kind: "dont",
    title: "Don't forward what you haven't checked",
    body: "Screenshots without a source are how a small incident becomes a panic. If it isn't on this site or an official handle, sit on it for twenty minutes.",
  },
  {
    id: "a-no-provoke",
    kind: "dont",
    title: "Don't engage with people trying to start something",
    body: "Move away and tell an organiser or volunteer. A single scuffle is what ends up representing an entire day in the coverage.",
  },
  {
    id: "a-no-minors",
    kind: "dont",
    title: "Don't bring anyone who can't leave quickly",
    body: "That includes children and anyone with a condition that heat, crowding, or a long walk would make worse.",
  },
];

export const rumours: Rumour[] = [
  {
    id: "r-1",
    claim: "Sample: 'All metro stations in central Delhi are shut today.'",
    verdict: "misleading",
    explanation:
      "Placeholder entry. Real checks will state exactly which claim was made, what the official source says, and what remains unclear.",
    sources: [
      {
        name: "Example Metro Handle",
        url: "https://example.com/placeholder",
        publishedAt: "2026-07-22T08:00:00+05:30",
        official: true,
      },
    ],
    checkedAt: "2026-07-22T09:00:00+05:30",
  },
  {
    id: "r-2",
    claim: "Sample: a viral video described as being from this week's protest.",
    verdict: "false",
    explanation:
      "Placeholder entry showing how an out-of-context clip gets handled — original date, original location, and a link to the earliest version we could find.",
    sources: [],
    checkedAt: "2026-07-21T19:20:00+05:30",
  },
];

export const helplines: Helpline[] = [
  {
    id: "h-emergency",
    name: "Emergency (all services)",
    detail: "Police, fire, ambulance — single number.",
    href: "tel:112",
    display: "112",
    tag: "emergency",
  },
  {
    id: "h-ambulance",
    name: "Ambulance",
    detail: "Medical emergency dispatch.",
    href: "tel:102",
    display: "102",
    tag: "medical",
  },
  {
    id: "h-women",
    name: "Women's Helpline",
    detail: "National helpline, 24x7.",
    href: "tel:1091",
    display: "1091",
    tag: "women",
  },
  {
    id: "h-tele-manas",
    name: "Tele-MANAS",
    detail: "Government mental health support, 24x7, multiple languages.",
    href: "tel:14416",
    display: "14416",
    tag: "mental-health",
  },
  {
    id: "h-nalsa",
    name: "Legal Services Authority",
    detail: "Free legal aid helpline for those who qualify.",
    href: "tel:15100",
    display: "15100",
    tag: "legal",
  },
];

export const demands: Demand[] = [
  {
    n: 1,
    title: "Independent audit of every leaked paper",
    body: "A published, time-bound audit of each examination where a leak has been alleged — findings made public, not filed away.",
  },
  {
    n: 2,
    title: "A fixed compensation and re-exam rule",
    body: "When an exam is cancelled, candidates should know within a stated number of days when it will be held again and what happens to age and attempt limits.",
  },
  {
    n: 3,
    title: "Accountability that reaches upward",
    body: "Action that does not stop at the arrested courier. Named responsibility at the level that signed off on the process.",
  },
  {
    n: 4,
    title: "Transparency in the examination pipeline",
    body: "Public disclosure of who prints, transports, and stores papers, and what the chain of custody is at each step.",
  },
  {
    n: 5,
    title: "A student grievance body with teeth",
    body: "A standing forum where affected candidates can be heard, with the power to compel a response within a deadline.",
  },
];
