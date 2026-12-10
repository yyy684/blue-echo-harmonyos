export interface StoryChoice {
  id: string;
  label: string;
  hint: string;
  nextId: string;
  insightDelta: number;
  trustDelta: number;
  requireInsight?: number;
  requireTrust?: number;
  requireFlag?: string;
  requireDeduction?: string;
  requireTimeline?: string;
  setFlag?: string;
  setTimeline?: string;
  grantClue?: string;
}

export interface ClueDefinition {
  id: string;
  title: string;
  source: string;
  description: string;
  accent: string;
}

export interface DeductionDefinition {
  id: string;
  title: string;
  description: string;
  clueIds: string[];
  requiredTimeline: string;
}

export interface StoryScene {
  id: string;
  chapter: string;
  title: string;
  location: string;
  narrative: string;
  accent: string;
  choices: StoryChoice[];
  ending?: boolean;
  endingNote?: string;
}

export interface StoryState {
  currentId: string;
  timelineId: string;
  insight: number;
  trust: number;
  flags: string[];
  visited: string[];
  decisions: string[];
  clues: string[];
  deductions: string[];
  unlockedEndings: string[];
  updatedAt: number;
}

export interface ChoiceAvailability {
  enabled: boolean;
  reason: string;
}

export interface DecisionResult {
  ok: boolean;
  message: string;
  state: StoryState;
}
