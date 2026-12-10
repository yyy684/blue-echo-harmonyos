import { ChoiceAvailability, DecisionResult, StoryChoice, StoryScene, StoryState } from '../model/StoryModel';
import { STORY_SCENES } from '../data/StoryContent';

export class StoryEngine {
  static fresh(previous?: StoryState): StoryState {
    return {
      currentId: 'arrival', timelineId: 'undecided', insight: 0, trust: 0,
      flags: [], visited: ['arrival'], decisions: [],
      unlockedEndings: previous ? [...previous.unlockedEndings] : [],
      updatedAt: Date.now()
    };
  }

  static scene(id: string): StoryScene | undefined {
    return STORY_SCENES.find((item: StoryScene) => item.id === id);
  }

  static availability(choice: StoryChoice, state: StoryState): ChoiceAvailability {
    if (choice.requireInsight !== undefined && state.insight < choice.requireInsight) {
      return { enabled: false, reason: `需要 ${choice.requireInsight} 点线索` };
    }
    if (choice.requireTrust !== undefined && state.trust < choice.requireTrust) {
      return { enabled: false, reason: `需要 ${choice.requireTrust} 点羁绊` };
    }
    if (choice.requireFlag !== undefined && !state.flags.includes(choice.requireFlag)) {
      return { enabled: false, reason: '需要旧实验记录' };
    }
    if (choice.requireTimeline !== undefined && state.timelineId !== choice.requireTimeline) {
      return { enabled: false, reason: choice.requireTimeline === 'main' ? '仅在主时间线可选' : '仅在另一条时间线可选' };
    }
    return { enabled: true, reason: '' };
  }

  static choose(state: StoryState, choiceId: string): DecisionResult {
    const current = StoryEngine.scene(state.currentId);
    if (!current || current.ending) {
      return { ok: false, message: '当前章节不能继续选择', state };
    }
    const choice = current.choices.find((item: StoryChoice) => item.id === choiceId);
    if (!choice) {
      return { ok: false, message: '选择不存在，请返回后重试', state };
    }
    const available = StoryEngine.availability(choice, state);
    if (!available.enabled) {
      return { ok: false, message: available.reason, state };
    }
    const nextScene = StoryEngine.scene(choice.nextId);
    if (!nextScene) {
      return { ok: false, message: '剧情节点不存在', state };
    }
    const flags = [...state.flags];
    if (choice.setFlag !== undefined && !flags.includes(choice.setFlag)) {
      flags.push(choice.setFlag);
    }
    const visited = [...state.visited];
    if (!visited.includes(nextScene.id)) {
      visited.push(nextScene.id);
    }
    const unlockedEndings = [...state.unlockedEndings];
    if (nextScene.ending && !unlockedEndings.includes(nextScene.id)) {
      unlockedEndings.push(nextScene.id);
    }
    const nextState: StoryState = {
      currentId: nextScene.id,
      timelineId: choice.setTimeline !== undefined ? choice.setTimeline : state.timelineId,
      insight: Math.max(0, Math.min(9, state.insight + choice.insightDelta)),
      trust: Math.max(0, Math.min(9, state.trust + choice.trustDelta)),
      flags, visited,
      decisions: [...state.decisions, choice.id],
      unlockedEndings,
      updatedAt: Date.now()
    };
    return { ok: true, message: nextScene.ending ? '结局已收入图鉴' : '选择已保存', state: nextState };
  }

  static restore(raw: string): StoryState {
    try {
      const state = JSON.parse(raw) as StoryState;
      if (!state || !StoryEngine.scene(state.currentId) ||
        !['undecided', 'main', 'alternate'].includes(state.timelineId) || !Number.isInteger(state.insight) ||
        !Number.isInteger(state.trust) || !Array.isArray(state.flags) ||
        !Array.isArray(state.visited) || !Array.isArray(state.decisions) ||
        !Array.isArray(state.unlockedEndings)) {
        return StoryEngine.fresh();
      }
      if (state.insight < 0 || state.insight > 9 || state.trust < 0 || state.trust > 9) {
        return StoryEngine.fresh();
      }
      return state;
    } catch (_) {
      return StoryEngine.fresh();
    }
  }
}
