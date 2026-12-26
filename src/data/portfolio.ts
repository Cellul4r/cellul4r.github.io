import type { Contest, Profile, Project } from '../types/portfolio'
import typingQueen from '../assets/projects/typing-vs-demon/player-queen.png'
import financeCalculator from '../assets/projects/llm-financial-advisor/calculator.svg'
import awardPhoto from '../assets/icpc/2025/award.webp'
import awardPreview from '../assets/icpc/2025/award-preview.webp'
import awardThumbnail from '../assets/icpc/2025/award-thumb.webp'
import teamPhoto from '../assets/icpc/2025/team.webp'
import teamPreview from '../assets/icpc/2025/team-preview.webp'
import teamThumbnail from '../assets/icpc/2025/team-thumb.webp'
import warmUpPhoto from '../assets/icpc/2025/warm-up.webp'
import warmUpPreview from '../assets/icpc/2025/warm-up-preview.webp'
import warmUpThumbnail from '../assets/icpc/2025/warm-up-thumb.webp'
import scoreboardPhoto from '../assets/icpc/2025/scoreboard.webp'
import scoreboardPreview from '../assets/icpc/2025/scoreboard-preview.webp'
import scoreboardThumbnail from '../assets/icpc/2025/scoreboard-thumb.webp'
import award2026Photo from '../assets/icpc/2026/award.webp'
import award2026Preview from '../assets/icpc/2026/award-preview.webp'
import award2026Thumbnail from '../assets/icpc/2026/award-thumb.webp'
import team2026Photo from '../assets/icpc/2026/team.webp'
import team2026Preview from '../assets/icpc/2026/team-preview.webp'
import team2026Thumbnail from '../assets/icpc/2026/team-thumb.webp'
import cmuTeams2026Photo from '../assets/icpc/2026/cmu-teams.webp'
import cmuTeams2026Preview from '../assets/icpc/2026/cmu-teams-preview.webp'
import cmuTeams2026Thumbnail from '../assets/icpc/2026/cmu-teams-thumb.webp'
import warmUp2026Photo from '../assets/icpc/2026/warm-up.webp'
import warmUp2026Preview from '../assets/icpc/2026/warm-up-preview.webp'
import warmUp2026Thumbnail from '../assets/icpc/2026/warm-up-thumb.webp'
import regional2025Team from '../assets/icpc/2025-bangkok-regional/team.webp'
import regional2025TeamPreview from '../assets/icpc/2025-bangkok-regional/team-preview.webp'
import regional2025TeamThumbnail from '../assets/icpc/2025-bangkok-regional/team-thumb.webp'
import regional2025Stage from '../assets/icpc/2025-bangkok-regional/cmu-stage.webp'
import regional2025StagePreview from '../assets/icpc/2025-bangkok-regional/cmu-stage-preview.webp'
import regional2025StageThumbnail from '../assets/icpc/2025-bangkok-regional/cmu-stage-thumb.webp'
import regional2025Venue from '../assets/icpc/2025-bangkok-regional/cmu-venue.webp'
import regional2025VenuePreview from '../assets/icpc/2025-bangkok-regional/cmu-venue-preview.webp'
import regional2025VenueThumbnail from '../assets/icpc/2025-bangkok-regional/cmu-venue-thumb.webp'

export const profile: Profile = {
  name: 'Theerada Siri',
  role: 'Computer Science Student',
  headline: 'Software • Cloud • Networks • Competitive Programming',
  intro: 'I enjoy building software, understanding the infrastructure behind it, and exploring computer networks. Team projects and competitive programming are how I put that curiosity into practice.',
  internship: 'I’m currently seeking internship opportunities where I can contribute to real projects, deepen my technical knowledge, and learn from experienced engineers.',
  github: 'https://github.com/Cellul4r',
  email: 'theerada.siri24@gmail.com',
  linkedin: 'https://www.linkedin.com/in/theerada-siri',
}

export const projects: Project[] = [
  {
    slug: 'noona-appointment',
    title: 'Noona Appointment',
    eyebrow: 'Registration platform',
    description: 'A registration platform for multi-session events, built so the last seat can only go to one person.',
    cardDescription: 'Create multi-session events, register for sessions, join waitlists, and claim freed seats—with transactions and row-level locking to prevent overbooking.',
    role: 'Team Lead & Full-Stack Developer',
    teamSize: 4,
    accent: 'software',
    stack: ['Vue 3', 'Tailwind CSS', 'FastAPI', 'PostgreSQL', 'SQLAlchemy', 'Docker', 'Vercel'],
    capabilities: ['Create multi-session events', 'Register or join a waitlist', 'Get notified when a seat opens; first to accept gets it', 'Manage schedules and email reminders'],
    highlights: ['Designed the system and relational data model', 'Used transactions and row-level locking to prevent overbooking', 'Modeled confirmed, waitlist, and available registration states'],
    architecture: [
      { label: 'Client', detail: 'Vue 3 interface for hosts and participants' },
      { label: 'API', detail: 'FastAPI routers → services → SQLAlchemy models' },
      { label: 'Data', detail: 'PostgreSQL with SQLAlchemy and transactional writes' },
    ],
    challenge: 'Two participants can request the final seat at nearly the same time. A simple capacity check followed by an insert leaves a race condition.',
    decision: 'Keep the capacity decision inside a database transaction and lock the relevant row so concurrent requests resolve in a consistent order.',
    contribution: 'I led system and database design, worked across the Vue and FastAPI layers, and helped implement the registration rules with the team.',
    note: 'Docker was used for a consistent containerized development environment.',
    repositoryUrl: 'https://github.com/Cellul4r/noona-appointment-web-app',
    liveUrl: 'https://noona-appointment.vercel.app/',
    liveLabel: 'Live site',
  },
  {
    slug: 'llm-financial-advisor',
    cardDecoration: { src: financeCalculator, width: 164, height: 168 },
    title: 'LLM Financial Advisor',
    eyebrow: 'Financial tools & LLM integration',
    description: 'A Streamlit application that connects Thai and English financial questions to Python tools for tax, loans, savings, and financial health.',
    cardDescription: 'Ask financial questions in Thai or English through a Streamlit chat interface, backed by Python calculators for tax, loans, savings, and financial health.',
    role: 'Developer',
    teamSize: 4,
    accent: 'cloud',
    stack: ['Python', 'Streamlit', 'LiteLLM'],
    capabilities: ['Interpret natural-language requests', 'Select an appropriate financial tool', 'Extract structured arguments', 'Return calculated results'],
    highlights: ['Implemented the Thai personal-income tax calculator and schema', 'Integrated with the team’s shared function-calling architecture', 'Created 13 Thai and English scenarios with AI-agent assistance for manual checks'],
    architecture: [
      { label: 'Interface', detail: 'Streamlit conversation and results view' },
      { label: 'Routing', detail: 'LiteLLM selects tools and extracts arguments' },
      { label: 'Execution', detail: 'Reusable ToolExecutor runs deterministic logic' },
    ],
    challenge: 'Language models are useful for interpreting intent, but financial calculations need repeatable rules and validated inputs.',
    decision: 'Expose Python functions through schemas so the model can select tools and extract arguments, then return tool results to the model for explanation. Keep calculation rules separate from the chat layer.',
    contribution: 'I primarily owned the Thai personal-income tax calculator and its schema. I created 13 Thai and English scenarios with AI-agent assistance and manually inspected function selection, arguments, and responses. The function-calling architecture and ToolExecutor were shared team work.',
    note: 'Educational team project. The live demo is currently unavailable; source code and presentation materials are public. Calculation rules and stored rates are not verified for current financial use.',
    repositoryUrl: 'https://github.com/Cellul4r/llm-financial-advisor',
  },
  {
    slug: 'typing-vs-demon',
    cardDecoration: { src: typingQueen, width: 32, height: 32 },
    title: 'Typing VS Demon',
    eyebrow: 'Java action game',
    description: 'A five-lane typing action game where players type words to defeat enemies, survive escalating waves, and collect power-ups.',
    cardDescription: 'A five-lane typing action game: defeat enemies by typing words, survive increasingly difficult waves, and collect power-ups.',
    role: 'Team Lead & Developer',
    teamSize: 5,
    accent: 'network',
    stack: ['Java', 'Object-Oriented Programming'],
    capabilities: ['Move across five lanes', 'Match typed words to enemies', 'Survive progressive waves', 'Use three power-up types'],
    highlights: ['Built reusable entity and word-object hierarchies', 'Personally implemented the Wave subsystem', 'Showcased at CMU Science Week to 60+ students'],
    architecture: [
      { label: 'Entities', detail: 'Shared behavior for enemies, items, and player objects' },
      { label: 'Words', detail: 'Typed-word matching and target behavior' },
      { label: 'Waves', detail: 'Spawning, progression, scoring, and difficulty scaling' },
    ],
    challenge: 'Enemy spawning, input matching, collisions, scoring, and difficulty all evolve together during a live game loop.',
    decision: 'Use focused object hierarchies and a dedicated Wave subsystem so progression logic stays separate from individual entity behavior.',
    contribution: 'I implemented much of the core architecture and gameplay, including the Wave subsystem. I planned a GameState redesign and delegated its implementation to a teammate.',
    repositoryUrl: 'https://github.com/Cellul4r/typing_vs_demon_game',
    liveUrl: 'https://cellul4r.github.io/typing_vs_demon_game/',
    liveLabel: 'Play game',
  },
]

export const contests: Contest[] = [
  {
    id: 'icpc-thailand-national-2026',
    isPodium: true,
    year: '2026',
    title: 'ICPC Thailand National Contest 2026',
    date: '5–6 September 2026',
    placement: 'First Runner-Up',
    rank: '2nd',
    field: 'of 61 teams',
    venue: 'Department of Computer Science, Faculty of Science, Kasetsart University, Bangkok',
    teamName: 'AnyaSpyAC',
    sourceLinks: [{ url: 'https://icpc.cs.sci.ku.ac.th/', label: 'Official contest website' }],
    highlights: [
      { label: 'Problems solved', value: '7' },
      { label: 'First to solve', value: 'Problem F' },
    ],
    photos: [
      {
        src: award2026Photo, previewSrc: award2026Preview, thumbnailSrc: award2026Thumbnail,
        width: 1800, height: 1200,
        caption: 'Receiving the First Runner-Up award',
        alt: 'Team AnyaSpyAC on stage holding the First Runner-Up and first-to-solve awards at ICPC Thailand National Contest 2026.',
      },
      {
        src: team2026Photo, previewSrc: team2026Preview, thumbnailSrc: team2026Thumbnail,
        width: 2048, height: 1536,
        caption: 'Team AnyaSpyAC at Kasetsart University',
        alt: 'Team AnyaSpyAC posing together at the CSKU sign and ICPC Thailand National Contest 2026 backdrop.',
      },
      {
        src: cmuTeams2026Photo, previewSrc: cmuTeams2026Preview, thumbnailSrc: cmuTeams2026Thumbnail,
        width: 1457, height: 1123,
        caption: 'CMU teams at ICPC Thailand 2026',
        alt: 'The Chiang Mai University teams gathered with a purple CMU flag in front of the ICPC Thailand National Contest 2026 backdrop.',
      },
      {
        src: warmUp2026Photo, previewSrc: warmUp2026Preview, thumbnailSrc: warmUp2026Thumbnail,
        width: 2048, height: 1536,
        caption: 'During the contest warm-up',
        alt: 'Three teammates at their workstation with the contest problem sheets during the warm-up at ICPC Thailand National Contest 2026.',
      },
    ],
  },
  {
    id: 'icpc-bangkok-regional-2025',
    isPodium: false,
    year: '2025',
    title: 'ICPC Bangkok Regional Contest 2025',
    date: '1–2 November 2025',
    placement: 'Regional contest',
    rank: '21st',
    field: 'of 53 teams with at least one solve',
    venue: 'Chulalongkorn University, Bangkok',
    teamName: '100%dp, caffeine addiction, You have evolved. From bulbasaur to idontduckingcare',
    sourceLinks: [
      { url: 'https://icpc.cp.eng.chula.ac.th/2025/', label: 'Official contest website' },
      { url: 'https://icpc-chula.github.io/scoreboard-archive/2025/', label: 'Official final standings' },
    ],
    highlights: [{ label: 'Problems solved', value: '5' }],
    photos: [
      {
        src: regional2025Team, previewSrc: regional2025TeamPreview, thumbnailSrc: regional2025TeamThumbnail,
        width: 2048, height: 1365,
        caption: 'Our team after the contest',
        alt: 'Three Chiang Mai University teammates holding balloons at their workstation after ICPC Bangkok Regional Contest 2025.',
      },
      {
        src: regional2025Stage, previewSrc: regional2025StagePreview, thumbnailSrc: regional2025StageThumbnail,
        width: 2048, height: 1365,
        caption: 'CMU delegation on stage',
        alt: 'The Chiang Mai University delegation gathered on stage in front of the ICPC Asia Bangkok 2025 event screen.',
      },
      {
        src: regional2025Venue, previewSrc: regional2025VenuePreview, thumbnailSrc: regional2025VenueThumbnail,
        width: 2048, height: 1365,
        caption: 'CMU teams at the contest venue',
        alt: 'The Chiang Mai University delegation posing together inside the contest hall at Chulalongkorn University.',
      },
    ],
  },
  {
    id: 'icpc-thailand-national-2025',
    isPodium: true,
    year: '2025',
    title: 'ICPC Thailand National Contest 2025',
    date: '6–7 September 2025',
    placement: 'Second Runner-Up',
    rank: '3rd',
    field: 'of 74 teams',
    venue: "School of Science, King Mongkut's Institute of Technology Ladkrabang (KMITL), Bangkok",
    teamName: 'UndefinedAC + HomuraAkemi + Intercontinental Ballistic Missile CMU',
    sourceLinks: [{ url: 'https://www.facebook.com/share/p/19dfi5mzaz/', label: 'Organizer’s award announcement' }],
    photos: [
      {
        src: awardPhoto, previewSrc: awardPreview, thumbnailSrc: awardThumbnail,
        width: 1920, height: 1280,
        caption: 'Receiving the Second Runner-Up award',
        alt: 'The CMU team on stage holding the Second Runner-Up award at ICPC Thailand National Contest 2025.',
      },
      {
        src: teamPhoto, previewSrc: teamPreview, thumbnailSrc: teamThumbnail,
        width: 1920, height: 1280,
        caption: 'Team photo at KMITL',
        alt: 'The CMU team and accompanying staff posing in front of the ICPC Thailand National Contest 2025 backdrop at KMITL.',
      },
      {
        src: warmUpPhoto, previewSrc: warmUpPreview, thumbnailSrc: warmUpThumbnail,
        width: 1920, height: 1440,
        caption: 'During the contest warm-up',
        alt: 'Three teammates sitting together at their contest workstation during the warm-up.',
      },
      {
        src: scoreboardPhoto, previewSrc: scoreboardPreview, thumbnailSrc: scoreboardThumbnail,
        width: 1920, height: 1440,
        caption: 'Final standings from our seats',
        alt: 'The final scoreboard viewed from the team seating area, with the CMU team in third place and a dinosaur-costumed presenter beside the stage.',
      },
    ],
  },
]

export const tutoringTopics: { topic: string; slideUrl?: string }[] = [
  { topic: 'Mathematics' },
  { topic: 'Binary search', slideUrl: 'https://canva.link/dtes46o06yfj4va' },
  { topic: 'Prefix sums', slideUrl: 'https://canva.link/i9i4adpr39ueyxb' },
  { topic: 'Recursion' },
  { topic: 'Dynamic programming' },
]

export const technicalAreas = [
  {
    key: 'software',
    index: '01',
    title: 'Software Engineering',
    status: 'Built & practiced',
    description: 'Full-stack applications, backend systems, data modeling, concurrency, testing, and deployment.',
    items: ['React / Vue', 'FastAPI / Fiber', 'PostgreSQL / MongoDB', 'Python / Go / Java / C++'],
  },
  {
    key: 'cloud',
    index: '02',
    title: 'Cloud & Infrastructure',
    status: 'Currently exploring',
    description: 'Learning how applications are packaged, deployed, observed, and operated—with a current focus on Microsoft Azure.',
    items: ['Azure fundamentals', 'Docker', 'Compute & storage', 'Identity / CI/CD'],
  },
  {
    key: 'network',
    index: '03',
    title: 'Network Engineering',
    status: 'Fundamentals & labs',
    description: 'Studying the protocols and design decisions that let systems communicate reliably.',
    items: ['TCP/IP', 'IPv4 / IPv6', 'VLANs & switching', 'Routing & troubleshooting'],
  },
] as const
