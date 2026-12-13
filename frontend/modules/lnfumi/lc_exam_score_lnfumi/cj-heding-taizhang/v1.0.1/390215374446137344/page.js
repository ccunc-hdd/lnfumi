const { ref, reactive, computed, onMounted, onUnmounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, toDisplayString, normalizeClass, createCommentVNode, withKeys, withModifiers, withDirectives, vShow, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "htz-page",
  "data-page-archetype": "A7"
};
const _hoisted_2 = { class: "htz-top" };
const _hoisted_3 = { class: "htz-chip" };
const _hoisted_4 = { class: "htz-chip htz-chip--warn" };
const _hoisted_5 = { class: "htz-chip htz-chip--plain" };
const _hoisted_6 = { class: "htz-top__act" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = ["disabled"];
const _hoisted_9 = ["disabled"];
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "htz-main" };
const _hoisted_12 = { class: "htz-pane" };
const _hoisted_13 = { class: "htz-pane__head" };
const _hoisted_14 = { class: "htz-pane__num" };
const _hoisted_15 = {
  key: 0,
  class: "htz-pane__sel"
};
const _hoisted_16 = { class: "htz-filter" };
const _hoisted_17 = { class: "htz-pane__body" };
const _hoisted_18 = {
  key: 0,
  class: "htz-skel"
};
const _hoisted_19 = {
  key: 1,
  class: "htz-state htz-state--error"
};
const _hoisted_20 = {
  key: 2,
  class: "htz-state htz-state--empty"
};
const _hoisted_21 = { class: "htz-pane__foot" };
const _hoisted_22 = { class: "htz-pane__head" };
const _hoisted_23 = { class: "htz-pane__num" };
const _hoisted_24 = {
  key: 0,
  class: "htz-pane__sel"
};
const _hoisted_25 = { class: "htz-chips" };
const _hoisted_26 = ["title", "onClick"];
const _hoisted_27 = { class: "htz-pairbar" };
const _hoisted_28 = ["disabled"];
const _hoisted_29 = ["disabled"];
const _hoisted_30 = { class: "htz-pairbar__hint" };
const _hoisted_31 = {
  class: "htz-pane__body htz-pane__body--pair",
  tabindex: "0"
};
const _hoisted_32 = {
  key: 0,
  class: "htz-skel"
};
const _hoisted_33 = {
  key: 1,
  class: "htz-state htz-state--error"
};
const _hoisted_34 = {
  key: 2,
  class: "htz-state htz-state--empty"
};
const _hoisted_35 = { class: "htz-pane__foot" };
const _hoisted_36 = { class: "htz-pane" };
const _hoisted_37 = { class: "htz-pane__head" };
const _hoisted_38 = { class: "htz-pane__num" };
const _hoisted_39 = {
  key: 0,
  class: "htz-pane__sel"
};
const _hoisted_40 = { class: "htz-filter" };
const _hoisted_41 = { class: "htz-pane__body" };
const _hoisted_42 = {
  key: 0,
  class: "htz-skel"
};
const _hoisted_43 = {
  key: 1,
  class: "htz-state htz-state--error"
};
const _hoisted_44 = {
  key: 2,
  class: "htz-state htz-state--empty"
};
const _hoisted_45 = ["title"];
const _hoisted_46 = { class: "htz-pane__foot" };
const _hoisted_47 = { class: "htz-dock__who" };
const _hoisted_48 = ["title"];
const _hoisted_49 = {
  key: 1,
  class: "htz-dock__tip"
};
const _hoisted_50 = { class: "htz-dock__body" };
const _hoisted_51 = { class: "htz-dock__col htz-dock__col--left" };
const _hoisted_52 = { class: "htz-dock__col htz-dock__col--right" };
const _hoisted_53 = { class: "htz-form" };
const _hoisted_54 = { class: "htz-form__row" };
const _hoisted_55 = { class: "htz-form__row" };
const _hoisted_56 = {
  key: 0,
  class: "htz-warn"
};
const _hoisted_57 = { class: "htz-form__row" };
const _hoisted_58 = { class: "htz-strong" };
const _hoisted_59 = { class: "htz-form__acts" };
const _hoisted_60 = ["disabled"];
const _hoisted_61 = ["disabled"];
const _hoisted_62 = ["disabled"];
const _hoisted_63 = ["disabled"];
const _hoisted_64 = ["disabled"];
const _hoisted_65 = ["disabled"];
const _hoisted_66 = { class: "htz-dialog__tip" };
const _hoisted_67 = ["disabled"];
const _hoisted_68 = { class: "htz-line" };
const _hoisted_69 = ["disabled"];
const SCORE_API = '/lowCode/data/lc_exam_score_lnfumi';
const TASK_API = '/lowCode/data/lc_mark_task_lnfumi';
const BIND_API = '/lowCode/data/relations/bind';
const PASS_LINE = 60;
const TASK_BACK_STATUS = '390182628529147904';
const PER_PAGE = 20;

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
  exams: '/api/lc/data-service/yj_heding_exams',
  roster: '/api/lc/data-service/yj_heding_roster',
  actual: '/api/lc/data-service/yj_heding_actual',
  pairs: '/api/lc/data-service/yj_heding_pairs',
  summary: '/api/lc/data-service/yj_heding_summary'
};
const SCORE_FORM = APP_BASE + '/dynamic/lc_exam_score_lnfumi/form';
const TASK_FORM = APP_BASE + '/dynamic/lc_mark_task_lnfumi/form';

async function call(url, data, method) {
  const res = await request({
    url,
    method: method || 'post',
    data: data || {},
    headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
  });
  if (!res || (res.code !== 200 && res.code !== 0)) {
    throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  }
  return res;
}
function rowsOf(res) {
  const data = res && res.data;
  if (Array.isArray(data)) return { rows: data, total: data.length };
  if (data && Array.isArray(data.rows)) return { rows: data.rows, total: Number(data.total || data.rows.length) };
  return { rows: [], total: 0 };
}
function fmtNum(v) {
  const n = Number(v);
  if (!isFinite(n)) return '—';
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}
function fmtInt(v) {
  const n = Number(v);
  return isFinite(n) ? String(n) : '0';
}
function pad2(n) { return n < 10 ? '0' + n : '' + n; }
function nowText() {
  const d = new Date();
  return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate())
    + ' ' + pad2(d.getHours()) + ':' + pad2(d.getMinutes()) + ':' + pad2(d.getSeconds());
}
function statusClass(status) {
  if (status === '已发布') return 'is-done';
  if (status === '待核定') return 'is-pending';
  return 'is-plain';
}
function diffClass(type) {
  if (type === '已配对') return 'is-done';
  if (type === '缺成绩') return 'is-warn';
  if (type === '总分不符') return 'is-warn';
  if (type === '未评完') return 'is-grey';
  if (type === '未在名单') return 'is-danger';
  return 'is-plain';
}
function taskClass(status) {
  if (status === '已完成') return 'is-done';
  if (status === '退回重评') return 'is-danger';
  if (status === '阅卷中') return 'is-pending';
  return 'is-grey';
}

const exams = ref([]);
const examsLoading = ref(false);
const examId = ref('');
const summary = reactive({
  rosterCnt: 0, actualCnt: 0, pairedCnt: 0, missingCnt: 0, mismatchCnt: 0,
  unfinishedCnt: 0, notRosterCnt: 0, pendingCnt: 0, verifiedCnt: 0, publishableCnt: 0,
  diffCnt: 0, dataTime: ''
});
const operatorId = ref('1');
const operatorName = ref('当前登录人');

const roster = reactive({ rows: [], total: 0, page: 1, perPage: PER_PAGE, loading: false, error: '', keyword: '', status: '' });
const actual = reactive({ rows: [], total: 0, page: 1, perPage: PER_PAGE, loading: false, error: '', keyword: '' });
const pairs = reactive({ rows: [], total: 0, page: 1, perPage: PER_PAGE, loading: false, error: '', diffType: '', scopeNos: [] });
const rosterSel = reactive(new Map());
const actualSel = reactive(new Map());
const active = ref(null);
const activeIndex = ref(-1);
const form = reactive({ totalScore: 0, passFlag: '0', passTrue: false });
const dockOpen = ref(false);
const busy = ref(false);
const refreshing = ref(false);
const genDlg = reactive({ open: false, targetCnt: 0, skipCnt: 0, loading: false });
const pubDlg = reactive({ open: false, readyCnt: 0, hangCnt: 0, verifyCnt: 0, loading: false });
const verifyDlg = reactive({ open: false, loading: false });
const backDlg = reactive({ open: false, reason: '', loading: false });
const formDlg = reactive({ open: false, path: '', mode: 'view', id: '', title: '成绩明细' });

let seqRoster = 0;
let seqActual = 0;
let seqPairs = 0;
let seqSummary = 0;
let alive = true;
let keyHandler = null;

const recomputed = computed(() => {
  if (!active.value) return 0;
  return Math.round((Number(active.value.objScore || 0) + Number(active.value.actualSum || 0)) * 10) / 10;
});
const hasSelection = computed(() => rosterSel.size > 0 || actualSel.size > 0);
const canExport = computed(() => Number(summary.diffCnt) > 0);
const rosterPageAll = computed(() => roster.rows.length > 0 && roster.rows.every((r) => rosterSel.has(r.rosterId)));
const rosterPageSome = computed(() => roster.rows.some((r) => rosterSel.has(r.rosterId)) && !rosterPageAll.value);
const actualPageAll = computed(() => actual.rows.length > 0 && actual.rows.every((r) => actualSel.has(r.studentNo)));
const actualPageSome = computed(() => actual.rows.some((r) => actualSel.has(r.studentNo)) && !actualPageAll.value);
const diffChips = computed(() => [
  { type: '缺成绩', label: '缺成绩', count: summary.missingCnt, cls: 'is-warn', title: '名单有成绩行但没有评分汇总' },
  { type: '总分不符', label: '总分不符', count: summary.mismatchCnt, cls: 'is-warn', title: '台账总分与客观分+评分汇总不一致' },
  { type: '未评完', label: '未评完', count: summary.unfinishedCnt, cls: 'is-grey', title: '任务待分配/退回重评或题数不足 20' },
  { type: '未在名单', label: '名单外', count: summary.notRosterCnt, cls: 'is-danger', title: '评分汇总的考生不在名单中' }
]);

function examLabel(e) {
  return e.examName + '（名单 ' + e.rosterCnt + ' / 实到 ' + e.scoredCnt + '）';
}
function resetForm() {
  form.totalScore = 0;
  form.passFlag = '0';
  form.passTrue = false;
}

async function loadWhoAmI() {
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const payload = (res && res.data) || res || {};
    const user = payload.user || res.user || {};
    operatorId.value = user.userId != null ? String(user.userId) : '1';
    operatorName.value = user.nickName || user.userName || '当前登录人';
  } catch (e) {
    operatorId.value = '1';
    operatorName.value = '当前登录人';
  }
}

async function loadExams() {
  examsLoading.value = true;
  try {
    const res = await call(SVC.exams, {});
    exams.value = rowsOf(res).rows;
  } catch (e) {
    exams.value = [];
    ElMessage.error('考试清单加载失败：' + (e.message || '请重试'));
  } finally {
    examsLoading.value = false;
  }
}

async function loadSummary() {
  const my = ++seqSummary;
  try {
    const res = await call(SVC.summary, { examId: examId.value });
    if (my !== seqSummary || !alive) return;
    const row = rowsOf(res).rows[0] || {};
    Object.keys(summary).forEach((k) => {
      summary[k] = row[k] != null ? row[k] : (k === 'dataTime' ? '' : 0);
    });
  } catch (e) {
    if (my !== seqSummary) return;
    ElMessage.error('计数加载失败：' + (e.message || '请重试'));
  }
}

async function loadRoster(resetPage) {
  const my = ++seqRoster;
  if (resetPage) roster.page = 1;
  roster.loading = true;
  roster.error = '';
  try {
    const res = await call(SVC.roster, {
      examId: examId.value,
      status: roster.status,
      keyword: roster.keyword,
      page: roster.page,
      perPage: roster.perPage
    });
    if (my !== seqRoster || !alive) return;
    const got = rowsOf(res);
    roster.rows = got.rows;
    roster.total = got.total;
  } catch (e) {
    if (my !== seqRoster) return;
    roster.error = e.message || '请重试';
  } finally {
    if (my === seqRoster) roster.loading = false;
  }
}

async function loadActual(resetPage) {
  const my = ++seqActual;
  if (resetPage) actual.page = 1;
  actual.loading = true;
  actual.error = '';
  try {
    const res = await call(SVC.actual, {
      examId: examId.value,
      keyword: actual.keyword,
      page: actual.page,
      perPage: actual.perPage
    });
    if (my !== seqActual || !alive) return;
    const got = rowsOf(res);
    actual.rows = got.rows;
    actual.total = got.total;
  } catch (e) {
    if (my !== seqActual) return;
    actual.error = e.message || '请重试';
  } finally {
    if (my === seqActual) actual.loading = false;
  }
}

async function loadPairs(resetPage) {
  const my = ++seqPairs;
  if (resetPage) pairs.page = 1;
  pairs.loading = true;
  pairs.error = '';
  try {
    const res = await call(SVC.pairs, {
      examId: examId.value,
      diffType: pairs.diffType,
      studentNos: pairs.scopeNos.join(','),
      studentNo: '',
      keyword: '',
      page: pairs.page,
      perPage: pairs.perPage
    });
    if (my !== seqPairs || !alive) return;
    const got = rowsOf(res);
    pairs.rows = got.rows;
    pairs.total = got.total;
    if (pairs.rows.length) {
      const keep = active.value && pairs.rows.find((r) => r.studentNo === active.value.studentNo && r.diffType === active.value.diffType);
      selectPair(keep || pairs.rows[0], false);
    } else {
      activeIndex.value = -1;
    }
  } catch (e) {
    if (my !== seqPairs) return;
    pairs.error = e.message || '请重试';
  } finally {
    if (my === seqPairs) pairs.loading = false;
  }
}

function onExamChange() {
  rosterSel.clear();
  actualSel.clear();
  pairs.scopeNos = [];
  pairs.diffType = '';
  roster.page = 1;
  actual.page = 1;
  pairs.page = 1;
  loadSummary();
  loadRoster(true);
  loadActual(true);
  loadPairs(true);
}

function toggleRoster(row, v) {
  if (v) rosterSel.set(row.rosterId, row);
  else rosterSel.delete(row.rosterId);
}
function toggleRosterPage(v) {
  roster.rows.forEach((row) => {
    if (v) rosterSel.set(row.rosterId, row);
    else rosterSel.delete(row.rosterId);
  });
}
function toggleActual(row, v) {
  if (v) actualSel.set(row.studentNo, row);
  else actualSel.delete(row.studentNo);
}
function toggleActualPage(v) {
  actual.rows.forEach((row) => {
    if (v) actualSel.set(row.studentNo, row);
    else actualSel.delete(row.studentNo);
  });
}
function clearSelection() {
  rosterSel.clear();
  actualSel.clear();
  pairs.scopeNos = [];
  pairs.page = 1;
  loadPairs(true);
  ElMessage.success('已清除勾选，勾对区恢复全量');
}
function doAutoPair() {
  const set = new Set();
  rosterSel.forEach((row) => set.add(row.studentNo));
  actualSel.forEach((row, key) => set.add(key));
  pairs.scopeNos = Array.from(set).filter(Boolean);
  pairs.page = 1;
  loadPairs(true);
  ElMessage.success('已按 ' + pairs.scopeNos.length + ' 个学号重新配对');
}
function onDiffChip(type) {
  pairs.diffType = pairs.diffType === type ? '' : type;
  pairs.page = 1;
  loadPairs(true);
}
function resetPairsFilter() {
  pairs.diffType = '';
  pairs.scopeNos = [];
  pairs.page = 1;
  loadPairs(true);
}

function onRosterRowClick(row) {
  const target = pairs.rows.find((p) => p.studentNo === row.studentNo);
  if (target) {
    onPairRowClick(target);
    return;
  }
  pairs.scopeNos = [row.studentNo];
  pairs.page = 1;
  loadPairs(true).then(() => {
    if (pairs.rows.length) onPairRowClick(pairs.rows[0]);
  });
}
function onActualRowClick(row) {
  const target = pairs.rows.find((p) => p.studentNo === row.studentNo);
  if (target) {
    onPairRowClick(target);
    return;
  }
  pairs.scopeNos = [row.studentNo];
  pairs.page = 1;
  loadPairs(true).then(() => {
    if (pairs.rows.length) onPairRowClick(pairs.rows[0]);
  });
}

function selectPair(row, expand) {
  active.value = row;
  activeIndex.value = pairs.rows.findIndex((r) => r.studentNo === row.studentNo && r.diffType === row.diffType);
  form.totalScore = Number(row.rosterTotal || 0);
  form.passFlag = String(row.passFlag || (Number(row.rosterTotal) >= PASS_LINE ? '1' : '0')) === '1' ? '1' : '0';
  form.passTrue = form.passFlag === '1';
  if (expand) dockOpen.value = true;
}
function onPairRowClick(row) {
  selectPair(row, true);
}
function onPairKeydown(e) {
  if (!pairs.rows.length) return;
  if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;
  e.preventDefault();
  const delta = e.key === 'ArrowDown' ? 1 : -1;
  let next = activeIndex.value + delta;
  if (next < 0) next = 0;
  if (next > pairs.rows.length - 1) next = pairs.rows.length - 1;
  activeIndex.value = next;
  onPairRowClick(pairs.rows[next]);
  nextTick(() => {
    const node = document.querySelector('.htz-table--pair .is-active-row');
    if (node && node.scrollIntoView) node.scrollIntoView({ block: 'nearest' });
  });
}
function onTotalInput(v) {
  const n = Number(v);
  form.passFlag = n >= PASS_LINE ? '1' : '0';
  form.passTrue = form.passFlag === '1';
}
function onPassSwitch(v) {
  form.passFlag = v ? '1' : '0';
}

async function reloadAll() {
  await Promise.all([loadSummary(), loadRoster(false), loadActual(false), loadPairs(false)]);
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await Promise.all([loadExams(), loadSummary(), loadRoster(false), loadActual(false), loadPairs(false)]);
    ElMessage.success('已刷新两栏与计数');
  } finally {
    refreshing.value = false;
  }
}

async function fetchAllPairs() {
  const res = await call(SVC.pairs, {
    examId: examId.value,
    diffType: '',
    studentNos: '',
    studentNo: '',
    keyword: '',
    page: 1,
    perPage: 500
  });
  return rowsOf(res).rows;
}

async function openGenerate() {
  try {
    const rows = await fetchAllPairs();
    genDlg.targetCnt = rows.filter((r) => r.rosterId && r.actualSum > 0 && r.scoreStatus === '待核定').length;
    genDlg.skipCnt = rows.filter((r) => r.rosterId && r.actualSum > 0 && r.scoreStatus === '已发布').length;
    genDlg.open = true;
  } catch (e) {
    ElMessage.error('读取待复算份数失败：' + (e.message || '请重试'));
  }
}
async function doGenerate() {
  genDlg.loading = true;
  busy.value = true;
  let ok = 0;
  let fail = 0;
  try {
    const rows = (await fetchAllPairs()).filter((r) => r.rosterId && r.actualSum > 0 && r.scoreStatus === '待核定');
    for (const r of rows) {
      try {
        const total = Math.round((Number(r.objScore || 0) + Number(r.actualSum || 0)) * 10) / 10;
        await call(SCORE_API + '/' + r.rosterId, scoreBody(r, {
          subjective_score: Number(r.actualSum || 0),
          total_score: total
        }), 'put');
        ok += 1;
      } catch (e) {
        fail += 1;
      }
    }
    genDlg.open = false;
    if (ok) ElMessage.success('汇总生成完成：成功 ' + ok + ' 份' + (fail ? '，失败 ' + fail + ' 份可重试' : ''));
    else if (fail) ElMessage.error('汇总生成失败 ' + fail + ' 份，可重试（幂等不新增行）');
    else ElMessage.info('没有待复算的待核定成绩（已发布行跳过）');
    await reloadAll();
  } finally {
    genDlg.loading = false;
    busy.value = false;
  }
}

async function openPublish() {
  try {
    const rows = await fetchAllPairs();
    const ready = rows.filter((r) => r.publishable === '1');
    pubDlg.readyCnt = ready.length;
    pubDlg.hangCnt = rows.filter((r) => r.rosterId && r.diffType !== '已配对').length;
    pubDlg.verifyCnt = rows.filter((r) => r.rosterId && r.diffType === '已配对' && !r.verifyName).length;
    pubDlg.open = true;
  } catch (e) {
    ElMessage.error('读取可发布份数失败：' + (e.message || '请重试'));
  }
}
async function doPublish() {
  pubDlg.loading = true;
  busy.value = true;
  let ok = 0;
  let skip = 0;
  try {
    const rows = (await fetchAllPairs()).filter((r) => r.publishable === '1');
    const time = nowText();
    for (const r of rows) {
      try {
        await call(SCORE_API + '/' + r.rosterId, scoreBody(r, {
          score_status: '已发布',
          publish_time: time
        }), 'put');
        ok += 1;
      } catch (e) {
        skip += 1;
      }
    }
    pubDlg.open = false;
    if (ok) ElMessage.success('已发布 ' + ok + ' 份' + (skip ? '，跳过 ' + skip + ' 份' : ''));
    else ElMessage.info('没有可发布的成绩：先汇总生成并保存核定，挂起项不发');
    await reloadAll();
  } finally {
    pubDlg.loading = false;
    busy.value = false;
  }
}

function openVerify() {
  if (!active.value) return;
  verifyDlg.open = true;
}
async function doVerify() {
  const row = active.value;
  if (!row || !row.rosterId) {
    ElMessage.warning('该行不在名单中，不能核定');
    return;
  }
  verifyDlg.loading = true;
  busy.value = true;
  try {
    const total = Math.round(Number(form.totalScore || 0) * 10) / 10;
    await call(SCORE_API + '/' + row.rosterId, scoreBody(row, {
      total_score: total,
      pass_flag: form.passFlag,
      verify_user: String(operatorId.value)
    }), 'put');
    try {
      await call(BIND_API, {
        mainTable: 'lc_exam_score_lnfumi',
        mainId: String(row.rosterId),
        fieldName: 'verify_user',
        relateTable: 'sys_user',
        relateIds: [String(operatorId.value)]
      });
    } catch (e) {
      ElMessage.warning('总分已保存，核定人绑定失败：' + (e.message || '请重试'));
    }
    verifyDlg.open = false;
    ElMessage.success('已核定：总分 ' + fmtNum(total) + '，核定人 ' + operatorName.value);
    await reloadAll();
    const fresh = pairs.rows.find((p) => p.studentNo === row.studentNo);
    if (fresh) onPairRowClick(fresh);
  } catch (e) {
    ElMessage.error('核定失败：' + (e.message || '请重试'));
  } finally {
    verifyDlg.loading = false;
    busy.value = false;
  }
}

function openBack() {
  if (!active.value || !active.value.taskId) return;
  backDlg.reason = '';
  backDlg.open = true;
}
async function doBack() {
  const row = active.value;
  const reason = String(backDlg.reason || '').trim();
  if (!row || !row.taskId) return;
  if (!reason) {
    ElMessage.warning('退回原因必填');
    return;
  }
  if (reason.length > 100) {
    ElMessage.warning('退回原因不超过 100 字');
    return;
  }
  backDlg.loading = true;
  busy.value = true;
  try {
    await call(TASK_API + '/' + row.taskId, taskBody(row, { task_status: TASK_BACK_STATUS }), 'put');
    if (row.rosterId) {
      await call(SCORE_API + '/' + row.rosterId, scoreBody(row, {
        score_status: '待核定',
        summary: '[退回重评] ' + reason + ' | ' + operatorName.value + ' | ' + nowText()
      }), 'put');
    }
    backDlg.open = false;
    ElMessage.success('已退回重评：教师队列将出现该任务，成绩回待核定');
    await reloadAll();
  } catch (e) {
    ElMessage.error('退回失败：' + (e.message || '请重试'));
  } finally {
    backDlg.loading = false;
    busy.value = false;
  }
}

function scoreBody(row, extra) {
  const body = {
    score_name: row.scoreName,
    exam_ref: row.examId,
    student_no: row.studentNo,
    student_name: row.studentName,
    objective_score: Number(row.objScore || 0),
    subjective_score: Number(row.subjScore || 0),
    total_score: Number(row.rosterTotal || 0),
    pass_flag: String(row.passFlag || '0'),
    score_status: row.scoreStatus || '待核定',
    verify_user: row.verifyId || '',
    summary: row.lastReason || ''
  };
  return Object.assign(body, extra || {});
}
function taskBody(row, extra) {
  const body = {
    task_name: row.taskName,
    exam_ref: row.taskExamId,
    section_ref: row.taskSectionId,
    marker_id: row.taskMarkerId,
    task_count: Number(row.taskCount || 0),
    task_status: row.taskStatusId
  };
  return Object.assign(body, extra || {});
}

function csvCell(v) {
  const text = v === null || v === undefined ? '' : String(v);
  return '"' + text.replace(/"/g, '""') + '"';
}
async function openExport() {
  try {
    const rows = (await fetchAllPairs()).filter((r) => r.diffType !== '已配对');
    if (!rows.length) {
      ElMessage.info('当前没有差异行可导出');
      return;
    }
    const head = ['学号', '姓名', '考试', '差异类型', '台账总分', '评分汇总', '评分题数', '阅卷任务', '任务状态', '差异原因', '核定人'];
    const lines = [head.join(',')];
    rows.forEach((r) => {
      lines.push([
        csvCell(r.studentNo), csvCell(r.studentName), csvCell(r.examName), csvCell(r.diffType),
        csvCell(fmtNum(r.rosterTotal)), csvCell(r.actualSum ? fmtNum(r.actualSum) : ''),
        csvCell(r.qCnt), csvCell(r.taskName), csvCell(r.taskStatus), csvCell(r.diffReason), csvCell(r.verifyName)
      ].join(','));
    });
    const csv = '\uFEFF' + lines.join('\r\n');
    const name = '成绩核定差异清单_' + (examId.value ? '单场考试' : '全部考试') + '_' + nowText().slice(0, 10) + '.csv';
    if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
      window.__HC_DOWNLOAD__('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), {}, name);
    } else if (typeof window !== 'undefined' && typeof window.saveAs === 'function') {
      window.saveAs(new Blob([csv], { type: 'text/csv;charset=utf-8' }), name);
    } else {
      ElMessage.warning('平台下载器未注入，暂不能导出（可先复制差异原因）');
      return;
    }
    ElMessage.success('已导出 ' + rows.length + ' 行差异清单');
  } catch (e) {
    ElMessage.error('导出失败：' + (e.message || '请重试'));
  }
}

function openScoreForm() {
  if (!active.value || !active.value.rosterId) return;
  formDlg.title = '成绩明细';
  formDlg.path = SCORE_FORM;
  formDlg.mode = 'view';
  formDlg.id = String(active.value.rosterId);
  formDlg.open = true;
}
function openTaskForm() {
  if (!active.value || !active.value.taskId) return;
  formDlg.title = '阅卷任务';
  formDlg.path = TASK_FORM;
  formDlg.mode = 'view';
  formDlg.id = String(active.value.taskId);
  formDlg.open = true;
}

function rosterRowClass({ row }) {
  const sel = rosterSel.has(row.rosterId) ? ' is-checked-row' : '';
  const cur = active.value && active.value.studentNo === row.studentNo ? ' is-active-row' : '';
  return sel + cur;
}
function actualRowClass({ row }) {
  const sel = actualSel.has(row.studentNo) ? ' is-checked-row' : '';
  const cur = active.value && active.value.studentNo === row.studentNo ? ' is-active-row' : '';
  return sel + cur;
}
function pairRowClass({ row }) {
  const cur = active.value && active.value.studentNo === row.studentNo && active.value.diffType === row.diffType
    ? ' is-active-row' : '';
  const hang = row.publishable === '1' ? '' : ' is-hang-row';
  return cur + hang;
}

function onRosterPage(p) {
  roster.page = p;
  loadRoster(false);
}
function onActualPage(p) {
  actual.page = p;
  loadActual(false);
}
function onPairsPage(p) {
  pairs.page = p;
  loadPairs(false);
}
function searchRoster() {
  roster.page = 1;
  loadRoster(true);
}
function searchActual() {
  actual.page = 1;
  loadActual(true);
}
function resetRosterFilter() {
  roster.keyword = '';
  roster.status = '';
  roster.page = 1;
  loadRoster(true);
}
function resetActualFilter() {
  actual.keyword = '';
  actual.page = 1;
  loadActual(true);
}

onMounted(async () => {
  resetForm();
  await Promise.all([loadWhoAmI(), loadExams()]);
  await Promise.all([loadSummary(), loadRoster(true), loadActual(true), loadPairs(true)]);
  keyHandler = (e) => {
    if (e.key === 'Escape' && dockOpen.value) dockOpen.value = false;
  };
  if (typeof window !== 'undefined') window.addEventListener('keydown', keyHandler);
});

onUnmounted(() => {
  alive = false;
  if (typeof window !== 'undefined' && keyHandler) window.removeEventListener('keydown', keyHandler);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createVNode(_component_el_select, {
        modelValue: examId.value,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((examId).value = $event)),
        class: "htz-exam",
        size: "small",
        filterable: "",
        placeholder: "全部考试",
        loading: examsLoading.value,
        onChange: onExamChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_option, {
            label: "全部考试（30 场）",
            value: ""
          }),
          (openBlock(true), createElementBlock(Fragment, null, renderList(exams.value, (e) => {
            return (openBlock(), createBlock(_component_el_option, {
              key: e.examId,
              label: examLabel(e),
              value: e.examId
            }, null, 8, ["label", "value"]))
          }), 128))
        ]),
        _: 1
      }, 8, ["modelValue", "loading"]),
      createElementVNode("span", _hoisted_3, [
        _cache[22] || (_cache[22] = createElementVNode("i", { class: "fa-solid fa-clipboard-check" }, null, -1)),
        _cache[23] || (_cache[23] = createTextVNode("待核定 ", -1)),
        createElementVNode("b", null, toDisplayString(fmtInt(summary.pendingCnt)), 1)
      ]),
      createElementVNode("span", _hoisted_4, [
        _cache[24] || (_cache[24] = createElementVNode("i", { class: "fa-solid fa-triangle-exclamation" }, null, -1)),
        _cache[25] || (_cache[25] = createTextVNode("差异 ", -1)),
        createElementVNode("b", null, toDisplayString(fmtInt(summary.diffCnt)), 1)
      ]),
      createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(summary.dataTime || '—'), 1),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("button", {
          class: "htz-btn htz-btn--primary",
          disabled: busy.value,
          title: "按评分汇总复算待核定成绩的主观分与总分",
          onClick: openGenerate
        }, " 一键汇总生成 ", 8, _hoisted_7),
        createElementVNode("button", {
          class: "htz-btn htz-btn--ghost",
          disabled: busy.value,
          title: "只发布已核定且无挂起差异的成绩",
          onClick: openPublish
        }, " 批量核定发布 ", 8, _hoisted_8),
        createElementVNode("button", {
          class: "htz-btn htz-btn--ghost",
          disabled: !canExport.value,
          title: "导出当前筛选的差异清单",
          onClick: openExport
        }, " 导出差异 ", 8, _hoisted_9),
        createElementVNode("button", {
          class: "htz-iconbtn",
          disabled: refreshing.value,
          title: "重取两栏与计数",
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["htz-spin", { 'is-on': refreshing.value }])
          }, "↻", 2)
        ], 8, _hoisted_10)
      ])
    ]),
    createElementVNode("main", _hoisted_11, [
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "htz-pane__title" }, "应到清单", -1)),
          createElementVNode("span", _hoisted_14, toDisplayString(roster.total) + " 份", 1),
          (rosterSel.size)
            ? (openBlock(), createElementBlock("span", _hoisted_15, "已选 " + toDisplayString(rosterSel.size), 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_16, [
          createVNode(_component_el_input, {
            modelValue: roster.keyword,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((roster.keyword) = $event)),
            class: "htz-filter__kw",
            size: "small",
            clearable: "",
            placeholder: "学号 / 姓名",
            onKeyup: withKeys(searchRoster, ["enter"]),
            onClear: searchRoster
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: roster.status,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((roster.status) = $event)),
            class: "htz-filter__st",
            size: "small",
            placeholder: "全部状态",
            onChange: searchRoster
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部状态",
                value: ""
              }),
              createVNode(_component_el_option, {
                label: "待核定",
                value: "待核定"
              }),
              createVNode(_component_el_option, {
                label: "已发布",
                value: "已发布"
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("button", {
            class: "htz-linkbtn",
            onClick: searchRoster
          }, "查询")
        ]),
        createElementVNode("div", _hoisted_17, [
          (roster.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "htz-skel__line"
                  })
                }), 64))
              ]))
            : (roster.error)
              ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  createElementVNode("span", null, "应到清单加载失败：" + toDisplayString(roster.error), 1),
                  createElementVNode("button", {
                    class: "htz-linkbtn",
                    onClick: _cache[3] || (_cache[3] = $event => (loadRoster(true)))
                  }, "重试")
                ]))
              : (!roster.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_20, [
                    _cache[27] || (_cache[27] = createElementVNode("i", { class: "fa-solid fa-inbox" }, null, -1)),
                    _cache[28] || (_cache[28] = createElementVNode("span", null, "该考试没有名单", -1)),
                    _cache[29] || (_cache[29] = createElementVNode("span", { class: "htz-state__sub" }, "换一场考试或清除筛选后再看", -1)),
                    createElementVNode("button", {
                      class: "htz-linkbtn",
                      onClick: resetRosterFilter
                    }, "清除筛选")
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: roster.rows,
                    size: "small",
                    class: "htz-table",
                    "row-class-name": rosterRowClass,
                    onRowClick: onRosterRowClick
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        width: "34",
                        align: "center"
                      }, {
                        header: withCtx(() => [
                          createVNode(_component_el_checkbox, {
                            "model-value": rosterPageAll.value,
                            indeterminate: rosterPageSome.value,
                            onChange: toggleRosterPage
                          }, null, 8, ["model-value", "indeterminate"])
                        ]),
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: "htz-check",
                            onClick: _cache[4] || (_cache[4] = withModifiers(() => {}, ["stop"]))
                          }, [
                            createVNode(_component_el_checkbox, {
                              "model-value": rosterSel.has(row.rosterId),
                              onChange: (v) => toggleRoster(row, v)
                            }, null, 8, ["model-value", "onChange"])
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "学号",
                        width: "92",
                        prop: "studentNo",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "姓名",
                        width: "64",
                        prop: "studentName",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "总分",
                        width: "56",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtNum(row.totalScore)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "74"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["htz-tag", statusClass(row.scoreStatus)])
                          }, toDisplayString(row.scoreStatus), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "核定人",
                        width: "70",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.verifyName || '—'), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_21, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "total, prev, pager, next",
            total: roster.total,
            "page-size": roster.perPage,
            "current-page": roster.page,
            onCurrentChange: onRosterPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      createElementVNode("section", {
        class: "htz-pane htz-pane--mid",
        onKeydown: onPairKeydown
      }, [
        createElementVNode("div", _hoisted_22, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "htz-pane__title" }, "勾对结果", -1)),
          createElementVNode("span", _hoisted_23, toDisplayString(pairs.total) + " 条", 1),
          (pairs.scopeNos.length)
            ? (openBlock(), createElementBlock("span", _hoisted_24, "本次勾选 " + toDisplayString(pairs.scopeNos.length) + " 份", 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_25, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(diffChips.value, (c) => {
            return (openBlock(), createElementBlock("button", {
              key: c.type,
              class: normalizeClass(["htz-chipbtn", [c.cls, { 'is-on': pairs.diffType === c.type }]]),
              title: c.title,
              onClick: $event => (onDiffChip(c.type))
            }, toDisplayString(c.label) + " " + toDisplayString(fmtInt(c.count)), 11, _hoisted_26))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_27, [
          createElementVNode("button", {
            class: "htz-btn htz-btn--mini",
            disabled: !hasSelection.value || pairs.loading,
            title: "按勾选学号重新配对",
            onClick: doAutoPair
          }, " 自动配对 ", 8, _hoisted_28),
          createElementVNode("button", {
            class: "htz-btn htz-btn--mini htz-btn--ghost",
            disabled: !hasSelection.value,
            onClick: clearSelection
          }, "清除勾选", 8, _hoisted_29),
          createElementVNode("span", _hoisted_30, "左 " + toDisplayString(rosterSel.size) + " / 右 " + toDisplayString(actualSel.size), 1)
        ]),
        createElementVNode("div", _hoisted_31, [
          (pairs.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_32, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "htz-skel__line"
                  })
                }), 64))
              ]))
            : (pairs.error)
              ? (openBlock(), createElementBlock("div", _hoisted_33, [
                  createElementVNode("span", null, "勾对结果加载失败：" + toDisplayString(pairs.error), 1),
                  createElementVNode("button", {
                    class: "htz-linkbtn",
                    onClick: _cache[5] || (_cache[5] = $event => (loadPairs(true)))
                  }, "重试")
                ]))
              : (!pairs.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_34, [
                    _cache[31] || (_cache[31] = createElementVNode("i", { class: "fa-solid fa-code-compare" }, null, -1)),
                    _cache[32] || (_cache[32] = createElementVNode("span", null, "当前筛选没有配对结果", -1)),
                    createElementVNode("button", {
                      class: "htz-linkbtn",
                      onClick: resetPairsFilter
                    }, "清除筛选")
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: pairs.rows,
                    size: "small",
                    class: "htz-table htz-table--pair",
                    "row-class-name": pairRowClass,
                    onRowClick: onPairRowClick
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        label: "学号",
                        width: "88",
                        prop: "studentNo",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: "差异",
                        width: "76"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["htz-tag", diffClass(row.diffType)])
                          }, toDisplayString(row.diffType), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "台账",
                        width: "56",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtNum(row.rosterTotal)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "汇总",
                        width: "56",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.actualSum ? fmtNum(row.actualSum) : '—'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "差异原因",
                        "min-width": "110",
                        prop: "diffReason",
                        "show-overflow-tooltip": ""
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_35, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "total, prev, pager, next",
            total: pairs.total,
            "page-size": pairs.perPage,
            "current-page": pairs.page,
            onCurrentChange: onPairsPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ], 32),
      createElementVNode("section", _hoisted_36, [
        createElementVNode("div", _hoisted_37, [
          _cache[33] || (_cache[33] = createElementVNode("span", { class: "htz-pane__title" }, "实到清单", -1)),
          createElementVNode("span", _hoisted_38, toDisplayString(actual.total) + " 份", 1),
          (actualSel.size)
            ? (openBlock(), createElementBlock("span", _hoisted_39, "已选 " + toDisplayString(actualSel.size), 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_40, [
          createVNode(_component_el_input, {
            modelValue: actual.keyword,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((actual.keyword) = $event)),
            class: "htz-filter__kw",
            size: "small",
            clearable: "",
            placeholder: "学号 / 姓名",
            onKeyup: withKeys(searchActual, ["enter"]),
            onClear: searchActual
          }, null, 8, ["modelValue"]),
          createElementVNode("button", {
            class: "htz-linkbtn",
            onClick: searchActual
          }, "查询")
        ]),
        createElementVNode("div", _hoisted_41, [
          (actual.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "htz-skel__line"
                  })
                }), 64))
              ]))
            : (actual.error)
              ? (openBlock(), createElementBlock("div", _hoisted_43, [
                  createElementVNode("span", null, "实到清单加载失败：" + toDisplayString(actual.error), 1),
                  createElementVNode("button", {
                    class: "htz-linkbtn",
                    onClick: _cache[7] || (_cache[7] = $event => (loadActual(true)))
                  }, "重试")
                ]))
              : (!actual.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_44, [
                    _cache[34] || (_cache[34] = createElementVNode("i", { class: "fa-solid fa-file-circle-question" }, null, -1)),
                    _cache[35] || (_cache[35] = createElementVNode("span", null, "该考试还没有评分汇总", -1)),
                    _cache[36] || (_cache[36] = createElementVNode("span", { class: "htz-state__sub" }, "先在阅卷评分完成逐题给分，再回本页核定", -1)),
                    createElementVNode("button", {
                      class: "htz-linkbtn",
                      onClick: resetActualFilter
                    }, "清除筛选")
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    data: actual.rows,
                    size: "small",
                    class: "htz-table",
                    "row-class-name": actualRowClass,
                    onRowClick: onActualRowClick
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        width: "34",
                        align: "center"
                      }, {
                        header: withCtx(() => [
                          createVNode(_component_el_checkbox, {
                            "model-value": actualPageAll.value,
                            indeterminate: actualPageSome.value,
                            onChange: toggleActualPage
                          }, null, 8, ["model-value", "indeterminate"])
                        ]),
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: "htz-check",
                            onClick: _cache[8] || (_cache[8] = withModifiers(() => {}, ["stop"]))
                          }, [
                            createVNode(_component_el_checkbox, {
                              "model-value": actualSel.has(row.studentNo),
                              onChange: (v) => toggleActual(row, v)
                            }, null, 8, ["model-value", "onChange"])
                          ])
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "学号",
                        width: "92",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            title: row.sheetName
                          }, toDisplayString(row.studentNo), 9, _hoisted_45)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "姓名",
                        width: "64",
                        "show-overflow-tooltip": ""
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.studentName), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "汇总",
                        width: "60",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtNum(row.actualSum)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "题数",
                        width: "46",
                        align: "right"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(row.qCnt), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "任务状态",
                        width: "80"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["htz-tag", taskClass(row.taskStatus)])
                          }, toDisplayString(row.taskStatus), 3)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_46, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "total, prev, pager, next",
            total: actual.total,
            "page-size": actual.perPage,
            "current-page": actual.page,
            onCurrentChange: onActualPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ])
    ]),
    createElementVNode("footer", {
      class: normalizeClass(["htz-dock", { 'is-open': dockOpen.value }])
    }, [
      createElementVNode("div", {
        class: "htz-dock__head",
        onClick: _cache[9] || (_cache[9] = $event => (dockOpen.value = !dockOpen.value))
      }, [
        _cache[37] || (_cache[37] = createElementVNode("span", { class: "htz-dock__title" }, "差异处理区", -1)),
        (active.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createElementVNode("span", _hoisted_47, toDisplayString(active.value.studentName) + "（" + toDisplayString(active.value.studentNo) + "）", 1),
              createElementVNode("span", {
                class: normalizeClass(["htz-tag", diffClass(active.value.diffType)])
              }, toDisplayString(active.value.diffType), 3),
              createElementVNode("span", {
                class: "htz-dock__reason",
                title: active.value.diffReason
              }, toDisplayString(active.value.diffReason), 9, _hoisted_48)
            ], 64))
          : (openBlock(), createElementBlock("span", _hoisted_49, "在上方勾对结果里点一行，载入该份成绩的核定与退回动作")),
        createElementVNode("span", {
          class: normalizeClass(["htz-dock__chev", { 'is-open': dockOpen.value }])
        }, "⌄", 2)
      ]),
      withDirectives(createElementVNode("div", _hoisted_50, [
        createElementVNode("div", _hoisted_51, [
          createVNode(_component_el_descriptions, {
            column: 2,
            size: "small",
            border: "",
            class: "htz-desc"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "应到成绩" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.rosterId || '—' : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "考试" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.examName : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "客观分" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? fmtNum(active.value.objScore) : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "主观分（台账）" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? fmtNum(active.value.subjScore) : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "台账总分" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? fmtNum(active.value.rosterTotal) : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "复算总分" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? fmtNum(recomputed.value) : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "评分汇总" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? fmtNum(active.value.actualSum) : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "评分题数" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.qCnt : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "评分所属考试" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.scoreExamName || '—' : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "最后评分" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.lastScoreTime || '—' : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "阅卷任务" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.taskName || '—' : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "任务状态" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.taskStatus : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "成绩状态" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.scoreStatus || '—' : '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "核定人" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(active.value ? active.value.verifyName || '未核定' : '—'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            createElementVNode("div", _hoisted_54, [
              _cache[38] || (_cache[38] = createElementVNode("span", { class: "htz-form__label" }, "总分", -1)),
              createVNode(_component_el_input_number, {
                modelValue: form.totalScore,
                "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.totalScore) = $event)),
                size: "small",
                min: 0,
                max: 200,
                step: 0.5,
                precision: 1,
                "controls-position": "right",
                onChange: onTotalInput
              }, null, 8, ["modelValue"]),
              createElementVNode("span", { class: "htz-line" }, "及格线 " + toDisplayString(PASS_LINE) + " 分")
            ]),
            createElementVNode("div", _hoisted_55, [
              _cache[39] || (_cache[39] = createElementVNode("span", { class: "htz-form__label" }, "及格标记", -1)),
              createVNode(_component_el_switch, {
                modelValue: form.passTrue,
                "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.passTrue) = $event)),
                size: "small",
                "active-text": "及格",
                "inactive-text": "不及格",
                onChange: onPassSwitch
              }, null, 8, ["modelValue"]),
              (active.value && active.value.passFlag !== form.passFlag)
                ? (openBlock(), createElementBlock("span", _hoisted_56, " 原标记与及格线不一致，保存后按 " + toDisplayString(PASS_LINE) + " 分复算 "))
                : createCommentVNode("", true)
            ]),
            createElementVNode("div", _hoisted_57, [
              _cache[40] || (_cache[40] = createElementVNode("span", { class: "htz-form__label" }, "核定人", -1)),
              createElementVNode("span", _hoisted_58, toDisplayString(operatorName.value), 1),
              _cache[41] || (_cache[41] = createElementVNode("span", { class: "htz-line" }, "发布前置：已核定 + 无挂起差异", -1))
            ]),
            createElementVNode("div", _hoisted_59, [
              createElementVNode("button", {
                class: "htz-btn htz-btn--primary",
                disabled: !active.value || busy.value,
                onClick: openVerify
              }, "保存核定", 8, _hoisted_60),
              createElementVNode("button", {
                class: "htz-btn htz-btn--danger",
                disabled: !active.value || busy.value || !active.value.taskId,
                onClick: openBack
              }, "退回重评", 8, _hoisted_61),
              createElementVNode("button", {
                class: "htz-btn htz-btn--ghost",
                disabled: !active.value,
                onClick: openScoreForm
              }, "成绩明细", 8, _hoisted_62),
              createElementVNode("button", {
                class: "htz-btn htz-btn--ghost",
                disabled: !active.value || !active.value.taskId,
                onClick: openTaskForm
              }, "阅卷任务", 8, _hoisted_63)
            ])
          ])
        ])
      ], 512), [
        [vShow, dockOpen.value]
      ])
    ], 2),
    createVNode(_component_el_dialog, {
      modelValue: genDlg.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((genDlg.open) = $event)),
      title: "一键汇总生成",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "htz-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "htz-btn htz-btn--ghost",
          onClick: _cache[12] || (_cache[12] = $event => (genDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "htz-btn htz-btn--primary",
          disabled: genDlg.loading,
          onClick: doGenerate
        }, toDisplayString(genDlg.loading ? '生成中…' : '确认生成'), 9, _hoisted_64)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          size: "small",
          border: "",
          class: "htz-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "待复算份数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(genDlg.targetCnt), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "已发布跳过" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(genDlg.skipCnt), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "复算口径" }, {
              default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                createTextVNode("主观分＝评分汇总合计，总分＝客观分＋主观分", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "写入范围" }, {
              default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                createTextVNode("只写待核定行，不新增成绩行", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[44] || (_cache[44] = createElementVNode("p", { class: "htz-dialog__tip" }, "重复点击不会新增重复行：同一份成绩只按评分汇总覆盖主观分与总分，已发布成绩保持原值。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: pubDlg.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((pubDlg.open) = $event)),
      title: "批量核定发布",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "htz-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "htz-btn htz-btn--ghost",
          onClick: _cache[14] || (_cache[14] = $event => (pubDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "htz-btn htz-btn--primary",
          disabled: pubDlg.loading || !pubDlg.readyCnt,
          onClick: doPublish
        }, toDisplayString(pubDlg.loading ? '发布中…' : '确认发布 ' + pubDlg.readyCnt + ' 份'), 9, _hoisted_65)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          size: "small",
          border: "",
          class: "htz-desc"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "可发布份数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(pubDlg.readyCnt), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "挂起份数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(pubDlg.hangCnt), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "未核定份数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(pubDlg.verifyCnt), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "发布后" }, {
              default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                createTextVNode("学生「我的成绩」可见，写 publish_time", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[46] || (_cache[46] = createElementVNode("p", { class: "htz-dialog__tip" }, "只发布「已配对 + 已核定 + 待核定」的成绩；缺成绩、未评完、总分不符的挂起项不进批次。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: verifyDlg.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((verifyDlg.open) = $event)),
      title: "保存核定",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      class: "htz-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "htz-btn htz-btn--ghost",
          onClick: _cache[16] || (_cache[16] = $event => (verifyDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "htz-btn htz-btn--primary",
          disabled: verifyDlg.loading,
          onClick: doVerify
        }, toDisplayString(verifyDlg.loading ? '保存中…' : '确认核定'), 9, _hoisted_67)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_66, " 学号 " + toDisplayString(active.value ? active.value.studentNo : '—') + " 总分改为 " + toDisplayString(fmtNum(form.totalScore)) + "，及格标记 " + toDisplayString(form.passFlag === '1' ? '及格' : '不及格') + "， 核定人写 " + toDisplayString(operatorName.value) + "。 ", 1)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: backDlg.open,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((backDlg.open) = $event)),
      title: "退回重评",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      class: "htz-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "htz-btn htz-btn--ghost",
          onClick: _cache[19] || (_cache[19] = $event => (backDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "htz-btn htz-btn--danger",
          disabled: backDlg.loading || !backDlg.reason.trim(),
          onClick: doBack
        }, toDisplayString(backDlg.loading ? '提交中…' : '确认退回'), 9, _hoisted_69)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "76px",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "学号" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(active.value ? active.value.studentNo : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "阅卷任务" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_68, toDisplayString(active.value ? active.value.taskName || '—' : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "退回原因" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: backDlg.reason,
                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((backDlg.reason) = $event)),
                  type: "textarea",
                  rows: 3,
                  maxlength: "100",
                  "show-word-limit": "",
                  placeholder: "例：总分与评分汇总差 12 分，请重评第 18 题"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[47] || (_cache[47] = createElementVNode("p", { class: "htz-dialog__tip" }, "确认后阅卷任务置「退回重评」、成绩回「待核定」，原因写入成绩摘要留痕。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "htz-dlg"
    }, {
      default: withCtx(() => [
        _cache[48] || (_cache[48] = createElementVNode("p", { class: "htz-dialog__tip" }, "以平台生成的表单页只读渲染；新增与修改仍在台账页完成，本页不手写 CRUD 表单。", -1)),
        (formDlg.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formDlg.path,
              mode: formDlg.mode,
              id: formDlg.id
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-6bdb6be1"]]);

export { Page, Page as default };
