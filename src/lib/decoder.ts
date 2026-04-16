export type BehaviorKey =
  | "repeating"
  | "agitation"
  | "accusing"
  | "wandering"
  | "bathing"
  | "hallucinations"
  | "sleep"
  | "medication"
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
  { key: "sleep", label: "Sleep issues" },
  { key: "medication", label: "Medication resistance" },
];

const RESPONSES: Record<BehaviorKey, DecoderResult> = {
  repeating: {
    label: "Repeating questions",
    why: [
      "Short-term memory loss — they truly don't remember asking",
      "Anxiety or feeling unsafe",
      "Looking for reassurance, not information",
    ],
    dont: [
      "Don't say 'I already told you'",
      "Don't sigh or show frustration",
      "Don't quiz them or test their memory",
    ],
    say: [
      "“That's a good question. Let me tell you…”",
      "“You're safe. I'm right here.”",
      "“We have plenty of time.”",
    ],
    tryNext: [
      "Answer calmly each time, as if it's the first",
      "Write the answer on a notecard they can see",
      "Gently redirect to a simple activity (folding, music)",
    ],
  },
  agitation: {
    label: "Agitation or yelling",
    why: [
      "Overstimulation (noise, lights, too many people)",
      "Pain, hunger, thirst, or needing the bathroom",
      "Fear or confusion about surroundings",
    ],
    dont: [
      "Don't raise your voice or argue back",
      "Don't restrain or corner them",
      "Don't take it personally",
    ],
    say: [
      "“I'm here with you. You're safe.”",
      "“Tell me what you need. I'm listening.”",
      "“Let's take a breath together.”",
    ],
    tryNext: [
      "Lower lights, turn off TV, reduce noise",
      "Offer water and check for pain or bathroom needs",
      "Sit beside them quietly — your calm is contagious",
    ],
  },
  accusing: {
    label: "Accusations of stealing",
    why: [
      "They forgot where they put the item",
      "Loss of control feels frightening — blame is a coping reflex",
      "Memory gaps get filled with explanations that feel true to them",
    ],
    dont: [
      "Don't defend yourself or argue",
      "Don't say 'You lost it again'",
      "Don't take the accusation personally",
    ],
    say: [
      "“That's frustrating. Let's look together.”",
      "“I'll help you find it.”",
      "“We'll figure this out.”",
    ],
    tryNext: [
      "Help search common hiding spots (drawers, under pillows, coat pockets)",
      "Keep duplicates of frequently 'lost' items (purse, glasses, keys)",
      "Once found, quietly note the spot for next time",
    ],
  },
  wandering: {
    label: "Wandering or trying to leave",
    why: [
      "Looking for something familiar from the past (work, home, a parent)",
      "Restlessness, boredom, or excess energy",
      "A basic need: bathroom, hunger, discomfort",
    ],
    dont: [
      "Don't block the door forcefully",
      "Don't say 'You can't leave'",
      "Don't argue about where 'home' is",
    ],
    say: [
      "“Let's walk together for a bit.”",
      "“Tell me about home — what do you miss?”",
      "“Dinner is almost ready. Come sit with me.”",
    ],
    tryNext: [
      "Walk with them, then gently loop back inside",
      "Offer a snack or warm drink to settle them",
      "Use door alarms and consider an ID bracelet for safety",
    ],
  },
  bathing: {
    label: "Refusing bathing",
    why: [
      "Fear of water, slipping, or feeling cold and exposed",
      "Loss of privacy feels frightening or shameful",
      "They may not remember when they last bathed",
    ],
    dont: [
      "Don't force or rush them",
      "Don't argue about whether they need it",
      "Don't strip them before the room is warm and ready",
    ],
    say: [
      "“Let's get you comfortable and warm.”",
      "“I'll be right here the whole time.”",
      "“Just your hands and face today — that's plenty.”",
    ],
    tryNext: [
      "Warm the bathroom first; have towels ready",
      "Try a sponge bath or no-rinse wipes instead",
      "Offer choice: 'Now or after lunch?' — control reduces resistance",
    ],
  },
  hallucinations: {
    label: "Hallucinations",
    why: [
      "Brain changes from dementia",
      "Poor lighting, shadows, or reflections",
      "Possible infection (UTI), medication side effect, or dehydration",
    ],
    dont: [
      "Don't argue that it isn't real",
      "Don't laugh or dismiss it",
      "Don't show fear yourself",
    ],
    say: [
      "“I see this is upsetting you. I'm here.”",
      "“You're safe with me.”",
      "“Let's go to another room together.”",
    ],
    tryNext: [
      "Turn on more lights, close curtains, cover mirrors if needed",
      "Redirect to a calming activity or different room",
      "If new or sudden — call the doctor (rule out UTI or medication issue)",
    ],
  },
  sleep: {
    label: "Sleep issues",
    why: [
      "Disrupted internal body clock",
      "Daytime napping or too little daytime activity",
      "Pain, full bladder, or fear of the dark",
    ],
    dont: [
      "Don't argue about what time it is",
      "Don't turn on bright overhead lights",
      "Don't offer caffeine or heavy food late",
    ],
    say: [
      "“It's still nighttime. I'm right here.”",
      "“Let's rest a little longer together.”",
      "“You're safe. Everything is okay.”",
    ],
    tryNext: [
      "Use a soft nightlight; keep the bedroom familiar",
      "Encourage daylight, walks, and activity earlier in the day",
      "Offer the bathroom, water, and check for discomfort",
    ],
  },
  medication: {
    label: "Medication resistance",
    why: [
      "Doesn't understand why — feels like being controlled",
      "Bad taste, trouble swallowing, or past unpleasant experience",
      "Suspicion or fear (a symptom, not stubbornness)",
    ],
    dont: [
      "Don't force or hide pills in a way that breaks trust",
      "Don't argue or lecture about health",
      "Don't make it a battle right now — try again in 15 minutes",
    ],
    say: [
      "“The doctor sent this to help you feel better.”",
      "“Just this small one. I'll have my vitamin too.”",
      "“Let's try again in a little while.”",
    ],
    tryNext: [
      "Offer with applesauce, yogurt, or a favorite drink",
      "Try at a different time of day when they're calmer",
      "Ask the pharmacist about liquid forms or easier alternatives",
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
  { key: "hallucin", words: ["see", "hear voice", "people in", "hallucin", "seeing things", "not there"] }, // typo-safe key handled below
  { key: "sleep", words: ["sleep", "night", "awake", "wake up", "bed", "tired"] },
  { key: "medication", words: ["pill", "medic", "medication", "won't take", "spit"] },
];

export function decodeFromText(text: string): DecoderResult {
  const lower = text.toLowerCase();
  for (const { key, words } of KEYWORDS) {
    if (words.some((w) => lower.includes(w))) {
      const safeKey = (key === ("hallucin" as BehaviorKey) ? "hallucinations" : key) as BehaviorKey;
      return RESPONSES[safeKey] ?? RESPONSES.general;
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
