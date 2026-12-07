export type StoryCardId =
  | 'hidden-in-plain-sight'
  | 'wood-preserving-science'
  | 'natural-mineral-pigments'
  | 'five-color-symbolism'
  | 'architectural-history'
  | 'living-craftsmanship';

export interface StoryCard {
  id: StoryCardId;
  number: number;
  category: string;
  title: string;
  lead: string;
  body: string;
  fieldNote: string;
  figureCaption: string;
  featuredExpression?: {
    phrase: string;
    meaning: string;
  };
}

export interface QuizQuestion {
  id: string;
  number: number;
  claim: string;
  isFact: boolean;
  explanation: string;
  topic: string;
}

export interface EnglishExpression {
  id: string;
  phrase: string;
  meaning: string;
  example: string;
  usageTip: string;
}

export const STORY_CARDS: StoryCard[] = [
  {
    id: 'hidden-in-plain-sight',
    number: 1,
    category: 'The Surprising Truth',
    title: 'Hidden in Plain Sight',
    lead: 'Look up beneath the sweeping eaves of a Korean palace.',
    body: 'Most visitors assume those luminous bands of jade green and vermilion red—called Dancheong ("vermilion and blue-green")—exist purely as royal ornament. In reality, an ingenious system of traditional wood-preserving science has been hidden in plain sight above visitors\' heads for centuries.',
    fieldNote:
      'Palace halls were built from Korean red pine, a strong yet porous wood that needed reliable protection from Korea\'s harsh seasons.',
    figureCaption: 'Fig. 1 — Painted wooden eaves and rafters beneath a palace roofline.',
    featuredExpression: {
      phrase: 'hidden in plain sight',
      meaning: 'easy to see, yet rarely noticed or understood for what it really is',
    },
  },
  {
    id: 'wood-preserving-science',
    number: 2,
    category: 'Wood-Preserving Science',
    title: 'Armor for Korean Pine',
    lead: 'Pine wood breathes, swells, and splits when left bare.',
    body: 'Korea\'s climate swings from humid monsoon summers and intense UV sunlight to crisp, freezing winters. Unpainted timber absorbs rainwater, warps, and rots. By brushing on layered mineral primers and protective topcoats, craftsmen sealed the wood\'s surface so palace halls could stand the test of time.',
    fieldNote:
      'Thick base coats also hid natural knots, pitch streaks, and small shrinkage cracks in raw pine rafters.',
    figureCaption: 'Fig. 2 — Cross-section of sealed pine timber deflecting rain, sun, and pests.',
    featuredExpression: {
      phrase: 'stand the test of time',
      meaning: 'to remain strong, useful, or admired for a very long period',
    },
  },
  {
    id: 'natural-mineral-pigments',
    number: 3,
    category: 'Natural Mineral Pigments',
    title: 'Earth, Stone, and Shell',
    lead: 'Traditional palace paint was ground from nature, never plastic.',
    body: 'Master painters pulverized natural minerals—celadonite and malachite for jade green, cinnabar and iron-rich earth for vermilion red, yellow ochre, crushed clam shells for white, and pine soot for black—binding them with natural hide glue. Rich in copper and iron compounds, these mineral coats naturally helped ward off wood-boring insects and fungal decay.',
    fieldNote:
      'Celadonite green earth (noerok), prized for the signature jade base coat, created a breathable yet durable shield.',
    figureCaption: 'Fig. 3 — Ground mineral pigments, clam-shell white, and pine soot in ceramic bowls.',
    featuredExpression: {
      phrase: 'ward off',
      meaning: 'to keep away or protect against something harmful or unwanted',
    },
  },
  {
    id: 'five-color-symbolism',
    number: 4,
    category: 'Five-Color Symbolism',
    title: 'Five Colors of Harmony',
    lead: 'Every hue under the eaves carries cosmic meaning.',
    body: 'Dancheong draws from Obangsaek, the traditional five-color cosmology linking colors with directions, seasons, and elements: blue-green for East and Wood, vermilion red for South and Fire, yellow for Center and Earth, white for West and Metal, and black for North and Water. Together, they turn a wooden roof into a blessing for balance and protection.',
    fieldNote:
      'Pairing cool jade green with warm vermilion red visually balanced the symbolic elements of Wood and Fire across palace ceilings.',
    figureCaption: 'Fig. 4 — Traditional five-color compass rosette symbolizing cosmic balance.',
  },
  {
    id: 'architectural-history',
    number: 5,
    category: 'Architectural History',
    title: 'Marks of Rank and Sacred Space',
    lead: 'Color told visitors exactly where they stood.',
    body: 'Dancheong traces back more than 1,500 years to ancient Goguryeo tomb murals and early Buddhist temples. During the Joseon Dynasty (1392–1897), strict royal laws regulated its use: lavish brocade-like patterns adorned throne halls and sacred shrines, simpler banded beams marked outer gates, and ordinary homes stayed unpainted natural wood.',
    fieldNote:
      'On your next palace tour, compare a quiet outer gate with the main throne hall—the intricacy of the lotus motifs signals the building\'s rank.',
    figureCaption: 'Fig. 5 — Tiered royal palace roof contrasted with an unpainted traditional cottage.',
  },
  {
    id: 'living-craftsmanship',
    number: 6,
    category: 'Living Heritage',
    title: 'Kept Alive by Master Hands',
    lead: 'Centuries of chemistry, cosmology, and brushwork in every beam.',
    body: 'Painting a single palace bay requires extraordinary craft: carpenters dress the pine, artisans tap chalk through perforated paper stencils, and master brushworkers apply each mineral shade by hand. Today, Korea\'s designated National Intangible Cultural Heritage painters keep these methods alive so historic palaces continue to stand the test of time.',
    fieldNote:
      'Source: Adapted from the Encyclopedia of Korean Folk Culture (National Folk Museum of Korea).',
    figureCaption: 'Fig. 6 — Hand-brushed lotus and pine motif on a restored palace timber beam.',
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    number: 1,
    topic: 'Protective Purpose',
    claim: 'Dancheong was painted on Korean palaces purely as colorful royal decoration.',
    isFact: false,
    explanation:
      'Although Dancheong looks majestic, its primary practical job was preserving soft Korean pine wood from moisture, harsh sunlight, cracking, and insects.',
  },
  {
    id: 'q2',
    number: 2,
    topic: 'Mineral Pigments',
    claim: 'Traditional Dancheong pigments were ground from natural minerals, clam shells, and pine soot.',
    isFact: true,
    explanation:
      'Artisans crushed stones such as celadonite, malachite, cinnabar, and red iron earth, mixing them with natural hide glue to coat wooden beams.',
  },
  {
    id: 'q3',
    number: 3,
    topic: 'Royal Laws',
    claim: 'During the Joseon Dynasty, ordinary citizens were free to paint bright palace Dancheong on their own houses.',
    isFact: false,
    explanation:
      'Strict royal regulations restricted elaborate Dancheong to palaces, royal shrines, and Buddhist temples. Everyday homes remained unpainted wood.',
  },
  {
    id: 'q4',
    number: 4,
    topic: 'Five-Color Cosmology',
    claim: 'The five core colors of Dancheong represent the five cardinal directions, seasons, and natural elements.',
    isFact: true,
    explanation:
      'Known as Obangsaek, blue-green (East), red (South), yellow (Center), white (West), and black (North) symbolize cosmic harmony and safety.',
  },
  {
    id: 'q5',
    number: 5,
    topic: 'Natural Preservative',
    claim: 'Natural mineral pigments in Dancheong helped ward off wood-boring insects and slow down decay.',
    isFact: true,
    explanation:
      'Dense mineral coats—especially copper- and iron-rich earth pigments—sealed pine timber pores and naturally deterred pests and fungal rot.',
  },
];

export const ENGLISH_EXPRESSIONS: EnglishExpression[] = [
  {
    id: 'hidden-in-plain-sight',
    phrase: 'hidden in plain sight',
    meaning: 'Easy to see, yet rarely noticed or understood for what it really is.',
    example:
      'The palace\'s wooden armor has been hidden in plain sight above visitors\' heads for centuries.',
    usageTip:
      'Use this idiom when something important sits right in front of people, yet its true meaning goes unnoticed.',
  },
  {
    id: 'stand-the-test-of-time',
    phrase: 'stand the test of time',
    meaning: 'To remain strong, useful, or admired for a very long period.',
    example:
      'Layered mineral pigments helped Joseon wooden halls stand the test of time.',
    usageTip:
      'Ideal for describing buildings, traditions, or craft techniques that endure across centuries.',
  },
  {
    id: 'ward-off',
    phrase: 'ward off',
    meaning: 'To keep away or protect against something harmful or unwanted.',
    example:
      'Copper-rich mineral pigments helped ward off wood-boring insects and moisture.',
    usageTip:
      'A useful phrasal verb for defending against pests, bad weather, illness, or misfortune.',
  },
];

/** Deterministic display order for the meaning cards so pairs never line up trivially. */
export const SHUFFLED_MEANING_IDS: string[] = [
  'ward-off',
  'hidden-in-plain-sight',
  'stand-the-test-of-time',
];
