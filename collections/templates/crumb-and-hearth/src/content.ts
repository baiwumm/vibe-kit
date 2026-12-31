// Crumb & Hearth — single source of truth for every label, person, question, answer,
// guideline, metric, and diagram definition. All people and metrics are fictional.

export const brand = {
  name: 'Crumb & Hearth',
  slug: 'crumb-and-hearth',
  communityFocus: 'sourdough baking',
  audience: 'home bread bakers',
  tagline: 'Practical baking answers from people who test the dough.',
  featuredTopicName: 'Country loaves',
  pageTitle: 'Crumb & Hearth · sourdough baking answers',
  pageDescription:
    'A fictional sourdough baking knowledge community for home bread bakers, with long-form tested answers, topic follows, a local Markdown editor, and demo reputation.',
  storageKey: 'crumb-and-hearth:v1:community',
  baselinePoints: 240,
  trustedGuidePoints: 500,
  anchorPoints: 1500,
  localPublishPoints: 5,
  minAnswerWords: 40,
  guestName: 'Guest contributor',
  feedEyebrow: 'THE CRUMB & HEARTH COMMUNITY',
  feedHeading: 'Trending in sourdough baking',
  searchPlaceholder: 'Search sourdough baking questions',
  disclosure: 'Sample community content',
  topicMetricsCaption: 'Sample topic metrics',
  demoDataNote: 'Reputation figures and activity counts are fictional demo data.',
} as const

export type BadgeId = 'new-voice' | 'helpful-hand' | 'trusted-guide' | 'community-anchor'

export interface BadgeLevel {
  id: BadgeId
  name: string
  threshold: number
  description: string
  emblem: 'square' | 'overlap-squares' | 'compass-star' | 'rings'
}

export const badges: BadgeLevel[] = [
  {
    id: 'new-voice',
    name: 'New Voice',
    threshold: 0,
    description: 'A new member sharing a first observation, question, or honest bake report.',
    emblem: 'square',
  },
  {
    id: 'helpful-hand',
    name: 'Helpful Hand',
    threshold: 100,
    description: 'A contributor whose practical notes other bakers return to and build on.',
    emblem: 'overlap-squares',
  },
  {
    id: 'trusted-guide',
    name: 'Trusted Guide',
    threshold: 500,
    description: 'A steady voice known for naming test conditions and explaining trade-offs.',
    emblem: 'compass-star',
  },
  {
    id: 'community-anchor',
    name: 'Community Anchor',
    threshold: 1500,
    description: 'A long-standing guide whose careful comparisons anchor whole topics.',
    emblem: 'rings',
  },
]

export type ContributorId =
  'maren' | 'dev' | 'jonas' | 'sofia' | 'amina' | 'callum' | 'nora' | 'elias' | 'guest'

export interface PortraitSpec {
  background: string
  skin: string
  hairColor: string
  hairStyle:
    'short-crop' | 'side-part' | 'bun' | 'curls' | 'bob' | 'braids' | 'swept' | 'wave' | 'guest'
  topColor: string
  collarColor: string
  accent?: 'glasses' | 'apron' | 'earring' | 'beard' | 'freckles' | 'scarf'
}

export interface Contributor {
  id: ContributorId
  name: string
  specialty: string
  badgeId: BadgeId
  points: number
  bio: string
  frequentTopicIds: string[]
  portrait: PortraitSpec
}

export const contributors: Contributor[] = [
  {
    id: 'maren',
    name: 'Maren Lindqvist',
    specialty: 'Country-loaf and starter mentor',
    badgeId: 'trusted-guide',
    points: 1840,
    bio: 'Maren bakes a country loaf four mornings a week and tracks starter peaks by height in a marked jar before she trusts the clock.',
    frequentTopicIds: ['country-loaves', 'starters-levain', 'crumb-fermentation'],
    portrait: {
      background: '#DDE8D8',
      skin: '#E8BFA3',
      hairColor: '#6B4A2F',
      hairStyle: 'bun',
      topColor: '#234B3A',
      collarColor: '#FFFDF8',
      accent: 'apron',
    },
  },
  {
    id: 'dev',
    name: 'Dev Raman',
    specialty: 'Flour and fermentation researcher',
    badgeId: 'community-anchor',
    points: 2460,
    bio: 'Dev mills small batches of heritage wheat in a tabletop mill and compares water absorption by weighing dough rather than guessing by feel.',
    frequentTopicIds: ['flour-hydration', 'crumb-fermentation', 'country-loaves'],
    portrait: {
      background: '#E8D9B5',
      skin: '#A96F4B',
      hairColor: '#231D18',
      hairStyle: 'short-crop',
      topColor: '#2E4A5E',
      collarColor: '#E8E2D5',
      accent: 'glasses',
    },
  },
  {
    id: 'jonas',
    name: 'Jonas Weber',
    specialty: 'Schedules and cold-retard tinkerer',
    badgeId: 'trusted-guide',
    points: 620,
    bio: 'Jonas fits long fermentations around rotating shifts and cares more about repeatable dough cues than strict clock times.',
    frequentTopicIds: ['crumb-fermentation', 'starters-levain', 'country-loaves'],
    portrait: {
      background: '#F4DDD4',
      skin: '#F0CCB2',
      hairColor: '#3D2A1F',
      hairStyle: 'side-part',
      topColor: '#8C4B32',
      collarColor: '#F3F0E8',
      accent: 'beard',
    },
  },
  {
    id: 'sofia',
    name: 'Sofia Bell',
    specialty: 'Home-oven heat and rye baker',
    badgeId: 'trusted-guide',
    points: 1120,
    bio: 'Sofia bakes in a small electric oven with a baking stone and a steel tray, testing heat traps with a probe thermometer and a notebook.',
    frequentTopicIds: ['oven-steam-crust', 'country-loaves', 'crumb-fermentation'],
    portrait: {
      background: '#D5E2EC',
      skin: '#D9A585',
      hairColor: '#2C211B',
      hairStyle: 'bob',
      topColor: '#B84A32',
      collarColor: '#FFFDF8',
      accent: 'earring',
    },
  },
  {
    id: 'amina',
    name: 'Amina Diallo',
    specialty: 'Whole-grain and sourdough rye specialist',
    badgeId: 'community-anchor',
    points: 1920,
    bio: 'Amina bakes mostly whole-wheat and rye loaves through long winters and keeps a detailed notebook of scalds, soaks, and crumb texture.',
    frequentTopicIds: ['flour-hydration', 'crumb-fermentation', 'starters-levain'],
    portrait: {
      background: '#DDE8D8',
      skin: '#6E442D',
      hairColor: '#1E1916',
      hairStyle: 'curls',
      topColor: '#234B3A',
      collarColor: '#DDE8D8',
      accent: 'earring',
    },
  },
  {
    id: 'callum',
    name: 'Callum Reed',
    specialty: 'Shaping and scoring coach',
    badgeId: 'helpful-hand',
    points: 285,
    bio: 'Callum practices bâtards on wet doughs and argues that dough tension before the cut matters more than an expensive blade.',
    frequentTopicIds: ['shaping-scoring', 'country-loaves', 'crumb-fermentation'],
    portrait: {
      background: '#E8D9B5',
      skin: '#ECC3A5',
      hairColor: '#8A5A2B',
      hairStyle: 'swept',
      topColor: '#344E41',
      collarColor: '#F3F0E8',
      accent: 'freckles',
    },
  },
  {
    id: 'nora',
    name: 'Nora Vasquez',
    specialty: 'Discard flatbread and small-oven baker',
    badgeId: 'helpful-hand',
    points: 210,
    bio: 'Nora turns extra levain into crisp skillet flatbreads in a small apartment kitchen where oven space is the main constraint.',
    frequentTopicIds: ['oven-steam-crust', 'starters-levain', 'shaping-scoring'],
    portrait: {
      background: '#F4DDD4',
      skin: '#C98E6B',
      hairColor: '#241A14',
      hairStyle: 'braids',
      topColor: '#B87333',
      collarColor: '#FFFDF8',
      accent: 'scarf',
    },
  },
  {
    id: 'elias',
    name: 'Elias Tan',
    specialty: 'First-loaf troubleshooting',
    badgeId: 'helpful-hand',
    points: 135,
    bio: 'Elias learned sourdough in a rented flat with one stockpot, an oven thermometer, and a shelf of loaves that taught him what not to rush.',
    frequentTopicIds: ['crumb-fermentation', 'oven-steam-crust', 'starters-levain'],
    portrait: {
      background: '#D5E2EC',
      skin: '#D2A27E',
      hairColor: '#1F1B18',
      hairStyle: 'wave',
      topColor: '#46637A',
      collarColor: '#F3F0E8',
      accent: 'glasses',
    },
  },
  {
    id: 'guest',
    name: 'Guest contributor',
    specialty: 'Local demo profile',
    badgeId: 'helpful-hand',
    points: 240,
    bio: 'Your local demo profile. Answers and points stay only in this browser.',
    frequentTopicIds: ['country-loaves', 'starters-levain', 'crumb-fermentation'],
    portrait: {
      background: '#DDE8D8',
      skin: '#E5BFA6',
      hairColor: '#3C3026',
      hairStyle: 'guest',
      topColor: '#234B3A',
      collarColor: '#FFFDF8',
    },
  },
]

export interface Topic {
  id: string
  name: string
  description: string
  questionCount: number
  followerCount: number
  hostIds: ContributorId[]
  guidance: string
  relatedTopicIds: string[]
  emblemSeed: number
}

export const topics: Topic[] = [
  {
    id: 'country-loaves',
    name: 'Country loaves',
    description:
      'Crust, crumb, and structure for everyday sourdough boules and bâtards baked at home.',
    questionCount: 42,
    followerCount: 318,
    hostIds: ['maren', 'jonas'],
    guidance:
      'Good questions include your flour blend, dough temperature, room temperature, levain ratio, and what you have already tried.',
    relatedTopicIds: ['starters-levain', 'flour-hydration', 'oven-steam-crust'],
    emblemSeed: 3,
  },
  {
    id: 'starters-levain',
    name: 'Starters & levain',
    description:
      'Feeding ratios, rise curves, and keeping a levain predictable in a changing kitchen.',
    questionCount: 36,
    followerCount: 274,
    hostIds: ['maren', 'sofia'],
    guidance:
      'Good questions include feeding ratio, flour mix, hydration, water temperature, room temperature, and hours from feeding to peak.',
    relatedTopicIds: ['country-loaves', 'crumb-fermentation', 'flour-hydration'],
    emblemSeed: 5,
  },
  {
    id: 'crumb-fermentation',
    name: 'Crumb & fermentation',
    description: 'Bulk fermentation, cold retards, and proof cues for an open, custardy crumb.',
    questionCount: 28,
    followerCount: 229,
    hostIds: ['dev', 'jonas'],
    guidance:
      'Good questions include dough temperature after mixing, container shape, inoculation percentage, and how the dough looks and feels.',
    relatedTopicIds: ['starters-levain', 'flour-hydration', 'country-loaves'],
    emblemSeed: 7,
  },
  {
    id: 'flour-hydration',
    name: 'Flour & hydration',
    description:
      'Whole grains, water absorption, autolyse, and dough strength across different flours.',
    questionCount: 19,
    followerCount: 186,
    hostIds: ['dev', 'amina'],
    guidance:
      'Good questions include flour protein and ash or extraction rate, freshly milled versus aged flour, hydration percentage, and mixing method.',
    relatedTopicIds: ['country-loaves', 'shaping-scoring', 'crumb-fermentation'],
    emblemSeed: 11,
  },
  {
    id: 'oven-steam-crust',
    name: 'Oven steam & crust',
    description:
      'Dutch ovens, baking stones, steam traps, and deep caramelized crusts without scorching.',
    questionCount: 24,
    followerCount: 207,
    hostIds: ['sofia', 'nora'],
    guidance:
      'Good questions include oven type, vessel material and thickness, preheat temperature, baking temperature, and where the loaf sits.',
    relatedTopicIds: ['country-loaves', 'shaping-scoring', 'crumb-fermentation'],
    emblemSeed: 13,
  },
  {
    id: 'shaping-scoring',
    name: 'Shaping & scoring',
    description:
      'Surface tension, banneton prep, clean scoring cuts, and confident oven spring.',
    questionCount: 31,
    followerCount: 194,
    hostIds: ['callum', 'maren'],
    guidance:
      'Good questions include dough hydration, proofing vessel, flour dusting method, blade type, scoring angle, and cut depth.',
    relatedTopicIds: ['country-loaves', 'flour-hydration', 'oven-steam-crust'],
    emblemSeed: 17,
  },
]

export type AnswerBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'subheading'; text: string }
  | { type: 'list'; style: 'bullet' | 'number'; items: string[] }
  | { type: 'quote'; text: string }

export interface Answer {
  id: string
  authorId: ContributorId
  votes: number
  blocks: AnswerBlock[]
}

export type DiagramKind =
  | 'rise-curve'
  | 'hydration-bars'
  | 'crust-heat'
  | 'feed-ratios'
  | 'loaf-shapes'
  | 'scoring-angle'
  | 'retard-timeline'
  | 'crumb-zones'

export interface DiagramSpec {
  kind: DiagramKind
  title: string
  caption: string
  markers: string[]
  values: number[]
}

export interface Question {
  slug: string
  title: string
  excerpt: string
  body: string
  topicIds: string[]
  votes: number
  reads: number
  askedBy: string
  askerDetail: string
  featured?: boolean
  answers: Answer[]
  relatedSlugs: string[]
  sampleDraft: string
  diagram: DiagramSpec
  editorialNote?: string
}

export const feedFilters = [
  { id: 'trending', label: 'Trending' },
  { id: 'newest', label: 'Newest' },
  { id: 'unanswered', label: 'Unanswered' },
] as const

export type FeedFilterId = (typeof feedFilters)[number]['id']

export const topicTabs = [
  { id: 'top', label: 'Top questions' },
  { id: 'unanswered', label: 'Unanswered' },
  { id: 'all', label: 'All questions' },
] as const

export type TopicTabId = (typeof topicTabs)[number]['id']

export const answerGuidelines = [
  'Name the dough and kitchen you tested',
  'Explain the trade-off, not only the rule',
  'Leave room for a different starter or oven',
] as const

export const editorChecklist = [
  'Name your flour, dough temperature, and starter ratio',
  'Explain what you would try first',
  'Say when a different starter or oven changes the advice',
] as const

export const communityStandards = [
  {
    number: '01',
    title: 'Start with the conditions',
    body: 'Flour strength, dough temperature, starter ratio, and oven type change the advice; put yours near the top.',
  },
  {
    number: '02',
    title: 'Separate observation from guesswork',
    body: 'Share what you measured — dough temperature, percentage rise, crumb texture — and say plainly when you are inferring.',
  },
  {
    number: '03',
    title: 'Offer a next step, not a universal rule',
    body: 'Recommend one controlled change to try first and explain the trade-off, respecting different flours, schedules, and kitchens.',
  },
  {
    number: '04',
    title: 'Keep people and kitchens safe',
    body: 'Respect heavy hot cast iron, escaping steam, sharp scoring blades, and discarding any starter that shows mould or pink streaks.',
  },
] as const

export const pointRules = [
  {
    contribution: 'Publish a complete answer',
    value: 'Adds experience others can evaluate',
    points: 5,
    local: true,
  },
  {
    contribution: 'Receive an upvote on an answer',
    value: 'A reader found the answer useful',
    points: 10,
    local: false,
  },
  {
    contribution: 'Receive a topic-host commendation',
    value: 'A host marked an especially careful explanation',
    points: 25,
    local: false,
  },
] as const

export const uiCopy = {
  navFeed: 'Feed',
  navTopics: 'Topics',
  navReputation: 'Reputation',
  writeAnswer: 'Write an answer',
  communityMenu: 'Community menu',
  aboutDemo: 'About this demo',
  resetDemo: 'Reset local demo',
  topicsHeading: 'Topics',
  localProfile: 'Your local profile',
  localProfileSuffix: 'demo reputation points',
  howReputationWorks: 'How reputation works',
  pointsToTrustedGuide: (remaining: number) =>
    remaining > 0 ? `${remaining} points to Trusted Guide` : 'Trusted Guide reached locally',
  trustedGuides: 'Trusted guides',
  betterAnswer: 'A better answer includes',
  readStandards: 'Read the community standards',
  contributors: 'Contributors',
  close: 'Close',
  menu: 'Menu',
  search: 'Search',
  readAnswers: (count: number) => (count === 1 ? 'Read 1 answer' : `Read ${count} answers`),
  answersCount: (count: number) => (count === 1 ? '1 answer' : `${count} answers`),
  sampleReads: (reads: number) => `${formatCompact(reads)} sample reads`,
  sampleAnswers: (count: number) => `${count} sample answers`,
  writeFirstAnswer: 'Write the first answer',
  localAnswer: 'Local answer',
  openQuestion: 'Open question',
  backToQuestions: 'Back to questions',
  answersHeading: 'Answers',
  mostHelpful: 'Most helpful',
  originalOrder: 'Original order',
  collapseAnswer: 'Collapse answer',
  expandAnswer: 'Expand answer',
  answerBy: (name: string) => `Answer by ${name}`,
  votedLabel: 'Remove local upvote',
  upvoteLabel: 'Upvote',
  answeredBy: (name: string) => `Answered by ${name}`,
  demoPoints: (points: number) => `${points.toLocaleString('en-US')} demo points`,
  pointsSuffix: 'points',
  frequentlyAnswersIn: 'Frequently answers in',
  whyThisBadge: 'Why this badge',
  keepReading: 'Keep reading',
  closingTitle: 'Have experience with a similar setup?',
  closingBody: 'Add the conditions you tested, what changed, and what you would try next.',
  writeYourAnswer: 'Write your answer',
  publishedOnDevice: 'Published on this device',
  writeFirstClosing: 'Share the first answer',
  followTopic: 'Follow topic',
  following: 'Following',
  sampleQuestions: (count: number) => `${count} sample questions`,
  sampleFollowers: (count: number) => `${count} sample followers`,
  aboutTopic: 'About this topic',
  topicHosts: 'Topic hosts',
  relatedTopics: 'Related topics',
  howBadgesWork: 'How badges and reputation work',
  emptyUnansweredTopic: 'No unanswered questions in this topic',
  showAllQuestions: 'All questions',
  emptySearch: (query: string) => `No questions match “${query}” yet`,
  clearSearch: 'Clear search',
  emptyFilter: 'No questions in this view right now',
  answerPlaceholder:
    'Describe your dough, your kitchen conditions, what you tried, and what changed',
  yourAnswer: 'Your answer',
  preview: 'Preview',
  writeTab: 'Write',
  previewTab: 'Preview',
  clearDraft: 'Clear draft',
  publishAnswer: 'Publish answer',
  publishConfirmTitle: 'Publish this answer?',
  publishConfirmBody:
    'It will be published only in this browser as a local demo answer and adds 5 local demo points.',
  returnToQuestion: 'Return to question',
  draftSaved: 'Draft saved on this device',
  draftSample: 'Sample draft',
  draftSessionOnly: 'Draft is kept for this session',
  draftSaving: 'Saving draft…',
  makeUseful: 'Make the answer useful',
  answeringAs: 'Answering as Guest contributor · demo profile',
  draftDisclosure: 'Your draft and published answer stay on this device.',
  wordCount: (count: number, minimum: number) =>
    count >= minimum
      ? `${count} words · ready to publish`
      : `${count} / ${minimum} words minimum`,
  minWordsError: (count: number, minimum: number) =>
    `Your answer currently has ${count} words. Add ${minimum - count} more specific words about what you observed or tried before publishing.`,
  clearDraftTitle: 'Clear this draft?',
  clearDraftBody:
    'This removes the saved draft for this question on this device only. Your published answers and upvotes are not affected.',
  resetTitle: 'Reset local demo data?',
  resetBody:
    'This clears your upvotes, collapsed answers, followed topics, saved drafts, locally published answers, and local reputation adjustments in this browser.',
  confirmReset: 'Reset demo data',
  cancel: 'Cancel',
  aboutBody1:
    'Crumb & Hearth is an original demo knowledge community for home sourdough bakers. Every contributor name, portrait, question, answer, vote, follower count, and reputation history is fictional sample content.',
  aboutBody2:
    'There are no accounts, servers, or external APIs. Upvotes, topic follows, drafts, published answers, and local reputation adjustments stay in this browser’s local storage and never reach other people.',
  standardsTitle: 'A useful answer leaves a clear trail.',
  reputationTitle: 'Reputation marks useful participation.',
  reputationIntro:
    'Badges help readers understand a contributor’s sample history; they are not credentials or a measure of personal worth.',
  reputationHeroNote:
    'Publishing an answer on this device adds 5 local demo points. Contributor totals here are fictional sample values, and everything you change stays in this browser only.',
  illustrativeRules: 'Illustrative community rules',
  votingPanelTitle: 'Voting and collapsing',
  votingPanelBody:
    'An upvote is a local signal in this demo: toggling it changes the displayed count by one and remembers your choice in this browser. Collapsing an answer only changes your own reading view and keeps the author row available to expand.',
  exploreQuestions: 'Explore the questions',
  contributionTableHeaders: {
    contribution: 'Contribution',
    value: 'Reader value',
    points: 'Sample points',
  },
  emptyTopicGeneral: 'No questions match this tab yet.',
  localDraftRemoved: 'Draft cleared for this question',
  publishedToast: 'Answer published on this device · +5 demo reputation',
  resetToast: 'Local demo data reset',
} as const

export const formattingExamples = {
  bold: 'key observation',
  italic: 'gentle handling',
  linkText: 'baker’s percentage reference',
  linkUrl: 'https://example.com/bakers-percentages',
  bullet: 'Dough temperature after mixing',
  numbered: 'Compare three bakes changing one variable',
  quote: 'Structure matters more than a single clock time.',
  code: '78% hydration',
  clearDraftConfirmLabel: 'Clear draft',
} as const

export function formatCompact(value: number): string {
  if (value >= 1000) {
    const rounded = Math.round(value / 100) / 10
    return `${Number.isInteger(rounded) ? rounded.toFixed(0) : rounded}k`
  }
  return String(value)
}

export function badgeById(id: BadgeId): BadgeLevel {
  return badges.find((badge) => badge.id === id) ?? badges[0]
}

export function contributorById(id: ContributorId | string): Contributor {
  return contributors.find((person) => person.id === id) ?? contributors[0]
}

export function topicById(id: string): Topic {
  return topics.find((topic) => topic.id === id) ?? topics[0]
}

export const questions: Question[] = [
  {
    slug: 'gummy-country-crumb',
    title: 'Why is my country loaf gummy inside even when the crust is dark?',
    excerpt:
      'A deep mahogany crust can still slice gummy inside. I bake in a preheated Dutch oven at 250°C; am I underproofing, not baking long enough, or cutting too soon?',
    body: 'I bake a weekly country loaf with 80% bread flour and 20% stone-milled whole wheat, 75% hydration, and 20% levain. My kitchen sits around 21°C, and I usually end bulk fermentation when the dough has risen by about half and looks domed. I bake in a cast-iron Dutch oven for 20 minutes lid on at 250°C, then 22 minutes lid off at 230°C. The crust turns deeply browned with good blisters and sounds hollow when tapped, yet the centre slices gummy and clumps on the knife. Should I change bulk fermentation, oven time, loaf weight, or cooling before touching the hydration?',
    topicIds: ['country-loaves', 'crumb-fermentation'],
    votes: 184,
    reads: 1820,
    askedBy: 'Hannah Cole',
    askerDetail: 'Home baker · 80/20 white and whole-wheat blend',
    featured: true,
    relatedSlugs: [
      'whole-wheat-sticky-hydration',
      'pale-soft-crust-steam',
      'cool-kitchen-bulk-cues',
    ],
    sampleDraft:
      'I would separate cooling and fermentation before changing hydration. A 900 g loaf at 75% hydration keeps steaming inside for at least three hours after it leaves the oven, so I weigh and cool on a wire rack until the crumb is below 35°C before cutting. If the crumb is still gummy on a fully cooled loaf, I check dough temperature at the end of bulk and aim for at least 60% rise in a straight-sided container rather than 50% by eye.',
    diagram: {
      kind: 'rise-curve',
      title: 'Bulk fermentation rise field note',
      caption: 'Straight-sided container test · 78% dough temperature',
      markers: ['0%', '25%', '50%', '60%'],
      values: [0, 12, 28, 44, 53, 58, 61, 62],
    },
    answers: [
      {
        id: 'gummy-maren',
        authorId: 'maren',
        votes: 248,
        blocks: [
          {
            type: 'paragraph',
            text: 'A dark crust with a gummy centre usually points to fermentation strength, internal temperature, or slicing time rather than the oven being too hot. Blistering tells you the surface dried and caramelized well; it tells you almost nothing about how much starch gelatinized in the middle of the loaf.',
          },
          { type: 'subheading', text: 'Check the whole setup' },
          {
            type: 'paragraph',
            text: 'A 75% hydration dough with 20% whole wheat can carry a lot of water once fully fermented, because weakened gluten holds water loosely instead of structuring steam. In a straight-sided container with a piece of masking tape at dough level, 50% rise is often short of where I want a country loaf to finish. For your flour blend I would look for roughly 60–65% rise, a domed top that just begins to flatten at the edges, and bubbles visible through the side of the tub. Weigh one shaped loaf and compare the weight before baking with a loaf from a batch you know was good: under-fermented dough often loses less weight in the oven.',
          },
          { type: 'subheading', text: 'Before changing the bake' },
          {
            type: 'list',
            style: 'number',
            items: [
              'Measure internal crumb temperature with an instant-read probe through the base of the loaf right out of the oven; I look for 99–100°C rather than judging by tapping.',
              'Cool on a wire rack with air underneath for at least three hours, and four hours if the loaf weighs more than 950 g. Cutting at one hour traps steam inside the crumb.',
              'If the loaf browns deeply before reaching temperature on your next bake, drop the lid-off stage to 215°C and extend it by eight minutes rather than lowering the initial Dutch oven preheat.',
            ],
          },
          { type: 'subheading', text: 'What I would change first' },
          {
            type: 'paragraph',
            text: 'Push bulk slightly further by one controlled step and hold everything else constant. I would not add flour, reduce water, or lengthen both bulk and final proof at the same time, because then you cannot tell which change fixed the gumminess. If your dough sits at 21°C in the room but drops to 24°C inside after cold autolyse water, check actual dough temperature with a thermometer; a three-degree difference can add forty minutes to bulk. Also avoid adding extra whole wheat to absorb the moisture — whole wheat ferments faster and can make the crumb even softer if bulk is still short.',
          },
          {
            type: 'quote',
            text: 'A dark crust tells you about the oven’s surface heat, not about the centre of the crumb.',
          },
        ],
      },
      {
        id: 'gummy-jonas',
        authorId: 'jonas',
        votes: 96,
        blocks: [
          {
            type: 'paragraph',
            text: 'The most useful habit I borrowed from bakery production is treating bulk fermentation as a temperature-and-rise curve instead of a clock. I bake around shift work, so I need observations that still make sense when a bake runs late.',
          },
          { type: 'subheading', text: 'Make a simple rise log' },
          {
            type: 'paragraph',
            text: 'You do not need special equipment. A straight-sided plastic tub, a ruler, and a small notebook turn one weekend bake into repeatable data. Mark the initial dough height in millimetres right after mixing and shaping the bulk mass into a smooth ball so the top does not stick in peaks.',
          },
          {
            type: 'list',
            style: 'number',
            items: [
              'Record dough temperature and height every 30 minutes from the end of mixing until shaping, noting both the room thermometer reading and the dough itself. Dough often runs warmer than the room for the first hour because of mixing friction.',
              'Record the percentage increase from initial height alongside what the dough looks like: domed edge, side bubbles, or a flat glossy surface that wobbles like set custard.',
              'Compare three bakes at 50%, 60%, and 70% rise while keeping final proof time, shaping tension, and oven schedule identical, then slice every loaf after the same three-and-a-half-hour cooling window.',
            ],
          },
          {
            type: 'paragraph',
            text: 'One reminder about your environment: nearby heat sources change readings dramatically. A dough tub sitting on a dishwasher or beside an oven vent can run 3–4°C warmer than the middle of the counter, so bulk finishes early there while the rest of the kitchen feels cool. Conversely, a granite worktop pulls warmth out of the bottom of a thin plastic tub. I slide a folded tea towel under the tub when my counter is cold, and I never place it directly on a warm appliance. After three logged bakes you will have your own rise target for your flour, not someone else’s clock time.',
          },
        ],
      },
      {
        id: 'gummy-dev',
        authorId: 'dev',
        votes: 71,
        blocks: [
          {
            type: 'paragraph',
            text: 'Three different mechanisms get blamed for a gummy crumb, and they look similar on the cutting board. Separating enzyme activity, fermentation structure, and heat transfer keeps you from fixing the wrong one.',
          },
          { type: 'subheading', text: 'Three causes worth distinguishing' },
          {
            type: 'paragraph',
            text: 'Under-fermentation leaves too much simple sugar available for early oven spring and not enough acid to slow amylase activity, so starch gelatinizes into a weak gel that collapses as steam escapes. Over-fermentation is the opposite trap: gluten has already been digested by proteases, so the dough cannot hold expanding gas, bakes up dense and moist, and also gums on the knife. Slicing warm is mechanical — gelatinized starch has not retrograded into a sliceable crumb structure yet, regardless of how well the loaf baked.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Under-proofed crumb is gummy mainly in a tight band near the base and under the top crust, with large tunnels just below the crown.',
              'Over-proofed crumb is uniformly tight, slightly sour, and often pale inside with a thick, leathery bottom crust.',
              'A properly baked but warm-cut loaf springs back moist under your thumb and firms up noticeably by the next morning.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If you suspect acid load or flour enzyme activity, measure levain ripeness rather than feeding by schedule alone. A levain used four hours past peak brings more acetic acid and fewer active yeast cells into the mix, which slows gas production during bulk without looking obviously weak in the jar. I keep my levain peak window to roughly one hour either side at 24°C. When you test a fix, change one variable by a modest step — for example, nudging final dough temperature from 24°C to 26°C — rather than doubling levain and cutting bulk time simultaneously.',
          },
        ],
      },
      {
        id: 'gummy-callum',
        authorId: 'callum',
        votes: 32,
        blocks: [
          {
            type: 'paragraph',
            text: 'Shaping rarely causes a wet centre on its own, but weak surface tension changes how heat and steam leave the loaf. I see this often when bakers chase a tight boule and end up tearing the outer skin or degassing the dough aggressively on the counter.',
          },
          {
            type: 'paragraph',
            text: 'Watch what happens to your dough during the final shape. If you fold and drag a very slack, over-extended dough across an unfloured section of counter three or four times, you squeeze out some of the gas produced during bulk and tighten the outer skin around a compromised interior. The loaf then rises vertically from residual yeast activity, forms a dark crust over a large early spring, and leaves a compressed layer of dough right above the base.',
          },
          {
            type: 'subheading',
            text: 'Keep shaping gentle and measurable',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Use a light dusting of rice flour on the counter and two decisive folds — a letter fold followed by rounding — instead of repeated tightening passes.',
              'Rest the pre-shape for 20 minutes covered so the gluten relaxes; a dough that fights back during final shape was not ready to be rounded.',
              'Place the shaped loaf seam-side up in a well-floured banneton so the smooth outer skin becomes the baking surface.',
            ],
          },
          {
            type: 'paragraph',
            text: 'I would also check how the loaf leaves the oven. Dropping a 900 g boule straight onto a wooden cutting board or a plate traps steam under the bottom, softening the base crust and sending moisture back into the crumb. A wire cooling rack lifts the loaf enough for air to circulate underneath. If your base is already dark and thick, move the Dutch oven to a higher oven rack for the lid-off phase so top heat carries more of the final browning.',
          },
        ],
      },
      {
        id: 'gummy-sofia',
        authorId: 'sofia',
        votes: 24,
        blocks: [
          {
            type: 'paragraph',
            text: 'Your bake schedule — 20 minutes lid on at 250°C followed by 22 minutes lid off at 230°C — is a reasonable starting point for a small loaf, but for a 950 g country loaf it leaves less drying time than most home ovens need. The culprit is often not that the oven is broken, but that lid-off time stops right when the surface colour looks tempting rather than when the crust has finished drying.',
          },
          { type: 'subheading', text: 'Test with temperature, not colour alone' },
          {
            type: 'paragraph',
            text: 'Buy or borrow an inexpensive instant-read digital thermometer and measure through the bottom of the loaf right after you pull the Dutch oven out, so the puncture sits underneath where the cooling rack will hide it. In my oven, a 950 g loaf pulled at 96°C looks beautifully browned and sounds hollow when tapped, yet slices damp. Pulled at 99.5°C with six extra minutes lid off, the same dough slices cleanly.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Preheat the empty Dutch oven for at least 45 minutes so the cast iron is genuinely saturated with heat, not just warm on the surface.',
              'Bake the lid-off phase on a lower middle rack if the top scorches before the interior finishes cooking, and protect with a loose foil tent only in the final five minutes if needed.',
              'If you bake two loaves back to back, let the second dough bulk finish while the oven reheats for a full 30 minutes after the first bake.',
            ],
          },
          {
            type: 'paragraph',
            text: 'One honest limitation of crumb probes: pushing a probe repeatedly through the same spot leaves small channels that fill with moisture, so make one clean insertion through the bottom centre. Combine that number with your three-hour minimum cooling window before changing flour hydration. In my notebook, oven time and cooling accounted for more gummy loaves than hydration percentage ever did.',
          },
        ],
      },
      {
        id: 'gummy-amina',
        authorId: 'amina',
        votes: 19,
        blocks: [
          {
            type: 'paragraph',
            text: 'Since your blend includes 20% stone-milled whole wheat, I would look closely at how fresh that whole wheat is and how it was milled. Freshly milled flour has very active enzymes and absorbs water more slowly at first; older whole wheat from a bin that has sat open for months can behave weaker and release water into the crumb during baking.',
          },
          {
            type: 'paragraph',
            text: 'Also check water hardness if you moved house or recently changed filters. Very soft water gives weaker dough strength because there are fewer minerals to help gluten tighten, while very hard water can slow levain activity. You do not need a water report to start — simply try one bake with bottled spring water and compare crumb structure and bulk timing.',
          },
          { type: 'subheading', text: 'A small side-by-side test' },
          {
            type: 'list',
            style: 'number',
            items: [
              'Divide one batch of dough in half right after mixing so both halves share identical flour, water, and levain conditions.',
              'Give half A 50% rise before shaping and half B 62% rise, keeping final proof and bake identical for both.',
              'Bake both in identical preheated vessels or one after the other at the exact same vessel temperature, cool for four hours, and slice side by side.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Splitting one batch removes flour batch variation and levain feed differences in a single afternoon, which is why I recommend it to bakers chasing a subtle crumb flaw. The half with the extra fermentation almost always shows a more open, custardy crumb that holds together under the knife. Once you see that difference with your own eyes, it becomes much easier to trust volume cues over the clock.',
          },
        ],
      },
    ],
  },
  {
    slug: 'whole-wheat-sticky-hydration',
    title: 'Why does whole-wheat dough feel soupy at 78% hydration?',
    excerpt:
      'I switched from bread flour to 50% freshly milled whole wheat at the same 78% hydration and the dough turned slack and soupy after two hours. Should I cut water back immediately or change how I autolyse?',
    body: 'I normally bake with strong white bread flour at 78% hydration and the dough feels extensible but manageable. Last weekend I swapped half the white flour for freshly milled whole wheat and kept 78% water, 20% levain, and 2% salt. After a one-hour autolyse without salt, the dough felt sticky and loose, spread on the counter during folds, and barely held a round shape. Is whole wheat supposed to need less water than white flour, or am I mixing and resting it wrong?',
    topicIds: ['flour-hydration', 'country-loaves'],
    votes: 96,
    reads: 1240,
    askedBy: 'Marcus Bell',
    askerDetail: 'Bakes twice a week · home stone mill',
    relatedSlugs: ['rye-autolyse-water', 'gummy-country-crumb', 'dough-spreads-after-scoring'],
    sampleDraft:
      'Freshly milled whole wheat often needs time rather than less water on the very first fold. Bran particles absorb water slowly and also cut gluten strands if left unhydrated. I would hold back 5% of the water during the initial mix, add it after 20 minutes of rest, and give the dough a short bassinage rest before judging strength.',
    diagram: {
      kind: 'hydration-bars',
      title: 'Water absorption by flour blend',
      caption: 'Relative dough feel at 75% hydration after 1 hour rest',
      markers: ['White 80%', '50/50 blend', '100% whole'],
      values: [82, 64, 48],
    },
    answers: [
      {
        id: 'ww-dev',
        authorId: 'dev',
        votes: 176,
        blocks: [
          {
            type: 'paragraph',
            text: 'Freshly milled whole wheat behaves in a counterintuitive way: its bran wants to absorb more water over time, yet for the first ninety minutes it makes the dough feel slacker and wetter than refined flour. Two things are happening at once. The flour particles have not all finished hydrating, and the sharp bran fragments interfere with gluten sheet formation during mixing.',
          },
          { type: 'subheading', text: 'Give bran time to drink' },
          {
            type: 'paragraph',
            text: 'If you autolyse for a full hour with all 78% of your water mixed in from the start, loose free water sits between gluten strands until the bran gradually swells. Once fermentation acids and salt start tightening the dough later, it firms up — but only if you have not already given up and thrown in handfuls of flour. I test absorption by weighing a small 200 g flour sample with 150 g water, sealing it, and checking how it feels at 30, 60, and 120 minutes before committing a whole batch.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Mix with 90% of your total water first, rest 25 minutes covered, then add the reserved 10% slowly while folding — a technique often called bassinage.',
              'Keep whole wheat autolyse shorter (25–35 minutes) rather than longer if your grain is freshly milled and very high in damaged starch.',
              'Build strength with three coil folds spaced 40 minutes apart instead of long mechanical mixing, which oxidizes carotenoids and tears bran-cut dough.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Only reduce total hydration on the next bake if the dough is still soupy two hours into bulk. A flour that feels wet at minute thirty often feels beautifully extensible and tacky by hour three. Note also that home mills grind coarser or finer depending on burr gap: a finer grind exposes more starch and absorbs water faster, while coarse cracked bran leaves free water longer.',
          },
          {
            type: 'quote',
            text: 'Judge whole-wheat hydration after the bran has hydrated, not during the first half hour.',
          },
        ],
      },
      {
        id: 'ww-amina',
        authorId: 'amina',
        votes: 142,
        blocks: [
          {
            type: 'paragraph',
            text: 'I bake 50% and 100% whole-grain loaves most weeks, and my rule is that hydration percentage matters far less than dough temperature during the rest. Warm dough plus an unsalted autolyse is the combination most likely to turn a whole-grain mix soupy and slack.',
          },
          {
            type: 'paragraph',
            text: 'Without salt, amylase and protease enzymes work unimpeded, and warmer dough accelerates both. Above roughly 27°C dough temperature, proteases soften gluten faster than you are building it with folds. Salt slows fermentation and enzyme activity, so I include salt in the autolyse for whole wheat rather than holding it back, or I keep the autolyse short and cool the water slightly.',
          },
          { type: 'subheading', text: 'What I change at 50% whole wheat' },
          {
            type: 'list',
            style: 'number',
            items: [
              'Drop mixing water to 18–20°C and autolyse for 30 minutes with salt included, covered so surface moisture does not evaporate unevenly.',
              'Do two gentle stretch-and-folds in the first 45 minutes and then switch to coil folds, lifting from the centre of the dough mass so the bottom skin stays intact.',
              'Keep total inoculation moderate at 15–18% levain for whole wheat in a warm kitchen; higher levain shortens the window before the dough becomes over-relaxed.',
            ],
          },
          {
            type: 'paragraph',
            text: 'There is an honest limit to how wet a 50% whole-grain dough can be handled without a machine. My home-milled flour from hard red wheat handles 76–78% hydration well; a softer whole wheat with lower protein may cap out comfortably around 70–72%. Check your flour’s protein percentage if the bag lists it. If you know the protein is below 12%, do not chase a bread-flour hydration number — aim for dough strength and a clean final proof instead of maximum water.',
          },
        ],
      },
      {
        id: 'ww-sofia',
        authorId: 'sofia',
        votes: 58,
        blocks: [
          {
            type: 'paragraph',
            text: 'When my whole-wheat dough turns soupy mid-fermentation, I stop looking at the mixing bowl and start looking at the counter and the banneton. Sticky handling is often a flouring and temperature problem, not a water-ratio problem.',
          },
          {
            type: 'paragraph',
            text: 'I bake in a small kitchen where winter counters are 17°C and summer counters are 28°C. A dough mixed at 76% hydration on a warm summer counter sticks to everything during coil folds, which tempts you to flour the surface heavily. Extra bench flour gets folded into the skin but does not hydrate evenly, leaving dry flour pockets near the crumb and a wetter, weaker centre.',
          },
          {
            type: 'subheading',
            text: 'Handling adjustments that help now',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Wet your hands with a thin film of water rather than dusting them with flour before each coil fold; wet hands release dough cleanly without adding dry flour.',
              'Use rice flour only on the banneton and counter at final shaping, and brush off loose excess before the loaf goes into the banneton.',
              'If the dough still feels weak at pre-shape, give it a 25-minute bench rest and a slightly firmer boule tension rather than tightening it four times in a row.',
            ],
          },
          {
            type: 'paragraph',
            text: 'For next week’s loaf, try dropping hydration by four percentage points — from 78% to 74% — and keep every other step identical. Write down the flour mill setting and room temperature alongside the percentage. Four points is small enough that it will not turn the crumb dense, but large enough that you will immediately feel whether this particular bag of whole wheat wants a slightly lower water ceiling.',
          },
        ],
      },
      {
        id: 'ww-nora',
        authorId: 'nora',
        votes: 27,
        blocks: [
          {
            type: 'paragraph',
            text: 'As a newer baker who moved from all white flour to whole-grain blends, I found one simple test that saved me from over-flouring: compare a small piece of dough in a little straight-sided ramekin next to the main bowl.',
          },
          {
            type: 'paragraph',
            text: 'A 100 g aliquot sample in a small glass jar or ramekin shows you what fermentation is doing to strength and volume while you do not touch the big dough. When the main bowl looks soupy and sticks to the lid, I look at my little jar. If the jar has risen 45% and has bubbles climbing the sides, fermentation is progressing normally and the slackness is mostly unhydrated bran plus handling. If the jar is flat after two hours, then levain strength or dough temperature is the real bottleneck, and adding flour would only make the final loaf heavier.',
          },
          { type: 'subheading', text: 'A small test before changing the recipe' },
          {
            type: 'paragraph',
            text: 'Take a spoonful of dough right after mixing, press it into the bottom of a clear 250 ml jar so the surface is flat, and mark the height with a rubber band. Weigh that sample too if you want to be precise, or simply mark the starting line. Keep the jar beside your main bulk container so both experience the same room temperature.',
          },
          {
            type: 'paragraph',
            text: 'The limitation of the jar test is that a small mass warms and cools faster than a 1 kg dough, so treat its volume as a guide rather than an exact match. Still, it gives me confidence to leave the flour bag closed for another forty minutes. Most of the time the dough transforms between the 90-minute mark and the two-and-a-half-hour mark, and all it needed from me was gentle coil folds and patience.',
          },
        ],
      },
    ],
  },
]

questions.push(
  {
    slug: 'levain-feed-ratio-peak',
    title:
      'How do I choose a levain feeding ratio when my kitchen swings between 19°C and 24°C?',
    excerpt:
      'My starter doubles reliably on some days and takes forever on others when the heating comes on and off. Should I switch from 1:2:2 to 1:5:5 feeds, or is temperature the thing I actually need to control?',
    body: 'I keep a 100% hydration starter made with strong white bread flour, normally fed at 1:2:2 by weight in a glass jar. In the morning my kitchen is about 19°C and by afternoon it reaches 24°C when the heating cycles on. Some days the levain peaks in five hours, other days it takes nine, so my bread dough timing feels like a lottery. I am trying to decide whether to change the feeding ratio, use warmer water, or move the jar somewhere warmer. I do not mind feeding slightly more flour if it buys consistency.',
    topicIds: ['starters-levain', 'crumb-fermentation'],
    votes: 81,
    reads: 1130,
    askedBy: 'Tomasz Kowal',
    askerDetail: 'Home baker · unheated kitchen mornings',
    relatedSlugs: [
      'sourdough-starter-weekend-away',
      'cool-kitchen-bulk-cues',
      'dough-temperature-autolyse',
    ],
    sampleDraft:
      'Temperature swings of 5°C change yeast activity far more than small ratio adjustments do. I would stabilize where the jar sits first — for example inside an unlit oven with only the light on, checked with a thermometer so it stays below 27°C — and then adjust feeding ratio to fit your morning window.',
    diagram: {
      kind: 'feed-ratios',
      title: 'Feeding ratio vs peak window at 22°C',
      caption: '100% hydration white flour levain · hours from feed to peak',
      markers: ['1:2:2', '1:4:4', '1:6:6'],
      values: [5, 8, 11],
    },
    answers: [
      {
        id: 'lev-maren',
        authorId: 'maren',
        votes: 158,
        blocks: [
          {
            type: 'paragraph',
            text: 'A five-degree swing between 19°C and 24°C is large enough to make one fixed feeding ratio look unreliable. Yeast and bacterial activity roughly double or halve across that band, so a 1:2:2 feed that peaks in five hours at 24°C can easily need eight or nine hours at 19°C. Changing ratio without stabilizing temperature mostly hides the real variable.',
          },
          { type: 'subheading', text: 'Stabilize the jar, then tune the ratio' },
          {
            type: 'paragraph',
            text: 'My own kitchen has an old stone floor that runs cold in the morning. Instead of fighting it with warmer water that cools in twenty minutes, I keep the levain jar in a small insulated cooler box with a closed warm water bottle, checking a cheap thermometer inside the cooler so it holds around 23–24°C. A switched-off oven with only the oven light on also works for many people, but test yours first: some oven lights push an enclosed space above 32°C, which favours acid-producing bacteria over gentle yeast activity and can make a starter overly sour and sluggish.',
          },
          {
            type: 'list',
            style: 'number',
            items: [
              'Once the jar environment holds a steady 23–24°C, feed at 1:3:3 and measure how many hours from mixing to a domed peak — for most white-flour starters this lands between 6 and 8 hours.',
              'Use that measured peak window to decide when to mix your dough, rather than feeding at a clock time and hoping. Building the levain 6 hours before you want to mix means it should be fed around 8 a.m. for a 2 p.m. dough.',
              'Only increase to 1:5:5 if even at 24°C the 1:3:3 levain peaks faster than your schedule allows, and remember that higher ratios dilute acidity and can taste milder in the final loaf.',
            ],
          },
          {
            type: 'paragraph',
            text: 'There is a trade-off in larger feeds beyond convenience. A 1:5:5 levain has less acid carryover from the previous build, which lowers buffering capacity and can actually stall early fermentation if your water is very alkaline. Keep that in mind if you switch ratios and notice a longer lag phase.',
          },
        ],
      },
      {
        id: 'lev-dev',
        authorId: 'dev',
        votes: 124,
        blocks: [
          {
            type: 'paragraph',
            text: 'I treat levain building as a dilution problem. Every feed dilutes the population of yeast and bacteria already in the jar by a known factor, and then those microbes grow at a rate governed mostly by temperature, available sugars, and pH. Thinking in dilution explains why ratio and temperature cannot be separated cleanly.',
          },
          {
            type: 'paragraph',
            text: 'At 1:2:2, you keep one part old starter for two parts flour and two parts water — roughly a 1:4 total dilution of mature levain. At 1:5:5, total dilution jumps to 1:11. Fewer starting cells means a longer lag phase before the jar visibly rises, even in the exact same room. If your room is also colder in the morning, you get hit by a double penalty: fewer starting cells and slower metabolism per cell.',
          },
          { type: 'subheading', text: 'A simple decision rule' },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'If the levain peaks fast when warm and slow when cold, control temperature first and keep the ratio constant for a week.',
              'If it peaks reliably in 4–5 hours at 23°C and you need it at hour 8, move to 1:4:4 or 1:5:5 so the timing fits your day.',
              'If peak height is inconsistent rather than just timing, check flour freshness and whether you are using only the top bubbly layer of the jar instead of stirring the whole culture before measuring.',
            ],
          },
          {
            type: 'paragraph',
            text: 'That last point matters more than people expect. The top of a jar can look active because bubbles collect under the surface skin while the bottom has already exhausted its sugars and begun to collapse. Always stir the levain down and take a sample from the middle before judging rise, and mark the level right after feeding with a rubber band or a dry-erase marker.',
          },
        ],
      },
      {
        id: 'lev-amina',
        authorId: 'amina',
        votes: 88,
        blocks: [
          {
            type: 'paragraph',
            text: 'Flour choice changes peak timing almost as much as ratio. I keep two small jars going when I am testing schedules: one fed with white bread flour and one with 80% white plus 20% whole rye. The rye blend peaks earlier and higher at the same ratio and temperature, then falls sooner.',
          },
          {
            type: 'paragraph',
            text: 'If your white-flour levain feels unpredictable, adding 10–20% whole wheat or rye to the feed flour widens your margin of error because those flours carry more minerals and accessible sugars and keep a broader microbial community active. The trade-off is a slightly darker levain and, at high percentages, a more pronounced grain flavour in delicate loaves. For an everyday country loaf that blend is a strength, not a compromise.',
          },
          { type: 'subheading', text: 'Build a two-feed levain for baking day' },
          {
            type: 'paragraph',
            text: 'Instead of expecting one refrigerated feed to carry an entire bake, do two small builds separated by 5–6 hours at room temperature. For example, take 10 g of refrigerated starter, feed with 30 g water and 30 g flour in the morning, and then feed a portion of that young levain at 1:3:3 in the early afternoon for mixing dough in the evening.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Two small builds keep total flour waste lower than one huge 1:6:6 build.',
              'They smooth out minor temperature differences between morning and afternoon.',
              'Keep each intermediate jar loosely covered so carbon dioxide escapes without drying the surface crust.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Never seal a levain jar airtight at room temperature. Pressure builds quickly in an active culture, and besides the safety risk, an over-pressurized jar tells you nothing about normal gas retention in dough. A lid rested loosely on top or a breathable cover is plenty to keep fruit flies and kitchen dust out.',
          },
        ],
      },
      {
        id: 'lev-sofia',
        authorId: 'sofia',
        votes: 51,
        blocks: [
          {
            type: 'paragraph',
            text: 'In a small flat I do not have space for temperature-control boxes on the counter, so I learned to use water temperature and jar placement together. Warm water is not a gimmick — it is simply the fastest way to set the starting temperature of a small mass of levain, provided it is not hot enough to shock yeast.',
          },
          {
            type: 'paragraph',
            text: 'I mix my levain feed water at 28–30°C when my kitchen is 19°C. By the time the cool flour and room-temperature jar absorb some heat, the levain itself lands around 24–25°C. Check this once with a thermometer rather than assuming: 1:2:2 by weight is mostly flour and water, so its heat capacity is forgiving.',
          },
          { type: 'subheading', text: 'Low-cost placement habits' },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Keep the jar away from exterior windows, even sunny ones. A sunny windowsill can overheat a thin glass jar to 35°C in an hour, then drop to 17°C after sunset.',
              'Set the jar on a wooden chopping board or folded towel rather than stone or tile, which acts as a cold heat sink.',
              'Avoid the top of the refrigerator compressor vent if yours blows warm, dry air — the top of the starter dries into a crust.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If after stabilizing placement and water temperature your 1:2:2 levain still peaks in four hours while you are at work, then and only then move to 1:4:4. Make that one change and observe for three feeds, because a starter adjusts its microbial balance over several refresh cycles after any change in feeding ratio or flour.',
          },
        ],
      },
      {
        id: 'lev-jonas',
        authorId: 'jonas',
        votes: 39,
        blocks: [
          {
            type: 'paragraph',
            text: 'Working rotating shifts taught me that chasing an exact hour for peak levain is often less practical than learning how to hold a ripe levain steady. Sometimes the levain is ready at noon and my bread dough cannot be mixed until six in the evening.',
          },
          {
            type: 'paragraph',
            text: 'A levain that has just reached peak at 23°C can be held at cool room temperature (18–19°C) for several hours without collapsing into useless soup, especially if you feed it slightly thicker at 80–85% hydration for that build. Stiffer levains ferment more slowly and produce more acetic acid, which keeps them stable longer than a soupy 100% hydration levain.',
          },
          { type: 'subheading', text: 'When to use a stiffer build' },
          {
            type: 'paragraph',
            text: 'If you need a four-to-six-hour buffer window, build your levain at 80% hydration (for example 20 g starter, 40 g flour, 32 g water) at 1:2:1.6. It rises to a slightly lower peak than liquid levain, so judge readiness by a domed, slightly cracked top and a sharp, fruity aroma rather than maximum volume. For a country loaf this produces a lovely open crumb with a clean lactic tang.',
          },
          {
            type: 'paragraph',
            text: 'On the other hand, do not try to rescue a levain that has already collapsed back to its starting height and smells strongly of nail polish remover or acetone. At that stage alcohol has accumulated and yeast activity is weak. You can still bake with it in a pinch by giving it a discard-style recipe, but for a high-rising loaf I feed a fresh build and give it a full clean cycle before relying on it for dough timing.',
          },
        ],
      },
    ],
  },
  {
    slug: 'pale-soft-crust-steam',
    title: 'Why does my loaf lose its crust crunch ten minutes after baking?',
    excerpt:
      'The crust crackles when the loaf first comes out of the Dutch oven, but within ten minutes on the cooling rack it turns soft and chewy. Should I bake hotter, longer, or vent steam differently?',
    body: 'I bake in a cast-iron Dutch oven preheated to 250°C. I keep the lid on for 20 minutes and off for another 20 minutes at 230°C until the loaf is a medium golden brown. Right out of the oven the crust sings and crackles beautifully, which I thought meant success. Ten minutes later the crust feels leathery and soft, and once cooled the bottom is especially chewy. What is making the crust go soft, and can I fix it with baking time, venting, or cooling setup?',
    topicIds: ['oven-steam-crust', 'country-loaves'],
    votes: 67,
    reads: 960,
    askedBy: 'Grace Lin',
    askerDetail: 'Apartment oven · cast-iron Dutch oven',
    relatedSlugs: [
      'gummy-country-crumb',
      'frozen-loaf-reheat-crust',
      'dough-spreads-after-scoring',
    ],
    sampleDraft:
      'Crackling right out of the oven followed by softening usually means residual moisture in the crust is migrating outward from the crumb and equalizing. I would bake a shade darker and leave the Dutch oven lid propped slightly for the last ten minutes of baking so surface moisture can escape before cooling begins.',
    diagram: {
      kind: 'crust-heat',
      title: 'Crust drying curve (lid-off phase)',
      caption: 'Surface moisture vs lid-off bake minutes at 230°C',
      markers: ['0 min', '10 min', '20 min', '30 min'],
      values: [88, 70, 54, 41],
    },
    answers: [
      {
        id: 'crust-sofia',
        authorId: 'sofia',
        votes: 131,
        blocks: [
          {
            type: 'paragraph',
            text: 'That early crackle is real, but it happens while the outer crust is briefly dry and hot from escaping oven steam. Over the next hour the crumb inside — still close to 99°C — releases moisture that migrates outward toward the cooler crust. If there is not enough dry crust thickness built in the oven, that migrating moisture softens the crust again.',
          },
          { type: 'subheading', text: 'Build a thicker dry shell' },
          {
            type: 'paragraph',
            text: 'Medium golden brown at 20 minutes lid off is often under-baked for crust retention, even if the crumb itself is cooked. I bake most country loaves until the crust is a deep mahogany brown, well past what looks pretty at minute ten. For your schedule, try keeping the 250°C lid-on phase at 20 minutes, then lowering to 225°C lid off for 28–32 minutes, and for the final 8 minutes set the lid slightly ajar or remove the loaf from the Dutch oven onto a preheated baking stone if you have one.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Check crumb temperature: aim for 99–100°C in the centre so less internal water remains to migrate outward during cooling.',
              'Cool on a wire rack immediately — never leave the loaf sitting in the hot Dutch oven with the lid off on a cold stove top, where condensation can drip back.',
              'Once the loaf is fully cool and has softened slightly, refresh slices or the whole loaf at 180°C for 5–8 minutes and let them cool five minutes on a rack; dry heat re-crisps the crust.',
            ],
          },
          {
            type: 'paragraph',
            text: 'One caveat about sourdough crust specifically: a sourdough loaf with good acid development naturally has a thinner, more delicate crust than a commercial-yeast loaf baked with shorter fermentation. Some softness in a very humid room is normal after several hours. Judge the result 30 minutes after baking rather than after three days in a plastic bag.',
          },
        ],
      },
      {
        id: 'crust-maren',
        authorId: 'maren',
        votes: 94,
        blocks: [
          {
            type: 'paragraph',
            text: 'Before changing your oven dial, check the relationship between dough fermentation and crust thickness. Dough that went into the oven slightly under-fermented releases a lot of steam very fast early in the bake. That steam keeps the surface wet and expands it rapidly into a thin shell. A thin shell crisps easily while hot and softens quickly as ambient humidity rebalances it.',
          },
          {
            type: 'paragraph',
            text: 'Well-fermented dough has already converted some sugars and built stronger structure, so oven spring is steadier and the outer wall has time to dry and thicken during the lid-off phase instead of ballooning. If your loaves both soften quickly and have a slightly dense gummy band near the bottom, fixing bulk fermentation first will help crust and crumb together.',
          },
          { type: 'subheading', text: 'A simple bake experiment' },
          {
            type: 'list',
            style: 'number',
            items: [
              'Keep your next dough batch the same as usual, only adjust the bake: lid on 18 minutes at 250°C, lid off 30 minutes at 220°C.',
              'At the 30-minute mark look at the colour on the side walls of the loaf, not just the top crown — side walls are where pale, soft crust hides.',
              'Transfer immediately to a wire rack with generous airflow around it and leave at least two loaves’ worth of space between it and other baked goods, since a crowd of hot loaves creates its own humid microclimate.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Storage matters the next day too. Paper bags protect a crisp crust far better than plastic bags, which trap every gram of moisture the crumb gives off overnight. If you must store a loaf longer than a day and prefer a soft crumb, slice and freeze it; refreshing from frozen restores far more crust crispness than refrigerating a whole loaf, since refrigeration accelerates starch staling and crust moisture migration.',
          },
        ],
      },
      {
        id: 'crust-elias',
        authorId: 'elias',
        votes: 43,
        blocks: [
          {
            type: 'paragraph',
            text: 'I had the exact same experience in my first year with a small countertop convection oven: dramatic crackling out of the pot, chewy crust twenty minutes later. What fixed mine was finding out how much cooler the air above my baking shelf was compared to the oven dial setting.',
          },
          {
            type: 'paragraph',
            text: 'My oven’s built-in display reads 230°C during the lid-off phase, but an inexpensive oven thermometer clipped to the rack next to the Dutch oven read closer to 205°C whenever the lid came off and I kept the oven door open for a minute to score and transfer. Opening the door vents all the hot air, and in a small cavity with a heavy cold pot the air temperature can take fifteen minutes to recover.',
          },
          { type: 'subheading', text: 'Measure the oven, not the dial' },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Preheat the Dutch oven for a full 45–60 minutes, not just until the beep for preheat sounds — heavy cast iron holds heat that stabilizes the oven cavity.',
              'Have your scoring blade and parchment ready before removing the lid or lifting the loaf so the oven door stays open for under twenty seconds.',
              'Place an oven-safe thermometer on the rack beside the pot for one test bake and read it without opening the door if your oven window allows.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If your oven runs cool like mine did, set the lid-off temperature 15°C higher than the dial suggests and verify by colour and crumb temperature rather than blindly trusting the new number. Once my air temperature actually matched 225–230°C lid off, the crust held its snap for hours and the side walls browned evenly with the crown.',
          },
        ],
      },
    ],
  },
  {
    slug: 'sourdough-starter-weekend-away',
    title: 'What is the safest way to keep my starter healthy through a long weekend away?',
    excerpt:
      'I am leaving home for three days and my starter is kept at room temperature with twice-daily feeds. Should I refrigerate it, feed a larger ratio before leaving, or ask someone to feed it?',
    body: 'I have kept a 100% hydration starter on my kitchen counter for four months, feeding it 1:2:2 every twelve hours. Next month I am travelling for three full days and will not be home to feed it. I would rather not impose on a neighbour, and my fridge is quite cold (around 3–4°C) and crowded. Can I feed a bigger meal before I leave and leave it out, put it straight in the fridge after a feed, or let it sit unfed at room temperature? I want to come back to a starter I can revive in a day, not have to rebuild from scratch.',
    topicIds: ['starters-levain'],
    votes: 54,
    reads: 640,
    askedBy: 'Beatriz Mendes',
    askerDetail: 'First-time traveller with a young starter',
    relatedSlugs: [
      'levain-feed-ratio-peak',
      'discard-pizza-skillet',
      'dough-temperature-autolyse',
    ],
    sampleDraft:
      'For a three-day absence, refrigeration right after a normal feed is the simplest and most reliable option for a mature starter. Take it out the evening you return, let it warm gently for an hour, discard down, and feed once at room temperature. Most four-month starters bounce back within one to two feeds.',
    diagram: {
      kind: 'retard-timeline',
      title: '72-hour starter rest options',
      caption: 'Hours above 4°C vs revival feeds needed',
      markers: ['Day 1', 'Day 2', 'Day 3'],
      values: [0, 24, 48, 72],
    },
    answers: [],
  },
)

questions.push(
  {
    slug: 'dough-spreads-after-scoring',
    title: 'Why does my boule spread flat the moment I score it?',
    excerpt:
      'My dough holds a round shape in the banneton, passes a poke test, and looks firm. But as soon as I make the main scoring cut it relaxes outward and bakes into a flat disc with very little ear.',
    body: 'I am baking a 78% hydration loaf with 85% bread flour and 15% whole wheat. Bulk fermentation ends at around 55% rise with nice bubbles on the sides of my container. I shape with a letter fold and round on the counter, cold-proof overnight in the fridge for 14 hours, and bake straight from cold. When the dough is in the banneton it looks plump and holds its height. Then I turn it onto parchment and make one 45-degree slash about a centimetre deep, and it immediately slumps outward instead of standing tall in the oven. Is my shaping too weak, my final proof too long, or my cut too shallow?',
    topicIds: ['shaping-scoring', 'country-loaves'],
    votes: 43,
    reads: 890,
    askedBy: 'Noah Fitzgerald',
    askerDetail: 'Home baker · overnight fridge retard',
    relatedSlugs: [
      'tight-batard-tension',
      'scoring-blade-drag',
      'whole-wheat-sticky-hydration',
    ],
    sampleDraft:
      'If the boule slumps within seconds of being cut, I look at surface tension before proofing. Try turning the dough out and letting it sit unscored for five minutes first: if it holds its dome uncut but collapses at the slash, your cut angle or blade depth is releasing the gas pocket; if it slumps even uncut, shaping tension or bulk strength is the limit.',
    diagram: {
      kind: 'loaf-shapes',
      title: 'Dome retention after scoring',
      caption: 'Height-to-width ratio 3 minutes after turning out',
      markers: ['Strong', 'Borderline', 'Weak'],
      values: [86, 62, 38],
    },
    answers: [
      {
        id: 'spread-callum',
        authorId: 'callum',
        votes: 119,
        blocks: [
          {
            type: 'paragraph',
            text: 'Do a two-minute test before you blame fermentation: turn the loaf out of the banneton onto a piece of parchment and simply do not cut it. Watch it for three minutes. That single experiment separates shape tension from scoring technique better than any guessing after the bake.',
          },
          { type: 'subheading', text: 'Read what the uncut dough does' },
          {
            type: 'paragraph',
            text: 'If the uncut loaf holds a firm dome and only spreads once the blade goes in, your gluten skin and bulk strength are fine and the problem is mechanical. A shallow, flat slash — closer to 70–80 degrees from the surface rather than 30–45 degrees — acts like cutting the top off a balloon instead of opening a flap that can lift. You want the blade held at roughly 30–40 degrees to the dough surface so one side of the cut forms a thin overhanging lip (the ear). That lip needs an intact gluten sheet underneath to lift cleanly.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Dust the top of the cold loaf lightly with rice flour and rub off excess with a dry hand — flour clumps make the blade catch and tug the skin instead of slicing cleanly.',
              'Make one confident, continuous slash about 6–7 mm deep and 15–18 cm long rather than a hesitant shallow sawing motion.',
              'If the dough sticks to a bare lame blade, try a slightly curved blade and draw it through with light pressure rather than pressing down.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If the uncut loaf also slumps flat within three minutes, then the outer skin is too weak to carry the gas inside, and you should work on pre-shaping and a slightly firmer final round rather than deeper cuts.',
          },
          {
            type: 'quote',
            text: 'An unscored loaf tells you the truth about dough strength; a scored loaf mixes in your blade technique.',
          },
        ],
      },
      {
        id: 'spread-maren',
        authorId: 'maren',
        votes: 83,
        blocks: [
          {
            type: 'paragraph',
            text: 'Overnight fridge retard changes dough stiffness in a way that fools many bakers, including me for a whole winter. Straight out of a 4°C refrigerator, a dough can feel firm and plump only because cold tightens gluten and stiffens fats. It has not necessarily built strong fermentation gas retention — it is just chilled and rigid.',
          },
          {
            type: 'paragraph',
            text: 'Once that cold dough hits warm oven air and warm parchment — or once you cut through its chilled outer layer — the gas pockets relax and expand outward if the gluten network was already slightly over-fermented before refrigeration. Fourteen hours in a fridge whose actual temperature might be 7°C on the door shelf is a lot longer than 14 hours at a true 4°C on the bottom shelf.',
          },
          { type: 'subheading', text: 'Check your fridge and bulk' },
          {
            type: 'list',
            style: 'number',
            items: [
              'Put a thermometer on the shelf where your bannetons actually sit; many home fridges run at 6–8°C overnight, especially on middle shelves near the light.',
              'Shorten the cold retard to 10–12 hours for one test batch and look for more oven spring and a slightly thicker wall around the score.',
              'During final proof before refrigerating, let the shaped dough sit at room temperature for 20–40 minutes until you see a gentle puff, then refrigerate — going straight from tight shaping into cold can leave fermentation unfinished.',
            ],
          },
          {
            type: 'paragraph',
            text: 'There is also an upside to baking straight from cold that you should keep: a well-shaped, properly fermented loaf scores cleaner when cool because the skin does not stretch stickily under the blade. Keep baking from cold, and just tune the total fermentation time that comes before the fridge.',
          },
        ],
      },
    ],
  },
  {
    slug: 'rye-autolyse-water',
    title: 'Should rye flour go into an autolyse with the bread flour?',
    excerpt:
      'I bake with 15% dark rye and 85% bread flour. Some bakers say rye needs a long autolyse and others say autolysing rye makes dough sticky and fragile. Which is right?',
    body: 'My everyday loaf uses 15% dark rye flour and 85% strong bread flour at 76% hydration. Right now I do an hour-long autolyse with all the flours and water before adding salt and levain. Sometimes the dough feels great; other times, especially in warm weather, it becomes sticky and loses elasticity halfway through bulk fermentation. I have read that rye behaves differently from wheat gluten and that pentosans absorb water differently. Should I keep rye out of the autolyse and add it later, shorten the autolyse, or just include salt from the start?',
    topicIds: ['flour-hydration', 'country-loaves'],
    votes: 61,
    reads: 720,
    askedBy: 'Ingrid Holm',
    askerDetail: 'Bakes rye-wheat blend loaves',
    relatedSlugs: [
      'whole-wheat-sticky-hydration',
      'dough-temperature-autolyse',
      'pale-soft-crust-steam',
    ],
    sampleDraft:
      'At 15% dark rye I would not overcomplicate the autolyse — I would simply add salt to the autolyse and shorten it to 30 minutes, keeping dough temperature below 26°C. Rye has no gluten-forming gliadin/glutenin network in the wheat sense and relies heavily on pentosan hydration and acid, so long unsalted warm rests soften it quickly.',
    diagram: {
      kind: 'hydration-bars',
      title: 'Water binding in wheat vs rye',
      caption: 'Relative free water after 30 min autolyse',
      markers: ['Bread flour', '15% rye mix', 'Pure rye'],
      values: [78, 66, 44],
    },
    answers: [
      {
        id: 'rye-amina',
        authorId: 'amina',
        votes: 152,
        blocks: [
          {
            type: 'paragraph',
            text: 'Both camps are describing real behaviour, just at different rye percentages. A small rye percentage — 10–20% of total flour — mostly contributes flavour, pentosans, and enzymatic activity. At that level it does not need a special separate mixing step, but it does respond strongly to temperature and salt during an unsalted rest.',
          },
          {
            type: 'paragraph',
            text: 'Rye flour is rich in arabinoxylans (pentosans) that bind a large amount of water quickly, forming a viscous gel rather than an elastic gluten network. In an unsalted autolyse at 27–29°C, amylase enzymes liquefy starch into sugars while pentosan-bound water stays thick and slippery. That is the sticky, slick dough texture people mistake for “too much water” when it is actually warm, unsalted enzyme activity.',
          },
          { type: 'subheading', text: 'What I do at 15% rye' },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Include salt in the autolyse (2% of total flour weight) to restrain amylase and tighten gluten; mixing levain in immediately after a 20–30 minute rest is also fine at this rye level.',
              'Aim for a mixed dough temperature of 24–25°C rather than letting a warm autolyse push dough toward 28°C.',
              'Give two or three strong but gentle folds early in bulk — before the 90-minute mark — because rye-containing doughs build structure early and then gradually relax.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Above roughly 30% rye, I change approach completely: shorter bulk, gentler shaping (more like moulding a dense batter than tensioning a boule), and a warmer final proof. At 15%, you are still baking a wheat-structured loaf that happens to have rye flavour and water-binding support.',
          },
          {
            type: 'quote',
            text: 'At 15% rye you still have a wheat dough; salt and temperature protect its structure.',
          },
        ],
      },
      {
        id: 'rye-dev',
        authorId: 'dev',
        votes: 107,
        blocks: [
          {
            type: 'paragraph',
            text: 'Holding rye out of the autolyse and adding it with levain is a legitimate technique used by several bakeries, and it works for a simple biochemical reason: it separates water binding from early wheat-gluten hydration. Autolysing only wheat flour for 30–45 minutes lets glutenin and gliadin absorb water and begin aligning without rye bran and pentosans competing for that water or diluting the gluten matrix.',
          },
          {
            type: 'paragraph',
            text: 'When you add the rye flour later, mix it with the reserved water, salt, and levain so it disperses evenly without dry specks. The trade-off is that adding dry flour to an already relaxed autolyse requires more mixing effort to incorporate cleanly, and extra mixing warms the dough and can tear partially developed gluten if you work it roughly.',
          },
          {
            type: 'list',
            style: 'number',
            items: [
              'Mix bread flour with 85% of total water for a 30-minute autolyse; reserve 15% of water to mix with the rye flour, salt, and levain.',
              'Sprinkle the rye-water slurry over the autolysed dough and fold gently from underneath for two minutes until no dry streaks remain.',
              'Measure dough temperature after this second mix; if it jumped above 26°C, rest the tub in a cool spot rather than adding more water.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Is it worth doing at 15% rye? Only if you already noticed inconsistency with a simple salted autolyse. For my own repeatable everyday loaves I prefer the simpler single autolyse with salt because fewer steps means fewer temperature surprises between batches.',
          },
        ],
      },
      {
        id: 'rye-jonas',
        authorId: 'jonas',
        votes: 66,
        blocks: [
          {
            type: 'paragraph',
            text: 'In a kitchen where summer afternoons reach 27°C, autolyse length matters more than whether rye is in or out. I keep a simple rule: the warmer my flour and water combination runs, the shorter I make any unsalted or lightly hydrated rest.',
          },
          {
            type: 'paragraph',
            text: 'For a 15% rye country loaf I mix everything — flours, water, salt, and levain — in one go (the French “autolyse sans sel et sans levain” versus direct mixing debate often matters less than dough temperature). With everything mixed together from the start, salt immediately tempers enzyme activity and levain begins acidifying the dough right away. Organic acids produced by sourdough bacteria are a big part of why sourdough handles rye better than straight commercial-yeast dough: moderate acidity firms up rye pentosan gels.',
          },
          { type: 'subheading', text: 'Practical checkpoints' },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Use water at 20–22°C instead of lukewarm tap water straight from the hot tap line.',
              'Judge bulk completion slightly earlier with rye than with an all-wheat blend; rye doughs often look ready 15–20% sooner.',
              'Shape gently with lightly wet hands and proof seam-side up — over-tightening rye dough tears the pentosan network rather than strengthening it.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If you enjoy the flavour of your current loaf and only have trouble in warm weather, do not rewrite the whole recipe. Just add salt to your existing autolyse and cut it from 60 to 35 minutes. That is a tiny, low-risk change you can compare side by side in one weekend.',
          },
        ],
      },
    ],
  },
  {
    slug: 'cool-kitchen-bulk-cues',
    title: 'How do I judge bulk fermentation in a cold winter kitchen without guessing?',
    excerpt:
      'My kitchen drops to 16–17°C overnight. Dough that usually bulk ferments in four hours takes nearly eight, and by the time I think it is ready the surface looks too bubbly. What cues should I trust?',
    body: 'I live in an older house without central heating, and from November to March my kitchen sits between 15°C and 18°C in the morning and evening. I use 20% levain and 76% hydration. Online recipes say bulk takes 4–5 hours, which leaves me with a dough that barely rises and bakes up tight and gummy. When I wait eight hours for it to double, sometimes it goes from underdone to slack and sticky within forty-five minutes. Is bulk at 16°C just a different game, and what visual and tactile cues tell me it is actually ready?',
    topicIds: ['crumb-fermentation', 'starters-levain'],
    votes: 72,
    reads: 845,
    askedBy: 'Owen Gallagher',
    askerDetail: 'Cold-climate baker · unheated kitchen',
    relatedSlugs: [
      'levain-feed-ratio-peak',
      'gummy-country-crumb',
      'dough-temperature-autolyse',
    ],
    sampleDraft:
      'At 16°C bulk fermentation is absolutely a different game: eight hours for a dough meant to double is normal, and chasing “4–5 hours” guarantees an under-fermented loaf. Use a straight-sided container and target 50–55% volume increase with a gently domed, slightly wobbly top and bubbles just breaking at the surface rather than a flat, over-extended sheet.',
    diagram: {
      kind: 'rise-curve',
      title: 'Cold kitchen bulk rise (17°C)',
      caption: 'Levain 20% · dough start temp 22°C',
      markers: ['Hour 0', 'Hour 3', 'Hour 6', 'Hour 9'],
      values: [0, 5, 16, 28, 39, 48, 54, 58],
    },
    answers: [
      {
        id: 'cold-dev',
        authorId: 'dev',
        votes: 137,
        blocks: [
          {
            type: 'paragraph',
            text: 'Stop chasing volume doubling (100% rise) for a 20% levain sourdough dough, and stop chasing a four-hour clock at 16°C. Neither target fits your conditions. At cool room temperatures, lactic acid bacteria remain active and continue producing organic acids even as yeast gas production slows. Leaving dough out until it doubles at 16°C can give you an excessively sour, weakened gluten structure that collapses into a slack puddle during shaping.',
          },
          { type: 'subheading', text: 'Target 50–55% rise with multiple cues' },
          {
            type: 'paragraph',
            text: 'In a straight-sided clear tub, I mark the initial level with tape and look for a 50–55% rise as the primary volume cue, then confirm it with three sensory checks. First, the surface should be gently domed, not perfectly flat and not sunken in the centre. Second, when you wet two fingers and jiggle the container gently from side to side, the whole dough mass should jiggle uniformly like firm set jelly — not ripple only on the top skin while the bottom stays dense. Third, run a fingertip floured lightly along the side of the tub and look through the glass for small to medium bubbles distributed all the way down, including near the bottom where cold dough sits against a stone counter.',
          },
          {
            type: 'list',
            style: 'number',
            items: [
              'Warm your mixing water to 30–32°C in winter so dough finishes mixing at 25–26°C; starting dough at 21°C in a 16°C room costs you two extra hours of sluggish fermentation.',
              'Bulk in a straight-sided tub placed on an insulating wooden board or folded wool blanket, not directly on stone or tile.',
              'Check every 30 minutes once dough hits 40% rise; the window between 50% and 70% can be short even in a cool room because yeast activity accelerates as fermentation generates a little heat.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If you want a faster, more predictable morning bake in winter, reducing levain to 12–15% and using an insulated spot around 21–22°C (such as a microwave with a cup of hot water inside — changed before it cools — or an oven with only its light on verified below 26°C) gives you far tighter control than leaving a cold dough to drift all day.',
          },
        ],
      },
      {
        id: 'cold-jonas',
        authorId: 'jonas',
        votes: 91,
        blocks: [
          {
            type: 'paragraph',
            text: 'When I worked early bakery shifts in an unheated prep room, I learned that dough temperature history explains more than room air temperature. A 1 kg mass of dough has significant thermal inertia: if it starts at 25°C and sits in a 16°C room, it cools gradually over the first three hours, meaning its average fermentation temperature is closer to 21°C than to the room thermometer reading.',
          },
          {
            type: 'paragraph',
            text: 'That is why bakers who mix warm dough and then put it in a cold box get confused — their recipe log says “bulked for 4 hours at 16°C” when for the first two hours the dough itself was actually at 22°C. Measure internal dough temperature with a probe thermometer at 0, 60, and 120 minutes for a few bakes and write down the average. Once you know your dough’s thermal curve, timing becomes remarkably consistent.',
          },
          { type: 'subheading', text: 'Tactile cues that work in winter' },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Lightly flour a patch of the dough surface and press a floured finger 2 cm in: a ready dough springs back slowly and leaves a shallow indentation rather than springing back instantly or staying completely depressed.',
              'Tilt the tub gently by 20 degrees; well-fermented dough moves as a cohesive mass with slow resistance, while under-fermented dough tears or barely moves.',
              'Smell the dough at the top of the tub: ready country dough smells mildly fruity, yogurty, and yeasty, not raw-flour sweet or sharply vinegary.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Do not leave a big mixing bowl with steep, narrow sides on a cold counter and expect to judge rise accurately — dough climbs up the sloping sides and looks higher than it actually is. A straight-sided food-grade bucket or tub costs very little and removes the single biggest measurement distortion in home sourdough baking.',
          },
        ],
      },
      {
        id: 'cold-elias',
        authorId: 'elias',
        votes: 49,
        blocks: [
          {
            type: 'paragraph',
            text: 'I bake in a drafty old flat where winter mornings are 15°C, and my biggest improvement came from a very unglamorous piece of kit: a small food-safe insulated delivery bag. A thermal cooler bag with the lid unzipped an inch keeps a 25°C dough inside two to three degrees warmer than the room for hours, without any heating element.',
          },
          {
            type: 'paragraph',
            text: 'If you use a non-electric cooler box or insulated bag, test it empty with a thermometer the first few times. Enclosed spaces hold fermentation heat surprisingly well once microbial activity ramps up around hour two. The danger is warming it too much at the start and forgetting about it — once yeast gets going, dough produces its own metabolic heat and an insulated box can push the interior above 28°C late in bulk.',
          },
          { type: 'subheading', text: 'Schedule a cold-kitchen bake' },
          {
            type: 'paragraph',
            text: 'Mix dough at 26°C internal temperature in the early morning, let it bulk in a warm micro-spot (oven with light on, measured to 23–24°C) until it reaches about 45% rise, and then either shape and refrigerate it for an overnight retard or finish bulk on the counter if your kitchen warms toward midday. Breaking bulk around a convenient shaping window works beautifully as long as you judge rise by volume percentage first.',
          },
          {
            type: 'paragraph',
            text: 'One honest trade-off: cold-kitchen loaves that bulk slowly tend to develop stronger lactic flavour and sometimes a slightly tighter crumb if the levain itself was kept too cold and neglected before feeding. Make sure your levain gets a warm feed to peak strength before it goes into a cold bulk. A strong levain in a cool room behaves very differently from a sluggish levain in a cool room.',
          },
        ],
      },
    ],
  },
)

questions.push(
  {
    slug: 'tight-batard-tension',
    title: 'How do I build tension for a bâtard without tearing the gluten skin?',
    excerpt:
      'My round boules score cleanly, but when I try to shape an oblong bâtard the seams stretch and tear before I can build enough surface tension. What am I doing differently?',
    body: 'I am comfortable shaping boules, so I thought moving to an oval bâtard would be straightforward. My dough is 74% hydration with 15% whole wheat and ferments well. After a 20-minute bench rest following pre-shaping, I flip the round over, fold the top third down and the bottom third up like a letter, then roll it closed and seal the seam. Half the time it rolls up loosely and bakes flat; the other half I roll harder to tighten it and the skin rips along the middle. Should I skip the bench rest, use a different folding sequence, or change how much flour is on the counter?',
    topicIds: ['shaping-scoring', 'flour-hydration'],
    votes: 58,
    reads: 780,
    askedBy: 'Camille Laurent',
    askerDetail: 'Bakes for weekend markets at home',
    relatedSlugs: [
      'dough-spreads-after-scoring',
      'scoring-blade-drag',
      'whole-wheat-sticky-hydration',
    ],
    sampleDraft:
      'Tearing during bâtard shaping usually happens when bench rest is either too short (tight elastic resistance) or too long (slack, weak skin), or when the roll is only pinching the outer lip rather than dragging the whole dough mass against light counter friction. Try shaping with bare skin on the bottom side and very minimal flour on the drag line.',
    diagram: {
      kind: 'scoring-angle',
      title: 'Bâtard fold geometry',
      caption: 'Fold line positions relative to dough length',
      markers: ['1/3', '2/3', 'Seam'],
      values: [33, 66, 90],
    },
    answers: [
      {
        id: 'bat-callum',
        authorId: 'callum',
        votes: 124,
        blocks: [
          {
            type: 'paragraph',
            text: 'Bâtard tension comes from rolling a cohesive dough mass across the counter so the bottom skin drags and tightens — not from squeezing or pinching the dough hard with your palms. Most home bakers use the wrong part of their hands. Palms compress and tear the centre; cupped fingertips and the heel of your hand in a light, sweeping motion tension the outside skin evenly.',
          },
          { type: 'subheading', text: 'A repeatable bâtard sequence' },
          {
            type: 'paragraph',
            text: 'Start with a well-rested pre-shape that looks like a smooth, relaxed ball — not a tight cannonball. If it springs back into a tight button when you try to flatten it gently into a rectangle, it needs five more minutes of bench rest. Flip it so the smooth outer skin goes face down on the counter. Fold the top edge down two-thirds of the way and press lightly with your fingertips to seal any large air pockets without degassing completely. Fold the left side in by a third and the right side over it, then fold the bottom edge up to meet the top and roll once.',
          },
          {
            type: 'list',
            style: 'number',
            items: [
              'Seal the final seam with the heel of one hand in three short overlapping presses along the length rather than one long squeeze that stretches the middle thin.',
              'To tighten, place both hands on either side of the seam (which is on top right after rolling) and gently scoop and drag the dough toward you against a lightly floured strip of counter, rotating 180 degrees and repeating once.',
              'Only the dragging side touches flour; the side touching the counter needs just enough dusting to glide without sticking, because too much flour prevents the friction that creates tension.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Watch the orientation: roll out so the seam is tight and smooth, then flip seam-side up into a generously rice-floured bâtard basket (banneton). If a seam opens slightly during proofing, it is usually harmless because bâtards are baked seam-side down and the smooth top lifts on your score line.',
          },
        ],
      },
      {
        id: 'bat-maren',
        authorId: 'maren',
        votes: 76,
        blocks: [
          {
            type: 'paragraph',
            text: 'When bâtard skins tear, I check two things before technique: flour strength and dough acidity at the end of bulk. A dough that is slightly over-fermented has protease enzymes weakening gluten proteins, and high lateral tension — rolling a round into a long oval — finds that weakness faster than rounding a small boule.',
          },
          {
            type: 'paragraph',
            text: 'If your dough feels fine for boules but tears when stretched into a longer shape, try shortening bulk by just 15 minutes on your next batch or dropping room temperature by two degrees during bulk. Well-timed dough is forgivingly extensible: it stretches to length without resistance and then tightens cleanly on the drag.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Shape on a clean, dry section of counter. Wet patches plus flour turn into gluey paste that grips one part of the dough and not another, causing uneven stretching and tears.',
              'Keep hands dry and use a light, confident motion — hesitating mid-roll and restarting usually rips the thin stretched membrane.',
              'Make sure your pre-shape has an intact skin before bench rest; starting from a loose, torn pre-shape means you spend final shaping trying to repair tears instead of building tension.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Also do not chase a perfectly cylindrical bâtard with pinched ends. Trying to pinch and taper the ends tight after rolling pulls tension sideways off the top skin and frequently rips the belly. A relaxed, slightly tapered oval bakes evenly and opens better on the score than an overworked torpedo.',
          },
        ],
      },
      {
        id: 'bat-nora',
        authorId: 'nora',
        votes: 44,
        blocks: [
          {
            type: 'paragraph',
            text: 'I shaped exclusively on flour for a year and wondered why my bâtards slipped around like oiled soap. Then someone watching me bake gently swept most of the flour away and told me to leave just the faintest dusting — enough to write a letter in, no more.',
          },
          {
            type: 'paragraph',
            text: 'Tension needs friction. When the counter is covered in loose flour, the dough rolls without gripping anything, so all your hand motion goes into rolling the loaf in a circle rather than stretching its outer skin. Conversely, when the counter is bone dry with zero flour, the dough sticks in patches and rips when you pull it away. The sweet spot is a counter wiped clean with a barely damp cloth and then wiped dry with a towel, dusted with a small pinch of flour rubbed flat with your palm.',
          },
          { type: 'subheading', text: 'Practice with one sensory cue' },
          {
            type: 'paragraph',
            text: 'Use one finger to feel the bottom skin after dragging the dough 15 cm across that counter. It should feel slightly taut and smooth like a drum, and if you look at the surface from the side you will see fine, tiny tension ripples holding together — not smooth wet gloss (too slack) and not chalky dry cracks (too much flour or too tight).',
          },
          {
            type: 'paragraph',
            text: 'If you only have a small counter between your sink and hob, clear the whole space before you start shaping. Halfway through a roll, bumping a mixing bowl with your elbow interrupts the motion and makes you tug the dough off-centre. Ten seconds of clearing space saves ten loaves worth of ragged skins.',
          },
        ],
      },
    ],
  },
  {
    slug: 'scoring-blade-drag',
    title: 'Why does my bread lame catch and drag instead of slicing cleanly?',
    excerpt:
      'I bought a proper curved bread lame with double-edged blades and expected effortless scoring, but the blade snags and pulls up a ragged strip of dough. Should I use a fresh blade each bake or press less?',
    body: 'I score straight from the refrigerator after an overnight cold proof, dusted with rice flour. I hold the lame with the curve facing down and make one quick slash, but it catches halfway through and drags a ragged ribbon of skin up over the loaf. By the time I try a second pass to fix it, the first cut has relaxed and stuck to itself, and the loaf bakes with an ugly scar instead of an ear. How do experienced bakers get that clean, single-pass cut — is it blade sharpness, angle, flouring, or how cold the dough is?',
    topicIds: ['shaping-scoring', 'oven-steam-crust'],
    votes: 49,
    reads: 610,
    askedBy: 'Pavel Novak',
    askerDetail: 'Uses curved lame · cold-proofed loaves',
    relatedSlugs: [
      'dough-spreads-after-scoring',
      'tight-batard-tension',
      'pale-soft-crust-steam',
    ],
    sampleDraft:
      'A curved lame catches most often because it is held upside down (concave side up so the blade tips dig into the dough) or because pressure is too heavy on the curve. Flip the curve so it arches slightly away from the dough, use light outward pressure, and try scoring on the bias with the blade angled about 30 degrees to the surface.',
    diagram: {
      kind: 'scoring-angle',
      title: 'Blade angle for an ear',
      caption: '30° vs 60° entry angle to dough surface',
      markers: ['15°', '30°', '60°', '90°'],
      values: [22, 78, 45, 18],
    },
    answers: [
      {
        id: 'score-callum',
        authorId: 'callum',
        votes: 108,
        blocks: [
          {
            type: 'paragraph',
            text: 'First check which way your curved blade is facing, because this catches almost everyone at least once. A curved lame is designed so the arc bends away from the dough surface like a shallow bridge — the blade edge meets the dough at a shallow tangent rather than a curve digging straight into it. If the curve bows downward toward the dough, only the middle tip touches and catches immediately, dragging a strip of skin.',
          },
          { type: 'subheading', text: 'Pressure, angle, and speed' },
          {
            type: 'paragraph',
            text: 'Think of scoring like shaving very delicate warm wax: the blade cuts best with almost no downward force and a steady, continuous draw. Pressing down forces the shoulder of the lame into the dough instead of the cutting edge. Hold the handle loosely between thumb and index finger near the blade end for control, angle it about 30 degrees to the loaf surface for your main expansion cut, and draw it from far end to near end in one confident motion roughly half a second long.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'New blades really are sharper by an order of magnitude than blades used for five loaves — replace the razor at the first hint of tugging; cheap stainless blades cost pennies per bake.',
              'Use a straight blade (not curved) or hold a curved lame nearly flat for decorative shallow patterns, saving the 30-degree bevel cut for one deep expansion score.',
              'Dust with fine rice flour and gently brush off loose clouds before cutting; dry flour on the blade itself helps prevent sticking — keep a small jar of rice flour beside your lame.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If you already made a bad cut that closed up, do not panic. Wipe the blade clean and dry, find the line of the original cut, and make one clean decisive slash slightly deeper right along it rather than sawing back and forth. One clean rescue cut almost always opens better in the oven than four timid ones.',
          },
          {
            type: 'quote',
            text: 'Let blade geometry do the cutting; your hand only supplies direction and speed.',
          },
        ],
      },
      {
        id: 'score-sofia',
        authorId: 'sofia',
        votes: 72,
        blocks: [
          {
            type: 'paragraph',
            text: 'Dough surface hydration right before scoring makes a bigger difference than many bakers realize, especially straight from a fridge that has a humid crisper section. If condensation has formed on the surface of your banneton dough overnight, the top skin turns wet and slick. A wet, sticky skin stretches over a razor like cling film instead of slicing cleanly.',
          },
          {
            type: 'paragraph',
            text: 'I solve this in two ways. First, I cover my banneton with a clean, dry cotton shower cap or a lightly oiled plastic bag so no fridge condensation drips onto the dough, and I store bannetons on the middle shelf away from cold back-wall condensation. Second, I flour lightly with rice flour right out of the fridge and turn the loaf out onto parchment five minutes before scoring so surface moisture evaporates briefly into the room air.',
          },
          { type: 'subheading', text: 'When dough feels sticky to touch' },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Touch the surface with the back of a dry finger: if it leaves a sticky film, give it three to five minutes on the counter uncovered before dusting and scoring.',
              'Never flour heavily over wet dough expecting it to dry — flour turns into damp paste that cakes onto your blade.',
              'Clean the blade with a quick flick on a dry kitchen towel after the first loaf of a multi-loaf bake session so residue from loaf one does not snag loaf two.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Also consider how long your blade stays exposed between loaves. Dough starch dries onto a blade within a minute of air exposure, leaving a tacky film. Keeping a small damp cloth beside the oven to wipe the blade (away from the sharp edge direction) between cuts keeps pass two as clean as pass one.',
          },
        ],
      },
      {
        id: 'score-elias',
        authorId: 'elias',
        votes: 31,
        blocks: [
          {
            type: 'paragraph',
            text: 'When I could not get my lame to stop catching, I practiced for one afternoon with a sharp serrated bread knife on dummy loaves from my freezer. Sounds odd, but it taught my hand two things immediately: a continuous slicing motion beats a vertical chopping motion, and confidence matters because pausing lets sticky dough weld itself to metal.',
          },
          {
            type: 'paragraph',
            text: 'A standard double-edged razor blade held by its spine with thumb and forefinger (without a handle) is also an excellent test. Some commercial lame handles angle the blade awkwardly relative to your wrist, so without realizing it you are cutting at a 60-degree angle even when you intend 30 degrees. Holding the bare blade safely between finger and thumb removes the handle geometry entirely so you can feel the exact entry angle on the dough surface.',
          },
          {
            type: 'paragraph',
            text: 'If you try a bare razor, work slowly and put it straight back into its protective wrapper immediately after scoring — never leave a bare razor sitting on a flour-dusted board next to your other tools, where it becomes invisible under a light sprinkle of flour. Safety around scoring blades is one place never to get casual in a busy kitchen.',
          },
        ],
      },
    ],
  },
  {
    slug: 'discard-pizza-skillet',
    title: 'How can I turn 200 g of sourdough discard into crisp skillet flatbread?',
    excerpt:
      'I have about 200 g of unfed starter discard sitting in the fridge and want a quick stovetop flatbread for dinner without heating the whole oven. How do I keep it crisp instead of pancake-doughy?',
    body: 'Every couple of days I end up with around 200 g of discard starter from keeping my levain active. I have made pancakes and muffins with it, which are fine, but I would love a savoury flatbread or pizza-style base I can cook in a cast-iron skillet on the stove in twenty minutes. My discard is 100% hydration, at room temperature for a few hours before going into the fridge, and smells mildly tangy. What ratio of flour, water, and salt works, and do I need any yeast for same-day cooking?',
    topicIds: ['starters-levain', 'shaping-scoring'],
    votes: 38,
    reads: 520,
    askedBy: 'Rhea Kapoor',
    askerDetail: 'Small household · cooks on gas hob',
    relatedSlugs: [
      'sourdough-starter-weekend-away',
      'levain-feed-ratio-peak',
      'pale-soft-crust-steam',
    ],
    sampleDraft:
      'For 200 g of 100% hydration discard, mix with 120 g all-purpose flour, 45–60 g water, 4 g salt, and 10 g olive oil for a 65–70% effective hydration dough that rolls thin without sticking. A pinch of instant yeast (about 1 g) makes it puff nicely in 30–45 minutes at room temperature if you want lift, though you can cook it straight away for a thinner cracker-style flatbread.',
    diagram: {
      kind: 'hydration-bars',
      title: 'Discard flatbread dough balance',
      caption: 'Grams per 200 g discard base',
      markers: ['Discard', 'Flour', 'Water', 'Oil'],
      values: [200, 120, 50, 10],
    },
    answers: [
      {
        id: 'discard-nora',
        authorId: 'nora',
        votes: 92,
        blocks: [
          {
            type: 'paragraph',
            text: 'The secret to crisp skillet flatbread from discard is treating hydration by total flour and total water, not by looking at 200 g of starter and thinking “200 g of liquid plus flour.” Your 200 g of 100% hydration discard contains 100 g flour and 100 g water. If you add 100 g flour and 50 g more water, your actual dough hydration is (100 + 50) / (100 + 100) = 75%, which is lovely for pizza-style chewy flatbread but too wet to crisp quickly in a thin skillet base.',
          },
          { type: 'subheading', text: 'My weeknight skillet ratio' },
          {
            type: 'paragraph',
            text: 'For two thin, crisp flatbreads I mix 200 g discard, 110–120 g strong white or tipo 00 flour, 35–45 g water, 4 g fine salt, and 12 g olive oil. Mix into a shaggy dough, knead for two minutes until smooth, and let it rest covered for 20–30 minutes on the counter so the gluten relaxes enough to roll thin without springing back. You do not need commercial yeast for this — the short rest plus residual levain activity gives a light chew, while a baking powder pinch (1 g) adds a gentle bubble lift without any extra proofing time.',
          },
          {
            type: 'list',
            style: 'number',
            items: [
              'Heat a dry cast-iron or heavy stainless skillet over medium heat for four minutes; an oiled cold pan fries the dough and turns greasy before water evaporates.',
              'Roll or stretch each piece to 2–3 mm thickness on a lightly floured counter and brush the top very lightly with olive oil only after placing it dough-side down in the pan.',
              'Cook 2–3 minutes per side until blistered and spotted golden, then transfer to a wire rack — never stack hot flatbreads directly on a plate, which steams them soft.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If you want a thicker, pillowy pizza-style base rather than crisp flatbread, double the water slightly to 65–70 g, use 0.7 g instant yeast, and let the dough rest 60–90 minutes before pressing it into an oiled pan. Cover the pan for the first four minutes of cooking so the top sets with steam, then uncover to brown the bottom.',
          },
        ],
      },
      {
        id: 'discard-dev',
        authorId: 'dev',
        votes: 63,
        blocks: [
          {
            type: 'paragraph',
            text: 'Acid from older discard is your friend for flavour in a flatbread, but too much acid in a cold dough without salt balance gives a gummy texture. Since your discard has been sitting unfed in the fridge, its pH is lower (more sour) than freshly peaked starter, which also slightly weakens gluten.',
          },
          {
            type: 'paragraph',
            text: 'Counteract that by using strong bread flour rather than low-protein cake or pastry flour, keeping added water on the lower end (35–40 g per 200 g discard), and letting the dough rest at room temperature rather than in the fridge if you are cooking within the hour. Resting warm for 25 minutes lets residual yeast relax the dough so it rolls thin easily without requiring extra water to make it pliable.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Taste or smell your discard first: normal sharp yogurt smell is great; any pink, orange, or fuzzy spots mean discard the whole batch immediately — acidity never makes mould safe.',
              'For crispier results without an oven, finish the cooked flatbread for 60 seconds under a hot grill (broiler) on a rack, watching constantly.',
              'Oil goes on the dough surface lightly, not pooled in the pan, so the bottom dehydrates and crisps rather than deep-frying.',
            ],
          },
          {
            type: 'paragraph',
            text: 'One batch-size note: discard flatbread dough keeps well refrigerated for up to two days in a lightly oiled covered bowl. In fact, a 24-hour cold rest deepens the sourdough flavour noticeably — just pull it out 30 minutes before rolling so cold gluten does not fight you.',
          },
        ],
      },
    ],
  },
)

// Additional populated community questions so non-featured topics carry real streams.
questions.push(
  {
    slug: 'frozen-loaf-reheat-crust',
    title: 'How do I refresh a frozen country loaf so the crust is crisp and crumb moist?',
    excerpt:
      'I freeze half a loaf every weekend and usually toast slices, but I want to serve a whole loaf that tastes nearly freshly baked. Should I thaw on the counter or bake straight from frozen?',
    body: 'I bake two country loaves at a time because it only takes marginally more effort, and I freeze the second loaf on the day it cools. I wrap it in two layers of foil and then a freezer bag. When I thaw it on the counter for three hours and warm it in a 180°C oven for ten minutes, the crumb is lovely but the crust turns soft and tough. Should I thaw uncovered in the fridge, thaw on a rack, or put it straight from the freezer into a hot oven with water? I do not want a soggy bottom or a dried-out interior.',
    topicIds: ['oven-steam-crust'],
    votes: 46,
    reads: 590,
    askedBy: 'Sinead Byrne',
    askerDetail: 'Batch bakes on Sundays',
    relatedSlugs: ['pale-soft-crust-steam', 'gummy-country-crumb', 'levain-feed-ratio-peak'],
    sampleDraft:
      'Thawing wrapped in foil traps every drop of ice-crystal moisture against the crust. Unwrap the loaf completely as soon as it comes out of the freezer and let it thaw on a wire rack for two to three hours so surface moisture evaporates, then refresh at 200°C with 30 ml of hot water poured onto a preheated metal tray on the oven floor for 12 minutes.',
    diagram: {
      kind: 'crust-heat',
      title: 'Reheat moisture profile',
      caption: 'Crispness retention 15 min after reheat',
      markers: ['Thaw', 'Steam', 'Dry heat'],
      values: [42, 78, 84],
    },
    answers: [
      {
        id: 'frz-sofia',
        authorId: 'sofia',
        votes: 84,
        blocks: [
          {
            type: 'paragraph',
            text: 'Unwrap before thawing — that one change fixes eighty percent of soggy frozen bread. When you freeze a loaf, moisture inside it turns to ice crystals. As it thaws while wrapped in foil and plastic, condensation forms directly on the inner surface of the wrap and reabsorbs into your crust, turning it rubbery before the oven even sees it.',
          },
          { type: 'subheading', text: 'A reliable two-stage refresh' },
          {
            type: 'paragraph',
            text: 'Pull the loaf out of all packaging and leave it on a wire rack at room temperature for two to three hours. Meanwhile, put a heavy metal baking tray (not glass, which can shatter from thermal shock) on the bottom of a cold oven and preheat to 205°C. Once the loaf is fully thawed and feels soft in the centre, spritz or brush its crust very lightly with water and place it directly on the oven rack above the preheated metal tray. Carefully pour 50 ml of hot water into the metal tray (wear oven gloves and step back from the steam burst), close the door quickly, and bake 12–15 minutes.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Skip steam if your crust is already dark and thick; for a dark loaf use 200°C dry heat for 10–12 minutes on the rack instead.',
              'For a loaf you forgot to thaw, bake straight from frozen at 160°C for 25 minutes wrapped loosely in foil, then unwrap and bake at 210°C for 10 minutes.',
              'Rest five minutes on a wire rack after reheating before slicing so steam redistributes into the crumb instead of escaping as a soggy gush.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Never put a frozen loaf in the microwave to thaw unless you plan to eat it within sixty seconds — microwaved starch turns tough and chewy as it cools. Slow air thawing on a rack followed by a hot oven refresh is still the best way to bring back that first-day snap.',
          },
        ],
      },
      {
        id: 'frz-maren',
        authorId: 'maren',
        votes: 61,
        blocks: [
          {
            type: 'paragraph',
            text: 'How you freeze the loaf matters as much as how you thaw it. Freeze only once the loaf is 100% cool — four hours after baking for a big country loaf. Freezing a slightly warm loaf traps steam inside the packaging, which forms large ice crystals on the crust and makes the crumb drier when thawed.',
          },
          {
            type: 'paragraph',
            text: 'I slice one loaf for weekday toast and freeze half whole for weekend lunch. Wrap the whole loaf in one snug layer of baking parchment first (so it does not stick to plastic), then one layer of foil, and press out excess air before sealing a freezer bag. Keep it away from strong-smelling foods in the freezer — sourdough crumb absorbs freezer odours remarkably well.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Label with bake date and flour blend; use within eight weeks for best crust and aroma.',
              'Refresh whole loaves in a fan-assisted oven by reducing temperature by about 15°C if your oven runs fierce with fan heat.',
              'For a half loaf with a cut face, brush the cut face lightly with olive oil or leave it uncovered only for the last three minutes of reheating so it does not dry into a board.',
            ],
          },
          {
            type: 'paragraph',
            text: 'A reheated loaf will not be identical to one twenty minutes out of the first bake, and it is better to say so honestly. Starches retrograde during freezing and reheating, which gives a slightly firmer, more satisfying chew — many people actually like reheated country bread with soup or olive oil more for that reason.',
          },
        ],
      },
    ],
  },
  {
    slug: 'dough-temperature-autolyse',
    title: 'How much does mixing water temperature really change bulk timing?',
    excerpt:
      'My flour sits in a cold pantry at 15°C and my levain comes off a 20°C counter. How do I calculate water temperature so my dough lands at a target after mixing?',
    body: 'I have started measuring dough temperature after mixing and I am shocked at how cold mine runs. Even with tap water that feels warm to the touch, my dough finishes mixing around 21°C because my flour is cold from the pantry and my glass mixing bowl pulls heat out. I keep reading about a friction factor and desired dough temperature formulas, which look intimidating. Can you explain a simple practical way to calculate what water temperature I need so my dough starts bulk at 25–26°C?',
    topicIds: ['crumb-fermentation', 'starters-levain'],
    votes: 55,
    reads: 670,
    askedBy: 'Liam O’Connor',
    askerDetail: 'Tracks dough temp, new to formulas',
    relatedSlugs: ['cool-kitchen-bulk-cues', 'levain-feed-ratio-peak', 'rye-autolyse-water'],
    sampleDraft:
      'For home-scale mixing you can ignore formal friction factors at first and just use the three-ingredient average: add the temperatures of flour, levain, and room (as an approximation of bowl air), divide by three, and adjust water temperature by roughly the difference. Mixing by hand adds very little friction heat — usually under 1°C.',
    diagram: {
      kind: 'hydration-bars',
      title: 'Water temperature needed',
      caption: 'To reach 25°C dough with 15°C flour and 20°C levain',
      markers: ['Tap 18°C', 'Water 28°C', 'Water 34°C'],
      values: [19, 22, 25],
    },
    answers: [
      {
        id: 'wat-dev',
        authorId: 'dev',
        votes: 112,
        blocks: [
          {
            type: 'paragraph',
            text: 'For hand-mixed home dough, the professional “desired dough temperature” formula simplifies nicely because hand mixing generates almost no mechanical friction heat. In a commercial spiral mixer, friction can add 6–10°C, which is where the friction factor in bakery textbooks comes from. When you mix by hand with a spatula and a few folds, friction adds roughly 0–2°C depending on dough stiffness.',
          },
          { type: 'subheading', text: 'The three-number home formula' },
          {
            type: 'paragraph',
            text: 'By weight and heat capacity, flour, water, and levain dominate your dough’s temperature. Multiply your target dough temperature by 3, then subtract your flour temperature and your levain temperature. The remainder is the water temperature you need. For example, if you want 25°C dough, your flour is 15°C, and your levain is 20°C: (25 × 3) − 15 − 20 = 40°C water. Because a cold glass bowl absorbs a couple of degrees from a small batch, start with 38–40°C water and test — never pour boiling or near-boiling water directly onto flour and levain together, since temperatures above 50°C begin killing yeast and scalding gluten.',
          },
          {
            type: 'list',
            style: 'number',
            items: [
              'Measure flour temperature by sticking your probe into the middle of the flour bag, not just the surface near the warm kitchen.',
              'Mix flour and water first and hold levain and salt aside for five minutes — letting flour and water meet at warm temperature before adding cold levain evens heat out gently.',
              'Measure final dough temperature with a clean digital probe in three spots (top, middle, bottom) after one set of folds, since temperature layers can differ by 2°C right after mixing.',
            ],
          },
          {
            type: 'paragraph',
            text: 'If you only need to raise a small batch of flour by 5°C, an even easier physical trick is warming your mixing bowl with hot tap water for two minutes and drying it before weighing flour in. That removes the cold-bowl heat sink without needing hotter water that risks shocking your levain.',
          },
        ],
      },
      {
        id: 'wat-amina',
        authorId: 'amina',
        votes: 77,
        blocks: [
          {
            type: 'paragraph',
            text: 'I track water temperature less religiously in summer and much more carefully in winter, because ambient humidity and flour temperature drift so much seasonally. My winter pantry flour can be 12°C while my levain is 24°C from a warm feeding spot, which makes a single “lukewarm water” instruction useless.',
          },
          {
            type: 'paragraph',
            text: 'One adjustment to Dev’s three-factor average: levain hydration is higher than dough hydration and levain mass in your recipe is smaller than flour mass, so for a 20% levain dough I use a slightly weighted mental model — roughly flour counts as 1.4 parts of temperature influence and levain as 0.4 parts, with water making up the remaining 1.2. In practice, a plain thermometer and two bakes of calibration beat exact math.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Use warm tap water around 36–38°C when room and flour are cold, then measure dough temperature — adjust next time by half the error in water temperature (if dough was 23°C instead of 25°C, raise water by 3–4°C next bake).',
              'Never pour 40°C water onto a stiff levain all at once; dilute the water with a third of the total flour or add levain after a five-minute autolyse.',
              'Keep notes per season: my summer mixing water is often cooler than my fridge tap in winter just to keep dough below 26°C.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Remember why 25–26°C is a target rather than a law: it is a comfortable middle ground where yeast gas production and sourdough acid production stay in balance for flavour. Dough mixed at 23°C simply takes longer to reach the same fermentation endpoint and often tastes slightly cleaner and less sour — that can be a feature if it fits your day.',
          },
        ],
      },
      {
        id: 'wat-elias',
        authorId: 'elias',
        votes: 35,
        blocks: [
          {
            type: 'paragraph',
            text: 'I do not own a fancy mixer, just a wooden spoon and a glass bowl, and I used to overthink water temperature until I realized how much heat my glass bowl was stealing from the dough. Cold glass has a high thermal mass: a 1.5 kg glass bowl straight from a 15°C kitchen pulls several degrees out of 700 g of dough water in minutes.',
          },
          {
            type: 'paragraph',
            text: 'Switching to a thin stainless-steel mixing bowl and rinsing it with hot tap water for twenty seconds before drying and weighing my flour fixed half of my cold-dough problem without changing water temperature at all. Steel has much lower specific heat capacity than a thick ceramic or glass bowl, so a briefly warmed steel bowl gives up very little heat to your dough.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Bring flour from a cold pantry into the kitchen an hour before mixing, or weigh it out and let the container sit on the counter during levain feeding.',
              'Warm your water in a mug in the kettle or microwave and stir well before using a thermometer — hot and cold layers in a mug give false readings.',
              'Check dough temperature after your first set of stretch-and-folds at 30 minutes, not only right after mixing; early folds distribute heat from warmer levain and any warmer pockets evenly.',
            ],
          },
          {
            type: 'paragraph',
            text: 'Small batches cool faster than big ones because they have more surface area relative to volume. If you bake a small 400 g flour test loaf in winter, expect its dough temperature to drop 1–2°C faster than a double batch and keep it covered with a lid or damp towel so surface evaporation does not cool it further.',
          },
        ],
      },
    ],
  },
  {
    slug: 'starter-mould-or-hooch',
    title: 'Grey liquid on top of my starter: is that hooch or a sign to throw it out?',
    excerpt:
      'After forgetting my starter on the counter for two days there is a thin layer of grey-brown liquid on top and a sharp smell. How do I tell normal hooch apart from harmful contamination?',
    body: 'I got busy and left my starter unfed on the counter for about 48 hours. This morning there is about half a centimetre of dark greyish liquid pooled on top and the starter underneath smells very strongly of vinegar and alcohol. There is no pink or orange colour, and I do not see fuzzy white spots on the surface, just some bubbles underneath the liquid layer. I have read that hooch is harmless and can be stirred back in or poured off, while other sources say never keep an old starter. Where is the sensible line between reviving a neglected starter and throwing it away?',
    topicIds: ['starters-levain'],
    votes: 44,
    reads: 530,
    askedBy: 'Freja Lind',
    askerDetail: 'Maintains one home starter',
    relatedSlugs: [
      'sourdough-starter-weekend-away',
      'levain-feed-ratio-peak',
      'discard-pizza-skillet',
    ],
    sampleDraft:
      'Clear to grey-brown liquid (hooch) with a boozy, vinegary smell is normal alcohol and water separation from a hungry starter. Pour it off, stir down, and feed twice at 1:3:3 before baking. The line is visual and olfactory: any pink, orange, green, or black tint, fuzzy patches, or a cheesy/rotten smell means discard the batch immediately.',
    diagram: {
      kind: 'retard-timeline',
      title: 'Revival decision path',
      caption: 'Checks before rebuilding',
      markers: ['Inspect', 'Pour off', 'Feed ×2'],
      values: [1, 2, 3],
    },
    answers: [
      {
        id: 'hooch-amina',
        authorId: 'amina',
        votes: 143,
        blocks: [
          {
            type: 'paragraph',
            text: 'Hooch is simply alcohol and water that your microbial culture produced and excreted after consuming the available sugars in its last meal. As fermentation slows and gas pressure drops, that liquid — a mix of ethanol, water, and organic acids — separates and rises or pools on top. Its grey or brownish tint usually comes from oxidized bran and flour pigments plus trace oxidation of alcohol, and by itself it is not a mould signal.',
          },
          { type: 'subheading', text: 'What is safe to revive, and what is not' },
          {
            type: 'paragraph',
            text: 'Pour the liquid off rather than stirring it back in if your starter already smells very sharp and vinegary; stirring hooch back in adds back acetic acid and alcohol without adding food, which can make the dough taste overly sour and retard yeast. Scoop from the middle of the starter below the surface film (avoiding any dried crust ring on the glass) and feed 20 g starter with 60 g flour and 60 g water in a clean jar. Give it two clean feeds 12 hours apart in a warm spot before using it to leaven bread.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Throw the whole culture out without tasting or sniffing closely if you see pink, orange, reddish streaks, or green/black fuzz anywhere on the surface, on the lid, or on dried starter smears on the jar walls.',
              'Also discard if it smells putrid, rancid, or distinctly cheesy rather than sour/alcoholic — those odours point to spoilage organisms other than normal sourdough microbes.',
              'Wash and scald the glass jar with hot soapy water (or run through a dishwasher cycle) before moving a revived starter back into it; old dried sourdough crust on jar rims is a common harbour for surface mould.',
            ],
          },
          {
            type: 'paragraph',
            text: 'One important reassurance: a very sour, alcohol-smelling starter after 48 hours unfed is usually lower in yeast activity simply because yeast ran out of food and are stressed by acid. Two or three fresh feeds dilute acidity and restore yeast numbers quickly. Never try to bake a loaf with a starter that is just barely revived once — a weak levain in dough makes dense, disappointing bread and wastes good flour.',
          },
          {
            type: 'quote',
            text: 'Colour and texture decide safety; smell and rise decide baking strength.',
          },
        ],
      },
      {
        id: 'hooch-maren',
        authorId: 'maren',
        votes: 89,
        blocks: [
          {
            type: 'paragraph',
            text: 'I keep a backup of my starter in two ways so a neglected jar is an inconvenience rather than a crisis. First, I keep a small portion of stiff starter (fed with half the water of my liquid levain) in the fridge and feed it only once a week — stiffer starters acidify more slowly. Second, I dry a thin smear of active levain on parchment once a month and store the flakes in a labelled jar in a cool cupboard.',
          },
          {
            type: 'paragraph',
            text: 'When a counter starter gets very hungry and grows hooch, I do a “washing” refresh if the smell is strongly alcoholic. Put 15 g of healthy-looking starter from the middle into a small sieve or bowl, mix with 45 g of fresh water to break up the gluten matrix, then add 45 g of fresh flour and stir until smooth. This dilutes excess acid in one step instead of making the microbes fight through a high-acid environment while waking up.',
          },
          {
            type: 'list',
            style: 'bullet',
            items: [
              'Expect 6–12 hours after the first refresh for bubbles to reappear at room temperature, and do not judge revival by that first feed alone.',
              'After two strong rises with a clean domed peak, your starter is ready to build a levain for dough.',
              'If a jar is neglected frequently, move to once-daily larger feeds (1:3:3) or refrigerate it — room-temperature 1:2:2 twice a day assumes you are actually home twice a day.',
            ],
          },
          {
            type: 'paragraph',
            text: 'And if you ever feel uncertain about what you are looking at on the surface, starting a new starter from fresh flour and water takes five days of patience and costs less than a kilogram of flour. Keeping a genuinely doubtful culture is never worth the risk of an unpleasant bake.',
          },
        ],
      },
    ],
  },
)

questions.push({
  slug: 'cold-proof-shaping-timing',
  title: 'Should I shape straight after bulk or give dough a short rest before refrigerating?',
  excerpt:
    'Recipes disagree on whether the cold retard should start right after shaping or after 30–45 minutes on the counter. My fridge is 5°C and I mix with 18% levain. What difference does that counter rest actually make?',
  body: 'I bake country boules with 18% levain and a 76% hydration dough that finishes mixing around 25°C. After bulk in a 22°C room, I pre-shape, rest 25 minutes, shape into bannetons, and refrigerate at 5°C for 12 hours. Some guides say to pop the bannetons into the fridge within five minutes of shaping; others say to leave them on the counter for 45–60 minutes first so fermentation gets a head start. Since I already give a 25-minute bench rest before final shaping, how much fermentation happens during that 30-minute post-shape counter rest versus during a 12-hour cold retard, and what should I watch on the dough surface before closing the fridge door?',
  topicIds: ['country-loaves', 'crumb-fermentation'],
  votes: 41,
  reads: 410,
  askedBy: 'Alba Serra',
  askerDetail: 'New to overnight cold retard',
  relatedSlugs: [
    'dough-spreads-after-scoring',
    'cool-kitchen-bulk-cues',
    'dough-temperature-autolyse',
  ],
  sampleDraft:
    'A 30–45 minute rest at 22°C after shaping lets surface tension set and gives yeast a predictable push before the fridge slows them down. With a 5°C fridge I would aim to refrigerate once the dough looks slightly puffy at the seams rather than timing only by the clock, and cover loosely so the surface does not dry.',
  diagram: {
    kind: 'retard-timeline',
    title: 'Post-shape temperature curve',
    caption: 'Dough core temperature through 45 min counter rest then refrigeration',
    markers: ['0 min', '30 min', '12 hr'],
    values: [25, 24, 8],
  },
  answers: [],
})

// Build-time integrity checks (pure data, verified by item tests).
export const featuredQuestion = questions[0]
export const defaultTopic = topics[0]

export function questionBySlug(slug: string | null | undefined): Question {
  if (!slug) return featuredQuestion
  return questions.find((question) => question.slug === slug) ?? featuredQuestion
}

export function topicBySlug(slug: string | null | undefined): Topic {
  if (!slug) return defaultTopic
  return topics.find((topic) => topic.id === slug) ?? defaultTopic
}

export function questionsForTopic(topicId: string): Question[] {
  return questions.filter((question) => question.topicIds.includes(topicId))
}

export function strongestQuestionForContributor(contributorId: ContributorId): Question {
  let best: { question: Question; votes: number } | null = null
  for (const question of questions) {
    for (const answer of question.answers) {
      if (answer.authorId !== contributorId) continue
      if (!best || answer.votes > best.votes) best = { question, votes: answer.votes }
    }
  }
  return best ? best.question : featuredQuestion
}

export function strongestAnswerForContributor(contributorId: ContributorId): Answer | null {
  let best: Answer | null = null
  for (const question of questions) {
    for (const answer of question.answers) {
      if (answer.authorId === contributorId && (!best || answer.votes > best.votes))
        best = answer
    }
  }
  return best
}

export function countAnswerWords(text: string): number {
  const normalized = text.replace(
    /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Hangul}]/gu,
    ' $& ',
  )
  return normalized.match(/[\p{L}\p{N}]+(?:['’][\p{L}\p{N}]+)*/gu)?.length ?? 0
}

export function countWordsInBlocks(blocks: AnswerBlock[]): number {
  const text = blocks
    .map((block) => {
      if (block.type === 'list') return block.items.join(' ')
      return block.text
    })
    .join(' ')
  return countAnswerWords(text)
}

export function answerPlainText(answer: Answer): string {
  return answer.blocks
    .map((block) => (block.type === 'list' ? block.items.join(' ') : block.text))
    .join(' ')
}
