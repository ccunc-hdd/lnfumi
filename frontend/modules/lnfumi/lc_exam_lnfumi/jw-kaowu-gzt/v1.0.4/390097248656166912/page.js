const { ref, computed, reactive, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, toDisplayString, createCommentVNode, normalizeClass, createTextVNode, Fragment, renderList, withKeys, withModifiers, withCtx, createBlock, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kwg-page",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "kwg-top" };
const _hoisted_3 = { class: "kwg-top__win" };
const _hoisted_4 = { class: "kwg-top__meta" };
const _hoisted_5 = { class: "kwg-top__time" };
const _hoisted_6 = {
  key: 0,
  class: "kwg-top__tip"
};
const _hoisted_7 = ["disabled"];
const _hoisted_8 = { class: "kwg-body" };
const _hoisted_9 = { class: "kwg-col kwg-col--queue" };
const _hoisted_10 = { class: "kwg-col__head" };
const _hoisted_11 = { class: "kwg-col__title" };
const _hoisted_12 = { class: "kwg-col__total" };
const _hoisted_13 = { class: "kwg-chips" };
const _hoisted_14 = ["title", "onClick"];
const _hoisted_15 = {
  key: 0,
  class: "kwg-skel"
};
const _hoisted_16 = {
  key: 1,
  class: "kwg-state kwg-state--error"
};
const _hoisted_17 = {
  key: 2,
  class: "kwg-state kwg-state--empty"
};
const _hoisted_18 = ["aria-selected", "title", "onClick"];
const _hoisted_19 = { class: "kwg-card__row" };
const _hoisted_20 = { class: "kwg-card__name" };
const _hoisted_21 = { class: "kwg-card__meta" };
const _hoisted_22 = { class: "kwg-card__code" };
const _hoisted_23 = { class: "kwg-card__time" };
const _hoisted_24 = { class: "kwg-card__foot" };
const _hoisted_25 = { class: "kwg-card__scope" };
const _hoisted_26 = { class: "kwg-col__foot" };
const _hoisted_27 = { class: "kwg-col kwg-col--detail" };
const _hoisted_28 = { class: "kwg-col__head" };
const _hoisted_29 = { class: "kwg-col__title" };
const _hoisted_30 = { class: "kwg-col__body" };
const _hoisted_31 = {
  key: 0,
  class: "kwg-skel kwg-skel--flat"
};
const _hoisted_32 = {
  key: 1,
  class: "kwg-state kwg-state--error"
};
const _hoisted_33 = {
  key: 2,
  class: "kwg-state kwg-state--empty"
};
const _hoisted_34 = { class: "kwg-desc" };
const _hoisted_35 = { class: "kwg-desc__item kwg-desc__item--wide" };
const _hoisted_36 = { class: "kwg-desc__v" };
const _hoisted_37 = { class: "kwg-desc__item" };
const _hoisted_38 = { class: "kwg-desc__v" };
const _hoisted_39 = { class: "kwg-desc__item" };
const _hoisted_40 = { class: "kwg-desc__v" };
const _hoisted_41 = { class: "kwg-desc__item" };
const _hoisted_42 = { class: "kwg-desc__v" };
const _hoisted_43 = { class: "kwg-desc__item" };
const _hoisted_44 = { class: "kwg-desc__v" };
const _hoisted_45 = { class: "kwg-desc__item kwg-desc__item--wide" };
const _hoisted_46 = { class: "kwg-desc__v" };
const _hoisted_47 = ["title"];
const _hoisted_48 = {
  key: 1,
  class: "kwg-muted"
};
const _hoisted_49 = { class: "kwg-desc__item kwg-desc__item--wide" };
const _hoisted_50 = { class: "kwg-desc__v" };
const _hoisted_51 = {
  key: 0,
  class: "kwg-muted"
};
const _hoisted_52 = {
  key: 1,
  class: "kwg-muted"
};
const _hoisted_53 = { class: "kwg-desc__item kwg-desc__item--wide" };
const _hoisted_54 = { class: "kwg-desc__v kwg-desc__v--multi" };
const _hoisted_55 = { class: "kwg-tabs__label" };
const _hoisted_56 = {
  key: 0,
  class: "kwg-state kwg-state--loading"
};
const _hoisted_57 = {
  key: 1,
  class: "kwg-state kwg-state--error"
};
const _hoisted_58 = {
  key: 2,
  class: "kwg-state kwg-state--empty"
};
const _hoisted_59 = ["onClick"];
const _hoisted_60 = { class: "kwg-tabs__label" };
const _hoisted_61 = { class: "kwg-tabbar" };
const _hoisted_62 = { class: "kwg-muted" };
const _hoisted_63 = {
  key: 0,
  class: "kwg-state kwg-state--loading"
};
const _hoisted_64 = {
  key: 1,
  class: "kwg-state kwg-state--error"
};
const _hoisted_65 = {
  key: 2,
  class: "kwg-state kwg-state--empty"
};
const _hoisted_66 = {
  key: 0,
  class: "kwg-tag is-warn"
};
const _hoisted_67 = {
  key: 1,
  class: "kwg-muted"
};
const _hoisted_68 = ["onClick"];
const _hoisted_69 = { class: "kwg-pager" };
const _hoisted_70 = { class: "kwg-tabs__label" };
const _hoisted_71 = { class: "kwg-tabbar" };
const _hoisted_72 = {
  key: 0,
  class: "kwg-state kwg-state--loading"
};
const _hoisted_73 = {
  key: 1,
  class: "kwg-state kwg-state--error"
};
const _hoisted_74 = {
  key: 2,
  class: "kwg-state kwg-state--empty"
};
const _hoisted_75 = {
  key: 1,
  class: "kwg-muted"
};
const _hoisted_76 = { class: "kwg-pager" };
const _hoisted_77 = { class: "kwg-col kwg-col--act" };
const _hoisted_78 = { class: "kwg-col__body" };
const _hoisted_79 = {
  key: 0,
  class: "kwg-state kwg-state--empty"
};
const _hoisted_80 = { class: "kwg-act__stat" };
const _hoisted_81 = { class: "kwg-check" };
const _hoisted_82 = ["disabled", "title"];
const _hoisted_83 = {
  key: 0,
  class: "kwg-state kwg-state--loading"
};
const _hoisted_84 = {
  key: 1,
  class: "kwg-state kwg-state--error"
};
const _hoisted_85 = {
  key: 2,
  class: "kwg-state kwg-state--empty"
};
const _hoisted_86 = ["onClick"];
const _hoisted_87 = { class: "kwg-tl__type" };
const _hoisted_88 = { class: "kwg-tl__title" };
const _hoisted_89 = { class: "kwg-tl__actor" };
const _hoisted_90 = { class: "kwg-dlg__tip" };
const _hoisted_91 = { class: "kwg-dlg__path" };
const _hoisted_92 = { class: "kwg-dlg__tip" };
const _hoisted_93 = { class: "kwg-form__ro" };
const _hoisted_94 = {
  key: 0,
  class: "kwg-errs"
};
const _hoisted_95 = ["disabled"];
const _hoisted_96 = ["disabled"];
const SESSION_CREATE = '/lowCode/data/lc_exam_session_lnfumi';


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
  const seg = (window.location.pathname || '').split('/').filter(Boolean);
  const idx = seg.indexOf('app');
  return idx >= 0 && seg[idx + 1] ? seg[idx + 1] : '';
})();

const SVC = {
  stat: '/api/lc/data-service/jw_kw_queue_stat',
  queue: '/api/lc/data-service/jw_kw_exam_queue',
  detail: '/api/lc/data-service/jw_kw_exam_detail',
  rules: '/api/lc/data-service/jw_kw_exam_rules',
  sessions: '/api/lc/data-service/jw_kw_exam_sessions',
  candidates: '/api/lc/data-service/jw_kw_exam_candidates',
  timeline: '/api/lc/data-service/jw_kw_timeline',
  publish: '/api/lc/data-service/jw_kw_publish',
  bind: '/api/lc/data-service/jw_kw_session_bind'
};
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
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = data && Array.isArray(data.rows) ? data.rows : [];
  const total = Number(data && data.total != null ? data.total : rows.length) || 0;
  return { rows, total };
}

function affectedOf(data) {
  if (data == null) return 0;
  if (typeof data === 'number') return data;
  if (typeof data === 'string') return Number(data) || 0;
  if (typeof data === 'object') {
    const n = data.affected != null ? data.affected : data.affectedRows;
    return Number(n) || 0;
  }
  return 0;
}

const dateStart = ref('2026-06-01');
const dateEnd = ref('2027-01-31');
const winTip = ref('');
const dataTime = ref('');
const refreshing = ref(false);

const statRows = ref([]);
const chips = computed(() => (statRows.value.length ? statRows.value : [{ statusId: 'ALL', statusName: '全部', cnt: 0 }]));
const activeStatusId = ref('ALL');

const queue = reactive({ rows: [], total: 0, page: 1, perPage: 10, status: '', loading: false, error: '' });
const selectedId = ref('');
const flashId = ref('');
const queueBody = ref(null);

const detail = ref(null);
const detailState = reactive({ loading: false, error: '' });

const tab = ref('rules');
const rulesState = reactive({ rows: [], loading: false, error: '', loaded: false });
const sessState = reactive({ rows: [], total: 0, page: 1, perPage: 8, loading: false, error: '', loaded: false });
const candState = reactive({ rows: [], total: 0, page: 1, perPage: 10, status: '', loading: false, error: '', loaded: false });
const tlState = reactive({ rows: [], loading: false, error: '' });

const formDlg = reactive({ open: false, title: '', tip: '', path: '', mode: 'view', id: null });
const addDlg = reactive({ open: false, submitting: false, form: { name: '', start: '', end: '', remark: '' } });
const pubDlg = reactive({ open: false, submitting: false });

const canPublish = computed(() => {
  if (!detail.value) return false;
  return detail.value.statusName === '待发布' && !detail.value.blockReason;
});

const publishReason = computed(() => {
  if (!detail.value) return '未选择考试';
  if (!detail.value.blockReason) return '';
  return detail.value.blockReason;
});

const addDuration = computed(() => {
  const s = addDlg.form.start;
  const e = addDlg.form.end;
  if (!s || !e) return 0;
  const start = new Date(s.replace(/-/g, '/'));
  const end = new Date(e.replace(/-/g, '/'));
  const mins = Math.round((end.getTime() - start.getTime()) / 60000);
  return mins > 0 ? mins : 0;
});

const addErrors = computed(() => {
  const errs = [];
  const f = addDlg.form;
  if (!String(f.name || '').trim()) errs.push('请填写场次名称');
  if (!f.start || !f.end) {
    errs.push('请选择开始与结束时间');
    return errs;
  }
  const start = new Date(f.start.replace(/-/g, '/'));
  const end = new Date(f.end.replace(/-/g, '/'));
  if (!(end.getTime() > start.getTime())) errs.push('结束时间必须晚于开始时间');
  if (detail.value) {
    const winStart = new Date(String(detail.value.startTime || '').replace(/-/g, '/'));
    const winEnd = new Date(String(detail.value.endTime || '').replace(/-/g, '/'));
    if (!Number.isNaN(winStart.getTime()) && start.getTime() < winStart.getTime()) {
      errs.push('开始时间不能早于该考试开考时间（' + detail.value.startTime + '）');
    }
    if (!Number.isNaN(winEnd.getTime()) && end.getTime() > winEnd.getTime()) {
      errs.push('结束时间不能晚于该考试截止时间（' + detail.value.endTime + '）');
    }
  }
  return errs;
});

const addCanSubmit = computed(() => addErrors.value.length === 0);

function statusTone(name) {
  if (name === '待发布') return 'is-warn';
  if (name === '进行中') return 'is-on';
  if (name === '已结束' || name === '已归档') return 'is-done';
  if (name === '待编排') return 'is-off';
  return 'is-off';
}

function sessionTone(name) {
  if (name === '进行中') return 'is-on';
  if (name === '已结束') return 'is-done';
  return 'is-off';
}

function candTone(name) {
  if (name === '作答中') return 'is-on';
  if (name === '已交卷') return 'is-done';
  if (name === '缺考') return 'is-bad';
  return 'is-off';
}

function switchText(value) {
  return String(value) === '1' ? '是' : '否';
}

function outOfWindow(row) {
  if (!detail.value || !row.sessionStart) return false;
  const s = row.sessionStart;
  const e = row.sessionEnd;
  const ws = detail.value.startTime || '';
  const we = detail.value.endTime || '';
  if (!ws || !we) return false;
  return s < ws || e > we;
}

function windowParams() {
  return { dateStart: dateStart.value + ' 00:00:00', dateEnd: dateEnd.value + ' 23:59:59' };
}

async function loadStat() {
  try {
    const { rows } = toRows(await call(SVC.stat, windowParams()));
    statRows.value = rows.map((r) => ({ statusId: r.statusId, statusName: r.statusName, cnt: Number(r.cnt) || 0 }));
    const hit = rows.find((r) => r.dataTime);
    if (hit) dataTime.value = hit.dataTime;
  } catch (e) {
    statRows.value = [];
  }
}

async function loadQueue(resetSelect) {
  queue.loading = true;
  queue.error = '';
  try {
    const data = await call(SVC.queue, {
      status: queue.status,
      keyword: '',
      ...windowParams(),
      page: queue.page,
      perPage: queue.perPage
    });
    const { rows, total } = toRows(data);
    queue.rows = rows;
    queue.total = total;
    queue.loading = false;
    const stillThere = rows.some((r) => r.examId === selectedId.value);
    if (resetSelect || !stillThere) {
      if (rows.length) {
        selectExam(rows[0], true);
      } else {
        selectedId.value = '';
        detail.value = null;
        tlState.rows = [];
      }
    }
  } catch (e) {
    queue.loading = false;
    queue.error = e.message || '队列加载失败';
  }
}

function selectExam(row, silent) {
  selectedId.value = row.examId;
  resetTabs();
  loadDetail();
  loadTimeline();
  loadRules(true);
  loadSessions(true);
  loadCandidates(true);
  if (!silent) {
    nextTick(() => {
      const node = queueBody.value && queueBody.value.querySelector('.kwg-card.is-active');
      if (node && node.scrollIntoView) node.scrollIntoView({ block: 'nearest' });
    });
  }
}

function moveSelection(step) {
  const rows = queue.rows;
  if (!rows.length) return;
  let idx = rows.findIndex((r) => r.examId === selectedId.value);
  if (idx < 0) idx = 0;
  const next = Math.min(rows.length - 1, Math.max(0, idx + step));
  if (next !== idx) selectExam(rows[next]);
}

function resetTabs() {
  rulesState.loaded = false;
  sessState.loaded = false;
  candState.loaded = false;
  rulesState.rows = [];
  sessState.rows = [];
  sessState.total = 0;
  sessState.page = 1;
  candState.rows = [];
  candState.total = 0;
  candState.page = 1;
}

async function loadDetail() {
  if (!selectedId.value) return;
  detailState.loading = true;
  detailState.error = '';
  try {
    const { rows } = toRows(await call(SVC.detail, { examId: selectedId.value }));
    detail.value = rows[0] || null;
    detailState.loading = false;
  } catch (e) {
    detailState.loading = false;
    detailState.error = e.message || '详情加载失败';
  }
}

async function loadTimeline() {
  if (!selectedId.value) return;
  tlState.loading = true;
  tlState.error = '';
  try {
    const { rows } = toRows(await call(SVC.timeline, { examId: selectedId.value }));
    tlState.rows = rows;
    tlState.loading = false;
  } catch (e) {
    tlState.loading = false;
    tlState.error = e.message || '时间轴加载失败';
  }
}

async function loadRules(force) {
  if (!selectedId.value) return;
  if (rulesState.loaded && !force) return;
  rulesState.loading = true;
  rulesState.error = '';
  try {
    const { rows } = toRows(await call(SVC.rules, { examId: selectedId.value }));
    rulesState.rows = rows;
    rulesState.loaded = true;
    rulesState.loading = false;
  } catch (e) {
    rulesState.loading = false;
    rulesState.error = e.message || '规则加载失败';
  }
}

async function loadSessions(force) {
  if (!selectedId.value) return;
  if (sessState.loaded && !force) return;
  sessState.loading = true;
  sessState.error = '';
  try {
    const data = await call(SVC.sessions, {
      examId: selectedId.value,
      status: '',
      ...windowParams(),
      page: sessState.page,
      perPage: sessState.perPage
    });
    const { rows, total } = toRows(data);
    sessState.rows = rows;
    sessState.total = total;
    sessState.loaded = true;
    sessState.loading = false;
  } catch (e) {
    sessState.loading = false;
    sessState.error = e.message || '场次加载失败';
  }
}

async function loadCandidates(force) {
  if (!selectedId.value) return;
  if (candState.loaded && !force) return;
  candState.loading = true;
  candState.error = '';
  try {
    const data = await call(SVC.candidates, {
      examId: selectedId.value,
      status: candState.status,
      page: candState.page,
      perPage: candState.perPage
    });
    const { rows, total } = toRows(data);
    candState.rows = rows;
    candState.total = total;
    candState.loaded = true;
    candState.loading = false;
  } catch (e) {
    candState.loading = false;
    candState.error = e.message || '名单加载失败';
  }
}

function loadTab(name, force) {
  if (name === 'rules') loadRules(force);
  else if (name === 'sessions') loadSessions(force);
  else loadCandidates(force);
}

function onTabChange(name) {
  tab.value = name;
  loadTab(name, false);
}

function changeGroup(chip) {
  activeStatusId.value = chip.statusId;
  queue.status = chip.statusId === 'ALL' ? '' : chip.statusName;
  queue.page = 1;
  loadQueue(true);
}

function onQueuePage(page) {
  queue.page = page;
  loadQueue(true);
}

function onSessPage(page) {
  sessState.page = page;
  loadSessions(true);
}

function onCandPage(page) {
  candState.page = page;
  loadCandidates(true);
}

function onCandFilter() {
  candState.page = 1;
  loadCandidates(true);
}

function clearCandFilter() {
  candState.status = '';
  candState.page = 1;
  loadCandidates(true);
}

function onWindowChange() {
  if (!dateStart.value || !dateEnd.value) {
    winTip.value = '请选择完整的考期起止';
    return;
  }
  if (dateStart.value > dateEnd.value) {
    winTip.value = '起始日期不能晚于结束日期';
    ElMessage.warning('起始日期不能晚于结束日期');
    return;
  }
  winTip.value = '';
  queue.page = 1;
  loadStat();
  loadQueue(true);
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await loadStat();
    await loadQueue(false);
    if (selectedId.value) {
      await loadDetail();
      await loadTimeline();
      loadTab(tab.value, true);
    }
  } finally {
    refreshing.value = false;
  }
}

function locateQueue(node) {
  if (!node || node.examId !== selectedId.value) return;
  flashId.value = node.examId;
  const node2 = queueBody.value && queueBody.value.querySelector('.kwg-card.is-active');
  if (node2 && node2.scrollIntoView) node2.scrollIntoView({ block: 'nearest' });
  window.setTimeout(() => {
    if (flashId.value === node.examId) flashId.value = '';
  }, 1200);
}

function formPath(table) {
  return '/app/' + (APP_ID || 'lnfumi') + '/dynamic/' + table + '/form';
}

function openPaper() {
  if (!detail.value || !detail.value.paperId) return;
  formDlg.mode = 'view';
  formDlg.id = detail.value.paperId;
  formDlg.title = '试卷 · 查看';
  formDlg.tip = '关联试卷以平台生成的表单页只读渲染，字段校验、字典翻译与权限由生成页负责。';
  formDlg.path = formPath('lc_paper_lnfumi');
  formDlg.open = true;
}

function openRule(row) {
  if (!row || !row.ruleId) return;
  formDlg.mode = 'view';
  formDlg.id = row.ruleId;
  formDlg.title = '考试规则 · 查看';
  formDlg.tip = '规则行的唯一写入口是规则列表/表单，本页只读核对，不在此改规则。';
  formDlg.path = formPath('lc_exam_rule_lnfumi');
  formDlg.open = true;
}

function openSession(row) {
  if (!row || !row.sessionId) return;
  formDlg.mode = 'view';
  formDlg.id = row.sessionId;
  formDlg.title = '考试场次 · 查看';
  formDlg.tip = '场次详情以平台生成的表单页只读渲染；补排只在这里追加，修改仍在场次列表。';
  formDlg.path = formPath('lc_exam_session_lnfumi');
  formDlg.open = true;
}

function onFormSuccess() {
  formDlg.open = false;
  ElMessage.success('已保存，正在重取当前考试数据');
  loadDetail();
  loadTimeline();
  loadTab(tab.value, true);
  loadStat();
}

function onFormSwitch(payload) {
  if (!payload) return;
  formDlg.mode = payload.mode || 'view';
  formDlg.id = payload.id != null ? payload.id : formDlg.id;
}

function goRuleList() {
  ElMessage.info('规则新增与停用在「考试规则」列表中办理');
}

function openAdd() {
  if (!detail.value) return;
  addDlg.form.name = '';
  addDlg.form.start = '';
  addDlg.form.end = '';
  addDlg.form.remark = '';
  addDlg.open = true;
}

async function submitAdd() {
  if (!addCanSubmit.value || !detail.value) return;
  addDlg.submitting = true;
  const f = { ...addDlg.form };
  try {
    const created = await request({
      url: SESSION_CREATE,
      method: 'post',
      data: {
        session_name: String(f.name || '').trim(),
        session_start: f.start,
        session_end: f.end,
        duration_minutes: addDuration.value,
        session_status: '未开始',
        session_remark: f.remark || ''
      },
      headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
    });
    if (!created || (created.code !== 200 && created.code !== 0)) {
      throw new Error((created && (created.msg || created.message)) || '场次创建失败');
    }
    const newId = created.data != null ? String(created.data) : '';
    try {
      await call(SVC.bind, {
        examId: selectedId.value,
        sessionName: String(f.name || '').trim(),
        sessionStart: f.start
      });
    } catch (bindErr) {
      ElMessage.warning('场次已建（' + (newId || '新行') + '），但未挂到本考试：请在考试场次列表补挂');
    }
    addDlg.open = false;
    ElMessage.success('已补排 1 个场次，正在重取场次与队列');
    sessState.page = 1;
    await loadSessions(true);
    loadStat();
    loadQueue(false);
    loadDetail();
  } catch (e) {
    ElMessage.error(e.message || '补排失败');
  } finally {
    addDlg.submitting = false;
  }
}

function openPublish() {
  if (!canPublish.value) {
    ElMessage.warning(publishReason.value || '当前不可发布');
    return;
  }
  pubDlg.open = true;
}

async function confirmPublish() {
  if (!detail.value || pubDlg.submitting) return;
  pubDlg.submitting = true;
  try {
    const affected = affectedOf(await call(SVC.publish, { examId: selectedId.value }));
    if (affected <= 0) {
      ElMessage.warning('状态已变化或无场次/规则全停用，已阻断');
      await refreshAll();
    } else {
      ElMessage.success('已发布，状态改为进行中');
      await refreshAll();
      loadTab(tab.value, true);
    }
    pubDlg.open = false;
  } catch (e) {
    ElMessage.error(e.message || '发布失败');
  } finally {
    pubDlg.submitting = false;
  }
}

onMounted(async () => {
  await loadStat();
  await loadQueue(true);
});

return (_ctx, _cache) => {
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[23] || (_cache[23] = createElementVNode("span", { class: "kwg-top__cap" }, "考期", -1)),
        createVNode(_component_el_date_picker, {
          modelValue: dateStart.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((dateStart).value = $event)),
          class: "kwg-top__date",
          type: "date",
          size: "small",
          "value-format": "YYYY-MM-DD",
          placeholder: "起始",
          clearable: false,
          onChange: onWindowChange
        }, null, 8, ["modelValue"]),
        _cache[24] || (_cache[24] = createElementVNode("span", { class: "kwg-top__dash" }, "至", -1)),
        createVNode(_component_el_date_picker, {
          modelValue: dateEnd.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((dateEnd).value = $event)),
          class: "kwg-top__date",
          type: "date",
          size: "small",
          "value-format": "YYYY-MM-DD",
          placeholder: "结束",
          clearable: false,
          onChange: onWindowChange
        }, null, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_4, [
        _cache[25] || (_cache[25] = createElementVNode("span", { class: "kwg-top__cap" }, "数据截至", -1)),
        createElementVNode("b", _hoisted_5, toDisplayString(dataTime.value || '—'), 1),
        (winTip.value)
          ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(winTip.value), 1))
          : createCommentVNode("", true)
      ]),
      createElementVNode("button", {
        class: "kwg-btn kwg-btn--ghost kwg-top__refresh",
        disabled: refreshing.value,
        onClick: refreshAll
      }, [
        createElementVNode("span", {
          class: normalizeClass(["kwg-spin", { 'is-on': refreshing.value }])
        }, "↻", 2),
        createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
      ], 8, _hoisted_7)
    ]),
    createElementVNode("div", _hoisted_8, [
      createElementVNode("aside", _hoisted_9, [
        createElementVNode("div", _hoisted_10, [
          createElementVNode("div", _hoisted_11, [
            _cache[26] || (_cache[26] = createTextVNode(" 待办队列 ", -1)),
            createElementVNode("span", _hoisted_12, toDisplayString(queue.total) + " 场", 1)
          ]),
          createElementVNode("div", _hoisted_13, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
              return (openBlock(), createElementBlock("button", {
                key: chip.statusId,
                class: normalizeClass(["kwg-chip", { 'is-on': activeStatusId.value === chip.statusId }]),
                title: '只看「' + chip.statusName + '」',
                onClick: $event => (changeGroup(chip))
              }, [
                createTextVNode(toDisplayString(chip.statusName) + " ", 1),
                createElementVNode("b", null, toDisplayString(chip.cnt), 1)
              ], 10, _hoisted_14))
            }), 128))
          ])
        ]),
        createElementVNode("div", {
          ref_key: "queueBody",
          ref: queueBody,
          class: "kwg-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[4] || (_cache[4] = withKeys(withModifiers($event => (moveSelection(1)), ["prevent"]), ["down"])),
            _cache[5] || (_cache[5] = withKeys(withModifiers($event => (moveSelection(-1)), ["prevent"]), ["up"]))
          ]
        }, [
          (queue.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_15, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "kwg-skel__card"
                  })
                }), 64))
              ]))
            : (queue.error)
              ? (openBlock(), createElementBlock("div", _hoisted_16, [
                  createElementVNode("span", null, toDisplayString(queue.error), 1),
                  createElementVNode("button", {
                    class: "kwg-btn kwg-btn--ghost",
                    onClick: _cache[2] || (_cache[2] = $event => (loadQueue(false)))
                  }, "重试")
                ]))
              : (!queue.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_17, [
                    _cache[27] || (_cache[27] = createElementVNode("span", null, "该状态暂无考试", -1)),
                    createElementVNode("button", {
                      class: "kwg-btn kwg-btn--ghost",
                      onClick: _cache[3] || (_cache[3] = $event => (changeGroup(chips.value[0])))
                    }, "切回全部")
                  ]))
                : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(queue.rows, (row) => {
            return (openBlock(), createElementBlock("button", {
              key: row.examId,
              class: normalizeClass(["kwg-card", { 'is-active': row.examId === selectedId.value, 'is-flash': row.examId === flashId.value }]),
              "aria-selected": row.examId === selectedId.value ? 'true' : 'false',
              title: row.examName,
              onClick: $event => (selectExam(row))
            }, [
              createElementVNode("div", _hoisted_19, [
                createElementVNode("span", _hoisted_20, toDisplayString(row.examName), 1),
                createElementVNode("span", {
                  class: normalizeClass(["kwg-tag", statusTone(row.statusName)])
                }, toDisplayString(row.statusName), 3)
              ]),
              createElementVNode("div", _hoisted_21, [
                createElementVNode("span", _hoisted_22, toDisplayString(row.examCode), 1),
                createElementVNode("span", _hoisted_23, toDisplayString(row.startTime) + " 开考", 1)
              ]),
              createElementVNode("div", _hoisted_24, [
                createElementVNode("span", null, [
                  _cache[28] || (_cache[28] = createTextVNode("场次 ", -1)),
                  createElementVNode("b", null, toDisplayString(row.sessionCnt), 1)
                ]),
                createElementVNode("span", null, [
                  _cache[29] || (_cache[29] = createTextVNode("启用规则 ", -1)),
                  createElementVNode("b", {
                    class: normalizeClass({ 'is-warn': Number(row.ruleEnabledCnt) === 0 })
                  }, toDisplayString(row.ruleEnabledCnt), 3)
                ]),
                createElementVNode("span", _hoisted_25, toDisplayString(row.publishScope), 1)
              ])
            ], 10, _hoisted_18))
          }), 128))
        ], 544),
        createElementVNode("div", _hoisted_26, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "total, prev, pager, next",
            total: queue.total,
            "page-size": queue.perPage,
            "current-page": queue.page,
            onCurrentChange: onQueuePage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_27, [
        createElementVNode("div", _hoisted_28, [
          createElementVNode("div", _hoisted_29, [
            _cache[30] || (_cache[30] = createTextVNode(" 考试详情 ", -1)),
            (detail.value)
              ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: normalizeClass(["kwg-tag", statusTone(detail.value.statusName)])
                }, toDisplayString(detail.value.statusName), 3))
              : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("div", _hoisted_30, [
          (detailState.loading && !detail.value)
            ? (openBlock(), createElementBlock("div", _hoisted_31, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "kwg-skel__line"
                  })
                }), 64))
              ]))
            : (detailState.error)
              ? (openBlock(), createElementBlock("div", _hoisted_32, [
                  createElementVNode("span", null, toDisplayString(detailState.error), 1),
                  createElementVNode("button", {
                    class: "kwg-btn kwg-btn--ghost",
                    onClick: _cache[6] || (_cache[6] = $event => (loadDetail()))
                  }, "重试")
                ]))
              : (!detail.value)
                ? (openBlock(), createElementBlock("div", _hoisted_33, [...(_cache[31] || (_cache[31] = [
                    createElementVNode("span", null, "先在左栏选择一场考试", -1)
                  ]))]))
                : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    createElementVNode("div", _hoisted_34, [
                      createElementVNode("div", _hoisted_35, [
                        _cache[32] || (_cache[32] = createElementVNode("span", { class: "kwg-desc__k" }, "考试名称", -1)),
                        createElementVNode("span", _hoisted_36, toDisplayString(detail.value.examName), 1)
                      ]),
                      createElementVNode("div", _hoisted_37, [
                        _cache[33] || (_cache[33] = createElementVNode("span", { class: "kwg-desc__k" }, "考试编码", -1)),
                        createElementVNode("span", _hoisted_38, toDisplayString(detail.value.examCode), 1)
                      ]),
                      createElementVNode("div", _hoisted_39, [
                        _cache[34] || (_cache[34] = createElementVNode("span", { class: "kwg-desc__k" }, "发布范围", -1)),
                        createElementVNode("span", _hoisted_40, toDisplayString(detail.value.publishScope || '—'), 1)
                      ]),
                      createElementVNode("div", _hoisted_41, [
                        _cache[35] || (_cache[35] = createElementVNode("span", { class: "kwg-desc__k" }, "开考时间", -1)),
                        createElementVNode("span", _hoisted_42, toDisplayString(detail.value.startTime || '—'), 1)
                      ]),
                      createElementVNode("div", _hoisted_43, [
                        _cache[36] || (_cache[36] = createElementVNode("span", { class: "kwg-desc__k" }, "截止时间", -1)),
                        createElementVNode("span", _hoisted_44, toDisplayString(detail.value.endTime || '—'), 1)
                      ]),
                      createElementVNode("div", _hoisted_45, [
                        _cache[37] || (_cache[37] = createElementVNode("span", { class: "kwg-desc__k" }, "关联试卷", -1)),
                        createElementVNode("span", _hoisted_46, [
                          (detail.value.paperId)
                            ? (openBlock(), createElementBlock("a", {
                                key: 0,
                                class: "kwg-link",
                                href: "javascript:void(0)",
                                title: '查看试卷：' + (detail.value.paperName || ''),
                                onClick: openPaper
                              }, toDisplayString(detail.value.paperName || detail.value.paperCode || '查看试卷'), 9, _hoisted_47))
                            : (openBlock(), createElementBlock("span", _hoisted_48, "未关联试卷"))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_49, [
                        _cache[38] || (_cache[38] = createElementVNode("span", { class: "kwg-desc__k" }, "考生须知", -1)),
                        createElementVNode("span", _hoisted_50, [
                          (detail.value.attachment)
                            ? (openBlock(), createElementBlock("span", _hoisted_51, "已上传附件（" + toDisplayString(detail.value.attachment) + "）", 1))
                            : (openBlock(), createElementBlock("span", _hoisted_52, "未上传须知"))
                        ])
                      ]),
                      createElementVNode("div", _hoisted_53, [
                        _cache[39] || (_cache[39] = createElementVNode("span", { class: "kwg-desc__k" }, "监考说明", -1)),
                        createElementVNode("span", _hoisted_54, toDisplayString(detail.value.examInvigilate || '—'), 1)
                      ])
                    ]),
                    createVNode(_component_el_tabs, {
                      modelValue: tab.value,
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((tab).value = $event)),
                      class: "kwg-tabs",
                      onTabChange: onTabChange
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_tab_pane, { name: "rules" }, {
                          label: withCtx(() => [
                            createElementVNode("span", _hoisted_55, [
                              _cache[40] || (_cache[40] = createTextVNode("规则 ", -1)),
                              createElementVNode("b", null, toDisplayString(rulesState.loaded ? rulesState.rows.length : '…'), 1)
                            ])
                          ]),
                          default: withCtx(() => [
                            (rulesState.loading)
                              ? (openBlock(), createElementBlock("div", _hoisted_56, "加载中…"))
                              : (rulesState.error)
                                ? (openBlock(), createElementBlock("div", _hoisted_57, [
                                    createElementVNode("span", null, toDisplayString(rulesState.error), 1),
                                    createElementVNode("button", {
                                      class: "kwg-btn kwg-btn--ghost",
                                      onClick: _cache[7] || (_cache[7] = $event => (loadRules(true)))
                                    }, "重试")
                                  ]))
                                : (!rulesState.rows.length)
                                  ? (openBlock(), createElementBlock("div", _hoisted_58, [
                                      _cache[41] || (_cache[41] = createElementVNode("span", null, "该考试还没设规则", -1)),
                                      createElementVNode("button", {
                                        class: "kwg-btn kwg-btn--ghost",
                                        onClick: goRuleList
                                      }, "去规则列表")
                                    ]))
                                  : (openBlock(), createBlock(_component_el_table, {
                                      key: 3,
                                      data: rulesState.rows,
                                      size: "small",
                                      border: "",
                                      class: "kwg-table"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_el_table_column, {
                                          prop: "durationMinutes",
                                          label: "时长(分)",
                                          width: "76",
                                          align: "right"
                                        }),
                                        createVNode(_component_el_table_column, {
                                          prop: "attemptMax",
                                          label: "交卷次数",
                                          width: "76",
                                          align: "right"
                                        }),
                                        createVNode(_component_el_table_column, {
                                          label: "切屏/离屏",
                                          width: "90",
                                          align: "center"
                                        }, {
                                          default: withCtx(({ row }) => [
                                            createTextVNode(toDisplayString(row.switchMax) + " / " + toDisplayString(row.leaveMax), 1)
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(_component_el_table_column, {
                                          label: "乱序",
                                          width: "96",
                                          align: "center"
                                        }, {
                                          default: withCtx(({ row }) => [
                                            createTextVNode(toDisplayString(switchText(row.randomQuestion)) + " · " + toDisplayString(switchText(row.randomOption)), 1)
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(_component_el_table_column, {
                                          label: "显示答案",
                                          width: "80",
                                          align: "center"
                                        }, {
                                          default: withCtx(({ row }) => [
                                            createTextVNode(toDisplayString(switchText(row.showAnswer)), 1)
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(_component_el_table_column, {
                                          prop: "lateMinutes",
                                          label: "迟到(分)",
                                          width: "76",
                                          align: "right"
                                        }),
                                        createVNode(_component_el_table_column, {
                                          label: "状态",
                                          width: "72",
                                          align: "center"
                                        }, {
                                          default: withCtx(({ row }) => [
                                            createElementVNode("span", {
                                              class: normalizeClass(["kwg-tag", row.ruleStatus === '启用' ? 'is-on' : 'is-off'])
                                            }, toDisplayString(row.ruleStatus), 3)
                                          ]),
                                          _: 1
                                        }),
                                        createVNode(_component_el_table_column, {
                                          label: "操作",
                                          width: "80",
                                          align: "center"
                                        }, {
                                          default: withCtx(({ row }) => [
                                            createElementVNode("button", {
                                              class: "kwg-link",
                                              onClick: $event => (openRule(row))
                                            }, "维护规则", 8, _hoisted_59)
                                          ]),
                                          _: 1
                                        })
                                      ]),
                                      _: 1
                                    }, 8, ["data"]))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_tab_pane, { name: "sessions" }, {
                          label: withCtx(() => [
                            createElementVNode("span", _hoisted_60, [
                              _cache[42] || (_cache[42] = createTextVNode("场次 ", -1)),
                              createElementVNode("b", null, toDisplayString(sessState.loaded ? sessState.total : '…'), 1)
                            ])
                          ]),
                          default: withCtx(() => [
                            createElementVNode("div", _hoisted_61, [
                              createElementVNode("span", _hoisted_62, "开考 " + toDisplayString(detail.value.startTime) + " ~ 截止 " + toDisplayString(detail.value.endTime) + "；既有场次越出该窗口只作提示，不隐藏", 1),
                              createElementVNode("button", {
                                class: "kwg-btn kwg-btn--primary kwg-btn--mini",
                                onClick: openAdd
                              }, "补排场次")
                            ]),
                            (sessState.loading)
                              ? (openBlock(), createElementBlock("div", _hoisted_63, "加载中…"))
                              : (sessState.error)
                                ? (openBlock(), createElementBlock("div", _hoisted_64, [
                                    createElementVNode("span", null, toDisplayString(sessState.error), 1),
                                    createElementVNode("button", {
                                      class: "kwg-btn kwg-btn--ghost",
                                      onClick: _cache[8] || (_cache[8] = $event => (loadSessions(true)))
                                    }, "重试")
                                  ]))
                                : (!sessState.rows.length)
                                  ? (openBlock(), createElementBlock("div", _hoisted_65, [
                                      _cache[43] || (_cache[43] = createElementVNode("span", null, "该考试还没有场次", -1)),
                                      createElementVNode("button", {
                                        class: "kwg-btn kwg-btn--ghost",
                                        onClick: openAdd
                                      }, "补排场次")
                                    ]))
                                  : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                      createVNode(_component_el_table, {
                                        data: sessState.rows,
                                        size: "small",
                                        border: "",
                                        class: "kwg-table"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_table_column, {
                                            prop: "sessionName",
                                            label: "场次名称",
                                            "min-width": "150",
                                            "show-overflow-tooltip": ""
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "sessionStart",
                                            label: "开始",
                                            width: "118"
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "sessionEnd",
                                            label: "结束",
                                            width: "60"
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "durationMinutes",
                                            label: "时长(分)",
                                            width: "76",
                                            align: "right"
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "candidateCnt",
                                            label: "名单",
                                            width: "60",
                                            align: "right"
                                          }),
                                          createVNode(_component_el_table_column, {
                                            label: "状态",
                                            width: "84",
                                            align: "center"
                                          }, {
                                            default: withCtx(({ row }) => [
                                              createElementVNode("span", {
                                                class: normalizeClass(["kwg-tag", sessionTone(row.sessionStatus)])
                                              }, toDisplayString(row.sessionStatus), 3)
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(_component_el_table_column, {
                                            label: "窗口",
                                            width: "70",
                                            align: "center"
                                          }, {
                                            default: withCtx(({ row }) => [
                                              (outOfWindow(row))
                                                ? (openBlock(), createElementBlock("span", _hoisted_66, "越窗"))
                                                : (openBlock(), createElementBlock("span", _hoisted_67, "窗口内"))
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(_component_el_table_column, {
                                            label: "操作",
                                            width: "60",
                                            align: "center"
                                          }, {
                                            default: withCtx(({ row }) => [
                                              createElementVNode("button", {
                                                class: "kwg-link",
                                                onClick: $event => (openSession(row))
                                              }, "详情", 8, _hoisted_68)
                                            ]),
                                            _: 1
                                          })
                                        ]),
                                        _: 1
                                      }, 8, ["data"]),
                                      createElementVNode("div", _hoisted_69, [
                                        createVNode(_component_el_pagination, {
                                          small: "",
                                          layout: "total, prev, pager, next",
                                          total: sessState.total,
                                          "page-size": sessState.perPage,
                                          "current-page": sessState.page,
                                          onCurrentChange: onSessPage
                                        }, null, 8, ["total", "page-size", "current-page"])
                                      ])
                                    ], 64))
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_tab_pane, { name: "candidates" }, {
                          label: withCtx(() => [
                            createElementVNode("span", _hoisted_70, [
                              _cache[44] || (_cache[44] = createTextVNode("名单 ", -1)),
                              createElementVNode("b", null, toDisplayString(candState.loaded ? candState.total : '…'), 1)
                            ])
                          ]),
                          default: withCtx(() => [
                            createElementVNode("div", _hoisted_71, [
                              createVNode(_component_el_select, {
                                modelValue: candState.status,
                                "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((candState.status) = $event)),
                                size: "small",
                                class: "kwg-select",
                                placeholder: "全部考生状态",
                                onChange: onCandFilter
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_option, {
                                    label: "全部考生状态",
                                    value: ""
                                  }),
                                  createVNode(_component_el_option, {
                                    label: "待入场",
                                    value: "待入场"
                                  }),
                                  createVNode(_component_el_option, {
                                    label: "作答中",
                                    value: "作答中"
                                  }),
                                  createVNode(_component_el_option, {
                                    label: "已交卷",
                                    value: "已交卷"
                                  }),
                                  createVNode(_component_el_option, {
                                    label: "缺考",
                                    value: "缺考"
                                  })
                                ]),
                                _: 1
                              }, 8, ["modelValue"]),
                              _cache[45] || (_cache[45] = createElementVNode("span", { class: "kwg-muted" }, "下达与撤下在考生名单台账办理", -1))
                            ]),
                            (candState.loading)
                              ? (openBlock(), createElementBlock("div", _hoisted_72, "加载中…"))
                              : (candState.error)
                                ? (openBlock(), createElementBlock("div", _hoisted_73, [
                                    createElementVNode("span", null, toDisplayString(candState.error), 1),
                                    createElementVNode("button", {
                                      class: "kwg-btn kwg-btn--ghost",
                                      onClick: _cache[10] || (_cache[10] = $event => (loadCandidates(true)))
                                    }, "重试")
                                  ]))
                                : (!candState.rows.length)
                                  ? (openBlock(), createElementBlock("div", _hoisted_74, [
                                      createElementVNode("span", null, toDisplayString(candState.status ? '该状态下没有考生' : '该考试还没下达名单'), 1),
                                      (candState.status)
                                        ? (openBlock(), createElementBlock("button", {
                                            key: 0,
                                            class: "kwg-btn kwg-btn--ghost",
                                            onClick: clearCandFilter
                                          }, "清除筛选"))
                                        : (openBlock(), createElementBlock("span", _hoisted_75, "下达入口在考生名单台账"))
                                    ]))
                                  : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                      createVNode(_component_el_table, {
                                        data: candState.rows,
                                        size: "small",
                                        border: "",
                                        class: "kwg-table"
                                      }, {
                                        default: withCtx(() => [
                                          createVNode(_component_el_table_column, {
                                            prop: "studentNo",
                                            label: "学号",
                                            width: "100"
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "studentName",
                                            label: "姓名",
                                            width: "110",
                                            "show-overflow-tooltip": ""
                                          }),
                                          createVNode(_component_el_table_column, {
                                            label: "状态",
                                            width: "84",
                                            align: "center"
                                          }, {
                                            default: withCtx(({ row }) => [
                                              createElementVNode("span", {
                                                class: normalizeClass(["kwg-tag", candTone(row.statusName)])
                                              }, toDisplayString(row.statusName), 3)
                                            ]),
                                            _: 1
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "admitTime",
                                            label: "入场",
                                            width: "118"
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "submitTime",
                                            label: "交卷",
                                            width: "118"
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "sessionName",
                                            label: "所属场次",
                                            "min-width": "130",
                                            "show-overflow-tooltip": ""
                                          }),
                                          createVNode(_component_el_table_column, {
                                            prop: "absentReason",
                                            label: "缺考原因",
                                            "min-width": "110",
                                            "show-overflow-tooltip": ""
                                          })
                                        ]),
                                        _: 1
                                      }, 8, ["data"]),
                                      createElementVNode("div", _hoisted_76, [
                                        createVNode(_component_el_pagination, {
                                          small: "",
                                          layout: "total, prev, pager, next",
                                          total: candState.total,
                                          "page-size": candState.perPage,
                                          "current-page": candState.page,
                                          onCurrentChange: onCandPage
                                        }, null, 8, ["total", "page-size", "current-page"])
                                      ])
                                    ], 64))
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"])
                  ], 64))
        ])
      ]),
      createElementVNode("aside", _hoisted_77, [
        _cache[51] || (_cache[51] = createElementVNode("div", { class: "kwg-col__head" }, [
          createElementVNode("div", { class: "kwg-col__title" }, "处置")
        ], -1)),
        createElementVNode("div", _hoisted_78, [
          (!detail.value)
            ? (openBlock(), createElementBlock("div", _hoisted_79, [...(_cache[46] || (_cache[46] = [
                createElementVNode("span", null, "选中考试后显示处置动作", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_80, [
                  _cache[47] || (_cache[47] = createElementVNode("span", { class: "kwg-muted" }, "当前状态", -1)),
                  createElementVNode("span", {
                    class: normalizeClass(["kwg-tag", statusTone(detail.value.statusName)])
                  }, toDisplayString(detail.value.statusName), 3)
                ]),
                createElementVNode("ul", _hoisted_81, [
                  createElementVNode("li", {
                    class: normalizeClass({ 'is-ok': detail.value.sessionCnt > 0 })
                  }, [
                    createElementVNode("i", null, toDisplayString(detail.value.sessionCnt > 0 ? '✓' : '✗'), 1),
                    createTextVNode(" 场次 " + toDisplayString(detail.value.sessionCnt) + " 场 ", 1)
                  ], 2),
                  createElementVNode("li", {
                    class: normalizeClass({ 'is-ok': detail.value.ruleEnabledCnt > 0 })
                  }, [
                    createElementVNode("i", null, toDisplayString(detail.value.ruleEnabledCnt > 0 ? '✓' : '✗'), 1),
                    createTextVNode(" 启用规则 " + toDisplayString(detail.value.ruleEnabledCnt) + " 条 / 共 " + toDisplayString(detail.value.ruleCnt) + " 条 ", 1)
                  ], 2),
                  createElementVNode("li", {
                    class: normalizeClass({ 'is-ok': detail.value.candidateCnt > 0 })
                  }, [
                    createElementVNode("i", null, toDisplayString(detail.value.candidateCnt > 0 ? '✓' : '✗'), 1),
                    createTextVNode(" 名单 " + toDisplayString(detail.value.candidateCnt) + " 人 ", 1)
                  ], 2)
                ]),
                createElementVNode("button", {
                  class: "kwg-btn kwg-btn--primary kwg-act__publish",
                  disabled: !canPublish.value,
                  title: publishReason.value || '发布该考试（待发布 → 进行中）',
                  onClick: openPublish
                }, " 发布 ", 8, _hoisted_82),
                createElementVNode("p", {
                  class: normalizeClass(["kwg-act__reason", { 'is-block': !!publishReason.value }])
                }, toDisplayString(publishReason.value || '校验通过，可发布'), 3),
                _cache[49] || (_cache[49] = createElementVNode("div", { class: "kwg-tl__head" }, [
                  createElementVNode("span", null, "处置时间轴"),
                  createElementVNode("span", {
                    class: "kwg-tl__note",
                    title: "按业务时间戳推演，无状态变更前后值"
                  }, "降级")
                ], -1)),
                (tlState.loading)
                  ? (openBlock(), createElementBlock("div", _hoisted_83, "加载中…"))
                  : (tlState.error)
                    ? (openBlock(), createElementBlock("div", _hoisted_84, [
                        createElementVNode("span", null, toDisplayString(tlState.error), 1),
                        createElementVNode("button", {
                          class: "kwg-btn kwg-btn--ghost",
                          onClick: _cache[12] || (_cache[12] = $event => (loadTimeline()))
                        }, "重试")
                      ]))
                    : (!tlState.rows.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_85, [
                          _cache[48] || (_cache[48] = createElementVNode("span", null, "暂无处置动作", -1)),
                          createElementVNode("button", {
                            class: "kwg-btn kwg-btn--ghost",
                            onClick: _cache[13] || (_cache[13] = $event => (loadTimeline()))
                          }, "刷新")
                        ]))
                      : (openBlock(), createBlock(_component_el_timeline, {
                          key: 3,
                          class: "kwg-tl"
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(tlState.rows, (node, idx) => {
                              return (openBlock(), createBlock(_component_el_timeline_item, {
                                key: node.eventType + idx,
                                timestamp: node.eventTime,
                                placement: "top",
                                color: idx === 0 ? '#1B5FA8' : '#B9C4D4',
                                size: "normal"
                              }, {
                                default: withCtx(() => [
                                  createElementVNode("button", {
                                    class: "kwg-tl__node",
                                    onClick: $event => (locateQueue(node))
                                  }, [
                                    createElementVNode("span", _hoisted_87, toDisplayString(node.eventType), 1),
                                    createElementVNode("span", _hoisted_88, toDisplayString(node.eventTitle), 1),
                                    createElementVNode("span", _hoisted_89, "操作人 " + toDisplayString(node.actorName), 1)
                                  ], 8, _hoisted_86)
                                ]),
                                _: 2
                              }, 1032, ["timestamp", "color"]))
                            }), 128))
                          ]),
                          _: 1
                        })),
                _cache[50] || (_cache[50] = createElementVNode("p", { class: "kwg-tl__foot" }, "时间轴按业务时间戳（创建/规则/场次/名单）推演，无状态变更前后值。", -1))
              ], 64))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "kwg-dlg"
    }, {
      default: withCtx(() => [
        createElementVNode("p", _hoisted_90, toDisplayString(formDlg.tip), 1),
        createElementVNode("p", _hoisted_91, toDisplayString(formDlg.path), 1),
        (formDlg.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formDlg.path,
              mode: formDlg.mode,
              id: formDlg.id,
              onSuccess: onFormSuccess,
              onSwitchMode: onFormSwitch
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: addDlg.open,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((addDlg.open) = $event)),
      title: "补排场次",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      class: "kwg-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kwg-btn kwg-btn--ghost",
          onClick: _cache[19] || (_cache[19] = $event => (addDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "kwg-btn kwg-btn--primary",
          disabled: !addCanSubmit.value || addDlg.submitting,
          onClick: submitAdd
        }, toDisplayString(addDlg.submitting ? '提交中…' : '提交补排'), 9, _hoisted_95)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_92, " 该考试窗口 " + toDisplayString(detail.value ? detail.value.startTime : '') + " ~ " + toDisplayString(detail.value ? detail.value.endTime : '') + "；越出窗口不予提交，提交后自动挂到本考试。 ", 1),
        createVNode(_component_el_form, {
          "label-width": "88px",
          size: "small",
          class: "kwg-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "场次名称",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: addDlg.form.name,
                  "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((addDlg.form.name) = $event)),
                  maxlength: "100",
                  placeholder: "如：2026-11-01 第 3 场"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "开始时间",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: addDlg.form.start,
                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((addDlg.form.start) = $event)),
                  type: "datetime",
                  "value-format": "YYYY-MM-DD HH:mm:ss",
                  placeholder: "选择开始时间",
                  class: "kwg-form__date"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "结束时间",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_date_picker, {
                  modelValue: addDlg.form.end,
                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((addDlg.form.end) = $event)),
                  type: "datetime",
                  "value-format": "YYYY-MM-DD HH:mm:ss",
                  placeholder: "选择结束时间",
                  class: "kwg-form__date"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "场次时长" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_93, toDisplayString(addDuration.value > 0 ? addDuration.value + ' 分钟' : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "备注" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: addDlg.form.remark,
                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((addDlg.form.remark) = $event)),
                  maxlength: "255",
                  placeholder: "选填"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (addErrors.value.length)
          ? (openBlock(), createElementBlock("ul", _hoisted_94, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(addErrors.value, (err, i) => {
                return (openBlock(), createElementBlock("li", { key: i }, toDisplayString(err), 1))
              }), 128))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: pubDlg.open,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((pubDlg.open) = $event)),
      title: "发布确认",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "kwg-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kwg-btn kwg-btn--ghost",
          onClick: _cache[21] || (_cache[21] = $event => (pubDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "kwg-btn kwg-btn--primary",
          disabled: pubDlg.submitting,
          onClick: confirmPublish
        }, toDisplayString(pubDlg.submitting ? '发布中…' : '确认发布'), 9, _hoisted_96)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "考试" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? detail.value.examName : '') + "（" + toDisplayString(detail.value ? detail.value.examCode : '') + "）", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "状态流转" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? detail.value.statusName : '') + " → 进行中", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "场次" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? detail.value.sessionCnt : 0) + " 场", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "启用规则" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? detail.value.ruleEnabledCnt : 0) + " 条 / 共 " + toDisplayString(detail.value ? detail.value.ruleCnt : 0) + " 条", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "名单" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? detail.value.candidateCnt : 0) + " 人", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[52] || (_cache[52] = createElementVNode("p", { class: "kwg-dlg__tip" }, "发布后该考试进入「进行中」，名单下达阶段随即命中；不可自动回退。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f7afaf30"]]);

export { Page, Page as default };
