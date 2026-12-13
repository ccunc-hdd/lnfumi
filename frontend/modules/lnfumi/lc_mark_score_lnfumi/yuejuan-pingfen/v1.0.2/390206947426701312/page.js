const { ref, reactive, computed, watch, onMounted, onUnmounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, toDisplayString, normalizeClass, createCommentVNode, createStaticVNode, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ypf-page",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "ypf-top" };
const _hoisted_3 = { class: "ypf-top__ctx" };
const _hoisted_4 = ["title"];
const _hoisted_5 = ["title"];
const _hoisted_6 = ["title"];
const _hoisted_7 = { class: "ypf-chip ypf-chip--idx" };
const _hoisted_8 = { class: "ypf-top__nav" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = ["disabled"];
const _hoisted_11 = ["disabled"];
const _hoisted_12 = { class: "ypf-top__prog" };
const _hoisted_13 = { class: "ypf-prog__num" };
const _hoisted_14 = { class: "ypf-top__act" };
const _hoisted_15 = ["disabled"];
const _hoisted_16 = { class: "ypf-main" };
const _hoisted_17 = {
  key: 0,
  class: "ypf-state ypf-state--error"
};
const _hoisted_18 = {
  key: 1,
  class: "ypf-state ypf-state--error"
};
const _hoisted_19 = {
  key: 2,
  class: "ypf-state ypf-state--empty"
};
const _hoisted_20 = { class: "ypf-compare" };
const _hoisted_21 = { class: "ypf-qnav" };
const _hoisted_22 = { class: "ypf-qnav__chips" };
const _hoisted_23 = {
  key: 0,
  class: "ypf-skel ypf-skel--chips"
};
const _hoisted_24 = ["title", "onClick"];
const _hoisted_25 = {
  key: 0,
  class: "ypf-qchip__dot"
};
const _hoisted_26 = { class: "ypf-panes" };
const _hoisted_27 = { class: "ypf-pane ypf-pane--left" };
const _hoisted_28 = { class: "ypf-pane__head" };
const _hoisted_29 = { class: "ypf-pane__title" };
const _hoisted_30 = { class: "ypf-pane__acts" };
const _hoisted_31 = ["disabled"];
const _hoisted_32 = { class: "ypf-pane__body" };
const _hoisted_33 = {
  key: 0,
  class: "ypf-skel"
};
const _hoisted_34 = ["innerHTML"];
const _hoisted_35 = ["innerHTML"];
const _hoisted_36 = {
  key: 0,
  class: "ypf-emptyhint"
};
const _hoisted_37 = {
  key: 2,
  class: "ypf-state ypf-state--empty"
};
const _hoisted_38 = { class: "ypf-pane ypf-pane--right" };
const _hoisted_39 = { class: "ypf-pane__head" };
const _hoisted_40 = { class: "ypf-pane__title" };
const _hoisted_41 = { class: "ypf-pane__acts" };
const _hoisted_42 = ["disabled"];
const _hoisted_43 = { class: "ypf-pane__body" };
const _hoisted_44 = {
  key: 0,
  class: "ypf-skel"
};
const _hoisted_45 = { class: "ypf-scoreline" };
const _hoisted_46 = { class: "ypf-scoreline__item" };
const _hoisted_47 = { class: "ypf-scoreline__item" };
const _hoisted_48 = { class: "ypf-scoreline__item" };
const _hoisted_49 = ["innerHTML"];
const _hoisted_50 = {
  key: 1,
  class: "ypf-state ypf-state--empty ypf-state--inline"
};
const _hoisted_51 = { class: "ypf-state__sub" };
const _hoisted_52 = {
  key: 2,
  class: "ypf-fold"
};
const _hoisted_53 = { class: "ypf-slider" };
const _hoisted_54 = { class: "ypf-slider__val" };
const _hoisted_55 = { class: "ypf-diffband" };
const _hoisted_56 = { class: "ypf-diff" };
const _hoisted_57 = { class: "ypf-diff__head" };
const _hoisted_58 = { class: "ypf-diff__meta" };
const _hoisted_59 = ["onClick"];
const _hoisted_60 = { class: "ypf-diff__pager" };
const _hoisted_61 = { class: "ypf-score" };
const _hoisted_62 = { class: "ypf-score__head" };
const _hoisted_63 = { class: "ypf-score__qn" };
const _hoisted_64 = {
  key: 0,
  class: "ypf-score__body"
};
const _hoisted_65 = { class: "ypf-score__row" };
const _hoisted_66 = { class: "ypf-score__full" };
const _hoisted_67 = { class: "ypf-chips" };
const _hoisted_68 = ["onClick"];
const _hoisted_69 = {
  key: 0,
  class: "ypf-warn"
};
const _hoisted_70 = { class: "ypf-score__row ypf-score__row--col" };
const _hoisted_71 = { class: "ypf-score__acts" };
const _hoisted_72 = ["disabled"];
const _hoisted_73 = { class: "ypf-savehint" };
const _hoisted_74 = { class: "ypf-round" };
const _hoisted_75 = { class: "ypf-round__head" };
const _hoisted_76 = { class: "ypf-round__meta" };
const _hoisted_77 = { class: "ypf-round__bar" };
const _hoisted_78 = { class: "ypf-round__chip ypf-round__chip--mine" };
const _hoisted_79 = {
  key: 0,
  class: "ypf-round__empty"
};
const _hoisted_80 = { class: "ypf-round__avg" };
const _hoisted_81 = {
  key: 0,
  class: "ypf-round__sub"
};
const _hoisted_82 = {
  key: 1,
  class: "ypf-state ypf-state--empty"
};
const _hoisted_83 = { class: "ypf-bottom" };
const _hoisted_84 = { class: "ypf-bottom__left" };
const _hoisted_85 = { class: "ypf-bottom__item" };
const _hoisted_86 = { class: "ypf-bottom__item" };
const _hoisted_87 = { class: "ypf-bottom__item" };
const _hoisted_88 = { class: "ypf-bottom__right" };
const _hoisted_89 = ["disabled"];
const _hoisted_90 = ["disabled"];
const _hoisted_91 = { class: "ypf-confirm" };
const _hoisted_92 = { class: "ypf-confirm__line" };
const _hoisted_93 = { class: "ypf-confirm__line" };
const _hoisted_94 = { class: "ypf-confirm__line" };
const _hoisted_95 = ["disabled"];
const _hoisted_96 = { class: "ypf-confirm__line" };
const _hoisted_97 = ["disabled"];
const SCORE_DATA = '/lowCode/data/lc_mark_score_lnfumi';
const DIFF_PER_PAGE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


const APP_ID = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__;
  const hit = (typeof window !== 'undefined' ? window.location.pathname : '').match(/\/app\/([^/]+)/);
  return hit ? hit[1] : '';
})();
const APP_BASE = '/app/' + (APP_ID || 'lnfumi');
const SVC = {
  queue: '/api/lc/data-service/yj_pf_queue',
  current: '/api/lc/data-service/yj_pf_current',
  round: '/api/lc/data-service/yj_pf_round',
  progress: '/api/lc/data-service/yj_pf_progress',
  nav: '/api/lc/data-service/yj_pf_nav'
};
const DETAIL_FORM = APP_BASE + '/dynamic/lc_answer_detail_lnfumi/form';
const QUESTION_FORM = APP_BASE + '/dynamic/lc_question_lnfumi/form';
const STOP_WORDS = ['的', '了', '和', '与', '是', '在', '有', '为', '即', '则', '其', '该', '这', '并', '也', '不', '以', '按', '从', '对', '而', '被', '将'];

async function call(url, data) {
  const res = await request({
    url,
    method: 'post',
    data: data || {},
    headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
  });
  if (!res || res.code !== 200) {
    throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  }
  return res.data;
}

function toRows(data) {
  if (Array.isArray(data)) return data;
  const rows = data && Array.isArray(data.rows) ? data.rows : [];
  return rows;
}
function fmtNum(v) {
  const n = Number(v);
  if (!isFinite(n)) return '—';
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
function pad2(n) { return n < 10 ? '0' + n : '' + n; }
function nowText() {
  const d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())
    + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
}
function escapeHtml(text) {
  return String(text == null ? '' : text)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}
function keywordsOf(text) {
  const raw = String(text || '').split(/[，。；、（）()\s,.!?;:"'“”‘’【】\[\]|/\\]+/).filter(Boolean);
  const out = [];
  raw.forEach((r) => {
    if (/^[A-Fa-f]{1,4}$/.test(r)) { out.push(r.toUpperCase()); return; }
    if (r.length >= 2 && STOP_WORDS.indexOf(r) < 0) out.push(r);
  });
  return Array.from(new Set(out));
}
function diffCalc(answer, standard) {
  const kws = keywordsOf(standard);
  if (!kws.length) return { rate: 0, hit: [], miss: [], label: '无法比对' };
  const a = String(answer || '').toLowerCase();
  const hit = kws.filter((k) => a.indexOf(k.toLowerCase()) >= 0);
  const miss = kws.filter((k) => a.indexOf(k.toLowerCase()) < 0);
  const rate = hit.length / kws.length;
  const label = rate === 1 ? '一致' : (rate >= 0.6 ? '部分一致' : '不一致');
  return { rate, hit, miss, label };
}
function markKeywords(text, words) {
  const src = escapeHtml(text);
  if (!words || !words.length) return src;
  let out = src;
  words.forEach((w) => {
    const safe = escapeHtml(w);
    if (!safe) return;
    const re = new RegExp(safe.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'gi');
    out = out.replace(re, (m) => '<mark class="ypf-mark">' + m + '</mark>');
  });
  return out;
}

const refreshing = ref(false);
const switching = ref(false);
const saving = ref(false);
const submitting = ref(false);
const threshold = ref(60);
const diffPage = ref(1);
const qIndex = ref(0);
const pickedTask = ref('');
const submitDlg = ref(false);
const unsavedDlg = ref(false);
const ruleDlg = ref(false);

const queue = reactive({ rows: [], loading: false, error: '' });
const cur = reactive({ rows: [], taskId: '', loading: false, error: '' });
const prog = reactive({ scoredCnt: 0, questionCount: 0, sumScore: 0, fullScore: 0, noCommentCnt: 0, dataTime: '' });
const round = reactive({ rows: [], loading: false, error: '' });
const navState = reactive({ curIndex: 0, totalCnt: 0, prevTaskId: '', nextTaskId: '' });
const edit = reactive({ score: 0, comment: '', baseScore: 0, baseComment: '' });
const detailDlg = reactive({ open: false, path: DETAIL_FORM, mode: 'view', id: null });
const questionDlg = reactive({ open: false, path: QUESTION_FORM, mode: 'view', id: null });

const curRow = computed(() => cur.rows[qIndex.value] || null);
const curExamName = computed(() => {
  const r = queue.rows.find((x) => x.taskId === cur.taskId);
  return (r && r.examName) || '—';
});
const curSectionName = computed(() => {
  const r = queue.rows.find((x) => x.taskId === cur.taskId);
  return (r && r.sectionName) || '—';
});
const curSheetName = computed(() => {
  const r = queue.rows.find((x) => x.taskId === cur.taskId);
  return (r && r.sheetName) || '—';
});
const progRate = computed(() => {
  const total = Number(prog.questionCount) || 0;
  if (!total) return 0;
  return Math.min(100, Math.round((Number(prog.scoredCnt) || 0) / total * 100));
});
const diffOf = (row) => (row ? diffCalc(row.answerContent, row.standardAnswer) : { rate: 0, hit: [], miss: [], label: '无法比对' });
const hitPercent = computed(() => Math.round(diffOf(curRow.value).rate * 100));
const diffTagClass = computed(() => tagClassOf(curRow.value));
const hitClass = computed(() => hitClassOf(curRow.value));
const leftAnswerHtml = computed(() => {
  const r = curRow.value;
  if (!r) return '';
  const d = diffOf(r);
  return markKeywords(r.answerContent || '（无答案内容）', d.hit);
});
const rightAnswerHtml = computed(() => {
  const r = curRow.value;
  if (!r) return '';
  const d = diffOf(r);
  return markKeywords(r.standardAnswer || '', d.miss);
});
const diffRows = computed(() => cur.rows.filter((r) => {
  const info = diffOf(r);
  return info.rate < 1 && Math.round(info.rate * 100) <= threshold.value;
}));
const diffEmptyText = computed(() => {
  if (cur.loading) return '加载中…';
  if (!cur.rows.length) return '该任务暂无评分明细';
  return '没有低于该命中率阈值的题，可拖动差异滑块或点「显示全部」';
});
const diffPaged = computed(() => {
  const start = (diffPage.value - 1) * DIFF_PER_PAGE;
  return diffRows.value.slice(start, start + DIFF_PER_PAGE);
});
const quickScores = computed(() => {
  const full = curRow.value ? Number(curRow.value.questionScore) || 0 : 0;
  const list = [0, Math.round(full * 0.25 * 10) / 10, Math.round(full * 0.5 * 10) / 10, Math.round(full * 0.75 * 10) / 10, full];
  return Array.from(new Set(list)).map((v) => fmtNum(v));
});
const overLimit = computed(() => {
  const full = curRow.value ? Number(curRow.value.questionScore) || 0 : 0;
  const val = Number(edit.score);
  return !isFinite(val) || val < 0 || val > full;
});
const dirty = computed(() => {
  if (!curRow.value) return false;
  return Number(edit.score) !== Number(edit.baseScore) || String(edit.comment || '') !== String(edit.baseComment || '');
});
const saveHint = computed(() => {
  if (overLimit.value) return '超分已拦截';
  if (!dirty.value) return '无未保存改动';
  return '有未保存改动（快捷 ⌘/Ctrl+Enter 保存）';
});
const roundOthers = computed(() => {
  if (!curRow.value) return [];
  const rows = round.rows.filter((r) => String(r.questionNo) === String(curRow.value.questionNo));
  Number(curRow.value.questionScore) || 0;
  const out = [];
  rows.forEach((r) => {
    if (r.otherValue != null && Number(r.otherValue) >= 0) {
      out.push({
        round: Number(r.otherRound) || 1,
        value: Number(r.otherValue),
        diff: Math.abs(Number(r.otherValue) - Number(curRow.value.scoreValue || 0))
      });
    }
  });
  return out.splice(0, 3);
});
const roundAvgValue = computed(() => {
  if (!curRow.value) return 0;
  const rows = round.rows.filter((r) => String(r.questionNo) === String(curRow.value.questionNo));
  return rows.length ? Number(rows[0].roundAvg) || 0 : 0;
});
const roundCountValue = computed(() => {
  if (!curRow.value) return 0;
  const rows = round.rows.filter((r) => String(r.questionNo) === String(curRow.value.questionNo));
  return rows.length ? Number(rows[0].roundCount) || 0 : 0;
});

function tagClassOf(row) {
  const label = diffOf(row).label;
  if (label === '一致') return 'is-ok';
  if (label === '部分一致') return 'is-warn';
  if (label === '不一致') return 'is-bad';
  return 'is-none';
}
function hitClassOf(row) {
  const rate = diffOf(row).rate;
  if (rate === 1) return 'is-ok';
  if (rate >= 0.6) return 'is-warn';
  return 'is-bad';
}
function isOver(row) {
  return Number(row.scoreValue) > Number(row.questionScore) + 0.0001;
}
function qchipClass(row, i) {
  return {
    'is-cur': i === qIndex.value,
    'is-done': Number(row.scoreValue) > 0,
    'is-todo': String(row.scoreValue) === '' || row.scoreValue == null,
    'is-diff': diffOf(row).rate < 0.6
  };
}

function syncEdit() {
  const r = curRow.value;
  edit.score = r ? Number(r.scoreValue) || 0 : 0;
  edit.comment = r ? String(r.scoreComment || '') : '';
  edit.baseScore = edit.score;
  edit.baseComment = edit.comment;
}
function onScoreChange() {
  if (overLimit.value) {
    ElMessage.error('不得超过本题满分 ' + fmtNum(curRow.value ? curRow.value.questionScore : 0) + ' 分，已拦截且未写库');
  }
}
function onCommentChange() { /* 保持 dirty 计算 */ }
function applyQuick(v) {
  if (!curRow.value) return;
  edit.score = Number(v);
  if (overLimit.value) onScoreChange();
}

let queueSeq = 0;
let curSeq = 0;

async function loadQueue() {
  const seq = ++queueSeq;
  queue.loading = true;
  queue.error = '';
  try {
    const rows = toRows(await call(SVC.queue, { userId: '', keyword: '' }));
    if (seq !== queueSeq) return;
    queue.rows = rows;
  } catch (e) {
    if (seq !== queueSeq) return;
    queue.error = e.message || '队列加载失败';
    queue.rows = [];
  } finally {
    if (seq === queueSeq) queue.loading = false;
  }
}

async function loadNav() {
  try {
    const rows = toRows(await call(SVC.nav, { taskId: cur.taskId, userId: '' }));
    const n = rows[0] || {};
    navState.curIndex = Number(n.curIndex) || 0;
    navState.totalCnt = Number(n.totalCnt) || 0;
    navState.prevTaskId = n.prevTaskId || '';
    navState.nextTaskId = n.nextTaskId || '';
  } catch (e) {
    navState.curIndex = 0;
    navState.totalCnt = queue.rows.length;
    navState.prevTaskId = '';
    navState.nextTaskId = '';
  }
}

async function loadCurrent() {
  const seq = ++curSeq;
  cur.loading = true;
  cur.error = '';
  try {
    const rows = toRows(await call(SVC.current, { taskId: cur.taskId }));
    if (seq !== curSeq) return;
    cur.rows = rows;
    if (qIndex.value >= rows.length) qIndex.value = 0;
    syncEdit();
  } catch (e) {
    if (seq !== curSeq) return;
    cur.error = e.message || '题目加载失败';
    cur.rows = [];
  } finally {
    if (seq === curSeq) cur.loading = false;
  }
}

async function loadProgress() {
  try {
    const rows = toRows(await call(SVC.progress, { taskId: cur.taskId }));
    const p = rows[0] || {};
    prog.scoredCnt = Number(p.scoredCnt) || 0;
    prog.questionCount = Number(p.questionCount) || 0;
    prog.sumScore = Number(p.sumScore) || 0;
    prog.fullScore = Number(p.fullScore) || 0;
    prog.noCommentCnt = Number(p.noCommentCnt) || 0;
    prog.dataTime = p.dataTime || '';
  } catch (e) {
    /* 进度失败不阻断给分，保留上一次数值 */
  }
}

async function loadRound() {
  round.loading = true;
  round.error = '';
  try {
    round.rows = toRows(await call(SVC.round, { taskId: cur.taskId, userId: '' }));
  } catch (e) {
    round.error = e.message || '轮次加载失败';
    round.rows = [];
  } finally {
    round.loading = false;
  }
}

async function selectTask(taskId) {
  if (!taskId) return;
  switching.value = true;
  cur.taskId = taskId;
  pickedTask.value = taskId;
  qIndex.value = 0;
  diffPage.value = 1;
  await Promise.all([loadCurrent(), loadProgress(), loadRound(), loadNav()]);
  switching.value = false;
}

function guardSwitch(fn) {
  if (!dirty.value) { fn(); return; }
  pendingAction = fn;
  unsavedDlg.value = true;
}
let pendingAction = null;

function goPrev() {
  if (!navState.prevTaskId || switching.value) return;
  guardSwitch(() => selectTask(navState.prevTaskId));
}
function goNext() {
  if (!navState.nextTaskId || switching.value) return;
  guardSwitch(() => selectTask(navState.nextTaskId));
}
function onPickTask(id) {
  if (!id || id === cur.taskId) return;
  guardSwitch(() => selectTask(id));
}
function pickQuestion(i) {
  if (i === qIndex.value) return;
  guardSwitch(() => {
    qIndex.value = i;
    syncEdit();
  });
}
function locate(row) {
  const idx = cur.rows.findIndex((r) => String(r.questionNo) === String(row.questionNo));
  if (idx < 0) return;
  guardSwitch(() => {
    qIndex.value = idx;
    syncEdit();
  });
}
function onDiffRow(row) { locate(row); }

function discardAndGo() {
  unsavedDlg.value = false;
  if (pendingAction) { const fn = pendingAction; pendingAction = null; fn(); }
  syncEdit();
}
async function saveAndGo() {
  if (await saveScore()) {
    unsavedDlg.value = false;
    if (pendingAction) { const fn = pendingAction; pendingAction = null; fn(); }
  }
}

function payloadOf(row, timeText) {
  return {
    score_value: Number(row.scoreValue),
    score_comment: String(row.scoreComment || ''),
    score_time: timeText,
    score_round: Number(row.scoreRound) || 1,
    task_ref: String(cur.taskId),
    detail_ref: String(row.detailId),
    marker_id: String(row.markerId || '')
  };
}

async function putScore(row, timeText) {
  const res = await request({
    url: SCORE_DATA + '/' + row.scoreId,
    method: 'put',
    data: payloadOf(row, timeText),
    headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
  });
  if (!res || (res.code !== 200 && res.code !== 0)) {
    throw new Error((res && (res.msg || res.message)) || '写入失败');
  }
  return res;
}

async function saveScore(silent) {
  const row = curRow.value;
  if (!row) return false;
  const value = Number(edit.score);
  if (!isFinite(value) || value < 0 || value > Number(row.questionScore)) {
    ElMessage.error('不得超过本题满分 ' + fmtNum(row.questionScore) + ' 分，超分已拦截且不会写库');
    return false;
  }
  saving.value = true;
  try {
    const timeText = nowText();
    const next = Object.assign({}, row, {
      scoreValue: value,
      scoreComment: String(edit.comment || ''),
      scoreTime: timeText.slice(0, 16)
    });
    await putScore(next, timeText);
    const target = cur.rows.find((r) => r.scoreId === row.scoreId);
    if (target) {
      target.scoreValue = value;
      target.scoreComment = String(edit.comment || '');
      target.scoreTime = timeText.slice(0, 16);
    }
    edit.baseScore = value;
    edit.baseComment = String(edit.comment || '');
    await Promise.all([loadProgress(), loadRound()]);
    if (!silent) ElMessage.success('第 ' + row.questionNo + ' 题评分已保存（' + fmtNum(value) + ' 分）');
    return true;
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '请重试'));
    return false;
  } finally {
    saving.value = false;
  }
}

function openSubmit() {
  if (!cur.taskId) return;
  submitDlg.value = true;
}
async function confirmSubmit() {
  submitting.value = true;
  try {
    if (dirty.value) {
      const ok = await saveScore(true);
      if (!ok) { submitting.value = false; return; }
    }
    const row = curRow.value;
    if (row) {
      const stamped = Object.assign({}, row, { scoreTime: nowText().slice(0, 16) });
      await putScore(stamped, nowText());
    }
    await loadProgress();
    submitDlg.value = false;
    const next = navState.nextTaskId;
    ElMessage.success(next ? '本份已提交，切到下一份并复位第 1 题' : '本份已提交（已是最后一份）');
    if (next) {
      await selectTask(next);
    } else {
      qIndex.value = 0;
      syncEdit();
    }
  } catch (e) {
    ElMessage.error('提交未完成：' + (e.message || '请重试'));
  } finally {
    submitting.value = false;
  }
}

function openDetail() {
  if (!curRow.value) return;
  detailDlg.id = curRow.value.detailId;
  detailDlg.mode = 'view';
  detailDlg.open = true;
}
function openQuestion() {
  if (!curRow.value) return;
  questionDlg.id = curRow.value.questionId || null;
  questionDlg.mode = 'view';
  questionDlg.open = true;
}

async function refreshAll() {
  refreshing.value = true;
  await loadQueue();
  const keep = cur.taskId || (queue.rows[0] && queue.rows[0].taskId) || '';
  if (keep) {
    await selectTask(keep);
  }
  refreshing.value = false;
}
async function reloadCurrent() {
  await loadCurrent();
  await Promise.all([loadProgress(), loadRound()]);
}

watch(threshold, () => { diffPage.value = 1; });
watch(diffRows, () => {
  const maxPage = Math.max(1, Math.ceil(diffRows.value.length / DIFF_PER_PAGE));
  if (diffPage.value > maxPage) diffPage.value = maxPage;
});

function onKeydown(e) {
  const meta = e.ctrlKey || e.metaKey;
  if (meta && e.key === 'Enter') {
    e.preventDefault();
    if (dirty.value && !overLimit.value && !saving.value) saveScore();
    return;
  }
  if (e.altKey && (e.key === 'ArrowDown' || e.key === 'ArrowRight')) {
    e.preventDefault();
    if (qIndex.value < cur.rows.length - 1) pickQuestion(qIndex.value + 1);
    return;
  }
  if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowLeft')) {
    e.preventDefault();
    if (qIndex.value > 0) pickQuestion(qIndex.value - 1);
  }
}

onMounted(async () => {
  window.addEventListener('keydown', onKeydown);
  await loadQueue();
  const first = queue.rows[0];
  if (first) {
    await selectTask(first.taskId);
  }
});
onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_select, {
          modelValue: pickedTask.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((pickedTask).value = $event)),
          class: "ypf-picker",
          size: "small",
          placeholder: "切换阅卷份",
          loading: queue.loading,
          filterable: "",
          onChange: onPickTask
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(queue.rows, (r, i) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: r.taskId,
                label: '第 ' + (i + 1) + ' 份 · ' + (r.sheetName || r.taskName),
                value: r.taskId
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "loading"]),
        createElementVNode("span", {
          class: "ypf-chip",
          title: curExamName.value
        }, [
          _cache[14] || (_cache[14] = createElementVNode("i", { class: "fa-solid fa-file-lines" }, null, -1)),
          createTextVNode(toDisplayString(curExamName.value), 1)
        ], 8, _hoisted_4),
        createElementVNode("span", {
          class: "ypf-chip",
          title: curSectionName.value
        }, [
          _cache[15] || (_cache[15] = createElementVNode("i", { class: "fa-solid fa-layer-group" }, null, -1)),
          createTextVNode(toDisplayString(curSectionName.value), 1)
        ], 8, _hoisted_5),
        createElementVNode("span", {
          class: "ypf-chip ypf-chip--who",
          title: curSheetName.value
        }, [
          _cache[16] || (_cache[16] = createElementVNode("i", { class: "fa-solid fa-user" }, null, -1)),
          createTextVNode(toDisplayString(curSheetName.value), 1)
        ], 8, _hoisted_6),
        createElementVNode("span", _hoisted_7, "第 " + toDisplayString(navState.curIndex || 0) + " 份 / 共 " + toDisplayString(navState.totalCnt || 0) + " 份", 1)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--ghost",
          disabled: !navState.prevTaskId || switching.value,
          title: "上一份阅卷任务",
          onClick: goPrev
        }, [...(_cache[17] || (_cache[17] = [
          createElementVNode("i", { class: "fa-solid fa-chevron-left" }, null, -1),
          createTextVNode("上一份 ", -1)
        ]))], 8, _hoisted_9),
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--ghost",
          disabled: !navState.nextTaskId || switching.value,
          title: "下一份阅卷任务",
          onClick: goNext
        }, [...(_cache[18] || (_cache[18] = [
          createTextVNode(" 下一份", -1),
          createElementVNode("i", { class: "fa-solid fa-chevron-right" }, null, -1)
        ]))], 8, _hoisted_10),
        createElementVNode("button", {
          class: "ypf-iconbtn",
          disabled: refreshing.value,
          title: "刷新本份",
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["ypf-spin", { 'is-on': refreshing.value }])
          }, "↻", 2)
        ], 8, _hoisted_11)
      ]),
      createElementVNode("div", _hoisted_12, [
        _cache[19] || (_cache[19] = createElementVNode("span", { class: "ypf-prog__label" }, "本份评分进度", -1)),
        createElementVNode("span", _hoisted_13, [
          createTextVNode(toDisplayString(prog.scoredCnt || 0), 1),
          createElementVNode("em", null, "/" + toDisplayString(prog.questionCount || 0), 1)
        ]),
        createVNode(_component_el_progress, {
          class: "ypf-prog__bar",
          percentage: progRate.value,
          "stroke-width": 10,
          color: progRate.value >= 100 ? '#2E9E5B' : '#1B5FA8',
          "show-text": false
        }, null, 8, ["percentage", "color"])
      ]),
      createElementVNode("div", _hoisted_14, [
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--primary",
          disabled: !cur.taskId || submitting.value,
          title: "提交本份并切下一份",
          onClick: openSubmit
        }, " 提交评分 ", 8, _hoisted_15)
      ])
    ]),
    createElementVNode("main", _hoisted_16, [
      (queue.error)
        ? (openBlock(), createElementBlock("div", _hoisted_17, [
            createElementVNode("span", null, "阅卷队列加载失败：" + toDisplayString(queue.error), 1),
            createElementVNode("button", {
              class: "ypf-btn ypf-btn--ghost",
              onClick: refreshAll
            }, "重试")
          ]))
        : (cur.error)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              createElementVNode("span", null, "本份题目加载失败：" + toDisplayString(cur.error), 1),
              createElementVNode("button", {
                class: "ypf-btn ypf-btn--ghost",
                onClick: reloadCurrent
              }, "重试")
            ]))
          : (!queue.loading && !queue.rows.length)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [...(_cache[20] || (_cache[20] = [
                createElementVNode("span", null, "本人暂无阅卷任务", -1),
                createElementVNode("span", { class: "ypf-state__sub" }, "请到「我的阅卷」领取任务后再进入本页", -1)
              ]))]))
            : createCommentVNode("", true),
      createElementVNode("section", _hoisted_20, [
        createElementVNode("div", _hoisted_21, [
          _cache[21] || (_cache[21] = createStaticVNode("<div class=\"ypf-qnav__head\" data-v-9e209fae><span class=\"ypf-qnav__title\" data-v-9e209fae>题号导航</span><span class=\"ypf-legend\" data-v-9e209fae><i class=\"ypf-dot ypf-dot--done\" data-v-9e209fae></i>已评</span><span class=\"ypf-legend\" data-v-9e209fae><i class=\"ypf-dot ypf-dot--cur\" data-v-9e209fae></i>当前</span><span class=\"ypf-legend\" data-v-9e209fae><i class=\"ypf-dot ypf-dot--diff\" data-v-9e209fae></i>命中差异</span><span class=\"ypf-legend\" data-v-9e209fae><i class=\"ypf-dot ypf-dot--todo\" data-v-9e209fae></i>未评</span></div>", 1)),
          createElementVNode("div", _hoisted_22, [
            (cur.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_23, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(12, (n) => {
                    return createElementVNode("span", {
                      key: n,
                      class: "ypf-skel__chip"
                    })
                  }), 64))
                ]))
              : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(cur.rows, (r, i) => {
              return (openBlock(), createElementBlock("button", {
                key: r.questionNo,
                class: normalizeClass(["ypf-qchip", qchipClass(r, i)]),
                title: '第 ' + r.questionNo + ' 题（满分 ' + fmtNum(r.questionScore) + ' 分）',
                onClick: $event => (pickQuestion(i))
              }, [
                createTextVNode(toDisplayString(r.questionNo) + " ", 1),
                (diffOf(r).rate < 0.6)
                  ? (openBlock(), createElementBlock("i", _hoisted_25))
                  : createCommentVNode("", true)
              ], 10, _hoisted_24))
            }), 128))
          ])
        ]),
        createElementVNode("div", _hoisted_26, [
          createElementVNode("article", _hoisted_27, [
            createElementVNode("div", _hoisted_28, [
              createElementVNode("span", _hoisted_29, "第 " + toDisplayString(curRow.value ? curRow.value.questionNo : '—') + " 题 · 考生答案", 1),
              createElementVNode("div", _hoisted_30, [
                (curRow.value)
                  ? (openBlock(), createBlock(_component_el_tag, {
                      key: 0,
                      size: "small",
                      effect: "plain"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(curRow.value.questionTypeName || '—'), 1)
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                (curRow.value)
                  ? (openBlock(), createBlock(_component_el_tag, {
                      key: 1,
                      size: "small",
                      type: "success",
                      effect: "plain"
                    }, {
                      default: withCtx(() => [
                        createTextVNode("满分 " + toDisplayString(fmtNum(curRow.value.questionScore)), 1)
                      ]),
                      _: 1
                    }))
                  : createCommentVNode("", true),
                createElementVNode("button", {
                  class: "ypf-linkbtn",
                  disabled: !curRow.value,
                  onClick: openDetail
                }, "答卷明细", 8, _hoisted_31)
              ])
            ]),
            createElementVNode("div", _hoisted_32, [
              (cur.loading)
                ? (openBlock(), createElementBlock("div", _hoisted_33, [...(_cache[22] || (_cache[22] = [
                    createElementVNode("div", { class: "ypf-skel__line" }, null, -1),
                    createElementVNode("div", { class: "ypf-skel__line" }, null, -1),
                    createElementVNode("div", { class: "ypf-skel__line ypf-skel__line--short" }, null, -1)
                  ]))]))
                : (curRow.value)
                  ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createElementVNode("div", {
                        class: "ypf-stem",
                        innerHTML: curRow.value.questionStem || '<p>（无题干）</p>'
                      }, null, 8, _hoisted_34),
                      createElementVNode("div", {
                        class: "ypf-answer",
                        innerHTML: leftAnswerHtml.value
                      }, null, 8, _hoisted_35),
                      (!String(curRow.value.answerContent || '').trim())
                        ? (openBlock(), createElementBlock("p", _hoisted_36, "该题无答案内容，请核对答卷明细"))
                        : createCommentVNode("", true)
                    ], 64))
                  : (openBlock(), createElementBlock("div", _hoisted_37, [...(_cache[23] || (_cache[23] = [
                      createElementVNode("span", null, "该任务暂无评分明细", -1)
                    ]))]))
            ])
          ]),
          createElementVNode("article", _hoisted_38, [
            createElementVNode("div", _hoisted_39, [
              createElementVNode("span", _hoisted_40, "第 " + toDisplayString(curRow.value ? curRow.value.questionNo : '—') + " 题 · 参考答案与评分标准", 1),
              createElementVNode("div", _hoisted_41, [
                createElementVNode("span", {
                  class: normalizeClass(["ypf-difftag", diffTagClass.value])
                }, toDisplayString(diffOf(curRow.value).label), 3),
                createElementVNode("button", {
                  class: "ypf-linkbtn",
                  disabled: !curRow.value,
                  onClick: openQuestion
                }, "试题解析", 8, _hoisted_42),
                createElementVNode("button", {
                  class: "ypf-linkbtn",
                  title: "评分口径说明",
                  onClick: _cache[1] || (_cache[1] = $event => (ruleDlg.value = true))
                }, "口径")
              ])
            ]),
            createElementVNode("div", _hoisted_43, [
              (cur.loading)
                ? (openBlock(), createElementBlock("div", _hoisted_44, [...(_cache[24] || (_cache[24] = [
                    createElementVNode("div", { class: "ypf-skel__line" }, null, -1),
                    createElementVNode("div", { class: "ypf-skel__line ypf-skel__line--short" }, null, -1)
                  ]))]))
                : (curRow.value)
                  ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                      createElementVNode("div", _hoisted_45, [
                        createElementVNode("span", _hoisted_46, [
                          _cache[25] || (_cache[25] = createTextVNode("单题满分 ", -1)),
                          createElementVNode("b", null, toDisplayString(fmtNum(curRow.value.questionScore)), 1)
                        ]),
                        createElementVNode("span", _hoisted_47, [
                          _cache[26] || (_cache[26] = createTextVNode("题组满分 ", -1)),
                          createElementVNode("b", null, toDisplayString(fmtNum(curRow.value.sectionScore)), 1)
                        ]),
                        createElementVNode("span", _hoisted_48, [
                          _cache[27] || (_cache[27] = createTextVNode("关键词命中率 ", -1)),
                          createElementVNode("b", {
                            class: normalizeClass(hitClass.value)
                          }, toDisplayString(hitPercent.value) + "%", 3)
                        ])
                      ]),
                      (String(curRow.value.standardAnswer || '').trim())
                        ? (openBlock(), createElementBlock("div", {
                            key: 0,
                            class: "ypf-answer ypf-answer--std",
                            innerHTML: rightAnswerHtml.value
                          }, null, 8, _hoisted_49))
                        : (openBlock(), createElementBlock("div", _hoisted_50, [
                            _cache[28] || (_cache[28] = createElementVNode("span", null, "该题未维护参考答案", -1)),
                            createElementVNode("span", _hoisted_51, "按单题满分 " + toDisplayString(fmtNum(curRow.value.questionScore)) + " 分与题组满分 " + toDisplayString(fmtNum(curRow.value.sectionScore)) + " 分给分", 1)
                          ])),
                      (String(curRow.value.questionAnalysis || '').trim())
                        ? (openBlock(), createElementBlock("details", _hoisted_52, [
                            _cache[29] || (_cache[29] = createElementVNode("summary", null, "试题解析", -1)),
                            createElementVNode("p", null, toDisplayString(curRow.value.questionAnalysis), 1)
                          ]))
                        : createCommentVNode("", true),
                      createElementVNode("div", _hoisted_53, [
                        _cache[30] || (_cache[30] = createElementVNode("span", { class: "ypf-slider__label" }, "差异滑块（命中率阈值）", -1)),
                        createVNode(_component_el_slider, {
                          modelValue: threshold.value,
                          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((threshold).value = $event)),
                          min: 0,
                          max: 100,
                          step: 5,
                          "show-tooltip": true,
                          "format-tooltip": (v) => v + '%'
                        }, null, 8, ["modelValue", "format-tooltip"]),
                        createElementVNode("span", _hoisted_54, "≤ " + toDisplayString(threshold.value) + "%", 1)
                      ])
                    ], 64))
                  : createCommentVNode("", true)
            ])
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_55, [
        createElementVNode("div", _hoisted_56, [
          createElementVNode("div", _hoisted_57, [
            _cache[31] || (_cache[31] = createElementVNode("span", { class: "ypf-diff__title" }, "差异表", -1)),
            createElementVNode("span", _hoisted_58, "命中率 ≤ " + toDisplayString(threshold.value) + "% 的题 " + toDisplayString(diffRows.value.length) + " 条 / 共 " + toDisplayString(cur.rows.length) + " 题", 1),
            createElementVNode("button", {
              class: "ypf-linkbtn",
              onClick: _cache[3] || (_cache[3] = $event => (threshold.value = 100))
            }, "显示全部")
          ]),
          createVNode(_component_el_table, {
            data: diffPaged.value,
            size: "small",
            height: "236",
            "empty-text": diffEmptyText.value,
            onRowClick: onDiffRow
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "questionNo",
                label: "题序",
                width: "66"
              }),
              createVNode(_component_el_table_column, {
                label: "满分",
                width: "70"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode(toDisplayString(fmtNum(row.questionScore)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "已给分",
                width: "82"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(["ypf-cellscore", { 'is-over': isOver(row) }])
                  }, toDisplayString(fmtNum(row.scoreValue)), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "差异标签",
                width: "96"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(["ypf-difftag ypf-difftag--sm", tagClassOf(row)])
                  }, toDisplayString(diffOf(row).label), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "关键词命中率",
                width: "118"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(["ypf-hit", hitClassOf(row)])
                  }, toDisplayString(Math.round(diffOf(row).rate * 100)) + "%", 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "轮次",
                width: "72"
              }, {
                default: withCtx(({ row }) => [
                  createTextVNode("第 " + toDisplayString(row.scoreRound || 1) + " 轮", 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                "min-width": "90"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("button", {
                    class: "ypf-linkbtn",
                    onClick: withModifiers($event => (locate(row)), ["stop"])
                  }, "定位并给分", 8, _hoisted_59)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data", "empty-text"]),
          createElementVNode("div", _hoisted_60, [
            createVNode(_component_el_pagination, {
              "current-page": diffPage.value,
              "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((diffPage).value = $event)),
              "page-size": _ctx.diffPerPage,
              total: diffRows.value.length,
              layout: "prev, pager, next, total",
              small: "",
              background: ""
            }, null, 8, ["current-page", "page-size", "total"])
          ])
        ]),
        createElementVNode("aside", _hoisted_61, [
          createElementVNode("div", _hoisted_62, [
            _cache[32] || (_cache[32] = createElementVNode("span", { class: "ypf-score__title" }, "给分区", -1)),
            createElementVNode("span", _hoisted_63, "第 " + toDisplayString(curRow.value ? curRow.value.questionNo : '—') + " 题", 1)
          ]),
          (curRow.value)
            ? (openBlock(), createElementBlock("div", _hoisted_64, [
                createElementVNode("div", _hoisted_65, [
                  _cache[33] || (_cache[33] = createElementVNode("span", { class: "ypf-score__label" }, "本题得分", -1)),
                  createVNode(_component_el_input_number, {
                    modelValue: edit.score,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((edit.score) = $event)),
                    min: 0,
                    max: Number(curRow.value.questionScore) || 0,
                    precision: 1,
                    step: 0.5,
                    size: "small",
                    "controls-position": "right",
                    class: normalizeClass(["ypf-score__input", { 'is-over': overLimit.value }]),
                    onChange: onScoreChange
                  }, null, 8, ["modelValue", "max", "class"]),
                  createElementVNode("span", _hoisted_66, "/ " + toDisplayString(fmtNum(curRow.value.questionScore)) + " 分", 1)
                ]),
                createElementVNode("div", _hoisted_67, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(quickScores.value, (q) => {
                    return (openBlock(), createElementBlock("button", {
                      key: q,
                      class: "ypf-quick",
                      onClick: $event => (applyQuick(q))
                    }, toDisplayString(q), 9, _hoisted_68))
                  }), 128))
                ]),
                (overLimit.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_69, "不得超过本题满分 " + toDisplayString(fmtNum(curRow.value.questionScore)) + " 分，超分已拦截且不会写库", 1))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_70, [
                  _cache[34] || (_cache[34] = createElementVNode("span", { class: "ypf-score__label" }, "评语", -1)),
                  createVNode(_component_el_input, {
                    modelValue: edit.comment,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((edit.comment) = $event)),
                    type: "textarea",
                    rows: 2,
                    maxlength: "200",
                    "show-word-limit": "",
                    placeholder: "写清扣分依据，如「思路正确但未写单位，扣 0.5 分」",
                    onInput: onCommentChange
                  }, null, 8, ["modelValue"])
                ]),
                createElementVNode("div", _hoisted_71, [
                  createElementVNode("button", {
                    class: "ypf-btn ypf-btn--primary",
                    disabled: saving.value || overLimit.value || !dirty.value,
                    onClick: saveScore
                  }, toDisplayString(saving.value ? '保存中…' : '保存评分'), 9, _hoisted_72),
                  createElementVNode("span", _hoisted_73, toDisplayString(saveHint.value), 1)
                ]),
                createElementVNode("div", _hoisted_74, [
                  createElementVNode("div", _hoisted_75, [
                    _cache[35] || (_cache[35] = createElementVNode("span", { class: "ypf-round__title" }, "轮次对照条", -1)),
                    createElementVNode("span", _hoisted_76, "本轮第 " + toDisplayString(curRow.value.scoreRound || 1) + " 轮", 1)
                  ]),
                  createElementVNode("div", _hoisted_77, [
                    createElementVNode("span", _hoisted_78, "本轮 " + toDisplayString(fmtNum(curRow.value.scoreValue)) + " 分", 1),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(roundOthers.value, (o) => {
                      return (openBlock(), createElementBlock("span", {
                        key: 'r' + o.round,
                        class: normalizeClass(["ypf-round__chip", { 'is-alert': o.diff > Number(curRow.value.questionScore) * 0.2 }])
                      }, " 第 " + toDisplayString(o.round) + " 轮 " + toDisplayString(fmtNum(o.value)) + " 分 · 差 " + toDisplayString(fmtNum(o.diff)), 3))
                    }), 128)),
                    (!roundOthers.value.length)
                      ? (openBlock(), createElementBlock("span", _hoisted_79, "本轮无其他阅卷人评分，无对照可比"))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_80, [
                    _cache[36] || (_cache[36] = createTextVNode(" 同题均值 ", -1)),
                    createElementVNode("b", null, toDisplayString(fmtNum(roundAvgValue.value)), 1),
                    createTextVNode(" 分 · 参与轮次 " + toDisplayString(roundCountValue.value) + " 个 ", 1),
                    (roundCountValue.value <= 1)
                      ? (openBlock(), createElementBlock("span", _hoisted_81, "（每题仅 1 行评分，均值＝本轮分值）"))
                      : createCommentVNode("", true)
                  ])
                ])
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_82, [...(_cache[37] || (_cache[37] = [
                createElementVNode("span", null, "请选择题目后给分", -1)
              ]))]))
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_83, [
      createElementVNode("div", _hoisted_84, [
        _cache[40] || (_cache[40] = createElementVNode("span", { class: "ypf-bottom__label" }, "提交前校验", -1)),
        createElementVNode("span", _hoisted_85, [
          _cache[38] || (_cache[38] = createTextVNode("已评 ", -1)),
          createElementVNode("b", null, toDisplayString(prog.scoredCnt || 0), 1),
          createTextVNode("/" + toDisplayString(prog.questionCount || 0) + " 题", 1)
        ]),
        createElementVNode("span", {
          class: normalizeClass(["ypf-bottom__item", { 'is-alert': Number(prog.noCommentCnt) > 0 }])
        }, "无评语 " + toDisplayString(prog.noCommentCnt || 0) + " 题", 3),
        createElementVNode("span", _hoisted_86, [
          _cache[39] || (_cache[39] = createTextVNode("本份得分 ", -1)),
          createElementVNode("b", null, toDisplayString(fmtNum(prog.sumScore)), 1),
          createTextVNode("/" + toDisplayString(fmtNum(prog.fullScore)), 1)
        ]),
        createElementVNode("span", _hoisted_87, "数据截至 " + toDisplayString(prog.dataTime || '—'), 1)
      ]),
      createElementVNode("div", _hoisted_88, [
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--ghost",
          disabled: !navState.nextTaskId,
          onClick: goNext
        }, "跳过本份", 8, _hoisted_89),
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--primary",
          disabled: submitting.value,
          onClick: openSubmit
        }, "提交并下一份", 8, _hoisted_90)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: submitDlg.value,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((submitDlg).value = $event)),
      title: "提交并下一份",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      class: "ypf-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--ghost",
          onClick: _cache[7] || (_cache[7] = $event => (submitDlg.value = false))
        }, "取消"),
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--primary",
          disabled: submitting.value,
          onClick: confirmSubmit
        }, toDisplayString(submitting.value ? '提交中…' : '确认提交并下一份'), 9, _hoisted_95)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_91, [
          createElementVNode("p", _hoisted_92, "本份：第 " + toDisplayString(navState.curIndex || 0) + " 份 / 共 " + toDisplayString(navState.totalCnt || 0) + " 份（" + toDisplayString(curSheetName.value) + "）", 1),
          createElementVNode("p", _hoisted_93, "已评 " + toDisplayString(prog.scoredCnt || 0) + "/" + toDisplayString(prog.questionCount || 0) + " 题 · 无评语 " + toDisplayString(prog.noCommentCnt || 0) + " 题", 1),
          createElementVNode("p", _hoisted_94, "本份得分 " + toDisplayString(fmtNum(prog.sumScore)) + " / 满分 " + toDisplayString(fmtNum(prog.fullScore)), 1),
          _cache[41] || (_cache[41] = createElementVNode("p", { class: "ypf-confirm__tip" }, "提交后本份置为已提交（写 `score_time`），并切到下一份、题号复位到第 1 题。20 题均已在库，本页不伪造成「未评」。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: unsavedDlg.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((unsavedDlg).value = $event)),
      title: "该题评分未保存",
      width: "420px",
      "align-center": "",
      "append-to-body": "",
      class: "ypf-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--ghost",
          onClick: discardAndGo
        }, "放弃修改"),
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--ghost",
          onClick: _cache[9] || (_cache[9] = $event => (unsavedDlg.value = false))
        }, "取消"),
        createElementVNode("button", {
          class: "ypf-btn ypf-btn--primary",
          disabled: saving.value,
          onClick: saveAndGo
        }, "保存并切换", 8, _hoisted_97)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_96, "第 " + toDisplayString(curRow.value ? curRow.value.questionNo : '—') + " 题有未保存的改动，保存后切换？", 1)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detailDlg.open,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((detailDlg.open) = $event)),
      title: "答卷明细",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "ypf-dlg"
    }, {
      default: withCtx(() => [
        _cache[42] || (_cache[42] = createElementVNode("p", { class: "ypf-dlg__tip" }, "答卷明细以平台生成的表单页只读渲染；新增/修改仍在答卷明细台账完成，本页不手写 CRUD。", -1)),
        (curRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 4,
              size: "small",
              border: "",
              class: "ypf-desc"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "题序" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(curRow.value.questionNo), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "题型" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(curRow.value.questionTypeName || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "单题满分" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(fmtNum(curRow.value.questionScore)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "已给分" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(fmtNum(curRow.value.scoreValue)), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (detailDlg.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 1,
              path: detailDlg.path,
              mode: detailDlg.mode,
              id: detailDlg.id
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: questionDlg.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((questionDlg.open) = $event)),
      title: "试题与解析",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "ypf-dlg"
    }, {
      default: withCtx(() => [
        _cache[43] || (_cache[43] = createElementVNode("p", { class: "ypf-dlg__tip" }, "试题与解析以平台生成的表单页只读渲染；题库维护仍在试题台账完成，本页不手写 CRUD。", -1)),
        (curRow.value)
          ? (openBlock(), createBlock(_component_el_descriptions, {
              key: 0,
              column: 4,
              size: "small",
              border: "",
              class: "ypf-desc"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_descriptions_item, { label: "题序" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(curRow.value.questionNo), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "难度" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(curRow.value.difficultyName || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "单题满分" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(fmtNum(curRow.value.questionScore)), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_descriptions_item, { label: "题组满分" }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(fmtNum(curRow.value.sectionScore)), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (questionDlg.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 1,
              path: questionDlg.path,
              mode: questionDlg.mode,
              id: questionDlg.id
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: ruleDlg.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((ruleDlg).value = $event)),
      title: "评分口径",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "ypf-dlg"
    }, {
      default: withCtx(() => [...(_cache[44] || (_cache[44] = [
        createElementVNode("ul", { class: "ypf-rule" }, [
          createElementVNode("li", null, "双栏按题号同步：切题只换内容，当前题与已给分不丢。"),
          createElementVNode("li", null, "单题满分取 M05 `question_score`；超分即时拦截，不调写库接口。"),
          createElementVNode("li", null, "评分落 M21 四字段：`score_value`/`score_comment`/`score_time`/`score_round`，同 id 重复保存只更新。"),
          createElementVNode("li", null, "轮次均值＝同题全部评分算术平均；现有数据每题仅 1 行评分，故显示「无其他轮次」空态。"),
          createElementVNode("li", null, "提交并下一份：写当前题 `score_time` 留痕，切下一份并复位第 1 题。")
        ], -1)
      ]))]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9e209fae"]]);

export { Page, Page as default };
