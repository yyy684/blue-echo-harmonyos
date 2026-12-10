import { preferences } from '@kit.ArkData';
import { common } from '@kit.AbilityKit';
import { StoryState } from '../model/StoryModel';
import { StoryEngine } from './StoryEngine';

const STORE_NAME: string = 'fog_harbor_progress';
const SAVE_KEY: string = 'story_state_v1';

export class StoryRepository {
  static load(context: common.Context): StoryState {
    try {
      const store = preferences.getPreferencesSync(context, { name: STORE_NAME });
      const raw = store.getSync(SAVE_KEY, '') as string;
      return raw.length > 0 ? StoryEngine.restore(raw) : StoryEngine.fresh();
    } catch (_) {
      return StoryEngine.fresh();
    }
  }

  static async save(context: common.Context, state: StoryState): Promise<void> {
    const store = preferences.getPreferencesSync(context, { name: STORE_NAME });
    store.putSync(SAVE_KEY, JSON.stringify(state));
    await store.flush();
  }
}
