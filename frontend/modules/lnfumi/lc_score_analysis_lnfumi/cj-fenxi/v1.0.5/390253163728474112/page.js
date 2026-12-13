const { ref, reactive, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, unref, normalizeClass, createCommentVNode, withDirectives, vShow, createTextVNode, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "cj-fx",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "bar" };
const _hoisted_3 = { class: "bar__group" };
const _hoisted_4 = { class: "opt__name" };
const _hoisted_5 = { class: "opt__meta" };
const _hoisted_6 = { class: "bar__group" };
const _hoisted_7 = { class: "opt__name" };
const _hoisted_8 = { class: "opt__meta" };
const _hoisted_9 = { class: "bar__group" };
const _hoisted_10 = { class: "opt__name" };
const _hoisted_11 = { class: "opt__meta" };
const _hoisted_12 = { class: "tip" };
const _hoisted_13 = { class: "tip__title" };
const _hoisted_14 = { class: "tip__line" };
const _hoisted_15 = { class: "tip__line" };
const _hoisted_16 = { class: "tip__line" };
const _hoisted_17 = {
  class: "bar__info",
  tabindex: "0",
  "aria-label": "口径算法说明"
};
const _hoisted_18 = { class: "bar__hint" };
const _hoisted_19 = { class: "bar__meta" };
const _hoisted_20 = { class: "bar__value" };
const _hoisted_21 = ["disabled"];
const _hoisted_22 = ["disabled"];
const _hoisted_23 = { class: "body" };
const _hoisted_24 = {
  key: 0,
  class: "banner state--error"
};
const _hoisted_25 = {
  key: 1,
  class: "banner state--warn"
};
const _hoisted_26 = { class: "dual" };
const _hoisted_27 = { class: "dual__side dual__side--a" };
const _hoisted_28 = { class: "dual__head" };
const _hoisted_29 = ["title"];
const _hoisted_30 = { class: "dual__sub" };
const _hoisted_31 = { class: "dual__grid" };
const _hoisted_32 = { class: "cell" };
const _hoisted_33 = { class: "cell__label" };
const _hoisted_34 = { class: "cell__value cell__value--main" };
const _hoisted_35 = { class: "cell" };
const _hoisted_36 = { class: "cell" };
const _hoisted_37 = { class: "cell__value" };
const _hoisted_38 = { class: "cell" };
const _hoisted_39 = { class: "cell__value" };
const _hoisted_40 = { class: "cell cell--wide" };
const _hoisted_41 = { class: "cell__value" };
const _hoisted_42 = { class: "dual__gap" };
const _hoisted_43 = { class: "delta__label" };
const _hoisted_44 = { class: "delta__value" };
const _hoisted_45 = { class: "delta__value" };
const _hoisted_46 = { class: "delta__value" };
const _hoisted_47 = { class: "dual__side dual__side--b" };
const _hoisted_48 = { class: "dual__head" };
const _hoisted_49 = ["title"];
const _hoisted_50 = { class: "dual__sub" };
const _hoisted_51 = { class: "dual__grid" };
const _hoisted_52 = { class: "cell" };
const _hoisted_53 = { class: "cell__label" };
const _hoisted_54 = { class: "cell__value cell__value--main" };
const _hoisted_55 = { class: "cell" };
const _hoisted_56 = { class: "cell" };
const _hoisted_57 = { class: "cell__value" };
const _hoisted_58 = { class: "cell" };
const _hoisted_59 = { class: "cell__value" };
const _hoisted_60 = { class: "cell cell--wide" };
const _hoisted_61 = { class: "cell__value" };
const _hoisted_62 = { class: "chart-card" };
const _hoisted_63 = { class: "block__head" };
const _hoisted_64 = { class: "block__title" };
const _hoisted_65 = { class: "block__sub" };
const _hoisted_66 = ["disabled"];
const _hoisted_67 = {
  key: 0,
  class: "state state--loading"
};
const _hoisted_68 = {
  key: 1,
  class: "state state--error"
};
const _hoisted_69 = {
  key: 2,
  class: "state state--empty"
};
const _hoisted_70 = { class: "diff" };
const _hoisted_71 = { class: "diff__head" };
const _hoisted_72 = { class: "block__sub" };
const _hoisted_73 = { class: "diff__tools" };
const _hoisted_74 = { class: "tool__value" };
const _hoisted_75 = ["disabled"];
const _hoisted_76 = ["disabled"];
const _hoisted_77 = {
  key: 0,
  class: "state state--loading"
};
const _hoisted_78 = {
  key: 1,
  class: "state state--error"
};
const _hoisted_79 = {
  key: 2,
  class: "state state--empty"
};
const _hoisted_80 = { class: "diff__foot" };
const _hoisted_81 = { class: "diff__summary" };
const _hoisted_82 = ["disabled"];
const perPage = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const echarts = window.__HC_ECHART__ || window.echarts;
const { Refresh, Download, Warning, Loading, Aim, QuestionFilled  } = window.ElementPlusIconsVue || {};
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
  options: '/api/lc/data-service/fx_chengji_exam_options',
  pair: '/api/lc/data-service/fx_chengji_pair_kpi',
  bands: '/api/lc/data-service/fx_chengji_band_dist',
  diff: '/api/lc/data-service/fx_chengji_group_diff',
  metrics: '/api/lc/data-service/fx_chengji_metric_options'
};

const PLACEHOLDER_TARGETS = {
  'kj-koujing': { name: '分析口径定义工作台', hint: '口径分步定义与试算，发布后本链接改为路由承载并回显同一 metricCode。' },
  'st-fenxi': { name: '试题分析', hint: '高错题盯屏与选项分布，发布后本链接改为路由承载并回显同两期与分段。' }
};

const examOptions = ref([]);
const examA = ref('');
const examB = ref('');
const metricOptions = ref([]);
const metricKey = ref('avgScore');

const kpiRawA = reactive({});
const kpiRawB = reactive({});
const bands = ref([]);
const diffRows = ref([]);
const threshold = ref(0);
const sortMode = ref('diff');
const page = ref(1);
const activeGroupId = ref('');
const chartMode = ref('bands');

const optionsLoading = ref(false);
const pairLoading = ref(false);
const bandLoading = ref(false);
const diffLoading = ref(false);
const refreshing = ref(false);
const exporting = ref(false);

const pairError = ref('');
const bandError = ref('');
const diffError = ref('');

const placeholder = reactive({ open: false, title: '', pageName: '', pageCode: '', params: '', state: '占位模态（目标页未发布）', hint: '' });
const exportDlg = reactive({ open: false, cols: 6, rows: 0 });

const chartEl = ref(null);
const tableRef = ref(null);
let chart = null;
let seq = 0;
let highlightTimer = null;

const activeMetric = computed(() => metricOptions.value.find((m) => m.metricKey === metricKey.value) || null);
const metricLabel = computed(() => (activeMetric.value ? activeMetric.value.metricName : '平均分'));
const metricCode = computed(() => (activeMetric.value ? activeMetric.value.metricCode : '—'));
const metricExcludeText = computed(() => {
  const m = activeMetric.value;
  if (!m) return '口径未取到';
  return m.excludeAbsent === '1' ? '含缺考' : '不含缺考';
});
const formulaText = computed(() => {
  const m = activeMetric.value;
  return m && m.formula ? m.formula : '口径算法未登记';
});

function shortName(name) {
  if (!name) return '—';
  const m = String(name).match(/《([^》]+)》/);
  const tail = /（([^）]+)）/.exec(name);
  return (m ? m[1] : String(name)) + (tail ? ' · ' + tail[1] : '');
}

const kpiA = computed(() => enrich(kpiRawA, examA.value));
const kpiB = computed(() => enrich(kpiRawB, examB.value));

function enrich(raw, examId) {
  const out = Object.assign({}, raw);
  const opt = examOptions.value.find((o) => o.examId === examId);
  out.examName = raw.examName || (opt ? opt.examName : '');
  out.shortName = shortName(out.examName);
  out.termLabel = raw.termLabel || (opt ? opt.termLabel : '');
  out.startTime = raw.startTime || (opt ? opt.startTime : '');
  return out;
}

const sameExam = computed(() => Boolean(examA.value) && examA.value === examB.value);
const canExport = computed(() => Boolean(examA.value && examB.value) && !sameExam.value && diffRows.value.length > 0);
const dataTime = computed(() => kpiB.value.dataTime || kpiA.value.dataTime || '');

const sortedRows = computed(() => {
  const rows = diffRows.value.slice();
  if (sortMode.value === 'name') {
    rows.sort((a, b) => String(a.groupName).localeCompare(String(b.groupName), 'zh-Hans-CN'));
  } else if (sortMode.value === 'rate') {
    rows.sort((a, b) => Math.abs(Number(b.diffRate) || 0) - Math.abs(Number(a.diffRate) || 0));
  } else {
    rows.sort((a, b) => Math.abs(Number(b.diffValue) || 0) - Math.abs(Number(a.diffValue) || 0));
  }
  return rows;
});

const filteredRows = computed(() => {
  const t = Number(threshold.value) || 0;
  if (t <= 0) return sortedRows.value;
  return sortedRows.value.filter((row) => {
    if (row.diffValue === null || row.diffValue === undefined) return false;
    return Math.abs(Number(row.diffValue)) >= t;
  });
});

const pagedRows = computed(() => {
  const start = (page.value - 1) * perPage;
  return filteredRows.value.slice(start, start + perPage);
});

const thresholdText = computed(() => {
  const total = diffRows.value.length;
  const kept = filteredRows.value.length;
  if (!total) return '两期分组并集为 0 行';
  return '已收窄 ' + kept + ' 行（共 ' + total + ' 行）· 阈值 ' + threshold.value + ' 分';
});

const summaryText = computed(() => {
  const kept = filteredRows.value.length;
  const up = filteredRows.value.filter((r) => r.status === '扩大').length;
  const down = filteredRows.value.filter((r) => r.status === '收窄').length;
  const single = filteredRows.value.filter((r) => r.status === '单边').length;
  return '当前 ' + kept + ' 行：扩大 ' + up + ' · 收窄 ' + down + ' · 单边 ' + single;
});

const chartSubtitle = computed(() => {
  if (chartMode.value === 'group') {
    const row = diffRows.value.find((r) => r.groupId === activeGroupId.value);
    return row ? '分组：' + row.groupName + ' · ' + metricLabel.value : '分组双期对照';
  }
  const sampleA = bands.value.length ? bands.value[0].sampleA : 0;
  const sampleB = bands.value.length ? bands.value[0].sampleB : 0;
  return '基准期 ' + fmtInt(sampleA) + ' 个分组 · 对照期 ' + fmtInt(sampleB) + ' 个分组 · ' + metricUnitNote();
});

function metricUnitNote() {
  return metricKey.value === 'passRate' || metricKey.value === 'scoreRate' ? '按百分比分段' : '按组均分分段';
}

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
  if (value === null || value === undefined || value === '') return null;
  const n = Number(value);
  return Number.isFinite(n) ? n : null;
}

function fmtInt(value) {
  const n = num(value);
  return n === null ? '—' : String(Math.round(n));
}

function fmtScore(value) {
  const n = num(value);
  return n === null ? '—' : n.toFixed(2);
}

function fmtPercent(value) {
  const n = num(value);
  return n === null ? '—' : n.toFixed(1) + '%';
}

function fmtMetric(value) {
  const n = num(value);
  if (n === null) return '—';
  return metricKey.value === 'passRate' || metricKey.value === 'scoreRate' ? n.toFixed(1) + '%' : n.toFixed(2);
}

function fmtCell(value) {
  const n = num(value);
  if (n === null) return '未覆盖';
  return metricKey.value === 'passRate' || metricKey.value === 'scoreRate' ? n.toFixed(1) + '%' : n.toFixed(2);
}

function fmtCellDelta(next, prev) {
  const a = num(prev);
  const b = num(next);
  if (a === null || b === null) return '未覆盖';
  const d = b - a;
  return (d > 0 ? '+' : '') + d.toFixed(2);
}

function fmtCellRate(value) {
  const n = num(value);
  return n === null ? '未覆盖' : (n > 0 ? '+' : '') + n.toFixed(2) + '%';
}

function fmtDelta(next, prev, suffix) {
  const b = num(next);
  const a = num(prev);
  if (a === null || b === null) return '—';
  const d = b - a;
  const sign = d > 0 ? '+' : '';
  return sign + d.toFixed(2) + (suffix || '');
}

function rateTone(value) {
  const n = num(value);
  if (n === null) return 'muted';
  if (n >= 80) return 'ok';
  if (n >= 60) return 'warn';
  return 'error';
}

function deltaTone(key) {
  const b = num(kpiB.value[key]);
  const a = num(kpiA.value[key]);
  if (a === null || b === null) return 'muted';
  if (b > a) return 'up';
  if (b < a) return 'down';
  return 'flat';
}

function statusKey(status) {
  if (status === '扩大') return 'up';
  if (status === '收窄') return 'down';
  if (status === '单边') return 'single';
  return 'flat';
}

function rowTone(row) {
  if (row.status === '单边') return 'muted';
  if (row.status === '扩大') return 'ok';
  if (row.status === '收窄') return 'error';
  return 'muted';
}

function groupSize(row) {
  const a = num(row.studentCntA);
  const b = num(row.studentCntB);
  if (a && b) return String(a === b ? a : a + '/' + b);
  return fmtInt(a || b);
}

function rowClass({ row }) {
  return row.groupId === activeGroupId.value ? 'is-active-row' : '';
}

async function loadOptions() {
  optionsLoading.value = true;
  try {
    const data = await call(SVC.options, { keyword: '' });
    examOptions.value = toRows(data).rows || [];
    if (!examA.value || !examB.value) pickDefaultPair();
  } catch (e) {
    ElMessage.error('考试选项加载失败，请刷新重试');
  } finally {
    optionsLoading.value = false;
  }
}

function pickDefaultPair() {
  const usable = examOptions.value.filter((o) => Number(o.analysisCnt) > 0);
  if (!usable.length) return;
  const first = usable[0];
  examA.value = first.examId;
  const mate = usable.find((o) => o.examId !== first.examId && o.courseName && o.courseName === first.courseName);
  examB.value = mate ? mate.examId : (usable[1] ? usable[1].examId : '');
}

async function loadMetrics() {
  try {
    const data = await call(SVC.metrics, {});
    metricOptions.value = toRows(data).rows || [];
    if (metricOptions.value.length && !metricOptions.value.some((m) => m.metricKey === metricKey.value)) {
      metricKey.value = metricOptions.value[0].metricKey;
    }
  } catch (e) {
    metricOptions.value = [];
  }
}

async function loadPair() {
  if (!examA.value || !examB.value || sameExam.value) return;
  const mySeq = ++seq;
  pairLoading.value = true;
  pairError.value = '';
  try {
    const payload = { examA: examA.value, examB: examB.value, metric: metricKey.value };
    const data = await call(SVC.pair, payload);
    if (mySeq !== seq) return;
    const rows = toRows(data).rows || [];
    const a = rows.find((r) => r.side === 'A') || {};
    const b = rows.find((r) => r.side === 'B') || {};
    Object.keys(kpiRawA).forEach((k) => delete kpiRawA[k]);
    Object.keys(kpiRawB).forEach((k) => delete kpiRawB[k]);
    Object.assign(kpiRawA, a);
    Object.assign(kpiRawB, b);
  } catch (e) {
    if (mySeq === seq) pairError.value = String(e.message || e);
  } finally {
    if (mySeq === seq) pairLoading.value = false;
  }
}

async function loadBands() {
  if (!examA.value || !examB.value || sameExam.value) return;
  const mySeq = seq;
  bandLoading.value = true;
  bandError.value = '';
  try {
    const data = await call(SVC.bands, { examA: examA.value, examB: examB.value });
    if (mySeq !== seq) return;
    bands.value = toRows(data).rows || [];
    bandLoading.value = false;
    await nextTick();
    renderChart();
  } catch (e) {
    if (mySeq === seq) bandError.value = '分段加载失败：' + String(e.message || e);
  } finally {
    if (mySeq === seq) bandLoading.value = false;
  }
}

async function loadDiff() {
  if (!examA.value || !examB.value || sameExam.value) return;
  const mySeq = seq;
  diffLoading.value = true;
  diffError.value = '';
  try {
    const data = await call(SVC.diff, { examA: examA.value, examB: examB.value, metric: metricKey.value, page: 1, perPage: 200 });
    if (mySeq !== seq) return;
    diffRows.value = toRows(data).rows || [];
    if (!diffRows.value.some((r) => r.groupId === activeGroupId.value)) {
      activeGroupId.value = '';
      chartMode.value = 'bands';
    }
    page.value = 1;
  } catch (e) {
    if (mySeq === seq) diffError.value = '差异表加载失败：' + String(e.message || e);
  } finally {
    if (mySeq === seq) diffLoading.value = false;
  }
}

async function loadAll() {
  await loadPair();
  await Promise.all([loadBands(), loadDiff()]);
}

function onPairChange() {
  page.value = 1;
  activeGroupId.value = '';
  chartMode.value = 'bands';
  seq += 1;
  loadAll();
}

function onMetricChange() {
  loadAll();
}

function onThresholdChange() {
  page.value = 1;
  if (chartMode.value === 'group') {
    const still = filteredRows.value.some((r) => r.groupId === activeGroupId.value);
    if (!still) clearLocate();
  }
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadOptions();
    await loadMetrics();
    await loadAll();
  } finally {
    refreshing.value = false;
  }
}

function onRowClick(row) {
  activeGroupId.value = row.groupId;
  chartMode.value = 'group';
  nextTick(renderChart);
  if (highlightTimer) clearTimeout(highlightTimer);
  highlightTimer = setTimeout(() => {
    if (chartMode.value === 'group') renderChart();
  }, 60);
}

function locateDiff() {
  if (!filteredRows.value.length) return;
  const target = filteredRows.value.reduce((best, row) => {
    const cur = Math.abs(Number(row.diffValue) || 0);
    return cur > best.value ? { row, value: cur } : best;
  }, { row: null, value: -1 }).row;
  if (!target) return;
  const index = filteredRows.value.findIndex((r) => r.groupId === target.groupId);
  page.value = Math.floor(index / perPage) + 1;
  activeGroupId.value = target.groupId;
  chartMode.value = 'group';
  nextTick(() => {
    renderChart();
    const root = tableRef.value && tableRef.value.$el;
    const active = root ? root.querySelector('.is-active-row') : null;
    if (active && active.scrollIntoView) active.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
}

function clearLocate() {
  activeGroupId.value = '';
  chartMode.value = 'bands';
  nextTick(renderChart);
}

function renderChart(retried) {
  if (!chartEl.value) return;
  if (!chartEl.value.clientHeight || !chartEl.value.clientWidth) {
    if (!retried) requestAnimationFrame(() => renderChart(true));
    return;
  }
  const mode = chartMode.value;
  if (mode === 'bands' && !bands.value.length) return;
  if (chart && chart.getDom() !== chartEl.value) {
    chart.dispose();
    chart = null;
  }
  if (!chart) chart = echarts.init(chartEl.value);
  chart.resize();

  if (mode === 'group') {
    const row = diffRows.value.find((r) => r.groupId === activeGroupId.value);
    if (!row) return;
    chart.setOption({
      grid: { left: 56, right: 24, top: 32, bottom: 32 },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { top: 4, textStyle: { color: '#5B6B82', fontSize: 12 } },
      xAxis: {
        type: 'category',
        data: ['基准期', '对照期'],
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { color: '#5B6B82', fontSize: 12 }
      },
      yAxis: {
        type: 'value',
        axisLabel: { color: '#5B6B82', fontSize: 12 },
        splitLine: { lineStyle: { color: '#EAF1FB' } }
      },
      series: [{
        name: metricLabel.value,
        type: 'bar',
        barWidth: 54,
        data: [
          { value: row.valueA === null ? null : Number(row.valueA), itemStyle: { color: '#1B5FA8' } },
          { value: row.valueB === null ? null : Number(row.valueB), itemStyle: { color: '#2E7BC4' } }
        ],
        label: { show: true, position: 'top', color: '#06122A', fontSize: 13, fontWeight: 600 }
      }]
    }, true);
    return;
  }

  const labels = bands.value.map((b) => b.bandLabel);
  chart.setOption({
    grid: { left: 48, right: 24, top: 32, bottom: 30 },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { top: 4, textStyle: { color: '#5B6B82', fontSize: 12 } },
    xAxis: {
      type: 'category',
      data: labels,
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 11 }
    },
    yAxis: {
      type: 'value',
      name: '分组数',
      nameTextStyle: { color: '#7B8BA3', fontSize: 11 },
      axisLabel: { color: '#5B6B82', fontSize: 11 },
      splitLine: { lineStyle: { color: '#EAF1FB' } }
    },
    series: [
      {
        name: '基准期',
        type: 'bar',
        barGap: '18%',
        barWidth: 22,
        data: bands.value.map((b) => Number(b.cntA) || 0),
        itemStyle: { color: '#1B5FA8', borderRadius: [4, 4, 0, 0] },
        label: { show: true, position: 'top', color: '#5B6B82', fontSize: 11 }
      },
      {
        name: '对照期',
        type: 'bar',
        barWidth: 22,
        data: bands.value.map((b) => Number(b.cntB) || 0),
        itemStyle: { color: '#2E7BC4', borderRadius: [4, 4, 0, 0] },
        label: { show: true, position: 'top', color: '#5B6B82', fontSize: 11 }
      },
      {
        name: '差值',
        type: 'line',
        smooth: false,
        symbolSize: 6,
        data: bands.value.map((b) => Number(b.diffCnt) || 0),
        lineStyle: { width: 2, color: '#D98A1F' },
        itemStyle: { color: '#D98A1F' }
      }
    ]
  }, true);
}

function openExamPicker() {
  ElMessage.info('请在左上角「基准期 / 对照期」下拉里换一场有分组分析行的考试');
}

function openPlaceholder(pageCode, params) {
  const target = PLACEHOLDER_TARGETS[pageCode] || { name: pageCode, hint: '' };
  placeholder.title = target.name + '（目标页未开发）';
  placeholder.pageName = target.name;
  placeholder.pageCode = pageCode;
  placeholder.params = params;
  placeholder.state = '占位模态（目标页未发布）';
  placeholder.hint = target.hint;
  placeholder.open = true;
}

function openQuestionLink() {
  const top = bands.value.slice().sort((a, b) => Math.abs(b.diffCnt) - Math.abs(a.diffCnt))[0];
  openPlaceholder('st-fenxi', 'examA=' + examA.value + '，examB=' + examB.value + '，bandLabel=' + (top ? top.bandLabel : '—'));
}

function openExport() {
  if (!canExport.value) {
    ElMessage.warning(sameExam.value ? '两期不能是同一场考试' : '暂无可导出的差异行');
    return;
  }
  exportDlg.cols = 6;
  exportDlg.rows = filteredRows.value.length;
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
    const rows = filteredRows.value;
    const lines = [];
    lines.push(['成绩分析双期对照表'].map(csvCell).join(','));
    lines.push(['口径', metricLabel.value + '（' + metricCode.value + '）', '阈值', threshold.value + ' 分'].map(csvCell).join(','));
    lines.push(['基准期', kpiA.value.examName || '', '对照期', kpiB.value.examName || ''].map(csvCell).join(','));
    lines.push('');
    lines.push(['分组', '专业', '基准期值', '对照期值', '差值', '差值率(%)', '状态'].map(csvCell).join(','));
    rows.forEach((row) => {
      lines.push([
        row.groupName, row.major,
        fmtMetric(row.valueA), fmtMetric(row.valueB),
        row.diffValue === null ? '' : Number(row.diffValue).toFixed(2),
        row.diffRate === null ? '' : Number(row.diffRate).toFixed(2),
        row.status
      ].map(csvCell).join(','));
    });
    const csv = '\uFEFF' + lines.join('\r\n');
    const name = '成绩分析双期对照_' + metricLabel.value + '_' + rows.length + '行_' + Date.now() + '.csv';
    hostDownload('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), {}, name);
    exportDlg.open = false;
    ElMessage.success('已导出双期对照表（' + rows.length + ' 行）');
  } catch (e) {
    ElMessage.error('导出失败，请重试');
  } finally {
    exporting.value = false;
  }
}

function onResize() {
  if (chart && chart.resize) chart.resize();
}

watch(threshold, () => {
  page.value = 1;
});

onMounted(async () => {
  window.addEventListener('resize', onResize);
  await loadOptions();
  await loadMetrics();
  await loadAll();
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (highlightTimer) clearTimeout(highlightTimer);
  if (chart) {
    chart.dispose();
    chart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[11] || (_cache[11] = createElementVNode("span", { class: "bar__label" }, "基准期", -1)),
        createVNode(_component_el_select, {
          modelValue: examA.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((examA).value = $event)),
          size: "small",
          filterable: "",
          class: "bar__exam",
          placeholder: "选择基准期考试",
          onChange: onPairChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(examOptions.value, (opt) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: opt.examId,
                label: opt.examName,
                value: opt.examId
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_4, toDisplayString(opt.examName), 1),
                  createElementVNode("span", _hoisted_5, toDisplayString(opt.termLabel) + " · " + toDisplayString(opt.groupCnt) + " 组", 1)
                ]),
                _: 2
              }, 1032, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_6, [
        _cache[12] || (_cache[12] = createElementVNode("span", { class: "bar__label" }, "对照期", -1)),
        createVNode(_component_el_select, {
          modelValue: examB.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((examB).value = $event)),
          size: "small",
          filterable: "",
          class: "bar__exam",
          placeholder: "选择对照期考试",
          onChange: onPairChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(examOptions.value, (opt) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: opt.examId,
                label: opt.examName,
                value: opt.examId
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_7, toDisplayString(opt.examName), 1),
                  createElementVNode("span", _hoisted_8, toDisplayString(opt.termLabel) + " · " + toDisplayString(opt.groupCnt) + " 组", 1)
                ]),
                _: 2
              }, 1032, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_9, [
        _cache[13] || (_cache[13] = createElementVNode("span", { class: "bar__label" }, "口径", -1)),
        createVNode(_component_el_select, {
          modelValue: metricKey.value,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((metricKey).value = $event)),
          size: "small",
          class: "bar__metric",
          onChange: onMetricChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(metricOptions.value, (m) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: m.metricKey,
                label: m.metricName,
                value: m.metricKey
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_10, toDisplayString(m.metricName), 1),
                  createElementVNode("span", _hoisted_11, toDisplayString(m.excludeAbsent === '1' ? '含缺考' : '不含缺考'), 1)
                ]),
                _: 2
              }, 1032, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_tooltip, {
          placement: "bottom",
          "show-after": 200
        }, {
          content: withCtx(() => [
            createElementVNode("div", _hoisted_12, [
              createElementVNode("div", _hoisted_13, toDisplayString(metricLabel.value) + "（" + toDisplayString(metricCode.value) + "）", 1),
              createElementVNode("div", _hoisted_14, "含缺考：" + toDisplayString(activeMetric.value && activeMetric.value.excludeAbsent === '1' ? '是' : '否'), 1),
              createElementVNode("div", _hoisted_15, "去极值：" + toDisplayString(activeMetric.value && activeMetric.value.trimExtreme === '1' ? '是' : '否'), 1),
              createElementVNode("div", _hoisted_16, toDisplayString(formulaText.value), 1)
            ])
          ]),
          default: withCtx(() => [
            createElementVNode("span", _hoisted_17, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(QuestionFilled))
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }),
        createElementVNode("span", _hoisted_18, toDisplayString(metricExcludeText.value), 1),
        createElementVNode("button", {
          type: "button",
          class: "btn btn--link",
          onClick: _cache[3] || (_cache[3] = $event => (openPlaceholder('kj-koujing', 'metricCode=' + metricCode.value + '，metricName=' + metricLabel.value)))
        }, "口径定义")
      ]),
      _cache[16] || (_cache[16] = createElementVNode("div", { class: "bar__spacer" }, null, -1)),
      createElementVNode("div", _hoisted_19, [
        _cache[14] || (_cache[14] = createElementVNode("span", { class: "bar__label" }, "数据截至", -1)),
        createElementVNode("span", _hoisted_20, toDisplayString(dataTime.value || '—'), 1)
      ]),
      createElementVNode("button", {
        class: "btn btn--ghost",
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
      ], 8, _hoisted_21),
      createElementVNode("button", {
        class: "btn btn--primary",
        type: "button",
        disabled: !canExport.value || exporting.value,
        onClick: openExport
      }, [
        createVNode(_component_el_icon, null, {
          default: withCtx(() => [
            createVNode(unref(Download))
          ]),
          _: 1
        }),
        _cache[15] || (_cache[15] = createElementVNode("span", null, "导出对照表", -1))
      ], 8, _hoisted_22)
    ]),
    createElementVNode("div", _hoisted_23, [
      (pairError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_24, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Warning))
              ]),
              _: 1
            }),
            createElementVNode("span", null, "两期指标加载出错：" + toDisplayString(pairError.value), 1),
            createElementVNode("button", {
              type: "button",
              class: "btn btn--ghost",
              onClick: loadPair
            }, "重试")
          ]))
        : createCommentVNode("", true),
      (sameExam.value)
        ? (openBlock(), createElementBlock("div", _hoisted_25, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Warning))
              ]),
              _: 1
            }),
            _cache[17] || (_cache[17] = createElementVNode("span", null, "两期不能是同一场考试，请换一个对照期。", -1))
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_26, [
        createElementVNode("div", _hoisted_27, [
          createElementVNode("header", _hoisted_28, [
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "dual__tag" }, "基准期", -1)),
            createElementVNode("span", {
              class: "dual__name",
              title: kpiA.value.examName
            }, toDisplayString(kpiA.value.shortName || '—'), 9, _hoisted_29)
          ]),
          createElementVNode("p", _hoisted_30, toDisplayString(kpiA.value.termLabel || '—') + " · " + toDisplayString(kpiA.value.startTime || '—'), 1),
          createElementVNode("div", _hoisted_31, [
            createElementVNode("div", _hoisted_32, [
              createElementVNode("span", _hoisted_33, toDisplayString(metricLabel.value), 1),
              createElementVNode("span", _hoisted_34, toDisplayString(fmtMetric(kpiA.value[metricKey.value])), 1)
            ]),
            createElementVNode("div", _hoisted_35, [
              _cache[19] || (_cache[19] = createElementVNode("span", { class: "cell__label" }, "及格率", -1)),
              createElementVNode("span", {
                class: normalizeClass(["cell__value", 'tone-' + rateTone(kpiA.value.passRate)])
              }, toDisplayString(fmtPercent(kpiA.value.passRate)), 3)
            ]),
            createElementVNode("div", _hoisted_36, [
              _cache[20] || (_cache[20] = createElementVNode("span", { class: "cell__label" }, "得分率", -1)),
              createElementVNode("span", _hoisted_37, toDisplayString(fmtPercent(kpiA.value.scoreRate)), 1)
            ]),
            createElementVNode("div", _hoisted_38, [
              _cache[21] || (_cache[21] = createElementVNode("span", { class: "cell__label" }, "参考人次 / 分组", -1)),
              createElementVNode("span", _hoisted_39, toDisplayString(fmtInt(kpiA.value.candidateCnt)) + " / " + toDisplayString(fmtInt(kpiA.value.groupCnt)), 1)
            ]),
            createElementVNode("div", _hoisted_40, [
              _cache[22] || (_cache[22] = createElementVNode("span", { class: "cell__label" }, "最高 / 最低 / 标准差", -1)),
              createElementVNode("span", _hoisted_41, toDisplayString(fmtScore(kpiA.value.maxScore)) + " / " + toDisplayString(fmtScore(kpiA.value.minScore)) + " / " + toDisplayString(fmtScore(kpiA.value.stdScore)), 1)
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_42, [
          createElementVNode("div", {
            class: normalizeClass(["delta", 'delta--' + deltaTone('avgScore')])
          }, [
            createElementVNode("span", _hoisted_43, "Δ" + toDisplayString(metricLabel.value), 1),
            createElementVNode("span", _hoisted_44, toDisplayString(fmtDelta(kpiB.value[metricKey.value], kpiA.value[metricKey.value])), 1)
          ], 2),
          createElementVNode("div", {
            class: normalizeClass(["delta", 'delta--' + deltaTone('passRate')])
          }, [
            _cache[23] || (_cache[23] = createElementVNode("span", { class: "delta__label" }, "Δ及格率", -1)),
            createElementVNode("span", _hoisted_45, toDisplayString(fmtDelta(kpiB.value.passRate, kpiA.value.passRate, '%')), 1)
          ], 2),
          createElementVNode("div", {
            class: normalizeClass(["delta", 'delta--' + deltaTone('scoreRate')])
          }, [
            _cache[24] || (_cache[24] = createElementVNode("span", { class: "delta__label" }, "Δ得分率", -1)),
            createElementVNode("span", _hoisted_46, toDisplayString(fmtDelta(kpiB.value.scoreRate, kpiA.value.scoreRate, '%')), 1)
          ], 2)
        ]),
        createElementVNode("div", _hoisted_47, [
          createElementVNode("header", _hoisted_48, [
            _cache[25] || (_cache[25] = createElementVNode("span", { class: "dual__tag dual__tag--b" }, "对照期", -1)),
            createElementVNode("span", {
              class: "dual__name",
              title: kpiB.value.examName
            }, toDisplayString(kpiB.value.shortName || '—'), 9, _hoisted_49)
          ]),
          createElementVNode("p", _hoisted_50, toDisplayString(kpiB.value.termLabel || '—') + " · " + toDisplayString(kpiB.value.startTime || '—'), 1),
          createElementVNode("div", _hoisted_51, [
            createElementVNode("div", _hoisted_52, [
              createElementVNode("span", _hoisted_53, toDisplayString(metricLabel.value), 1),
              createElementVNode("span", _hoisted_54, toDisplayString(fmtMetric(kpiB.value[metricKey.value])), 1)
            ]),
            createElementVNode("div", _hoisted_55, [
              _cache[26] || (_cache[26] = createElementVNode("span", { class: "cell__label" }, "及格率", -1)),
              createElementVNode("span", {
                class: normalizeClass(["cell__value", 'tone-' + rateTone(kpiB.value.passRate)])
              }, toDisplayString(fmtPercent(kpiB.value.passRate)), 3)
            ]),
            createElementVNode("div", _hoisted_56, [
              _cache[27] || (_cache[27] = createElementVNode("span", { class: "cell__label" }, "得分率", -1)),
              createElementVNode("span", _hoisted_57, toDisplayString(fmtPercent(kpiB.value.scoreRate)), 1)
            ]),
            createElementVNode("div", _hoisted_58, [
              _cache[28] || (_cache[28] = createElementVNode("span", { class: "cell__label" }, "参考人次 / 分组", -1)),
              createElementVNode("span", _hoisted_59, toDisplayString(fmtInt(kpiB.value.candidateCnt)) + " / " + toDisplayString(fmtInt(kpiB.value.groupCnt)), 1)
            ]),
            createElementVNode("div", _hoisted_60, [
              _cache[29] || (_cache[29] = createElementVNode("span", { class: "cell__label" }, "最高 / 最低 / 标准差", -1)),
              createElementVNode("span", _hoisted_61, toDisplayString(fmtScore(kpiB.value.maxScore)) + " / " + toDisplayString(fmtScore(kpiB.value.minScore)) + " / " + toDisplayString(fmtScore(kpiB.value.stdScore)), 1)
            ])
          ])
        ])
      ]),
      createElementVNode("section", _hoisted_62, [
        createElementVNode("div", _hoisted_63, [
          createElementVNode("span", _hoisted_64, toDisplayString(chartMode.value === 'group' ? '分组双期对照' : '组均分分段对照'), 1),
          createElementVNode("span", _hoisted_65, toDisplayString(chartSubtitle.value), 1),
          (chartMode.value === 'group')
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "btn btn--link",
                onClick: clearLocate
              }, "清除定位"))
            : createCommentVNode("", true),
          createElementVNode("button", {
            type: "button",
            class: "btn btn--link",
            disabled: !bands.value.length,
            onClick: openQuestionLink
          }, "看试题", 8, _hoisted_66)
        ]),
        (bandLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_67, [
              createVNode(_component_el_icon, { class: "is-spin" }, {
                default: withCtx(() => [
                  createVNode(unref(Loading))
                ]),
                _: 1
              }),
              _cache[30] || (_cache[30] = createElementVNode("span", null, "加载分段中…", -1))
            ]))
          : (bandError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_68, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(bandError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "btn btn--ghost",
                  onClick: loadBands
                }, "重试")
              ]))
            : (!bands.value.length && chartMode.value === 'bands')
              ? (openBlock(), createElementBlock("div", _hoisted_69, [
                  _cache[31] || (_cache[31] = createElementVNode("span", null, "该期暂无分组分析行", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "btn btn--ghost",
                    onClick: openExamPicker
                  }, "换一场")
                ]))
              : createCommentVNode("", true),
        withDirectives(createElementVNode("div", {
          ref_key: "chartEl",
          ref: chartEl,
          class: "chart"
        }, null, 512), [
          [vShow, !(bandLoading.value || bandError.value) && (bands.value.length || chartMode.value === 'group')]
        ])
      ]),
      createElementVNode("section", _hoisted_70, [
        createElementVNode("div", _hoisted_71, [
          _cache[34] || (_cache[34] = createElementVNode("span", { class: "block__title" }, "分组差异表", -1)),
          createElementVNode("span", _hoisted_72, toDisplayString(thresholdText.value), 1),
          createElementVNode("div", _hoisted_73, [
            _cache[33] || (_cache[33] = createElementVNode("span", { class: "tool__label" }, "差异阈值", -1)),
            createVNode(_component_el_slider, {
              modelValue: threshold.value,
              "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((threshold).value = $event)),
              min: 0,
              max: 10,
              step: 1,
              "show-tooltip": false,
              class: "tool__slider",
              onChange: onThresholdChange
            }, null, 8, ["modelValue"]),
            createElementVNode("span", _hoisted_74, toDisplayString(threshold.value) + " 分", 1),
            createElementVNode("button", {
              type: "button",
              class: "btn btn--ghost",
              disabled: !filteredRows.value.length,
              onClick: locateDiff
            }, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(Aim))
                ]),
                _: 1
              }),
              _cache[32] || (_cache[32] = createElementVNode("span", null, "定位差异行", -1))
            ], 8, _hoisted_75),
            createElementVNode("button", {
              type: "button",
              class: "btn btn--link",
              disabled: !activeGroupId.value,
              onClick: clearLocate
            }, "清除定位", 8, _hoisted_76),
            createVNode(_component_el_select, {
              modelValue: sortMode.value,
              "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((sortMode).value = $event)),
              size: "small",
              class: "tool__sort"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "差值降序",
                  value: "diff"
                }),
                createVNode(_component_el_option, {
                  label: "差值率降序",
                  value: "rate"
                }),
                createVNode(_component_el_option, {
                  label: "组名升序",
                  value: "name"
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ])
        ]),
        (diffLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_77, [
              createVNode(_component_el_icon, { class: "is-spin" }, {
                default: withCtx(() => [
                  createVNode(unref(Loading))
                ]),
                _: 1
              }),
              _cache[35] || (_cache[35] = createElementVNode("span", null, "加载差异表…", -1))
            ]))
          : (diffError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_78, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                createElementVNode("span", null, toDisplayString(diffError.value), 1),
                createElementVNode("button", {
                  type: "button",
                  class: "btn btn--ghost",
                  onClick: loadDiff
                }, "重试")
              ]))
            : (!filteredRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_79, [
                  createElementVNode("span", null, toDisplayString(diffRows.value.length ? '当前阈值下无差异行' : '两期暂无分组分析行'), 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "btn btn--ghost",
                    onClick: _cache[6] || (_cache[6] = $event => (threshold.value = 0))
                  }, "阈值归零")
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  createVNode(_component_el_table, {
                    ref_key: "tableRef",
                    ref: tableRef,
                    data: pagedRows.value,
                    size: "small",
                    class: "diff__table",
                    "row-class-name": rowClass,
                    onRowClick: onRowClick
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        prop: "groupName",
                        label: "分组",
                        "min-width": "180",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        prop: "major",
                        label: "专业",
                        "min-width": "150",
                        "show-overflow-tooltip": ""
                      }),
                      createVNode(_component_el_table_column, {
                        label: '基准期 · ' + metricLabel.value,
                        width: "132",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(fmtCell(scope.row.valueA)), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: '对照期 · ' + metricLabel.value,
                        width: "132",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(fmtCell(scope.row.valueB)), 1)
                        ]),
                        _: 1
                      }, 8, ["label"]),
                      createVNode(_component_el_table_column, {
                        label: "差值",
                        width: "104",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass('tone-' + rowTone(scope.row))
                          }, toDisplayString(fmtCellDelta(scope.row.valueB, scope.row.valueA)), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "差值率",
                        width: "104",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass('tone-' + rowTone(scope.row))
                          }, toDisplayString(fmtCellRate(scope.row.diffRate)), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "组人数",
                        width: "90",
                        align: "right"
                      }, {
                        default: withCtx((scope) => [
                          createTextVNode(toDisplayString(groupSize(scope.row)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "96"
                      }, {
                        default: withCtx((scope) => [
                          createElementVNode("span", {
                            class: normalizeClass(["badge", 'badge--' + statusKey(scope.row.status)])
                          }, toDisplayString(scope.row.status), 3)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]),
                  createElementVNode("div", _hoisted_80, [
                    createElementVNode("span", _hoisted_81, toDisplayString(summaryText.value), 1),
                    createVNode(_component_el_pagination, {
                      "current-page": page.value,
                      "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((page).value = $event)),
                      "page-size": perPage,
                      total: filteredRows.value.length,
                      layout: "prev, pager, next, total",
                      small: "",
                      background: ""
                    }, null, 8, ["current-page", "total"])
                  ])
                ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: placeholder.open,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((placeholder.open) = $event)),
      title: placeholder.title,
      width: "520px",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "目标页" }, {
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
            createVNode(_component_el_descriptions_item, { label: "参数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(placeholder.params), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "状态" }, {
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
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((exportDlg.open) = $event)),
      title: "导出双期对照表",
      width: "480px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "btn btn--ghost",
          onClick: _cache[9] || (_cache[9] = $event => (exportDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          type: "button",
          class: "btn btn--primary",
          disabled: exporting.value,
          onClick: doExport
        }, toDisplayString(exporting.value ? '导出中…' : '确认导出'), 9, _hoisted_82)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "口径" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(metricLabel.value) + "（" + toDisplayString(metricCode.value) + "）", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "基准期" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(kpiA.value.examName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "对照期" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(kpiB.value.examName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "列" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportDlg.cols) + " 列（分组/专业/期A/期B/差值/差值率）", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "行" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportDlg.rows) + " 行（当前阈值 " + toDisplayString(threshold.value) + " 分）", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-1bc96207"]]);

export { Page, Page as default };
