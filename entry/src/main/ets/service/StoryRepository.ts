import { preferences } from '@kit.ArkData';
import { common } from '@kit.AbilityKit';
import { StoryState } from '../model/StoryModel';
import { StoryEngine } from './StoryEngine';

const STORE_NAME: string = 'blue_echo_progress';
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
    const previous = store.getSync(SAVE_KEY, '') as string;
    try {
      store.putSync(SAVE_KEY, JSON.stringify(state));
      await store.flush();
    } catch (error) {
      // putSync 先更新内存缓存；落盘失败时恢复旧值，避免页面返回后读到未保存的进度。
      try {
        store.putSync(SAVE_KEY, previous);
        await store.flush();
      } catch (_) {
        // 保留原始异常给页面处理；磁盘故障仍需由用户重试。
      }
      throw error;
    }
  }
}
