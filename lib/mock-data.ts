export type Tone = "tech" | "sage" | "ocean" | "sand" | "clay"

export type InterestId =
  | "cs"
  | "hiking"
  | "surfing"
  | "reading"
  | "design"
  | "painting"
  | "photography"
  | "music"
  | "boardgames"
  | "trailrunning"
  | "bouldering"
  | "bookbinding"
  | "robotics"
  | "poetry"
  | "film"
  | "cooking"

export interface Interest {
  id: InterestId
  label: string
  tone: Tone
}

export const INTERESTS: Interest[] = [
  { id: "cs", label: "Computer Science", tone: "tech" },
  { id: "hiking", label: "Hiking", tone: "sage" },
  { id: "surfing", label: "Surfing", tone: "ocean" },
  { id: "reading", label: "Reading", tone: "sand" },
  { id: "design", label: "Design", tone: "tech" },
  { id: "painting", label: "Painting", tone: "clay" },
  { id: "photography", label: "Photography", tone: "sand" },
  { id: "music", label: "Music", tone: "clay" },
  { id: "boardgames", label: "Board Games", tone: "sage" },
  { id: "trailrunning", label: "Trail Running", tone: "sage" },
  { id: "bouldering", label: "Bouldering", tone: "ocean" },
  { id: "bookbinding", label: "Bookbinding", tone: "sand" },
  { id: "robotics", label: "Robotics", tone: "tech" },
  { id: "poetry", label: "Poetry", tone: "clay" },
  { id: "film", label: "Film", tone: "sand" },
  { id: "cooking", label: "Cooking", tone: "clay" },
]

export const FILTER_INTERESTS: InterestId[] = [
  "cs",
  "hiking",
  "surfing",
  "reading",
  "design",
  "painting",
  "photography",
  "music",
  "boardgames",
]

const interestMap = new Map(INTERESTS.map((interest) => [interest.id, interest]))

export function getInterest(id: InterestId): Interest {
  return interestMap.get(id) ?? { id, label: id, tone: "sand" }
}

export type ClassYear = "Freshman" | "Sophomore" | "Junior" | "Senior" | "Grad"

export interface Student {
  id: string
  name: string
  handle: string
  pronouns: string
  major: string
  classYear: ClassYear
  gradYear: number
  bio: string
  about: string
  interests: InterestId[]
  currently: { label: string; value: string }[]
  availability: string[]
  hangout: string
}

export const CURRENT_USER_ID = "maya-lin"

export const CURRENT_USER: Student = {
  id: CURRENT_USER_ID,
  name: "Maya Lin",
  handle: "@mayalin",
  pronouns: "she/her",
  major: "Computer Science",
  classYear: "Junior",
  gradYear: 2028,
  bio: "Writing my first garbage collector and paddling out whenever the tide cooperates.",
  about:
    "Junior in CS with a soft spot for systems programming. Most mornings you'll find me at North Cove before my 10 AM lecture, and most evenings in the Engineering Quad labs pretending I understand lifetimes in Rust.",
  interests: ["cs", "surfing", "reading", "photography"],
  currently: [
    { label: "Building", value: "A toy Lisp interpreter in Rust" },
    { label: "Reading", value: "The Dispossessed — Ursula K. Le Guin" },
    { label: "Break", value: "North Cove, mid-tide, 3–4 ft" },
  ],
  availability: ["Weekday mornings", "Sunday afternoons"],
  hangout: "Engineering Quad",
}

export const STUDENTS: Student[] = [
  {
    id: "arjun-mehta",
    name: "Arjun Mehta",
    handle: "@arjunbuilds",
    pronouns: "he/him",
    major: "Computer Science",
    classYear: "Senior",
    gradYear: 2027,
    bio: "Building compilers by day, chasing clean swells on weekends.",
    about:
      "Senior working on a research compiler for the Programming Languages lab. I organize the Dawn Patrol carpool and will happily explain SSA form to anyone stuck in the van with me.",
    interests: ["cs", "surfing", "robotics", "music"],
    currently: [
      { label: "Building", value: "An LLVM pass for loop fusion" },
      { label: "Board", value: "7'2\" funboard, finally" },
      { label: "Listening", value: "Khruangbin on repeat" },
    ],
    availability: ["Weekend dawns", "Tuesday evenings"],
    hangout: "PL Lab, Eng 204",
  },
  {
    id: "sofia-reyes",
    name: "Sofía Reyes",
    handle: "@sofiapaints",
    pronouns: "she/her",
    major: "Fine Arts",
    classYear: "Junior",
    gradYear: 2028,
    bio: "Oil painter who keeps sand in her brushes. Seascapes, mostly.",
    about:
      "Fine Arts junior focused on oil painting and plein air studies. I paint the coast at sunrise and surf it at noon. Always looking for people to share a studio easel with on Thursdays.",
    interests: ["painting", "surfing", "photography", "poetry"],
    currently: [
      { label: "Painting", value: "A 24×36 study of South Point fog" },
      { label: "Reading", value: "Letters to a Young Painter — Rilke" },
      { label: "Break", value: "South Point lefts" },
    ],
    availability: ["Thursday evenings", "Saturday mornings"],
    hangout: "Arts Annex Studio 3",
  },
  {
    id: "kenji-watanabe",
    name: "Kenji Watanabe",
    handle: "@kenji.w",
    pronouns: "he/him",
    major: "Architecture",
    classYear: "Sophomore",
    gradYear: 2029,
    bio: "Architecture student who binds his own sketchbooks and climbs on lunch breaks.",
    about:
      "Second-year architecture student obsessed with materials. I hand-bind sketchbooks from studio offcuts and boulder at the rec center most afternoons. Ask me about coptic stitch.",
    interests: ["design", "bookbinding", "bouldering", "reading"],
    currently: [
      { label: "Making", value: "A coptic-bound field journal" },
      { label: "Project", value: "Timber pavilion for studio crit" },
      { label: "Projecting", value: "V5 overhang at the Rec Wall" },
    ],
    availability: ["Lunch hours", "Friday afternoons"],
    hangout: "Design Commons",
  },
  {
    id: "priya-nair",
    name: "Priya Nair",
    handle: "@priyaruns",
    pronouns: "she/her",
    major: "Computer Science",
    classYear: "Grad",
    gradYear: 2027,
    bio: "Distributed systems by day, 20-mile trail runs on Sundays.",
    about:
      "PhD student in distributed systems — consensus protocols, mostly. I run the ridge trails every Sunday and host a Raft reading group that is more fun than it sounds.",
    interests: ["cs", "trailrunning", "hiking", "reading"],
    currently: [
      { label: "Researching", value: "Leaderless consensus under partition" },
      { label: "Training for", value: "Ridge to Reef 50K" },
      { label: "Reading", value: "Designing Data-Intensive Applications" },
    ],
    availability: ["Sunday mornings", "Wednesday lunch"],
    hangout: "Systems Lab, Gates 310",
  },
  {
    id: "theo-baptiste",
    name: "Théo Baptiste",
    handle: "@theoframes",
    pronouns: "he/him",
    major: "Film & Media",
    classYear: "Junior",
    gradYear: 2028,
    bio: "Shoots 35mm, develops in the dorm bathroom, apologizes to his roommate.",
    about:
      "Film major with a darkroom habit. I carry a Pentax everywhere and run the Thursday contact-sheet critique. Currently making a short doc about the campus surf club.",
    interests: ["photography", "film", "surfing", "music"],
    currently: [
      { label: "Shooting", value: "Portra 400, pushed one stop" },
      { label: "Editing", value: "‘Low Tide’ — 12 min doc" },
      { label: "Watching", value: "Agnès Varda retrospective" },
    ],
    availability: ["Golden hour, daily", "Thursday nights"],
    hangout: "Media Center Darkroom",
  },
  {
    id: "amara-okafor",
    name: "Amara Okafor",
    handle: "@amarareads",
    pronouns: "she/her",
    major: "Comparative Literature",
    classYear: "Senior",
    gradYear: 2027,
    bio: "Runs the Sci-Fi Book Swap. Will trade you Octavia Butler for anything.",
    about:
      "Comp Lit senior writing a thesis on Afrofuturism. I host the monthly Sci-Fi Book Swap and a very competitive Wingspan night. Always looking for co-readers for slow, dense books.",
    interests: ["reading", "poetry", "boardgames", "film"],
    currently: [
      { label: "Reading", value: "Parable of the Sower — Octavia Butler" },
      { label: "Writing", value: "Thesis chapter 3 (of 5…)" },
      { label: "Playing", value: "Wingspan with all expansions" },
    ],
    availability: ["Evenings after 7", "Saturday afternoons"],
    hangout: "Main Library Reading Room",
  },
  {
    id: "lucas-hartmann",
    name: "Lucas Hartmann",
    handle: "@lucas.trails",
    pronouns: "he/him",
    major: "Environmental Science",
    classYear: "Sophomore",
    gradYear: 2029,
    bio: "Leads sunrise hikes and knows every wildflower on the North Cove trail.",
    about:
      "Environmental science major and trail steward. I lead the Saturday sunrise hike and carry way too many snacks. Also learning to photograph wildflowers without trampling them.",
    interests: ["hiking", "photography", "trailrunning", "cooking"],
    currently: [
      { label: "Hiking", value: "Every trail on the Ridge Loop map" },
      { label: "Identifying", value: "Coastal sage scrub species" },
      { label: "Cooking", value: "One-pot trail ramen" },
    ],
    availability: ["Saturday sunrise", "Monday evenings"],
    hangout: "Outdoor Rec Center",
  },
  {
    id: "hana-kim",
    name: "Hana Kim",
    handle: "@hana.ux",
    pronouns: "she/they",
    major: "Human-Computer Interaction",
    classYear: "Senior",
    gradYear: 2027,
    bio: "Designs interfaces for the transit app you hate. Fixing it, slowly.",
    about:
      "HCI senior who interned on a city transit app and came back with opinions. I run the UI critique table on Tuesdays and paint gouache postcards for people who give good feedback.",
    interests: ["design", "cs", "painting", "boardgames"],
    currently: [
      { label: "Designing", value: "Accessible bus-arrival screens" },
      { label: "Painting", value: "Gouache postcards of campus" },
      { label: "Playing", value: "Cascadia, poorly" },
    ],
    availability: ["Tuesday afternoons", "Sunday evenings"],
    hangout: "Design Commons",
  },
  {
    id: "diego-fernandez",
    name: "Diego Fernández",
    handle: "@diegoplays",
    pronouns: "he/him",
    major: "Music Composition",
    classYear: "Junior",
    gradYear: 2028,
    bio: "Composes for string quartets and writes chiptune when no one is watching.",
    about:
      "Composition student splitting time between the conservatory and a modular synth in my dorm. I run an open jam every other Friday and I'm learning to code generative music.",
    interests: ["music", "cs", "boardgames", "film"],
    currently: [
      { label: "Composing", value: "String quartet No. 2, mvt. II" },
      { label: "Patching", value: "Generative ambient in SuperCollider" },
      { label: "Scoring", value: "Théo's surf doc" },
    ],
    availability: ["Friday nights", "Weekday afternoons"],
    hangout: "Music Building, Practice Rm 12",
  },
  {
    id: "nadia-haddad",
    name: "Nadia Haddad",
    handle: "@nadia.draws",
    pronouns: "she/her",
    major: "Illustration",
    classYear: "Freshman",
    gradYear: 2030,
    bio: "Watercolor sketcher, zine maker, perpetual botanical garden loiterer.",
    about:
      "First-year illustration major. I sketch in the botanical courtyard most afternoons and I'm starting a campus zine. Looking for writers, photographers, and anyone who owns a long-arm stapler.",
    interests: ["painting", "design", "bookbinding", "poetry"],
    currently: [
      { label: "Sketching", value: "Every succulent in the courtyard" },
      { label: "Making", value: "Issue 1 of ‘Quad Weeds’ zine" },
      { label: "Reading", value: "Lynda Barry — Making Comics" },
    ],
    availability: ["Afternoons, most days"],
    hangout: "Botanical Courtyard",
  },
  {
    id: "ethan-cole",
    name: "Ethan Cole",
    handle: "@ethan.dev",
    pronouns: "he/him",
    major: "Computer Engineering",
    classYear: "Sophomore",
    gradYear: 2029,
    bio: "Robot arm tinkerer. Rust evangelist. Bad at chess, good at Catan.",
    about:
      "Computer engineering sophomore on the robotics team. I host the Systems & Rust study table and will absolutely try to convert you. Weekend board game regular.",
    interests: ["cs", "robotics", "boardgames", "hiking"],
    currently: [
      { label: "Building", value: "Firmware for a 6-DOF arm" },
      { label: "Learning", value: "Embedded Rust with Embassy" },
      { label: "Playing", value: "Catan: Seafarers" },
    ],
    availability: ["Wednesday evenings", "Weekends"],
    hangout: "Robotics Bay, Eng 110",
  },
  {
    id: "isla-morgan",
    name: "Isla Morgan",
    handle: "@isla.outside",
    pronouns: "she/her",
    major: "Marine Biology",
    classYear: "Senior",
    gradYear: 2027,
    bio: "Studies kelp forests, surfs the same water, reads on the beach between sets.",
    about:
      "Marine bio senior doing fieldwork on kelp recovery. I know tide charts by heart and lead beginner surf sessions for the Outdoor Club. Mostly reading nature writing these days.",
    interests: ["surfing", "hiking", "reading", "photography"],
    currently: [
      { label: "Researching", value: "Kelp canopy recovery at North Cove" },
      { label: "Reading", value: "Braiding Sweetgrass" },
      { label: "Break", value: "North Cove, low tide" },
    ],
    availability: ["Early mornings", "Saturday afternoons"],
    hangout: "Marine Lab Dock",
  },
]

export const ALL_PEOPLE: Student[] = [CURRENT_USER, ...STUDENTS]

export type CircleStyle = "hands-on" | "outdoor" | "study" | "creative"

export const CIRCLE_STYLES: { id: CircleStyle; label: string }[] = [
  { id: "hands-on", label: "Hands-On" },
  { id: "outdoor", label: "Outdoor" },
  { id: "study", label: "Study / Reading" },
  { id: "creative", label: "Creative" },
]

export interface Circle {
  id: string
  name: string
  interest: InterestId
  style: CircleStyle
  members: number
  cadence: string
  purpose: string
  memberIds: string[]
  visibility: "open" | "invite"
  hostId: string
}

export const CIRCLES: Circle[] = [
  {
    id: "dawn-patrol",
    name: "Dawn Patrol Surf Club",
    interest: "surfing",
    style: "outdoor",
    members: 48,
    cadence: "Sat & Sun · 5:45 AM",
    purpose:
      "Carpools to North Cove and South Point before the wind picks up. All levels welcome — we pair beginners with a buddy every session.",
    memberIds: ["arjun-mehta", "isla-morgan", "sofia-reyes", "theo-baptiste"],
    visibility: "open",
    hostId: "arjun-mehta",
  },
  {
    id: "rust-table",
    name: "Systems & Rust Study Table",
    interest: "cs",
    style: "study",
    members: 31,
    cadence: "Wednesdays · 7:00 PM",
    purpose:
      "Bring your borrow-checker woes. We work through systems problem sets, review each other's code, and end with a short lightning talk.",
    memberIds: ["ethan-cole", "priya-nair", "arjun-mehta", "diego-fernandez"],
    visibility: "open",
    hostId: "ethan-cole",
  },
  {
    id: "plein-air",
    name: "Plein Air Painters",
    interest: "painting",
    style: "creative",
    members: 22,
    cadence: "Thursdays · 4:30 PM",
    purpose:
      "We set up easels somewhere on campus and paint what's in front of us. Supplies shared, critiques gentle, snacks mandatory.",
    memberIds: ["sofia-reyes", "nadia-haddad", "hana-kim"],
    visibility: "open",
    hostId: "sofia-reyes",
  },
  {
    id: "sci-fi-swap",
    name: "Sci-Fi Book Swap",
    interest: "reading",
    style: "study",
    members: 39,
    cadence: "First Friday · 6:30 PM",
    purpose:
      "Bring one book, leave with another. Monthly themed reads plus a long-running argument about whether Dune counts as climate fiction.",
    memberIds: ["amara-okafor", "kenji-watanabe", "isla-morgan", "priya-nair"],
    visibility: "open",
    hostId: "amara-okafor",
  },
  {
    id: "ridge-runners",
    name: "Ridge Runners",
    interest: "hiking",
    style: "outdoor",
    members: 27,
    cadence: "Sundays · 7:00 AM",
    purpose:
      "Long, unhurried trail days on the Ridge Loop and beyond. Pace groups for hikers and runners, and we always regroup at the summit.",
    memberIds: ["priya-nair", "lucas-hartmann", "ethan-cole"],
    visibility: "open",
    hostId: "lucas-hartmann",
  },
  {
    id: "ui-crit",
    name: "UI Critique Table",
    interest: "design",
    style: "hands-on",
    members: 18,
    cadence: "Tuesdays · 3:00 PM",
    purpose:
      "Pin up a screen, get honest feedback in 10 minutes. Figma files, paper prototypes, and half-finished portfolios all welcome.",
    memberIds: ["hana-kim", "kenji-watanabe", "nadia-haddad"],
    visibility: "invite",
    hostId: "hana-kim",
  },
  {
    id: "darkroom",
    name: "Darkroom Society",
    interest: "photography",
    style: "hands-on",
    members: 15,
    cadence: "Thursdays · 8:00 PM",
    purpose:
      "Film development nights and contact-sheet critiques in the Media Center darkroom. Chemicals provided, bring your own rolls.",
    memberIds: ["theo-baptiste", "lucas-hartmann", "isla-morgan"],
    visibility: "open",
    hostId: "theo-baptiste",
  },
  {
    id: "meeple-night",
    name: "Meeple Night",
    interest: "boardgames",
    style: "hands-on",
    members: 56,
    cadence: "Fridays · 7:30 PM",
    purpose:
      "Heavy euros, party games, and everything between at the Student Union. Teaching tables for newcomers every week.",
    memberIds: ["amara-okafor", "ethan-cole", "hana-kim", "diego-fernandez"],
    visibility: "open",
    hostId: "amara-okafor",
  },
  {
    id: "open-jam",
    name: "Open Jam Collective",
    interest: "music",
    style: "creative",
    members: 24,
    cadence: "Every other Friday · 9:00 PM",
    purpose:
      "Instruments, laptops, and voices welcome. We loop, improvise, and occasionally record something worth keeping.",
    memberIds: ["diego-fernandez", "arjun-mehta", "theo-baptiste"],
    visibility: "open",
    hostId: "diego-fernandez",
  },
]

export type MeetupCategory = "outdoor" | "tech" | "arts"

export interface Meetup {
  id: string
  title: string
  interest: InterestId
  category: MeetupCategory
  free: boolean
  thisWeek: boolean
  day: string
  date: string
  time: string
  location: string
  hostId: string
  capacity: number
  attendees: number
  description: string
  live?: boolean
}

export const MEETUPS: Meetup[] = [
  {
    id: "dawn-carpool",
    title: "Sunday Dawn Patrol Surf Carpool",
    interest: "surfing",
    category: "outdoor",
    free: true,
    thisWeek: true,
    day: "Sun",
    date: "Dec 6",
    time: "5:45 AM",
    location: "North Cove Lot · Meet at Lot C",
    hostId: "arjun-mehta",
    capacity: 12,
    attendees: 9,
    description: "Two cars, boards on the roof, coffee after. Wetsuits recommended — water is 58°F.",
    live: true,
  },
  {
    id: "rust-table-wed",
    title: "Systems & Rust Study Table",
    interest: "cs",
    category: "tech",
    free: true,
    thisWeek: true,
    day: "Wed",
    date: "Dec 9",
    time: "7:00 PM",
    location: "Engineering Quad Lab 204",
    hostId: "ethan-cole",
    capacity: 24,
    attendees: 17,
    description: "Problem set 6 review, then a lightning talk on async executors. Pizza from Gino's.",
  },
  {
    id: "watercolor-courtyard",
    title: "Watercolor in the Botanical Courtyard",
    interest: "painting",
    category: "arts",
    free: true,
    thisWeek: true,
    day: "Thu",
    date: "Dec 10",
    time: "4:30 PM",
    location: "Botanical Courtyard · by the fountain",
    hostId: "nadia-haddad",
    capacity: 15,
    attendees: 11,
    description: "Loose botanical sketches before the light goes. Paper and travel palettes provided.",
  },
  {
    id: "scifi-swap-dec",
    title: "Sci-Fi Book Swap: Winter Reads",
    interest: "reading",
    category: "arts",
    free: true,
    thisWeek: true,
    day: "Fri",
    date: "Dec 11",
    time: "6:30 PM",
    location: "Main Library Reading Room",
    hostId: "amara-okafor",
    capacity: 30,
    attendees: 22,
    description: "Bring one book, take one home. This month's theme: ice planets and long winters.",
  },
  {
    id: "sunrise-ridge",
    title: "Sunrise Hike: Ridge Loop",
    interest: "hiking",
    category: "outdoor",
    free: true,
    thisWeek: true,
    day: "Sat",
    date: "Dec 12",
    time: "6:15 AM",
    location: "North Cove Trailhead",
    hostId: "lucas-hartmann",
    capacity: 20,
    attendees: 14,
    description: "4.2 miles, 900 ft gain, very slow pace. Headlamps for the first stretch.",
  },
  {
    id: "contact-sheet",
    title: "Contact Sheet Critique Night",
    interest: "photography",
    category: "arts",
    free: false,
    thisWeek: true,
    day: "Thu",
    date: "Dec 10",
    time: "8:00 PM",
    location: "Media Center Darkroom B",
    hostId: "theo-baptiste",
    capacity: 10,
    attendees: 10,
    description: "$5 chemistry fee. Bring two developed rolls; we'll pick favorites together.",
  },
  {
    id: "ux-portfolio",
    title: "Portfolio Teardown Workshop",
    interest: "design",
    category: "tech",
    free: true,
    thisWeek: false,
    day: "Tue",
    date: "Dec 15",
    time: "3:00 PM",
    location: "Design Commons, Room 118",
    hostId: "hana-kim",
    capacity: 16,
    attendees: 7,
    description: "Five-minute portfolio walkthroughs with structured feedback from HCI seniors.",
  },
  {
    id: "meeple-finals",
    title: "Finals Week Meeple Night",
    interest: "boardgames",
    category: "arts",
    free: true,
    thisWeek: false,
    day: "Fri",
    date: "Dec 18",
    time: "7:30 PM",
    location: "Student Union, 2nd Floor Lounge",
    hostId: "amara-okafor",
    capacity: 40,
    attendees: 26,
    description: "Decompress with light games, hot cocoa, and a Wingspan tournament bracket.",
  },
  {
    id: "beginner-surf",
    title: "Beginner Surf Lesson",
    interest: "surfing",
    category: "outdoor",
    free: false,
    thisWeek: false,
    day: "Sat",
    date: "Dec 19",
    time: "10:00 AM",
    location: "South Point Beach · Lifeguard Tower 3",
    hostId: "isla-morgan",
    capacity: 8,
    attendees: 5,
    description: "$15 covers a soft-top and wetsuit rental. Ocean safety talk first, then whitewater.",
  },
  {
    id: "generative-music",
    title: "Generative Music Hack Night",
    interest: "music",
    category: "tech",
    free: true,
    thisWeek: false,
    day: "Mon",
    date: "Dec 14",
    time: "8:00 PM",
    location: "Music Building, Studio C",
    hostId: "diego-fernandez",
    capacity: 18,
    attendees: 9,
    description: "Patch something in SuperCollider or Strudel. No music theory required.",
  },
]

export const INITIAL_JOINED_CIRCLES = ["dawn-patrol", "sci-fi-swap"]
export const INITIAL_RSVPS = ["rust-table-wed"]
export const INITIAL_CONNECTIONS = ["isla-morgan"]
