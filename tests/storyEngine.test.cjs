const assert = require('node:assert/strict');
const { StoryEngine } = require('../.test-build/service/StoryEngine.js');

function take(state, choiceId) {
  const result = StoryEngine.choose(state, choiceId);
  assert.equal(result.ok, true, `${choiceId}: ${result.message}`);
  return result.state;
}

// 正常路径：主时间线收集实验坐标与故障记录，公开真相。
let truth = StoryEngine.fresh();
for (const id of ['arrival_archive', 'archive_decode', 'square_tower',
  'lighthouse_map', 'tunnel_record', 'control_truth']) {
  truth = take(truth, id);
}
assert.equal(truth.currentId, 'ending_truth');
assert.equal(truth.timelineId, 'main');
assert.equal(truth.insight, 8);
assert.deepEqual(truth.unlockedEndings, ['ending_truth']);
console.log('正常：主时间线公开真相，线索 8，结局已解锁 PASS');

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
for (const id of ['arrival_market', 'market_follow', 'square_keeper',
  'keeper_diary', 'alt_record']) {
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

// 异常：不存在的选项及损坏存档不导致错误跳转或崩溃。
const invalid = StoryEngine.choose(boundary, 'not_a_choice');
assert.equal(invalid.ok, false);
assert.equal(invalid.state.currentId, 'control');
const recovered = StoryEngine.restore('{broken-json');
assert.equal(recovered.currentId, 'arrival');
assert.equal(recovered.insight, 0);
assert.equal(recovered.timelineId, 'undecided');
console.log('异常：无效选择被拒绝，损坏存档回到初始状态 PASS');

// 重开新周目保留已经发现的结局。
const replay = StoryEngine.fresh(truth);
assert.equal(replay.currentId, 'arrival');
assert.deepEqual(replay.unlockedEndings, ['ending_truth']);
console.log('恢复：新周目保留结局图鉴 PASS');
