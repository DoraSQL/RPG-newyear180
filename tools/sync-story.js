#!/usr/bin/env node
/*
 * 劇本小幫手：改完 story.json 之後執行一次
 *   node tools/sync-story.js
 *
 * 它會做三件事：
 *  1. 檢查 story.json 有沒有寫錯（例如選項指向不存在的節點）
 *  2. 自動亂玩幾千次，看看每個結局是不是都玩得到、會不會卡住
 *  3. 產生 story.js（讓你直接雙擊 index.html 也能玩到最新劇情）
 *
 * 想多玩幾次：RUNS=20000 node tools/sync-story.js
 */
'use strict';
const fs = require('fs');
const path = require('path');
const Core = require('../game.js');

const dir = path.join(__dirname, '..');
let story;
try {
  story = JSON.parse(fs.readFileSync(path.join(dir, 'story.json'), 'utf8'));
} catch (e) {
  console.error('❌ story.json 讀不懂（通常是少了逗號或引號）：\n   ' + e.message);
  process.exit(1);
}

// 1. 檢查
const { errors, warnings } = Core.validate(story);
warnings.forEach((w) => console.log('⚠️  ' + w));
if (errors.length) {
  errors.forEach((e) => console.log('❌ ' + e));
  console.log('\n請先修正上面的錯誤，story.js 沒有更新。');
  process.exit(1);
}
console.log('✅ 劇本檢查通過：' + Object.keys(story.nodes).length + ' 個節點、' + Object.keys(story.meta.endings).length + ' 種結局' +
  (story.meta.achievements ? '、' + Object.keys(story.meta.achievements).length + ' 個成就' : ''));

// 2. 模擬亂玩
const RUNS = Number(process.env.RUNS || 5000);
const counts = {};
const achCounts = {};
const seenNodes = new Set();
let stuck = 0;
let tooLong = 0;
const ctx = { endings: [] };
for (let r = 0; r < RUNS; r++) {
  const state = Core.createState(story);
  Core.travel(story, state, story.meta.start, Math.random, ctx);
  const gotAch = new Set();
  let steps = 0;
  while (true) {
    const node = story.nodes[state.nodeId];
    seenNodes.add(state.nodeId);
    Core.newAchievements(story, state, ctx, [...gotAch]).forEach((a) => gotAch.add(a));
    if (node.ending) { counts[node.ending] = (counts[node.ending] || 0) + 1; break; }
    // 偶爾使用背包道具
    for (const id of [...state.items]) {
      const it = story.meta.items[id];
      if (it && it.use && Math.random() < 0.1) Core.useItem(story, state, id);
    }
    const options = Core.visibleChoices(story, state, node, ctx).filter((c) => !c.locked);
    if (!options.length) { stuck++; console.log('⚠️  卡住了：' + state.nodeId + '（沒有可以選的選項）'); break; }
    // 直接通往結局、或會跳過劇情的選項，被選到的機率低一點，讓模擬更像真人在玩
    const weights = options.map((o) => {
      const n = o.choice.next && story.nodes[o.choice.next];
      return n && (n.ending || n.ignoreZero) ? 0.1 : 1;
    });
    let roll = Math.random() * weights.reduce((a, b) => a + b, 0);
    let k = 0;
    while (k < options.length - 1 && roll > weights[k]) { roll -= weights[k]; k++; }
    const out = Core.resolveChoice(story, state, options[k].choice, Math.random, ctx);
    Core.travel(story, state, out.next, Math.random, ctx);
    if (++steps > 300) { tooLong++; break; }
  }
  gotAch.forEach((a) => (achCounts[a] = (achCounts[a] || 0) + 1));
}
console.log('\n🎲 自動亂玩 ' + RUNS + ' 次的結果：');
for (const [id, e] of Object.entries(story.meta.endings)) {
  const n = counts[id] || 0;
  console.log('   ' + (n ? '✅' : '❌') + ' ' + e.title + '（' + e.type + '）：' + n + ' 次（' + ((n / RUNS) * 100).toFixed(1) + '%）');
}
if (story.meta.achievements) {
  console.log('\n🏆 成就達成次數：');
  for (const [id, a] of Object.entries(story.meta.achievements)) {
    const n = achCounts[id] || 0;
    const crossRun = a.if && a.if.endingsUnlocked;
    console.log('   ' + (n || crossRun ? '✅' : '❌') + ' ' + a.title + '：' + (crossRun ? '（要跨多輪才能解鎖，這裡不模擬）' : n + ' 次'));
  }
}
const unseen = Object.keys(story.nodes).filter((id) => !seenNodes.has(id) && !story.nodes[id].route);
if (unseen.length) console.log('⚠️  亂玩時沒走到的節點：' + unseen.join('、') + '（可能很難走到，或沒有路通往它）');
if (stuck) console.log('⚠️  有 ' + stuck + ' 次卡住');
if (tooLong) console.log('⚠️  有 ' + tooLong + ' 次走超過 300 步還沒結束（可能有繞不出去的迴圈）');

// 3. 產生 story.js
const out = '/* 這個檔案是自動產生的，請不要直接改它。\n * 要改劇情請改 story.json，然後執行：node tools/sync-story.js */\nwindow.STORY_DATA = ' + JSON.stringify(story, null, 2) + ';\n';
fs.writeFileSync(path.join(dir, 'story.js'), out);
console.log('\n📦 已更新 story.js');
