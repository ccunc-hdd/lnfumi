const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, createCommentVNode, normalizeClass, Fragment, renderList, createVNode, withCtx, withDirectives, vModelText, withKeys, withModifiers, normalizeStyle, vShow  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "sj-page",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "sj-hero" };
const _hoisted_3 = { class: "sj-hero__chips" };
const _hoisted_4 = {
  key: 0,
  class: "sj-chip"
};
const _hoisted_5 = {
  key: 1,
  class: "sj-chip"
};
const _hoisted_6 = {
  key: 2,
  class: "sj-chip"
};
const _hoisted_7 = {
  key: 3,
  class: "sj-chip"
};
const _hoisted_8 = {
  key: 4,
  class: "sj-hero__hint"
};
const _hoisted_9 = { class: "sj-hero__meta" };
const _hoisted_10 = { class: "sj-hero__time" };
const _hoisted_11 = ["disabled"];
const _hoisted_12 = ["disabled"];
const _hoisted_13 = { class: "sj-kpis" };
const _hoisted_14 = {
  key: 1,
  class: "sj-kpi-error"
};
const _hoisted_15 = { class: "sj-kpi sj-kpi--a" };
const _hoisted_16 = { class: "sj-kpi__num" };
const _hoisted_17 = { class: "sj-kpi__foot" };
const _hoisted_18 = { class: "sj-kpi sj-kpi--b" };
const _hoisted_19 = { class: "sj-kpi__num sj-num--warn" };
const _hoisted_20 = { class: "sj-kpi sj-kpi--c" };
const _hoisted_21 = { class: "sj-kpi__num sj-num--ok" };
const _hoisted_22 = { class: "sj-kpi__foot" };
const _hoisted_23 = { class: "sj-kpi sj-kpi--d" };
const _hoisted_24 = { class: "sj-kpi__num" };
const _hoisted_25 = { class: "sj-kpi__foot" };
const _hoisted_26 = { class: "sj-body" };
const _hoisted_27 = { class: "sj-panel sj-pair" };
const _hoisted_28 = { class: "sj-panel__head" };
const _hoisted_29 = ["disabled"];
const _hoisted_30 = { class: "sj-filters" };
const _hoisted_31 = {
  class: "sj-seg",
  role: "tablist",
  "aria-label": "组卷方式"
};
const _hoisted_32 = ["aria-pressed", "disabled", "onClick"];
const _hoisted_33 = ["aria-pressed"];
const _hoisted_34 = { class: "sj-counts" };
const _hoisted_35 = { class: "sj-counts__item sj-counts__item--total" };
const _hoisted_36 = {
  key: 0,
  class: "sj-skeleton sj-skeleton--rows"
};
const _hoisted_37 = {
  key: 1,
  class: "sj-error"
};
const _hoisted_38 = { class: "sj-error__text" };
const _hoisted_39 = {
  key: 2,
  class: "sj-empty"
};
const _hoisted_40 = {
  key: 3,
  class: "sj-pair__body"
};
const _hoisted_41 = { class: "sj-table-wrap" };
const _hoisted_42 = { class: "sj-table" };
const _hoisted_43 = ["onClick", "onKeydown"];
const _hoisted_44 = { class: "sj-col--name" };
const _hoisted_45 = ["title"];
const _hoisted_46 = { class: "sj-row__code" };
const _hoisted_47 = { class: "sj-tag" };
const _hoisted_48 = { class: "sj-col--num" };
const _hoisted_49 = { class: "sj-col--secs" };
const _hoisted_50 = { class: "sj-secs" };
const _hoisted_51 = ["title"];
const _hoisted_52 = { class: "sj-secs__sum" };
const _hoisted_53 = { class: "sj-col--diff" };
const _hoisted_54 = { class: "sj-bar" };
const _hoisted_55 = { class: "sj-pair__foot" };
const _hoisted_56 = { class: "sj-pair__sum" };
const _hoisted_57 = { class: "sj-mid" };
const _hoisted_58 = { class: "sj-panel sj-type" };
const _hoisted_59 = {
  key: 0,
  class: "sj-skeleton sj-skeleton--rows"
};
const _hoisted_60 = {
  key: 1,
  class: "sj-error sj-error--sm"
};
const _hoisted_61 = { class: "sj-error__text" };
const _hoisted_62 = {
  key: 2,
  class: "sj-type__list"
};
const _hoisted_63 = ["onClick", "onKeydown"];
const _hoisted_64 = { class: "sj-type__name" };
const _hoisted_65 = { class: "sj-type__cnt" };
const _hoisted_66 = { class: "sj-type__score" };
const _hoisted_67 = { class: "sj-type__sum" };
const _hoisted_68 = { class: "sj-panel sj-matrix" };
const _hoisted_69 = { class: "sj-panel__head" };
const _hoisted_70 = { class: "sj-panel__hint" };
const _hoisted_71 = {
  key: 0,
  class: "sj-skeleton sj-skeleton--grid"
};
const _hoisted_72 = {
  key: 1,
  class: "sj-error sj-error--sm"
};
const _hoisted_73 = { class: "sj-error__text" };
const _hoisted_74 = {
  key: 2,
  class: "sj-matrix__body"
};
const _hoisted_75 = { class: "sj-matrix__no" };
const _hoisted_76 = ["disabled", "onClick"];
const _hoisted_77 = ["disabled", "onClick"];
const _hoisted_78 = { class: "sj-matrix__sum" };
const _hoisted_79 = { class: "sj-matrix__foot" };
const _hoisted_80 = { class: "sj-panel__head" };
const _hoisted_81 = { class: "sj-panel__title" };
const _hoisted_82 = {
  key: 0,
  class: "sj-panel__subject"
};
const _hoisted_83 = {
  key: 1,
  class: "sj-panel__subject"
};
const _hoisted_84 = { class: "sj-panel__hint" };
const _hoisted_85 = ["disabled"];
const _hoisted_86 = { class: "sj-detail__body" };
const _hoisted_87 = {
  key: 0,
  class: "sj-skeleton sj-skeleton--rows"
};
const _hoisted_88 = {
  key: 1,
  class: "sj-error sj-error--sm"
};
const _hoisted_89 = { class: "sj-error__text" };
const _hoisted_90 = {
  key: 2,
  class: "sj-empty sj-empty--sm"
};
const _hoisted_91 = {
  key: 3,
  class: "sj-detail__grid"
};
const _hoisted_92 = { class: "sj-detail__cards" };
const _hoisted_93 = ["onClick", "onKeydown"];
const _hoisted_94 = { class: "sj-sec__no" };
const _hoisted_95 = { class: "sj-sec__type" };
const _hoisted_96 = { class: "sj-sec__score" };
const _hoisted_97 = { class: "sj-sec__cnt" };
const _hoisted_98 = { class: "sj-sec__paper" };
const _hoisted_99 = {
  key: 0,
  class: "sj-empty sj-empty--sm"
};
const _hoisted_100 = { class: "sj-detail__seq" };
const _hoisted_101 = {
  key: 0,
  class: "sj-table sj-table--sm"
};
const _hoisted_102 = { class: "sj-col--num" };
const _hoisted_103 = {
  key: 1,
  class: "sj-empty sj-empty--sm"
};
const _hoisted_104 = { class: "sj-dialog__bar" };
const _hoisted_105 = { class: "sj-dialog__hint" };
const _hoisted_106 = ["disabled"];
const _hoisted_107 = {
  key: 0,
  class: "sj-skeleton sj-skeleton--rows"
};
const _hoisted_108 = {
  key: 1,
  class: "sj-error"
};
const _hoisted_109 = { class: "sj-error__text" };
const _hoisted_110 = {
  key: 2,
  class: "sj-empty"
};
const _hoisted_111 = { class: "sj-table sj-table--sm" };
const _hoisted_112 = ["title"];
const _hoisted_113 = { class: "sj-col--num" };
const _hoisted_114 = { class: "sj-dialog__foot" };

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
  summary: '/api/lc/data-service/sj_jg_summary',
  pair: '/api/lc/data-service/sj_jg_pair',
  typeSummary: '/api/lc/data-service/sj_jg_type_summary',
  matrix: '/api/lc/data-service/sj_jg_matrix',
  section: '/api/lc/data-service/sj_jg_section_list',
  seq: '/api/lc/data-service/sj_jg_seq_list',
  cell: '/api/lc/data-service/sj_jg_cell_list'
};

const MODE_OPTIONS = ['', '手工编排', '规则抽题'];
const STATUS_OPTIONS = ['草稿', '已组卷', '已发布', '已归档'];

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
  const rows = (data && Array.isArray(data.rows)) ? data.rows : [];
  const total = Number((data && data.total != null) ? data.total : rows.length) || 0;
  return { rows, total };
}

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function fmtScore(value) {
  const n = num(value);
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

function fmtDiff(value) {
  const n = num(value);
  if (Math.abs(n) < 0.001) return '0';
  return (n > 0 ? '+' : '') + fmtScore(n);
}

function splitList(text) {
  return String(text || '').split('/').filter((item) => item !== '');
}

function typeAt(row, index) {
  const list = splitList(row.sectionTypes);
  return list[index] || ('第 ' + (index + 1) + ' 段');
}

function diffClass(value) {
  const n = num(value);
  if (Math.abs(n) < 0.001) return 'is-even';
  return n > 0 ? 'is-plus' : 'is-minus';
}

const updatedAt = ref('');
const refreshing = ref(false);
const exporting = ref(false);

const modeFilter = ref('');
const statusFilter = ref('');
const keyword = ref('');
const diffOnly = ref(false);
let keywordTimer = null;

const summary = reactive({
  paperTotal: 0,
  diffPaperCnt: 0,
  sectionTotal: 0,
  questionTotal: 0,
  requiredTotal: 0,
  optionalTotal: 0,
  typeCnt: 0,
  typeOkCnt: 0,
  sectionScoreSum: 0
});
const summaryStatus = ref('loading');
const summaryError = ref('');

const pairRows = ref([]);
const fullRows = ref([]);
const pairStatus = ref('loading');
const pairError = ref('');
const pairPage = reactive({ page: 1, perPage: 10, total: 0 });

const typeRows = ref([]);
const typeStatus = ref('loading');
const typeError = ref('');

const matrixRows = ref([]);
const matrixStatus = ref('loading');
const matrixError = ref('');

const detail = reactive({
  paperCode: '',
  paperName: '',
  sectionTypeName: '',
  sectionNo: null,
  sections: [],
  seqRows: [],
  seqAll: [],
  status: 'idle',
  error: '',
  collapsed: false
});

const drill = reactive({
  open: false,
  title: '',
  questionNo: '',
  requiredFlag: '1',
  rows: [],
  total: 0,
  page: 1,
  perPage: 20,
  loading: false,
  error: ''
});

const modeCounts = computed(() => {
  const out = {};
  fullRows.value.forEach((row) => {
    out[row.composeMode] = (out[row.composeMode] || 0) + 1;
  });
  return out;
});

const statusCounts = computed(() => {
  const out = {};
  STATUS_OPTIONS.forEach((opt) => { out[opt] = 0; });
  fullRows.value.forEach((row) => {
    if (out[row.statusName] !== undefined) out[row.statusName] += 1;
  });
  return out;
});

const statusTotal = computed(() => Object.keys(statusCounts.value)
  .reduce((sum, key) => sum + statusCounts.value[key], 0));

const maxDiff = computed(() => {
  const list = fullRows.value.map((row) => Math.abs(num(row.diffScore)));
  const max = list.length ? Math.max.apply(null, list) : 0;
  return max > 0 ? max : 1;
});

const matrixTotal = computed(() => matrixRows.value
  .reduce((sum, row) => sum + num(row.cellTotal), 0));

const matrixScoreRange = computed(() => {
  if (!matrixRows.value.length) return '—';
  let min = null;
  let max = null;
  matrixRows.value.forEach((row) => {
    const lo = num(row.minScore);
    const hi = num(row.maxScore);
    if (min === null || lo < min) min = lo;
    if (max === null || hi > max) max = hi;
  });
  return fmtScore(min) + ' ~ ' + fmtScore(max) + ' 分';
});

function barWidth(value) {
  const ratio = Math.abs(num(value)) / maxDiff.value;
  return Math.max(6, Math.round(ratio * 100)) + '%';
}

function cellClass(count) {
  const n = num(count);
  if (!n) return 'is-zero';
  return n >= 120 ? 'is-hot' : 'is-warm';
}

function queryBody(extra) {
  return Object.assign({
    composeMode: modeFilter.value || '',
    statusName: statusFilter.value || '',
    keyword: keyword.value || '',
    diffOnly: diffOnly.value ? '1' : '0'
  }, extra || {});
}

async function loadSummary() {
  summaryStatus.value = 'loading';
  summaryError.value = '';
  try {
    const data = await call(SVC.summary, {});
    const row = (toRows(data).rows || [])[0] || {};
    Object.keys(summary).forEach((key) => {
      summary[key] = num(row[key]);
    });
    summaryStatus.value = 'ready';
  } catch (err) {
    summaryStatus.value = 'error';
    summaryError.value = err.message || '口径总览读取失败';
  }
}

async function loadFull() {
  try {
    const data = await call(SVC.pair, queryBody({ statusName: '', page: 1, perPage: 200 }));
    fullRows.value = toRows(data).rows;
  } catch (err) {
    fullRows.value = [];
  }
}

async function loadPair() {
  pairStatus.value = 'loading';
  pairError.value = '';
  try {
    const data = await call(SVC.pair, queryBody({ page: pairPage.page, perPage: pairPage.perPage }));
    const parsed = toRows(data);
    pairRows.value = parsed.rows;
    pairPage.total = parsed.total;
    pairStatus.value = 'ready';
  } catch (err) {
    pairStatus.value = 'error';
    pairError.value = err.message || '对照表读取失败';
  }
}

async function loadTypeSummary() {
  typeStatus.value = 'loading';
  typeError.value = '';
  try {
    const data = await call(SVC.typeSummary, {});
    typeRows.value = toRows(data).rows;
    typeStatus.value = 'ready';
  } catch (err) {
    typeStatus.value = 'error';
    typeError.value = err.message || '分值口径读取失败';
  }
}

async function loadMatrix() {
  matrixStatus.value = 'loading';
  matrixError.value = '';
  try {
    const data = await call(SVC.matrix, {});
    matrixRows.value = toRows(data).rows;
    matrixStatus.value = 'ready';
  } catch (err) {
    matrixStatus.value = 'error';
    matrixError.value = err.message || '题序矩阵读取失败';
  }
}

async function reloadDetail() {
  if (detail.paperCode) {
    await loadPaperDetail(detail.paperCode);
  } else if (detail.sectionTypeName) {
    await loadTypeSections(detail.sectionTypeName);
  }
}

async function loadPaperDetail(paperCode) {
  detail.status = 'loading';
  detail.error = '';
  try {
    const secData = await call(SVC.section, { paperCode, page: 1, perPage: 50 });
    const seqData = await call(SVC.seq, { paperCode, page: 1, perPage: 100 });
    detail.sections = toRows(secData).rows;
    detail.seqAll = toRows(seqData).rows;
    detail.seqRows = detail.seqAll.slice();
    detail.sectionNo = null;
    detail.status = 'ready';
    if (!detail.sections.length) detail.status = 'empty';
  } catch (err) {
    detail.status = 'error';
    detail.error = err.message || '卷面明细读取失败';
  }
}

async function loadTypeSections(typeName) {
  detail.status = 'loading';
  detail.error = '';
  try {
    const secData = await call(SVC.section, { sectionTypeName: typeName, page: 1, perPage: 50 });
    detail.sections = toRows(secData).rows;
    detail.seqAll = [];
    detail.seqRows = [];
    detail.sectionNo = null;
    detail.status = 'ready';
    if (!detail.sections.length) detail.status = 'empty';
  } catch (err) {
    detail.status = 'error';
    detail.error = err.message || '该类大题读取失败';
  }
}

function selectPaper(row) {
  if (detail.paperCode === row.paperCode) {
    clearSelection();
    return;
  }
  detail.paperCode = row.paperCode;
  detail.paperName = row.paperName;
  detail.sectionTypeName = '';
  detail.sectionNo = null;
  detail.collapsed = false;
  loadPaperDetail(row.paperCode);
}

function selectType(row) {
  if (detail.sectionTypeName === row.typeName) {
    clearSelection();
    return;
  }
  detail.sectionTypeName = row.typeName;
  detail.paperCode = '';
  detail.paperName = '';
  detail.sectionNo = null;
  detail.collapsed = false;
  loadTypeSections(row.typeName);
}

function pickSection(sec) {
  detail.sectionNo = sec.sectionNo;
  if (!sec.paperCode) return;
  if (detail.paperCode !== sec.paperCode) {
    detail.paperCode = sec.paperCode;
    detail.sectionTypeName = '';
    loadPaperDetail(sec.paperCode).then(() => {
      detail.sectionNo = sec.sectionNo;
      filterSeqBySection(sec.sectionNo);
    });
    return;
  }
  filterSeqBySection(sec.sectionNo);
}

function filterSeqBySection(sectionNo) {
  if (detail.seqAll.length) {
    const hit = detail.seqAll.filter((row) => Number(row.sectionNo) === Number(sectionNo));
    detail.seqRows = hit.length ? hit : detail.seqAll.slice();
    return;
  }
  call(SVC.seq, { paperCode: detail.paperCode, sectionNo: String(sectionNo), page: 1, perPage: 20 })
    .then((data) => { detail.seqRows = toRows(data).rows; })
    .catch(() => {});
}

function clearSelection() {
  detail.paperCode = '';
  detail.paperName = '';
  detail.sectionTypeName = '';
  detail.sectionNo = null;
  detail.sections = [];
  detail.seqRows = [];
  detail.seqAll = [];
  detail.status = 'idle';
  detail.error = '';
}

function toggleDetail() {
  detail.collapsed = !detail.collapsed;
}

async function openCell(questionNo, requiredFlag) {
  drill.open = true;
  drill.questionNo = String(questionNo);
  drill.requiredFlag = String(requiredFlag);
  drill.page = 1;
  drill.total = 0;
  drill.rows = [];
  drill.title = '题序 ' + questionNo + ' · ' + (String(requiredFlag) === '1' ? '必答' : '选答') + ' 题单';
  await loadDrill();
}

async function loadDrill() {
  drill.loading = true;
  drill.error = '';
  try {
    const data = await call(SVC.cell, {
      questionNo: drill.questionNo,
      requiredFlag: drill.requiredFlag,
      page: drill.page,
      perPage: drill.perPage
    });
    const parsed = toRows(data);
    drill.rows = parsed.rows;
    drill.total = parsed.total;
  } catch (err) {
    drill.error = err.message || '题单读取失败';
  } finally {
    drill.loading = false;
  }
}

function onDrillPage(page) {
  drill.page = page;
  loadDrill();
}

function onPairPage(page) {
  pairPage.page = page;
  loadPair();
}

function onFilterChange() {
  pairPage.page = 1;
  loadFull();
  loadPair();
}

function setMode(mode) {
  modeFilter.value = mode;
  onFilterChange();
}

function setStatus(status) {
  statusFilter.value = status;
  onFilterChange();
}

function setKeyword(value) {
  keyword.value = value;
  onFilterChange();
}

function toggleDiffOnly() {
  diffOnly.value = !diffOnly.value;
  onFilterChange();
}

function onKeywordInput() {
  if (keywordTimer) clearTimeout(keywordTimer);
  keywordTimer = setTimeout(() => {
    pairPage.page = 1;
    loadFull();
    loadPair();
  }, 200);
}

function resetFilters() {
  modeFilter.value = '';
  statusFilter.value = '';
  keyword.value = '';
  diffOnly.value = false;
  pairPage.page = 1;
  loadFull();
  loadPair();
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await Promise.all([loadSummary(), loadTypeSummary(), loadMatrix(), loadFull()]);
    await loadPair();
    updatedAt.value = stamp();
    ElMessage.success('已刷新结构数据');
  } finally {
    refreshing.value = false;
  }
}

function stamp() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate())
    + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds());
}

function csvCell(value) {
  const text = String(value == null ? '' : value);
  if (/[",\r\n]/.test(text)) return '"' + text.replace(/"/g, '""') + '"';
  return text;
}

function downloadCsv(filename, matrix) {
  const text = matrix.map((line) => line.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

async function exportCsv() {
  if (exporting.value) return;
  exporting.value = true;
  try {
    const data = await call(SVC.pair, queryBody({ statusName: statusFilter.value || '', page: 1, perPage: 200 }));
    const rows = toRows(data).rows;
    const head = ['卷名', '卷编码', '组卷方式', '状态', '总分', '大题合计', '差异'];
    const body = rows.map((row) => [
      row.paperName,
      row.paperCode,
      row.composeMode,
      row.statusName,
      fmtScore(row.totalScore),
      fmtScore(row.sectionSum),
      fmtDiff(row.diffScore)
    ]);
    downloadCsv('试卷结构分析看板-' + stamp().replace(/[-: ]/g, '') + '.csv', [head].concat(body));
    ElMessage.success('已导出 ' + body.length + ' 行结构对照');
  } catch (err) {
    ElMessage.error('导出失败，请重试');
  } finally {
    exporting.value = false;
  }
}

onMounted(() => {
  loadSummary();
  loadTypeSummary();
  loadMatrix();
  loadFull();
  loadPair();
  updatedAt.value = stamp();
});

onBeforeUnmount(() => {
  if (keywordTimer) clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[14] || (_cache[14] = createElementVNode("div", { class: "sj-hero__main" }, [
        createElementVNode("h1", { class: "sj-hero__title" }, "试卷结构分析看板"),
        createElementVNode("p", { class: "sj-hero__sub" }, "试卷总分 vs 四大题分值合计 · 五类大题分值口径 · 题序×必答矩阵")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        (modeFilter.value)
          ? (openBlock(), createElementBlock("span", _hoisted_4, [
              _cache[9] || (_cache[9] = createTextVNode(" 组卷方式 ", -1)),
              createElementVNode("b", null, toDisplayString(modeFilter.value), 1),
              createElementVNode("i", {
                class: "sj-chip__x",
                title: "清除组卷方式",
                onClick: _cache[0] || (_cache[0] = $event => (setMode('')))
              }, "×")
            ]))
          : createCommentVNode("", true),
        (statusFilter.value)
          ? (openBlock(), createElementBlock("span", _hoisted_5, [
              _cache[10] || (_cache[10] = createTextVNode(" 状态 ", -1)),
              createElementVNode("b", null, toDisplayString(statusFilter.value), 1),
              createElementVNode("i", {
                class: "sj-chip__x",
                title: "清除状态",
                onClick: _cache[1] || (_cache[1] = $event => (setStatus('')))
              }, "×")
            ]))
          : createCommentVNode("", true),
        (keyword.value)
          ? (openBlock(), createElementBlock("span", _hoisted_6, [
              _cache[11] || (_cache[11] = createTextVNode(" 关键字 ", -1)),
              createElementVNode("b", null, toDisplayString(keyword.value), 1),
              createElementVNode("i", {
                class: "sj-chip__x",
                title: "清除关键字",
                onClick: _cache[2] || (_cache[2] = $event => (setKeyword('')))
              }, "×")
            ]))
          : createCommentVNode("", true),
        (diffOnly.value)
          ? (openBlock(), createElementBlock("span", _hoisted_7, [
              _cache[12] || (_cache[12] = createTextVNode(" 只看差异 ", -1)),
              _cache[13] || (_cache[13] = createElementVNode("b", null, "是", -1)),
              createElementVNode("i", {
                class: "sj-chip__x",
                title: "关闭只看差异",
                onClick: _cache[3] || (_cache[3] = $event => (toggleDiffOnly()))
              }, "×")
            ]))
          : createCommentVNode("", true),
        (!modeFilter.value && !statusFilter.value && !keyword.value && !diffOnly.value)
          ? (openBlock(), createElementBlock("span", _hoisted_8, " 点差异行或矩阵格即可定位该卷的大题与题序 "))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("span", _hoisted_10, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "sj-btn sj-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["sj-spin", { 'is-on': refreshing.value }])
          }, "↻", 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_11),
        createElementVNode("button", {
          class: "sj-btn sj-btn--ghost",
          disabled: !fullRows.value.length || exporting.value,
          onClick: exportCsv
        }, toDisplayString(exporting.value ? '导出中' : '导出'), 9, _hoisted_12)
      ])
    ]),
    createElementVNode("section", _hoisted_13, [
      (summaryStatus.value === 'loading')
        ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(4, (n) => {
            return createElementVNode("div", {
              key: 'ks' + n,
              class: "sj-kpi sj-kpi--skeleton"
            })
          }), 64))
        : (summaryStatus.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_14, [
              _cache[15] || (_cache[15] = createElementVNode("span", { class: "sj-error__icon" }, "!", -1)),
              createElementVNode("p", null, toDisplayString(summaryError.value || '口径总览读取失败'), 1),
              createElementVNode("button", {
                class: "sj-btn sj-btn--ghost",
                onClick: loadSummary
              }, "重试")
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              createElementVNode("div", _hoisted_15, [
                _cache[16] || (_cache[16] = createElementVNode("span", { class: "sj-kpi__label" }, "试卷总数", -1)),
                createElementVNode("b", _hoisted_16, toDisplayString(summary.paperTotal), 1),
                createElementVNode("span", _hoisted_17, "手工编排 " + toDisplayString(modeCounts.value['手工编排'] || 0) + " · 规则抽题 " + toDisplayString(modeCounts.value['规则抽题'] || 0), 1)
              ]),
              createElementVNode("div", _hoisted_18, [
                _cache[17] || (_cache[17] = createElementVNode("span", { class: "sj-kpi__label" }, "卷面差异卷数", -1)),
                createElementVNode("b", _hoisted_19, toDisplayString(summary.diffPaperCnt), 1),
                _cache[18] || (_cache[18] = createElementVNode("span", { class: "sj-kpi__foot" }, "差异＝总分−四大题合计，点击只看差异", -1)),
                createElementVNode("button", {
                  class: "sj-kpi__link",
                  onClick: toggleDiffOnly
                }, "只看差异")
              ]),
              createElementVNode("div", _hoisted_20, [
                _cache[19] || (_cache[19] = createElementVNode("span", { class: "sj-kpi__label" }, "单值口径合规类型", -1)),
                createElementVNode("b", _hoisted_21, toDisplayString(summary.typeOkCnt) + " / " + toDisplayString(summary.typeCnt), 1),
                createElementVNode("span", _hoisted_22, "5 类大题各 24 个，总额 " + toDisplayString(summary.sectionScoreSum) + " 分", 1)
              ]),
              createElementVNode("div", _hoisted_23, [
                _cache[20] || (_cache[20] = createElementVNode("span", { class: "sj-kpi__label" }, "大题试题覆盖", -1)),
                createElementVNode("b", _hoisted_24, toDisplayString(summary.questionTotal), 1),
                createElementVNode("span", _hoisted_25, "必答 " + toDisplayString(summary.requiredTotal) + " · 选答 " + toDisplayString(summary.optionalTotal) + " · 大题 " + toDisplayString(summary.sectionTotal), 1)
              ])
            ], 64))
    ]),
    createElementVNode("div", _hoisted_26, [
      createElementVNode("section", _hoisted_27, [
        createElementVNode("div", _hoisted_28, [
          _cache[21] || (_cache[21] = createElementVNode("h2", { class: "sj-panel__title" }, "卷面分值与大题结构对照", -1)),
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "sj-panel__hint" }, "差异 ＝ 试卷总分 − 四大题分值合计", -1)),
          createElementVNode("button", {
            class: "sj-btn sj-btn--ghost sj-btn--sm",
            disabled: !detail.paperCode,
            onClick: clearSelection
          }, " 还原全量 ", 8, _hoisted_29)
        ]),
        createElementVNode("div", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            (openBlock(), createElementBlock(Fragment, null, renderList(MODE_OPTIONS, (opt) => {
              return createElementVNode("button", {
                key: 'm' + opt,
                class: normalizeClass(["sj-seg__item", { 'is-active': modeFilter.value === opt }]),
                "aria-pressed": modeFilter.value === opt,
                disabled: pairStatus.value === 'loading',
                onClick: $event => (setMode(opt))
              }, toDisplayString(opt || '全部'), 11, _hoisted_32)
            }), 64))
          ]),
          createVNode(_component_el_select, {
            modelValue: statusFilter.value,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((statusFilter).value = $event)),
            class: "sj-select",
            size: "small",
            placeholder: "全部状态",
            clearable: "",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_OPTIONS, (opt) => {
                return createVNode(_component_el_option, {
                  key: 's' + opt,
                  label: opt,
                  value: opt
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          withDirectives(createElementVNode("input", {
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((keyword).value = $event)),
            class: "sj-input",
            type: "text",
            placeholder: "卷名或卷编码，如 P001",
            onInput: onKeywordInput
          }, null, 544), [
            [vModelText, keyword.value]
          ]),
          createElementVNode("button", {
            class: normalizeClass(["sj-toggle", { 'is-on': diffOnly.value }]),
            "aria-pressed": diffOnly.value,
            onClick: toggleDiffOnly
          }, " 只看差异 ", 10, _hoisted_33),
          createElementVNode("button", {
            class: "sj-btn sj-btn--ghost sj-btn--sm",
            onClick: resetFilters
          }, "重置")
        ]),
        createElementVNode("div", _hoisted_34, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "sj-counts__item" }, "状态计数：", -1)),
          (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_OPTIONS, (opt) => {
            return createElementVNode("span", {
              key: 'c' + opt,
              class: "sj-counts__item"
            }, [
              createTextVNode(toDisplayString(opt) + " ", 1),
              createElementVNode("b", null, toDisplayString(statusCounts.value[opt] || 0), 1)
            ])
          }), 64)),
          createElementVNode("span", _hoisted_35, [
            _cache[23] || (_cache[23] = createTextVNode("合计 ", -1)),
            createElementVNode("b", null, toDisplayString(statusTotal.value), 1)
          ])
        ]),
        (pairStatus.value === 'loading')
          ? (openBlock(), createElementBlock("div", _hoisted_36))
          : (pairStatus.value === 'error')
            ? (openBlock(), createElementBlock("div", _hoisted_37, [
                _cache[25] || (_cache[25] = createElementVNode("span", { class: "sj-error__icon" }, "!", -1)),
                createElementVNode("p", _hoisted_38, toDisplayString(pairError.value || '对照表读取失败'), 1),
                createElementVNode("button", {
                  class: "sj-btn sj-btn--ghost",
                  onClick: loadPair
                }, "重试")
              ]))
            : (!pairRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_39, [
                  _cache[26] || (_cache[26] = createElementVNode("span", { class: "sj-empty__icon" }, "◎", -1)),
                  _cache[27] || (_cache[27] = createElementVNode("p", { class: "sj-empty__main" }, "当前筛选没有匹配的试卷", -1)),
                  _cache[28] || (_cache[28] = createElementVNode("p", { class: "sj-empty__sub" }, "换一种组卷方式、清掉状态或关键字再看", -1)),
                  createElementVNode("button", {
                    class: "sj-btn sj-btn--primary",
                    onClick: resetFilters
                  }, "清除筛选")
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_40, [
                  createElementVNode("div", _hoisted_41, [
                    createElementVNode("table", _hoisted_42, [
                      _cache[29] || (_cache[29] = createElementVNode("thead", null, [
                        createElementVNode("tr", null, [
                          createElementVNode("th", { class: "sj-col--name" }, "试卷 / 编码"),
                          createElementVNode("th", null, "组卷方式"),
                          createElementVNode("th", null, "状态"),
                          createElementVNode("th", { class: "sj-col--num" }, "试卷总分"),
                          createElementVNode("th", { class: "sj-col--secs" }, "四大题分值合计"),
                          createElementVNode("th", { class: "sj-col--diff" }, "差异")
                        ])
                      ], -1)),
                      createElementVNode("tbody", null, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(pairRows.value, (row) => {
                          return (openBlock(), createElementBlock("tr", {
                            key: row.paperCode,
                            class: normalizeClass(["sj-row", {
                  'is-active': detail.paperCode === row.paperCode,
                  'is-ok': Number(row.diffScore) === 0,
                  'is-bad': Number(row.diffScore) !== 0
                }]),
                            tabindex: "0",
                            onClick: $event => (selectPaper(row)),
                            onKeydown: [
                              withKeys(withModifiers($event => (selectPaper(row)), ["prevent"]), ["enter"]),
                              withKeys(withModifiers($event => (selectPaper(row)), ["prevent"]), ["space"])
                            ]
                          }, [
                            createElementVNode("td", _hoisted_44, [
                              createElementVNode("span", {
                                class: "sj-row__name",
                                title: row.paperName
                              }, toDisplayString(row.paperName), 9, _hoisted_45),
                              createElementVNode("span", _hoisted_46, toDisplayString(row.paperCode), 1)
                            ]),
                            createElementVNode("td", null, toDisplayString(row.composeMode), 1),
                            createElementVNode("td", null, [
                              createElementVNode("span", _hoisted_47, toDisplayString(row.statusName), 1)
                            ]),
                            createElementVNode("td", _hoisted_48, [
                              createElementVNode("b", null, toDisplayString(fmtScore(row.totalScore)), 1)
                            ]),
                            createElementVNode("td", _hoisted_49, [
                              createElementVNode("span", _hoisted_50, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(splitList(row.sectionScores), (score, idx) => {
                                  return (openBlock(), createElementBlock("span", {
                                    key: 'sc' + row.paperCode + idx,
                                    class: "sj-secs__cell",
                                    title: typeAt(row, idx) + ' ' + fmtScore(score)
                                  }, toDisplayString(typeAt(row, idx)) + " " + toDisplayString(fmtScore(score)), 9, _hoisted_51))
                                }), 128))
                              ]),
                              createElementVNode("span", _hoisted_52, "＝ " + toDisplayString(fmtScore(row.sectionSum)), 1)
                            ]),
                            createElementVNode("td", _hoisted_53, [
                              createElementVNode("span", {
                                class: normalizeClass(["sj-diff", diffClass(row.diffScore)])
                              }, toDisplayString(fmtDiff(row.diffScore)), 3),
                              createElementVNode("span", _hoisted_54, [
                                createElementVNode("i", {
                                  style: normalizeStyle({ width: barWidth(row.diffScore) })
                                }, null, 4)
                              ])
                            ])
                          ], 42, _hoisted_43))
                        }), 128))
                      ])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_55, [
                    createElementVNode("span", _hoisted_56, " 本页 " + toDisplayString(pairRows.value.length) + " 行 · 全量 " + toDisplayString(fullRows.value.length) + " 卷 · 差异卷 " + toDisplayString(summary.diffPaperCnt) + " · 合计口径 " + toDisplayString(summary.sectionScoreSum) + " 分 ", 1),
                    createVNode(_component_el_pagination, {
                      "current-page": pairPage.page,
                      "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((pairPage.page) = $event)),
                      "page-size": pairPage.perPage,
                      total: pairPage.total,
                      "pager-count": 5,
                      layout: "total, prev, pager, next",
                      small: "",
                      background: "",
                      onCurrentChange: onPairPage
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ]))
      ]),
      createElementVNode("section", _hoisted_57, [
        createElementVNode("div", _hoisted_58, [
          _cache[31] || (_cache[31] = createElementVNode("div", { class: "sj-panel__head" }, [
            createElementVNode("h2", { class: "sj-panel__title" }, "五类大题分值口径"),
            createElementVNode("span", { class: "sj-panel__hint" }, "点类型条把下方面板切成该类大题")
          ], -1)),
          (typeStatus.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_59))
            : (typeStatus.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_60, [
                  _cache[30] || (_cache[30] = createElementVNode("span", { class: "sj-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_61, toDisplayString(typeError.value || '分值口径读取失败'), 1),
                  createElementVNode("button", {
                    class: "sj-btn sj-btn--ghost sj-btn--sm",
                    onClick: loadTypeSummary
                  }, "重试")
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_62, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(typeRows.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: 't' + row.typeName,
                      class: normalizeClass(["sj-type__row", { 'is-bad': Number(row.scoreKinds) > 1, 'is-active': detail.sectionTypeName === row.typeName }]),
                      tabindex: "0",
                      onClick: $event => (selectType(row)),
                      onKeydown: withKeys(withModifiers($event => (selectType(row)), ["prevent"]), ["enter"])
                    }, [
                      createElementVNode("span", _hoisted_64, toDisplayString(row.typeName), 1),
                      createElementVNode("span", _hoisted_65, toDisplayString(row.sectionCnt) + " 个大题", 1),
                      createElementVNode("span", _hoisted_66, "单一分值 " + toDisplayString(fmtScore(row.minScore)), 1),
                      createElementVNode("span", _hoisted_67, "＝ " + toDisplayString(fmtScore(row.sectionSum)), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["sj-type__flag", Number(row.scoreKinds) > 1 ? 'is-bad' : 'is-ok'])
                      }, toDisplayString(Number(row.scoreKinds) > 1 ? '混用分值 ' + row.scoreList : '口径合规'), 3)
                    ], 42, _hoisted_63))
                  }), 128))
                ]))
        ]),
        createElementVNode("div", _hoisted_68, [
          createElementVNode("div", _hoisted_69, [
            _cache[32] || (_cache[32] = createElementVNode("h2", { class: "sj-panel__title" }, "题序 × 必答矩阵", -1)),
            createElementVNode("span", _hoisted_70, "10 格合计 " + toDisplayString(matrixTotal.value) + " 条", 1)
          ]),
          (matrixStatus.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_71))
            : (matrixStatus.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_72, [
                  _cache[33] || (_cache[33] = createElementVNode("span", { class: "sj-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_73, toDisplayString(matrixError.value || '题序矩阵读取失败'), 1),
                  createElementVNode("button", {
                    class: "sj-btn sj-btn--ghost sj-btn--sm",
                    onClick: loadMatrix
                  }, "重试")
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_74, [
                  _cache[34] || (_cache[34] = createElementVNode("div", { class: "sj-matrix__head" }, [
                    createElementVNode("span", null, "题序"),
                    createElementVNode("span", null, "必答"),
                    createElementVNode("span", null, "选答"),
                    createElementVNode("span", null, "小计")
                  ], -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(matrixRows.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: 'mx' + row.questionNo,
                      class: "sj-matrix__row"
                    }, [
                      createElementVNode("span", _hoisted_75, "题序 " + toDisplayString(row.questionNo), 1),
                      createElementVNode("button", {
                        class: normalizeClass(["sj-cell", cellClass(row.requiredCnt)]),
                        disabled: !Number(row.requiredCnt),
                        onClick: $event => (openCell(row.questionNo, '1'))
                      }, toDisplayString(row.requiredCnt), 11, _hoisted_76),
                      createElementVNode("button", {
                        class: normalizeClass(["sj-cell", cellClass(row.optionalCnt)]),
                        disabled: !Number(row.optionalCnt),
                        onClick: $event => (openCell(row.questionNo, '0'))
                      }, toDisplayString(row.optionalCnt), 11, _hoisted_77),
                      createElementVNode("span", _hoisted_78, toDisplayString(row.cellTotal), 1)
                    ]))
                  }), 128)),
                  createElementVNode("p", _hoisted_79, "单题分值区间 " + toDisplayString(matrixScoreRange.value) + "；点格下钻只读题单", 1)
                ]))
        ])
      ]),
      createElementVNode("section", {
        class: normalizeClass(["sj-panel sj-detail", { 'is-collapsed': detail.collapsed }])
      }, [
        createElementVNode("div", _hoisted_80, [
          createElementVNode("h2", _hoisted_81, [
            _cache[35] || (_cache[35] = createTextVNode(" 卷面明细 ", -1)),
            (detail.paperCode)
              ? (openBlock(), createElementBlock("span", _hoisted_82, toDisplayString(detail.paperCode), 1))
              : (detail.sectionTypeName)
                ? (openBlock(), createElementBlock("span", _hoisted_83, toDisplayString(detail.sectionTypeName) + " · 该类大题", 1))
                : createCommentVNode("", true)
          ]),
          createElementVNode("span", _hoisted_84, toDisplayString(detail.paperCode ? '4 个大题 · 20 条题序' : (detail.sectionTypeName ? '该类 24 个大题' : '未选中')), 1),
          createElementVNode("button", {
            class: "sj-btn sj-btn--ghost sj-btn--sm",
            onClick: toggleDetail
          }, toDisplayString(detail.collapsed ? '展开' : '折叠'), 1),
          createElementVNode("button", {
            class: "sj-btn sj-btn--ghost sj-btn--sm",
            disabled: !detail.paperCode && !detail.sectionTypeName,
            onClick: clearSelection
          }, " 还原全量 ", 8, _hoisted_85)
        ]),
        withDirectives(createElementVNode("div", _hoisted_86, [
          (detail.status === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_87))
            : (detail.status === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_88, [
                  _cache[36] || (_cache[36] = createElementVNode("span", { class: "sj-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_89, toDisplayString(detail.error || '卷面明细读取失败'), 1),
                  createElementVNode("button", {
                    class: "sj-btn sj-btn--ghost sj-btn--sm",
                    onClick: reloadDetail
                  }, "重试")
                ]))
              : (!detail.paperCode && !detail.sectionTypeName)
                ? (openBlock(), createElementBlock("div", _hoisted_90, [...(_cache[37] || (_cache[37] = [
                    createElementVNode("span", { class: "sj-empty__icon" }, "◎", -1),
                    createElementVNode("p", { class: "sj-empty__main" }, "还没选中试卷", -1),
                    createElementVNode("p", { class: "sj-empty__sub" }, "点上方任一差异行，或点某一类大题口径条", -1)
                  ]))]))
                : (openBlock(), createElementBlock("div", _hoisted_91, [
                    createElementVNode("div", _hoisted_92, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(detail.sections, (sec) => {
                        return (openBlock(), createElementBlock("div", {
                          key: 'sec' + sec.paperCode + sec.sectionNo,
                          class: normalizeClass(["sj-sec", { 'is-active': detail.sectionNo === sec.sectionNo }]),
                          tabindex: "0",
                          onClick: $event => (pickSection(sec)),
                          onKeydown: withKeys(withModifiers($event => (pickSection(sec)), ["prevent"]), ["enter"])
                        }, [
                          createElementVNode("span", _hoisted_94, "第 " + toDisplayString(sec.sectionNo) + " 大题", 1),
                          createElementVNode("span", _hoisted_95, toDisplayString(sec.typeName), 1),
                          createElementVNode("b", _hoisted_96, toDisplayString(fmtScore(sec.sectionScore)) + " 分", 1),
                          createElementVNode("span", _hoisted_97, toDisplayString(sec.questionCount) + " 题", 1),
                          createElementVNode("span", _hoisted_98, toDisplayString(sec.paperCode), 1)
                        ], 42, _hoisted_93))
                      }), 128)),
                      (!detail.sections.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_99, [...(_cache[38] || (_cache[38] = [
                            createElementVNode("span", { class: "sj-empty__icon" }, "◎", -1),
                            createElementVNode("p", { class: "sj-empty__main" }, "该卷尚未编排卷面", -1),
                            createElementVNode("p", { class: "sj-empty__sub" }, "到卷面编排工作台补齐四个大题后再回来看", -1)
                          ]))]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_100, [
                      (detail.seqRows.length)
                        ? (openBlock(), createElementBlock("table", _hoisted_101, [
                            _cache[39] || (_cache[39] = createElementVNode("thead", null, [
                              createElementVNode("tr", null, [
                                createElementVNode("th", null, "大题"),
                                createElementVNode("th", null, "类型"),
                                createElementVNode("th", null, "题序"),
                                createElementVNode("th", { class: "sj-col--num" }, "单题分值"),
                                createElementVNode("th", null, "必答")
                              ])
                            ], -1)),
                            createElementVNode("tbody", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(detail.seqRows, (q) => {
                                return (openBlock(), createElementBlock("tr", {
                                  key: 'q' + q.paperCode + q.sectionNo + q.questionNo
                                }, [
                                  createElementVNode("td", null, "第 " + toDisplayString(q.sectionNo) + " 大题", 1),
                                  createElementVNode("td", null, toDisplayString(q.typeName), 1),
                                  createElementVNode("td", null, toDisplayString(q.questionNo), 1),
                                  createElementVNode("td", _hoisted_102, toDisplayString(fmtScore(q.questionScore)), 1),
                                  createElementVNode("td", null, [
                                    createElementVNode("span", {
                                      class: normalizeClass(["sj-tag", String(q.requiredFlag) === '1' ? 'is-required' : 'is-optional'])
                                    }, toDisplayString(String(q.requiredFlag) === '1' ? '必答' : '选答'), 3)
                                  ])
                                ]))
                              }), 128))
                            ])
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_103, [...(_cache[40] || (_cache[40] = [
                            createElementVNode("span", { class: "sj-empty__icon" }, "◎", -1),
                            createElementVNode("p", { class: "sj-empty__main" }, "点左侧大题卡看题序", -1),
                            createElementVNode("p", { class: "sj-empty__sub" }, "一个大题 5 条题序，含单题分值与必答设置", -1)
                          ]))]))
                    ])
                  ]))
        ], 512), [
          [vShow, !detail.collapsed]
        ])
      ], 2)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: drill.open,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((drill.open) = $event)),
      class: "sj-dialog",
      width: "90%",
      top: "5vh",
      title: drill.title || '题序格题单',
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_104, [
          createElementVNode("span", _hoisted_105, " 只读题单：" + toDisplayString(drill.requiredFlag === '1' ? '必答' : '选答') + " · 题序 " + toDisplayString(drill.questionNo) + " · 共 " + toDisplayString(drill.total) + " 条 ", 1),
          createElementVNode("button", {
            class: "sj-btn sj-btn--ghost sj-btn--sm",
            disabled: drill.loading,
            onClick: loadDrill
          }, "重试", 8, _hoisted_106)
        ]),
        (drill.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_107))
          : (drill.error)
            ? (openBlock(), createElementBlock("div", _hoisted_108, [
                _cache[41] || (_cache[41] = createElementVNode("span", { class: "sj-error__icon" }, "!", -1)),
                createElementVNode("p", _hoisted_109, toDisplayString(drill.error), 1),
                createElementVNode("button", {
                  class: "sj-btn sj-btn--ghost",
                  onClick: loadDrill
                }, "重试")
              ]))
            : (!drill.rows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_110, [...(_cache[42] || (_cache[42] = [
                  createElementVNode("span", { class: "sj-empty__icon" }, "◎", -1),
                  createElementVNode("p", { class: "sj-empty__main" }, "该格暂无试题", -1),
                  createElementVNode("p", { class: "sj-empty__sub" }, "换个题序或必答/选答再看", -1)
                ]))]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createElementVNode("table", _hoisted_111, [
                    _cache[43] || (_cache[43] = createElementVNode("thead", null, [
                      createElementVNode("tr", null, [
                        createElementVNode("th", null, "卷编码"),
                        createElementVNode("th", null, "试卷名称"),
                        createElementVNode("th", null, "大题"),
                        createElementVNode("th", null, "类型"),
                        createElementVNode("th", null, "题序"),
                        createElementVNode("th", { class: "sj-col--num" }, "单题分值"),
                        createElementVNode("th", null, "必答")
                      ])
                    ], -1)),
                    createElementVNode("tbody", null, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(drill.rows, (q) => {
                        return (openBlock(), createElementBlock("tr", {
                          key: 'dq' + q.paperCode + q.sectionNo + q.questionNo
                        }, [
                          createElementVNode("td", null, toDisplayString(q.paperCode), 1),
                          createElementVNode("td", null, [
                            createElementVNode("span", {
                              class: "sj-row__name",
                              title: q.paperName
                            }, toDisplayString(q.paperName), 9, _hoisted_112)
                          ]),
                          createElementVNode("td", null, "第 " + toDisplayString(q.sectionNo) + " 大题", 1),
                          createElementVNode("td", null, toDisplayString(q.typeName), 1),
                          createElementVNode("td", null, toDisplayString(q.questionNo), 1),
                          createElementVNode("td", _hoisted_113, toDisplayString(fmtScore(q.questionScore)), 1),
                          createElementVNode("td", null, toDisplayString(String(q.requiredFlag) === '1' ? '必答' : '选答'), 1)
                        ]))
                      }), 128))
                    ])
                  ]),
                  createElementVNode("div", _hoisted_114, [
                    createVNode(_component_el_pagination, {
                      "current-page": drill.page,
                      "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((drill.page) = $event)),
                      "page-size": drill.perPage,
                      total: drill.total,
                      "pager-count": 7,
                      layout: "total, prev, pager, next",
                      small: "",
                      background: "",
                      onCurrentChange: onDrillPage
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ], 64))
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8d509713"]]);

export { Page, Page as default };
