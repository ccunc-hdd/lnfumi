const { ref, computed, reactive, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, withCtx, unref, createCommentVNode, createTextVNode, normalizeStyle, withModifiers, createBlock, withKeys, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "st-fx",
  "data-page-archetype": "A1"
};
const _hoisted_2 = { class: "topbar" };
const _hoisted_3 = { class: "topbar__chips" };
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "topbar__slider" };
const _hoisted_6 = ["title"];
const _hoisted_7 = { class: "topbar__val" };
const _hoisted_8 = { class: "tip" };
const _hoisted_9 = { class: "tip__line" };
const _hoisted_10 = { class: "tip__line" };
const _hoisted_11 = { class: "topbar__meta" };
const _hoisted_12 = { class: "topbar__val" };
const _hoisted_13 = ["disabled"];
const _hoisted_14 = { class: "body" };
const _hoisted_15 = {
  key: 0,
  class: "banner state--error"
};
const _hoisted_16 = { class: "kpis" };
const _hoisted_17 = { class: "kpi__num" };
const _hoisted_18 = { class: "kpi__sub" };
const _hoisted_19 = {
  type: "button",
  class: "kpi kpi--warn"
};
const _hoisted_20 = { class: "kpi__num" };
const _hoisted_21 = { class: "kpi__bar" };
const _hoisted_22 = {
  type: "button",
  class: "kpi kpi--info"
};
const _hoisted_23 = { class: "kpi__num" };
const _hoisted_24 = { class: "kpi__sub" };
const _hoisted_25 = { class: "kpi__num" };
const _hoisted_26 = { class: "alert__side" };
const _hoisted_27 = { class: "alert__count" };
const _hoisted_28 = { class: "alert__viewport" };
const _hoisted_29 = {
  key: 0,
  class: "state state--empty"
};
const _hoisted_30 = ["onClick"];
const _hoisted_31 = { class: "alert__code" };
const _hoisted_32 = ["title"];
const _hoisted_33 = ["title"];
const _hoisted_34 = ["onClick"];
const _hoisted_35 = { class: "mid" };
const _hoisted_36 = { class: "card card--opt" };
const _hoisted_37 = { class: "card__head" };
const _hoisted_38 = { class: "card__sub" };
const _hoisted_39 = { class: "card__tools" };
const _hoisted_40 = {
  key: 0,
  class: "state state--empty"
};
const _hoisted_41 = { class: "card card--curve" };
const _hoisted_42 = { class: "card__head" };
const _hoisted_43 = { class: "card__sub" };
const _hoisted_44 = {
  key: 0,
  class: "state state--empty"
};
const _hoisted_45 = { class: "bottom" };
const _hoisted_46 = { class: "card card--heat" };
const _hoisted_47 = { class: "card__head" };
const _hoisted_48 = { class: "card__sub" };
const _hoisted_49 = { class: "card__tools" };
const _hoisted_50 = {
  key: 0,
  class: "state state--empty"
};
const _hoisted_51 = {
  key: 1,
  class: "heat__grid"
};
const _hoisted_52 = ["onClick"];
const _hoisted_53 = ["title"];
const _hoisted_54 = { class: "heat__rate" };
const _hoisted_55 = { class: "heat__meta" };
const _hoisted_56 = { class: "card card--list" };
const _hoisted_57 = { class: "card__head" };
const _hoisted_58 = { class: "card__sub" };
const _hoisted_59 = { class: "list__body" };
const _hoisted_60 = ["title"];
const _hoisted_61 = ["onClick"];
const _hoisted_62 = { class: "list__foot" };
const _hoisted_63 = { class: "fx-dialog__body" };
const _hoisted_64 = ["disabled"];
const _hoisted_65 = ["disabled"];
const QUESTION_TABLE = 'lc_question_lnfumi';
const ROW_HEIGHT = 44;
const perPage = 10;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const echarts = window.__HC_ECHART__ || window.echarts;
const { Refresh, Warning  } = window.ElementPlusIconsVue || {};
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
  kpi: '/api/lc/data-service/fx_shiti_window_kpi',
  alerts: '/api/lc/data-service/fx_shiti_alerts',
  curve: '/api/lc/data-service/fx_shiti_curve',
  heat: '/api/lc/data-service/fx_shiti_heat',
  list: '/api/lc/data-service/fx_shiti_list',
  mark: '/api/lc/data-service/fx_shiti_mark',
  exams: '/api/lc/data-service/fx_shiti_exam_options'
};
const WINDOWS = [
  { n: 1, label: '近 1 次' },
  { n: 3, label: '近 3 次' },
  { n: 5, label: '近 5 次' },
  { n: 8, label: '近 8 次' },
  { n: 0, label: '全部' }
];
const PALETTE = ['#1A5FA6', '#2E7BC4', '#6FA8DC', '#2E9E5B', '#D98A1F', '#8E7CC3', '#C0392B', '#4F9DA6'];
const winIndex = ref(2);
const windowN = computed(() => WINDOWS[winIndex.value].n);
const loading = ref(false);
const banner = ref('');
const kpi = reactive({
  examCnt: 0, questionCnt: 0, highErrorCnt: 0, highErrorRate: 0,
  avgCorrectRate: 0, knowledgeCnt: 0, dataTime: '', windowBegin: '', windowFinish: ''
});
const exams = ref([]);
const alerts = ref([]);
const curveRows = ref([]);
const heatBlocks = ref([]);
const listRows = ref([]);

const focusId = ref('');
const focusQuestion = ref(null);
const knowledgeFilter = ref('');
const qtype = ref('');
const keyword = ref('');
const highOnly = ref(false);
const sortKey = ref('rateAsc');
const page = ref(1);

const optEl = ref(null);
const curveEl = ref(null);
let optChart = null;
let curveChart = null;

const detail = reactive({ open: false, id: '', title: '', row: {} });
const markDlg = reactive({ open: false, saving: false });
const markRow = reactive({ analysisId: '', questionCode: '', examName: '', knowledgeName: '', highErrorFlag: '0' });

const questionFormPath = computed(() =>
  APP_ID ? '/app/' + APP_ID + '/dynamic/' + QUESTION_TABLE + '/form' : '/dynamic/' + QUESTION_TABLE + '/form'
);

const dataTime = computed(() => kpi.dataTime || '—');
const rangeText = computed(() => {
  if (!kpi.windowBegin) return '—';
  return kpi.windowBegin + ' ~ ' + kpi.windowFinish;
});
const examRange = computed(() => {
  const n = windowN.value;
  const list = exams.value || [];
  const picked = n === 0 ? list : list.slice(0, n);
  if (!picked.length) return '—';
  const first = picked[picked.length - 1].examName;
  const last = picked[0].examName;
  return shortName(first) + ' ~ ' + shortName(last);
});

const typeOptions = computed(() => {
  const map = {};
  curveRows.value.forEach((r) => {
    if (r.questionTypeId && !map[r.questionTypeId]) map[r.questionTypeId] = r.questionType || '未分类';
  });
  return Object.keys(map).map((id) => ({ id, name: map[id] }));
});

const currentQuestion = computed(() => focusQuestion.value || alerts.value[0] || listRows.value[0] || null);

const optionItems = computed(() => {
  const row = currentQuestion.value;
  if (!row || !row.optionDist) return [];
  const counts = { A: null, B: null, C: null, D: null };
  let m;
  const withPerson = /([ABCD])\s*(\d+)\s*人次/g;
  while ((m = withPerson.exec(row.optionDist))) counts[m[1]] = Number(m[2]);
  if (counts.A === null && counts.B === null && counts.C === null && counts.D === null) {
    const plain = /([ABCD])\s*(\d+)/g;
    while ((m = plain.exec(row.optionDist))) counts[m[1]] = Number(m[2]);
  }
  const keys = ['A', 'B', 'C', 'D'];
  if (!keys.some((k) => counts[k] !== null)) return [];
  const sum = keys.reduce((acc, k) => acc + (counts[k] || 0), 0);
  return keys.map((k) => ({
    key: k,
    cnt: counts[k] === null ? 0 : counts[k],
    missing: counts[k] === null,
    ratio: sum ? ((counts[k] || 0) / sum) * 100 : 0
  }));
});

const filteredRows = computed(() => listRows.value.filter((r) => {
  if (knowledgeFilter.value && r.knowledgeId !== knowledgeFilter.value) return false;
  if (qtype.value && r.questionTypeId !== qtype.value) return false;
  if (keyword.value && (r.knowledgeName || '').indexOf(keyword.value) < 0) return false;
  if (highOnly.value && r.highErrorFlag !== '1') return false;
  return true;
}));

const sortedRows = computed(() => {
  const rows = filteredRows.value.slice();
  if (sortKey.value === 'rateAsc') rows.sort((a, b) => num(a.correctRate) - num(b.correctRate));
  else if (sortKey.value === 'rateDesc') rows.sort((a, b) => num(b.correctRate) - num(a.correctRate));
  else if (sortKey.value === 'timeAsc') rows.sort((a, b) => String(a.analysisTime).localeCompare(String(b.analysisTime)));
  else rows.sort((a, b) => String(b.analysisTime).localeCompare(String(a.analysisTime)));
  return rows;
});

const pagedRows = computed(() => {
  const start = (page.value - 1) * perPage;
  return sortedRows.value.slice(start, start + perPage);
});

const tickIndex = ref(0);
const tickerPaused = ref(false);
let ticker = null;
const trackStyle = computed(() => ({ transform: 'translateY(-' + tickIndex.value * ROW_HEIGHT + 'px)' }));

let seq = 0;

function num(value) {
  if (value === null || value === undefined || value === '') return 0;
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}
function fmtInt(value) {
  if (value === null || value === undefined || value === '') return '0';
  return String(Math.round(num(value)));
}
function fmtRate(value) {
  if (value === null || value === undefined || value === '') return '0.0';
  return num(value).toFixed(1);
}
function barWidth(rate) {
  const v = Math.max(0, Math.min(100, num(rate)));
  return v.toFixed(1) + '%';
}
function rateTone(rate) {
  const v = num(rate);
  if (v < 40) return 'tone--bad';
  if (v < 60) return 'tone--warn';
  if (v < 80) return 'tone--mid';
  return 'tone--ok';
}
function shortName(name) {
  const text = String(name || '').replace('【测试】', '');
  const match = text.match(/《([^》]+)》([^《]*)$/);
  if (match) return match[1] + (match[2] || '').trim();
  return text.length > 18 ? text.slice(0, 18) + '…' : text;
}
function toRows(data) {
  if (Array.isArray(data)) return data;
  return (data && Array.isArray(data.rows)) ? data.rows : [];
}
async function call(url, payload) {
  const res = await request({
    url,
    method: 'post',
    data: payload || {},
    headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
  });
  if (!res || (res.code !== 200 && res.code !== 0)) {
    throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  }
  return res.data;
}

function pickWindow(index) {
  if (winIndex.value === index) return;
  winIndex.value = index;
  onWindowChange();
}
function onWindowChange() {
  page.value = 1;
  loadAll(false);
}
function toggleHighOnly() {
  highOnly.value = !highOnly.value;
  page.value = 1;
}
function onFilterChange() {
  page.value = 1;
  loadHeat();
}
function toggleBlock(block) {
  knowledgeFilter.value = knowledgeFilter.value === block.knowledgeId ? '' : block.knowledgeId;
  page.value = 1;
}
function clearFilter() {
  knowledgeFilter.value = '';
  qtype.value = '';
  keyword.value = '';
  highOnly.value = false;
  page.value = 1;
  loadHeat();
}
function onSortChange({ prop, order }) {
  if (prop !== 'correctRate') return;
  sortKey.value = order === 'descending' ? 'rateDesc' : 'rateAsc';
  page.value = 1;
}

async function loadAll(showTip) {
  const mySeq = ++seq;
  loading.value = true;
  banner.value = '';
  const payload = { windowN: windowN.value };
  try {
    const [kpiData, alertData, curveData, heatData, listData, examData] = await Promise.all([
      call(SVC.kpi, payload),
      call(SVC.alerts, payload),
      call(SVC.curve, payload),
      call(SVC.heat, Object.assign({ qtype: qtype.value, keyword: keyword.value }, payload)),
      call(SVC.list, Object.assign({ page: 1, perPage: 200 }, payload)),
      call(SVC.exams, {})
    ]);
    if (mySeq !== seq) return;
    const kpiRow = Array.isArray(kpiData) ? (kpiData[0] || {}) : (kpiData || {});
    Object.keys(kpi).forEach((key) => {
      if (kpiRow[key] !== undefined && kpiRow[key] !== null) kpi[key] = kpiRow[key];
    });
    alerts.value = toRows(alertData);
    curveRows.value = toRows(curveData);
    heatBlocks.value = toRows(heatData);
    exams.value = toRows(examData);
    const rows = toRows(listData);
    listRows.value = rows;
    if (focusId.value) {
      const still = rows.filter((r) => r.analysisId === focusId.value);
      if (still.length) focusQuestion.value = still[0];
      else {
        focusId.value = '';
        focusQuestion.value = null;
      }
    }
    if (Math.ceil(sortedRows.value.length / perPage) < page.value) page.value = 1;
    restartTicker();
    renderOption();
    renderCurve();
    if (showTip) ElMessage.success('已刷新：' + dataTime.value);
  } catch (error) {
    if (mySeq !== seq) return;
    banner.value = '时间窗取数失败：' + (error && error.message ? error.message : '未知错误') + '，请重试';
  } finally {
    if (mySeq === seq) loading.value = false;
  }
}

async function loadHeat() {
  const mySeq = ++seq;
  try {
    const data = await call(SVC.heat, { windowN: windowN.value, qtype: qtype.value, keyword: keyword.value });
    if (mySeq !== seq) return;
    heatBlocks.value = toRows(data);
  } catch (error) {
    if (mySeq !== seq) return;
    banner.value = '知识点热力取数失败：' + (error && error.message ? error.message : '未知错误');
  }
}

function restartTicker() {
  if (ticker) {
    clearInterval(ticker);
    ticker = null;
  }
  tickIndex.value = 0;
  if (alerts.value.length <= 1) return;
  ticker = setInterval(() => {
    if (tickerPaused.value) return;
    tickIndex.value = (tickIndex.value + 1) % alerts.value.length;
  }, 3000);
}

function focusAlert(row) {
  if (!row) return;
  focusId.value = row.analysisId;
  focusQuestion.value = row;
  const index = sortedRows.value.findIndex((r) => r.analysisId === row.analysisId);
  if (index >= 0) page.value = Math.floor(index / perPage) + 1;
  renderOption();
  renderCurve();
}
function clearFocus() {
  focusId.value = '';
  focusQuestion.value = null;
  renderOption();
  renderCurve();
}
function focusLowest() {
  sortKey.value = 'rateAsc';
  page.value = 1;
  const rows = sortedRows.value.slice();
  if (rows.length) focusAlert(rows[0]);
}
function askMark(row) {
  if (!row) return;
  markRow.analysisId = row.analysisId;
  markRow.questionCode = row.questionCode;
  markRow.examName = row.examName;
  markRow.knowledgeName = row.knowledgeName;
  markRow.highErrorFlag = row.highErrorFlag || '0';
  markDlg.open = true;
}
async function doMark() {
  const target = markRow.highErrorFlag === '1' ? '0' : '1';
  markDlg.saving = true;
  try {
    await call(SVC.mark, { analysisId: markRow.analysisId, flag: target });
    markDlg.open = false;
    ElMessage.success(target === '1' ? '已标记为高错题' : '已取消高错标记');
    await loadAll(false);
  } catch (error) {
    ElMessage.error('标记失败，请重试：' + (error && error.message ? error.message : '未知错误'));
  } finally {
    markDlg.saving = false;
  }
}

function renderOption() {
  const items = optionItems.value;
  if (!items.length) {
    if (optChart) {
      optChart.dispose();
      optChart = null;
    }
    return;
  }
  nextTick(() => {
    if (!optEl.value) return;
    if (!optChart) optChart = echarts.init(optEl.value);
    const max = Math.max.apply(null, items.map((it) => it.cnt));
    optChart.setOption({
      grid: { left: 6, right: 76, top: 10, bottom: 6, containLabel: true },
      tooltip: {
        trigger: 'axis',
        axisPointer: { type: 'shadow' },
        formatter: (params) => {
          const item = items[params[0].dataIndex];
          return item.key + ' 选项<br/>' + item.cnt + ' 人 · ' + item.ratio.toFixed(1) + '%';
        }
      },
      xAxis: {
        type: 'value',
        max: max > 0 ? null : 1,
        splitLine: { lineStyle: { color: '#EAF0F8' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      yAxis: {
        type: 'category',
        data: items.map((it) => it.key),
        axisLine: { show: false },
        axisTick: { show: false },
        axisLabel: { color: '#0E2C55', fontWeight: 600, fontSize: 12 }
      },
      series: [{
        type: 'bar',
        barWidth: 16,
        data: items.map((it, i) => ({
          value: it.cnt,
          itemStyle: {
            color: it.missing ? '#B9C4D4' : PALETTE[i % PALETTE.length],
            borderRadius: [0, 8, 8, 0]
          }
        })),
        label: {
          show: true,
          position: 'right',
          color: '#0E2C55',
          fontSize: 11,
          formatter: (p) => {
            const item = items[p.dataIndex];
            return item.missing ? '未提供' : item.cnt + ' 人 ' + item.ratio.toFixed(1) + '%';
          }
        }
      }]
    }, true);
  });
}

function renderCurve() {
  if (curveRows.value.length < 2) {
    if (curveChart) {
      curveChart.dispose();
      curveChart = null;
    }
    return;
  }
  nextTick(() => {
    if (!curveEl.value) return;
    if (!curveChart) {
      curveChart = echarts.init(curveEl.value);
      curveChart.on('click', (params) => {
        if (params && params.data && params.data.row) focusAlert(params.data.row);
      });
    }
    const rows = curveRows.value;
    const maxQ = rows.reduce((acc, r) => Math.max(acc, num(r.qNo)), 1);
    const examOrder = [];
    const byExam = {};
    rows.forEach((r) => {
      if (!byExam[r.examId]) {
        byExam[r.examId] = { examId: r.examId, examName: r.examName, examRank: num(r.examRank), map: {} };
        examOrder.push(r.examId);
      }
      byExam[r.examId].map[r.qNo] = r;
    });
    examOrder.sort((a, b) => byExam[a].examRank - byExam[b].examRank);
    const categories = [];
    for (let q = 1; q <= maxQ; q += 1) categories.push('第 ' + q + ' 题');
    const series = examOrder.map((examId, i) => {
      const info = byExam[examId];
      const data = [];
      for (let q = 1; q <= maxQ; q += 1) {
        const row = info.map[q];
        if (!row) {
          data.push(null);
          continue;
        }
        const isFocus = focusId.value && row.analysisId === focusId.value;
        const dim = focusId.value && !isFocus;
        data.push({
          value: num(row.correctRate),
          row,
          symbolSize: isFocus ? 11 : 6,
          itemStyle: { opacity: dim ? 0.22 : 1, borderWidth: isFocus ? 3 : 0, borderColor: '#F7FBFF' }
        });
      }
      return {
        name: shortName(info.examName),
        type: 'line',
        smooth: true,
        symbol: 'circle',
        symbolSize: 6,
        lineStyle: { width: 1.8, opacity: focusId.value ? 0.45 : 0.9 },
        itemStyle: { color: PALETTE[i % PALETTE.length] },
        emphasis: { focus: 'series' },
        data
      };
    });
    curveChart.setOption({
      grid: { left: 6, right: 12, top: 30, bottom: 4, containLabel: true },
      legend: {
        type: 'scroll',
        top: 0,
        right: 0,
        itemWidth: 10,
        itemHeight: 8,
        textStyle: { fontSize: 11, color: '#5B6B82' }
      },
      tooltip: {
        trigger: 'axis',
        formatter: (params) => {
          if (!params || !params.length) return '';
          const row = params[0].data && params[0].data.row;
          const head = row ? row.questionCode + ' · ' + shortName(row.examName) : '';
          const lines = params
            .filter((p) => p.data)
            .map((p) => p.marker + p.seriesName + '：' + Number(p.data.value).toFixed(1) + '%');
          return head + '<br/>' + lines.join('<br/>');
        }
      },
      xAxis: {
        type: 'category',
        boundaryGap: false,
        data: categories,
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { color: '#5B6B82', fontSize: 11 }
      },
      yAxis: {
        type: 'value',
        name: '正确率 %',
        nameTextStyle: { color: '#7B8BA3', fontSize: 11, align: 'left' },
        axisLabel: { color: '#5B6B82', fontSize: 11 },
        splitLine: { lineStyle: { color: '#EAF0F8' } }
      },
      series
    }, true);
  });
}

function rowClass({ row }) {
  return row && row.analysisId === focusId.value ? 'is-focus-row' : '';
}
function onResize() {
  if (optChart) optChart.resize();
  if (curveChart) curveChart.resize();
}
function refreshAll() {
  loadAll(true);
}

onMounted(() => {
  window.addEventListener('resize', onResize);
  loadAll(false);
});
onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (ticker) clearInterval(ticker);
  if (optChart) optChart.dispose();
  if (curveChart) curveChart.dispose();
});

return (_ctx, _cache) => {
  const _component_el_slider = resolveComponent("el-slider");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      _cache[16] || (_cache[16] = createElementVNode("span", { class: "topbar__label" }, "时间窗", -1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(), createElementBlock(Fragment, null, renderList(WINDOWS, (w, i) => {
          return createElementVNode("button", {
            key: w.n,
            type: "button",
            class: normalizeClass(["chip", { 'is-on': winIndex.value === i }]),
            onClick: $event => (pickWindow(i))
          }, toDisplayString(w.label), 11, _hoisted_4)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_5, [
        createVNode(_component_el_slider, {
          modelValue: winIndex.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((winIndex).value = $event)),
          min: 0,
          max: WINDOWS.length - 1,
          step: 1,
          "show-tooltip": false,
          size: "small",
          onChange: onWindowChange
        }, null, 8, ["modelValue", "max"])
      ]),
      createElementVNode("div", {
        class: "topbar__range",
        title: examRange.value
      }, [
        _cache[11] || (_cache[11] = createElementVNode("span", { class: "topbar__key" }, "窗口", -1)),
        createElementVNode("span", _hoisted_7, toDisplayString(rangeText.value), 1)
      ], 8, _hoisted_6),
      _cache[17] || (_cache[17] = createElementVNode("div", { class: "topbar__spacer" }, null, -1)),
      createVNode(_component_el_tooltip, {
        placement: "bottom",
        "show-after": 200
      }, {
        content: withCtx(() => [
          createElementVNode("div", _hoisted_8, [
            _cache[12] || (_cache[12] = createElementVNode("div", { class: "tip__title" }, "非实时 · 按分析结果汇总", -1)),
            createElementVNode("div", _hoisted_9, "数据截至：" + toDisplayString(dataTime.value), 1),
            createElementVNode("div", _hoisted_10, "窗口：" + toDisplayString(examRange.value), 1),
            _cache[13] || (_cache[13] = createElementVNode("div", { class: "tip__line" }, "指标来源：试题分析（M23）批量生成结果，刷新＝重取最近 N 次考试", -1))
          ])
        ]),
        default: withCtx(() => [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "chip chip--info" }, "非实时", -1))
        ]),
        _: 1
      }),
      createElementVNode("div", _hoisted_11, [
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "topbar__key" }, "数据截至", -1)),
        createElementVNode("span", _hoisted_12, toDisplayString(dataTime.value), 1)
      ]),
      createElementVNode("button", {
        class: "btn btn--ghost",
        type: "button",
        disabled: loading.value,
        onClick: refreshAll
      }, [
        createVNode(_component_el_icon, {
          class: normalizeClass({ 'is-spin': loading.value })
        }, {
          default: withCtx(() => [
            createVNode(unref(Refresh))
          ]),
          _: 1
        }, 8, ["class"]),
        createElementVNode("span", null, toDisplayString(loading.value ? '刷新中' : '刷新'), 1)
      ], 8, _hoisted_13)
    ]),
    createElementVNode("div", _hoisted_14, [
      (banner.value)
        ? (openBlock(), createElementBlock("div", _hoisted_15, [
            createVNode(_component_el_icon, null, {
              default: withCtx(() => [
                createVNode(unref(Warning))
              ]),
              _: 1
            }),
            createElementVNode("span", null, toDisplayString(banner.value), 1),
            createElementVNode("button", {
              type: "button",
              class: "btn btn--ghost",
              onClick: _cache[1] || (_cache[1] = $event => (loadAll(true)))
            }, "重试")
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_16, [
        createElementVNode("button", {
          type: "button",
          class: normalizeClass(["kpi kpi--bad", { 'is-on': highOnly.value }]),
          onClick: toggleHighOnly
        }, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "kpi__label" }, "高错题数", -1)),
          createElementVNode("span", _hoisted_17, [
            createTextVNode(toDisplayString(fmtInt(kpi.highErrorCnt)), 1),
            _cache[18] || (_cache[18] = createElementVNode("em", null, "题", -1))
          ]),
          createElementVNode("span", _hoisted_18, "窗内 " + toDisplayString(fmtInt(kpi.questionCnt)) + " 题中的高错数，点卡片只看高错", 1)
        ], 2),
        createElementVNode("button", _hoisted_19, [
          _cache[21] || (_cache[21] = createElementVNode("span", { class: "kpi__label" }, "高错题占比", -1)),
          createElementVNode("span", _hoisted_20, [
            createTextVNode(toDisplayString(fmtRate(kpi.highErrorRate)), 1),
            _cache[20] || (_cache[20] = createElementVNode("em", null, "%", -1))
          ]),
          createElementVNode("span", _hoisted_21, [
            createElementVNode("i", {
              style: normalizeStyle({ width: barWidth(kpi.highErrorRate) })
            }, null, 4)
          ])
        ]),
        createElementVNode("button", _hoisted_22, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "kpi__label" }, "覆盖场次 / 题数", -1)),
          createElementVNode("span", _hoisted_23, [
            createTextVNode(toDisplayString(fmtInt(kpi.examCnt)), 1),
            _cache[22] || (_cache[22] = createElementVNode("em", null, "场", -1)),
            createTextVNode(" · " + toDisplayString(fmtInt(kpi.questionCnt)), 1),
            _cache[23] || (_cache[23] = createElementVNode("em", null, "题", -1))
          ]),
          createElementVNode("span", _hoisted_24, "窗内参与分析的知识点 " + toDisplayString(fmtInt(kpi.knowledgeCnt)) + " 个", 1)
        ]),
        createElementVNode("button", {
          type: "button",
          class: "kpi kpi--ok",
          onClick: focusLowest
        }, [
          _cache[26] || (_cache[26] = createElementVNode("span", { class: "kpi__label" }, "平均正确率", -1)),
          createElementVNode("span", _hoisted_25, [
            createTextVNode(toDisplayString(fmtRate(kpi.avgCorrectRate)), 1),
            _cache[25] || (_cache[25] = createElementVNode("em", null, "%", -1))
          ]),
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "kpi__sub" }, "点卡片按正确率升序并聚焦最低分题", -1))
        ])
      ]),
      createElementVNode("section", {
        class: "alert",
        onMouseenter: _cache[3] || (_cache[3] = $event => (tickerPaused.value = true)),
        onMouseleave: _cache[4] || (_cache[4] = $event => (tickerPaused.value = false))
      }, [
        createElementVNode("div", _hoisted_26, [
          createElementVNode("span", _hoisted_27, toDisplayString(alerts.value.length), 1),
          _cache[28] || (_cache[28] = createElementVNode("span", { class: "alert__unit" }, "条高错", -1))
        ]),
        createElementVNode("div", _hoisted_28, [
          (!alerts.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_29, [
                _cache[29] || (_cache[29] = createElementVNode("span", null, "当前时间窗内没有高错题", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "btn btn--link",
                  onClick: _cache[2] || (_cache[2] = $event => (pickWindow(WINDOWS.length - 1)))
                }, "改用全部考试")
              ]))
            : (openBlock(), createElementBlock("div", {
                key: 1,
                class: "alert__track",
                style: normalizeStyle(trackStyle.value)
              }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(alerts.value, (a) => {
                  return (openBlock(), createElementBlock("div", {
                    key: a.analysisId,
                    class: normalizeClass(["alert__row", { 'is-focus': focusId.value === a.analysisId }]),
                    onClick: $event => (focusAlert(a))
                  }, [
                    createElementVNode("span", {
                      class: normalizeClass(["alert__rate", rateTone(a.correctRate)])
                    }, toDisplayString(fmtRate(a.correctRate)) + "%", 3),
                    createElementVNode("span", _hoisted_31, toDisplayString(a.questionCode), 1),
                    createElementVNode("span", {
                      class: "alert__exam",
                      title: a.examName
                    }, toDisplayString(shortName(a.examName)), 9, _hoisted_32),
                    createElementVNode("span", {
                      class: "alert__kp",
                      title: a.knowledgeName
                    }, toDisplayString(a.knowledgeName), 9, _hoisted_33),
                    createElementVNode("span", {
                      class: normalizeClass(["badge", a.highErrorFlag === '1' ? 'badge--bad' : 'badge--ok'])
                    }, toDisplayString(a.highErrorFlag === '1' ? '高错' : '正常'), 3),
                    createElementVNode("button", {
                      type: "button",
                      class: "btn btn--link",
                      onClick: withModifiers($event => (askMark(a)), ["stop"])
                    }, toDisplayString(a.highErrorFlag === '1' ? '取消标记' : '标记'), 9, _hoisted_34)
                  ], 10, _hoisted_30))
                }), 128))
              ], 4))
        ]),
        createElementVNode("button", {
          type: "button",
          class: "btn btn--ghost",
          onClick: toggleHighOnly
        }, "全部告警")
      ], 32),
      createElementVNode("section", _hoisted_35, [
        createElementVNode("div", _hoisted_36, [
          createElementVNode("header", _hoisted_37, [
            _cache[30] || (_cache[30] = createElementVNode("span", { class: "card__title" }, "选项分布", -1)),
            createElementVNode("span", _hoisted_38, toDisplayString(currentQuestion.value ? currentQuestion.value.questionCode : '—') + " · 参考 " + toDisplayString(fmtInt(currentQuestion.value && currentQuestion.value.answerCount)) + " 人 ", 1),
            createElementVNode("div", _hoisted_39, [
              (focusId.value)
                ? (openBlock(), createElementBlock("button", {
                    key: 0,
                    type: "button",
                    class: "btn btn--link",
                    onClick: clearFocus
                  }, "清除聚焦"))
                : createCommentVNode("", true)
            ])
          ]),
          (!optionItems.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [...(_cache[31] || (_cache[31] = [
                createElementVNode("span", null, "该题未提供可解析的选项分布", -1)
              ]))]))
            : (openBlock(), createElementBlock("div", {
                key: 1,
                ref_key: "optEl",
                ref: optEl,
                class: "chart"
              }, null, 512))
        ]),
        createElementVNode("div", _hoisted_41, [
          createElementVNode("header", _hoisted_42, [
            _cache[32] || (_cache[32] = createElementVNode("span", { class: "card__title" }, "正确率曲线", -1)),
            createElementVNode("span", _hoisted_43, toDisplayString(curveRows.value.length ? '窗内 ' + curveRows.value.length + ' 点 · 每场 1 条 · x=场内题序' : '无数据'), 1)
          ]),
          (curveRows.value.length < 2)
            ? (openBlock(), createElementBlock("div", _hoisted_44, [...(_cache[33] || (_cache[33] = [
                createElementVNode("span", null, "窗内题量不足，无法成线", -1)
              ]))]))
            : (openBlock(), createElementBlock("div", {
                key: 1,
                ref_key: "curveEl",
                ref: curveEl,
                class: "chart"
              }, null, 512))
        ])
      ]),
      createElementVNode("section", _hoisted_45, [
        createElementVNode("div", _hoisted_46, [
          createElementVNode("header", _hoisted_47, [
            _cache[34] || (_cache[34] = createElementVNode("span", { class: "card__title" }, "知识点热力", -1)),
            createElementVNode("span", _hoisted_48, toDisplayString(heatBlocks.value.length) + " 块 · 颜色＝平均正确率档", 1),
            createElementVNode("div", _hoisted_49, [
              createVNode(_component_el_select, {
                modelValue: qtype.value,
                "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((qtype).value = $event)),
                clearable: "",
                size: "small",
                placeholder: "全部题型",
                class: "heat__select",
                onChange: onFilterChange
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(typeOptions.value, (t) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: t.id,
                      label: t.name,
                      value: t.id
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue"]),
              createVNode(_component_el_input, {
                modelValue: keyword.value,
                "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((keyword).value = $event)),
                size: "small",
                clearable: "",
                placeholder: "知识点关键字",
                class: "heat__kw",
                onKeyup: withKeys(onFilterChange, ["enter"]),
                onClear: onFilterChange
              }, null, 8, ["modelValue"]),
              createElementVNode("button", {
                type: "button",
                class: "btn btn--link",
                onClick: clearFilter
              }, "清除筛选")
            ])
          ]),
          (!heatBlocks.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_50, [
                _cache[35] || (_cache[35] = createElementVNode("span", null, "没有匹配的知识点", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "btn btn--link",
                  onClick: clearFilter
                }, "清除筛选")
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_51, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(heatBlocks.value, (b) => {
                  return (openBlock(), createElementBlock("button", {
                    key: b.knowledgeId,
                    type: "button",
                    class: normalizeClass(["heat__block", ['heat__block--' + b.bandKey, { 'is-on': knowledgeFilter.value === b.knowledgeId }]]),
                    onClick: $event => (toggleBlock(b))
                  }, [
                    createElementVNode("span", {
                      class: "heat__name",
                      title: b.knowledgeName
                    }, toDisplayString(b.knowledgeName), 9, _hoisted_53),
                    createElementVNode("span", _hoisted_54, toDisplayString(fmtRate(b.avgCorrectRate)) + "%", 1),
                    createElementVNode("span", _hoisted_55, toDisplayString(fmtInt(b.questionCnt)) + " 题 · 高错 " + toDisplayString(fmtInt(b.highErrorCnt)), 1)
                  ], 10, _hoisted_52))
                }), 128))
              ]))
        ]),
        createElementVNode("div", _hoisted_56, [
          createElementVNode("header", _hoisted_57, [
            _cache[36] || (_cache[36] = createElementVNode("span", { class: "card__title" }, "处置清单", -1)),
            createElementVNode("span", _hoisted_58, toDisplayString(sortedRows.value.length) + " 行 · 每页 " + toDisplayString(perPage) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_59, [
            createVNode(_component_el_table, {
              data: pagedRows.value,
              size: "small",
              height: "100%",
              "row-class-name": rowClass,
              "empty-text": "当前筛选下没有题目",
              onRowClick: focusAlert,
              onSortChange: onSortChange
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "questionCode",
                  label: "题号",
                  width: "92"
                }),
                createVNode(_component_el_table_column, {
                  label: "考试",
                  "min-width": "150"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      title: row.examName
                    }, toDisplayString(shortName(row.examName)), 9, _hoisted_60)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  prop: "questionType",
                  label: "题型",
                  width: "70"
                }),
                createVNode(_component_el_table_column, {
                  prop: "difficulty",
                  label: "难度",
                  width: "62"
                }),
                createVNode(_component_el_table_column, {
                  prop: "knowledgeName",
                  label: "知识点",
                  "min-width": "120",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "correctRate",
                  label: "正确率",
                  width: "96",
                  sortable: "custom"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(rateTone(row.correctRate))
                    }, toDisplayString(fmtRate(row.correctRate)) + "%", 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  prop: "answerCount",
                  label: "参考人数",
                  width: "88"
                }),
                createVNode(_component_el_table_column, {
                  label: "状态",
                  width: "76"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("span", {
                      class: normalizeClass(["badge", row.highErrorFlag === '1' ? 'badge--bad' : 'badge--ok'])
                    }, toDisplayString(row.highErrorFlag === '1' ? '高错' : '正常'), 3)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "操作",
                  width: "92"
                }, {
                  default: withCtx(({ row }) => [
                    createElementVNode("button", {
                      type: "button",
                      class: "btn btn--link",
                      onClick: withModifiers($event => (askMark(row)), ["stop"])
                    }, toDisplayString(row.highErrorFlag === '1' ? '取消标记' : '标记高错'), 9, _hoisted_61)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])
          ]),
          createElementVNode("div", _hoisted_62, [
            createVNode(_component_el_pagination, {
              "current-page": page.value,
              "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((page).value = $event)),
              "page-size": perPage,
              total: sortedRows.value.length,
              layout: "total, prev, pager, next",
              small: ""
            }, null, 8, ["current-page", "total"])
          ])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: detail.open,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((detail.open) = $event)),
      title: detail.title,
      width: "82%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "fx-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_63, [
          createVNode(_component_el_descriptions, {
            column: 3,
            border: "",
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "题号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detail.row.questionCode || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "考试" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(shortName(detail.row.examName) || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "知识点" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detail.row.knowledgeName || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "正确率" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(fmtRate(detail.row.correctRate)) + "%", 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "参考人数" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(fmtInt(detail.row.answerCount)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "平均得分" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detail.row.avgScore == null ? '—' : detail.row.avgScore), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          _cache[37] || (_cache[37] = createElementVNode("p", { class: "fx-dialog__note" }, "下方为平台生成的题目表单（只读），字段校验与字典翻译由生成页负责。", -1)),
          (detail.open)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: questionFormPath.value,
                mode: "view",
                id: detail.id
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: markDlg.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((markDlg.open) = $event)),
      title: "确认标记高错题",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      class: "fx-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "btn btn--ghost",
          disabled: markDlg.saving,
          onClick: _cache[9] || (_cache[9] = $event => (markDlg.open = false))
        }, "取消", 8, _hoisted_64),
        createElementVNode("button", {
          type: "button",
          class: "btn btn--primary",
          disabled: markDlg.saving,
          onClick: doMark
        }, toDisplayString(markDlg.saving ? '写入中' : '确认'), 9, _hoisted_65)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "题号" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(markRow.questionCode || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "考试" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(markRow.examName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "知识点" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(markRow.knowledgeName || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(markRow.highErrorFlag === '1' ? '高错题' : '正常题'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "变更后" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(markRow.highErrorFlag === '1' ? '取消高错标记（正常题）' : '标记为高错题'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[38] || (_cache[38] = createElementVNode("p", { class: "fx-dialog__note" }, "仅写入试题分析记录的「是否高错题」与更新时间，不改正确率、选项分布与关联关系。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-459d2112"]]);

export { Page, Page as default };
