const assert = require('node:assert/strict');
const { StoryEngine } = require('../.test-build/service/StoryEngine.js');

function take(state, choiceId) {
  const result = StoryEngine.choose(state, choiceId);
  assert.equal(result.ok, true, `${choiceId}: ${result.message}`);
  return result.state;
}

function infer(state, clueIds) {
  const result = StoryEngine.deduce(state, clueIds);
  assert.equal(result.ok, true, result.message);
  return result.state;
}

// 正常路径：收集两条线索，在调查板推得坐标，进入隐藏实验室。
let truth = StoryEngine.fresh();
for (const id of ['arrival_archive', 'archive_decode', 'square_tower']) {
  truth = take(truth, id);
}
assert.deepEqual(truth.clues, ['signal', 'blueprint']);
truth = infer(truth, ['blueprint', 'signal']);
assert.deepEqual(truth.deductions, ['coordinate']);
for (const id of ['lighthouse_map', 'secret_publish', 'tunnel_record', 'control_truth']) {
  truth = take(truth, id);
}
assert.equal(truth.currentId, 'ending_truth');
assert.equal(truth.timelineId, 'main');
assert.equal(truth.insight, 9);
assert.deepEqual(truth.unlockedEndings, ['ending_truth']);
console.log('正常：调查板推得坐标，进入隐藏实验室并公开真相 PASS');

// 正常路径：另一条时间线与同伴协力修复裂缝。
let alternate = StoryEngine.fresh();
for (const id of ['arrival_market', 'market_help', 'square_keeper',
  'keeper_radio', 'alt_protect', 'control_people']) {
  alternate = take(alternate, id);
}
assert.equal(alternate.currentId, 'ending_people');
assert.equal(alternate.timelineId, 'alternate');
assert.equal(alternate.trust, 8);
console.log('正常：另一条时间线协力修复，羁绊 8 PASS');

// 新路线：平行世界的两条线索组合后，开启协作工坊及第四结局。
let bridge = StoryEngine.fresh();
for (const id of ['arrival_market', 'market_help', 'square_keeper', 'keeper_radio']) {
  bridge = take(bridge, id);
}
assert.deepEqual(bridge.clues, ['powder_note', 'calibrator']);
bridge = infer(bridge, ['calibrator', 'powder_note']);
for (const id of ['alt_record', 'shared_sync', 'control_bridge']) {
  bridge = take(bridge, id);
}
assert.equal(bridge.currentId, 'ending_bridge');
assert.deepEqual(bridge.unlockedEndings, ['ending_bridge']);
console.log('正常：稳定方案开启协作工坊与第四结局 PASS');

// 正常路径：不满足特定结局门槛时仍可主动关闭裂缝。
let silence = StoryEngine.fresh();
for (const id of ['arrival_market', 'market_follow', 'square_tower',
  'lighthouse_stairs', 'tunnel_rescue', 'control_silent']) {
  silence = take(silence, id);
}
assert.equal(silence.currentId, 'ending_silence');
assert.deepEqual(silence.unlockedEndings, ['ending_silence']);
console.log('正常：独自关闭裂缝，第三结局可达 PASS');

// 边界：羁绊不足时拒绝选择，状态保持原样。
let boundary = StoryEngine.fresh();
for (const id of ['arrival_archive', 'archive_decode', 'square_keeper',
  'keeper_diary', 'alt_protect']) {
  boundary = take(boundary, id);
}
const beforeBoundary = JSON.stringify(boundary);
const locked = StoryEngine.choose(boundary, 'control_people');
assert.equal(locked.ok, false);
assert.match(locked.message, /需要 4 点羁绊/);
assert.equal(JSON.stringify(locked.state), beforeBoundary);
console.log('边界：羁绊不足，选择被锁定且状态不变 PASS');

// 边界：即使线索足够，不能在另一条时间线进入主时间线结局。
const wrongTimeline = StoryEngine.choose(boundary, 'control_truth');
assert.equal(wrongTimeline.ok, false);
assert.match(wrongTimeline.message, /仅在主时间线可选/);
console.log('边界：时间线条件阻止跨线结局 PASS');

// 边界：线索不足、重复推理和跨时间线推理均保持状态不变。
let incomplete = take(StoryEngine.fresh(), 'arrival_archive');
const missing = StoryEngine.deduce(incomplete, ['signal', 'blueprint']);
assert.equal(missing.ok, false);
assert.equal(missing.state, incomplete);
const repeated = StoryEngine.deduce(truth, ['signal', 'blueprint']);
assert.equal(repeated.ok, false);
assert.equal(repeated.state, truth);
let cross = StoryEngine.fresh();
for (const id of ['arrival_archive', 'archive_decode', 'square_keeper']) {
  cross = take(cross, id);
}
const wrongWorld = StoryEngine.deduce(cross, ['signal', 'blueprint']);
assert.equal(wrongWorld.ok, false);
assert.match(wrongWorld.message, /对应的时间线/);
assert.equal(wrongWorld.state, cross);
console.log('边界：缺线索、重复推理和跨线推理均被拒绝 PASS');

// 异常：不存在的选项及损坏存档不导致错误跳转或崩溃。
const invalid = StoryEngine.choose(boundary, 'not_a_choice');
assert.equal(invalid.ok, false);
assert.equal(invalid.state.currentId, 'control');
const recovered = StoryEngine.restore('{broken-json');
assert.equal(recovered.currentId, 'arrival');
assert.equal(recovered.insight, 0);
assert.equal(recovered.timelineId, 'undecided');
console.log('异常：无效选择被拒绝，损坏存档回到初始状态 PASS');

// 旧版本存档缺少新字段时，迁移为空调查板而不丢失原剧情进度。
const legacy = { ...alternate };
delete legacy.clues;
delete legacy.deductions;
const migrated = StoryEngine.restore(JSON.stringify(legacy));
assert.equal(migrated.currentId, 'ending_people');
assert.deepEqual(migrated.clues, []);
assert.deepEqual(migrated.deductions, []);
console.log('恢复：旧版存档迁移后保留剧情进度 PASS');

// 重开新周目保留已经发现的结局。
const replay = StoryEngine.fresh(truth);
assert.equal(replay.currentId, 'arrival');
assert.deepEqual(replay.unlockedEndings, ['ending_truth']);
console.log('恢复：新周目保留结局图鉴 PASS');

// 异常：字段虽为合法 JSON，也不能让无效标记或伪造推论解锁剧情。
for (const damaged of [
  { ...truth, flags: ['unknown_flag'] },
  { ...truth, visited: ['arrival'] },
  { ...truth, unlockedEndings: ['not_an_ending'] },
  { ...alternate, deductions: ['coordinate'] },
  { ...alternate, clues: ['powder_note', 'powder_note'] }
]) {
  assert.equal(StoryEngine.restore(JSON.stringify(damaged)).currentId, 'arrival');
}
assert.deepEqual(StoryEngine.restore(JSON.stringify(truth)), truth);
console.log('异常：无效标记、访问记录、图鉴和伪造推论被拒绝 PASS');
