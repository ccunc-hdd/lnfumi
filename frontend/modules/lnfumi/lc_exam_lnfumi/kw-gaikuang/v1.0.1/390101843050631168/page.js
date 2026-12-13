const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, toDisplayString, normalizeClass, createTextVNode, Fragment, renderList, createCommentVNode, withCtx, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "gkg-page",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "gkg-top" };
const _hoisted_3 = { class: "gkg-top__win" };
const _hoisted_4 = { class: "gkg-top__meta" };
const _hoisted_5 = { class: "gkg-top__time" };
const _hoisted_6 = { class: "gkg-top__hint" };
const _hoisted_7 = { class: "gkg-top__act" };
const _hoisted_8 = ["disabled"];
const _hoisted_9 = { class: "gkg-kpi" };
const _hoisted_10 = { class: "gkg-kpi__label" };
const _hoisted_11 = { class: "gkg-kpi__num" };
const _hoisted_12 = { class: "gkg-kpi__unit" };
const _hoisted_13 = { class: "gkg-kpi__foot" };
const _hoisted_14 = {
  key: 0,
  class: "gkg-state gkg-state--error gkg-state--inline"
};
const _hoisted_15 = {
  key: 1,
  class: "gkg-filters"
};
const _hoisted_16 = ["title", "onClick"];
const _hoisted_17 = { class: "gkg-filters__hint" };
const _hoisted_18 = { class: "gkg-card" };
const _hoisted_19 = { class: "gkg-card__head" };
const _hoisted_20 = { class: "gkg-card__sub" };
const _hoisted_21 = { class: "gkg-card__total" };
const _hoisted_22 = { class: "gkg-card__body" };
const _hoisted_23 = {
  key: 0,
  class: "gkg-mask"
};
const _hoisted_24 = {
  key: 1,
  class: "gkg-mask gkg-state gkg-state--error"
};
const _hoisted_25 = { class: "gkg-duo" };
const _hoisted_26 = { class: "gkg-card" };
const _hoisted_27 = { class: "gkg-card__head" };
const _hoisted_28 = { class: "gkg-card__total" };
const _hoisted_29 = { class: "gkg-card__body" };
const _hoisted_30 = {
  key: 0,
  class: "gkg-mask"
};
const _hoisted_31 = {
  key: 1,
  class: "gkg-mask gkg-state gkg-state--error"
};
const _hoisted_32 = { class: "gkg-card" };
const _hoisted_33 = { class: "gkg-card__head" };
const _hoisted_34 = { class: "gkg-card__total" };
const _hoisted_35 = { class: "gkg-card__body" };
const _hoisted_36 = {
  key: 0,
  class: "gkg-mask"
};
const _hoisted_37 = {
  key: 1,
  class: "gkg-mask gkg-state gkg-state--error"
};
const _hoisted_38 = { class: "gkg-card__head" };
const _hoisted_39 = { class: "gkg-card__total" };
const _hoisted_40 = { class: "gkg-card__body" };
const _hoisted_41 = {
  key: 0,
  class: "gkg-mask"
};
const _hoisted_42 = {
  key: 1,
  class: "gkg-mask gkg-state gkg-state--error"
};
const _hoisted_43 = { class: "gkg-card" };
const _hoisted_44 = { class: "gkg-card__head" };
const _hoisted_45 = { class: "gkg-card__total" };
const _hoisted_46 = { class: "gkg-card__body gkg-card__body--table" };
const _hoisted_47 = { class: "gkg-overdue" };
const _hoisted_48 = {
  key: 0,
  class: "gkg-state gkg-state--error gkg-state--inline"
};
const _hoisted_49 = { class: "gkg-pager" };
const _hoisted_50 = { class: "gkg-drill__bar" };
const _hoisted_51 = { class: "gkg-drill__cap" };
const _hoisted_52 = { class: "gkg-drill__sub" };
const _hoisted_53 = { class: "gkg-state gkg-state--empty" };
const _hoisted_54 = {
  key: 0,
  class: "gkg-state gkg-state--loading"
};
const _hoisted_55 = {
  key: 1,
  class: "gkg-state gkg-state--error"
};
const _hoisted_56 = { class: "gkg-pager" };
const WORKBENCH = '/dynamic/lc_exam_lnfumi/jw-kaowu-gzt';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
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


const router = useRouter();

const APP_ID = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__;
  const seg = (window.location.pathname || '').split('/').filter(Boolean);
  const idx = seg.indexOf('app');
  return idx >= 0 && seg[idx + 1] ? seg[idx + 1] : '';
})();

const SVC = {
  kpi: '/api/lc/data-service/kw_gk_kpi',
  trend: '/api/lc/data-service/kw_gk_trend',
  status: '/api/lc/data-service/kw_gk_status',
  scope: '/api/lc/data-service/kw_gk_scope',
  heat: '/api/lc/data-service/kw_gk_heat',
  anomaly: '/api/lc/data-service/kw_gk_anomaly',
  drill: '/api/lc/data-service/kw_gk_exam_drill'
};

const SLOTS = ['早间 06-10', '午间 11-15', '傍晚 16-20', '夜间 21-05'];
const STATUS_COLOR = {
  待编排: '#5B6B82',
  待发布: '#D98A1F',
  进行中: '#1B5FA8',
  已结束: '#2E9E5B',
  已归档: '#B9C4D4'
};
const SCOPE_COLOR = ['#1B5FA8', '#4E8FD4', '#7FB6E8'];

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

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function statusColor(name) {
  return STATUS_COLOR[name] || '#7FB6E8';
}

function statusTone(name) {
  if (name === '进行中') return 'running';
  if (name === '未开始') return 'idle';
  if (name === '已结束') return 'done';
  return 'warn';
}

const dateStart = ref('2026-06-01');
const dateEnd = ref('2027-01-31');
const lastGood = reactive({ start: '2026-06-01', end: '2027-01-31' });
const dataTime = ref('');
const refreshing = ref(false);
const bodyRef = ref(null);
const trendRef = ref(null);
const statusRef = ref(null);
const scopeRef = ref(null);
const heatRef = ref(null);
const heatFull = ref(false);

const kpi = reactive({ examCnt: 0, sessionCnt: 0, candidateCnt: 0, pendingCnt: 0, anomalyCnt: 0, loading: false, error: '' });
const trend = reactive({ rows: [], loading: false, error: '' });
const status = reactive({ rows: [], total: 0, loading: false, error: '' });
const scope = reactive({ rows: [], total: 0, loading: false, error: '' });
const heat = reactive({ rows: [], max: 1, loading: false, error: '' });
const anomaly = reactive({ rows: [], total: 0, page: 1, perPage: 10, loading: false, error: '' });
const drill = reactive({
  open: false,
  statusId: '',
  statusName: '',
  rows: [],
  total: 0,
  page: 1,
  perPage: 10,
  loading: false,
  error: ''
});

const statusFilter = ref({ id: '', name: '' });
const scopeFilter = ref('');
const heatFilter = reactive({ month: '', slot: '' });

const monthList = computed(() => {
  const out = [];
  const s = String(dateStart.value || '').split('-');
  const e = String(dateEnd.value || '').split('-');
  if (s.length < 2 || e.length < 2) return out;
  let y = Number(s[0]);
  let m = Number(s[1]);
  const ey = Number(e[0]);
  const em = Number(e[1]);
  if (!y || !m || !ey || !em) return out;
  let guard = 0;
  while ((y < ey || (y === ey && m <= em)) && guard < 36) {
    out.push(y + '-' + String(m).padStart(2, '0'));
    m += 1;
    if (m > 12) {
      m = 1;
      y += 1;
    }
    guard += 1;
  }
  return out;
});

const windowText = computed(() => (dateStart.value || '') + ' 至 ' + (dateEnd.value || ''));

const kpiCards = computed(() => [
  { key: 'exam', label: '考试', value: kpi.examCnt, unit: '个', foot: '考期内开考', tone: 'primary' },
  { key: 'session', label: '场次', value: kpi.sessionCnt, unit: '场', foot: '窗口内开始', tone: 'blue' },
  { key: 'candidate', label: '名单', value: kpi.candidateCnt, unit: '人', foot: '挂窗口内场次', tone: 'green' },
  { key: 'pending', label: '待发布', value: kpi.pendingCnt, unit: '个', foot: '状态为待发布', tone: 'warn' }
]);

const trendTotal = computed(() => trend.rows.reduce((sum, row) => sum + num(row.cnt), 0));
const scopeTotal = computed(() => scope.rows.reduce((sum, row) => sum + num(row.cnt), 0));
const heatTotal = computed(() => heat.rows.reduce((sum, row) => sum + num(row.cnt), 0));
const statusTotal = computed(() => {
  const sum = status.rows.reduce((acc, row) => acc + num(row.cnt), 0);
  return sum || status.total;
});

const trendSub = computed(() => {
  if (scopeFilter.value) return '按月统计；范围「' + scopeFilter.value + '」下只含已挂考试的场次';
  return '按月统计考期内开始的全部场次';
});

const drillHint = computed(() => {
  const parts = [];
  if (scopeFilter.value) parts.push('范围 ' + scopeFilter.value);
  if (heatFilter.month) parts.push(heatFilter.month + ' · ' + heatFilter.slot);
  const suffix = parts.length ? '（叠加 ' + parts.join('、') + '）' : '（全部考期）';
  return '共 ' + drill.total + ' 个考试' + suffix;
});

const filterChips = computed(() => {
  const chips = [];
  if (statusFilter.value.id) chips.push({ key: 'status', label: '状态：' + statusFilter.value.name });
  if (scopeFilter.value) chips.push({ key: 'scope', label: '范围：' + scopeFilter.value });
  if (heatFilter.month) chips.push({ key: 'heat', label: '时段：' + heatFilter.month + ' · ' + heatFilter.slot });
  return chips;
});

const filterHint = computed(() => {
  if (!filterChips.value.length) return '';
  return '趋势、异常清单与下钻清单按上述条件收窄；KPI 与结构图仍按考期口径';
});

/* ---------- 图表实例管理 ---------- */
const charts = {};

function getChart(key, el) {
  if (!el) return null;
  let chart = charts[key];
  if (!chart || chart.isDisposed()) {
    chart = echarts.init(el);
    charts[key] = chart;
    bindChartEvents(key, chart);
  }
  return chart;
}

function bindChartEvents(key, chart) {
  chart.off('click');
  chart.on('click', (params) => {
    if (key === 'status') onStatusClick(params);
    else if (key === 'scope') onScopeClick(params);
    else if (key === 'heat') onHeatClick(params);
  });
}

function renderTrend() {
  const el = trendRef.value;
  if (!el) return;
  const chart = getChart('trend', el);
  const months = monthList.value;
  const map = {};
  trend.rows.forEach((row) => {
    map[row.month] = num(row.cnt);
  });
  const counts = months.map((m) => map[m] || 0);
  const total = counts.reduce((a, b) => a + b, 0);
  let acc = 0;
  const pct = counts.map((c) => {
    acc += c;
    return total ? Math.round((acc * 1000) / total) / 10 : 0;
  });
  chart.setOption(
    {
      grid: { left: 8, right: 12, top: 26, bottom: 30, containLabel: true },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      legend: { bottom: 0, left: 'center', icon: 'circle', itemWidth: 8, itemHeight: 8, textStyle: { fontSize: 12, color: '#5B6B82' } },
      xAxis: {
        type: 'category',
        data: months,
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { fontSize: 11, color: '#7B8BA3' }
      },
      yAxis: [
        {
          type: 'value',
          name: '场次',
          nameTextStyle: { fontSize: 11, color: '#7B8BA3' },
          axisLabel: { fontSize: 11, color: '#7B8BA3' },
          splitLine: { lineStyle: { color: '#EEF3FB' } }
        },
        {
          type: 'value',
          name: '累计%',
          max: 100,
          nameTextStyle: { fontSize: 11, color: '#7B8BA3' },
          axisLabel: { fontSize: 11, color: '#7B8BA3', formatter: '{value}%' },
          splitLine: { show: false }
        }
      ],
      series: [
        {
          name: '当月场次',
          type: 'bar',
          barWidth: 22,
          itemStyle: {
            borderRadius: [6, 6, 0, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: '#7FB6E8' },
              { offset: 1, color: '#1B5FA8' }
            ])
          },
          label: { show: true, position: 'top', fontSize: 11, color: '#12386E' },
          data: counts
        },
        {
          name: '累计占比',
          type: 'line',
          yAxisIndex: 1,
          smooth: true,
          symbol: 'circle',
          symbolSize: 6,
          lineStyle: { width: 2, color: '#D98A1F' },
          itemStyle: { color: '#D98A1F' },
          data: pct
        }
      ]
    },
    true
  );
}

function renderStatus() {
  const el = statusRef.value;
  if (!el) return;
  const chart = getChart('status', el);
  const rows = status.rows.slice().sort((a, b) => num(a.sortNo) - num(b.sortNo));
  const total = rows.reduce((sum, row) => sum + num(row.cnt), 0);
  const data = rows.map((row) => {
    const selected = String(statusFilter.value.id) === String(row.statusId);
    return {
      name: row.statusName,
      value: num(row.cnt),
      itemStyle: {
        color: statusColor(row.statusName),
        borderColor: selected ? '#12386E' : '#FFFFFF',
        borderWidth: selected ? 3 : 2
      }
    };
  });
  chart.setOption(
    {
      tooltip: { trigger: 'item', formatter: '{b}：{c} 场（{d}%）' },
      legend: { bottom: 0, icon: 'circle', itemWidth: 8, itemHeight: 8, textStyle: { fontSize: 12, color: '#5B6B82' } },
      graphic: [
        {
          type: 'text',
          left: 'center',
          top: '34%',
          style: { text: String(total), fill: '#12386E', fontSize: 24, fontWeight: 800, textAlign: 'center' }
        },
        {
          type: 'text',
          left: 'center',
          top: '45%',
          style: { text: '考试合计', fill: '#7B8BA3', fontSize: 12, textAlign: 'center' }
        }
      ],
      series: [
        {
          type: 'pie',
          radius: ['48%', '68%'],
          center: ['50%', '45%'],
          avoidLabelOverlap: true,
          itemStyle: { borderRadius: 4 },
          label: { formatter: '{b} {c}', fontSize: 12, color: '#5B6B82' },
          labelLine: { length: 8, length2: 6 },
          data
        }
      ]
    },
    true
  );
}

function renderScope() {
  const el = scopeRef.value;
  if (!el) return;
  const chart = getChart('scope', el);
  const rows = scope.rows.slice().sort((a, b) => num(a.sortNo) - num(b.sortNo));
  const names = rows.map((row) => row.scopeName);
  const data = rows.map((row, index) => {
    const selected = scopeFilter.value === row.scopeName;
    return {
      value: num(row.cnt),
      itemStyle: {
        color: SCOPE_COLOR[index % SCOPE_COLOR.length],
        borderColor: selected ? '#12386E' : 'transparent',
        borderWidth: selected ? 2 : 0,
        borderRadius: [0, 8, 8, 0]
      }
    };
  });
  chart.setOption(
    {
      grid: { left: 8, right: 48, top: 8, bottom: 4, containLabel: true },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: {
        type: 'value',
        axisLabel: { fontSize: 11, color: '#7B8BA3' },
        splitLine: { lineStyle: { color: '#EEF3FB' } }
      },
      yAxis: {
        type: 'category',
        inverse: true,
        data: names,
        axisTick: { show: false },
        axisLine: { show: false },
        axisLabel: { fontSize: 12, color: '#5B6B82' }
      },
      series: [
        {
          type: 'bar',
          barWidth: 18,
          label: { show: true, position: 'right', fontSize: 12, color: '#12386E', formatter: '{c} 场' },
          data
        }
      ]
    },
    true
  );
}

function renderHeat() {
  const el = heatRef.value;
  if (!el) return;
  const chart = getChart('heat', el);
  const months = monthList.value;
  const map = {};
  heat.rows.forEach((row) => {
    map[row.month + '|' + row.slotName] = num(row.cnt);
  });
  let maxValue = 1;
  const data = [];
  months.forEach((month, y) => {
    SLOTS.forEach((slot, x) => {
      const value = map[month + '|' + slot] || 0;
      if (value > maxValue) maxValue = value;
      const selected = heatFilter.month === month && heatFilter.slot === slot;
      data.push({
        value: [x, y, value],
        itemStyle: {
          borderColor: selected ? '#12386E' : '#FFFFFF',
          borderWidth: selected ? 2 : 2
        }
      });
    });
  });
  heat.max = maxValue;
  chart.setOption(
    {
      tooltip: {
        position: 'top',
        formatter: (params) => {
          const v = params.value || [];
          return months[v[1]] + ' · ' + SLOTS[v[0]] + '：' + v[2] + ' 场';
        }
      },
      grid: { left: 8, right: 12, top: 8, bottom: 46, containLabel: true },
      xAxis: {
        type: 'category',
        data: SLOTS,
        splitArea: { show: true },
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { fontSize: 12, color: '#5B6B82' }
      },
      yAxis: {
        type: 'category',
        data: months,
        inverse: true,
        splitArea: { show: true },
        axisTick: { show: false },
        axisLine: { lineStyle: { color: '#E3ECF7' } },
        axisLabel: { fontSize: 11, color: '#7B8BA3' }
      },
      visualMap: {
        min: 0,
        max: maxValue,
        calculable: false,
        orient: 'horizontal',
        left: 'center',
        bottom: 2,
        itemWidth: 10,
        itemHeight: 90,
        inRange: { color: ['#F2F6FD', '#CFE2F8', '#9CC4EE', '#4E8FD4', '#1B5FA8'] },
        textStyle: { fontSize: 11, color: '#7B8BA3' }
      },
      series: [
        {
          name: '场次',
          type: 'heatmap',
          data,
          label: { show: true, fontSize: 11, color: '#12386E' },
          itemStyle: { borderWidth: 2, borderColor: '#FFFFFF', borderRadius: 4 },
          emphasis: { itemStyle: { shadowBlur: 8, shadowColor: 'rgba(6,18,42,.2)' } }
        }
      ]
    },
    true
  );
}

/* ---------- 取数 ---------- */
function winStart() {
  return dateStart.value ? dateStart.value + ' 00:00:00' : '';
}

function winEnd() {
  return dateEnd.value ? dateEnd.value + ' 23:59:59' : '';
}

async function loadKpi() {
  kpi.loading = true;
  kpi.error = '';
  try {
    const data = await callService(SVC.kpi, { dateStart: winStart(), dateEnd: winEnd() });
    const row = toRows(data).rows[0] || {};
    kpi.examCnt = num(row.examCnt);
    kpi.sessionCnt = num(row.sessionCnt);
    kpi.candidateCnt = num(row.candidateCnt);
    kpi.pendingCnt = num(row.pendingCnt);
    kpi.anomalyCnt = num(row.anomalyCnt);
    if (row.dataTime) dataTime.value = row.dataTime;
  } catch (err) {
    kpi.error = err.message || 'KPI 取数失败';
  }
  kpi.loading = false;
}

async function loadTrend() {
  trend.loading = true;
  trend.error = '';
  try {
    const data = await callService(SVC.trend, {
      dateStart: winStart(),
      dateEnd: winEnd(),
      scope: scopeFilter.value
    });
    trend.rows = toRows(data).rows;
  } catch (err) {
    trend.error = err.message || '趋势取数失败';
  }
  trend.loading = false;
  await nextTick();
  renderTrend();
}

async function loadStatus() {
  status.loading = true;
  status.error = '';
  try {
    const data = await callService(SVC.status, { dateStart: winStart(), dateEnd: winEnd() });
    const parsed = toRows(data);
    status.rows = parsed.rows;
    status.total = parsed.total;
  } catch (err) {
    status.error = err.message || '状态构成取数失败';
  }
  status.loading = false;
  await nextTick();
  renderStatus();
}

async function loadScope() {
  scope.loading = true;
  scope.error = '';
  try {
    const data = await callService(SVC.scope, { dateStart: winStart(), dateEnd: winEnd() });
    const parsed = toRows(data);
    scope.rows = parsed.rows;
    scope.total = parsed.total;
  } catch (err) {
    scope.error = err.message || '发布范围取数失败';
  }
  scope.loading = false;
  await nextTick();
  renderScope();
}

async function loadHeat() {
  heat.loading = true;
  heat.error = '';
  try {
    const data = await callService(SVC.heat, { dateStart: winStart(), dateEnd: winEnd() });
    heat.rows = toRows(data).rows;
  } catch (err) {
    heat.error = err.message || '热力取数失败';
  }
  heat.loading = false;
  await nextTick();
  renderHeat();
}

async function loadAnomaly() {
  anomaly.loading = true;
  anomaly.error = '';
  try {
    const data = await callService(SVC.anomaly, {
      dateStart: winStart(),
      dateEnd: winEnd(),
      scope: scopeFilter.value,
      statusId: statusFilter.value.id,
      month: heatFilter.month,
      slotName: heatFilter.slot,
      page: anomaly.page,
      perPage: anomaly.perPage
    });
    const parsed = toRows(data);
    anomaly.rows = parsed.rows;
    anomaly.total = parsed.total;
    if (!parsed.rows.length && anomaly.page > 1) {
      anomaly.page = 1;
      await loadAnomaly();
    }
  } catch (err) {
    anomaly.error = err.message || '异常清单取数失败';
  }
  anomaly.loading = false;
}

async function loadDrill() {
  drill.loading = true;
  drill.error = '';
  try {
    const data = await callService(SVC.drill, {
      statusId: statusFilter.value.id,
      scope: scopeFilter.value,
      month: heatFilter.month,
      slotName: heatFilter.slot,
      dateStart: winStart(),
      dateEnd: winEnd(),
      page: drill.page,
      perPage: drill.perPage
    });
    const parsed = toRows(data);
    drill.rows = parsed.rows;
    drill.total = parsed.total;
    drill.statusName = statusFilter.value.name;
    if (!parsed.rows.length && drill.page > 1) {
      drill.page = 1;
      drill.loading = false;
      await loadDrill();
      return;
    }
  } catch (err) {
    drill.error = err.message || '下钻清单取数失败';
  }
  drill.loading = false;
}

async function loadAll(manual) {
  if (refreshing.value) return;
  refreshing.value = true;
  await Promise.all([loadKpi(), loadTrend(), loadStatus(), loadScope(), loadHeat(), loadAnomaly()]);
  if (drill.open) await loadDrill();
  refreshing.value = false;
  if (manual) ElMessage.success('已刷新至 ' + (dataTime.value || '最新'));
}

async function refreshAll() {
  await loadAll(true);
}

/* ---------- 交互 ---------- */
function onWindowChange() {
  if (dateStart.value && dateEnd.value && dateStart.value > dateEnd.value) {
    ElMessage.warning('起始日期不能晚于结束日期');
    dateStart.value = lastGood.start;
    dateEnd.value = lastGood.end;
    return;
  }
  lastGood.start = dateStart.value;
  lastGood.end = dateEnd.value;
  anomaly.page = 1;
  drill.page = 1;
  loadAll(false);
}

function onStatusClick(params) {
  const row = status.rows.find((item) => item.statusName === params.name);
  if (!row) return;
  if (String(statusFilter.value.id) === String(row.statusId)) {
    statusFilter.value = { id: '', name: '' };
    drill.open = false;
    drill.rows = [];
    drill.total = 0;
  } else {
    statusFilter.value = { id: String(row.statusId), name: row.statusName };
    drill.open = true;
    drill.statusName = row.statusName;
    drill.page = 1;
    loadDrill();
  }
  anomaly.page = 1;
  loadAnomaly();
  renderStatus();
}

function onScopeClick(params) {
  const name = params.name;
  if (!name) return;
  toggleScope(name);
}

function toggleScope(name) {
  scopeFilter.value = scopeFilter.value === name ? '' : name;
  anomaly.page = 1;
  drill.page = 1;
  loadTrend();
  loadAnomaly();
  if (drill.open) loadDrill();
  renderScope();
}

function onHeatClick(params) {
  const value = params.value;
  if (!Array.isArray(value) || value.length < 2) return;
  const slot = SLOTS[value[0]];
  const month = monthList.value[value[1]];
  if (!slot || !month) return;
  toggleHeat(month, slot);
}

function toggleHeat(month, slot) {
  if (heatFilter.month === month && heatFilter.slot === slot) {
    heatFilter.month = '';
    heatFilter.slot = '';
  } else {
    heatFilter.month = month;
    heatFilter.slot = slot;
  }
  anomaly.page = 1;
  drill.page = 1;
  loadAnomaly();
  if (drill.open) loadDrill();
  renderHeat();
}

const heatCursor = reactive({ x: 0, y: 0 });

function onHeatKeydown(event) {
  const months = monthList.value;
  if (!months.length) return;
  let x = heatCursor.x;
  let y = heatCursor.y;
  if (event.key === 'ArrowLeft') x = Math.max(0, x - 1);
  else if (event.key === 'ArrowRight') x = Math.min(SLOTS.length - 1, x + 1);
  else if (event.key === 'ArrowUp') y = Math.max(0, y - 1);
  else if (event.key === 'ArrowDown') y = Math.min(months.length - 1, y + 1);
  else if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    toggleHeat(months[heatCursor.y], SLOTS[heatCursor.x]);
    return;
  } else return;
  event.preventDefault();
  heatCursor.x = x;
  heatCursor.y = y;
  const chart = charts.heat;
  if (chart && !chart.isDisposed()) {
    chart.dispatchAction({ type: 'downplay', seriesIndex: 0 });
    chart.dispatchAction({ type: 'highlight', seriesIndex: 0, dataIndex: y * SLOTS.length + x });
  }
}

function clearFilter(key) {
  if (key === 'status') {
    statusFilter.value = { id: '', name: '' };
    drill.open = false;
    drill.rows = [];
    drill.total = 0;
  } else if (key === 'scope') {
    scopeFilter.value = '';
  } else if (key === 'heat') {
    heatFilter.month = '';
    heatFilter.slot = '';
  }
  anomaly.page = 1;
  drill.page = 1;
  loadTrend();
  loadAnomaly();
  if (drill.open) loadDrill();
  renderStatus();
  renderScope();
  renderHeat();
}

function resetFilters() {
  statusFilter.value = { id: '', name: '' };
  scopeFilter.value = '';
  heatFilter.month = '';
  heatFilter.slot = '';
  drill.open = false;
  drill.rows = [];
  drill.total = 0;
  anomaly.page = 1;
  drill.page = 1;
  loadTrend();
  loadAnomaly();
  renderStatus();
  renderScope();
  renderHeat();
}

function anomalyRowClass({ row }) {
  return row && row.examId ? 'gkg-row--link' : 'gkg-row--plain';
}

function onAnomalyRow(row) {
  if (!row) return;
  if (!row.examId) {
    ElMessage.info('该场次未关联考试，无法进入考务工作台');
    return;
  }
  router.push({ path: WORKBENCH, query: { exam_id: row.examId } }).catch(() => {
    ElMessage.warning('考务工作台尚未发布，已保留当前筛选');
  });
}

function onAnomalyPage(page) {
  anomaly.page = page;
  loadAnomaly();
}

function onDrillPage(page) {
  drill.page = page;
  loadDrill();
}

function onDrillClosed() {
  drill.rows = [];
  drill.total = 0;
}

function toggleHeatFull() {
  heatFull.value = !heatFull.value;
  nextTick(() => {
    const chart = charts.heat;
    if (chart && !chart.isDisposed()) chart.resize();
    renderHeat();
  });
}

/* ---------- 生命周期 ---------- */
let observer = null;

function onResize() {
  Object.keys(charts).forEach((key) => {
    const chart = charts[key];
    if (chart && !chart.isDisposed()) chart.resize();
  });
}

onMounted(() => {
  loadAll(false);
  window.addEventListener('resize', onResize);
  if (typeof ResizeObserver !== 'undefined' && bodyRef.value) {
    observer = new ResizeObserver(onResize);
    observer.observe(bodyRef.value);
  }
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  if (observer) {
    observer.disconnect();
    observer = null;
  }
  Object.keys(charts).forEach((key) => {
    const chart = charts[key];
    if (chart && !chart.isDisposed()) chart.dispose();
    delete charts[key];
  });
});

return (_ctx, _cache) => {
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[4] || (_cache[4] = createElementVNode("span", { class: "gkg-top__cap" }, "考期", -1)),
        createVNode(_component_el_date_picker, {
          modelValue: dateStart.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((dateStart).value = $event)),
          class: "gkg-top__date",
          type: "date",
          size: "small",
          "value-format": "YYYY-MM-DD",
          placeholder: "起始",
          clearable: false,
          onChange: onWindowChange
        }, null, 8, ["modelValue"]),
        _cache[5] || (_cache[5] = createElementVNode("span", { class: "gkg-top__dash" }, "至", -1)),
        createVNode(_component_el_date_picker, {
          modelValue: dateEnd.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((dateEnd).value = $event)),
          class: "gkg-top__date",
          type: "date",
          size: "small",
          "value-format": "YYYY-MM-DD",
          placeholder: "结束",
          clearable: false,
          onChange: onWindowChange
        }, null, 8, ["modelValue"])
      ]),
      createElementVNode("div", _hoisted_4, [
        _cache[6] || (_cache[6] = createElementVNode("span", { class: "gkg-top__cap" }, "数据截至", -1)),
        createElementVNode("b", _hoisted_5, toDisplayString(dataTime.value || '待取数'), 1),
        createElementVNode("span", _hoisted_6, toDisplayString(windowText.value), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("button", {
          class: "gkg-btn gkg-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["gkg-btn__ico", { 'is-spin': refreshing.value }])
          }, "↻", 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_8)
      ])
    ]),
    createElementVNode("div", {
      ref_key: "bodyRef",
      ref: bodyRef,
      class: "gkg-body"
    }, [
      createElementVNode("section", _hoisted_9, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: card.key,
            class: normalizeClass(["gkg-kpi__card", 'is-' + card.tone])
          }, [
            createElementVNode("div", _hoisted_10, toDisplayString(card.label), 1),
            createElementVNode("div", _hoisted_11, [
              createTextVNode(toDisplayString(card.value), 1),
              createElementVNode("span", _hoisted_12, toDisplayString(card.unit), 1)
            ]),
            createElementVNode("div", _hoisted_13, toDisplayString(card.foot), 1)
          ], 2))
        }), 128))
      ]),
      (kpi.error)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createElementVNode("span", null, toDisplayString(kpi.error), 1),
            createElementVNode("button", {
              class: "gkg-btn gkg-btn--mini",
              onClick: loadKpi
            }, "重试")
          ]))
        : createCommentVNode("", true),
      (filterChips.value.length)
        ? (openBlock(), createElementBlock("div", _hoisted_15, [
            _cache[8] || (_cache[8] = createElementVNode("span", { class: "gkg-filters__cap" }, "当前筛选", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(filterChips.value, (chip) => {
              return (openBlock(), createElementBlock("button", {
                key: chip.key,
                class: "gkg-chip",
                title: '清除 ' + chip.label,
                onClick: $event => (clearFilter(chip.key))
              }, [
                createTextVNode(toDisplayString(chip.label), 1),
                _cache[7] || (_cache[7] = createElementVNode("i", null, "×", -1))
              ], 8, _hoisted_16))
            }), 128)),
            createElementVNode("button", {
              class: "gkg-filters__reset",
              onClick: resetFilters
            }, "重置全部"),
            createElementVNode("span", _hoisted_17, toDisplayString(filterHint.value), 1)
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_18, [
        createElementVNode("div", _hoisted_19, [
          _cache[9] || (_cache[9] = createElementVNode("h3", { class: "gkg-card__title" }, "场次月度趋势", -1)),
          createElementVNode("span", _hoisted_20, toDisplayString(trendSub.value), 1),
          createElementVNode("span", _hoisted_21, "合计 " + toDisplayString(trendTotal.value) + " 场", 1)
        ]),
        createElementVNode("div", _hoisted_22, [
          createElementVNode("div", {
            ref_key: "trendRef",
            ref: trendRef,
            class: "gkg-chart gkg-chart--trend"
          }, null, 512),
          (trend.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [...(_cache[10] || (_cache[10] = [
                createElementVNode("div", { class: "gkg-skel" }, [
                  createElementVNode("i"),
                  createElementVNode("i"),
                  createElementVNode("i"),
                  createElementVNode("i"),
                  createElementVNode("i"),
                  createElementVNode("i")
                ], -1)
              ]))]))
            : (trend.error)
              ? (openBlock(), createElementBlock("div", _hoisted_24, [
                  createElementVNode("span", null, toDisplayString(trend.error), 1),
                  createElementVNode("button", {
                    class: "gkg-btn gkg-btn--mini",
                    onClick: loadTrend
                  }, "重试")
                ]))
              : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_25, [
        createElementVNode("section", _hoisted_26, [
          createElementVNode("div", _hoisted_27, [
            _cache[11] || (_cache[11] = createElementVNode("h3", { class: "gkg-card__title" }, "考试状态构成", -1)),
            _cache[12] || (_cache[12] = createElementVNode("span", { class: "gkg-card__sub" }, "点扇区看该状态考试，再点还原", -1)),
            createElementVNode("span", _hoisted_28, toDisplayString(statusTotal.value) + " 场", 1)
          ]),
          createElementVNode("div", _hoisted_29, [
            createElementVNode("div", {
              ref_key: "statusRef",
              ref: statusRef,
              class: "gkg-chart gkg-chart--ring"
            }, null, 512),
            (status.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_30, [...(_cache[13] || (_cache[13] = [
                  createElementVNode("div", { class: "gkg-skel gkg-skel--ring" }, [
                    createElementVNode("i")
                  ], -1)
                ]))]))
              : (status.error)
                ? (openBlock(), createElementBlock("div", _hoisted_31, [
                    createElementVNode("span", null, toDisplayString(status.error), 1),
                    createElementVNode("button", {
                      class: "gkg-btn gkg-btn--mini",
                      onClick: loadStatus
                    }, "重试")
                  ]))
                : createCommentVNode("", true)
          ])
        ]),
        createElementVNode("section", _hoisted_32, [
          createElementVNode("div", _hoisted_33, [
            _cache[14] || (_cache[14] = createElementVNode("h3", { class: "gkg-card__title" }, "发布范围构成", -1)),
            _cache[15] || (_cache[15] = createElementVNode("span", { class: "gkg-card__sub" }, "点色条过滤趋势与清单，再点还原", -1)),
            createElementVNode("span", _hoisted_34, "三条合计 " + toDisplayString(scopeTotal.value) + " 场", 1)
          ]),
          createElementVNode("div", _hoisted_35, [
            createElementVNode("div", {
              ref_key: "scopeRef",
              ref: scopeRef,
              class: "gkg-chart gkg-chart--bar"
            }, null, 512),
            (scope.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_36, [...(_cache[16] || (_cache[16] = [
                  createElementVNode("div", { class: "gkg-skel" }, [
                    createElementVNode("i"),
                    createElementVNode("i"),
                    createElementVNode("i")
                  ], -1)
                ]))]))
              : (scope.error)
                ? (openBlock(), createElementBlock("div", _hoisted_37, [
                    createElementVNode("span", null, toDisplayString(scope.error), 1),
                    createElementVNode("button", {
                      class: "gkg-btn gkg-btn--mini",
                      onClick: loadScope
                    }, "重试")
                  ]))
                : createCommentVNode("", true)
          ])
        ])
      ]),
      createElementVNode("section", {
        class: normalizeClass(["gkg-card", { 'is-full': heatFull.value }])
      }, [
        createElementVNode("div", _hoisted_38, [
          _cache[17] || (_cache[17] = createElementVNode("h3", { class: "gkg-card__title" }, "月 × 时段热力", -1)),
          _cache[18] || (_cache[18] = createElementVNode("span", { class: "gkg-card__sub" }, "8 个月 × 4 时段（早间/午间/傍晚/夜间），点格收窄异常清单，再点还原", -1)),
          createElementVNode("span", _hoisted_39, "落格合计 " + toDisplayString(heatTotal.value) + " 场", 1),
          createElementVNode("button", {
            class: "gkg-btn gkg-btn--mini gkg-card__act",
            onClick: toggleHeatFull
          }, toDisplayString(heatFull.value ? '退出全屏' : '全屏'), 1)
        ]),
        createElementVNode("div", _hoisted_40, [
          createElementVNode("div", {
            ref_key: "heatRef",
            ref: heatRef,
            class: "gkg-chart gkg-chart--heat",
            tabindex: "0",
            role: "grid",
            "aria-label": "月乘时段场次热力，方向键移动，回车选中",
            onKeydown: onHeatKeydown
          }, null, 544),
          (heat.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_41, [...(_cache[19] || (_cache[19] = [
                createElementVNode("div", { class: "gkg-skel gkg-skel--grid" }, [
                  createElementVNode("i"),
                  createElementVNode("i"),
                  createElementVNode("i"),
                  createElementVNode("i")
                ], -1)
              ]))]))
            : (heat.error)
              ? (openBlock(), createElementBlock("div", _hoisted_42, [
                  createElementVNode("span", null, toDisplayString(heat.error), 1),
                  createElementVNode("button", {
                    class: "gkg-btn gkg-btn--mini",
                    onClick: loadHeat
                  }, "重试")
                ]))
              : createCommentVNode("", true),
          _cache[20] || (_cache[20] = createElementVNode("div", { class: "gkg-heat__tip" }, "键盘：← → ↑ ↓ 移动焦点，Enter 选中/还原", -1))
        ])
      ], 2),
      createElementVNode("section", _hoisted_43, [
        createElementVNode("div", _hoisted_44, [
          _cache[21] || (_cache[21] = createElementVNode("h3", { class: "gkg-card__title" }, "异常场次清单", -1)),
          _cache[22] || (_cache[22] = createElementVNode("span", { class: "gkg-card__sub" }, "已过结束时间但状态还不是「已结束」；点行进入考务工作台定位该考试", -1)),
          createElementVNode("span", _hoisted_45, toDisplayString(anomaly.total) + " 条", 1)
        ]),
        createElementVNode("div", _hoisted_46, [
          createVNode(_component_el_table, {
            data: anomaly.rows,
            size: "small",
            border: "",
            "row-class-name": anomalyRowClass,
            onRowClick: onAnomalyRow
          }, {
            empty: withCtx(() => [
              createElementVNode("div", { class: "gkg-state gkg-state--empty" }, [
                _cache[23] || (_cache[23] = createElementVNode("span", null, "当前条件下无异常场次", -1)),
                createElementVNode("button", {
                  class: "gkg-btn gkg-btn--mini",
                  onClick: resetFilters
                }, "清除筛选")
              ])
            ]),
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "sessionName",
                label: "场次",
                "min-width": "230",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "sessionStart",
                label: "开始",
                width: "140"
              }),
              createVNode(_component_el_table_column, {
                prop: "sessionEnd",
                label: "结束",
                width: "140"
              }),
              createVNode(_component_el_table_column, {
                label: "状态",
                width: "100"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(["gkg-tag", 'is-' + statusTone(row.sessionStatus)])
                  }, toDisplayString(row.sessionStatus), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "超时",
                width: "110"
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", _hoisted_47, toDisplayString(row.overdueHours) + " 小时", 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                prop: "examName",
                label: "所属考试",
                "min-width": "260",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx(({ row }) => [
                  createElementVNode("span", {
                    class: normalizeClass(row.examId ? 'gkg-link' : 'gkg-unlinked')
                  }, toDisplayString(row.examName), 3)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"]),
          (anomaly.error)
            ? (openBlock(), createElementBlock("div", _hoisted_48, [
                createElementVNode("span", null, toDisplayString(anomaly.error), 1),
                createElementVNode("button", {
                  class: "gkg-btn gkg-btn--mini",
                  onClick: loadAnomaly
                }, "重试")
              ]))
            : createCommentVNode("", true),
          createElementVNode("div", _hoisted_49, [
            createVNode(_component_el_pagination, {
              background: "",
              layout: "total, prev, pager, next",
              total: anomaly.total,
              "page-size": anomaly.perPage,
              "current-page": anomaly.page,
              onCurrentChange: onAnomalyPage
            }, null, 8, ["total", "page-size", "current-page"])
          ])
        ])
      ])
    ], 512),
    createVNode(_component_el_drawer, {
      modelValue: drill.open,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((drill.open) = $event)),
      "modal-class": "gkg-drill-overlay",
      title: "该状态考试清单",
      size: "90%",
      "close-on-click-modal": false,
      onClosed: onDrillClosed
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_50, [
          createElementVNode("span", _hoisted_51, toDisplayString(drill.statusName || '全部状态'), 1),
          createElementVNode("span", _hoisted_52, toDisplayString(drillHint.value), 1),
          createElementVNode("button", {
            class: "gkg-btn gkg-btn--mini",
            onClick: loadDrill
          }, "刷新")
        ]),
        createVNode(_component_el_table, {
          data: drill.rows,
          size: "small",
          border: ""
        }, {
          empty: withCtx(() => [
            createElementVNode("div", _hoisted_53, [
              _cache[24] || (_cache[24] = createElementVNode("span", null, "该状态在该考期没有考试", -1)),
              createElementVNode("button", {
                class: "gkg-btn gkg-btn--mini",
                onClick: _cache[2] || (_cache[2] = $event => (clearFilter('status')))
              }, "清除状态筛选")
            ])
          ]),
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "examName",
              label: "考试名称",
              "min-width": "260",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "examCode",
              label: "编码",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "startTime",
              label: "开考时间",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "endTime",
              label: "截止时间",
              width: "150"
            }),
            createVNode(_component_el_table_column, {
              prop: "statusName",
              label: "状态",
              width: "100"
            }),
            createVNode(_component_el_table_column, {
              prop: "publishScope",
              label: "发布范围",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "sessionCnt",
              label: "场次",
              width: "80"
            })
          ]),
          _: 1
        }, 8, ["data"]),
        (drill.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_54, "清单加载中"))
          : createCommentVNode("", true),
        (drill.error)
          ? (openBlock(), createElementBlock("div", _hoisted_55, [
              createElementVNode("span", null, toDisplayString(drill.error), 1),
              createElementVNode("button", {
                class: "gkg-btn gkg-btn--mini",
                onClick: loadDrill
              }, "重试")
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_56, [
          createVNode(_component_el_pagination, {
            background: "",
            layout: "total, prev, pager, next",
            total: drill.total,
            "page-size": drill.perPage,
            "current-page": drill.page,
            onCurrentChange: onDrillPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-13ea3e3a"]]);

export { Page, Page as default };
