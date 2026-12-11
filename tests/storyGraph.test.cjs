const assert = require('node:assert/strict');
const { StoryEngine } = require('../.test-build/service/StoryEngine.js');
const { STORY_SCENES } = require('../.test-build/data/StoryContent.js');
const { DEDUCTIONS } = require('../.test-build/data/ClueContent.js');

const sceneIds = STORY_SCENES.map((scene) => scene.id);
const allChoices = STORY_SCENES.flatMap((scene) => scene.choices);
const choiceIds = allChoices.map((choice) => choice.id);
assert.equal(new Set(sceneIds).size, sceneIds.length, '场景 ID 不得重复');
assert.equal(new Set(choiceIds).size, choiceIds.length, '选项 ID 不得重复');
for (const scene of STORY_SCENES) {
  if (scene.ending) assert.equal(scene.choices.length, 0, `${scene.id} 结局不应再有选项`);
  for (const choice of scene.choices) {
    assert.ok(sceneIds.includes(choice.nextId), `${choice.id} 指向不存在的场景`);
  }
}

function key(state) {
  return JSON.stringify([
    state.currentId, state.timelineId, state.insight, state.trust,
    [...state.flags].sort(), [...state.clues].sort(), [...state.deductions].sort()
  ]);
}

const queue = [StoryEngine.fresh()];
const seenStates = new Set();
const reachableScenes = new Set();
const usableChoices = new Set();
const lockedChoices = new Set();
const usableDeductions = new Set();
while (queue.length > 0) {
  const state = queue.shift();
  const signature = key(state);
  if (seenStates.has(signature)) continue;
  seenStates.add(signature);
  assert.ok(seenStates.size < 100000, '剧情状态空间异常膨胀，可能存在循环');
  reachableScenes.add(state.currentId);
  assert.deepEqual(StoryEngine.restore(JSON.stringify(state)), state,
    `${state.currentId} 的真实剧情状态应能从存档恢复`);

  for (const deduction of DEDUCTIONS) {
    const result = StoryEngine.deduce(state, deduction.clueIds);
    if (result.ok) {
      usableDeductions.add(deduction.id);
      queue.push(result.state);
    } else {
      assert.equal(result.state, state, '失败的推论不能改变状态');
    }
  }
  const scene = StoryEngine.scene(state.currentId);
  for (const choice of scene.choices) {
    const result = StoryEngine.choose(state, choice.id);
    if (StoryEngine.availability(choice, state).enabled) {
      assert.equal(result.ok, true, `${choice.id} 在满足条件时应可执行`);
      usableChoices.add(choice.id);
      queue.push(result.state);
    } else {
      assert.equal(result.ok, false, `${choice.id} 在条件不足时必须拒绝`);
      assert.equal(result.state, state, `${choice.id} 拒绝后不能改变状态`);
      lockedChoices.add(choice.id);
    }
  }
}

assert.deepEqual([...reachableScenes].sort(), sceneIds.sort(), '存在无法到达的剧情场景');
assert.deepEqual([...usableChoices].sort(), choiceIds.sort(), '存在永远无法执行的选项');
assert.deepEqual([...usableDeductions].sort(), DEDUCTIONS.map((item) => item.id).sort(),
  '存在无法形成的推论');
const endingIds = STORY_SCENES.filter((scene) => scene.ending).map((scene) => scene.id);
assert.ok(endingIds.every((id) => reachableScenes.has(id)), '存在无法达成的结局');
const gatedIds = allChoices.filter((choice) =>
  choice.requireInsight !== undefined || choice.requireTrust !== undefined ||
  choice.requireFlag !== undefined || choice.requireTimeline !== undefined ||
  choice.requireDeduction !== undefined).map((choice) => choice.id);
assert.ok(gatedIds.every((id) => lockedChoices.has(id)), '有门槛选项缺少未满足条件的验证');
console.log(`分支：${seenStates.size} 个可达状态、${sceneIds.length} 个场景、${choiceIds.length} 个选项、${endingIds.length} 个结局均通过 PASS`);
