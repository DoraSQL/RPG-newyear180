/*
 * 文字 RPG 引擎（純前端，不需後端）
 * 劇情全部放在 story.json，這個檔案只負責「怎麼玩」。
 *
 * 上半部 Core：純邏輯（數值、條件、檢定、隨機事件、成就），也能在 Node 裡跑測試。
 * 下半部 UI：畫面、打字機、背包、選單、結局與成就圖鑑。
 */
(function (root) {
  'use strict';

  // =====================================================================
  // Core：純邏輯
  // =====================================================================
  const Core = {};
  const DICE_SIDES = 10; // 檢定骰：1～10

  Core.createState = function (story) {
    const stats = {};
    for (const [key, def] of Object.entries(story.meta.stats || {})) {
      stats[key] = def.initial != null ? def.initial : 0;
    }
    return { nodeId: null, stats, items: [], flags: [], visits: {}, lastCheck: null, lastEvent: null };
  };

  function statDef(story, key) {
    return (story.meta.stats || {})[key] || { label: key, min: 0, max: 99999 };
  }

  Core.clampStat = function (story, state, key) {
    const def = statDef(story, key);
    const min = def.min != null ? def.min : 0;
    const max = def.max != null ? def.max : 99999;
    state.stats[key] = Math.max(min, Math.min(max, state.stats[key] || 0));
  };

  /** 把數值變成要顯示的文字。format: "clock" 會把「剩下幾分鐘」換成時鐘時間 */
  Core.formatStat = function (story, key, value) {
    const def = statDef(story, key);
    if (def.format === 'clock') {
      const end = def.clockEnd != null ? def.clockEnd : 24 * 60;
      const t = (((end - value) % 1440) + 1440) % 1440;
      return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
    }
    return value + (def.unit ? ' ' + def.unit : '');
  };

  /**
   * 判斷條件。cond 可用：
   * items / notItems / flags / notFlags / anyFlags / stats / firstVisit /
   * count: { of: [旗標...], min, max } / endingsUnlocked: [結局...]（看圖鑑，需要 ctx）
   */
  Core.checkCond = function (story, state, cond, ctx) {
    if (!cond) return true;
    const has = (id) => state.items.includes(id);
    const flag = (id) => state.flags.includes(id);
    if (cond.items && !cond.items.every(has)) return false;
    if (cond.notItems && cond.notItems.some(has)) return false;
    if (cond.flags && !cond.flags.every(flag)) return false;
    if (cond.notFlags && cond.notFlags.some(flag)) return false;
    if (cond.anyFlags && !cond.anyFlags.some(flag)) return false;
    if (cond.stats) {
      for (const [key, range] of Object.entries(cond.stats)) {
        const v = state.stats[key] || 0;
        if (range.min != null && v < range.min) return false;
        if (range.max != null && v > range.max) return false;
      }
    }
    if (cond.count) {
      const n = (cond.count.of || []).filter(flag).length;
      if (cond.count.min != null && n < cond.count.min) return false;
      if (cond.count.max != null && n > cond.count.max) return false;
    }
    if (cond.endingsUnlocked) {
      const got = (ctx && ctx.endings) || [];
      if (!cond.endingsUnlocked.every((e) => got.includes(e))) return false;
    }
    if (cond.firstVisit != null) {
      const first = (state.visits[state.nodeId] || 0) <= 1;
      if (cond.firstVisit !== first) return false;
    }
    return true;
  };

  /** 套用效果，回傳變化清單（給畫面顯示提示用） */
  Core.applyEffects = function (story, state, eff) {
    const changes = [];
    if (!eff) return changes;
    const change = (key, apply) => {
      const before = state.stats[key] || 0;
      state.stats[key] = apply(before);
      Core.clampStat(story, state, key);
      const delta = state.stats[key] - before;
      if (delta) changes.push({ type: 'stat', key, delta });
    };
    if (eff.set) for (const [key, value] of Object.entries(eff.set)) change(key, () => value);
    if (eff.stats) for (const [key, d] of Object.entries(eff.stats)) change(key, (v) => v + d);
    for (const id of eff.addItems || []) {
      if (!state.items.includes(id)) {
        state.items.push(id);
        changes.push({ type: 'itemAdd', id });
      }
    }
    for (const id of eff.removeItems || []) {
      const i = state.items.indexOf(id);
      if (i >= 0) {
        state.items.splice(i, 1);
        changes.push({ type: 'itemRemove', id });
      }
    }
    for (const f of eff.setFlags || []) if (!state.flags.includes(f)) state.flags.push(f);
    for (const f of eff.clearFlags || []) {
      const i = state.flags.indexOf(f);
      if (i >= 0) state.flags.splice(i, 1);
    }
    return changes;
  };

  /** 依權重從清單裡抽一個（每個可以有 if 條件、weight 權重） */
  Core.pickWeighted = function (story, state, list, rng, ctx) {
    const pool = (list || []).filter((o) => Core.checkCond(story, state, o.if, ctx));
    if (!pool.length) return null;
    const total = pool.reduce((a, o) => a + (o.weight != null ? o.weight : 1), 0);
    let roll = (rng || Math.random)() * total;
    for (const o of pool) {
      roll -= o.weight != null ? o.weight : 1;
      if (roll < 0) return o;
    }
    return pool[pool.length - 1];
  };

  /** 有沒有數值歸零而觸發的結局？回傳要跳去的節點 id */
  Core.zeroRedirect = function (story, state) {
    const node = story.nodes[state.nodeId];
    if (node && (node.ending || node.ignoreZero || node.route)) return null;
    for (const [key, def] of Object.entries(story.meta.stats || {})) {
      if (def.zeroNode && (state.stats[key] || 0) <= (def.min != null ? def.min : 0)) return def.zeroNode;
    }
    return null;
  };

  /** 進入節點：計算拜訪次數、套用 onFirstEnter / onEnter / onEnterRandom（突發事件） */
  Core.enterNode = function (story, state, nodeId, rng, ctx) {
    const node = story.nodes[nodeId];
    if (!node) throw new Error('找不到節點：' + nodeId);
    state.nodeId = nodeId;
    state.visits[nodeId] = (state.visits[nodeId] || 0) + 1;
    state.lastEvent = null;
    let changes = [];
    if (state.visits[nodeId] === 1) changes = changes.concat(Core.applyEffects(story, state, node.onFirstEnter));
    changes = changes.concat(Core.applyEffects(story, state, node.onEnter));
    const ev = node.onEnterRandom;
    if (ev && !(ev.skipFirst && state.visits[nodeId] === 1) && (rng || Math.random)() < (ev.chance != null ? ev.chance : 1)) {
      const o = Core.pickWeighted(story, state, ev.outcomes, rng, ctx);
      if (o) {
        changes = changes.concat(Core.applyEffects(story, state, o.effects));
        state.lastEvent = { text: o.text || '', label: ev.label || '突發事件' };
      }
    }
    return { node, changes, redirect: Core.zeroRedirect(story, state) };
  };

  /**
   * 前往節點（遊戲真正在用的入口）：
   * 會處理 route（自動分歧節點）和數值歸零的跳轉
   */
  Core.travel = function (story, state, nodeId, rng, ctx) {
    let changes = [];
    let id = nodeId;
    let redirected = false;
    let event = null;
    for (let guard = 0; guard < 30; guard++) {
      const r = Core.enterNode(story, state, id, rng, ctx);
      changes = changes.concat(r.changes);
      if (state.lastEvent) event = state.lastEvent;
      if (r.node.route) {
        const pick = r.node.route.find((x) => Core.checkCond(story, state, x.if, ctx));
        if (!pick) throw new Error('節點「' + id + '」的 route 沒有任何一條符合，請加一條沒有 if 的預設路線');
        id = pick.next;
        continue;
      }
      if (r.redirect && !redirected) {
        redirected = true;
        id = r.redirect;
        continue;
      }
      state.lastEvent = event;
      return { changes };
    }
    throw new Error('route 互相繞圈圈，停不下來');
  };

  /** 依目前狀態，取得要顯示的段落文字（{hp}、{time} 這種會換成數值） */
  Core.nodeText = function (story, state, node, ctx) {
    // {hp} 顯示格式化後的數值；{time.raw} 顯示原始數字（例如剩下幾分鐘）
    const fill = (t) => t.replace(/\{(\w+)(\.raw)?\}/g, (m, k, raw) => {
      if (!(k in state.stats)) return m;
      return raw ? String(state.stats[k]) : Core.formatStat(story, k, state.stats[k]);
    });
    return (node.text || [])
      .filter((p) => typeof p === 'string' || Core.checkCond(story, state, p.if, ctx))
      .map((p) => fill(typeof p === 'string' ? p : p.text));
  };

  /** 取得要顯示的選項（showIf 不成立的會被藏起來；require 不成立的會鎖住） */
  Core.visibleChoices = function (story, state, node, ctx) {
    return (node.choices || [])
      .map((choice, index) => ({ choice, index }))
      .filter(({ choice }) => Core.checkCond(story, state, choice.showIf, ctx))
      .map(({ choice, index }) => ({
        choice,
        index,
        locked: !Core.checkCond(story, state, choice.require, ctx),
      }));
  };

  /** 檢定成功率（0～1）：擲 1～10 + 數值 ≥ 難度 就成功 */
  Core.checkChance = function (state, check) {
    const need = check.dc - (state.stats[check.stat] || 0);
    const okFaces = DICE_SIDES - Math.max(1, need) + 1;
    return Math.max(0, Math.min(1, okFaces / DICE_SIDES));
  };

  /** 選擇一個選項，回傳 { next, changes } */
  Core.resolveChoice = function (story, state, choice, rng, ctx) {
    rng = rng || Math.random;
    let changes = Core.applyEffects(story, state, choice.effects);
    let next = choice.next;
    let check = null;
    if (choice.check) {
      const c = choice.check;
      const statValue = state.stats[c.stat] || 0;
      const roll = 1 + Math.floor(rng() * DICE_SIDES);
      const total = roll + statValue;
      const success = total >= c.dc;
      const branch = success ? c.success : c.fail;
      changes = changes.concat(Core.applyEffects(story, state, branch.effects));
      next = branch.next;
      check = { kind: 'check', stat: c.stat, statValue, roll, total, dc: c.dc, success, text: branch.text || '' };
    } else if (choice.random) {
      // 萬一所有結果的條件都不符合，就退回第一個結果，避免遊戲當掉
      const o = Core.pickWeighted(story, state, choice.random, rng, ctx) || choice.random[0];
      changes = changes.concat(Core.applyEffects(story, state, o.effects));
      next = o.next || choice.next;
      check = { kind: 'random', good: o.good, text: o.text || '' };
    }
    state.lastCheck = check;
    return { next, changes, check };
  };

  /** 把效果翻成一句提示，例如「體力 -1・獲得 熱可可」 */
  Core.describeEffects = function (story, eff) {
    if (!eff) return [];
    const out = [];
    const itemName = (id) => ((story.meta.items || {})[id] || {}).name || id;
    const statLine = (k, d) => {
      const def = statDef(story, k);
      if (def.format === 'clock') return '⏱ ' + (d < 0 ? '花 ' + -d + ' 分鐘' : '多 ' + d + ' 分鐘');
      return (def.label || k) + ' ' + (d > 0 ? '+' : '') + d;
    };
    if (eff.set) {
      for (const [k, v] of Object.entries(eff.set)) {
        const def = statDef(story, k);
        out.push(def.format === 'clock' ? '⏱ 時間直接快轉' : (def.label || k) + ' 變成 ' + v);
      }
    }
    if (eff.stats) for (const [k, d] of Object.entries(eff.stats)) out.push(statLine(k, d));
    for (const id of eff.addItems || []) out.push('獲得 ' + itemName(id));
    for (const id of eff.removeItems || []) out.push('交出 ' + itemName(id));
    return out;
  };

  /** 把條件翻成「需要：...」的文字 */
  Core.describeCond = function (story, cond) {
    if (!cond) return [];
    const out = [];
    const itemName = (id) => ((story.meta.items || {})[id] || {}).name || id;
    for (const id of cond.items || []) out.push(itemName(id));
    for (const id of cond.notItems || []) out.push('沒有 ' + itemName(id));
    if (cond.stats) {
      for (const [k, r] of Object.entries(cond.stats)) {
        const name = statDef(story, k).label || k;
        if (r.min != null) out.push(name + ' ≥ ' + r.min);
        if (r.max != null) out.push(name + ' ≤ ' + r.max);
      }
    }
    if (!out.length) out.push('條件還沒達成');
    return out;
  };

  /** 使用背包道具 */
  Core.useItem = function (story, state, id) {
    const item = (story.meta.items || {})[id];
    if (!item || !item.use || !state.items.includes(id)) return null;
    const changes = Core.applyEffects(story, state, item.use.effects);
    if (item.use.consume) changes.push(...Core.applyEffects(story, state, { removeItems: [id] }));
    return { changes, message: item.use.message || '' };
  };

  /** 找出這一刻剛達成、還沒解鎖過的成就 */
  Core.newAchievements = function (story, state, ctx, unlocked) {
    return Object.entries(story.meta.achievements || {})
      .filter(([id, a]) => !(unlocked || []).includes(id) && Core.checkCond(story, state, a.if, ctx))
      .map(([id]) => id);
  };

  /** 檢查劇本有沒有寫錯（斷掉的連結、不存在的道具等） */
  Core.validate = function (story) {
    const errors = [];
    const warnings = [];
    if (!story || !story.meta || !story.nodes) {
      errors.push('story.json 需要有 "meta" 和 "nodes" 兩個區塊');
      return { errors, warnings };
    }
    const nodes = story.nodes;
    const items = story.meta.items || {};
    const stats = story.meta.stats || {};
    const endings = story.meta.endings || {};
    const where = (id, extra) => '節點「' + id + '」' + (extra || '');

    if (!nodes[story.meta.start]) errors.push('meta.start 指向不存在的節點：' + story.meta.start);
    for (const [k, def] of Object.entries(stats)) {
      if (def.zeroNode && !nodes[def.zeroNode]) errors.push('數值「' + k + '」的 zeroNode 不存在：' + def.zeroNode);
      const zn = def.zeroNode && nodes[def.zeroNode];
      if (zn && !zn.ending && !zn.route && !zn.ignoreZero) errors.push('數值「' + k + '」的 zeroNode「' + def.zeroNode + '」不是結局，需要加上 "ignoreZero": true，不然玩家會一直被拉回這裡');
    }

    const checkCondRefs = (cond, label) => {
      if (!cond) return;
      for (const id of [].concat(cond.items || [], cond.notItems || [])) if (!items[id]) errors.push(label + ' 用到不存在的道具：' + id);
      for (const k of Object.keys(cond.stats || {})) if (!stats[k]) errors.push(label + ' 用到不存在的數值：' + k);
      for (const e of cond.endingsUnlocked || []) if (!endings[e]) errors.push(label + ' 用到不存在的結局：' + e);
    };
    const checkEffRefs = (eff, label) => {
      if (!eff) return;
      for (const id of [].concat(eff.addItems || [], eff.removeItems || [])) if (!items[id]) errors.push(label + ' 用到不存在的道具：' + id);
      for (const k of [].concat(Object.keys(eff.stats || {}), Object.keys(eff.set || {}))) if (!stats[k]) errors.push(label + ' 用到不存在的數值：' + k);
    };
    const checkNext = (next, label) => {
      if (!next) errors.push(label + ' 沒有寫 next（要去哪個節點）');
      else if (!nodes[next]) errors.push(label + ' 要去的節點不存在：' + next);
    };
    const checkOutcomes = (list, label, fallbackNext, needNext) => {
      if (!Array.isArray(list) || !list.length) { errors.push(label + ' 需要至少一個結果'); return; }
      if (!list.some((o) => !o.if)) warnings.push(label + ' 每個結果都有 if，條件都不符合時會沒有結果');
      list.forEach((o, i) => {
        const l = label + ' 第 ' + (i + 1) + ' 個結果';
        checkCondRefs(o.if, l);
        checkEffRefs(o.effects, l);
        if (needNext) checkNext(o.next || fallbackNext, l);
      });
    };

    const usedEndings = new Set();
    for (const [id, node] of Object.entries(nodes)) {
      checkEffRefs(node.onEnter, where(id, ' 的 onEnter'));
      checkEffRefs(node.onFirstEnter, where(id, ' 的 onFirstEnter'));
      if (node.onEnterRandom) checkOutcomes(node.onEnterRandom.outcomes, where(id, ' 的突發事件'), null, false);
      (node.text || []).forEach((p, i) => { if (typeof p !== 'string') checkCondRefs(p.if, where(id, ' 第 ' + (i + 1) + ' 段文字')); });
      if (node.route) {
        node.route.forEach((r, i) => { checkCondRefs(r.if, where(id, ' 第 ' + (i + 1) + ' 條 route')); checkNext(r.next, where(id, ' 第 ' + (i + 1) + ' 條 route')); });
        if (!node.route.some((r) => !r.if)) errors.push(where(id) + ' 的 route 需要一條沒有 if 的預設路線');
        continue;
      }
      if (node.ending) {
        usedEndings.add(node.ending);
        if (!endings[node.ending]) errors.push(where(id) + ' 的 ending 沒有在 meta.endings 登記：' + node.ending);
        if (node.choices && node.choices.length) warnings.push(where(id) + ' 是結局，但還有選項（選項不會顯示）');
        continue;
      }
      if (!node.choices || !node.choices.length) errors.push(where(id) + ' 沒有選項也不是結局，玩家會卡住');
      (node.choices || []).forEach((c, i) => {
        const label = where(id, ' 第 ' + (i + 1) + ' 個選項');
        if (!c.text) errors.push(label + ' 沒有文字');
        checkCondRefs(c.showIf, label + ' 的 showIf');
        checkCondRefs(c.require, label + ' 的 require');
        const r = c.require;
        if (r && !c.lockedHint && ['flags', 'notFlags', 'anyFlags', 'count', 'endingsUnlocked', 'firstVisit'].some((k) => k in r)) {
          warnings.push(label + ' 的 require 用到旗標，建議加上 lockedHint，玩家才看得懂需要什麼');
        }
        checkEffRefs(c.effects, label + ' 的 effects');
        if (c.check) {
          if (!stats[c.check.stat]) errors.push(label + ' 的檢定用到不存在的數值：' + c.check.stat);
          if (typeof c.check.dc !== 'number') errors.push(label + ' 的檢定需要數字 dc（難度）');
          for (const side of ['success', 'fail']) {
            const b = c.check[side];
            if (!b) { errors.push(label + ' 的檢定缺少 ' + side); continue; }
            checkNext(b.next, label + ' 的 ' + side);
            checkEffRefs(b.effects, label + ' 的 ' + side);
          }
        } else if (c.random) {
          checkOutcomes(c.random, label + ' 的 random', c.next, true);
        } else {
          checkNext(c.next, label);
        }
      });
    }
    for (const [id, a] of Object.entries(story.meta.achievements || {})) checkCondRefs(a.if, '成就「' + id + '」');
    for (const e of Object.keys(endings)) if (!usedEndings.has(e)) warnings.push('結局「' + e + '」沒有任何節點會到達');
    if (Object.keys(endings).length < 3) warnings.push('結局少於 3 種');
    return { errors, warnings };
  };

  // 讓 Node（測試工具）也能用
  if (typeof module !== 'undefined' && module.exports) module.exports = Core;
  root.RPGCore = Core;
  if (typeof document === 'undefined') return;

  // =====================================================================
  // UI：畫面
  // =====================================================================
  const $ = (sel) => document.querySelector(sel);
  const el = (tag, cls, text) => {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  };
  const TYPE_LABEL = { good: '好結局', normal: '普通結局', bad: '壞結局', secret: '隱藏結局' };
  const SPEEDS = { slow: 40, normal: 18, fast: 8, instant: 0 };
  const SPEED_LABEL = { slow: '慢', normal: '中', fast: '快', instant: '瞬間' };
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let story = null;
  let state = null;
  let keys = null;
  let settings = { speed: 'normal' };
  let typing = null;
  let choicesReady = false;
  let choiceToken = 0; // 每次畫選項都換一個號碼，舊按鈕的點擊會被忽略（避免連點兩下選到兩個選項）

  // ---------- 存檔 ----------
  // 瀏覽器不讓存（例如無痕模式）時，改存在記憶體裡，至少這次遊玩不會壞掉
  const memory = {};
  const store = {
    get(k, fallback) {
      try { const v = localStorage.getItem(k); if (v) return JSON.parse(v); } catch (e) { /* 改用記憶體 */ }
      return k in memory ? JSON.parse(memory[k]) : fallback;
    },
    set(k, v) {
      memory[k] = JSON.stringify(v);
      try { localStorage.setItem(k, memory[k]); } catch (e) { /* 私密模式可能不能存 */ }
    },
    del(k) {
      delete memory[k];
      try { localStorage.removeItem(k); } catch (e) { /* ignore */ }
    },
  };
  const saveGame = () => store.set(keys.save, { storyVersion: story.meta.version, savedAt: Date.now(), state });
  const loadSave = () => {
    const s = store.get(keys.save, null);
    if (!s || !s.state || !story.nodes[s.state.nodeId]) return null;
    if (story.nodes[s.state.nodeId].ending) return null;
    return s;
  };
  const getEndings = () => store.get(keys.endings, []);
  const unlockEnding = (id) => {
    const list = getEndings();
    if (list.includes(id)) return false;
    list.push(id);
    store.set(keys.endings, list);
    return true;
  };
  const getAchievements = () => store.get(keys.achievements, []);
  const ctx = () => ({ endings: getEndings() });
  const achievementStats = () => {
    const all = Object.keys(story.meta.achievements || {});
    const got = getAchievements().filter((id) => all.includes(id));
    return { got: got.length, total: all.length };
  };
  function checkAchievements() {
    if (!story.meta.achievements) return;
    const got = getAchievements();
    const fresh = Core.newAchievements(story, state, ctx(), got);
    if (!fresh.length) return;
    store.set(keys.achievements, got.concat(fresh));
    for (const id of fresh) {
      const a = story.meta.achievements[id];
      toast('🏆 成就解鎖：' + (a.icon || '') + ' ' + a.title, 'item');
    }
  }
  const collection = () => {
    const all = Object.keys(story.meta.endings || {});
    const got = getEndings().filter((id) => all.includes(id));
    return { got: got.length, total: all.length, pct: all.length ? Math.round((got.length / all.length) * 100) : 0 };
  };

  // ---------- 載入劇本 ----------
  async function loadStory() {
    try {
      const res = await fetch('story.json', { cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const text = await res.text();
      try { return JSON.parse(text); } catch (e) { throw new SyntaxError('story.json 格式有錯：' + e.message); }
    } catch (err) {
      if (err instanceof SyntaxError) throw err;
      // 直接雙擊打開 index.html 時（file://），瀏覽器不讓讀 story.json，改用 story.js 裡的備份
      if (root.STORY_DATA) {
        console.info('[RPG] 無法讀取 story.json，改用 story.js 的備份劇本。');
        return root.STORY_DATA;
      }
      throw new Error('讀不到 story.json。請用 GitHub Pages 或本機伺服器開啟，或先執行 node tools/sync-story.js 產生 story.js。');
    }
  }

  function applyTheme() {
    const t = story.meta.theme || {};
    const r = document.documentElement.style;
    if (t.accent) r.setProperty('--accent', t.accent);
    if (t.background) r.setProperty('--bg', t.background);
    if (t.surface) r.setProperty('--surface', t.surface);
    document.title = story.meta.title || '文字 RPG';
    if (t.particleColor) r.setProperty('--particle', t.particleColor);
    if (story.meta.icon) $('.title-bell').textContent = story.meta.icon;
    if (t.snow !== false && !reduceMotion) makeSnow(t.particle || '❄');
  }

  function makeSnow(char) {
    const box = $('#snow');
    if (!box || box.childElementCount) return;
    const n = window.innerWidth < 600 ? 28 : 50;
    for (let i = 0; i < n; i++) {
      const f = el('span', 'flake', char);
      f.style.left = Math.random() * 100 + '%';
      f.style.fontSize = 8 + Math.random() * 12 + 'px';
      f.style.opacity = 0.25 + Math.random() * 0.5;
      f.style.animationDuration = 8 + Math.random() * 10 + 's';
      f.style.animationDelay = -Math.random() * 18 + 's';
      box.appendChild(f);
    }
  }

  // ---------- 畫面切換 ----------
  function showScreen(id) {
    document.querySelectorAll('.screen').forEach((s) => s.classList.toggle('active', s.id === id));
    window.scrollTo(0, 0);
  }

  function renderTitle() {
    stopTyping();
    $('#title-name').textContent = story.meta.title || '';
    $('#title-sub').textContent = story.meta.subtitle || '';
    $('#title-intro').textContent = story.meta.intro || '';
    const save = loadSave();
    const cont = $('#btn-continue');
    cont.hidden = !save;
    if (save) {
      const node = story.nodes[save.state.nodeId];
      cont.querySelector('small').textContent = '上次停在：' + (node.title || save.state.nodeId);
    }
    const c = collection();
    const a = achievementStats();
    $('#title-collection').textContent = '結局收集 ' + c.got + ' / ' + c.total + '（' + c.pct + '%）' + (a.total ? '・成就 ' + a.got + ' / ' + a.total : '');
    showScreen('title-screen');
  }

  // ---------- 狀態欄 ----------
  function renderStatus(flashKeys) {
    const bars = $('#stat-bars');
    bars.innerHTML = '';
    const extras = $('#stat-money');
    extras.innerHTML = '';
    for (const [key, def] of Object.entries(story.meta.stats || {})) {
      const v = state.stats[key] || 0;
      if (def.bar === false) {
        const chip = el('span', 'extra' + (def.format === 'clock' ? ' clock' : ''), (def.icon || '') + ' ' + Core.formatStat(story, key, v));
        chip.title = def.label || key;
        if (def.warnBelow != null && v <= def.warnBelow) chip.classList.add('warn');
        if (flashKeys && flashKeys[key]) chip.classList.add(flashKeys[key] > 0 ? 'flash-up' : 'flash-down');
        extras.appendChild(chip);
        continue;
      }
      const max = def.max || 10;
      const pct = Math.max(0, Math.min(100, (v / max) * 100));
      const row = el('div', 'stat');
      row.title = def.label;
      row.setAttribute('aria-label', def.label + ' ' + v + ' / ' + max);
      const label = el('span', 'stat-label');
      label.append(el('span', 'stat-icon', def.icon || ''), el('span', 'stat-name', def.label));
      const track = el('span', 'stat-track');
      const fill = el('span', 'stat-fill');
      fill.style.width = pct + '%';
      fill.style.background = def.color || 'var(--accent)';
      if (def.zeroNode && pct <= 30) track.classList.add('low');
      track.appendChild(fill);
      const num = el('span', 'stat-num', v + '/' + max);
      row.append(label, track, num);
      if (flashKeys && flashKeys[key]) row.classList.add(flashKeys[key] > 0 ? 'flash-up' : 'flash-down');
      bars.appendChild(row);
    }
    const badge = $('#bag-count');
    badge.textContent = state.items.length;
    badge.hidden = state.items.length === 0;
  }

  // ---------- 提示訊息 ----------
  // 一次行動造成的所有變化，合併成「一則」提示，不會一次跳出一大串蓋住劇情
  function toastChanges(changes) {
    const items = story.meta.items || {};
    const parts = [];
    let up = 0;
    let down = 0;
    for (const c of changes) {
      if (c.type === 'stat') {
        const def = story.meta.stats[c.key] || { label: c.key };
        if (def.format === 'clock' || def.toast === false) continue;
        parts.push((def.icon || '') + ' ' + def.label + ' ' + (c.delta > 0 ? '+' : '') + c.delta);
        if (c.delta > 0) up++; else down++;
      } else if (c.type === 'itemAdd') {
        const it = items[c.id] || { name: c.id };
        parts.push('🎒 獲得 ' + (it.icon || '') + it.name);
        up++;
      } else if (c.type === 'itemRemove') {
        const it = items[c.id] || { name: c.id };
        parts.push('🎒 失去 ' + (it.icon || '') + it.name);
      }
    }
    if (!parts.length) return;
    toast(parts.join('　'), down && !up ? 'bad' : up && !down ? 'good' : 'neutral');
  }
  // 換場景時的提示：排在標題下方、自己佔一行，不會蓋住任何字，留到下一個場景才換掉
  let sceneNotes = false;
  function toast(text, kind) {
    if (sceneNotes) {
      // 每一項各自包起來，窄螢幕換行時不會把圖示和名字拆開
      const note = el('div', 'toast ' + (kind || ''));
      String(text).split('　').forEach((part) => note.appendChild(el('span', 'note-part', part)));
      $('#scene-notes').appendChild(note);
      return;
    }
    // 其他時候（用道具、點到鎖住的選項）：浮在最上面的狀態欄，不蓋住標題和劇情
    const box = $('#toasts');
    // 畫面上最多同時留 2 則，舊的先收掉
    while (box.children.length >= 2) box.firstElementChild.remove();
    const t = el('div', 'toast ' + (kind || ''), text);
    box.appendChild(t);
    setTimeout(() => t.classList.add('out'), 2600);
    setTimeout(() => t.remove(), 3100);
  }
  const flashMap = (changes) => {
    const m = {};
    for (const c of changes) if (c.type === 'stat') m[c.key] = (m[c.key] || 0) + c.delta;
    return m;
  };

  // ---------- 遊戲流程 ----------
  function newGame() {
    state = Core.createState(story);
    store.del(keys.save);
    showScreen('game-screen');
    goTo(story.meta.start, []);
  }

  function continueGame(save) {
    state = save.state;
    state.items = state.items || [];
    state.flags = state.flags || [];
    state.visits = state.visits || {};
    state.lastEvent = state.lastEvent || null;
    // 劇本之後新增了數值，舊存檔也補上初始值
    const fresh = Core.createState(story);
    state.stats = Object.assign({}, fresh.stats, state.stats || {});
    showScreen('game-screen');
    renderNode([]);
  }

  function goTo(nodeId, carried) {
    // travel 會處理自動分歧（route）和數值歸零的跳轉
    const result = Core.travel(story, state, nodeId, Math.random, ctx());
    renderNode((carried || []).concat(result.changes));
  }

  function renderNode(changes) {
    const node = story.nodes[state.nodeId];
    // 手機上選完選項後，畫面回到新劇情的開頭
    try { window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }); } catch (e) { window.scrollTo(0, 0); }
    renderStatus(flashMap(changes));
    $('#scene-notes').innerHTML = '';
    sceneNotes = true;
    toastChanges(changes);

    $('#scene-icon').textContent = node.scene || '📜';
    $('#scene-title').textContent = node.title || '';

    // 檢定結果
    const banner = $('#check-banner');
    const ck = state.lastCheck;
    const ev = state.lastEvent;
    banner.innerHTML = '';
    banner.hidden = !ck && !ev;
    banner.className = 'check-banner';
    if (ck && ck.kind === 'random') {
      banner.classList.add(ck.good === false ? 'fail' : ck.good === true ? 'success' : 'neutral');
      banner.append(el('div', 'check-line', '🎲 碰運氣'));
      if (ck.text) banner.append(el('div', 'check-text', ck.text));
    } else if (ck) {
      const def = story.meta.stats[ck.stat] || { label: ck.stat };
      banner.classList.add(ck.success ? 'success' : 'fail');
      banner.append(
        el('div', 'check-line', '🎲 ' + def.label + '檢定：擲出 ' + ck.roll + ' ＋ ' + def.label + ' ' + ck.statValue + ' ＝ ' + ck.total + '（需要 ' + ck.dc + '）→ ' + (ck.success ? '成功！' : '失敗…')),
      );
      if (ck.text) banner.append(el('div', 'check-text', ck.text));
    }
    if (ev) {
      if (!ck) banner.classList.add('event');
      const box = el('div', 'event-line');
      box.append(el('strong', null, '⚡ ' + ev.label + '：'), document.createTextNode(ev.text));
      banner.append(box);
    }

    $('#choices').innerHTML = '';
    $('#ending-card').hidden = true;
    choicesReady = false;

    const paras = Core.nodeText(story, state, node, ctx());
    const isEnding = !!node.ending;
    let newlyUnlocked = false;
    if (isEnding) {
      newlyUnlocked = unlockEnding(node.ending);
      store.del(keys.save); // 結局後清掉進度，下次從頭開始
    } else {
      saveGame();
    }
    $('#autosave').textContent = isEnding ? '' : '✓ 已自動存檔';
    checkAchievements();
    sceneNotes = false;

    typeParagraphs($('#story-text'), paras, () => {
      if (isEnding) showEnding(node, newlyUnlocked);
      else renderChoices(node);
    });
  }

  // ---------- 打字機 ----------
  function stopTyping() {
    if (typing) { clearTimeout(typing.timer); typing = null; }
  }
  function typeParagraphs(box, paras, done) {
    stopTyping();
    box.innerHTML = '';
    const speed = reduceMotion ? 0 : SPEEDS[settings.speed] != null ? SPEEDS[settings.speed] : 18;
    const list = paras.map((text) => {
      const p = el('p');
      box.appendChild(p);
      return { p, chars: Array.from(text) };
    });
    $('#skip-hint').hidden = speed === 0;
    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      stopTyping();
      list.forEach((x) => { x.p.textContent = x.chars.join(''); x.p.classList.remove('typing'); });
      $('#skip-hint').hidden = true;
      // 打完字才一次唸給讀螢幕軟體聽，不會一個字一個字唸
      const live = $('#sr-live');
      if (live) live.textContent = list.map((x) => x.chars.join('')).join('\n');
      done();
    };
    if (speed === 0) { finish(); return; }
    let i = 0;
    let j = 0;
    const tick = () => {
      if (i >= list.length) { finish(); return; }
      const cur = list[i];
      cur.p.classList.add('typing');
      j++;
      cur.p.textContent = cur.chars.slice(0, j).join('');
      let delay = speed;
      const ch = cur.chars[j - 1];
      if ('。！？…'.includes(ch)) delay = speed * 5;
      else if ('，、；：」'.includes(ch)) delay = speed * 3;
      if (j >= cur.chars.length) {
        cur.p.classList.remove('typing');
        i++;
        j = 0;
        delay = speed * 10;
      }
      typing.timer = setTimeout(tick, delay);
    };
    typing = { finish, timer: setTimeout(tick, 120) };
  }
  function skipTyping() {
    if (typing) typing.finish();
  }

  // ---------- 選項 ----------
  function renderChoices(node) {
    const box = $('#choices');
    box.innerHTML = '';
    const token = ++choiceToken;
    const shownAt = Date.now();
    const list = Core.visibleChoices(story, state, node, ctx());
    list.forEach(({ choice, locked }, n) => {
      const btn = el('button', 'choice' + (locked ? ' locked' : ''));
      btn.type = 'button';
      btn.style.animationDelay = n * 60 + 'ms';
      const head = el('span', 'choice-text');
      head.append(el('span', 'choice-num', locked ? '🔒' : String(n + 1)), document.createTextNode(choice.text));
      btn.appendChild(head);

      const tags = [];
      if (locked) {
        const need = choice.lockedHint || '需要：' + Core.describeCond(story, choice.require).join('、');
        tags.push({ cls: 'tag-lock', text: need });
      } else {
        if (choice.check) {
          const def = story.meta.stats[choice.check.stat] || { label: choice.check.stat };
          const pct = Math.round(Core.checkChance(state, choice.check) * 100);
          tags.push({ cls: pct >= 70 ? 'tag-check good' : pct >= 40 ? 'tag-check mid' : 'tag-check hard', text: '🎲 ' + def.label + '檢定・成功率 ' + pct + '%' });
        }
        if (choice.random) tags.push({ cls: 'tag-check mid', text: '🎲 結果看運氣' });
        const eff = Core.describeEffects(story, choice.effects);
        if (eff.length) tags.push({ cls: 'tag-effect', text: eff.join('・') });
        if (choice.risk) tags.push({ cls: 'tag-risk', text: '⚠️ ' + choice.risk });
      }
      if (tags.length) {
        const meta = el('span', 'choice-meta');
        tags.forEach((t) => meta.appendChild(el('span', 'tag ' + t.cls, t.text)));
        btn.appendChild(meta);
      }
      if (locked) {
        btn.setAttribute('aria-disabled', 'true');
        btn.addEventListener('click', () => {
          $('#toasts').innerHTML = ''; // 只留最新一則，連點也不會往下疊到標題
          toast('🔒 ' + tags[0].text, 'neutral');
        });
      } else {
        // 選項剛出現的 0.3 秒內不接受點擊，避免手機上連點兩下直接跳過一個場景
        btn.addEventListener('click', () => { if (token === choiceToken && Date.now() - shownAt > 300) choose(choice); });
      }
      box.appendChild(btn);
    });
    choicesReady = true;
  }

  function choose(choice) {
    if (!choicesReady) return;
    choicesReady = false;
    choiceToken++;
    const r = Core.resolveChoice(story, state, choice, Math.random, ctx());
    goTo(r.next, r.changes);
  }

  // ---------- 結局 ----------
  function showEnding(node, isNew) {
    const info = (story.meta.endings || {})[node.ending] || { title: node.title, type: 'normal' };
    const card = $('#ending-card');
    card.className = 'ending-card ' + (info.type || 'normal');
    card.hidden = false;
    $('#ending-type').textContent = TYPE_LABEL[info.type] || '結局';
    $('#ending-title').textContent = info.title || node.title;
    $('#ending-desc').textContent = info.desc || '';
    $('#ending-new').hidden = !isNew;
    const c = collection();
    $('#ending-collection').textContent = '結局圖鑑 ' + c.got + ' / ' + c.total + '（' + c.pct + '%）';
    $('#ending-progress').style.width = c.pct + '%';
    // 下一個目標：隨機挑一個還沒解鎖、有提示的結局
    const got = getEndings();
    const todo = Object.entries(story.meta.endings || {}).filter(([id, e]) => !got.includes(id) && e.hint);
    const hintBox = $('#ending-hint');
    if (todo.length) {
      const [, e] = todo[Math.floor(Math.random() * todo.length)];
      hintBox.hidden = false;
      hintBox.textContent = '💡 下一輪可以試試：' + e.hint;
    } else {
      hintBox.hidden = !c.total || c.got < c.total;
      hintBox.textContent = '🏅 你已經收集了全部結局，太厲害了！';
    }
    if (info.type === 'good' || info.type === 'secret') celebrate();
    renderStatus();
  }

  function celebrate() {
    if (reduceMotion) return;
    const box = $('#celebrate');
    box.innerHTML = '';
    const colors = ['#ffc53d', '#ff6b6b', '#7cc7ff', '#4fd18b', '#ff8fb8', '#c58cff'];
    for (let i = 0; i < 70; i++) {
      const p = el('span', 'spark');
      const angle = Math.random() * Math.PI * 2;
      const dist = 120 + Math.random() * 260;
      p.style.left = 20 + Math.random() * 60 + '%';
      p.style.top = 25 + Math.random() * 30 + '%';
      p.style.background = colors[i % colors.length];
      p.style.setProperty('--dx', Math.cos(angle) * dist + 'px');
      p.style.setProperty('--dy', Math.sin(angle) * dist + 'px');
      p.style.animationDelay = Math.floor(i / 14) * 0.35 + 's';
      box.appendChild(p);
    }
    setTimeout(() => { box.innerHTML = ''; }, 3500);
  }

  // ---------- 彈出視窗 ----------
  let lastFocus = null;
  function openModal(id) {
    const m = $('#' + id);
    if (!document.querySelector('.modal.open')) lastFocus = document.activeElement;
    m.hidden = false;
    document.body.classList.add('modal-open');
    requestAnimationFrame(() => m.classList.add('open'));
    const focusable = m.querySelector('button');
    if (focusable) focusable.focus();
  }
  function closeModal(id) {
    const m = $('#' + id);
    m.classList.remove('open');
    m.hidden = true;
    if (!document.querySelector('.modal.open')) {
      document.body.classList.remove('modal-open');
      // 關掉視窗後，鍵盤焦點回到原本的按鈕
      if (lastFocus && document.contains(lastFocus) && lastFocus.focus) lastFocus.focus();
      lastFocus = null;
    }
  }
  function closeAllModals() {
    document.querySelectorAll('.modal').forEach((m) => { m.classList.remove('open'); m.hidden = true; });
    document.body.classList.remove('modal-open');
  }

  function renderBag(message) {
    const list = $('#bag-list');
    list.innerHTML = '';
    const msg = $('#bag-message');
    msg.hidden = !message;
    msg.textContent = message || '';
    const items = story.meta.items || {};
    if (!state.items.length) {
      list.appendChild(el('p', 'empty', '背包是空的。到處看看，也許會找到有用的東西。'));
      return;
    }
    const atEnding = !!story.nodes[state.nodeId].ending;
    for (const id of state.items) {
      const it = items[id] || { name: id };
      const row = el('div', 'bag-item');
      row.appendChild(el('div', 'bag-icon', it.icon || '📦'));
      const body = el('div', 'bag-body');
      body.append(el('div', 'bag-name', it.name), el('div', 'bag-desc', it.desc || ''));
      if (it.use) {
        const hint = Core.describeEffects(story, it.use.effects).join('・');
        if (hint) body.appendChild(el('div', 'bag-effect', '使用效果：' + hint + (it.use.consume ? '（用完就沒了）' : '')));
      }
      row.appendChild(body);
      if (it.use && !atEnding) {
        const b = el('button', 'btn small', it.use.label || '使用');
        b.type = 'button';
        b.addEventListener('click', () => useItem(id));
        row.appendChild(b);
      }
      list.appendChild(row);
    }
  }

  function useItem(id) {
    const r = Core.useItem(story, state, id);
    if (!r) return;
    toastChanges(r.changes);
    const redirect = Core.zeroRedirect(story, state);
    if (redirect) { closeAllModals(); goTo(redirect, []); return; }
    saveGame();
    checkAchievements();
    renderStatus(flashMap(r.changes));
    renderBag(r.message);
    // 數值變了，選項的鎖可能會解開
    if (choicesReady) renderChoices(story.nodes[state.nodeId]);
  }

  function renderGallery() {
    const c = collection();
    $('#gallery-rate').textContent = '已收集 ' + c.got + ' / ' + c.total + '（' + c.pct + '%）';
    $('#gallery-progress').style.width = c.pct + '%';
    const grid = $('#gallery-grid');
    grid.innerHTML = '';
    const got = getEndings();
    const order = { good: 0, secret: 1, normal: 2, bad: 3 };
    const entries = Object.entries(story.meta.endings || {}).sort((a, b) => (order[a[1].type] ?? 9) - (order[b[1].type] ?? 9));
    for (const [id, e] of entries) {
      const open = got.includes(id);
      const card = el('div', 'gallery-card ' + (e.type || 'normal') + (open ? '' : ' locked'));
      card.append(
        el('div', 'gallery-type', TYPE_LABEL[e.type] || '結局'),
        el('div', 'gallery-title', open ? e.title : '？？？'),
        el('div', 'gallery-desc', open ? e.desc || '' : e.hint ? '提示：' + e.hint : '尚未解鎖'),
      );
      grid.appendChild(card);
    }
    // 成就
    const achBox = $('#achievement-section');
    const achs = Object.entries(story.meta.achievements || {});
    achBox.hidden = !achs.length;
    if (!achs.length) return;
    const gotA = getAchievements();
    const st = achievementStats();
    $('#achievement-rate').textContent = '成就 ' + st.got + ' / ' + st.total;
    const list = $('#achievement-grid');
    list.innerHTML = '';
    for (const [id, a] of achs) {
      const open = gotA.includes(id);
      const card = el('div', 'achievement' + (open ? '' : ' locked'));
      card.append(
        el('div', 'achievement-icon', open ? a.icon || '🏆' : '🔒'),
        el('div', 'achievement-body'),
      );
      card.lastChild.append(el('div', 'gallery-title', open || !a.hidden ? a.title : '？？？'), el('div', 'gallery-desc', open || !a.hidden ? a.desc || '' : '隱藏成就'));
      list.appendChild(card);
    }
  }

  function renderSpeed() {
    const box = $('#speed-options');
    box.innerHTML = '';
    for (const key of Object.keys(SPEEDS)) {
      const b = el('button', 'seg' + (settings.speed === key ? ' on' : ''), SPEED_LABEL[key]);
      b.type = 'button';
      b.setAttribute('aria-pressed', settings.speed === key);
      b.addEventListener('click', () => {
        settings.speed = key;
        store.set(keys.settings, settings);
        renderSpeed();
      });
      box.appendChild(b);
    }
  }

  // 字體大小：標準／大／特大，記在設定裡，由 index.html 的 --z 控制放大倍率
  const FONT_LABEL = { normal: '標準', large: '大', xlarge: '特大' };
  function applyFont() {
    if (!Object.keys(FONT_LABEL).includes(settings.font)) settings.font = 'normal';
    document.body.dataset.font = settings.font;
  }
  function renderFont() {
    const box = $('#font-options');
    if (!box) return;
    box.innerHTML = '';
    for (const key of Object.keys(FONT_LABEL)) {
      const b = el('button', 'seg' + (settings.font === key ? ' on' : ''), FONT_LABEL[key]);
      b.type = 'button';
      b.setAttribute('aria-pressed', settings.font === key);
      b.addEventListener('click', () => {
        settings.font = key;
        store.set(keys.settings, settings);
        applyFont();
        renderFont();
        box.querySelector('.on').focus();
      });
      box.appendChild(b);
    }
  }

  let confirmAction = null;
  function askConfirm(text, action) {
    $('#confirm-text').textContent = text;
    confirmAction = action;
    openModal('modal-confirm');
  }

  // ---------- 綁定按鈕 ----------
  function bindUI() {
    $('#btn-new').addEventListener('click', () => {
      if (loadSave()) askConfirm('開始新遊戲會覆蓋目前的存檔，確定嗎？', newGame);
      else newGame();
    });
    $('#btn-continue').addEventListener('click', () => { const s = loadSave(); if (s) continueGame(s); });
    $('#btn-title-gallery').addEventListener('click', () => { renderGallery(); openModal('modal-gallery'); });

    $('#btn-bag').addEventListener('click', () => { renderBag(); openModal('modal-bag'); });
    $('#btn-menu').addEventListener('click', () => {
      renderSpeed();
      renderFont();
      const c = collection();
      $('#menu-collection').textContent = c.got + ' / ' + c.total;
      openModal('modal-menu');
    });
    $('#menu-gallery').addEventListener('click', () => { closeModal('modal-menu'); renderGallery(); openModal('modal-gallery'); });
    $('#menu-restart').addEventListener('click', () => {
      closeModal('modal-menu');
      askConfirm('要從頭重新開始嗎？目前的進度會消失（結局圖鑑會保留）。', newGame);
    });
    $('#menu-title').addEventListener('click', () => { closeModal('modal-menu'); renderTitle(); });

    $('#ending-again').addEventListener('click', newGame);
    $('#ending-gallery').addEventListener('click', () => { renderGallery(); openModal('modal-gallery'); });
    $('#ending-title-btn').addEventListener('click', renderTitle);

    $('#confirm-yes').addEventListener('click', () => {
      closeModal('modal-confirm');
      const a = confirmAction;
      confirmAction = null;
      if (a) a();
    });
    $('#confirm-no').addEventListener('click', () => closeModal('modal-confirm'));

    document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => closeModal(b.dataset.close)));
    document.querySelectorAll('.modal').forEach((m) => m.addEventListener('click', (e) => { if (e.target === m) closeModal(m.id); }));

    $('#story').addEventListener('click', skipTyping);

    document.addEventListener('keydown', (e) => {
      const openM = document.querySelector('.modal.open');
      if (e.key === 'Escape' && openM) { closeModal(openM.id); return; }
      if (openM || !$('#game-screen').classList.contains('active')) return;
      if (typing && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); skipTyping(); return; }
      const n = parseInt(e.key, 10);
      if (n >= 1 && n <= 9 && choicesReady) {
        const btn = document.querySelectorAll('#choices .choice')[n - 1];
        if (btn) btn.click();
      }
    });
  }

  function showError(msg, details) {
    const box = $('#error-screen');
    $('#error-msg').textContent = msg;
    $('#error-details').textContent = (details || []).join('\n');
    showScreen('error-screen');
    box.hidden = false;
  }

  async function boot() {
    try {
      story = await loadStory();
    } catch (err) {
      showError(err.message);
      return;
    }
    const v = Core.validate(story);
    if (v.warnings.length) console.warn('[RPG] 劇本提醒：\n' + v.warnings.join('\n'));
    if (v.errors.length) {
      showError('劇本（story.json）有 ' + v.errors.length + ' 個地方需要修正：', v.errors);
      return;
    }
    const id = story.meta.id || 'text-rpg';
    keys = { save: id + ':save', endings: id + ':endings', settings: id + ':settings', achievements: id + ':achievements' };
    settings = Object.assign({ speed: 'normal' }, store.get(keys.settings, {}));
    applyFont();
    applyTheme();
    bindUI();
    const hot = root.claude && root.claude.hot;
    const start = (data) => {
      // 網頁被重新載入時，把剛剛的進度放回來（只在瀏覽器裡沒有存檔時）
      if (data && typeof data === 'object') {
        for (const k of Object.values(keys)) if (data[k] != null && store.get(k, null) == null) store.set(k, data[k]);
      }
      renderTitle();
    };
    if (hot && typeof hot.snapshot === 'function') {
      try {
        hot.snapshot(() => {
          const out = {};
          for (const k of Object.values(keys)) out[k] = store.get(k, null);
          return out;
        });
      } catch (e) { /* ignore */ }
    }
    if (hot && typeof hot.ready === 'function') hot.ready(start);
    else start(hot && hot.data);
  }

  // 只啟動一次；就算 game.js 比較晚才載入也能正常開始
  let booted = false;
  const bootOnce = () => { if (booted) return; booted = true; boot(); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bootOnce);
  else bootOnce();
})(typeof window !== 'undefined' ? window : globalThis);
