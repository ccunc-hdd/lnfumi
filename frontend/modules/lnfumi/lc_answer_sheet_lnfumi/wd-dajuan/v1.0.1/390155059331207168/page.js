const { ref, reactive, computed, onMounted, nextTick, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, normalizeClass, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdj-page",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "wdj-top" };
const _hoisted_3 = { class: "wdj-top__ctx" };
const _hoisted_4 = { class: "wdj-opt" };
const _hoisted_5 = { class: "wdj-opt__name" };
const _hoisted_6 = { class: "wdj-opt__meta" };
const _hoisted_7 = { class: "wdj-top__ops" };
const _hoisted_8 = { class: "wdj-top__time" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "wdj-kpi" };
const _hoisted_11 = { class: "wdj-kpi__head" };
const _hoisted_12 = {
  key: 0,
  class: "wdj-preview"
};
const _hoisted_13 = { class: "wdj-kpi__grid" };
const _hoisted_14 = { class: "wdj-card__body" };
const _hoisted_15 = { class: "wdj-card__label" };
const _hoisted_16 = { class: "wdj-card__value" };
const _hoisted_17 = {
  key: 0,
  class: "wdj-card__unit"
};
const _hoisted_18 = { class: "wdj-card__hint" };
const _hoisted_19 = { class: "wdj-card__icon" };
const _hoisted_20 = {
  key: 0,
  class: "wdj-line wdj-line--error"
};
const _hoisted_21 = { class: "wdj-visual" };
const _hoisted_22 = { class: "wdj-panel wdj-panel--trend" };
const _hoisted_23 = {
  key: 0,
  class: "wdj-state wdj-state--error"
};
const _hoisted_24 = {
  key: 1,
  class: "wdj-state"
};
const _hoisted_25 = { class: "wdj-panel wdj-panel--ring" };
const _hoisted_26 = { class: "wdj-panel__head" };
const _hoisted_27 = {
  key: 0,
  class: "wdj-state wdj-state--error"
};
const _hoisted_28 = { class: "wdj-legend" };
const _hoisted_29 = ["onClick"];
const _hoisted_30 = { class: "wdj-legend__name" };
const _hoisted_31 = { class: "wdj-legend__val" };
const _hoisted_32 = { class: "wdj-panel wdj-panel--detail" };
const _hoisted_33 = { class: "wdj-det__head" };
const _hoisted_34 = { class: "wdj-chips" };
const _hoisted_35 = ["onClick"];
const _hoisted_36 = {
  key: 0,
  class: "wdj-state"
};
const _hoisted_37 = {
  key: 1,
  class: "wdj-state wdj-state--error"
};
const _hoisted_38 = {
  key: 2,
  class: "wdj-state"
};
const _hoisted_39 = { class: "wdj-expand" };
const _hoisted_40 = { class: "wdj-expand__block" };
const _hoisted_41 = { class: "wdj-expand__text" };
const _hoisted_42 = { class: "wdj-expand__block" };
const _hoisted_43 = { class: "wdj-expand__text" };
const _hoisted_44 = {
  key: 1,
  class: "wdj-tag is-disabled"
};
const _hoisted_45 = { class: "wdj-det__foot" };
const _hoisted_46 = { class: "wdj-det__sum" };
const PAGE_SIZE = 10;
const CHART_FONT = 12;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const echarts = window.__HC_ECHART__ || window.echarts;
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
  const hit = window.location.pathname.match(/\/app\/([^/]+)/);
  return hit ? hit[1] : '';
})();

const SVC = {
  scope: '/api/lc/data-service/wd_dj_scope',
  sheets: '/api/lc/data-service/wd_dj_sheets',
  kpi: '/api/lc/data-service/wd_dj_kpi',
  ring: '/api/lc/data-service/wd_dj_ring',
  details: '/api/lc/data-service/wd_dj_details',
  trend: '/api/lc/data-service/wd_dj_trend'
};
const trendRef = ref(null);
const ringRef = ref(null);
const tableRef = ref(null);
const tableWrapRef = ref(null);

const activeSheetId = ref('');
const activeTab = ref('all');
const activeSeg = ref('');
const resultFilter = ref('');
const refreshing = ref(false);
const loading = ref(false);
const seq = ref(0);

const scope = reactive({ loginName: '', userId: '', nickName: '', previewMode: 0, sheetTotal: 0, dataTime: '', error: '' });
const sheets = reactive({ rows: [], loading: false, error: '' });
const kpi = reactive({
  sheetId: '', sheetName: '', statusName: '', totalScore: 0, objectiveScore: 0, subjectiveScore: 0,
  durationSeconds: 0, startTime: '', submitTime: '', submitType: '', examName: '', sessionName: '',
  detailCount: 0, correctCount: 0, wrongCount: 0, pendingCount: 0, dataTime: '', loading: false, error: ''
});
const ring = reactive({ rows: [], loading: false, error: '' });
const details = reactive({ rows: [], total: 0, page: 1, perPage: PAGE_SIZE, loading: false, error: '' });
const trend = reactive({ rows: [], loading: false, loaded: false, error: '' });

const resultChips = [
  { value: '', label: '全部' },
  { value: 'right', label: '只看答对' },
  { value: 'wrong', label: '只看答错' }
];

const scoreBalanced = computed(() => {
  if (!kpi.sheetId) return true;
  return Math.abs((Number(kpi.objectiveScore) || 0) + (Number(kpi.subjectiveScore) || 0) - (Number(kpi.totalScore) || 0)) < 0.05;
});

const kpiCards = computed(() => [
  {
    key: 'total', label: '总分', value: fmtScore(kpi.totalScore), unit: '分', cls: 'total',
    icon: 'fa-award', hint: kpi.statusName ? kpi.statusName + ' · ' + (kpi.examName || '未关联考试') : '等待答卷'
  },
  {
    key: 'objective', label: '客观分', value: fmtScore(kpi.objectiveScore), unit: '分', cls: 'objective',
    icon: 'fa-list-check', hint: '取自答卷客观题得分列'
  },
  {
    key: 'subjective', label: '主观分', value: fmtScore(kpi.subjectiveScore), unit: '分', cls: 'subjective',
    icon: 'fa-pen-nib', hint: '取自答卷主观题得分列'
  },
  {
    key: 'duration', label: '考试用时', value: durationText(kpi.durationSeconds), unit: '', cls: 'duration',
    icon: 'fa-clock', hint: kpi.submitTime ? '交卷 ' + kpi.submitTime : '未交卷，按当前时刻计'
  }
]);

async function callService(url, body) {
  const res = await request({
    url,
    method: 'post',
    data: body || {},
    headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
  });
  if (!res || res.code !== 200) {
    throw new Error((res && (res.msg || res.message)) || '数据服务调用失败');
  }
  return res.data;
}

function toRows(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = data && Array.isArray(data.rows) ? data.rows : [];
  const total = Number(data && data.total != null ? data.total : rows.length) || 0;
  return { rows, total };
}

function fmtScore(value) {
  if (value == null || value === '') return '未评分';
  const num = Number(value);
  if (!Number.isFinite(num)) return '未评分';
  return num % 1 === 0 ? String(num) : num.toFixed(1);
}

function scoreText(row) {
  if (!row.markStatus) return '未评分';
  return fmtScore(row.answerScore);
}

function correctText(row) {
  if (row.isCorrect === '1') return '答对';
  if (row.isCorrect === '0') return '答错';
  return '未判';
}

function durationText(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  if (!total) return '00:00';
  const minute = Math.floor(total / 60);
  const second = total % 60;
  return String(minute).padStart(2, '0') + ':' + String(second).padStart(2, '0');
}

function statusClass(name) {
  if (name === '已批阅') return 'is-right';
  if (name === '已交卷') return 'is-info';
  return 'is-disabled';
}

function markClass(name) {
  if (name === '已阅') return 'is-right';
  if (name === '待阅') return 'is-pending';
  return 'is-info';
}

async function loadScope() {
  let loginName = '';
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    loginName = user.userName || '';
  } catch (e) {
    loginName = '';
  }
  try {
    const data = toRows(await callService(SVC.scope, { loginName })).rows[0] || {};
    scope.loginName = data.loginName || loginName;
    scope.userId = data.userId ? String(data.userId) : '';
    scope.nickName = data.nickName || '';
    scope.previewMode = Number(data.previewMode) || 0;
    scope.sheetTotal = Number(data.sheetTotal) || 0;
    scope.dataTime = data.dataTime || '';
    scope.error = '';
  } catch (e) {
    scope.error = '本人身份取数失败：' + String(e.message || e);
  }
}

async function loadSheets() {
  sheets.loading = true;
  sheets.error = '';
  try {
    const data = toRows(await callService(SVC.sheets, {
      userId: scope.userId, keyword: '', page: 1, perPage: 100
    }));
    sheets.rows = data.rows;
    if (!sheets.rows.length) {
      activeSheetId.value = '';
      return;
    }
    const fromQuery = new URLSearchParams(window.location.search).get('sheet_id') || '';
    const hit = sheets.rows.find((row) => String(row.sheetId) === String(fromQuery));
    await selectSheet((hit || sheets.rows[0]).sheetId, false);
  } catch (e) {
    sheets.error = String(e.message || e);
    sheets.rows = [];
  } finally {
    sheets.loading = false;
  }
}

async function selectSheet(sheetId, resetView) {
  if (!sheetId) return;
  seq.value += 1;
  const myseq = seq.value;
  activeSheetId.value = String(sheetId);
  if (resetView !== false) {
    activeSeg.value = '';
    resultFilter.value = '';
    activeTab.value = 'all';
    details.page = 1;
  }
  kpi.loading = true;
  kpi.error = '';
  ring.rows = [];
  details.rows = [];
  details.total = 0;
  await Promise.all([loadKpi(myseq), loadRing(myseq), loadDetails(true, myseq)]);
}

async function loadKpi(myseq) {
  const token = myseq || seq.value;
  kpi.loading = true;
  kpi.error = '';
  try {
    const data = toRows(await callService(SVC.kpi, {
      sheetId: activeSheetId.value, userId: scope.userId
    })).rows[0] || {};
    if (token !== seq.value) return;
    Object.assign(kpi, {
      sheetId: data.sheetId ? String(data.sheetId) : '',
      sheetName: data.sheetName || '',
      statusName: data.statusName || '',
      totalScore: data.totalScore,
      objectiveScore: data.objectiveScore,
      subjectiveScore: data.subjectiveScore,
      durationSeconds: data.durationSeconds,
      startTime: data.startTime || '',
      submitTime: data.submitTime || '',
      submitType: data.submitType || '',
      examName: data.examName || '',
      sessionName: data.sessionName || '',
      detailCount: Number(data.detailCount) || 0,
      correctCount: Number(data.correctCount) || 0,
      wrongCount: Number(data.wrongCount) || 0,
      pendingCount: Number(data.pendingCount) || 0,
      dataTime: data.dataTime || scope.dataTime
    });
    await nextTick();
    renderRing();
  } catch (e) {
    if (token !== seq.value) return;
    kpi.error = String(e.message || e);
  } finally {
    if (token === seq.value) kpi.loading = false;
  }
}

async function loadRing(myseq) {
  const token = myseq || seq.value;
  ring.loading = true;
  ring.error = '';
  try {
    const data = toRows(await callService(SVC.ring, {
      sheetId: activeSheetId.value, userId: scope.userId
    }));
    if (token !== seq.value) return;
    ring.rows = data.rows;
    await nextTick();
    renderRing();
  } catch (e) {
    if (token !== seq.value) return;
    ring.rows = [];
    ring.error = String(e.message || e);
  } finally {
    if (token === seq.value) ring.loading = false;
  }
}

async function loadDetails(resetPage, myseq) {
  if (resetPage) details.page = 1;
  const token = myseq || seq.value;
  details.loading = true;
  details.error = '';
  try {
    const data = toRows(await callService(SVC.details, {
      sheetId: activeSheetId.value,
      result: resultFilter.value,
      userId: scope.userId,
      page: details.page,
      perPage: details.perPage
    }));
    if (token !== seq.value) return;
    details.rows = data.rows;
    details.total = data.total;
    await nextTick();
    if (tableWrapRef.value) tableWrapRef.value.scrollTop = 0;
  } catch (e) {
    if (token !== seq.value) return;
    details.error = String(e.message || e);
  } finally {
    if (token === seq.value) details.loading = false;
  }
}

async function loadTrend() {
  trend.loading = true;
  try {
    const data = toRows(await callService(SVC.trend, { userId: scope.userId, page: 1, perPage: 200 }));
    trend.rows = data.rows;
    trend.loaded = true;
    trend.error = '';
    await nextTick();
    renderTrend();
  } catch (e) {
    trend.rows = [];
    trend.loaded = true;
    trend.error = String(e.message || e);
  } finally {
    trend.loading = false;
  }
}

function onSheetChange(value) {
  selectSheet(value, true);
}

function onTabChange(name) {
  activeTab.value = name;
  resultFilter.value = name === 'wrong' ? 'wrong' : (resultFilter.value === 'wrong' ? '' : resultFilter.value);
  loadDetails(true);
}

function pickResult(value) {
  resultFilter.value = value;
  if (value === 'wrong') activeTab.value = 'wrong';
  else if (value === 'right') activeTab.value = 'all';
  else activeTab.value = 'all';
  loadDetails(true);
}

function toggleSeg(segName) {
  if (activeSeg.value === segName) {
    clearSeg();
    return;
  }
  activeSeg.value = segName;
  activeTab.value = 'all';
  resultFilter.value = segName === '答对得分' ? 'right' : 'wrong';
  loadDetails(true);
}

function clearSeg() {
  activeSeg.value = '';
  resultFilter.value = '';
  activeTab.value = 'all';
  loadDetails(true);
}

function onPage(page) {
  details.page = page;
  loadDetails(false);
}

function toggleRow(row) {
  if (tableRef.value) tableRef.value.toggleRowExpansion(row);
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    loadScope();
    await loadSheets();
    loadTrend();
  } finally {
    refreshing.value = false;
  }
}

let trendChart = null;
let ringChart = null;

function chartTheme() {
  return {
    textStyle: { fontFamily: 'inherit', fontSize: CHART_FONT, color: '#5B6B82' },
    tooltip: {
      backgroundColor: '#FFFFFF',
      borderColor: '#E3ECF7',
      borderWidth: 1,
      textStyle: { color: '#06122A', fontSize: CHART_FONT, fontFamily: 'inherit' },
      extraCssText: 'box-shadow:0 8px 24px rgba(6,18,42,.10);border-radius:8px;'
    }
  };
}

function renderTrend() {
  if (!trendRef.value) return;
  if (!trendChart) {
    trendChart = echarts.init(trendRef.value);
    trendChart.on('click', (params) => {
      const row = trend.rows[params.dataIndex];
      if (row && row.sheetId) selectSheet(row.sheetId, true);
    });
  }
  const rows = trend.rows;
  const currentIndex = rows.findIndex((row) => String(row.sheetId) === String(activeSheetId.value));
  trendChart.setOption({
    ...chartTheme(),
    grid: { left: 44, right: 18, top: 28, bottom: 32 },
    xAxis: {
      type: 'category',
      data: rows.map((row) => row.startDate || ''),
      axisLine: { lineStyle: { color: '#E3ECF7' } },
      axisLabel: { color: '#5B6B82', fontSize: 11 },
      axisTick: { show: false }
    },
    yAxis: {
      type: 'value',
      name: '总分',
      nameTextStyle: { color: '#7B8BA3', fontSize: 11 },
      splitLine: { lineStyle: { color: '#F0F5FC' } },
      axisLabel: { color: '#5B6B82', fontSize: 11 }
    },
    tooltip: {
      ...chartTheme().tooltip,
      trigger: 'axis',
      formatter: (items) => {
        const item = items && items[0];
        if (!item) return '';
        const row = rows[item.dataIndex] || {};
        return (row.sheetName || '') + '<br/>总分 ' + fmtScore(row.totalScore) + ' 分<br/>客观 ' +
          fmtScore(row.objectiveScore) + ' / 主观 ' + fmtScore(row.subjectiveScore);
      }
    },
    series: [{
      name: '总分',
      type: 'line',
      smooth: true,
      data: rows.map((row, index) => ({
        value: Number(row.totalScore) || 0,
        symbolSize: index === currentIndex ? 10 : 6,
        itemStyle: {
          color: index === currentIndex ? '#1B5FA8' : '#7FB6E8',
          borderColor: '#FFFFFF',
          borderWidth: 2
        }
      })),
      lineStyle: { width: 2.5, color: '#1B5FA8' },
      areaStyle: {
        color: {
          type: 'linear', x: 0, y: 0, x2: 0, y2: 1,
          colorStops: [{ offset: 0, color: 'rgba(127,182,232,.35)' }, { offset: 1, color: 'rgba(127,182,232,.02)' }]
        }
      }
    }]
  }, true);
}

function renderRing() {
  if (!ringRef.value) return;
  if (!ringChart) {
    ringChart = echarts.init(ringRef.value);
    ringChart.on('click', (params) => {
      if (params && params.name) toggleSeg(params.name);
    });
  }
  const rows = ring.rows;
  ringChart.setOption({
    ...chartTheme(),
    color: ['#2E9E5B', '#C24B4B'],
    title: {
      text: fmtScore(kpi.totalScore),
      subtext: '总分',
      left: 'center',
      top: '34%',
      textStyle: { fontSize: 26, fontWeight: 800, color: '#12386E' },
      subtextStyle: { fontSize: 12, color: '#7B8BA3' }
    },
    tooltip: {
      ...chartTheme().tooltip,
      trigger: 'item',
      formatter: (item) => item.name + '<br/>得分 ' + fmtScore(item.value) + ' 分（' + item.percent + '%）'
    },
    series: [{
      type: 'pie',
      radius: ['58%', '78%'],
      center: ['50%', '46%'],
      avoidLabelOverlap: true,
      label: { show: true, formatter: '{b}\n{d}%', color: '#5B6B82', fontSize: 11 },
      labelLine: { length: 8, length2: 8, lineStyle: { color: '#C8D8EE' } },
      itemStyle: { borderColor: '#FFFFFF', borderWidth: 3 },
      emphasis: { scale: true, scaleSize: 6 },
      data: rows.map((row) => ({
        name: row.segName,
        value: Number(row.score) || 0,
        selected: activeSeg.value === row.segName
      }))
    }]
  }, true);
}

function resizeCharts() {
  if (trendChart) trendChart.resize();
  if (ringChart) ringChart.resize();
}

onMounted(async () => {
  loading.value = true;
  try {
    await loadScope();
    await loadSheets();
    loadTrend();
  } finally {
    loading.value = false;
  }
  await nextTick();
  renderTrend();
  renderRing();
  window.addEventListener('resize', resizeCharts);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', resizeCharts);
  if (trendChart) {
    trendChart.dispose();
    trendChart = null;
  }
  if (ringChart) {
    ringChart.dispose();
    ringChart = null;
  }
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[3] || (_cache[3] = createElementVNode("span", { class: "wdj-top__label" }, "当前答卷", -1)),
        createVNode(_component_el_select, {
          modelValue: activeSheetId.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeSheetId).value = $event)),
          class: "wdj-top__select",
          filterable: "",
          disabled: sheets.loading || !sheets.rows.length,
          placeholder: "选择要回看的答卷",
          onChange: onSheetChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(sheets.rows, (row) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: row.sheetId,
                label: row.sheetName,
                value: row.sheetId
              }, {
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_4, [
                    createElementVNode("span", _hoisted_5, toDisplayString(row.sheetName), 1),
                    createElementVNode("span", _hoisted_6, toDisplayString(row.statusName) + " · " + toDisplayString(fmtScore(row.totalScore)) + " 分", 1)
                  ])
                ]),
                _: 2
              }, 1032, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createElementVNode("span", {
          class: normalizeClass(["wdj-tag", statusClass(kpi.statusName)])
        }, toDisplayString(kpi.statusName || '状态待取'), 3)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(scope.dataTime || '取数中'), 1),
        createElementVNode("button", {
          type: "button",
          class: "wdj-btn",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("i", {
            class: normalizeClass(["fa-solid fa-rotate", { 'is-spin': refreshing.value }])
          }, null, 2),
          _cache[4] || (_cache[4] = createTextVNode(" 刷新 ", -1))
        ], 8, _hoisted_9)
      ])
    ]),
    createElementVNode("section", _hoisted_10, [
      createElementVNode("div", _hoisted_11, [
        _cache[5] || (_cache[5] = createElementVNode("span", { class: "wdj-kpi__title" }, [
          createElementVNode("i", { class: "fa-solid fa-chart-column" }),
          createTextVNode(" 成绩概览")
        ], -1)),
        createElementVNode("span", {
          class: normalizeClass(["wdj-kpi__check", { 'is-bad': !scoreBalanced.value }])
        }, [
          createElementVNode("i", {
            class: normalizeClass(["fa-solid", scoreBalanced.value ? 'fa-circle-check' : 'fa-triangle-exclamation'])
          }, null, 2),
          createTextVNode(" 客观分 " + toDisplayString(fmtScore(kpi.objectiveScore)) + " ＋ 主观分 " + toDisplayString(fmtScore(kpi.subjectiveScore)) + " ＝ 总分 " + toDisplayString(fmtScore(kpi.totalScore)), 1)
        ], 2),
        (scope.previewMode === 1)
          ? (openBlock(), createElementBlock("span", _hoisted_12, "未绑定学号·预览模式"))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_13, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: card.key,
            class: normalizeClass(["wdj-card", 'is-' + card.cls])
          }, [
            createElementVNode("div", _hoisted_14, [
              createElementVNode("div", _hoisted_15, toDisplayString(card.label), 1),
              createElementVNode("div", _hoisted_16, [
                createTextVNode(toDisplayString(card.value), 1),
                (card.unit)
                  ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(card.unit), 1))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("div", _hoisted_18, toDisplayString(card.hint), 1)
            ]),
            createElementVNode("span", _hoisted_19, [
              createElementVNode("i", {
                class: normalizeClass(["fa-solid", card.icon])
              }, null, 2)
            ])
          ], 2))
        }), 128))
      ]),
      (kpi.error)
        ? (openBlock(), createElementBlock("div", _hoisted_20, [
            _cache[6] || (_cache[6] = createTextVNode(" 成绩概览取数失败 ", -1)),
            createElementVNode("button", {
              type: "button",
              class: "wdj-link",
              onClick: loadKpi
            }, "重试")
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("section", _hoisted_21, [
      createElementVNode("div", _hoisted_22, [
        _cache[8] || (_cache[8] = createElementVNode("div", { class: "wdj-panel__head" }, [
          createElementVNode("span", { class: "wdj-panel__title" }, [
            createElementVNode("i", { class: "fa-solid fa-chart-line" }),
            createTextVNode(" 我的总分走势")
          ]),
          createElementVNode("span", { class: "wdj-panel__hint" }, "点折线节点回看该场答卷")
        ], -1)),
        (trend.error)
          ? (openBlock(), createElementBlock("div", _hoisted_23, [
              _cache[7] || (_cache[7] = createTextVNode(" 走势取数失败 ", -1)),
              createElementVNode("button", {
                type: "button",
                class: "wdj-link",
                onClick: loadTrend
              }, "重试")
            ]))
          : (trend.loaded && trend.rows.length < 2)
            ? (openBlock(), createElementBlock("div", _hoisted_24, " 样本不足：本人可回看的答卷少于 2 份，先看本次成绩即可 "))
            : createCommentVNode("", true),
        createElementVNode("div", {
          ref_key: "trendRef",
          ref: trendRef,
          class: normalizeClass(["wdj-chart", { 'is-muted': trend.rows.length < 2 }])
        }, null, 2)
      ]),
      createElementVNode("div", _hoisted_25, [
        createElementVNode("div", _hoisted_26, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "wdj-panel__title" }, [
            createElementVNode("i", { class: "fa-solid fa-circle-half-stroke" }),
            createTextVNode(" 得分构成")
          ], -1)),
          (activeSeg.value)
            ? (openBlock(), createElementBlock("button", {
                key: 0,
                type: "button",
                class: "wdj-link",
                onClick: clearSeg
              }, [...(_cache[9] || (_cache[9] = [
                createElementVNode("i", { class: "fa-solid fa-arrow-rotate-left" }, null, -1),
                createTextVNode(" 还原全量 ", -1)
              ]))]))
            : createCommentVNode("", true)
        ]),
        (ring.error)
          ? (openBlock(), createElementBlock("div", _hoisted_27, [
              _cache[11] || (_cache[11] = createTextVNode(" 构成取数失败 ", -1)),
              createElementVNode("button", {
                type: "button",
                class: "wdj-link",
                onClick: loadRing
              }, "重试")
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", {
          ref_key: "ringRef",
          ref: ringRef,
          class: "wdj-chart wdj-chart--ring"
        }, null, 512),
        createElementVNode("div", _hoisted_28, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(ring.rows, (seg) => {
            return (openBlock(), createElementBlock("button", {
              key: seg.segName,
              type: "button",
              class: normalizeClass(["wdj-legend__item", { 'is-active': activeSeg.value === seg.segName, 'is-right': seg.segName === '答对得分' }]),
              onClick: $event => (toggleSeg(seg.segName))
            }, [
              _cache[12] || (_cache[12] = createElementVNode("span", { class: "wdj-legend__dot" }, null, -1)),
              createElementVNode("span", _hoisted_30, toDisplayString(seg.segName), 1),
              createElementVNode("span", _hoisted_31, toDisplayString(fmtScore(seg.score)) + " 分 / " + toDisplayString(seg.cnt) + " 题", 1)
            ], 10, _hoisted_29))
          }), 128))
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_32, [
      createElementVNode("div", _hoisted_33, [
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
          class: "wdj-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: '逐题清单 ' + (kpi.detailCount || 0),
              name: "all"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '错题复盘 ' + (kpi.wrongCount || 0),
              name: "wrong"
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_34, [
          (openBlock(), createElementBlock(Fragment, null, renderList(resultChips, (chip) => {
            return createElementVNode("button", {
              key: chip.value,
              type: "button",
              class: normalizeClass(["wdj-chip", { 'is-active': resultFilter.value === chip.value }]),
              onClick: $event => (pickResult(chip.value))
            }, toDisplayString(chip.label), 11, _hoisted_35)
          }), 64))
        ])
      ]),
      createElementVNode("div", {
        ref_key: "tableWrapRef",
        ref: tableWrapRef,
        class: "wdj-det__body"
      }, [
        (details.loading && !details.rows.length)
          ? (openBlock(), createElementBlock("div", _hoisted_36, [...(_cache[13] || (_cache[13] = [
              createElementVNode("i", { class: "fa-solid fa-spinner is-spin" }, null, -1),
              createTextVNode(" 正在加载逐题明细 ", -1)
            ]))]))
          : (details.error)
            ? (openBlock(), createElementBlock("div", _hoisted_37, [
                _cache[14] || (_cache[14] = createTextVNode(" 逐题明细取数失败 ", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "wdj-link",
                  onClick: _cache[2] || (_cache[2] = $event => (loadDetails(true)))
                }, "重试")
              ]))
            : (!details.rows.length)
              ? (openBlock(), createElementBlock("div", _hoisted_38, [
                  createTextVNode(toDisplayString(activeTab.value === 'wrong' ? '该卷没有答错的题' : '该卷暂无逐题明细') + " ", 1),
                  createElementVNode("button", {
                    type: "button",
                    class: "wdj-link",
                    onClick: clearSeg
                  }, "看全部")
                ]))
              : (openBlock(), createBlock(_component_el_table, {
                  key: 3,
                  ref_key: "tableRef",
                  ref: tableRef,
                  data: details.rows,
                  "row-key": "detailId",
                  class: "wdj-table",
                  onRowClick: toggleRow
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, { type: "expand" }, {
                      default: withCtx((props) => [
                        createElementVNode("div", _hoisted_39, [
                          createElementVNode("div", _hoisted_40, [
                            _cache[15] || (_cache[15] = createElementVNode("span", { class: "wdj-expand__label" }, "作答内容", -1)),
                            createElementVNode("p", _hoisted_41, toDisplayString(props.row.answerContent || '该题没有记录作答内容'), 1)
                          ]),
                          createElementVNode("div", _hoisted_42, [
                            _cache[16] || (_cache[16] = createElementVNode("span", { class: "wdj-expand__label" }, "明细备注", -1)),
                            createElementVNode("p", _hoisted_43, toDisplayString(props.row.answerRemark || '无备注'), 1)
                          ])
                        ])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "questionNo",
                      label: "题序",
                      width: "88"
                    }, {
                      default: withCtx((scope) => [
                        createTextVNode("第 " + toDisplayString(scope.row.questionNo) + " 题", 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "answerScore",
                      label: "得分",
                      width: "104"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", {
                          class: normalizeClass(scope.row.markStatus ? 'wdj-num' : 'wdj-num is-muted')
                        }, toDisplayString(scoreText(scope.row)), 3)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "是否正确",
                      width: "112"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", {
                          class: normalizeClass(["wdj-tag", scope.row.isCorrect === '1' ? 'is-right' : 'is-wrong'])
                        }, [
                          createElementVNode("i", {
                            class: normalizeClass(["fa-solid", scope.row.isCorrect === '1' ? 'fa-circle-check' : 'fa-circle-xmark'])
                          }, null, 2),
                          createTextVNode(" " + toDisplayString(correctText(scope.row)), 1)
                        ], 2)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      prop: "answerDuration",
                      label: "单题耗时",
                      width: "112"
                    }, {
                      default: withCtx((scope) => [
                        createTextVNode(toDisplayString(durationText(scope.row.answerDuration)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "阅卷状态",
                      "min-width": "150"
                    }, {
                      default: withCtx((scope) => [
                        (scope.row.markStatus)
                          ? (openBlock(), createElementBlock("span", {
                              key: 0,
                              class: normalizeClass(["wdj-tag", markClass(scope.row.markStatus)])
                            }, toDisplayString(scope.row.markStatus), 3))
                          : (openBlock(), createElementBlock("span", _hoisted_44, [...(_cache[17] || (_cache[17] = [
                              createElementVNode("i", { class: "fa-solid fa-lock" }, null, -1),
                              createTextVNode(" 未回填阅卷状态 ", -1)
                            ]))]))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]))
      ], 512),
      createElementVNode("div", _hoisted_45, [
        createElementVNode("span", _hoisted_46, "共 " + toDisplayString(details.total) + " 条 · 每页 " + toDisplayString(details.perPage) + " 条 · 按题序升序", 1),
        createVNode(_component_el_pagination, {
          "current-page": details.page,
          "page-size": details.perPage,
          total: details.total,
          layout: "prev, pager, next",
          onCurrentChange: onPage
        }, null, 8, ["current-page", "page-size", "total"])
      ])
    ])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-8beac225"]]);

export { Page, Page as default };
