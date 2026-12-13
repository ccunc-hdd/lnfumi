const { ref, computed, reactive, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, Fragment, renderList, normalizeClass, createVNode, withKeys, withDirectives, withModifiers, normalizeStyle, createCommentVNode, withCtx, createBlock, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "bz-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "bz-hero" };
const _hoisted_3 = { class: "bz-hero__chips" };
const _hoisted_4 = { class: "bz-chip" };
const _hoisted_5 = { class: "bz-hero__tools" };
const _hoisted_6 = { class: "bz-hero__time" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = ["disabled"];
const _hoisted_9 = { class: "bz-body" };
const _hoisted_10 = { class: "bz-aside" };
const _hoisted_11 = { class: "bz-aside__head" };
const _hoisted_12 = { class: "bz-aside__segs" };
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "bz-aside__segs" };
const _hoisted_15 = ["onClick"];
const _hoisted_16 = { class: "bz-aside__list" };
const _hoisted_17 = {
  key: 0,
  class: "bz-error bz-error--sm"
};
const _hoisted_18 = ["onClick", "onKeydown"];
const _hoisted_19 = { class: "bz-card__top" };
const _hoisted_20 = ["title"];
const _hoisted_21 = { class: "bz-card__badge" };
const _hoisted_22 = { class: "bz-card__meta" };
const _hoisted_23 = { class: "bz-card__code" };
const _hoisted_24 = ["title"];
const _hoisted_25 = {
  key: 0,
  class: "bz-empty bz-empty--sm"
};
const _hoisted_26 = { class: "bz-aside__foot" };
const _hoisted_27 = { class: "bz-main" };
const _hoisted_28 = { class: "bz-work" };
const _hoisted_29 = {
  key: 0,
  class: "bz-work__guard"
};
const _hoisted_30 = { class: "bz-work__id" };
const _hoisted_31 = { class: "bz-work__nameline" };
const _hoisted_32 = ["title"];
const _hoisted_33 = { class: "bz-work__code" };
const _hoisted_34 = {
  key: 0,
  class: "bz-work__danger"
};
const _hoisted_35 = {
  key: 1,
  class: "bz-work__sub"
};
const _hoisted_36 = { class: "bz-work__metrics" };
const _hoisted_37 = { class: "bz-met bz-met--a" };
const _hoisted_38 = { class: "bz-met__num" };
const _hoisted_39 = { class: "bz-met bz-met--b" };
const _hoisted_40 = { class: "bz-met__num" };
const _hoisted_41 = { class: "bz-met bz-met--c" };
const _hoisted_42 = { class: "bz-met__num" };
const _hoisted_43 = { class: "bz-met bz-met--d" };
const _hoisted_44 = { class: "bz-met__num" };
const _hoisted_45 = { class: "bz-work__actions" };
const _hoisted_46 = ["disabled", "title"];
const _hoisted_47 = ["disabled"];
const _hoisted_48 = ["disabled"];
const _hoisted_49 = { class: "bz-panes" };
const _hoisted_50 = { class: "bz-tabnum" };
const _hoisted_51 = { class: "bz-filter" };
const _hoisted_52 = {
  key: 0,
  class: "bz-error"
};
const _hoisted_53 = ["title", "onClick"];
const _hoisted_54 = ["title"];
const _hoisted_55 = ["title"];
const _hoisted_56 = ["onClick"];
const _hoisted_57 = { class: "bz-empty bz-empty--sm" };
const _hoisted_58 = { class: "bz-pager" };
const _hoisted_59 = { class: "bz-tabnum" };
const _hoisted_60 = { class: "bz-filter" };
const _hoisted_61 = {
  key: 0,
  class: "bz-error"
};
const _hoisted_62 = ["title", "onClick"];
const _hoisted_63 = ["title"];
const _hoisted_64 = ["title"];
const _hoisted_65 = { class: "bz-tag bz-tag--lv2" };
const _hoisted_66 = { class: "bz-empty bz-empty--sm" };
const _hoisted_67 = { class: "bz-pager" };
const _hoisted_68 = { class: "bz-tabnum" };
const _hoisted_69 = { class: "bz-filter" };
const _hoisted_70 = { class: "bz-filter__now" };
const _hoisted_71 = ["disabled"];
const _hoisted_72 = {
  key: 0,
  class: "bz-error"
};
const _hoisted_73 = ["title", "onClick"];
const _hoisted_74 = ["title"];
const _hoisted_75 = ["title"];
const _hoisted_76 = ["onClick"];
const _hoisted_77 = { class: "bz-empty bz-empty--sm" };
const _hoisted_78 = { class: "bz-pager" };
const _hoisted_79 = {
  key: 0,
  class: "bz-selbar"
};
const _hoisted_80 = { class: "bz-selbar__text" };
const _hoisted_81 = { class: "bz-selbar__hint" };
const _hoisted_82 = { class: "bz-confirm" };
const _hoisted_83 = { class: "bz-confirm__lead" };
const _hoisted_84 = { class: "bz-confirm__list" };
const _hoisted_85 = { class: "bz-confirm__code" };
const _hoisted_86 = { class: "is-danger" };
const _hoisted_87 = ["disabled"];
const _hoisted_88 = ["disabled"];
const _hoisted_89 = { class: "bz-dlg-head" };
const _hoisted_90 = { class: "bz-tag bz-tag--off" };
const _hoisted_91 = {
  key: 0,
  class: "bz-error"
};
const _hoisted_92 = ["title"];
const _hoisted_93 = { class: "bz-pager" };
const _hoisted_94 = { class: "bz-dlg-foot__hint" };
const _hoisted_95 = ["disabled"];
const _hoisted_96 = ["disabled"];
const _hoisted_97 = { class: "bz-dlg-head" };
const _hoisted_98 = { class: "bz-tag bz-tag--warn" };
const _hoisted_99 = { class: "bz-dlg-head" };
const _hoisted_100 = {
  key: 0,
  class: "bz-error"
};
const _hoisted_101 = ["title"];
const _hoisted_102 = ["title"];
const _hoisted_103 = { class: "bz-tag bz-tag--warn" };
const _hoisted_104 = { class: "bz-pager" };
const _hoisted_105 = { class: "bz-dlg-foot__hint" };
const _hoisted_106 = ["disabled"];
const UNBIND_URL = '/lowCode/data/relations/unbind';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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
  const i = seg.indexOf('app');
  return i >= 0 && seg[i + 1] ? seg[i + 1] : '';
})();

const SVC = {
  points: '/api/lc/data-service/tk_bz_point_list',
  stat: '/api/lc/data-service/tk_bz_point_stat',
  marks: '/api/lc/data-service/tk_bz_mark_list',
  candidates: '/api/lc/data-service/tk_bz_candidate_list',
  single: '/api/lc/data-service/tk_bz_single_list',
  disabled: '/api/lc/data-service/tk_bz_disabled_list',
  search: '/api/lc/data-service/tk_bz_search',
  dist: '/api/lc/data-service/tk_bz_weight_dist',
  addMark: '/api/lc/data-service/tk_bz_mark_add',
  linkMark: '/api/lc/data-service/tk_bz_mark_link',
  weight: '/api/lc/data-service/tk_bz_weight',
  removeMark: '/api/lc/data-service/tk_bz_mark_remove'
};

// 关系行只能走平台解绑接口：数据服务 SQL 被平台屏蔽 delete / drop / alter 等关键字
const levelSegs = [
  { value: '', label: '全部层级' },
  { value: '一级', label: '一级' },
  { value: '二级', label: '二级' }
];
const statusSegs = [
  { value: '', label: '全部' },
  { value: '启用', label: '启用' },
  { value: '停用', label: '停用' }
];
const weightOptions = [
  { value: '0.50', label: '低权重 0.50' },
  { value: '1.00', label: '中权重 1.00' },
  { value: '2.00', label: '高权重 2.00' }
];
const weightBands = [
  { value: '低', label: '低权重 0.50' },
  { value: '中', label: '中权重 1.00' },
  { value: '高', label: '高权重 2.00' }
];
const typeOptions = ['单选', '多选', '判断', '填空', '简答'];
const difficultyOptions = ['易', '中', '难'];

async function call(url, data) {
  const res = await request({ url, method: 'post', data: data || {} });
  if (!res || res.code !== 200) {
    throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  }
  return res.data;
}

function toPage(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = data && Array.isArray(data.rows) ? data.rows : [];
  const total = Number(data && data.total != null ? data.total : rows.length) || 0;
  return { rows, total };
}

function affectedCount(data) {
  if (data == null) return 0;
  if (typeof data === 'number') return data;
  if (Array.isArray(data)) return data.length;
  if (typeof data === 'object') {
    const n = data.affectedRows != null ? data.affectedRows : data.total;
    return Number(n) || 0;
  }
  const num = Number(data);
  return Number.isFinite(num) ? num : 0;
}

async function unbindPairs(pairs, fallbackPointId, onStep) {
  let done = 0;
  let failed = 0;
  for (const item of pairs) {
    const pointId = String(item.pointId || fallbackPointId || '');
    try {
      await request({
        url: UNBIND_URL,
        method: 'post',
        data: {
          mainTable: 'lc_question_knowledge_lnfumi',
          mainId: String(item.markId),
          fieldName: 'knowledge_ref',
          relateTable: 'lc_knowledge_point_lnfumi',
          relateIds: [pointId]
        }
      });
      await request({
        url: UNBIND_URL,
        method: 'post',
        data: {
          mainTable: 'lc_question_lnfumi',
          mainId: String(item.questionId),
          fieldName: 'question_knowledge',
          relateTable: 'lc_question_knowledge_lnfumi',
          relateIds: [String(item.markId)]
        }
      });
    } catch (e) {
      failed += 1;
    }
    done += 1;
    if (onStep) onStep(done);
  }
  return { done, failed };
}

/* ---------- 全局 ---------- */
const updatedAt = ref('');
const refreshing = ref(false);
const activeTab = ref('mark');
const distRows = ref([]);
const distTotal = computed(() => distRows.value.reduce((sum, d) => sum + Number(d.cnt || 0), 0));

/* ---------- 左栏 ---------- */
const points = ref([]);
const pointState = ref('loading');
const pointError = ref('');
const pointFilter = reactive({ keyword: '', pointLevel: '', pointStatus: '' });
const pointPage = reactive({ page: 1, perPage: 10, total: 0 });
const activePoint = ref(null);
const pointStatus = computed(() => pointState.value);

function barTitle(p) {
  return '低 ' + (p.wLow || 0) + ' · 中 ' + (p.wMid || 0) + ' · 高 ' + (p.wHigh || 0);
}

async function loadPoints(keepSelect = true) {
  pointState.value = 'loading';
  pointError.value = '';
  try {
    const data = await call(SVC.points, {
      keyword: pointFilter.keyword,
      pointLevel: pointFilter.pointLevel,
      pointStatus: pointFilter.pointStatus,
      page: pointPage.page,
      perPage: pointPage.perPage
    });
    const page = toPage(data);
    points.value = page.rows;
    pointPage.total = page.total;
    if (!page.rows.length && keepSelect) {
      activePoint.value = null;
      return;
    }
    const still = page.rows.find((p) => String(p.pointId) === String(activePoint.value && activePoint.value.pointId));
    if (still) {
      activePoint.value = still;
    } else if (page.rows.length) {
      selectPoint(page.rows[0]);
    }
  } catch (e) {
    pointState.value = 'error';
    pointError.value = e.message || '知识点读取失败';
  } finally {
    if (pointState.value !== 'error') pointState.value = 'ready';
  }
}

function reloadPoints() {
  pointPage.page = 1;
  loadPoints(false);
}

function clearPointFilter() {
  pointFilter.keyword = '';
  pointFilter.pointLevel = '';
  pointFilter.pointStatus = '';
  reloadPoints();
}

function setLevel(value) {
  pointFilter.pointLevel = value;
  reloadPoints();
}

function setStatus(value) {
  pointFilter.pointStatus = value;
  reloadPoints();
}

function moveCard(step) {
  if (!points.value.length) return;
  const idx = points.value.findIndex((p) => String(p.pointId) === String(activePoint.value && activePoint.value.pointId));
  const next = Math.min(Math.max(idx + step, 0), points.value.length - 1);
  if (next !== idx) selectPoint(points.value[next]);
}

async function selectPoint(p) {
  activePoint.value = p;
  clearSelection();
  markPage.page = 1;
  candPage.page = 1;
  await Promise.all([loadStat(), loadMarks(), loadCandidates()]);
}

/* ---------- 作业条 ---------- */
const stat = reactive({
  pointName: '',
  pointStatus: '',
  markCount: 0,
  wLow: 0,
  wMid: 0,
  wHigh: 0,
  candidateCount: 0,
  questionTotal: 0
});
const targetWeight = ref('1.00');

async function loadStat() {
  const pid = activePoint.value && activePoint.value.pointId;
  if (!pid) return;
  try {
    const data = await call(SVC.stat, { pointId: pid });
    const page = toPage(data);
    const row = page.rows[0] || {};
    stat.pointName = row.pointName || '';
    stat.pointStatus = row.pointStatus || '';
    stat.markCount = Number(row.markCount || 0);
    stat.wLow = Number(row.wLow || 0);
    stat.wMid = Number(row.wMid || 0);
    stat.wHigh = Number(row.wHigh || 0);
    stat.candidateCount = Number(row.candidateCount || 0);
    stat.questionTotal = Number(row.questionTotal || 0);
    if (activePoint.value) {
      activePoint.value.markCount = stat.markCount;
      activePoint.value.wLow = stat.wLow;
      activePoint.value.wMid = stat.wMid;
      activePoint.value.wHigh = stat.wHigh;
    }
  } catch (e) {
    ElMessage.error('知识点指标读取失败：' + (e.message || '未知原因'));
  }
}

/* ---------- 已标注 ---------- */
const marks = ref([]);
const markState = ref('loading');
const markError = ref('');
const markFilter = reactive({ keyword: '', weightBand: '' });
const markPage = reactive({ page: 1, perPage: 10, total: 0 });
const markSelected = ref([]);

async function loadMarks() {
  const pid = activePoint.value && activePoint.value.pointId;
  if (!pid) return;
  markState.value = 'loading';
  markError.value = '';
  try {
    const data = await call(SVC.marks, {
      pointId: pid,
      keyword: markFilter.keyword,
      weightBand: markFilter.weightBand,
      page: markPage.page,
      perPage: markPage.perPage
    });
    const page = toPage(data);
    marks.value = page.rows;
    markPage.total = page.total;
  } catch (e) {
    markState.value = 'error';
    markError.value = e.message || '标注清单读取失败';
  } finally {
    if (markState.value !== 'error') markState.value = 'ready';
  }
}

function reloadMarks() {
  markPage.page = 1;
  loadMarks();
}

function clearMarkFilter() {
  markFilter.keyword = '';
  markFilter.weightBand = '';
  reloadMarks();
}

function onMarkPage(p) {
  markPage.page = p;
  loadMarks();
}

function onMarkSelection(rows) {
  markSelected.value = rows || [];
  syncSelected('mark', rows || [], 'markId');
}

/* ---------- 候选试题 ---------- */
const candidates = ref([]);
const candState = ref('loading');
const candError = ref('');
const candFilter = reactive({ keyword: '', typeName: '', difficulty: '' });
const candPage = reactive({ page: 1, perPage: 10, total: 0 });
const candSelected = ref([]);

async function loadCandidates() {
  const pid = activePoint.value && activePoint.value.pointId;
  if (!pid) return;
  candState.value = 'loading';
  candError.value = '';
  try {
    const data = await call(SVC.candidates, {
      pointId: pid,
      keyword: candFilter.keyword,
      typeName: candFilter.typeName,
      difficulty: candFilter.difficulty,
      page: candPage.page,
      perPage: candPage.perPage
    });
    const page = toPage(data);
    candidates.value = page.rows;
    candPage.total = page.total;
  } catch (e) {
    candState.value = 'error';
    candError.value = e.message || '候选试题读取失败';
  } finally {
    if (candState.value !== 'error') candState.value = 'ready';
  }
}

function reloadCandidates() {
  candPage.page = 1;
  loadCandidates();
}

function onCandPage(p) {
  candPage.page = p;
  loadCandidates();
}

function onCandSelection(rows) {
  candSelected.value = rows || [];
  syncSelected('candidate', rows || [], 'questionId');
}

/* ---------- 跨页签勾选集合 ---------- */
const selectedIds = ref([]);

function syncSelected(kind, rows, key) {
  const keep = selectedIds.value.filter((item) => item.kind !== kind);
  const added = rows.map((row) => ({ kind, id: String(row[key]), code: row.questionCode }));
  selectedIds.value = keep.concat(added);
}

function clearSelection() {
  selectedIds.value = [];
  markSelected.value = [];
  candSelected.value = [];
}

/* ---------- 检索 ---------- */
const searchKeyword = ref('');
const searchedKeyword = ref('');
const searchRows = ref([]);
const searchState = ref('ready');
const searchError = ref('');
const searchPage = reactive({ page: 1, perPage: 10, total: 0 });

async function runSearch() {
  const kw = (searchKeyword.value || '').trim();
  if (!kw) {
    ElMessage.warning('请输入试题编号或题干关键字');
    return;
  }
  searchedKeyword.value = kw;
  activeTab.value = 'search';
  searchPage.page = 1;
  await loadSearch();
  await nextTick();
}

async function loadSearch() {
  if (!searchedKeyword.value) return;
  searchState.value = 'loading';
  searchError.value = '';
  try {
    const data = await call(SVC.search, {
      keyword: searchedKeyword.value,
      page: searchPage.page,
      perPage: searchPage.perPage
    });
    const page = toPage(data);
    searchRows.value = page.rows;
    searchPage.total = page.total;
  } catch (e) {
    searchState.value = 'error';
    searchError.value = e.message || '检索失败';
  } finally {
    if (searchState.value !== 'error') searchState.value = 'ready';
  }
}

function onSearchPage(p) {
  searchPage.page = p;
  loadSearch();
}

function clearSearch() {
  searchKeyword.value = '';
  searchedKeyword.value = '';
  searchRows.value = [];
  searchPage.total = 0;
  searchPage.page = 1;
  activeTab.value = 'mark';
}

function locateFromSearch(row) {
  const hit = points.value.find((p) => (row.markText || '').indexOf(p.pointName) >= 0);
  if (!hit) {
    ElMessage.info('该题的标注点不在左栏当前范围，请先在左栏筛出该知识点');
    return;
  }
  activeTab.value = 'mark';
  selectPoint(hit);
}

/* ---------- 权重分布 ---------- */
async function loadDist() {
  try {
    const data = await call(SVC.dist, {});
    const rows = Array.isArray(data) ? data : (data && data.rows) || [];
    distRows.value = rows.map((r) => ({
      band: r.band,
      cnt: Number(r.cnt || 0),
      cls: String(r.weightValue || '').replace('.', '')
    }));
  } catch (e) {
    distRows.value = [];
  }
}

/* ---------- 二次确认 ---------- */
const confirm = reactive({
  open: false,
  kind: '',
  title: '',
  lead: '',
  count: 0,
  pointName: '',
  pointCode: '',
  weightLabel: '',
  danger: '',
  busy: false,
  markIds: [],
  questionIds: [],
  pairs: []
});

function weightLabelOf(value) {
  const hit = weightOptions.find((w) => String(w.value) === String(value));
  return hit ? hit.label : '不变';
}

function openConfirm(kind, row) {
  const point = activePoint.value || {};
  confirm.kind = kind;
  confirm.busy = false;
  if (kind === 'mark') {
    confirm.title = '批量挂标确认';
    confirm.lead = '把下列勾选试题批量挂到当前知识点，两侧关系一次写全。';
    confirm.count = candSelected.value.length;
    confirm.questionIds = candSelected.value.map((r) => String(r.questionId));
    confirm.markIds = [];
    confirm.weightLabel = weightLabelOf(targetWeight.value);
    confirm.danger = '挂标后可随时在「已标注」里移除，重复提交不会重复新增。';
  } else if (kind === 'weight') {
    confirm.title = '批量改权重确认';
    confirm.lead = '把勾选标注的权重统一改为所选档位，覆盖原有权重值。';
    confirm.count = markSelected.value.length;
    confirm.questionIds = markSelected.value.map((r) => String(r.questionId));
    confirm.markIds = markSelected.value.map((r) => String(r.markId));
    confirm.weightLabel = weightLabelOf(targetWeight.value);
    confirm.danger = '权重会被覆盖，原值不再保留；三档计数会随之变化。';
  } else {
    confirm.title = '移除标注确认';
    confirm.lead = '移除勾选试题在当前知识点上的标注，关系行同时删除。';
    const rows = row ? [row] : markSelected.value;
    confirm.count = rows.length;
    confirm.questionIds = rows.map((r) => String(r.questionId));
    confirm.markIds = rows.map((r) => String(r.markId));
    confirm.pairs = rows.map((r) => ({ markId: String(r.markId), questionId: String(r.questionId) }));
    confirm.weightLabel = '不涉及';
    confirm.danger = '该题标注数将 −1，左栏该点计数同步减少，此操作不可撤销。';
  }
  confirm.pointName = point.pointName || stat.pointName;
  confirm.pointCode = point.pointCode || '';
  confirm.open = true;
}

function closeConfirm() {
  if (confirm.busy) return;
  confirm.open = false;
}

async function submitConfirm() {
  if (confirm.busy) return;
  confirm.busy = true;
  try {
    let msg = '';
    if (confirm.kind === 'mark') {
      const added = affectedCount(await call(SVC.addMark, {
        pointId: String(activePoint.value.pointId),
        questionIds: confirm.questionIds.join(','),
        weight: targetWeight.value,
        remark: '批量标注：由试题批量标注工作台提交'
      }));
      const linked = affectedCount(await call(SVC.linkMark, {
        pointId: String(activePoint.value.pointId),
        questionIds: confirm.questionIds.join(',')
      }));
      msg = added === 0 && linked === 0
        ? '这批题已挂在该点下，本次没有新增标注'
        : '已挂标 ' + added + ' 条，补关系 ' + linked + ' 条';
    } else if (confirm.kind === 'weight') {
      const n = affectedCount(await call(SVC.weight, {
        pointId: String(activePoint.value.pointId),
        questionIds: confirm.questionIds.join(','),
        weight: targetWeight.value
      }));
      msg = n === 0 ? '所选标注已是该权重档，未发生更新' : '已更新 ' + n + ' 条标注权重';
    } else {
      const removed = affectedCount(await call(SVC.removeMark, {
        pointId: String(activePoint.value.pointId),
        questionIds: confirm.questionIds.join(','),
        pointStatus: ''
      }));
      const unbound = await unbindPairs(confirm.pairs, String(activePoint.value.pointId));
      msg = '已移除 ' + removed + ' 条标注，解绑关系 ' + unbound.done * 2 + ' 条'
        + (unbound.failed ? '（' + unbound.failed + ' 条关系解绑失败，可重试）' : '');
    }
    confirm.open = false;
    clearSelection();
    await refreshAfterWrite();
    ElMessage.success(msg);
  } catch (e) {
    confirm.busy = false;
    ElMessage.error('提交未完成：' + (e.message || '未知原因'));
    return;
  }
  confirm.busy = false;
}

/* ---------- 停用清理 ---------- */
const disabledDlg = reactive({ open: false });
const disabledRows = ref([]);
const disabledState = ref('ready');
const disabledError = ref('');
const disabledPage = reactive({ page: 1, perPage: 10, total: 0 });
const disabledTotal = ref(0);
const disabledSelected = ref([]);
const disabledBusy = ref(false);
const disabledProgress = ref(0);

async function loadDisabled() {
  disabledState.value = 'loading';
  disabledError.value = '';
  try {
    const data = await call(SVC.disabled, {
      keyword: '',
      page: disabledPage.page,
      perPage: disabledPage.perPage
    });
    const page = toPage(data);
    disabledRows.value = page.rows;
    disabledPage.total = page.total;
    disabledTotal.value = page.total;
  } catch (e) {
    disabledState.value = 'error';
    disabledError.value = e.message || '停用标注清单读取失败';
  } finally {
    if (disabledState.value !== 'error') disabledState.value = 'ready';
  }
}

function openDisabled() {
  disabledDlg.open = true;
  disabledPage.page = 1;
  disabledSelected.value = [];
  loadDisabled();
}

function onDisabledPage(p) {
  disabledPage.page = p;
  loadDisabled();
}

function onDisabledSelection(rows) {
  disabledSelected.value = rows || [];
}

async function submitDisabled(scope) {
  if (disabledBusy.value) return;
  let rows = scope === 'all' ? disabledRows.value : disabledSelected.value;
  const count = scope === 'all' ? disabledTotal.value : rows.length;
  if (!count) return;
  try {
    await ElMessageBox.confirm(
      '将清理 ' + count + ' 条停用知识点上的标注，标注行与两侧关系一并移除，此操作不可撤销。确认继续？',
      '清理停用标注确认',
      { type: 'warning', confirmButtonText: '确认清理', cancelButtonText: '取消' }
    );
  } catch (e) {
    return;
  }
  disabledBusy.value = true;
  try {
    if (scope === 'all') {
      const all = toPage(await call(SVC.disabled, { keyword: '', page: 1, perPage: 200 }));
      rows = all.rows;
    }
    const removed = affectedCount(await call(SVC.removeMark, {
      pointId: '',
      questionIds: scope === 'all' ? '' : rows.map((r) => String(r.questionId)).join(','),
      pointStatus: '停用'
    }));
    const unbound = await unbindPairs(rows, '', (step) => {
      disabledProgress.value = step;
    });
    disabledSelected.value = [];
    await loadDisabled();
    await refreshAfterWrite();
    const left = disabledPage.total;
    ElMessage.success('已清理 ' + removed + ' 条标注、解绑 ' + unbound.done * 2 + ' 条关系'
      + (left > 0 ? '；仍有 ' + left + ' 条待清理，请再点一次' : ''));
  } catch (e) {
    ElMessage.error('清理未完成：' + (e.message || '未知原因') + '，请再点一次');
  } finally {
    disabledBusy.value = false;
    disabledProgress.value = 0;
  }
}

/* ---------- 单标注补标 ---------- */
const singleDlg = reactive({ open: false });
const singleRows = ref([]);
const singleState = ref('ready');
const singleError = ref('');
const singlePage = reactive({ page: 1, perPage: 10, total: 0 });
const singleSelected = ref([]);
const singleTargetPoint = ref('');
const singleKeyword = ref('');
const singleBusy = ref(false);

function openSingle() {
  singleDlg.open = true;
  singlePage.page = 1;
  singleSelected.value = [];
  singleKeyword.value = '';
  singleTargetPoint.value = activePoint.value ? String(activePoint.value.pointId) : '';
  loadSingle(1);
}

async function loadSingle(page) {
  singlePage.page = page || singlePage.page;
  singleState.value = 'loading';
  singleError.value = '';
  try {
    const data = await call(SVC.single, {
      keyword: singleKeyword.value,
      page: singlePage.page,
      perPage: singlePage.perPage
    });
    const dataPage = toPage(data);
    singleRows.value = dataPage.rows;
    singlePage.total = dataPage.total;
  } catch (e) {
    singleState.value = 'error';
    singleError.value = e.message || '单标注清单读取失败';
  } finally {
    if (singleState.value !== 'error') singleState.value = 'ready';
  }
}

function onSingleSelection(rows) {
  singleSelected.value = rows || [];
}

async function submitSingle() {
  if (singleBusy.value) return;
  if (!singleTargetPoint.value) {
    ElMessage.warning('请先选目标知识点');
    return;
  }
  const ids = singleSelected.value.map((r) => String(r.questionId));
  if (!ids.length) return;
  try {
    await ElMessageBox.confirm(
      '把勾选的 ' + ids.length + ' 道单标注试题补挂到目标知识点（新标注权重默认 1.00）？',
      '批量补标确认',
      { type: 'info', confirmButtonText: '确认补标', cancelButtonText: '取消' }
    );
  } catch (e) {
    return;
  }
  singleBusy.value = true;
  try {
    const added = affectedCount(await call(SVC.addMark, {
      pointId: String(singleTargetPoint.value),
      questionIds: ids.join(','),
      weight: '1.00',
      remark: '单标注补标：由试题批量标注工作台提交'
    }));
    const linked = affectedCount(await call(SVC.linkMark, {
      pointId: String(singleTargetPoint.value),
      questionIds: ids.join(',')
    }));
    singleSelected.value = [];
    await loadSingle(1);
    await refreshAfterWrite();
    ElMessage.success('已补标 ' + added + ' 条，补关系 ' + linked + ' 条；剩余单标注试题 ' + singlePage.total + ' 条');
  } catch (e) {
    ElMessage.error('补标未完成：' + (e.message || '未知原因'));
  } finally {
    singleBusy.value = false;
  }
}

/* ---------- 生成页模态 ---------- */
const formDlg = reactive({
  open: false,
  path: '/app/' + APP_ID + '/dynamic/lc_question_lnfumi/form',
  id: '',
  mode: 'view'
});

function openForm(id) {
  formDlg.id = String(id);
  formDlg.mode = 'view';
  formDlg.open = true;
}

function onFormSuccess() {
  formDlg.open = false;
  refreshAfterWrite();
}

function onFormSwitch(mode) {
  formDlg.mode = mode || 'view';
}

/* ---------- 刷新与联动 ---------- */
async function refreshAfterWrite() {
  await Promise.all([loadStat(), loadMarks(), loadCandidates(), loadDist(), loadPoints(false)]);
  updatedAt.value = nowText();
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await Promise.all([loadDist(), loadPoints(false)]);
    if (activePoint.value) {
      await Promise.all([loadStat(), loadMarks(), loadCandidates()]);
      if (searchedKeyword.value) await loadSearch();
    }
    updatedAt.value = nowText();
    ElMessage.success('已刷新');
  } finally {
    setTimeout(() => {
      refreshing.value = false;
    }, 240);
  }
}

function nowText() {
  const d = new Date();
  const two = (n) => (n < 10 ? '0' + n : String(n));
  return two(d.getHours()) + ':' + two(d.getMinutes()) + ':' + two(d.getSeconds());
}

function onTabChange(name) {
  if (name === 'mark' && activePoint.value) loadMarks();
  if (name === 'candidate' && activePoint.value) loadCandidates();
  if (name === 'search' && searchedKeyword.value) loadSearch();
}

/* ---------- 展示处理 ---------- */
function plain(html) {
  return String(html || '').replace(/<[^>]+>/g, '');
}

function clip(html) {
  const text = plain(html);
  return text.length > 40 ? text.slice(0, 40) + '…' : text || '—';
}

function fmtWeight(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return '—';
  return n.toFixed(2);
}

function weightTagClass(value) {
  const n = Number(value);
  if (!Number.isFinite(n)) return 'bz-tag--lv2';
  if (n >= 2) return 'bz-tag--wh';
  if (n >= 1) return 'bz-tag--wm';
  return 'bz-tag--wl';
}

onMounted(async () => {
  await loadDist();
  await loadPoints(false);
  await loadDisabled();
  updatedAt.value = nowText();
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[34] || (_cache[34] = createElementVNode("div", { class: "bz-hero__title" }, [
        createElementVNode("h1", null, "试题批量标注工作台"),
        createElementVNode("p", null, "左选知识点 · 右勾试题 · 批量挂标与刷权重")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, [
          _cache[31] || (_cache[31] = createTextVNode(" 标注 ", -1)),
          createElementVNode("b", null, toDisplayString(distTotal.value), 1),
          _cache[32] || (_cache[32] = createTextVNode(" 条 ", -1))
        ]),
        (openBlock(true), createElementBlock(Fragment, null, renderList(distRows.value, (d) => {
          return (openBlock(), createElementBlock("span", {
            key: d.band,
            class: normalizeClass(["bz-chip bz-chip--w", 'is-w' + d.cls])
          }, [
            createTextVNode(toDisplayString(d.band) + " ", 1),
            createElementVNode("b", null, toDisplayString(d.cnt), 1)
          ], 2))
        }), 128)),
        createElementVNode("span", {
          class: normalizeClass(["bz-chip", { 'is-warn': disabledTotal.value > 0 }])
        }, [
          _cache[33] || (_cache[33] = createTextVNode(" 停用点标注 ", -1)),
          createElementVNode("b", null, toDisplayString(disabledTotal.value), 1)
        ], 2)
      ]),
      createElementVNode("div", _hoisted_5, [
        createVNode(_component_el_input, {
          modelValue: searchKeyword.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((searchKeyword).value = $event)),
          class: "bz-search",
          size: "default",
          clearable: "",
          placeholder: "试题编号 / 题干关键字，回车检索",
          onKeyup: withKeys(runSearch, ["enter"]),
          onClear: clearSearch
        }, null, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "bz-btn bz-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["bz-spin", { 'is-on': refreshing.value }])
          }, "↻", 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_7),
        createElementVNode("button", {
          class: "bz-btn bz-btn--warn",
          disabled: disabledTotal.value === 0,
          onClick: _cache[1] || (_cache[1] = $event => (openDisabled()))
        }, " 停用标注清理 " + toDisplayString(disabledTotal.value), 9, _hoisted_8)
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      createElementVNode("aside", _hoisted_10, [
        createElementVNode("div", _hoisted_11, [
          createVNode(_component_el_input, {
            modelValue: pointFilter.keyword,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((pointFilter.keyword) = $event)),
            size: "small",
            clearable: "",
            placeholder: "查知识点名称 / 编码",
            onKeyup: withKeys(reloadPoints, ["enter"]),
            onClear: reloadPoints
          }, null, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_12, [
            (openBlock(), createElementBlock(Fragment, null, renderList(levelSegs, (seg) => {
              return createElementVNode("button", {
                key: seg.value,
                class: normalizeClass(["bz-seg", { 'is-on': pointFilter.pointLevel === seg.value }]),
                onClick: $event => (setLevel(seg.value))
              }, toDisplayString(seg.label), 11, _hoisted_13)
            }), 64))
          ]),
          createElementVNode("div", _hoisted_14, [
            (openBlock(), createElementBlock(Fragment, null, renderList(statusSegs, (seg) => {
              return createElementVNode("button", {
                key: seg.value,
                class: normalizeClass(["bz-seg", { 'is-on': pointFilter.pointStatus === seg.value }]),
                onClick: $event => (setStatus(seg.value))
              }, toDisplayString(seg.label), 11, _hoisted_15)
            }), 64))
          ])
        ]),
        withDirectives((openBlock(), createElementBlock("div", _hoisted_16, [
          (pointState.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                _cache[35] || (_cache[35] = createElementVNode("i", { class: "bz-error__icon" }, "!", -1)),
                createElementVNode("p", null, toDisplayString(pointError.value || '知识点读取失败'), 1),
                createElementVNode("button", {
                  class: "bz-btn bz-btn--ghost",
                  onClick: reloadPoints
                }, "重试")
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(points.value, (p) => {
                  return (openBlock(), createElementBlock("div", {
                    key: p.pointId,
                    class: normalizeClass(["bz-card", {
                'is-active': activePoint.value && String(activePoint.value.pointId) === String(p.pointId),
                'is-off': p.pointStatus === '停用'
              }]),
                    tabindex: "0",
                    onClick: $event => (selectPoint(p)),
                    onKeydown: [
                      withKeys(withModifiers($event => (selectPoint(p)), ["prevent"]), ["enter"]),
                      _cache[3] || (_cache[3] = withKeys(withModifiers($event => (moveCard(1)), ["prevent"]), ["down"])),
                      _cache[4] || (_cache[4] = withKeys(withModifiers($event => (moveCard(-1)), ["prevent"]), ["up"]))
                    ]
                  }, [
                    createElementVNode("div", _hoisted_19, [
                      createElementVNode("span", {
                        class: "bz-card__name",
                        title: p.pointName
                      }, toDisplayString(p.pointName), 9, _hoisted_20),
                      createElementVNode("span", _hoisted_21, toDisplayString(p.markCount), 1)
                    ]),
                    createElementVNode("div", _hoisted_22, [
                      createElementVNode("span", {
                        class: normalizeClass(["bz-tag", p.pointLevel === '一级' ? 'bz-tag--lv1' : 'bz-tag--lv2'])
                      }, toDisplayString(p.pointLevel), 3),
                      createElementVNode("span", {
                        class: normalizeClass(["bz-tag", p.pointStatus === '启用' ? 'bz-tag--ok' : 'bz-tag--off'])
                      }, toDisplayString(p.pointStatus), 3),
                      createElementVNode("span", _hoisted_23, toDisplayString(p.pointCode), 1)
                    ]),
                    createElementVNode("div", {
                      class: "bz-card__bar",
                      title: barTitle(p)
                    }, [
                      createElementVNode("i", {
                        class: "bz-card__seg is-low",
                        style: normalizeStyle({ flexGrow: p.wLow || 0.001 })
                      }, null, 4),
                      createElementVNode("i", {
                        class: "bz-card__seg is-mid",
                        style: normalizeStyle({ flexGrow: p.wMid || 0.001 })
                      }, null, 4),
                      createElementVNode("i", {
                        class: "bz-card__seg is-high",
                        style: normalizeStyle({ flexGrow: p.wHigh || 0.001 })
                      }, null, 4)
                    ], 8, _hoisted_24)
                  ], 42, _hoisted_18))
                }), 128)),
                (!points.value.length && pointState.value !== 'loading')
                  ? (openBlock(), createElementBlock("div", _hoisted_25, [
                      _cache[36] || (_cache[36] = createElementVNode("i", { class: "bz-empty__icon" }, "◇", -1)),
                      _cache[37] || (_cache[37] = createElementVNode("p", null, "没有符合条件的知识点", -1)),
                      createElementVNode("button", {
                        class: "bz-btn bz-btn--ghost",
                        onClick: clearPointFilter
                      }, "清空筛选")
                    ]))
                  : createCommentVNode("", true)
              ], 64))
        ])), [
          [_directive_loading, pointStatus.value === 'loading']
        ]),
        createElementVNode("div", _hoisted_26, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "current-page": pointPage.page,
            "page-size": pointPage.perPage,
            total: pointPage.total,
            onCurrentChange: _ctx.onPointPage
          }, null, 8, ["current-page", "page-size", "total", "onCurrentChange"])
        ])
      ]),
      createElementVNode("main", _hoisted_27, [
        createElementVNode("section", _hoisted_28, [
          (!activePoint.value)
            ? (openBlock(), createElementBlock("div", _hoisted_29, [...(_cache[38] || (_cache[38] = [
                createElementVNode("i", { class: "bz-guard__icon" }, "←", -1),
                createElementVNode("div", null, [
                  createElementVNode("p", { class: "bz-guard__main" }, "先在左栏选一个知识点"),
                  createElementVNode("p", { class: "bz-guard__sub" }, "选中后这里显示它的标注数、权重分布与候选可挂试题")
                ], -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_30, [
                  createElementVNode("div", _hoisted_31, [
                    createElementVNode("span", {
                      class: normalizeClass(["bz-work__dot", stat.pointStatus === '启用' ? 'is-ok' : 'is-off'])
                    }, null, 2),
                    createElementVNode("h2", {
                      title: stat.pointName || activePoint.value.pointName
                    }, toDisplayString(stat.pointName || activePoint.value.pointName), 9, _hoisted_32),
                    createElementVNode("span", _hoisted_33, toDisplayString(activePoint.value.pointCode), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["bz-tag", stat.pointStatus === '启用' ? 'bz-tag--ok' : 'bz-tag--off'])
                    }, toDisplayString(stat.pointStatus || activePoint.value.pointStatus), 3)
                  ]),
                  (stat.pointStatus === '停用')
                    ? (openBlock(), createElementBlock("p", _hoisted_34, [
                        _cache[39] || (_cache[39] = createElementVNode("i", null, "▲", -1)),
                        createTextVNode(" 该点已停用，仍有 " + toDisplayString(stat.markCount) + " 条标注待清理 ", 1)
                      ]))
                    : (openBlock(), createElementBlock("p", _hoisted_35, "三档权重 = 低 0.50 / 中 1.00 / 高 2.00，微条按当前点分布着色"))
                ]),
                createElementVNode("div", _hoisted_36, [
                  createElementVNode("div", _hoisted_37, [
                    _cache[40] || (_cache[40] = createElementVNode("span", { class: "bz-met__label" }, "已标注", -1)),
                    createElementVNode("b", _hoisted_38, toDisplayString(stat.markCount), 1)
                  ]),
                  createElementVNode("div", _hoisted_39, [
                    _cache[41] || (_cache[41] = createElementVNode("span", { class: "bz-met__label" }, "三档分布", -1)),
                    createElementVNode("b", _hoisted_40, toDisplayString(stat.wLow) + " : " + toDisplayString(stat.wMid) + " : " + toDisplayString(stat.wHigh), 1)
                  ]),
                  createElementVNode("div", _hoisted_41, [
                    _cache[42] || (_cache[42] = createElementVNode("span", { class: "bz-met__label" }, "候选可挂", -1)),
                    createElementVNode("b", _hoisted_42, toDisplayString(stat.candidateCount), 1)
                  ]),
                  createElementVNode("div", _hoisted_43, [
                    _cache[43] || (_cache[43] = createElementVNode("span", { class: "bz-met__label" }, "试题总量", -1)),
                    createElementVNode("b", _hoisted_44, toDisplayString(stat.questionTotal), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_45, [
                  createVNode(_component_el_select, {
                    modelValue: targetWeight.value,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((targetWeight).value = $event)),
                    size: "small",
                    class: "bz-weight-sel"
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createElementBlock(Fragment, null, renderList(weightOptions, (w) => {
                        return createVNode(_component_el_option, {
                          key: w.value,
                          label: w.label,
                          value: w.value
                        }, null, 8, ["label", "value"])
                      }), 64))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createElementVNode("button", {
                    class: "bz-btn bz-btn--primary",
                    disabled: !candSelected.value.length || stat.pointStatus === '停用',
                    title: stat.pointStatus === '停用' ? '停用点不允许新增标注' : '把勾选的候选试题挂到当前知识点',
                    onClick: _cache[6] || (_cache[6] = $event => (openConfirm('mark')))
                  }, " 挂到当前知识点" + toDisplayString(candSelected.value.length ? '（' + candSelected.value.length + '）' : ''), 9, _hoisted_46),
                  createElementVNode("button", {
                    class: "bz-btn bz-btn--ghost",
                    disabled: !markSelected.value.length,
                    onClick: _cache[7] || (_cache[7] = $event => (openConfirm('weight')))
                  }, " 批量改权重" + toDisplayString(markSelected.value.length ? '（' + markSelected.value.length + '）' : ''), 9, _hoisted_47),
                  createElementVNode("button", {
                    class: "bz-btn bz-btn--ghost",
                    disabled: !markSelected.value.length,
                    onClick: _cache[8] || (_cache[8] = $event => (openConfirm('remove')))
                  }, " 移除所选" + toDisplayString(markSelected.value.length ? '（' + markSelected.value.length + '）' : ''), 9, _hoisted_48),
                  createElementVNode("button", {
                    class: "bz-btn bz-btn--ghost",
                    onClick: _cache[9] || (_cache[9] = $event => (openSingle()))
                  }, "仅 1 个标注补标")
                ])
              ], 64))
        ]),
        createElementVNode("section", _hoisted_49, [
          createVNode(_component_el_tabs, {
            modelValue: activeTab.value,
            "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((activeTab).value = $event)),
            class: "bz-tabs",
            onTabChange: onTabChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, { name: "mark" }, {
                label: withCtx(() => [
                  _cache[44] || (_cache[44] = createTextVNode(" 已标注 ", -1)),
                  createElementVNode("span", _hoisted_50, toDisplayString(markPage.total), 1)
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_51, [
                    createVNode(_component_el_input, {
                      modelValue: markFilter.keyword,
                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((markFilter.keyword) = $event)),
                      size: "small",
                      clearable: "",
                      placeholder: "题号 / 题干",
                      class: "bz-filter__ipt",
                      onKeyup: withKeys(reloadMarks, ["enter"]),
                      onClear: reloadMarks
                    }, null, 8, ["modelValue"]),
                    createVNode(_component_el_select, {
                      modelValue: markFilter.weightBand,
                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((markFilter.weightBand) = $event)),
                      size: "small",
                      class: "bz-filter__sel",
                      placeholder: "全部权重",
                      onChange: reloadMarks
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "全部权重",
                          value: ""
                        }),
                        (openBlock(), createElementBlock(Fragment, null, renderList(weightBands, (b) => {
                          return createVNode(_component_el_option, {
                            key: b.value,
                            label: b.label,
                            value: b.value
                          }, null, 8, ["label", "value"])
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    _cache[45] || (_cache[45] = createElementVNode("span", { class: "bz-filter__hint" }, "按权重倒序、题号升序排列", -1))
                  ]),
                  (markState.value === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_52, [
                        _cache[46] || (_cache[46] = createElementVNode("i", { class: "bz-error__icon" }, "!", -1)),
                        createElementVNode("p", null, toDisplayString(markError.value || '标注清单读取失败'), 1),
                        createElementVNode("button", {
                          class: "bz-btn bz-btn--ghost",
                          onClick: reloadMarks
                        }, "重试")
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: marks.value,
                          class: "bz-table",
                          size: "small",
                          "row-key": "markId",
                          onSelectionChange: onMarkSelection
                        }, {
                          empty: withCtx(() => [
                            createElementVNode("div", _hoisted_57, [
                              _cache[47] || (_cache[47] = createElementVNode("i", { class: "bz-empty__icon" }, "◇", -1)),
                              createElementVNode("p", null, toDisplayString(markFilter.keyword || markFilter.weightBand ? '筛选后没有标注' : '这个知识点还没有挂题'), 1),
                              (markFilter.keyword || markFilter.weightBand)
                                ? (openBlock(), createElementBlock("button", {
                                    key: 0,
                                    class: "bz-btn bz-btn--ghost",
                                    onClick: clearMarkFilter
                                  }, " 清除筛选 "))
                                : (openBlock(), createElementBlock("button", {
                                    key: 1,
                                    class: "bz-btn bz-btn--primary",
                                    onClick: _cache[12] || (_cache[12] = $event => (activeTab.value = 'candidate'))
                                  }, " 去候选试题里勾选 "))
                            ])
                          ]),
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              type: "selection",
                              width: "42",
                              "reserve-selection": ""
                            }),
                            createVNode(_component_el_table_column, {
                              label: "题号",
                              width: "118"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("a", {
                                  class: "bz-link",
                                  title: '查看 ' + row.questionCode,
                                  onClick: $event => (openForm(row.questionId))
                                }, toDisplayString(row.questionCode), 9, _hoisted_53)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "题干",
                              "min-width": "240"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: "bz-ellipsis",
                                  title: plain(row.questionStem)
                                }, toDisplayString(clip(row.questionStem)), 9, _hoisted_54)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "typeName",
                              label: "题型",
                              width: "72"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "difficulty",
                              label: "难度",
                              width: "66"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "questionScore",
                              label: "分值",
                              width: "66",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "questionStatus",
                              label: "题目状态",
                              width: "88"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "权重",
                              width: "82"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: normalizeClass(["bz-tag", weightTagClass(row.pointWeight)])
                                }, toDisplayString(fmtWeight(row.pointWeight)), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "标注备注",
                              "min-width": "150"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: "bz-ellipsis",
                                  title: row.markRemark
                                }, toDisplayString(row.markRemark || '—'), 9, _hoisted_55)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "操作",
                              width: "72",
                              fixed: "right"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("button", {
                                  class: "bz-rowact",
                                  title: "移除该题的这条标注",
                                  onClick: $event => (openConfirm('remove', row))
                                }, " 移除 ", 8, _hoisted_56)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, markState.value === 'loading']
                        ]),
                        createElementVNode("div", _hoisted_58, [
                          createVNode(_component_el_pagination, {
                            layout: "total, prev, pager, next",
                            "current-page": markPage.page,
                            "page-size": markPage.perPage,
                            total: markPage.total,
                            onCurrentChange: onMarkPage
                          }, null, 8, ["current-page", "page-size", "total"])
                        ])
                      ], 64))
                ]),
                _: 1
              }),
              createVNode(_component_el_tab_pane, { name: "candidate" }, {
                label: withCtx(() => [
                  _cache[48] || (_cache[48] = createTextVNode(" 候选试题 ", -1)),
                  createElementVNode("span", _hoisted_59, toDisplayString(candPage.total), 1)
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_60, [
                    createVNode(_component_el_input, {
                      modelValue: candFilter.keyword,
                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((candFilter.keyword) = $event)),
                      size: "small",
                      clearable: "",
                      placeholder: "题号 / 题干",
                      class: "bz-filter__ipt",
                      onKeyup: withKeys(reloadCandidates, ["enter"]),
                      onClear: reloadCandidates
                    }, null, 8, ["modelValue"]),
                    createVNode(_component_el_select, {
                      modelValue: candFilter.typeName,
                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((candFilter.typeName) = $event)),
                      size: "small",
                      class: "bz-filter__sel",
                      placeholder: "全部题型",
                      onChange: reloadCandidates
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "全部题型",
                          value: ""
                        }),
                        (openBlock(), createElementBlock(Fragment, null, renderList(typeOptions, (t) => {
                          return createVNode(_component_el_option, {
                            key: t,
                            label: t,
                            value: t
                          }, null, 8, ["label", "value"])
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    createVNode(_component_el_select, {
                      modelValue: candFilter.difficulty,
                      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((candFilter.difficulty) = $event)),
                      size: "small",
                      class: "bz-filter__sel",
                      placeholder: "全部难度",
                      onChange: reloadCandidates
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "全部难度",
                          value: ""
                        }),
                        (openBlock(), createElementBlock(Fragment, null, renderList(difficultyOptions, (d) => {
                          return createVNode(_component_el_option, {
                            key: d,
                            label: d,
                            value: d
                          }, null, 8, ["label", "value"])
                        }), 64))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    _cache[49] || (_cache[49] = createElementVNode("span", { class: "bz-filter__hint" }, "勾选后到上方作业条提交，勾选跨页签保留", -1))
                  ]),
                  (candState.value === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_61, [
                        _cache[50] || (_cache[50] = createElementVNode("i", { class: "bz-error__icon" }, "!", -1)),
                        createElementVNode("p", null, toDisplayString(candError.value || '候选试题读取失败'), 1),
                        createElementVNode("button", {
                          class: "bz-btn bz-btn--ghost",
                          onClick: reloadCandidates
                        }, "重试")
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: candidates.value,
                          class: "bz-table",
                          size: "small",
                          "row-key": "questionId",
                          onSelectionChange: onCandSelection
                        }, {
                          empty: withCtx(() => [
                            createElementVNode("div", _hoisted_66, [
                              _cache[51] || (_cache[51] = createElementVNode("i", { class: "bz-empty__icon" }, "◇", -1)),
                              _cache[52] || (_cache[52] = createElementVNode("p", null, "全部试题都已挂到该点", -1)),
                              createElementVNode("button", {
                                class: "bz-btn bz-btn--ghost",
                                onClick: _cache[16] || (_cache[16] = $event => (activeTab.value = 'mark'))
                              }, "回到已标注")
                            ])
                          ]),
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              type: "selection",
                              width: "42",
                              "reserve-selection": ""
                            }),
                            createVNode(_component_el_table_column, {
                              label: "题号",
                              width: "118"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("a", {
                                  class: "bz-link",
                                  title: '查看 ' + row.questionCode,
                                  onClick: $event => (openForm(row.questionId))
                                }, toDisplayString(row.questionCode), 9, _hoisted_62)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "题干",
                              "min-width": "240"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: "bz-ellipsis",
                                  title: plain(row.questionStem)
                                }, toDisplayString(clip(row.questionStem)), 9, _hoisted_63)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "typeName",
                              label: "题型",
                              width: "72"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "difficulty",
                              label: "难度",
                              width: "66"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "questionScore",
                              label: "分值",
                              width: "66",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "questionStatus",
                              label: "题目状态",
                              width: "88"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "所属课程",
                              "min-width": "130"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: "bz-ellipsis",
                                  title: row.courseName
                                }, toDisplayString(row.courseName || '—'), 9, _hoisted_64)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "已有标注",
                              width: "118"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", _hoisted_65, toDisplayString(row.markCount) + " 个点", 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, candState.value === 'loading']
                        ]),
                        createElementVNode("div", _hoisted_67, [
                          createVNode(_component_el_pagination, {
                            layout: "total, prev, pager, next",
                            "current-page": candPage.page,
                            "page-size": candPage.perPage,
                            total: candPage.total,
                            onCurrentChange: onCandPage
                          }, null, 8, ["current-page", "page-size", "total"])
                        ])
                      ], 64))
                ]),
                _: 1
              }),
              createVNode(_component_el_tab_pane, { name: "search" }, {
                label: withCtx(() => [
                  _cache[53] || (_cache[53] = createTextVNode(" 检索结果 ", -1)),
                  createElementVNode("span", _hoisted_68, toDisplayString(searchPage.total), 1)
                ]),
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_69, [
                    createElementVNode("span", _hoisted_70, [
                      _cache[54] || (_cache[54] = createTextVNode(" 关键字 ", -1)),
                      createElementVNode("b", null, toDisplayString(searchedKeyword.value || '—'), 1)
                    ]),
                    _cache[55] || (_cache[55] = createElementVNode("span", { class: "bz-filter__hint" }, "命中题会带出它当前的全部标注与权重", -1)),
                    createElementVNode("button", {
                      class: "bz-btn bz-btn--ghost",
                      disabled: !searchedKeyword.value,
                      onClick: clearSearch
                    }, " 清空检索 ", 8, _hoisted_71)
                  ]),
                  (searchState.value === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_72, [
                        _cache[56] || (_cache[56] = createElementVNode("i", { class: "bz-error__icon" }, "!", -1)),
                        createElementVNode("p", null, toDisplayString(searchError.value || '检索失败'), 1),
                        createElementVNode("button", {
                          class: "bz-btn bz-btn--ghost",
                          onClick: runSearch
                        }, "重试")
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        withDirectives((openBlock(), createBlock(_component_el_table, {
                          data: searchRows.value,
                          class: "bz-table",
                          size: "small",
                          "row-key": "questionId"
                        }, {
                          empty: withCtx(() => [
                            createElementVNode("div", _hoisted_77, [
                              _cache[57] || (_cache[57] = createElementVNode("i", { class: "bz-empty__icon" }, "◇", -1)),
                              createElementVNode("p", null, toDisplayString(searchedKeyword.value ? '没有匹配的试题' : '输入试题编号或题干关键字后回车'), 1),
                              (searchedKeyword.value)
                                ? (openBlock(), createElementBlock("button", {
                                    key: 0,
                                    class: "bz-btn bz-btn--ghost",
                                    onClick: clearSearch
                                  }, " 清空检索 "))
                                : createCommentVNode("", true)
                            ])
                          ]),
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              label: "题号",
                              width: "118"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("a", {
                                  class: "bz-link",
                                  title: '查看 ' + row.questionCode,
                                  onClick: $event => (openForm(row.questionId))
                                }, toDisplayString(row.questionCode), 9, _hoisted_73)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "题干",
                              "min-width": "230"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: "bz-ellipsis",
                                  title: plain(row.questionStem)
                                }, toDisplayString(clip(row.questionStem)), 9, _hoisted_74)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "typeName",
                              label: "题型",
                              width: "72"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "difficulty",
                              label: "难度",
                              width: "66"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "questionStatus",
                              label: "题目状态",
                              width: "88"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "questionScore",
                              label: "分值",
                              width: "66",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              label: "标注数",
                              width: "78"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: normalizeClass(["bz-tag", row.markCount > 1 ? 'bz-tag--ok' : 'bz-tag--warn'])
                                }, toDisplayString(row.markCount), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "当前标注与权重",
                              "min-width": "220"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("span", {
                                  class: "bz-ellipsis",
                                  title: row.markText
                                }, toDisplayString(row.markText || '未标注'), 9, _hoisted_75)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "定位",
                              width: "86",
                              fixed: "right"
                            }, {
                              default: withCtx(({ row }) => [
                                createElementVNode("button", {
                                  class: "bz-rowact",
                                  onClick: $event => (locateFromSearch(row))
                                }, "定位到该点", 8, _hoisted_76)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"])), [
                          [_directive_loading, searchState.value === 'loading']
                        ]),
                        createElementVNode("div", _hoisted_78, [
                          createVNode(_component_el_pagination, {
                            layout: "total, prev, pager, next",
                            "current-page": searchPage.page,
                            "page-size": searchPage.perPage,
                            total: searchPage.total,
                            onCurrentChange: onSearchPage
                          }, null, 8, ["current-page", "page-size", "total"])
                        ])
                      ], 64))
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ])
      ])
    ]),
    (selectedIds.value.length)
      ? (openBlock(), createElementBlock("footer", _hoisted_79, [
          createElementVNode("span", _hoisted_80, "已选 " + toDisplayString(selectedIds.value.length) + " 条", 1),
          createElementVNode("span", _hoisted_81, " 已标注 " + toDisplayString(markSelected.value.length) + " · 候选 " + toDisplayString(candSelected.value.length), 1),
          createElementVNode("button", {
            class: "bz-btn bz-btn--ghost bz-btn--sm",
            onClick: clearSelection
          }, "清空选择")
        ]))
      : createCommentVNode("", true),
    createVNode(_component_el_dialog, {
      modelValue: confirm.open,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((confirm.open) = $event)),
      title: confirm.title,
      width: "90%",
      top: "5vh",
      class: "bz-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "bz-btn bz-btn--ghost",
          disabled: confirm.busy,
          onClick: closeConfirm
        }, "取消", 8, _hoisted_87),
        createElementVNode("button", {
          class: "bz-btn bz-btn--primary",
          disabled: confirm.busy,
          onClick: submitConfirm
        }, toDisplayString(confirm.busy ? '提交中…' : '确认提交'), 9, _hoisted_88)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_82, [
          createElementVNode("p", _hoisted_83, toDisplayString(confirm.lead), 1),
          createElementVNode("ul", _hoisted_84, [
            createElementVNode("li", null, [
              _cache[58] || (_cache[58] = createTextVNode("目标知识点：", -1)),
              createElementVNode("b", null, toDisplayString(confirm.pointName || '—'), 1),
              createElementVNode("span", _hoisted_85, toDisplayString(confirm.pointCode), 1)
            ]),
            createElementVNode("li", null, [
              _cache[59] || (_cache[59] = createTextVNode("影响条数：", -1)),
              createElementVNode("b", null, toDisplayString(confirm.count), 1),
              _cache[60] || (_cache[60] = createTextVNode(" 条", -1))
            ]),
            createElementVNode("li", null, [
              _cache[61] || (_cache[61] = createTextVNode("权重档位：", -1)),
              createElementVNode("b", null, toDisplayString(confirm.weightLabel), 1)
            ]),
            createElementVNode("li", _hoisted_86, toDisplayString(confirm.danger), 1)
          ]),
          _cache[62] || (_cache[62] = createElementVNode("p", { class: "bz-confirm__tip" }, "确认后立即写库并回读四项计数；点取消不会改动任何数据。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: disabledDlg.open,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((disabledDlg.open) = $event)),
      title: "停用知识点标注清理",
      width: "90%",
      top: "5vh",
      class: "bz-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_94, "已选 " + toDisplayString(disabledSelected.value.length) + " 条", 1),
        createElementVNode("button", {
          class: "bz-btn bz-btn--ghost",
          onClick: _cache[19] || (_cache[19] = $event => (disabledDlg.open = false))
        }, "关闭"),
        createElementVNode("button", {
          class: "bz-btn bz-btn--ghost",
          disabled: !disabledSelected.value.length || disabledBusy.value,
          onClick: _cache[20] || (_cache[20] = $event => (submitDisabled('selected')))
        }, " 清理所选 ", 8, _hoisted_95),
        createElementVNode("button", {
          class: "bz-btn bz-btn--warn",
          disabled: disabledTotal.value === 0 || disabledBusy.value,
          onClick: _cache[21] || (_cache[21] = $event => (submitDisabled('all')))
        }, toDisplayString(disabledBusy.value ? '清理中 ' + disabledProgress.value + '/' + disabledTotal.value : '清理全部 ' + disabledTotal.value + ' 条'), 9, _hoisted_96)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_89, [
          _cache[63] || (_cache[63] = createElementVNode("span", { class: "bz-tag bz-tag--off" }, "15 个停用点", -1)),
          createElementVNode("span", _hoisted_90, "共 " + toDisplayString(disabledTotal.value) + " 条标注", 1),
          _cache[64] || (_cache[64] = createElementVNode("span", { class: "bz-dlg-head__hint" }, "清理后这些标注与两侧关系一并移除，左栏 15 个停用点的计数归零", -1))
        ]),
        (disabledState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_91, [
              _cache[65] || (_cache[65] = createElementVNode("i", { class: "bz-error__icon" }, "!", -1)),
              createElementVNode("p", null, toDisplayString(disabledError.value || '停用标注清单读取失败'), 1),
              createElementVNode("button", {
                class: "bz-btn bz-btn--ghost",
                onClick: loadDisabled
              }, "重试")
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: disabledRows.value,
                class: "bz-table",
                size: "small",
                "row-key": "markId",
                "max-height": "52vh",
                onSelectionChange: onDisabledSelection
              }, {
                empty: withCtx(() => [...(_cache[66] || (_cache[66] = [
                  createElementVNode("div", { class: "bz-empty bz-empty--sm" }, [
                    createElementVNode("i", { class: "bz-empty__icon" }, "◇"),
                    createElementVNode("p", null, "停用知识点上已没有标注")
                  ], -1)
                ]))]),
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    type: "selection",
                    width: "42",
                    "reserve-selection": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "pointName",
                    label: "知识点",
                    "min-width": "150"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "pointCode",
                    label: "知识点编码",
                    width: "128"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "questionCode",
                    label: "题号",
                    width: "118"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "typeName",
                    label: "题型",
                    width: "72"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "difficulty",
                    label: "难度",
                    width: "66"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "权重",
                    width: "80"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(["bz-tag", weightTagClass(row.pointWeight)])
                      }, toDisplayString(fmtWeight(row.pointWeight)), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "标注备注",
                    "min-width": "180"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: "bz-ellipsis",
                        title: row.markRemark
                      }, toDisplayString(row.markRemark || '—'), 9, _hoisted_92)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, disabledState.value === 'loading']
              ]),
              createElementVNode("div", _hoisted_93, [
                createVNode(_component_el_pagination, {
                  layout: "total, prev, pager, next",
                  "current-page": disabledPage.page,
                  "page-size": disabledPage.perPage,
                  total: disabledPage.total,
                  onCurrentChange: onDisabledPage
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ], 64))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: singleDlg.open,
      "onUpdate:modelValue": _cache[29] || (_cache[29] = $event => ((singleDlg.open) = $event)),
      title: "仅 1 个标注补标",
      width: "90%",
      top: "5vh",
      class: "bz-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("span", _hoisted_105, "已选 " + toDisplayString(singleSelected.value.length) + " 条", 1),
        createElementVNode("button", {
          class: "bz-btn bz-btn--ghost",
          onClick: _cache[28] || (_cache[28] = $event => (singleDlg.open = false))
        }, "关闭"),
        createElementVNode("button", {
          class: "bz-btn bz-btn--primary",
          disabled: !singleSelected.value.length || !singleTargetPoint.value || singleBusy.value,
          onClick: submitSingle
        }, toDisplayString(singleBusy.value ? '补标中…' : '批量补标'), 9, _hoisted_106)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_97, [
          createElementVNode("span", _hoisted_98, "单标注试题 " + toDisplayString(singlePage.total) + " 条", 1),
          _cache[67] || (_cache[67] = createElementVNode("span", { class: "bz-dlg-head__hint" }, "勾选后选目标知识点，一次补挂第二个知识点（新标注权重默认 1.00）", -1))
        ]),
        createElementVNode("div", _hoisted_99, [
          _cache[68] || (_cache[68] = createElementVNode("span", { class: "bz-dlg-head__label" }, "目标知识点", -1)),
          createVNode(_component_el_select, {
            modelValue: singleTargetPoint.value,
            "onUpdate:modelValue": _cache[23] || (_cache[23] = $event => ((singleTargetPoint).value = $event)),
            size: "small",
            filterable: "",
            class: "bz-dlg-head__sel",
            placeholder: "选择要补挂的知识点"
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(points.value, (p) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: p.pointId,
                  label: p.pointName + '（' + p.pointCode + '）',
                  value: String(p.pointId)
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_input, {
            modelValue: singleKeyword.value,
            "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((singleKeyword).value = $event)),
            size: "small",
            clearable: "",
            class: "bz-dlg-head__ipt",
            placeholder: "题号 / 题干",
            onKeyup: _cache[25] || (_cache[25] = withKeys($event => (loadSingle(1)), ["enter"])),
            onClear: _cache[26] || (_cache[26] = $event => (loadSingle(1)))
          }, null, 8, ["modelValue"])
        ]),
        (singleState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_100, [
              _cache[69] || (_cache[69] = createElementVNode("i", { class: "bz-error__icon" }, "!", -1)),
              createElementVNode("p", null, toDisplayString(singleError.value || '单标注清单读取失败'), 1),
              createElementVNode("button", {
                class: "bz-btn bz-btn--ghost",
                onClick: _cache[27] || (_cache[27] = $event => (loadSingle(singlePage.page)))
              }, "重试")
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              withDirectives((openBlock(), createBlock(_component_el_table, {
                data: singleRows.value,
                class: "bz-table",
                size: "small",
                "row-key": "questionId",
                "max-height": "46vh",
                onSelectionChange: onSingleSelection
              }, {
                empty: withCtx(() => [...(_cache[70] || (_cache[70] = [
                  createElementVNode("div", { class: "bz-empty bz-empty--sm" }, [
                    createElementVNode("i", { class: "bz-empty__icon" }, "✓"),
                    createElementVNode("p", null, "没有单标注试题了")
                  ], -1)
                ]))]),
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    type: "selection",
                    width: "42",
                    "reserve-selection": ""
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "questionCode",
                    label: "题号",
                    width: "118"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "题干",
                    "min-width": "230"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: "bz-ellipsis",
                        title: plain(row.questionStem)
                      }, toDisplayString(clip(row.questionStem)), 9, _hoisted_101)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "typeName",
                    label: "题型",
                    width: "72"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "difficulty",
                    label: "难度",
                    width: "66"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "questionStatus",
                    label: "题目状态",
                    width: "88"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "当前唯一知识点",
                    "min-width": "160"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: "bz-ellipsis",
                        title: row.pointNames
                      }, toDisplayString(row.pointNames || '—'), 9, _hoisted_102)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    label: "标注数",
                    width: "78"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", _hoisted_103, toDisplayString(row.markCount), 1)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])), [
                [_directive_loading, singleState.value === 'loading']
              ]),
              createElementVNode("div", _hoisted_104, [
                createVNode(_component_el_pagination, {
                  layout: "total, prev, pager, next",
                  "current-page": singlePage.page,
                  "page-size": singlePage.perPage,
                  total: singlePage.total,
                  onCurrentChange: loadSingle
                }, null, 8, ["current-page", "page-size", "total"])
              ])
            ], 64))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[30] || (_cache[30] = $event => ((formDlg.open) = $event)),
      title: "试题详情",
      width: "80%",
      top: "5vh",
      class: "bz-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[71] || (_cache[71] = createElementVNode("p", { class: "bz-dialog__tip" }, "查看走平台生成的表单页渲染，字段、字典与权限由生成页负责，本页不手写 CRUD 表单。", -1)),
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
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-29759044"]]);

export { Page, Page as default };
