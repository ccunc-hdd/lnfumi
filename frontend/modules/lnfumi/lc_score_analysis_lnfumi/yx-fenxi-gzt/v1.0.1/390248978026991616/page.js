const { ref, reactive, computed, onMounted, nextTick, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, unref, normalizeClass, createCommentVNode, createTextVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "yx-gzt",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "yx-gzt__top" };
const _hoisted_3 = { class: "top__group" };
const _hoisted_4 = { class: "opt__name" };
const _hoisted_5 = { class: "opt__meta" };
const _hoisted_6 = { class: "top__group" };
const _hoisted_7 = { class: "chips" };
const _hoisted_8 = ["onClick"];
const _hoisted_9 = { class: "top__group top__group--meta" };
const _hoisted_10 = { class: "top__value" };
const _hoisted_11 = { class: "top__group top__group--meta" };
const _hoisted_12 = { class: "top__value" };
const _hoisted_13 = ["disabled"];
const _hoisted_14 = { class: "yx-gzt__body" };
const _hoisted_15 = {
  key: 0,
  class: "banner state--error"
};
const _hoisted_16 = { class: "band" };
const _hoisted_17 = { class: "kpi__head" };
const _hoisted_18 = { class: "kpi__value" };
const _hoisted_19 = { class: "kpi__foot" };
const _hoisted_20 = { class: "kpi kpi--main" };
const _hoisted_21 = { class: "kpi__head" };
const _hoisted_22 = { class: "kpi__label" };
const _hoisted_23 = { class: "kpi__value" };
const _hoisted_24 = { class: "kpi__foot" };
const _hoisted_25 = { class: "kpi kpi--pass" };
const _hoisted_26 = { class: "kpi__head" };
const _hoisted_27 = { class: "kpi__foot" };
const _hoisted_28 = { class: "tone tone--muted" };
const _hoisted_29 = { class: "kpi kpi--hot" };
const _hoisted_30 = { class: "kpi__head" };
const _hoisted_31 = { class: "kpi__value tone-error" };
const _hoisted_32 = { class: "kpi__foot" };
const _hoisted_33 = { class: "metric-strip" };
const _hoisted_34 = { class: "metric-strip__head" };
const _hoisted_35 = { class: "block__sub" };
const _hoisted_36 = { class: "metric-strip__list" };
const _hoisted_37 = ["onClick"];
const _hoisted_38 = { class: "metric-card__name" };
const _hoisted_39 = { class: "metric-card__meta" };
const _hoisted_40 = { class: "metric-card__flag" };
const _hoisted_41 = {
  key: 0,
  class: "metric-empty"
};
const _hoisted_42 = { class: "duo" };
const _hoisted_43 = { class: "card duo__trend" };
const _hoisted_44 = { class: "block__head" };
const _hoisted_45 = { class: "block__sub" };
const _hoisted_46 = {
  key: 0,
  class: "state state--loading"
};
const _hoisted_47 = {
  key: 1,
  class: "state state--error"
};
const _hoisted_48 = {
  key: 2,
  class: "state state--empty"
};
const _hoisted_49 = { class: "card duo__rank" };
const _hoisted_50 = { class: "block__head" };
const _hoisted_51 = { class: "block__sub" };
const _hoisted_52 = {
  key: 0,
  class: "state state--loading"
};
const _hoisted_53 = {
  key: 1,
  class: "state state--error"
};
const _hoisted_54 = {
  key: 2,
  class: "state state--empty"
};
const _hoisted_55 = { class: "card hot" };
const _hoisted_56 = { class: "block__head" };
const _hoisted_57 = { class: "block__sub" };
const _hoisted_58 = { class: "block__extra" };
const _hoisted_59 = {
  key: 0,
  class: "state state--loading state--row"
};
const _hoisted_60 = {
  key: 1,
  class: "state state--error"
};
const _hoisted_61 = {
  key: 2,
  class: "state state--empty"
};
const _hoisted_62 = {
  key: 3,
  class: "hot__list"
};
const _hoisted_63 = ["title", "onClick"];
const _hoisted_64 = { class: "hot__no" };
const _hoisted_65 = { class: "hot__code" };
const _hoisted_66 = { class: "hot__exam" };
const _hoisted_67 = { class: "hot__know" };
const _hoisted_68 = { class: "hot__count" };
const _hoisted_69 = { class: "card shortcuts" };
const _hoisted_70 = { class: "block__head" };
const _hoisted_71 = ["disabled"];
const _hoisted_72 = { class: "shortcut__list" };
const _hoisted_73 = ["onClick"];
const _hoisted_74 = { class: "shortcut__name" };
const _hoisted_75 = { class: "shortcut__desc" };
const _hoisted_76 = { class: "shortcut__state" };
const _hoisted_77 = { class: "block__head" };
const _hoisted_78 = { class: "seg" };
const _hoisted_79 = { class: "block__sub" };
const _hoisted_80 = {
  key: 0,
  class: "state state--loading state--row"
};
const _hoisted_81 = {
  key: 1,
  class: "state state--error"
};
const _hoisted_82 = {
  key: 2,
  class: "state state--empty"
};
const _hoisted_83 = { class: "detail__pager" };
const _hoisted_84 = ["disabled"];
const _hoisted_85 = ["disabled"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const echarts = window.__HC_ECHART__ || window.echarts;
const { Refresh, User, TrendCharts, CircleCheck, Warning, Download, ArrowRight
 } = window.ElementPlusIconsVue || {};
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
  meta: '/api/lc/data-service/yx_gzt_screen_meta',
  kpi: '/api/lc/data-service/yx_gzt_kpi_band',
  trend: '/api/lc/data-service/yx_gzt_exam_trend',
  rank: '/api/lc/data-service/yx_gzt_group_rank',
  metric: '/api/lc/data-service/yx_gzt_metric_switch',
  hot: '/api/lc/data-service/yx_gzt_hot_questions'
};

const METRIC_LABEL = { avgScore: '平均分', passRate: '及格率', minScore: '最低分', stdScore: '标准差' };
const WINDOW_OPTIONS = [
  { value: '3', label: '近 3 次' },
  { value: '5', label: '近 5 次' },
  { value: '10', label: '近 10 次' },
  { value: '0', label: '全部' }
];
const SHORTCUTS = [
  { pageCode: 'cj-fenxi', name: '考试成绩分析', desc: '双期对照与差异表', published: false },
  { pageCode: 'st-fenxi', name: '试题分析', desc: '高错题盯屏与选项分布', published: false },
  { pageCode: 'jg-huizong', name: '考试结果汇总看板', desc: '学期时间轴与场次汇总', published: false },
  { pageCode: 'kj-koujing', name: '分析口径定义工作台', desc: '口径分步定义与试算', published: false }
];

const terms = ref([]);
const termKey = ref('');
let termInited = false;
const windowSize = ref('5');
const metricKey = ref('avgScore');
const windowOptions = WINDOW_OPTIONS;
const shortcuts = SHORTCUTS;

const kpi = reactive({
  candidateCnt: null, avgScore: null, passRate: null, minScore: null, stdScore: null,
  highErrorCnt: null, questionCnt: null, examCnt: null, dataTime: '', deptName: '', termLabel: ''
});
const trendRows = ref([]);
const rankTop = ref([]);
const rankPageRows = ref([]);
const rankTotal = ref(0);
const hotRows = ref([]);
const metrics = ref([]);

const kpiLoading = ref(false);
const metricLoading = ref(false);
const trendLoading = ref(false);
const rankLoading = ref(false);
const hotLoading = ref(false);
const detailLoading = ref(false);
const refreshing = ref(false);
const exporting = ref(false);

const trendError = ref('');
const rankError = ref('');
const hotError = ref('');
const detailError = ref('');
const kpiError = ref('');
const metricError = ref('');

const granularity = ref('exam');
const detailPage = ref(1);
const detailPerPage = ref(10);
const activeHot = ref('');
const activeExam = ref('');
const activeGroup = ref('');
const cursor = ref(0);
let activeTimer = null;

const trendEl = ref(null);
const rankEl = ref(null);
let trendChart = null;
let rankChart = null;
let seq = 0;

const placeholder = reactive({ open: false, title: '', pageName: '', pageCode: '', params: '', state: '', hint: '' });
const exportDlg = reactive({ open: false, termLabel: '', deptName: '', kpiRows: 0, trendRows: 0, hotRows: 0 });

const metricLabel = computed(() => METRIC_LABEL[metricKey.value] || '平均分');
const mainKpiValue = computed(() => {
  const key = metricKey.value;
  return kpi[key] === undefined ? null : kpi[key];
});
const examDetailRows = computed(() => trendRows.value.slice().reverse());
const detailTotal = computed(() => (granularity.value === 'exam' ? examDetailRows.value.length : rankTotal.value));
const pagedRows = computed(() => {
  if (granularity.value === 'exam') {
    const start = (detailPage.value - 1) * detailPerPage.value;
    return examDetailRows.value.slice(start, start + detailPerPage.value);
  }
  return rankPageRows.value;
});
const currentTerm = computed(() => terms.value.find((item) => item.termKey === termKey.value) || null);
const scopeLabel = computed(() => {
  const term = currentTerm.value;
  const termText = term ? term.termLabel : '全部学期';
  const winText = windowSize.value === '0' ? '全部场次' : '近 ' + windowSize.value + ' 次考试';
  return termText + ' · ' + winText;
});
const rateBandText = computed(() => {
  const tone = rateTone(kpi.passRate);
  if (tone === 'ok') return '达标';
  if (tone === 'warn') return '需关注';
  if (tone === 'error') return '偏低';
  return '无数据';
});
const passRateToneText = computed(() => {
  const tone = rateTone(kpi.passRate);
  if (tone === 'ok') return '及格率达标';
  if (tone === 'warn') return '及格率需关注';
  if (tone === 'error') return '及格率偏低';
  return '待取数';
});

function toRows(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = (data && Array.isArray(data.rows)) ? data.rows : [];
  const total = Number((data && data.total) != null ? data.total : rows.length) || 0;
  return { rows, total };
}

async function call(url, payload) {
  const res = await request({
    url,
    method: 'post',
    data: payload || {},
    headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
  });
  if (!res || res.code !== 200) throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  return res.data;
}

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function fmtInt(value) {
  const n = num(value);
  if (n === null) return '—';
  return String(Math.round(n));
}

function fmtScore(value) {
  const n = num(value);
  if (n === null) return '—';
  return n.toFixed(2);
}

function fmtPercent(value) {
  const n = num(value);
  if (n === null) return '—';
  return n.toFixed(1) + '%';
}

function rateTone(value) {
  const n = num(value);
  if (n === null) return 'muted';
  if (n >= 80) return 'ok';
  if (n >= 60) return 'warn';
  return 'error';
}

function metricPayload() {
  return {
    term: termKey.value,
    window: windowSize.value,
    deptId: '',
    metric: metricKey.value
  };
}

async function loadMeta() {
  const data = toRows(await call(SVC.meta, { page: 1, perPage: 20 }));
  terms.value = data.rows || [];
  if (!termInited && terms.value.length) {
    termKey.value = terms.value[0].termKey;
    termInited = true;
  }
}

async function loadKpi(mySeq) {
  kpiLoading.value = true;
  kpiError.value = '';
  try {
    const data = toRows(await call(SVC.kpi, { term: termKey.value, window: windowSize.value, deptId: '', page: 1, perPage: 5 }));
    if (mySeq !== seq) return;
    const row = (data.rows && data.rows[0]) || {};
    Object.keys(kpi).forEach((key) => {
      if (row[key] !== undefined && row[key] !== null) kpi[key] = row[key];
    });
  } catch (e) {
    if (mySeq === seq) kpiError.value = e && e.message ? e.message : '指标加载出错';
  } finally {
    if (mySeq === seq) kpiLoading.value = false;
  }
}

async function loadTrend(mySeq) {
  trendLoading.value = true;
  trendError.value = '';
  try {
    const data = toRows(await call(SVC.trend, Object.assign(metricPayload(), { page: 1, perPage: 100 })));
    if (mySeq !== seq) return;
    trendRows.value = (data.rows || []).map((row) => Object.assign({}, row, { avgScore: num(row.avgScore), passRate: num(row.passRate), mainValue: num(row.mainValue), candidateCnt: num(row.candidateCnt) }));
  } catch (e) {
    if (mySeq === seq) trendError.value = e && e.message ? e.message : '趋势数据加载出错';
  } finally {
    if (mySeq === seq) trendLoading.value = false;
  }
}

async function loadRank(page) {
  rankLoading.value = true;
  if (page && page > 1) detailLoading.value = true;
  rankError.value = '';
  detailError.value = '';
  const mySeq = seq;
  try {
    const data = toRows(await call(SVC.rank, Object.assign(metricPayload(), { page: 1, perPage: 10 })));
    if (mySeq !== seq) return;
    rankTop.value = (data.rows || []).map((row) => Object.assign({}, row, {
      avgScore: num(row.avgScore), passRate: num(row.passRate), mainValue: num(row.mainValue), candidateCnt: num(row.candidateCnt)
    }));
    rankTotal.value = data.total;
    if (granularity.value === 'group') {
      const target = Math.max(1, page || detailPage.value);
      const paged = toRows(await call(SVC.rank, Object.assign(metricPayload(), { page: target, perPage: detailPerPage.value })));
      if (mySeq !== seq) return;
      rankPageRows.value = (paged.rows || []).map((row) => Object.assign({}, row, {
        avgScore: num(row.avgScore), passRate: num(row.passRate), mainValue: num(row.mainValue), candidateCnt: num(row.candidateCnt)
      }));
      rankTotal.value = paged.total;
      detailPage.value = target;
    } else {
      rankPageRows.value = rankTop.value;
    }
  } catch (e) {
    if (mySeq === seq) {
      if (granularity.value === 'group') detailError.value = e && e.message ? e.message : '明细加载出错';
      else rankError.value = e && e.message ? e.message : '排名数据加载出错';
    }
  } finally {
    if (mySeq === seq) {
      rankLoading.value = false;
      detailLoading.value = false;
    }
  }
}

async function loadHot(mySeq) {
  hotLoading.value = true;
  hotError.value = '';
  try {
    const data = toRows(await call(SVC.hot, { term: termKey.value, window: windowSize.value, deptId: '', page: 1, perPage: 10 }));
    if (mySeq !== seq) return;
    hotRows.value = (data.rows || []).map((row) => Object.assign({}, row, {
      correctRate: num(row.correctRate), answerCount: num(row.answerCount)
    }));
  } catch (e) {
    if (mySeq === seq) hotError.value = e && e.message ? e.message : '高错题数据加载出错';
  } finally {
    if (mySeq === seq) hotLoading.value = false;
  }
}

async function loadMetrics(mySeq) {
  metricLoading.value = true;
  metricError.value = '';
  try {
    const data = toRows(await call(SVC.metric, { page: 1, perPage: 20 }));
    if (mySeq !== seq) return;
    metrics.value = data.rows || [];
    if (metrics.value.length && !metrics.value.some((item) => item.metricKey === metricKey.value)) {
      metricKey.value = metrics.value[0].metricKey;
    }
  } catch (e) {
    if (mySeq === seq) metricError.value = e && e.message ? e.message : '口径加载出错';
  } finally {
    if (mySeq === seq) metricLoading.value = false;
  }
}

async function loadAll(mySeq) {
  await Promise.all([loadKpi(mySeq), loadTrend(mySeq), loadHot(mySeq), loadRank(1), loadMetrics(mySeq)]);
  await nextTick();
  renderCharts();
}

function refreshAll() {
  refreshing.value = true;
  seq += 1;
  const mySeq = seq;
  loadAll(mySeq).finally(() => {
    refreshing.value = false;
  });
}

function onScopeChange() {
  detailPage.value = 1;
  refreshAll();
}

function onWindowChange(value) {
  if (windowSize.value === value) return;
  windowSize.value = value;
  detailPage.value = 1;
  refreshAll();
}

function onMetricChange(key) {
  if (metricKey.value === key) return;
  metricKey.value = key;
  const mySeq = seq;
  Promise.all([loadTrend(mySeq), loadRank(1)]).then(() => nextTick(renderCharts));
}

function resetToAllTerm() {
  termKey.value = '';
  termInited = true;
  onWindowChange('0');
}

function switchGranularity(kind) {
  if (granularity.value === kind) return;
  granularity.value = kind;
  detailPage.value = 1;
  activeHot.value = '';
  if (kind === 'group') loadRank(1);
  else nextTick(renderCharts);
}

function drillExam() {
  granularity.value = 'exam';
  detailPage.value = 1;
  const el = document.querySelector('.detail');
  if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function onPageChange(page) {
  detailPage.value = page;
  if (granularity.value === 'group') loadRank(page);
}

function markActive(row) {
  if (activeTimer) clearTimeout(activeTimer);
  if (granularity.value === 'exam') {
    activeExam.value = row.examId;
    activeGroup.value = '';
  } else {
    activeGroup.value = row.groupId;
    activeExam.value = '';
  }
  activeTimer = setTimeout(() => {
    activeExam.value = '';
    activeGroup.value = '';
  }, 1600);
}

function onDetailRow(row) {
  activeHot.value = '';
  markActive(row);
}

function detailRowClass(scope) {
  const row = scope && scope.row ? scope.row : {};
  const hit = granularity.value === 'exam' ? row.examId === activeExam.value : row.groupId === activeGroup.value;
  return hit ? 'is-active-row' : '';
}

function onDetailKeydown(event) {
  if (!pagedRows.value.length) return;
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault();
    const step = event.key === 'ArrowDown' ? 1 : -1;
    cursor.value = Math.min(pagedRows.value.length - 1, Math.max(0, cursor.value + step));
    const row = pagedRows.value[cursor.value];
    if (row) markActive(row);
    nextTick(() => {
      const active = document.querySelector('.detail__table .is-active-row');
      if (active && active.scrollIntoView) active.scrollIntoView({ block: 'nearest' });
    });
    return;
  }
  if (event.key === 'Enter') {
    const row = pagedRows.value[cursor.value];
    if (row) openRowTarget(row);
  }
}

function openRowTarget(row) {
  if (granularity.value === 'exam') {
    placeholder.title = '转试题分析（目标页未开发）';
    placeholder.pageName = '试题分析';
    placeholder.pageCode = 'st-fenxi';
    placeholder.params = 'examId=' + row.examId + '，examShort=' + row.examShort;
    placeholder.state = '占位模态（目标页未发布）';
    placeholder.hint = 'st-fenxi 发布后本按钮改为路由承载并回显 examId；当前不写库、不改筛选。';
    placeholder.open = true;
  } else {
    selectGroup(row);
  }
}

function onTrendClick(event) {
  if (!trendChart) return;
  const point = trendChart.convertFromPixel({ seriesIndex: 0 }, [event.offsetX, event.offsetY]);
  const index = Math.round(point[0]);
  if (!Number.isFinite(index) || index < 0 || index >= trendRows.value.length) return;
  const row = trendRows.value[index];
  iconSelectExam(row);
}

function iconSelectExam(row) {
  granularity.value = 'exam';
  activeExam.value = row.examId;
  const page = Math.floor(examDetailRows.value.findIndex((item) => item.examId === row.examId) / detailPerPage.value) + 1;
  detailPage.value = Math.max(1, page);
  nextTick(() => {
    const el = document.querySelector('.detail');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function onRankClick(event) {
  if (!rankChart) return;
  const point = rankChart.convertFromPixel({ seriesIndex: 0 }, [event.offsetX, event.offsetY]);
  const index = Math.round(point[1]);
  if (!Number.isFinite(index) || index < 0 || index >= rankTop.value.length) return;
  selectGroup(rankTop.value[index]);
}

function selectGroup(row) {
  granularity.value = 'group';
  activeGroup.value = row.groupId;
  detailPage.value = 1;
  loadRank(1);
}

function openHot(row) {
  activeHot.value = row.questionRef;
  placeholder.title = '转试题分析（目标页未开发）';
  placeholder.pageName = '试题分析';
  placeholder.pageCode = 'st-fenxi';
  placeholder.params = 'examId=' + row.examId + '，questionRef=' + row.questionRef + '，题号=' + row.questionCode;
  placeholder.state = '占位模态（目标页未发布）';
  placeholder.hint = 'st-fenxi 发布后本按钮改为路由承载并回显同一组参数；当前不写库、不改筛选。';
  placeholder.open = true;
}

function openShortcut(link) {
  placeholder.title = link.name + '（目标页未开发）';
  placeholder.pageName = link.name;
  placeholder.pageCode = link.pageCode;
  placeholder.params = 'pageCode=' + link.pageCode + '，term=' + termKey.value + '，deptId=';
  placeholder.state = '占位模态（目标页未发布）';
  placeholder.hint = link.desc + '；目标页发布后本卡改为路由承载，参数保持不变。';
  placeholder.open = true;
}

function openExport() {
  exportDlg.termLabel = currentTerm.value ? currentTerm.value.termLabel : '全部学期';
  exportDlg.deptName = kpi.deptName || '全部院系';
  exportDlg.kpiRows = 1;
  exportDlg.trendRows = trendRows.value.length;
  exportDlg.hotRows = hotRows.value.length;
  exportDlg.open = true;
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"';
}

async function doExport() {
  const hostDownload = typeof window.__HC_DOWNLOAD__ === 'function' ? window.__HC_DOWNLOAD__ : null;
  if (!hostDownload) {
    ElMessage.warning('下载器未注入，暂不能导出');
    return;
  }
  exporting.value = true;
  try {
    const payload = Object.assign(metricPayload(), { perPage: 500, page: 1 });
    const trendData = toRows(await call(SVC.trend, payload));
    const hotData = toRows(await call(SVC.hot, payload));
    const termText = exportDlg.termLabel;
    const lines = [];
    lines.push(['院系分析摘要'].map(csvCell).join(','));
    lines.push(['学期', termText, '院系', kpi.deptName || '全部院系', '数据截至', kpi.dataTime || ''].map(csvCell).join(','));
    lines.push('');
    lines.push(['一、KPI'].map(csvCell).join(','));
    lines.push(['参考人次', fmtInt(kpi.candidateCnt), '汇总场次', fmtInt(kpi.examCnt)].map(csvCell).join(','));
    lines.push([metricLabel.value, fmtScore(mainKpiValue.value), '及格率', fmtPercent(kpi.passRate), '高错题', fmtInt(kpi.highErrorCnt)].map(csvCell).join(','));
    lines.push('');
    lines.push(['二、场次趋势'].map(csvCell).join(','));
    lines.push(['考试', '开考时间', '参考人次', '均分', '及格率', '高错题数'].map(csvCell).join(','));
    (trendData.rows || []).forEach((row) => {
      lines.push([row.examShort, row.startTime, row.candidateCnt, row.avgScore, row.passRate, row.highErrorCnt].map(csvCell).join(','));
    });
    lines.push('');
    lines.push(['三、高错题清单'].map(csvCell).join(','));
    lines.push(['排名', '题号', '考试', '知识点', '正确率', '覆盖人数'].map(csvCell).join(','));
    (hotData.rows || []).forEach((row) => {
      lines.push([row.hotRank, row.questionCode, row.examShort, row.knowledgeName, row.correctRate, row.answerCount].map(csvCell).join(','));
    });
    const csv = '\uFEFF' + lines.join('\r\n');
    const stamp = Date.now();
    const name = '院系分析摘要_' + termText + '_' + (kpi.deptName || '全部院系') + '_' + stamp + '.csv';
    hostDownload('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), {}, name);
    exportDlg.open = false;
    ElMessage.success('已导出 KPI、场次趋势、高错题清单三段');
  } catch (e) {
    ElMessage.error('导出失败，请重试');
  } finally {
    exporting.value = false;
  }
}

function renderCharts() {
  renderTrend();
  renderRank();
}

function renderTrend() {
  if (!trendEl.value || !trendRows.value.length) return;
  if (trendChart && trendChart.getDom() !== trendEl.value) { trendChart.dispose(); trendChart = null; }
  if (!trendChart) trendChart = echarts.init(trendEl.value);
  const names = trendRows.value.map((row) => row.examShort);
  const mainValues = trendRows.value.map((row) => row.mainValue);
  const passValues = trendRows.value.map((row) => row.passRate);
  const series = [{
    name: metricLabel.value,
    type: 'line',
    smooth: true,
    symbolSize: 6,
    data: mainValues,
    lineStyle: { width: 2, color: '#1B5FA8' },
    itemStyle: { color: '#1B5FA8' },
    areaStyle: {
      color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
        { offset: 0, color: 'rgba(27,95,168,.28)' },
        { offset: 1, color: 'rgba(27,95,168,.02)' }
      ])
    }
  }];
  if (metricKey.value !== 'passRate') {
    series.push({
      name: '及格率',
      type: 'line',
      smooth: true,
      yAxisIndex: 1,
      symbolSize: 4,
      data: passValues,
      lineStyle: { width: 1.5, type: 'dashed', color: '#D98A1F' },
      itemStyle: { color: '#D98A1F' }
    });
  }
  trendChart.setOption({
    grid: { left: 48, right: 44, top: 28, bottom: 44 },
    tooltip: { trigger: 'axis' },
    legend: { top: 0, left: 0, textStyle: { color: '#5B6B82', fontSize: 11 } },
    xAxis: {
      type: 'category',
      data: names,
      axisLabel: { color: '#5B6B82', fontSize: 10, width: 84, overflow: 'truncate' },
      axisLine: { lineStyle: { color: '#E3ECF7' } }
    },
    yAxis: [
      { type: 'value', name: metricLabel.value, nameTextStyle: { color: '#7B8BA3', fontSize: 10 }, axisLabel: { color: '#5B6B82', fontSize: 10 }, splitLine: { lineStyle: { color: '#EEF3FB' } } },
      { type: 'value', name: '及格率', max: 100, nameTextStyle: { color: '#7B8BA3', fontSize: 10 }, axisLabel: { color: '#5B6B82', fontSize: 10 }, splitLine: { show: false } }
    ],
    series
  }, true);
  if (trendRows.value.length < 2) {
    trendChart.setOption({ graphic: [{ type: 'text', left: 56, top: 6, style: { text: '样本不足：当前窗口仅 1 场考试', fill: '#D98A1F', fontSize: 11 } }] });
  } else {
    trendChart.setOption({ graphic: [] });
  }
  trendChart.resize();
}

function renderRank() {
  if (!rankEl.value || !rankTop.value.length) return;
  if (rankChart && rankChart.getDom() !== rankEl.value) { rankChart.dispose(); rankChart = null; }
  if (!rankChart) rankChart = echarts.init(rankEl.value);
  const rows = rankTop.value.slice(0, 10).slice().reverse();
  rankChart.setOption({
    grid: { left: 96, right: 46, top: 12, bottom: 18 },
    tooltip: {
      trigger: 'axis',
      axisPointer: { type: 'shadow' },
      formatter: (params) => {
        const row = rows[params[0].dataIndex] || {};
        return row.groupName + '<br/>' + metricLabel.value + '：' + row.mainValue + '<br/>及格率：' + row.passRate + '%';
      }
    },
    xAxis: { type: 'value', axisLabel: { color: '#5B6B82', fontSize: 10 }, splitLine: { lineStyle: { color: '#EEF3FB' } } },
    yAxis: {
      type: 'category',
      data: rows.map((row) => row.groupName),
      axisLabel: { color: '#5B6B82', fontSize: 10, width: 88, overflow: 'truncate' },
      axisLine: { lineStyle: { color: '#E3ECF7' } }
    },
    series: [{
      type: 'bar',
      barWidth: 12,
      data: rows.map((row) => ({
        value: row.mainValue,
        itemStyle: {
          borderRadius: [0, 6, 6, 0],
          color: rateTone(row.passRate) === 'ok' ? '#2E9E5B' : (rateTone(row.passRate) === 'warn' ? '#D98A1F' : '#C24B4B')
        }
      })),
      label: { show: true, position: 'right', color: '#06122A', fontSize: 10 }
    }]
  }, true);
  rankChart.resize();
}

function resizeCharts() {
  if (trendChart) trendChart.resize();
  if (rankChart) rankChart.resize();
}

onMounted(async () => {
  window.addEventListener('resize', resizeCharts);
  seq += 1;
  const mySeq = seq;
  try {
    await loadMeta();
    await loadAll(mySeq);
  } catch (e) {
    ElMessage.error(e && e.message ? e.message : '页面初始化失败，请稍后重试');
  }
  await nextTick();
  renderCharts();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts);
  if (activeTimer) clearTimeout(activeTimer);
  if (trendChart) { trendChart.dispose(); trendChart = null; }
  if (rankChart) { rankChart.dispose(); rankChart = null; }
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "top__label" }, "学期", -1)),
        createVNode(_component_el_select, {
          modelValue: termKey.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((termKey).value = $event)),
          size: "small",
          class: "top__term",
          placeholder: "选择学期",
          onChange: onScopeChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部学期",
              value: ""
            }, {
              default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                createElementVNode("span", { class: "opt__name" }, "全部学期", -1),
                createElementVNode("span", { class: "opt__meta" }, "不筛学期", -1)
              ]))]),
              _: 1
            }),
            (openBlock(true), createElementBlock(Fragment, null, renderList(terms.value, (item) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: item.termKey,
                label: item.termLabel,
                value: item.termKey
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_4, toDisplayString(item.termLabel), 1),
                  createElementVNode("span", _hoisted_5, toDisplayString(item.examCnt) + " 场", 1)
                ]),
                _: 2
              }, 1032, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_6, [
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "top__label" }, "考试时间窗", -1)),
        createElementVNode("div", _hoisted_7, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(windowOptions), (win) => {
            return (openBlock(), createElementBlock("button", {
              key: win.value,
              class: normalizeClass(["chip", { 'is-active': windowSize.value === win.value }]),
              type: "button",
              onClick: $event => (onWindowChange(win.value))
            }, toDisplayString(win.label), 11, _hoisted_8))
          }), 128))
        ])
      ]),
      _cache[19] || (_cache[19] = createElementVNode("div", { class: "top__spacer" }, null, -1)),
      createElementVNode("div", _hoisted_9, [
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "top__label" }, "数据截至", -1)),
        createElementVNode("span", _hoisted_10, toDisplayString(kpi.dataTime || '—'), 1)
      ]),
      createElementVNode("div", _hoisted_11, [
        _cache[18] || (_cache[18] = createElementVNode("span", { class: "top__label" }, "院系", -1)),
        createElementVNode("span", _hoisted_12, toDisplayString(kpi.deptName || '全部院系'), 1)
      ]),
      createElementVNode("button", {
        class: "top__refresh",
        type: "button",
        disabled: refreshing.value,
        onClick: refreshAll
      }, [
        createVNode(_component_el_icon, {
          class: normalizeClass({ 'is-spin': refreshing.value })
        }, {
          default: withCtx(() => [
            createVNode(unref(Refresh))
          ]),
          _: 1
        }, 8, ["class"]),
        createElementVNode("span", null, toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
      ], 8, _hoisted_13)
    ]),
    createElementVNode("div", _hoisted_14, [
      (kpiError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_15, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Warning))
              ]),
              _: 1
            }),
            createElementVNode("span", null, "指标加载出错：" + toDisplayString(kpiError.value), 1),
            createElementVNode("button", {
              type: "button",
              class: "btn-ghost",
              onClick: refreshAll
            }, "重试")
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_16, [
        createElementVNode("article", {
          class: normalizeClass(["kpi kpi--people", { 'is-clickable': true }]),
          onClick: _cache[1] || (_cache[1] = $event => (drillExam()))
        }, [
          createElementVNode("div", _hoisted_17, [
            _cache[20] || (_cache[20] = createElementVNode("span", { class: "kpi__label" }, "参考人次", -1)),
            createVNode(_component_el_icon, { class: "kpi__icon" }, {
              default: withCtx(() => [
                createVNode(unref(User))
              ]),
              _: 1
            })
          ]),
          createElementVNode("div", _hoisted_18, toDisplayString(fmtInt(kpi.candidateCnt)), 1),
          createElementVNode("div", _hoisted_19, [
            createElementVNode("span", null, "汇总场次 " + toDisplayString(fmtInt(kpi.examCnt)) + " 场", 1),
            _cache[21] || (_cache[21] = createElementVNode("span", { class: "kpi__go" }, "点看场次明细 ›", -1))
          ])
        ]),
        createElementVNode("article", _hoisted_20, [
          createElementVNode("div", _hoisted_21, [
            createElementVNode("span", _hoisted_22, toDisplayString(metricLabel.value), 1),
            createVNode(_component_el_icon, { class: "kpi__icon" }, {
              default: withCtx(() => [
                createVNode(unref(TrendCharts))
              ]),
              _: 1
            })
          ]),
          createElementVNode("div", _hoisted_23, toDisplayString(fmtScore(mainKpiValue.value)), 1),
          createElementVNode("div", _hoisted_24, [
            createElementVNode("span", null, "口径：" + toDisplayString(metricLabel.value), 1),
            createElementVNode("span", {
              class: normalizeClass(['tone', rateTone(kpi.passRate)])
            }, toDisplayString(passRateToneText.value), 3)
          ])
        ]),
        createElementVNode("article", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            _cache[22] || (_cache[22] = createElementVNode("span", { class: "kpi__label" }, "及格率", -1)),
            createVNode(_component_el_icon, {
              class: normalizeClass(["kpi__icon", 'tone-' + rateTone(kpi.passRate)])
            }, {
              default: withCtx(() => [
                createVNode(unref(CircleCheck))
              ]),
              _: 1
            }, 8, ["class"])
          ]),
          createElementVNode("div", {
            class: normalizeClass(["kpi__value", 'tone-' + rateTone(kpi.passRate)])
          }, toDisplayString(fmtPercent(kpi.passRate)), 3),
          createElementVNode("div", _hoisted_27, [
            _cache[23] || (_cache[23] = createElementVNode("span", null, "按分析行平均", -1)),
            createElementVNode("span", _hoisted_28, toDisplayString(rateBandText.value), 1)
          ])
        ]),
        createElementVNode("article", _hoisted_29, [
          createElementVNode("div", _hoisted_30, [
            _cache[24] || (_cache[24] = createElementVNode("span", { class: "kpi__label" }, "高错题", -1)),
            createVNode(_component_el_icon, { class: "kpi__icon" }, {
              default: withCtx(() => [
                createVNode(unref(Warning))
              ]),
              _: 1
            })
          ]),
          createElementVNode("div", _hoisted_31, toDisplayString(fmtInt(kpi.highErrorCnt)), 1),
          createElementVNode("div", _hoisted_32, [
            createElementVNode("span", null, "题目分析 " + toDisplayString(fmtInt(kpi.questionCnt)) + " 条", 1),
            _cache[25] || (_cache[25] = createElementVNode("span", { class: "tone tone--muted" }, "正确率偏低题", -1))
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_33, [
        createElementVNode("div", _hoisted_34, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "block__title" }, "指标口径", -1)),
          createElementVNode("span", _hoisted_35, toDisplayString(scopeLabel.value), 1)
        ]),
        createElementVNode("div", _hoisted_36, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(metrics.value, (metric) => {
            return (openBlock(), createBlock(_component_el_tooltip, {
              key: metric.metricKey,
              placement: "bottom",
              content: metric.formula || '未填写算法说明'
            }, {
              default: withCtx(() => [
                createElementVNode("button", {
                  type: "button",
                  class: normalizeClass(["metric-card", { 'is-active': metricKey.value === metric.metricKey }]),
                  onClick: $event => (onMetricChange(metric.metricKey))
                }, [
                  createElementVNode("span", _hoisted_38, toDisplayString(metric.metricName), 1),
                  createElementVNode("span", _hoisted_39, "引用分析 " + toDisplayString(metric.refAnalysis) + " 条", 1),
                  createElementVNode("span", _hoisted_40, toDisplayString(metric.metricKey === metricKey.value ? '当前口径' : '切换'), 1)
                ], 10, _hoisted_37)
              ]),
              _: 2
            }, 1032, ["content"]))
          }), 128)),
          (!metrics.value.length && !metricLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_41, [
                createElementVNode("span", null, toDisplayString(metricError.value ? '口径加载出错：' + metricError.value : '该学期还没有启用口径'), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "link",
                  onClick: refreshAll
                }, "重新加载")
              ]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_42, [
        createElementVNode("article", _hoisted_43, [
          createElementVNode("div", _hoisted_44, [
            _cache[27] || (_cache[27] = createElementVNode("span", { class: "block__title" }, "场次趋势", -1)),
            createElementVNode("span", _hoisted_45, toDisplayString(scopeLabel.value) + " · 主线 " + toDisplayString(metricLabel.value), 1)
          ]),
          (trendLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_46, [...(_cache[28] || (_cache[28] = [
                createElementVNode("span", { class: "skeleton" }, null, -1),
                createElementVNode("span", { class: "skeleton" }, null, -1),
                createElementVNode("span", { class: "skeleton" }, null, -1)
              ]))]))
            : (trendError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_47, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[29] || (_cache[29] = createElementVNode("span", null, "趋势数据加载出错", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "btn-ghost",
                    onClick: _cache[2] || (_cache[2] = $event => (loadAll(unref(seq))))
                  }, "重试")
                ]))
              : (!trendRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_48, [
                    _cache[30] || (_cache[30] = createElementVNode("span", null, "该学期暂无分析数据", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "btn-ghost",
                      onClick: resetToAllTerm
                    }, "切换全部学期")
                  ]))
                : (openBlock(), createElementBlock("div", {
                    key: 3,
                    class: "chart",
                    ref_key: "trendEl",
                    ref: trendEl,
                    onClick: onTrendClick
                  }, null, 512))
        ]),
        createElementVNode("article", _hoisted_49, [
          createElementVNode("div", _hoisted_50, [
            _cache[31] || (_cache[31] = createElementVNode("span", { class: "block__title" }, "分组排名", -1)),
            createElementVNode("span", _hoisted_51, "Top10 · 按" + toDisplayString(metricLabel.value) + "倒序", 1)
          ]),
          (rankLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_52, [...(_cache[32] || (_cache[32] = [
                createElementVNode("span", { class: "skeleton" }, null, -1),
                createElementVNode("span", { class: "skeleton" }, null, -1),
                createElementVNode("span", { class: "skeleton" }, null, -1)
              ]))]))
            : (rankError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_53, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Warning))
                    ]),
                    _: 1
                  }),
                  _cache[33] || (_cache[33] = createElementVNode("span", null, "排名数据加载出错", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "btn-ghost",
                    onClick: _cache[3] || (_cache[3] = $event => (loadRank(1)))
                  }, "重试")
                ]))
              : (!rankTop.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_54, [
                    _cache[34] || (_cache[34] = createElementVNode("span", null, "当前窗口内没有分组分析", -1)),
                    createElementVNode("button", {
                      type: "button",
                      class: "btn-ghost",
                      onClick: _cache[4] || (_cache[4] = $event => (onWindowChange('0')))
                    }, "改为全部场次")
                  ]))
                : (openBlock(), createElementBlock("div", {
                    key: 3,
                    class: "chart",
                    ref_key: "rankEl",
                    ref: rankEl,
                    onClick: onRankClick
                  }, null, 512))
        ])
      ]),
      createElementVNode("section", _hoisted_55, [
        createElementVNode("div", _hoisted_56, [
          _cache[35] || (_cache[35] = createElementVNode("span", { class: "block__title" }, "高错题 TOP5", -1)),
          createElementVNode("span", _hoisted_57, toDisplayString(scopeLabel.value) + " · 按正确率升序，点行查看带参跳转", 1),
          createElementVNode("span", _hoisted_58, toDisplayString(hotRows.value.length) + " 条", 1)
        ]),
        (hotLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_59, [...(_cache[36] || (_cache[36] = [
              createElementVNode("span", { class: "skeleton" }, null, -1),
              createElementVNode("span", { class: "skeleton" }, null, -1)
            ]))]))
          : (hotError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_60, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[37] || (_cache[37] = createElementVNode("span", null, "高错题数据加载出错", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "btn-ghost",
                  onClick: _cache[5] || (_cache[5] = $event => (loadAll(unref(seq))))
                }, "重试")
              ]))
            : (!hotRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_61, [
                  _cache[38] || (_cache[38] = createElementVNode("span", null, "本期无高错题", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "btn-ghost",
                    onClick: _cache[6] || (_cache[6] = $event => (onWindowChange('0')))
                  }, "改为全部场次")
                ]))
              : (openBlock(), createElementBlock("ul", _hoisted_62, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(hotRows.value, (row, index) => {
                    return (openBlock(), createElementBlock("li", {
                      key: row.questionRef + index,
                      class: normalizeClass(["hot__item", { 'is-active': activeHot.value === row.questionRef }]),
                      title: row.questionCode + ' · ' + row.knowledgeName,
                      onClick: $event => (openHot(row))
                    }, [
                      createElementVNode("span", _hoisted_64, toDisplayString(index + 1), 1),
                      createElementVNode("span", _hoisted_65, toDisplayString(row.questionCode), 1),
                      createElementVNode("span", _hoisted_66, toDisplayString(row.examShort), 1),
                      createElementVNode("span", _hoisted_67, toDisplayString(row.knowledgeName), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["hot__rate", 'tone-' + rateTone(row.correctRate)])
                      }, toDisplayString(fmtPercent(row.correctRate)), 3),
                      createElementVNode("span", _hoisted_68, toDisplayString(row.answerCount) + " 人", 1),
                      createVNode(_component_el_icon, { class: "hot__go" }, {
                        default: withCtx(() => [
                          createVNode(unref(ArrowRight))
                        ]),
                        _: 1
                      })
                    ], 10, _hoisted_63))
                  }), 128))
                ]))
      ]),
      createElementVNode("section", _hoisted_69, [
        createElementVNode("div", _hoisted_70, [
          _cache[39] || (_cache[39] = createElementVNode("span", { class: "block__title" }, "分析速链", -1)),
          _cache[40] || (_cache[40] = createElementVNode("span", { class: "block__sub" }, "带学期与院系参数转目标分析页", -1)),
          createElementVNode("button", {
            type: "button",
            class: "btn-primary",
            disabled: exporting.value,
            onClick: openExport
          }, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Download))
              ]),
              _: 1
            }),
            createElementVNode("span", null, toDisplayString(exporting.value ? '导出中' : '导出摘要'), 1)
          ], 8, _hoisted_71)
        ]),
        createElementVNode("div", _hoisted_72, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(shortcuts), (link) => {
            return (openBlock(), createElementBlock("button", {
              key: link.pageCode,
              type: "button",
              class: "shortcut",
              onClick: $event => (openShortcut(link))
            }, [
              createElementVNode("span", _hoisted_74, toDisplayString(link.name), 1),
              createElementVNode("span", _hoisted_75, toDisplayString(link.desc), 1),
              createElementVNode("span", _hoisted_76, toDisplayString(link.published ? '打开' : '未开发'), 1)
            ], 8, _hoisted_73))
          }), 128))
        ])
      ]),
      createElementVNode("section", {
        class: "card detail",
        tabindex: "0",
        onKeydown: onDetailKeydown
      }, [
        createElementVNode("div", _hoisted_77, [
          _cache[41] || (_cache[41] = createElementVNode("span", { class: "block__title" }, "明细", -1)),
          createElementVNode("div", _hoisted_78, [
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["seg__btn", { 'is-active': granularity.value === 'exam' }]),
              onClick: _cache[7] || (_cache[7] = $event => (switchGranularity('exam')))
            }, "场次", 2),
            createElementVNode("button", {
              type: "button",
              class: normalizeClass(["seg__btn", { 'is-active': granularity.value === 'group' }]),
              onClick: _cache[8] || (_cache[8] = $event => (switchGranularity('group')))
            }, "分组", 2)
          ]),
          createElementVNode("span", _hoisted_79, toDisplayString(scopeLabel.value) + " · 共 " + toDisplayString(detailTotal.value) + " 条", 1)
        ]),
        (detailLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_80, [...(_cache[42] || (_cache[42] = [
              createElementVNode("span", { class: "skeleton" }, null, -1),
              createElementVNode("span", { class: "skeleton" }, null, -1)
            ]))]))
          : (detailError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_81, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                _cache[43] || (_cache[43] = createElementVNode("span", null, "明细加载出错", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "btn-ghost",
                  onClick: _cache[9] || (_cache[9] = $event => (loadRank(detailPage.value)))
                }, "重试")
              ]))
            : (!pagedRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_82, [
                  _cache[44] || (_cache[44] = createElementVNode("span", null, "该学期暂无分析数据", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "btn-ghost",
                    onClick: resetToAllTerm
                  }, "切换全部学期")
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createVNode(_component_el_table, {
                    data: pagedRows.value,
                    size: "small",
                    class: "detail__table",
                    "row-class-name": detailRowClass,
                    onRowClick: onDetailRow
                  }, {
                    default: withCtx(() => [
                      (granularity.value === 'exam')
                        ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                            createVNode(_component_el_table_column, {
                              prop: "examShort",
                              label: "考试",
                              "min-width": "220",
                              "show-overflow-tooltip": ""
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "startTime",
                              label: "开考时间",
                              width: "140"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "candidateCnt",
                              label: "参考人次",
                              width: "100",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "avgScore",
                              label: "均分",
                              width: "90",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "passRate",
                              label: "及格率",
                              width: "100",
                              align: "right"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass('tone-' + rateTone(scope.row.passRate))
                                }, toDisplayString(fmtPercent(scope.row.passRate)), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "highErrorCnt",
                              label: "高错题数",
                              width: "100",
                              align: "right"
                            })
                          ], 64))
                        : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                            createVNode(_component_el_table_column, {
                              prop: "groupName",
                              label: "分组",
                              "min-width": "180",
                              "show-overflow-tooltip": ""
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "major",
                              label: "专业",
                              "min-width": "160",
                              "show-overflow-tooltip": ""
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "avgScore",
                              label: "均分",
                              width: "90",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "passRate",
                              label: "及格率",
                              width: "100",
                              align: "right"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass('tone-' + rateTone(scope.row.passRate))
                                }, toDisplayString(fmtPercent(scope.row.passRate)), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "stdScore",
                              label: "标准差",
                              width: "100",
                              align: "right"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "candidateCnt",
                              label: "参考人数",
                              width: "100",
                              align: "right"
                            })
                          ], 64))
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  createElementVNode("div", _hoisted_83, [
                    createVNode(_component_el_pagination, {
                      background: "",
                      small: "",
                      layout: "total, prev, pager, next",
                      total: detailTotal.value,
                      "page-size": detailPerPage.value,
                      "current-page": detailPage.value,
                      onCurrentChange: onPageChange
                    }, null, 8, ["total", "page-size", "current-page"])
                  ])
                ], 64))
      ], 32)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: placeholder.open,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((placeholder.open) = $event)),
      title: placeholder.title,
      width: "520px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "btn-ghost",
          onClick: _cache[10] || (_cache[10] = $event => (placeholder.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "目标页面" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(placeholder.pageName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "page_code" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(placeholder.pageCode), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "携带参数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(placeholder.params), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(placeholder.state), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "说明" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(placeholder.hint), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: exportDlg.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((exportDlg.open) = $event)),
      title: "导出本院系分析摘要",
      width: "480px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "btn-ghost",
          disabled: exporting.value,
          onClick: _cache[12] || (_cache[12] = $event => (exportDlg.open = false))
        }, "取消", 8, _hoisted_84),
        createElementVNode("button", {
          type: "button",
          class: "btn-primary",
          disabled: exporting.value,
          onClick: doExport
        }, toDisplayString(exporting.value ? '导出中' : '确认导出'), 9, _hoisted_85)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          size: "small",
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "学期" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportDlg.termLabel), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "院系" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportDlg.deptName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "KPI 行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportDlg.kpiRows) + " 行", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "场次趋势行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportDlg.trendRows) + " 行", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "高错题行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportDlg.hotRows) + " 行", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[45] || (_cache[45] = createElementVNode("p", { class: "dialog__note" }, "导出件含 KPI、场次趋势、高错题清单三段，文件名含学期与院系；导出不写库。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-645b0e60"]]);

export { Page, Page as default };
