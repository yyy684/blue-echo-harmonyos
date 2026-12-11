const assert = require('node:assert/strict');
const Module = require('node:module');
const { StoryEngine } = require('../.test-build/service/StoryEngine.js');

let cache = '';
let disk = '';
let flushFailures = 0;
let putFailures = 0;
const context = {};
const store = {
  getSync: (_key, fallback) => cache || fallback,
  putSync: (_key, value) => {
    if (putFailures-- > 0) throw new Error('putSync failed');
    cache = value;
  },
  flush: async () => {
    if (flushFailures-- > 0) throw new Error('flush failed');
    disk = cache;
  }
};
const originalLoad = Module._load;
Module._load = function (request, parent, isMain) {
  if (request === '@kit.ArkData') {
    return { preferences: { getPreferencesSync: (ctx, options) => {
      assert.equal(ctx, context);
      assert.equal(options.name, 'blue_echo_progress');
      return store;
    } } };
  }
  if (request === '@kit.AbilityKit') return { common: {} };
  return originalLoad.call(this, request, parent, isMain);
};
const { StoryRepository } = require('../.test-build/service/StoryRepository.js');
Module._load = originalLoad;

async function run() {
  const first = StoryEngine.choose(StoryEngine.fresh(), 'arrival_archive').state;
  await StoryRepository.save(context, first);
  assert.equal(disk, JSON.stringify(first));
  cache = disk; // 模拟进程重启后从磁盘重新读入。
  assert.deepEqual(StoryRepository.load(context), first);
  console.log('存档：成功写入并在重启后恢复 PASS');

  const next = StoryEngine.choose(first, 'archive_decode').state;
  flushFailures = 1;
  await assert.rejects(StoryRepository.save(context, next), /flush failed/);
  assert.equal(cache, JSON.stringify(first), '落盘失败后内存缓存应回到旧进度');
  assert.equal(disk, JSON.stringify(first), '落盘失败后磁盘应保留旧进度');
  cache = disk;
  assert.deepEqual(StoryRepository.load(context), first);
  console.log('存档：flush 失败后回滚并保持旧进度 PASS');

  putFailures = 1;
  await assert.rejects(StoryRepository.save(context, next), /putSync failed/);
  assert.equal(cache, JSON.stringify(first));
  assert.equal(disk, JSON.stringify(first));
  console.log('存档：putSync 失败后保持旧进度 PASS');
}

run().catch((error) => { console.error(error); process.exitCode = 1; });
