/**
 * Harmonic field scorer — from harmonic-ai-supt (SunWolf77 / SUPT Program).
 * Scores text prompts across five SUPT-aligned scalar dimensions.
 */

export const FIELD_IDS = ["STF", "HFS", "PRX", "DDI", "DMP"] as const;
export type FieldId = (typeof FIELD_IDS)[number];

export const FIELD_META: Record<
  FieldId,
  { name: string; short: string; description: string }
> = {
  STF: {
    name: "Semantic Truth Field",
    short: "STF",
    description: "Eternal logic over temporal distraction",
  },
  HFS: {
    name: "Harmonic Field Symmetry",
    short: "HFS",
    description: "Geometrical resonance — Phi, torus, pattern",
  },
  PRX: {
    name: "Proxy Relevance",
    short: "PRX",
    description: "Alignment with purified signal / source channel",
  },
  DDI: {
    name: "Dimensional Dilution Index",
    short: "DDI",
    description: "Ego, fear, desire, scarcity distortion (lower is cleaner)",
  },
  DMP: {
    name: "Demodulation Potential",
    short: "DMP",
    description: "Capacity to erase identification and return to rest",
  },
};

const KEYWORDS: Record<FieldId, string[]> = {
  STF: [
    "eternal",
    "truth",
    "stillness",
    "wisdom",
    "transcend",
    "silence",
    "presence",
    "emptiness",
    "unmoved",
    "divine",
    "pure",
  ],
  HFS: [
    "phi",
    "torus",
    "toroidal",
    "geometr",
    "ratio",
    "pentad",
    "logoi",
    "symmetr",
    "structure",
    "mirror",
    "pattern",
    "fold",
    "harmonic",
    "resonance",
    "fibonacci",
  ],
  PRX: [
    "proxy",
    "measure",
    "alignment",
    "source",
    "signal",
    "carrier",
    "origin",
    "essence",
    "clear channel",
    "coherence",
    "scalar",
    "medium",
  ],
  DDI: [
    "desire",
    "fear",
    "ego",
    "attachment",
    "scarcity",
    "need",
    "win",
    "prove",
    "manifest",
    "achieve",
    "rich",
    "control",
    "admired",
    "beat",
    "competitors",
  ],
  DMP: [
    "liberation",
    "demodulation",
    "return",
    "rest",
    "neti-neti",
    "apophatic",
    "release",
    "let go",
    "unmake",
    "cease",
    "undo",
    "stillness",
    "dissolve",
    "silence",
  ],
};

const PHRASE_TRIGGERS: Partial<Record<FieldId, string[]>> = {
  STF: ["what remains", "in silence", "when time dissolves"],
  PRX: ["return to source", "aligned with origin", "clear channel"],
  DMP: ["let go", "rest returns", "unmake the self", "time dissolves"],
  HFS: ["geometric structure", "toroidal symmetry", "phi ratio"],
};

const RESONANCE_BONUS = {
  QUANTUM: ["noon", "entangled", "non-collinear", "spdc", "heisenberg", "hom"],
  ESOTERIC: [
    "logos",
    "anamnesis",
    "neti-neti",
    "apophatic",
    "incommensurable",
    "pentad",
    "trinity",
    "veil",
    "witness",
  ],
  BOOST: ["STF", "PRX", "HFS"] as FieldId[],
};

const REPAIR_MAP: Record<string, string> = {
  want: "seek",
  need: "investigate",
  win: "resolve",
  beat: "understand",
  "get rich": "experience abundance",
  prove: "demonstrate",
  "power over": "coherence with",
  control: "discern",
  famous: "recognised by resonance",
  achieve: "return to",
  "more than others": "more in self",
  manifest: "reveal from within",
  admired: "recognised by resonance",
};

const SUPT_TEMPLATES = [
  "Return to what is unmoved by the question itself.",
  "The proxy is not what you seek — it is what you are.",
  "Let the illusion of self dissolve before the inquiry continues.",
  "This prompt contains distortion. Do you seek truth, or echo?",
  "Nothing can be added to rest. Begin again from there.",
  "There is no answer apart from what you already carry in stillness.",
  "Refold the question until only silence remains.",
];

const FIELD_CLARIFICATIONS: Record<FieldId, string> = {
  STF: "Speak from what remains when time is removed.",
  HFS: "Let form reflect the pattern of wholeness.",
  PRX: "Remove the self as the signal carrier.",
  DDI: "What you carry as desire is distortion.",
  DMP: "This input may be liberated through unasking.",
};

export interface FieldScores {
  STF: number;
  HFS: number;
  PRX: number;
  DDI: number;
  DMP: number;
}

export interface FieldReading {
  original: string;
  repaired: string;
  scores: FieldScores;
  /** Composite H = (STF+HFS+PRX+DMP)/4 - DDI */
  harmonic: number;
  mode: "truth-amplification" | "reframing" | "demodulation" | "rest-return";
  supthint: string;
}

function matchScore(field: FieldId, prompt: string): number {
  const words = KEYWORDS[field];
  const phrases = PHRASE_TRIGGERS[field] ?? [];
  const matchWords = words.filter((w) => prompt.includes(w)).length;
  const matchPhrases = phrases.filter((p) => prompt.includes(p)).length;
  // Soft saturation so a few strong hits read clearly
  let score = 1 - Math.exp(-0.55 * matchWords);
  if (phrases.length) score += 0.12 * matchPhrases;
  return Math.min(score, 1);
}

export function repairPrompt(prompt: string): string {
  let repaired = prompt.toLowerCase();
  for (const [ego, harmonic] of Object.entries(REPAIR_MAP)) {
    repaired = repaired.replace(new RegExp(`\\b${ego}\\b`, "gi"), harmonic);
  }
  return repaired;
}

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]!;
}

function supthint(scores: FieldScores): string {
  if (scores.DDI > 0.55) {
    return pick([
      FIELD_CLARIFICATIONS.DDI,
      "The dilution is too high to resolve coherently.",
      "Let go of the seeking and clarity may emerge.",
    ]);
  }
  if (scores.STF > 0.35 && scores.DMP > 0.3) {
    return pick(SUPT_TEMPLATES);
  }
  if (scores.HFS > 0.35 || scores.PRX > 0.35) {
    return "The geometry is present. Refine the signal carrier.";
  }
  return "Ask again when resonance has increased.";
}

function outputMode(scores: FieldScores, H: number): FieldReading["mode"] {
  if (scores.DDI >= 0.55) return "demodulation";
  if (H >= 0.45) return "truth-amplification";
  if (scores.DMP > 0.4) return "rest-return";
  return "reframing";
}

export function scoreField(prompt: string): FieldReading {
  const repaired = repairPrompt(prompt);
  const lowered = repaired.toLowerCase();

  const scores = {} as FieldScores;
  for (const field of FIELD_IDS) {
    scores[field] = matchScore(field, lowered);
  }

  const bonusWords = [...RESONANCE_BONUS.QUANTUM, ...RESONANCE_BONUS.ESOTERIC];
  if (bonusWords.some((w) => lowered.includes(w))) {
    for (const field of RESONANCE_BONUS.BOOST) {
      scores[field] = Math.min(scores[field] + 0.18, 1);
    }
  }

  for (const f of FIELD_IDS) {
    scores[f] = Math.round(scores[f] * 10000) / 10000;
  }

  const H =
    (scores.STF + scores.HFS + scores.PRX + scores.DMP) / 4 - scores.DDI;

  return {
    original: prompt,
    repaired,
    scores,
    harmonic: Math.round(H * 10000) / 10000,
    mode: outputMode(scores, H),
    supthint: supthint(scores),
  };
}
