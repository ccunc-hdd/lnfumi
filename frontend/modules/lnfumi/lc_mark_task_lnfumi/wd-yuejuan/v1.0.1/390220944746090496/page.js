const { reactive, ref, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, createBlock, withCtx, createVNode, unref, createTextVNode, toDisplayString, withDirectives, withKeys, vModelText, createCommentVNode, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdj-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "wdj-top" };
const _hoisted_3 = {
  class: "wdj-steps",
  role: "tablist",
  "aria-label": "阅卷办理步骤"
};
const _hoisted_4 = ["aria-selected", "disabled", "title", "onClick"];
const _hoisted_5 = { class: "wdj-step__no" };
const _hoisted_6 = { class: "wdj-step__txt" };
const _hoisted_7 = { class: "wdj-top__right" };
const _hoisted_8 = ["title"];
const _hoisted_9 = { class: "wdj-chip wdj-chip--prog" };
const _hoisted_10 = { class: "wdj-main" };
const _hoisted_11 = {
  key: 0,
  class: "wdj-zone"
};
const _hoisted_12 = { class: "wdj-bar" };
const _hoisted_13 = {
  class: "wdj-chips",
  role: "tablist",
  "aria-label": "任务状态筛选"
};
const _hoisted_14 = ["aria-selected", "onClick"];
const _hoisted_15 = { class: "wdj-bar__right" };
const _hoisted_16 = ["disabled"];
const _hoisted_17 = { class: "wdj-data" };
const _hoisted_18 = { class: "wdj-picked" };
const _hoisted_19 = ["title"];
const _hoisted_20 = {
  key: 1,
  class: "wdj-picked__name"
};
const _hoisted_21 = { class: "wdj-tablebox" };
const _hoisted_22 = { class: "wdj-prog" };
const _hoisted_23 = {
  key: 0,
  class: "wdj-over"
};
const _hoisted_24 = ["disabled", "onClick"];
const _hoisted_25 = ["onClick"];
const _hoisted_26 = ["onClick"];
const _hoisted_27 = {
  key: 0,
  class: "wdj-error"
};
const _hoisted_28 = { class: "wdj-foot" };
const _hoisted_29 = { class: "wdj-foot__cnt" };
const _hoisted_30 = {
  key: 1,
  class: "wdj-zone"
};
const _hoisted_31 = { class: "wdj-ctx" };
const _hoisted_32 = ["title"];
const _hoisted_33 = { class: "wdj-ctx__meta" };
const _hoisted_34 = { class: "wdj-ctx__meta" };
const _hoisted_35 = { class: "wdj-ctx__prog" };
const _hoisted_36 = { class: "wdj-progbar" };
const _hoisted_37 = { class: "wdj-ctx__num" };
const _hoisted_38 = ["disabled"];
const _hoisted_39 = { class: "wdj-tablebox wdj-tablebox--units" };
const _hoisted_40 = {
  key: 0,
  class: "wdj-error"
};
const _hoisted_41 = { class: "wdj-card" };
const _hoisted_42 = { class: "wdj-card__head" };
const _hoisted_43 = { class: "wdj-card__no" };
const _hoisted_44 = { class: "wdj-card__max" };
const _hoisted_45 = {
  key: 0,
  class: "wdj-card__round"
};
const _hoisted_46 = { class: "wdj-card__body" };
const _hoisted_47 = { class: "wdj-sec" };
const _hoisted_48 = { class: "wdj-sec__c" };
const _hoisted_49 = { class: "wdj-sec" };
const _hoisted_50 = { class: "wdj-sec__c" };
const _hoisted_51 = { class: "wdj-sec" };
const _hoisted_52 = { class: "wdj-sec__c" };
const _hoisted_53 = { class: "wdj-score" };
const _hoisted_54 = { class: "wdj-score__row" };
const _hoisted_55 = { class: "wdj-quick" };
const _hoisted_56 = ["disabled", "onClick"];
const _hoisted_57 = {
  key: 0,
  class: "wdj-warn"
};
const _hoisted_58 = { class: "wdj-score__row wdj-score__row--cmt" };
const _hoisted_59 = { class: "wdj-score__acts" };
const _hoisted_60 = {
  key: 0,
  class: "wdj-card__saved"
};
const _hoisted_61 = ["disabled"];
const _hoisted_62 = ["disabled"];
const _hoisted_63 = {
  key: 1,
  class: "wdj-empty"
};
const _hoisted_64 = { class: "wdj-foot" };
const _hoisted_65 = { class: "wdj-foot__cnt" };
const _hoisted_66 = {
  key: 2,
  class: "wdj-zone"
};
const _hoisted_67 = { class: "wdj-kpis" };
const _hoisted_68 = { class: "wdj-kpi wdj-kpi--orange" };
const _hoisted_69 = { class: "wdj-kpi__num" };
const _hoisted_70 = { class: "wdj-kpi wdj-kpi--red" };
const _hoisted_71 = { class: "wdj-kpi__num" };
const _hoisted_72 = { class: "wdj-kpi wdj-kpi--gray" };
const _hoisted_73 = { class: "wdj-kpi__num" };
const _hoisted_74 = { class: "wdj-kpi wdj-kpi--green" };
const _hoisted_75 = { class: "wdj-kpi__num" };
const _hoisted_76 = { class: "wdj-kpi__sub" };
const _hoisted_77 = { class: "wdj-bar" };
const _hoisted_78 = {
  class: "wdj-chips",
  role: "tablist",
  "aria-label": "校验类型筛选"
};
const _hoisted_79 = ["aria-selected", "onClick"];
const _hoisted_80 = { class: "wdj-bar__right" };
const _hoisted_81 = ["disabled"];
const _hoisted_82 = { class: "wdj-data" };
const _hoisted_83 = { class: "wdj-tablebox wdj-tablebox--checks" };
const _hoisted_84 = { class: "wdj-quiet" };
const _hoisted_85 = { class: "wdj-foot" };
const _hoisted_86 = { class: "wdj-foot__cnt" };
const _hoisted_87 = {
  key: 0,
  class: "wdj-error"
};
const _hoisted_88 = { class: "wdj-summary" };
const _hoisted_89 = { class: "wdj-foot wdj-foot--submit" };
const _hoisted_90 = {
  key: 0,
  class: "wdj-block"
};
const _hoisted_91 = {
  key: 1,
  class: "wdj-pass"
};
const _hoisted_92 = ["disabled"];
const _hoisted_93 = {
  key: 1,
  class: "wdj-done"
};
const _hoisted_94 = { class: "wdj-done__head" };
const _hoisted_95 = { class: "wdj-done__grid" };
const _hoisted_96 = { class: "wdj-done__item" };
const _hoisted_97 = { class: "wdj-done__item" };
const _hoisted_98 = { class: "wdj-done__item" };
const _hoisted_99 = { class: "wdj-done__item" };
const _hoisted_100 = { class: "wdj-done__item" };
const _hoisted_101 = { class: "wdj-done__item" };
const _hoisted_102 = { class: "wdj-done__acts" };
const _hoisted_103 = ["disabled"];
const _hoisted_104 = ["disabled"];
const _hoisted_105 = ["disabled"];
const _hoisted_106 = ["disabled"];
const DP_KEY = 'wd_yuejuan_dp';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Clock, CircleCheck, Warning  } = window.ElementPlusIconsVue || {};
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
  const seg = (window.location.pathname || '').split('/').filter(Boolean);
  const idx = seg.indexOf('app');
  return idx >= 0 && seg[idx + 1] ? seg[idx + 1] : '';
})();

const router = useRouter();
const TASK_LIST = '/app/' + (APP_ID || 'lnfumi') + '/dynamic/lc_mark_task_lnfumi/list';

const SVC = {
  tasks: '/api/lc/data-service/yj_wd_task_page',
  state: '/api/lc/data-service/yj_wd_step_state',
  units: '/api/lc/data-service/yj_wd_unit_list',
  claim: '/api/lc/data-service/yj_wd_claim_task',
  save: '/api/lc/data-service/yj_wd_save_score',
  submit: '/api/lc/data-service/yj_wd_submit_task',
  route: '/api/lc/data-service/yj_wd_result_route'
};

const STEPS = [
  { no: 1, label: '领卷', hint: '选任务并领取' },
  { no: 2, label: '评分', hint: '逐份给分暂存' },
  { no: 3, label: '提交', hint: '校验后提交' }
];
const STATUS_FILTERS = [
  { label: '全部', value: 'ALL' },
  { label: '待分配', value: '待分配' },
  { label: '阅卷中', value: '阅卷中' },
  { label: '退回重评', value: '退回重评' },
  { label: '已完成', value: '已完成' }
];
const CHECK_KINDS = [
  { label: '全部项', value: 'ALL' },
  { label: '超分值', value: 'OVER' },
  { label: '无评语', value: 'NOCOMMENT' },
  { label: '未评', value: 'UNSCORED' }
];

const scope = reactive({ userId: '', tip: '' });
const step = ref(1);
const task = ref(null);

const tasks = reactive({ rows: [], total: 0, page: 1, perPage: 10, status: 'ALL', keyword: '', dataTime: '', loading: false, error: '' });
const units = reactive({ rows: [], total: 0, page: 1, perPage: 10, loading: false, error: '' });
const checks = reactive({ rows: [], allRows: [], total: 0, page: 1, perPage: 10, kind: 'ALL', loading: false, error: '' });
const current = ref(null);
const draft = reactive({ scoreValue: 0, comment: '' });
const saving = ref(false);
const submitting = ref(false);

const claimDlg = reactive({ open: false, submitting: false });
const submitDlg = reactive({ open: false, submitting: false });
const routeDlg = reactive({ open: false, loading: false, pageCode: '', routePath: '', publishedCnt: 0, params: '' });
const formDlg = reactive({ open: false, path: TASK_LIST, mode: 'view', id: null });

const dp = reactive({ taskId: '', step: 1, scoreId: '', at: '' });
let seqTasks = 0;
let seqUnits = 0;
let seqChecks = 0;

const taskName = computed(() => (task.value && task.value.taskName) || '未选择任务');
const unitCnt = computed(() => Number(task.value && task.value.unitCnt) || 0);
const doneCnt = computed(() => Number(task.value && task.value.doneCnt) || 0);
const donePct = computed(() => (unitCnt.value ? Math.min(100, Math.round((doneCnt.value / unitCnt.value) * 100)) : 0));
const finished = computed(() => !!task.value && task.value.statusName === '已完成');
const summary = computed(() => {
  const rows = checks.allRows || [];
  let unscored = 0;
  let over = 0;
  let noComment = 0;
  const valid = [];
  rows.forEach((r) => {
    const value = Number(r.scoreValue);
    const max = Number(r.maxScore) || 0;
    if (r.scoreValue == null || r.scoreValue === '') unscored += 1;
    else if (value > max) over += 1;
    else valid.push(value);
    if (!r.scoreComment) noComment += 1;
  });
  const avg = valid.length ? Math.round((valid.reduce((a, b) => a + b, 0) / valid.length) * 10) / 10 : 0;
  return {
    unitCnt: rows.length,
    unscoredCnt: unscored,
    overCnt: over,
    noCommentCnt: noComment,
    doneCnt: valid.length,
    avgScore: avg,
    topScore: valid.length ? Math.max.apply(null, valid) : 0,
    lowScore: valid.length ? Math.min.apply(null, valid) : 0,
    dataTime: (task.value && task.value.dataTime) || ''
  };
});
const blocked = computed(() => Number(summary.value.unscoredCnt) > 0 || Number(summary.value.overCnt) > 0);
const overLimit = computed(() => {
  if (!current.value) return false;
  return Number(draft.scoreValue || 0) > Number(current.value.maxScore || 0);
});
const quickScores = computed(() => {
  const max = Number(current.value && current.value.maxScore) || 0;
  if (max <= 0) return [];
  const half = Math.round((max / 2) * 10) / 10;
  return [0, half, max];
});
const finishText = computed(() => (task.value && task.value.finishTime) || '完成时间未记录');
const commentCnt = computed(() => Math.max(0, unitCnt.value - Number(summary.value.noCommentCnt || 0)));
const dpText = computed(() => {
  const label = (STEPS.find((s) => s.no === dp.step) || STEPS[0]).label;
  return dp.at ? '第 ' + dp.step + ' 步 ' + label + ' · 上次暂存 ' + dp.at : '第 ' + dp.step + ' 步 ' + label;
});
const dpTitle = computed(() => (dp.taskId ? '断点：任务 ' + taskName.value : '首次进入，从第 1 步开始'));

function reachable(no) {
  if (no === 1) return true;
  return !!task.value && !!task.value.taskId;
}
function toRows(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = data && Array.isArray(data.rows) ? data.rows : [];
  const total = Number((data && data.total != null) ? data.total : rows.length) || 0;
  return { rows, total };
}
function affectedOf(data) {
  if (data == null) return 0;
  if (typeof data === 'number') return data;
  if (typeof data === 'string') return Number(data) || 0;
  if (typeof data === 'object') return Number(data.affected != null ? data.affected : data.affectedRows) || 0;
  return 0;
}
async function call(url, payload) {
  const res = await request({ url, method: 'post', data: payload || {}, headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
  if (!res || res.code !== 200) throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  return res.data;
}
function plainText(html) {
  if (!html) return '';
  return String(html).replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}
function showNum(v) {
  if (v == null || v === '') return 0;
  const n = Number(v);
  return Number.isNaN(n) ? 0 : Math.round(n * 10) / 10;
}
function doneOf(row) {
  return Number(row && row.doneCnt) || 0;
}
function toneOf(name) {
  if (name === '待分配') return 'is-todo';
  if (name === '阅卷中') return 'is-doing';
  if (name === '退回重评') return 'is-warn';
  if (name === '已完成') return 'is-done';
  return 'is-idle';
}
function unitTone(status) {
  if (status === 'DONE') return 'is-done';
  if (status === 'OVER') return 'is-err';
  if (status === 'NOCOMMENT') return 'is-warn';
  if (status === 'UNSCORED') return 'is-todo';
  return 'is-idle';
}
function unitLabel(status) {
  if (status === 'DONE') return '有效已评';
  if (status === 'OVER') return '超分待修正';
  if (status === 'NOCOMMENT') return '缺评语';
  if (status === 'UNSCORED') return '未评';
  return '待处理';
}
function taskRowClass({ row }) {
  return row && task.value && row.taskId === task.value.taskId ? 'wdj-row--on' : '';
}
function unitRowClass({ row }) {
  return row && current.value && row.scoreId === current.value.scoreId ? 'wdj-row--on' : '';
}

function persistDp() {
  dp.step = step.value;
  dp.taskId = (task.value && task.value.taskId) || '';
  dp.scoreId = (current.value && current.value.scoreId) || '';
  dp.at = new Date().toISOString().slice(11, 16);
  try {
    window.localStorage.setItem(DP_KEY, JSON.stringify({ taskId: dp.taskId, step: dp.step, scoreId: dp.scoreId, at: dp.at }));
  } catch (err) {
    dp.at = '';
  }
}
function restoreDp() {
  try {
    const raw = window.localStorage.getItem(DP_KEY);
    if (!raw) return null;
    const obj = JSON.parse(raw);
    if (!obj || typeof obj !== 'object') return null;
    dp.taskId = obj.taskId || '';
    dp.step = Number(obj.step) || 1;
    dp.scoreId = obj.scoreId || '';
    dp.at = obj.at || '';
    return obj;
  } catch (err) {
    return null;
  }
}

async function loadScope() {
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const payload = (res && res.data) || res || {};
    const user = payload.user || res.user || {};
    const raw = user.id != null ? user.id : (user.userId != null ? user.userId : payload.userId);
    scope.userId = raw != null && raw !== '' ? String(raw) : '';
  } catch (err) {
    scope.userId = '';
  }
  if (!scope.userId) scope.tip = '未取到当前登录用户，按验收账号范围展示';
}

async function loadState(taskId) {
  const data = await call(SVC.state, { userId: scope.userId, taskId: taskId || '', page: 1, perPage: 1 });
  const { rows } = toRows(data);
  task.value = rows.length ? rows[0] : null;
  return task.value;
}

async function loadTasks() {
  const seq = ++seqTasks;
  tasks.loading = true;
  tasks.error = '';
  try {
    const data = await call(SVC.tasks, {
      userId: scope.userId,
      status: tasks.status,
      keyword: tasks.keyword,
      page: tasks.page,
      perPage: tasks.perPage
    });
    if (seq !== seqTasks) return;
    const { rows, total } = toRows(data);
    tasks.rows = rows;
    tasks.total = total;
    if (rows.length) tasks.dataTime = rows[0].dataTime || tasks.dataTime;
    else tasks.dataTime = tasks.dataTime || '';
  } catch (err) {
    if (seq !== seqTasks) return;
    tasks.rows = [];
    tasks.total = 0;
    tasks.error = err.message || '任务列表加载失败';
  } finally {
    if (seq === seqTasks) tasks.loading = false;
  }
}

function reloadTasks() {
  tasks.page = 1;
  loadTasks();
}
function changeStatus(value) {
  if (tasks.status === value) return;
  tasks.status = value;
  tasks.page = 1;
  loadTasks();
}
function clearFilter() {
  tasks.status = 'ALL';
  tasks.keyword = '';
  tasks.page = 1;
  loadTasks();
}
function onTaskPage(page) {
  tasks.page = page;
  loadTasks();
}

async function pickTask(row) {
  if (!row) return;
  if (!task.value || task.value.taskId !== row.taskId) {
    try {
      await loadState(row.taskId);
    } catch (err) {
      ElMessage.error((err && err.message) || '任务上下文加载失败');
      return;
    }
    current.value = null;
    persistDp();
  }
}

async function confirmClaim() {
  if (claimDlg.submitting || !task.value) return;
  claimDlg.submitting = true;
  try {
    const taskId = task.value.taskId;
    const data = await call(SVC.claim, { taskId, userId: scope.userId });
    const affected = affectedOf(data);
    claimDlg.open = false;
    await loadState(taskId);
    if (affected > 0) {
      ElMessage.success('领取成功，任务已进入「阅卷中」');
    } else {
      ElMessage.warning('该任务状态已变化，已按最新状态续上同一任务');
    }
    await loadTasks();
    gotoStep(2);
  } catch (err) {
    ElMessage.error((err && err.message) || '领取失败，请稍后重试');
  } finally {
    claimDlg.submitting = false;
  }
}
function openClaim() {
  if (!task.value) return;
  if (task.value.statusName !== '待分配') {
    ElMessage.warning('只有「待分配」任务可以领取');
    return;
  }
  claimDlg.open = true;
}

async function loadUnits() {
  const seq = ++seqUnits;
  if (!task.value) {
    units.rows = [];
    units.total = 0;
    return;
  }
  units.loading = true;
  units.error = '';
  try {
    const data = await call(SVC.units, {
      userId: scope.userId,
      taskId: task.value.taskId,
      kind: 'ALL',
      page: units.page,
      perPage: units.perPage
    });
    if (seq !== seqUnits) return;
    const { rows, total } = toRows(data);
    units.rows = rows;
    units.total = total;
    const keep = rows.find((r) => current.value && r.scoreId === current.value.scoreId);
    const pick = keep || rows[0] || null;
    if (pick) selectUnit(pick);
    else current.value = null;
  } catch (err) {
    if (seq !== seqUnits) return;
    units.rows = [];
    units.total = 0;
    units.error = err.message || '评分清单加载失败';
  } finally {
    if (seq === seqUnits) units.loading = false;
  }
}
function reloadUnits() {
  units.page = 1;
  loadUnits();
}
function onUnitPage(page) {
  units.page = page;
  loadUnits();
}
function selectUnit(row) {
  current.value = row;
  draft.scoreValue = showNum(row.scoreValue);
  draft.comment = row.scoreComment || '';
  persistDp();
}
function pickUnit(row) {
  if (!row) return;
  if (current.value && row.scoreId === current.value.scoreId) return;
  selectUnit(row);
}
function setQuick(value) {
  draft.scoreValue = value;
}
async function saveUnit(next) {
  if (!current.value || saving.value) return;
  if (overLimit.value) {
    ElMessage.warning('分值超过单题满分，已阻断暂存');
    return;
  }
  const value = Number(draft.scoreValue);
  if (Number.isNaN(value)) {
    ElMessage.warning('请先填写分值');
    return;
  }
  saving.value = true;
  try {
    const data = await call(SVC.save, {
      scoreId: current.value.scoreId,
      scoreValue: value,
      scoreComment: draft.comment || '',
      userId: scope.userId
    });
    const affected = affectedOf(data);
    await loadState(task.value.taskId);
    await loadUnits();
    if (affected > 0) ElMessage.success('已暂存，断点与已评计数已更新');
    else ElMessage.warning('该评分单元未更新，请刷新后重试');
    if (next) {
      await moveNextPending();
    }
  } catch (err) {
    ElMessage.error((err && err.message) || '暂存失败，请稍后重试');
  } finally {
    saving.value = false;
  }
}
async function moveNextPending() {
  const rows = units.rows;
  const idx = rows.findIndex((r) => current.value && r.scoreId === current.value.scoreId);
  const rest = rows.slice(idx + 1).find((r) => r.unitStatus === 'OVER' || r.unitStatus === 'UNSCORED' || r.unitStatus === 'NOCOMMENT');
  if (rest) {
    selectUnit(rest);
    return;
  }
  const more = rows.slice(0, idx).find((r) => r.unitStatus === 'OVER' || r.unitStatus === 'UNSCORED' || r.unitStatus === 'NOCOMMENT');
  if (more) {
    selectUnit(more);
    return;
  }
  if (units.page * units.perPage < units.total) {
    units.page += 1;
    await loadUnits();
    return;
  }
  ElMessage.success('本页待处理项已清零，可到第 3 步校验后提交');
}

function applyCheckPage() {
  const rows = checks.kind === 'ALL'
    ? checks.allRows
    : checks.allRows.filter((r) => r.unitStatus === checks.kind);
  checks.total = rows.length;
  const start = (checks.page - 1) * checks.perPage;
  checks.rows = rows.slice(start, start + checks.perPage);
}
async function loadChecks() {
  const seq = ++seqChecks;
  if (!task.value) {
    checks.allRows = [];
    checks.rows = [];
    checks.total = 0;
    return;
  }
  checks.loading = true;
  checks.error = '';
  try {
    const data = await call(SVC.units, {
      userId: scope.userId,
      taskId: task.value.taskId,
      kind: 'ALL',
      page: 1,
      perPage: 200
    });
    if (seq !== seqChecks) return;
    const { rows } = toRows(data);
    checks.allRows = rows;
    applyCheckPage();
  } catch (err) {
    if (seq !== seqChecks) return;
    checks.allRows = [];
    checks.rows = [];
    checks.total = 0;
    checks.error = err.message || '校验清单加载失败';
  } finally {
    if (seq === seqChecks) checks.loading = false;
  }
}
function reloadChecks() {
  checks.page = 1;
  loadChecks();
}
function changeKind(value) {
  if (checks.kind === value) return;
  checks.kind = value;
  checks.page = 1;
  applyCheckPage();
}
function onCheckPage(page) {
  checks.page = page;
  applyCheckPage();
}
async function locateCheck(row) {
  if (!row || !task.value) return;
  const target = row.scoreId;
  step.value = 2;
  try {
    const data = await call(SVC.units, { userId: scope.userId, taskId: task.value.taskId, kind: 'ALL', page: 1, perPage: 200 });
    const { rows } = toRows(data);
    const idx = rows.findIndex((r) => r.scoreId === target);
    if (idx >= 0) {
      units.page = Math.floor(idx / units.perPage) + 1;
      await loadUnits();
      const hit = units.rows.find((r) => r.scoreId === target);
      if (hit) selectUnit(hit);
      ElMessage.success('已定位到该份，可直接改分并暂存');
      return;
    }
    await loadUnits();
    ElMessage.warning('该份不在当前任务清单内，已刷新清单');
  } catch (err) {
    ElMessage.error((err && err.message) || '定位失败，请刷新后重试');
  }
}

function openSubmit() {
  if (!task.value || blocked.value) return;
  submitDlg.open = true;
}
async function confirmSubmit() {
  if (submitDlg.submitting || !task.value) return;
  submitDlg.submitting = true;
  submitting.value = true;
  try {
    const taskId = task.value.taskId;
    const data = await call(SVC.submit, { taskId, userId: scope.userId });
    const affected = affectedOf(data);
    submitDlg.open = false;
    await loadState(taskId);
    await loadChecks();
    if (affected > 0) {
      ElMessage.success('提交成功，任务已置「已完成」并记录完成时间');
    } else {
      ElMessage.warning('提交未生效：校验项或任务状态已变化，请按最新校验清单处理后重试');
      checks.page = 1;
      await loadChecks();
    }
  } catch (err) {
    ElMessage.error((err && err.message) || '提交失败，请稍后重试');
  } finally {
    submitDlg.submitting = false;
    submitting.value = false;
  }
}

async function openResult() {
  if (!task.value) return;
  routeDlg.loading = true;
  try {
    const data = await call(SVC.route, {});
    const { rows } = toRows(data);
    const info = rows[0] || {};
    routeDlg.pageCode = info.pageCode || 'wd-yuejuan-jieguo';
    routeDlg.routePath = info.routePath || '';
    routeDlg.publishedCnt = Number(info.publishedCnt) || 0;
    routeDlg.params = 'taskId=' + task.value.taskId;
    if (routeDlg.publishedCnt > 0 && routeDlg.routePath) {
      try {
        await router.push({ path: routeDlg.routePath, query: { taskId: task.value.taskId } });
        return;
      } catch (err) {
        routeDlg.publishedCnt = 0;
      }
    }
    routeDlg.open = true;
  } catch (err) {
    ElMessage.error((err && err.message) || '结果页状态检测失败');
  } finally {
    routeDlg.loading = false;
  }
}

function openTaskList() {
  formDlg.path = TASK_LIST;
  formDlg.mode = 'view';
  formDlg.id = (task.value && task.value.taskId) || null;
  formDlg.open = true;
}
function onTaskListSuccess() {
  formDlg.open = false;
  ElMessage.success('任务台账已更新，正在重取本页数据');
  if (task.value) loadState(task.value.taskId).catch(() => {});
  loadTasks();
}

async function gotoStep(no) {
  if (!reachable(no)) {
    ElMessage.warning('请先在第 1 步选择一条阅卷任务');
    return;
  }
  step.value = no;
  persistDp();
  if (no === 2) {
    units.page = 1;
    await loadUnits();
    await nextTick();
  } else if (no === 3) {
    checks.page = 1;
    await loadChecks();
  } else {
    await loadTasks();
  }
}

onMounted(async () => {
  await loadScope();
  if (scope.tip) ElMessage.warning(scope.tip);
  const saved = restoreDp();
  try {
    await loadState((saved && saved.taskId) || '');
    const target = saved && saved.taskId && task.value && task.value.taskId === saved.taskId
      ? Number(saved.step) || 1
      : Number(task.value && task.value.suggestStep) || 1;
    step.value = Math.min(3, Math.max(1, target));
    if (step.value === 1) await loadTasks();
    else if (step.value === 2) await loadUnits();
    else await loadChecks();
    persistDp();
  } catch (err) {
    ElMessage.error((err && err.message) || '我的阅卷初始化失败');
  }
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(), createElementBlock(Fragment, null, renderList(STEPS, (s) => {
          return createElementVNode("button", {
            key: s.no,
            class: normalizeClass(["wdj-step", { 'is-on': step.value === s.no, 'is-done': step.value > s.no, 'is-lock': !reachable(s.no) }]),
            role: "tab",
            "aria-selected": step.value === s.no ? 'true' : 'false',
            disabled: !reachable(s.no),
            title: reachable(s.no) ? s.hint : '请先在第 1 步选择一条阅卷任务',
            onClick: $event => (gotoStep(s.no))
          }, [
            createElementVNode("span", _hoisted_5, [
              (step.value > s.no)
                ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                    default: withCtx(() => [
                      createVNode(unref(CircleCheck))
                    ]),
                    _: 1
                  }))
                : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createTextVNode(toDisplayString(s.no), 1)
                  ], 64))
            ]),
            createElementVNode("span", _hoisted_6, [
              createElementVNode("b", null, toDisplayString(s.label), 1),
              createElementVNode("i", null, toDisplayString(s.hint), 1)
            ])
          ], 10, _hoisted_4)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", {
          class: "wdj-chip wdj-chip--dp",
          title: dpTitle.value
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Clock))
            ]),
            _: 1
          }),
          createTextVNode("断点 " + toDisplayString(dpText.value), 1)
        ], 8, _hoisted_8),
        createElementVNode("span", _hoisted_9, [
          _cache[16] || (_cache[16] = createTextVNode(" 已评 ", -1)),
          createElementVNode("b", null, toDisplayString(doneCnt.value), 1),
          createTextVNode(" / " + toDisplayString(unitCnt.value), 1)
        ])
      ])
    ]),
    createElementVNode("main", _hoisted_10, [
      (step.value === 1)
        ? (openBlock(), createElementBlock("section", _hoisted_11, [
            createElementVNode("div", _hoisted_12, [
              createElementVNode("div", _hoisted_13, [
                (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_FILTERS, (f) => {
                  return createElementVNode("button", {
                    key: f.value,
                    class: normalizeClass(["wdj-chipbtn", { 'is-on': tasks.status === f.value }]),
                    role: "tab",
                    "aria-selected": tasks.status === f.value ? 'true' : 'false',
                    onClick: $event => (changeStatus(f.value))
                  }, toDisplayString(f.label), 11, _hoisted_14)
                }), 64))
              ]),
              createElementVNode("div", _hoisted_15, [
                withDirectives(createElementVNode("input", {
                  "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((tasks.keyword) = $event)),
                  class: "wdj-search",
                  type: "text",
                  placeholder: "任务名 / 考试名",
                  onKeyup: withKeys(reloadTasks, ["enter"])
                }, null, 544), [
                  [vModelText, tasks.keyword]
                ]),
                createElementVNode("button", {
                  class: "wdj-btn",
                  disabled: tasks.loading,
                  onClick: reloadTasks
                }, toDisplayString(tasks.loading ? '加载中' : '刷新'), 9, _hoisted_16),
                createElementVNode("span", _hoisted_17, "数据截至 " + toDisplayString(tasks.dataTime || '本次进入'), 1)
              ])
            ]),
            createElementVNode("div", _hoisted_18, [
              _cache[17] || (_cache[17] = createElementVNode("span", { class: "wdj-picked__label" }, "当前选中", -1)),
              (task.value)
                ? (openBlock(), createElementBlock("span", {
                    key: 0,
                    class: "wdj-picked__name",
                    title: taskName.value
                  }, toDisplayString(taskName.value), 9, _hoisted_19))
                : (openBlock(), createElementBlock("span", _hoisted_20, "尚未选择任务，点下方任一行")),
              (task.value)
                ? (openBlock(), createElementBlock("span", {
                    key: 2,
                    class: normalizeClass(["wdj-dot", toneOf(task.value.statusName)])
                  }, toDisplayString(task.value.statusName), 3))
                : createCommentVNode("", true),
              _cache[18] || (_cache[18] = createElementVNode("span", { class: "wdj-picked__gap" }, null, -1)),
              (task.value && task.value.statusName === '待分配')
                ? (openBlock(), createElementBlock("button", {
                    key: 3,
                    class: "wdj-btn wdj-btn--primary",
                    onClick: openClaim
                  }, " 领取任务 "))
                : (task.value && task.value.statusName !== '已完成')
                  ? (openBlock(), createElementBlock("button", {
                      key: 4,
                      class: "wdj-btn wdj-btn--primary",
                      onClick: _cache[1] || (_cache[1] = $event => (gotoStep(2)))
                    }, "去评分"))
                  : (task.value)
                    ? (openBlock(), createElementBlock("button", {
                        key: 5,
                        class: "wdj-btn",
                        onClick: _cache[2] || (_cache[2] = $event => (gotoStep(3)))
                      }, "查看结果"))
                    : createCommentVNode("", true)
            ]),
            createElementVNode("div", _hoisted_21, [
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: tasks.rows,
                "row-class-name": taskRowClass,
                size: "small",
                height: "100%",
                onRowClick: pickTask
              }, {
                empty: withCtx(() => [
                  createElementVNode("div", { class: "wdj-empty" }, [
                    _cache[19] || (_cache[19] = createElementVNode("span", null, "没有符合条件的阅卷任务", -1)),
                    createElementVNode("button", {
                      class: "wdj-btn",
                      onClick: clearFilter
                    }, "清除筛选")
                  ])
                ]),
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "taskName",
                    label: "任务名称",
                    "min-width": "240",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "examName",
                    label: "考试",
                    "min-width": "150",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "sectionName",
                    label: "题组",
                    "min-width": "140",
                    "show-overflow-tooltip": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "taskCount",
                    label: "计划份数",
                    width: "90",
                    align: "right"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "已评/总份数",
                    width: "130",
                    align: "center"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_22, [
                        createElementVNode("b", null, toDisplayString(doneOf(row)), 1),
                        createTextVNode(" / " + toDisplayString(row.unitCnt), 1)
                      ]),
                      (Number(row.overCnt) > 0)
                        ? (openBlock(), createElementBlock("span", _hoisted_23, "超分 " + toDisplayString(row.overCnt), 1))
                        : createCommentVNode("", true)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "状态",
                    width: "102",
                    align: "center"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(["wdj-dot", toneOf(row.statusName)])
                      }, toDisplayString(row.statusName), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "assignTime",
                    label: "分配时间",
                    width: "130"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "104",
                    align: "right"
                  }, {
                    default: withCtx(({ row }) => [
                      (row.statusName === '待分配')
                        ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            class: "wdj-minibtn",
                            disabled: claimDlg.submitting,
                            onClick: withModifiers($event => {pickTask(row); openClaim();}, ["stop"])
                          }, "领取", 8, _hoisted_24))
                        : (row.statusName !== '已完成')
                          ? (openBlock(), createElementBlock("button", {
                              key: 1,
                              class: "wdj-minibtn",
                              onClick: withModifiers($event => {pickTask(row); gotoStep(2);}, ["stop"])
                            }, "去评分", 8, _hoisted_25))
                          : (openBlock(), createElementBlock("button", {
                              key: 2,
                              class: "wdj-minibtn",
                              onClick: withModifiers($event => {pickTask(row); gotoStep(3);}, ["stop"])
                            }, "查看", 8, _hoisted_26))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, tasks.loading]
              ])
            ]),
            (tasks.error)
              ? (openBlock(), createElementBlock("div", _hoisted_27, [
                  createElementVNode("span", null, toDisplayString(tasks.error), 1),
                  createElementVNode("button", {
                    class: "wdj-btn",
                    onClick: reloadTasks
                  }, "重试")
                ]))
              : createCommentVNode("", true),
            createElementVNode("div", _hoisted_28, [
              createElementVNode("span", _hoisted_29, "共 " + toDisplayString(tasks.total) + " 条 · 每页 " + toDisplayString(tasks.perPage) + " 条", 1),
              createVNode(_component_el_pagination, {
                small: "",
                layout: "prev, pager, next",
                total: tasks.total,
                "page-size": tasks.perPage,
                "current-page": tasks.page,
                onCurrentChange: onTaskPage
              }, null, 8, ["total", "page-size", "current-page"])
            ])
          ]))
        : (step.value === 2)
          ? (openBlock(), createElementBlock("section", _hoisted_30, [
              createElementVNode("div", _hoisted_31, [
                createElementVNode("span", {
                  class: "wdj-ctx__name",
                  title: taskName.value
                }, toDisplayString(taskName.value), 9, _hoisted_32),
                (task.value)
                  ? (openBlock(), createElementBlock("span", {
                      key: 0,
                      class: normalizeClass(["wdj-dot", toneOf(task.value.statusName)])
                    }, toDisplayString(task.value.statusName), 3))
                  : createCommentVNode("", true),
                createElementVNode("span", _hoisted_33, toDisplayString(task.value ? task.value.examName : ''), 1),
                createElementVNode("span", _hoisted_34, toDisplayString(task.value ? task.value.sectionName : ''), 1),
                createElementVNode("div", _hoisted_35, [
                  createElementVNode("div", _hoisted_36, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: donePct.value + '%' })
                    }, null, 4)
                  ]),
                  createElementVNode("span", _hoisted_37, "已评 " + toDisplayString(doneCnt.value) + " / " + toDisplayString(unitCnt.value), 1)
                ]),
                createElementVNode("button", {
                  class: "wdj-btn",
                  disabled: units.loading,
                  onClick: reloadUnits
                }, "刷新", 8, _hoisted_38),
                createElementVNode("button", {
                  class: "wdj-btn",
                  onClick: _cache[3] || (_cache[3] = $event => (gotoStep(1)))
                }, "回到第 1 步")
              ]),
              createElementVNode("div", _hoisted_39, [
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: units.rows,
                  "row-class-name": unitRowClass,
                  size: "small",
                  height: "100%",
                  onRowClick: pickUnit
                }, {
                  empty: withCtx(() => [...(_cache[20] || (_cache[20] = [
                    createElementVNode("div", { class: "wdj-empty" }, [
                      createElementVNode("span", null, "该任务暂无可评单元")
                    ], -1)
                  ]))]),
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      prop: "questionNo",
                      label: "题号",
                      width: "66",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "题干",
                      "min-width": "260",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(plainText(row.questionStem)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "maxScore",
                      label: "单题满分",
                      width: "86",
                      align: "right"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "当前分值",
                      width: "86",
                      align: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("b", {
                          class: normalizeClass({ 'wdj-red': row.unitStatus === 'OVER' })
                        }, toDisplayString(showNum(row.scoreValue)), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "评语",
                      "min-width": "160",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(row.scoreComment || '未填'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "scoreTime",
                      label: "暂存时间",
                      width: "130"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "状态",
                      width: "110",
                      align: "center"
                    }, {
                      default: withCtx(({ row }) => [
                        createElementVNode("span", {
                          class: normalizeClass(["wdj-dot", unitTone(row.unitStatus)])
                        }, toDisplayString(unitLabel(row.unitStatus)), 3)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, units.loading]
                ])
              ]),
              (units.error)
                ? (openBlock(), createElementBlock("div", _hoisted_40, [
                    createElementVNode("span", null, toDisplayString(units.error), 1),
                    createElementVNode("button", {
                      class: "wdj-btn",
                      onClick: reloadUnits
                    }, "重试")
                  ]))
                : createCommentVNode("", true),
              createElementVNode("div", _hoisted_41, [
                (current.value)
                  ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                      createElementVNode("div", _hoisted_42, [
                        createElementVNode("span", _hoisted_43, "第 " + toDisplayString(current.value.questionNo) + " 题", 1),
                        createElementVNode("span", _hoisted_44, "满分 " + toDisplayString(current.value.maxScore) + " 分", 1),
                        (current.value.scoreRound)
                          ? (openBlock(), createElementBlock("span", _hoisted_45, "第 " + toDisplayString(current.value.scoreRound) + " 轮", 1))
                          : createCommentVNode("", true),
                        createElementVNode("span", {
                          class: normalizeClass(["wdj-dot", unitTone(current.value.unitStatus)])
                        }, toDisplayString(unitLabel(current.value.unitStatus)), 3)
                      ]),
                      createElementVNode("div", _hoisted_46, [
                        createElementVNode("div", _hoisted_47, [
                          _cache[21] || (_cache[21] = createElementVNode("div", { class: "wdj-sec__t" }, "题干", -1)),
                          createElementVNode("div", _hoisted_48, toDisplayString(plainText(current.value.questionStem)), 1)
                        ]),
                        createElementVNode("div", _hoisted_49, [
                          _cache[22] || (_cache[22] = createElementVNode("div", { class: "wdj-sec__t" }, "考生答案", -1)),
                          createElementVNode("div", _hoisted_50, toDisplayString(current.value.answerContent || '该题答案为空'), 1)
                        ]),
                        createElementVNode("div", _hoisted_51, [
                          _cache[23] || (_cache[23] = createElementVNode("div", { class: "wdj-sec__t" }, "参考答案", -1)),
                          createElementVNode("div", _hoisted_52, toDisplayString(current.value.standardAnswer || '未配置参考答案'), 1)
                        ])
                      ]),
                      createElementVNode("div", _hoisted_53, [
                        createElementVNode("div", _hoisted_54, [
                          _cache[24] || (_cache[24] = createElementVNode("span", { class: "wdj-score__label" }, "给分", -1)),
                          createVNode(_component_el_input_number, {
                            modelValue: draft.scoreValue,
                            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((draft.scoreValue) = $event)),
                            min: 0,
                            max: Number(current.value.maxScore) || 0,
                            step: 0.5,
                            precision: 1,
                            "controls-position": "right",
                            size: "small"
                          }, null, 8, ["modelValue", "max"]),
                          _cache[25] || (_cache[25] = createElementVNode("span", { class: "wdj-score__unit" }, "分", -1)),
                          createElementVNode("span", _hoisted_55, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(quickScores.value, (q) => {
                              return (openBlock(), createElementBlock("button", {
                                key: q,
                                class: "wdj-minibtn",
                                disabled: saving.value,
                                onClick: $event => (setQuick(q))
                              }, toDisplayString(q), 9, _hoisted_56))
                            }), 128))
                          ]),
                          (overLimit.value)
                            ? (openBlock(), createElementBlock("span", _hoisted_57, "分值不得超过单题满分 " + toDisplayString(current.value.maxScore) + "，暂存已禁用", 1))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("div", _hoisted_58, [
                          _cache[26] || (_cache[26] = createElementVNode("span", { class: "wdj-score__label" }, "评语", -1)),
                          createVNode(_component_el_input, {
                            modelValue: draft.comment,
                            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((draft.comment) = $event)),
                            type: "textarea",
                            rows: 2,
                            maxlength: "200",
                            "show-word-limit": "",
                            placeholder: "写清给分依据，评语留空只作提醒不阻断提交"
                          }, null, 8, ["modelValue"])
                        ]),
                        createElementVNode("div", _hoisted_59, [
                          (current.value.scoreTime)
                            ? (openBlock(), createElementBlock("span", _hoisted_60, "最近暂存 " + toDisplayString(current.value.scoreTime), 1))
                            : createCommentVNode("", true),
                          createElementVNode("button", {
                            class: "wdj-btn",
                            disabled: saving.value,
                            onClick: _cache[6] || (_cache[6] = $event => (saveUnit(false)))
                          }, "暂存", 8, _hoisted_61),
                          createElementVNode("button", {
                            class: "wdj-btn wdj-btn--primary",
                            disabled: saving.value || overLimit.value,
                            onClick: _cache[7] || (_cache[7] = $event => (saveUnit(true)))
                          }, " 暂存并下一份 ", 8, _hoisted_62)
                        ])
                      ])
                    ], 64))
                  : (openBlock(), createElementBlock("div", _hoisted_63, [...(_cache[27] || (_cache[27] = [
                      createElementVNode("span", null, "从上方清单选择一份开始评分", -1)
                    ]))]))
              ]),
              createElementVNode("div", _hoisted_64, [
                createElementVNode("span", _hoisted_65, "共 " + toDisplayString(units.total) + " 份 · 每页 " + toDisplayString(units.perPage) + " 份", 1),
                createVNode(_component_el_pagination, {
                  small: "",
                  layout: "prev, pager, next",
                  total: units.total,
                  "page-size": units.perPage,
                  "current-page": units.page,
                  onCurrentChange: onUnitPage
                }, null, 8, ["total", "page-size", "current-page"])
              ])
            ]))
          : (openBlock(), createElementBlock("section", _hoisted_66, [
              (!finished.value)
                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createElementVNode("div", _hoisted_67, [
                      createElementVNode("div", _hoisted_68, [
                        _cache[28] || (_cache[28] = createElementVNode("span", { class: "wdj-kpi__label" }, "未评份数", -1)),
                        createElementVNode("b", _hoisted_69, toDisplayString(summary.value ? summary.value.unscoredCnt : 0), 1),
                        _cache[29] || (_cache[29] = createElementVNode("span", { class: "wdj-kpi__sub" }, "分值为空，必须先补", -1))
                      ]),
                      createElementVNode("div", _hoisted_70, [
                        _cache[30] || (_cache[30] = createElementVNode("span", { class: "wdj-kpi__label" }, "超分值", -1)),
                        createElementVNode("b", _hoisted_71, toDisplayString(summary.value ? summary.value.overCnt : 0), 1),
                        _cache[31] || (_cache[31] = createElementVNode("span", { class: "wdj-kpi__sub" }, "超过单题满分，阻断提交", -1))
                      ]),
                      createElementVNode("div", _hoisted_72, [
                        _cache[32] || (_cache[32] = createElementVNode("span", { class: "wdj-kpi__label" }, "无评语", -1)),
                        createElementVNode("b", _hoisted_73, toDisplayString(summary.value ? summary.value.noCommentCnt : 0), 1),
                        _cache[33] || (_cache[33] = createElementVNode("span", { class: "wdj-kpi__sub" }, "非必填，只提醒不阻断", -1))
                      ]),
                      createElementVNode("div", _hoisted_74, [
                        _cache[34] || (_cache[34] = createElementVNode("span", { class: "wdj-kpi__label" }, "有效已评", -1)),
                        createElementVNode("b", _hoisted_75, toDisplayString(doneCnt.value) + " / " + toDisplayString(unitCnt.value), 1),
                        createElementVNode("span", _hoisted_76, "均分 " + toDisplayString(summary.value ? showNum(summary.value.avgScore) : 0), 1)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_77, [
                      createElementVNode("div", _hoisted_78, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(CHECK_KINDS, (k) => {
                          return createElementVNode("button", {
                            key: k.value,
                            class: normalizeClass(["wdj-chipbtn", { 'is-on': checks.kind === k.value }]),
                            role: "tab",
                            "aria-selected": checks.kind === k.value ? 'true' : 'false',
                            onClick: $event => (changeKind(k.value))
                          }, toDisplayString(k.label), 11, _hoisted_79)
                        }), 64))
                      ]),
                      createElementVNode("div", _hoisted_80, [
                        createElementVNode("button", {
                          class: "wdj-btn",
                          disabled: checks.loading,
                          onClick: reloadChecks
                        }, "刷新", 8, _hoisted_81),
                        createElementVNode("span", _hoisted_82, "数据截至 " + toDisplayString(summary.value ? summary.value.dataTime : ''), 1)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_83, [
                      withDirectives((openBlock(), createBlock(_component_el_table, {
                        data: checks.rows,
                        size: "small",
                        height: "100%",
                        onRowClick: locateCheck
                      }, {
                        empty: withCtx(() => [...(_cache[36] || (_cache[36] = [
                          createElementVNode("div", { class: "wdj-empty" }, [
                            createElementVNode("span", null, "无待处理校验项，可以直接提交")
                          ], -1)
                        ]))]),
                        default: withCtx(() => [
                          createVNode(_component_el_table_column, {
                            label: "校验类型",
                            width: "112"
                          }, {
                            default: withCtx(({ row }) => [
                              createElementVNode("span", {
                                class: normalizeClass(["wdj-dot", unitTone(row.unitStatus)])
                              }, toDisplayString(unitLabel(row.unitStatus)), 3)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            prop: "questionNo",
                            label: "题号",
                            width: "66",
                            align: "center"
                          }),
                          createVNode(_component_el_table_column, {
                            label: "题干",
                            "min-width": "220",
                            "show-overflow-tooltip": ""
                          }, {
                            default: withCtx(({ row }) => [
                              createTextVNode(toDisplayString(plainText(row.questionStem)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "当前值 / 满分",
                            width: "130",
                            align: "center"
                          }, {
                            default: withCtx(({ row }) => [
                              createElementVNode("b", {
                                class: normalizeClass({ 'wdj-red': row.unitStatus === 'OVER' })
                              }, toDisplayString(showNum(row.scoreValue)), 3),
                              createElementVNode("span", _hoisted_84, " / " + toDisplayString(row.maxScore), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "评语",
                            "min-width": "150",
                            "show-overflow-tooltip": ""
                          }, {
                            default: withCtx(({ row }) => [
                              createTextVNode(toDisplayString(row.scoreComment || '未填'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "定位",
                            width: "92",
                            align: "right"
                          }, {
                            default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                              createElementVNode("button", { class: "wdj-minibtn" }, "去处理", -1)
                            ]))]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["data"])), [
                        [_directive_loading, checks.loading]
                      ])
                    ]),
                    createElementVNode("div", _hoisted_85, [
                      createElementVNode("span", _hoisted_86, "共 " + toDisplayString(checks.total) + " 项 · 每页 " + toDisplayString(checks.perPage) + " 项", 1),
                      createVNode(_component_el_pagination, {
                        small: "",
                        layout: "prev, pager, next",
                        total: checks.total,
                        "page-size": checks.perPage,
                        "current-page": checks.page,
                        onCurrentChange: onCheckPage
                      }, null, 8, ["total", "page-size", "current-page"])
                    ]),
                    (checks.error)
                      ? (openBlock(), createElementBlock("div", _hoisted_87, [
                          createElementVNode("span", null, toDisplayString(checks.error), 1),
                          createElementVNode("button", {
                            class: "wdj-btn",
                            onClick: reloadChecks
                          }, "重试")
                        ]))
                      : createCommentVNode("", true),
                    createElementVNode("div", _hoisted_88, [
                      _cache[37] || (_cache[37] = createElementVNode("div", { class: "wdj-summary__head" }, "本次已填摘要", -1)),
                      createVNode(_component_el_descriptions, {
                        column: 3,
                        size: "small",
                        border: ""
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_descriptions_item, { label: "任务" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(taskName.value), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "考试" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(task.value ? task.value.examName : '未取到'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "题组" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(task.value ? task.value.sectionName : '未取到'), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "有效已评" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(doneCnt.value) + " / " + toDisplayString(unitCnt.value), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "均分" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(summary.value ? showNum(summary.value.avgScore) : 0), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_descriptions_item, { label: "最高 / 最低" }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(summary.value ? showNum(summary.value.topScore) : 0) + " / " + toDisplayString(summary.value ? showNum(summary.value.lowScore) : 0), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      })
                    ]),
                    createElementVNode("div", _hoisted_89, [
                      (blocked.value)
                        ? (openBlock(), createElementBlock("span", _hoisted_90, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(Warning))
                              ]),
                              _: 1
                            }),
                            createTextVNode(" 校验未通过：未评 " + toDisplayString(summary.value ? summary.value.unscoredCnt : 0) + " 项、超分 " + toDisplayString(summary.value ? summary.value.overCnt : 0) + " 项，提交已阻断且不写库 ", 1)
                          ]))
                        : (openBlock(), createElementBlock("span", _hoisted_91, [
                            createVNode(_component_el_icon, null, {
                              default: withCtx(() => [
                                createVNode(unref(CircleCheck))
                              ]),
                              _: 1
                            }),
                            _cache[38] || (_cache[38] = createTextVNode("校验通过，可提交：提交后任务置「已完成」并记录完成时间 ", -1))
                          ])),
                      createElementVNode("button", {
                        class: "wdj-btn",
                        onClick: openTaskList
                      }, "任务台账"),
                      createElementVNode("button", {
                        class: "wdj-btn wdj-btn--primary",
                        disabled: blocked.value || submitting.value,
                        onClick: openSubmit
                      }, toDisplayString(submitting.value ? '提交中' : '提交任务'), 9, _hoisted_92)
                    ])
                  ], 64))
                : (openBlock(), createElementBlock("div", _hoisted_93, [
                    createElementVNode("div", _hoisted_94, [
                      createVNode(_component_el_icon, { class: "wdj-done__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(CircleCheck))
                        ]),
                        _: 1
                      }),
                      _cache[39] || (_cache[39] = createElementVNode("span", { class: "wdj-done__title" }, "任务已提交，进入完成态", -1)),
                      _cache[40] || (_cache[40] = createElementVNode("span", { class: "wdj-done__tag" }, "已完成", -1))
                    ]),
                    createElementVNode("div", _hoisted_95, [
                      createElementVNode("div", _hoisted_96, [
                        _cache[41] || (_cache[41] = createElementVNode("span", null, "任务", -1)),
                        createElementVNode("b", null, toDisplayString(taskName.value), 1)
                      ]),
                      createElementVNode("div", _hoisted_97, [
                        _cache[42] || (_cache[42] = createElementVNode("span", null, "考试", -1)),
                        createElementVNode("b", null, toDisplayString(task.value ? task.value.examName : '未取到'), 1)
                      ]),
                      createElementVNode("div", _hoisted_98, [
                        _cache[43] || (_cache[43] = createElementVNode("span", null, "完成时间", -1)),
                        createElementVNode("b", null, toDisplayString(finishText.value), 1)
                      ]),
                      createElementVNode("div", _hoisted_99, [
                        _cache[44] || (_cache[44] = createElementVNode("span", null, "有效已评", -1)),
                        createElementVNode("b", null, toDisplayString(doneCnt.value) + " / " + toDisplayString(unitCnt.value), 1)
                      ]),
                      createElementVNode("div", _hoisted_100, [
                        _cache[45] || (_cache[45] = createElementVNode("span", null, "均分", -1)),
                        createElementVNode("b", null, toDisplayString(summary.value ? showNum(summary.value.avgScore) : 0), 1)
                      ]),
                      createElementVNode("div", _hoisted_101, [
                        _cache[46] || (_cache[46] = createElementVNode("span", null, "已填评语", -1)),
                        createElementVNode("b", null, toDisplayString(commentCnt.value), 1)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_102, [
                      createElementVNode("button", {
                        class: "wdj-btn",
                        onClick: _cache[8] || (_cache[8] = $event => (gotoStep(1)))
                      }, "回到第 1 步"),
                      createElementVNode("button", {
                        class: "wdj-btn",
                        disabled: !task.value,
                        onClick: openTaskList
                      }, "任务台账", 8, _hoisted_103),
                      createElementVNode("button", {
                        class: "wdj-btn wdj-btn--primary",
                        onClick: openResult
                      }, "查看结果")
                    ]),
                    _cache[47] || (_cache[47] = createElementVNode("div", { class: "wdj-done__tip" }, " 已填摘要随任务完成态保留：评分明细可在阅卷评分页回看，成绩汇总由教务在成绩核定台账完成。 ", -1))
                  ]))
            ]))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: claimDlg.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((claimDlg.open) = $event)),
      title: "确认领取阅卷任务",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      class: "wdj-dlg",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "wdj-btn",
          onClick: _cache[9] || (_cache[9] = $event => (claimDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "wdj-btn wdj-btn--primary",
          disabled: claimDlg.submitting,
          onClick: confirmClaim
        }, toDisplayString(claimDlg.submitting ? '领取中' : '确认领取'), 9, _hoisted_104)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "任务" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(taskName.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "考试" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(task.value ? task.value.examName : '未取到'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "题组" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(task.value ? task.value.sectionName : '未取到'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "评分单元" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(unitCnt.value) + " 份", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(task.value ? task.value.statusName : '待分配'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[48] || (_cache[48] = createElementVNode("p", { class: "wdj-dlg__tip" }, " 领取后任务状态变为「阅卷中」并记录本次分配时间；重复领取不会新增任务，仍返回同一任务。 ", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: submitDlg.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((submitDlg.open) = $event)),
      title: "确认提交阅卷任务",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "wdj-dlg",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "wdj-btn",
          onClick: _cache[11] || (_cache[11] = $event => (submitDlg.open = false))
        }, "再检查一下"),
        createElementVNode("button", {
          class: "wdj-btn wdj-btn--primary",
          disabled: submitDlg.submitting,
          onClick: confirmSubmit
        }, toDisplayString(submitDlg.submitting ? '提交中' : '确认提交'), 9, _hoisted_105)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, {
              label: "任务",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(taskName.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "有效已评" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(doneCnt.value) + " / " + toDisplayString(unitCnt.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "均分" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(summary.value ? showNum(summary.value.avgScore) : 0), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "未评份数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(summary.value ? summary.value.unscoredCnt : 0), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "超分值" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(summary.value ? summary.value.overCnt : 0), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "无评语" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(summary.value ? summary.value.noCommentCnt : 0), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "提交后状态" }, {
              default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                createTextVNode("已完成", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[50] || (_cache[50] = createElementVNode("p", { class: "wdj-dlg__tip" }, " 提交会写入任务状态与完成时间；提交后再改分需由教务退回重评，请确认评分已核对。 ", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: routeDlg.open,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((routeDlg.open) = $event)),
      title: "我的阅卷结果",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "wdj-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "wdj-btn",
          disabled: routeDlg.loading,
          onClick: openResult
        }, toDisplayString(routeDlg.loading ? '检测中' : '重新检测'), 9, _hoisted_106),
        createElementVNode("button", {
          class: "wdj-btn wdj-btn--primary",
          onClick: _cache[13] || (_cache[13] = $event => (routeDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "目标页面" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(routeDlg.pageCode), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "目标路由" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(routeDlg.routePath), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "发布状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(routeDlg.publishedCnt > 0 ? '已发布' : '未发布'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "携带参数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(routeDlg.params), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[51] || (_cache[51] = createElementVNode("p", { class: "wdj-dlg__tip" }, " 结果页尚未发布，已按占位模态兜底：发布后本按钮会带当前任务直接打开该页，不再出现本提示。 ", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((formDlg.open) = $event)),
      title: "阅卷任务台账",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "wdj-dlg"
    }, {
      default: withCtx(() => [
        _cache[52] || (_cache[52] = createElementVNode("p", { class: "wdj-dlg__tip" }, "任务台账以平台生成的列表页只读渲染；维护仍在台账完成，本页不手写增删改。", -1)),
        (formDlg.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formDlg.path,
              mode: formDlg.mode,
              id: formDlg.id,
              onSuccess: onTaskListSuccess
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-3e9f47d4"]]);

export { Page, Page as default };
