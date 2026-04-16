export type BehaviorKey =
  | "repeating"
  | "agitation"
  | "accusing"
  | "wandering"
  | "bathing"
  | "hallucinations"
  | "general";

export interface DecoderResult {
  label: string;
  why: string[];
  dont: string[];
  say: string[];
  tryNext: string[];
}

export const BEHAVIORS: { key: BehaviorKey; label: string }[] = [
  { key: "repeating", label: "Repeating questions" },
  { key: "agitation", label: "Agitation / yelling" },
  { key: "accusing", label: "Accusing me of stealing" },
  { key: "wandering", label: "Wandering / trying to leave" },
  { key: "bathing", label: "Refusing bathing" },
  { key: "hallucinations", label: "Hallucinations" },
];

const RESPONSES: Record<BehaviorKey, DecoderResult> = {
  repeating: {
    label: "Repeating questions",
    why: [
      "Memory loss — they truly don't remember asking",
      "Anxiety and a need for reassurance",
    ],
    dont: [
      "Don't say “I already told you”",
      "Don't show frustration",
      "Don't argue",
    ],
    say: [
      "“You're safe. Everything is okay.”",
      "“We already took care of that.”",
      "“I'm here with you.”",
    ],
    tryNext: [
      "Gently redirect to another activity",
      "Show a calendar or write the answer down",
      "Offer tea or a calming routine",
    ],
  },
  agitation: {
    label: "Agitation or yelling",
    why: [
      "Overstimulation (noise, lights)",
      "Pain, hunger, or discomfort",
      "Fear or confusion",
    ],
    dont: [
      "Don't argue",
      "Don't raise your voice",
      "Don't restrain unless necessary for safety",
    ],
    say: [
      "“I'm here with you. You're safe.”",
      "“Tell me what you need.”",
      "“Let's slow down together.”",
    ],
    tryNext: [
      "Reduce noise and lights",
      "Offer water or check bathroom needs",
      "Sit calmly beside them",
    ],
  },
  accusing: {
    label: "Accusations of stealing",
    why: [
      "Memory gaps causing suspicion",
      "Confusion and fear",
    ],
    dont: [
      "Don't argue or defend aggressively",
      "Don't say “you're wrong”",
    ],
    say: [
      "“Let's look for it together.”",
      "“I'll help you find it.”",
      "“We'll figure it out.”",
    ],
    tryNext: [
      "Help search calmly",
      "Keep items in consistent places",
      "Redirect after a few minutes",
    ],
  },
  wandering: {
    label: "Wandering or trying to leave",
    why: [
      "Restlessness or boredom",
      "Looking for something familiar",
      "Confusion about place",
    ],
    dont: [
      "Don't block aggressively",
      "Don't yell or panic",
    ],
    say: [
      "“Let's go together.”",
      "“We'll take a walk.”",
      "“You're safe here.”",
    ],
    tryNext: [
      "Offer a short supervised walk",
      "Redirect to a simple activity",
      "Maintain routine",
    ],
  },
  bathing: {
    label: "Refusing bathing",
    why: [
      "Fear of falling",
      "Feeling cold or uncomfortable",
      "Embarrassment",
    ],
    dont: [
      "Don't force",
      "Don't rush",
      "Don't shame",
    ],
    say: [
      "“Let's freshen up together.”",
      "“I'll help you.”",
      "“We'll go slowly.”",
    ],
    tryNext: [
      "Warm the room first",
      "Break it into small steps",
      "Try again later if needed",
    ],
  },
  hallucinations: {
    label: "Hallucinations",
    why: [
      "Brain misinterpreting reality",
      "Lighting or shadows",
      "Medication or illness",
    ],
    dont: [
      "Don't say “that's not real”",
      "Don't dismiss their fear",
    ],
    say: [
      "“That sounds scary. I'm here.”",
      "“You're safe with me.”",
      "“I understand how you feel.”",
    ],
    tryNext: [
      "Improve lighting",
      "Reduce shadows",
      "Sit calmly and reassure",
    ],
  },
  general: {
    label: "General distress",
    why: [
      "An unmet need: hunger, thirst, pain, bathroom, tiredness",
      "Overstimulation or a change in routine",
      "Feeling confused, unsafe, or alone",
    ],
    dont: [
      "Don't try to reason or correct",
      "Don't rush them",
      "Don't take their words personally",
    ],
    say: [
      "“You're safe. I'm here.”",
      "“Everything is okay.”",
      "“We'll get through this together.”",
    ],
    tryNext: [
      "Offer water and check for basic needs",
      "Lower noise and lights",
      "Sit close, hold their hand, breathe slowly",
    ],
  },
};

const KEYWORDS: { key: BehaviorKey; words: string[] }[] = [
  { key: "repeating", words: ["again", "repeat", "same question", "keeps asking", "over and over", "asks me"] },
  { key: "agitation", words: ["yell", "scream", "angry", "agitat", "upset", "shout", "hit", "aggress"] },
  { key: "accusing", words: ["steal", "stole", "took my", "hid my", "accus", "blame"] },
  { key: "wandering", words: ["leave", "wander", "go home", "front door", "escape", "walk out", "lost"] },
  { key: "bathing", words: ["bath", "shower", "wash", "hygiene", "smell"] },
  { key: "hallucinations", words: ["see things", "hear voice", "people in", "hallucin", "seeing things", "not there"] },
];

export function decodeFromText(text: string): DecoderResult {
  const lower = text.toLowerCase();
  for (const { key, words } of KEYWORDS) {
    if (words.some((w) => lower.includes(w))) {
      return RESPONSES[key] ?? RESPONSES.general;
    }
  }
  return RESPONSES.general;
}

export function decodeFromBehavior(key: BehaviorKey): DecoderResult {
  return RESPONSES[key] ?? RESPONSES.general;
}

export const URGENT_QUESTIONS = [
  "Did this start suddenly?",
  "Was there a fall?",
  "Is there fever?",
  "Is there sudden confusion or rapid change?",
  "Is anyone in immediate danger?",
];
