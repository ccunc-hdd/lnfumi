const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createCommentVNode, createTextVNode, toDisplayString, normalizeClass, Fragment, renderList, normalizeStyle, createVNode, withCtx, withDirectives, createBlock, withModifiers, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "yjg",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "yjg-filter" };
const _hoisted_3 = { class: "yjg-filter__left" };
const _hoisted_4 = {
  key: 0,
  class: "yjg-filter__all"
};
const _hoisted_5 = {
  key: 1,
  class: "yjg-chip"
};
const _hoisted_6 = {
  key: 2,
  class: "yjg-chip"
};
const _hoisted_7 = { class: "yjg-filter__time" };
const _hoisted_8 = { class: "yjg-filter__acts" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = ["disabled"];
const _hoisted_11 = ["disabled"];
const _hoisted_12 = { class: "yjg-kpis" };
const _hoisted_13 = { class: "yjg-kpi__label" };
const _hoisted_14 = { class: "yjg-kpi__value" };
const _hoisted_15 = { key: 0 };
const _hoisted_16 = { class: "yjg-kpi__foot" };
const _hoisted_17 = {
  key: 0,
  class: "yjg-kpi__ring"
};
const _hoisted_18 = { class: "yjg-dims" };
const _hoisted_19 = { class: "yjg-sec-head" };
const _hoisted_20 = { class: "yjg-sec-head__tip" };
const _hoisted_21 = { class: "yjg-sec-head__stat" };
const _hoisted_22 = {
  key: 0,
  class: "yjg-rail yjg-rail--skeleton"
};
const _hoisted_23 = {
  key: 1,
  class: "yjg-state yjg-state--error"
};
const _hoisted_24 = {
  key: 2,
  class: "yjg-state"
};
const _hoisted_25 = {
  key: 3,
  class: "yjg-rail"
};
const _hoisted_26 = ["title", "onClick"];
const _hoisted_27 = { class: "yjg-dim__name" };
const _hoisted_28 = { class: "yjg-dim__avg" };
const _hoisted_29 = { class: "yjg-dim__bar" };
const _hoisted_30 = { class: "yjg-dim__foot" };
const _hoisted_31 = { class: "yjg-charts" };
const _hoisted_32 = { class: "yjg-chart-wrap" };
const _hoisted_33 = {
  key: 0,
  class: "yjg-state yjg-state--mini"
};
const _hoisted_34 = { class: "yjg-chart-wrap" };
const _hoisted_35 = {
  key: 0,
  class: "yjg-state yjg-state--mini"
};
const _hoisted_36 = { class: "yjg-list" };
const _hoisted_37 = { class: "yjg-list__head" };
const _hoisted_38 = { class: "yjg-list__sub" };
const _hoisted_39 = {
  key: 0,
  class: "yjg-state yjg-state--error"
};
const _hoisted_40 = { class: "yjg-table__no" };
const _hoisted_41 = ["onClick"];
const _hoisted_42 = ["onClick"];
const _hoisted_43 = { class: "yjg-list__pager" };
const _hoisted_44 = { class: "yjg-dlg__comment" };
const _hoisted_45 = ["disabled"];
const PER_PAGE = 12;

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


const APP_ID = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__;
  const seg = (window.location.pathname || '').split('/').filter(Boolean);
  const i = seg.indexOf('app');
  return i >= 0 && seg[i + 1] ? seg[i + 1] : '';
})();

const router = useRouter();

const SVC = {
  kpi: '/api/lc/data-service/yj_jg_kpi',
  dim: '/api/lc/data-service/yj_jg_dim_avg',
  distScore: '/api/lc/data-service/yj_jg_dist_score',
  distRound: '/api/lc/data-service/yj_jg_dist_round',
  list: '/api/lc/data-service/yj_jg_question_list',
  nav: '/api/lc/data-service/yj_jg_nav_target'
};

const TASK_FORM = '/app/' + (APP_ID || 'lnfumi') + '/dynamic/lc_mark_task_lnfumi/form';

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
  const total = Number((data && data.total) != null ? data.total : rows.length) || 0;
  return { rows, total };
}

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function fmt(v) {
  if (v === null || v === undefined || v === '') return '—';
  const n = Number(v);
  return Number.isFinite(n) ? String(Math.round(n * 10) / 10) : String(v);
}

function pct(v) {
  const n = num(v);
  return Math.max(0, Math.min(100, Math.round(n))) + '%';
}

const refreshing = ref(false);
const page = ref(1);
const perPage = ref(PER_PAGE);
const dimId = ref('ALL');
const bucket = ref('ALL');
const activeTab = ref('score');
const navLoading = ref(false);

const kpi = reactive({ taskTotal: 0, expectCnt: 0, scoredCnt: 0, doneRate: 0, avgScore: 0, finishedCnt: 0, doingCnt: 0, dataTime: '' });
const dims = ref([]);
const dimsLoading = ref(true);
const dimsError = ref('');
const scoreRows = ref([]);
const roundRows = ref([]);

const list = reactive({ rows: [], total: 0, loading: true, error: '' });

const scoreRef = ref(null);
const roundRef = ref(null);
const charts = { score: null, round: null };
let seqList = 0;

const activeDim = computed(() => dims.value.find((d) => String(d.dimId) === String(dimId.value)) || null);
const activeBucket = computed(() => (bucket.value === 'ALL' ? '' : bucket.value));
const bucketTotal = computed(() => scoreRows.value.reduce((s, r) => s + num(r.cnt), 0));
const roundTotal = computed(() => roundRows.value.reduce((s, r) => s + num(r.cnt), 0));

const kpiCards = computed(() => ([
  { key: 'task', label: '阅卷任务总数', value: num(kpi.taskTotal), unit: '个', foot: '已完成 ' + num(kpi.finishedCnt) + ' 个 · 阅卷中 ' + num(kpi.doingCnt) + ' 个', tone: 'blue' },
  { key: 'expect', label: '应评份数', value: num(kpi.expectCnt), unit: '份', foot: '按任务量合计（M19 task_count）', tone: 'cyan' },
  { key: 'scored', label: '已评份数', value: num(kpi.scoredCnt), unit: '份', foot: '按答卷明细去重计数（M21）', tone: 'green' },
  { key: 'rate', label: '完成率', value: num(kpi.doneRate) ? fmt(kpi.doneRate) : '—', unit: '%', foot: '已评 ÷ 应评，均分 ' + fmt(kpi.avgScore) + ' 分', tone: 'amber' }
]));

function bucketName(code) {
  const hit = scoreRows.value.find((r) => r.bucket === code) || roundRows.value.find((r) => r.bucket === code);
  return hit ? hit.bucketName : code;
}

function scoreTone(row) {
  const v = num(row && row.scoreValue);
  if (v >= 8) return 'is-high';
  if (v <= 2) return 'is-low';
  return '';
}

async function loadKpi() {
  try {
    const data = await call(SVC.kpi, { userId: '' });
    const row = (toRows(data).rows[0]) || {};
    Object.assign(kpi, {
      taskTotal: num(row.taskTotal),
      expectCnt: num(row.expectCnt),
      scoredCnt: num(row.scoredCnt),
      doneRate: num(row.doneRate),
      avgScore: num(row.avgScore),
      finishedCnt: num(row.finishedCnt),
      doingCnt: num(row.doingCnt),
      dataTime: row.dataTime || ''
    });
  } catch (e) {
    ElMessage.error('指标加载失败：' + (e.message || '服务异常'));
  }
}

async function loadDims() {
  dimsLoading.value = true;
  dimsError.value = '';
  try {
    const { rows } = toRows(await call(SVC.dim, { userId: '' }));
    dims.value = rows;
  } catch (e) {
    dims.value = [];
    dimsError.value = '分维度均分加载失败';
  } finally {
    dimsLoading.value = false;
  }
}

async function loadDist() {
  try {
    const [s, r] = await Promise.all([
      call(SVC.distScore, { userId: '', dimId: dimId.value }),
      call(SVC.distRound, { userId: '', dimId: dimId.value })
    ]);
    scoreRows.value = toRows(s).rows;
    roundRows.value = toRows(r).rows;
  } catch (e) {
    scoreRows.value = [];
    roundRows.value = [];
    ElMessage.error('分布数据加载失败：' + (e.message || '服务异常'));
  }
  await nextTick();
  renderCharts();
}

async function loadList() {
  const seq = ++seqList;
  list.loading = true;
  list.error = '';
  try {
    const data = await call(SVC.list, {
      userId: '',
      dimId: dimId.value,
      bucket: bucket.value,
      page: page.value,
      perPage: perPage.value
    });
    if (seq !== seqList) return;
    const { rows, total } = toRows(data);
    list.rows = rows;
    list.total = total;
  } catch (e) {
    if (seq !== seqList) return;
    list.rows = [];
    list.total = 0;
    list.error = '题目得分清单加载失败';
  } finally {
    if (seq === seqList) list.loading = false;
  }
}

function barOption(rows, selected) {
  const labels = rows.map((r) => r.bucketName);
  rows.map((r) => num(r.cnt));
  const data = rows.map((r) => ({
    value: num(r.cnt),
    itemStyle: {
      color: selected === r.bucket ? '#1B5FA8' : '#8FBCE8',
      borderRadius: [6, 6, 0, 0]
    }
  }));
  return {
    animationDuration: 420,
    grid: { left: 12, right: 18, top: 30, bottom: 26, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, formatter: (p) => `${p[0].name}<br/>${p[0].value} 条` },
    xAxis: {
      type: 'category',
      data: labels,
      axisTick: { show: false },
      axisLine: { lineStyle: { color: '#D8E2F0' } },
      axisLabel: { color: '#5A6B85', fontSize: 12 }
    },
    yAxis: {
      type: 'value',
      name: '条',
      nameTextStyle: { color: '#8A94A6', fontSize: 11 },
      splitLine: { lineStyle: { color: '#EDF2F9' } },
      axisLabel: { color: '#8A94A6', fontSize: 11 }
    },
    series: [{ type: 'bar', barWidth: '46%', data, emphasis: { itemStyle: { color: '#16508F' } } }]
  };
}

function ensureChart(key, el) {
  if (!el || !el.clientWidth) return null;
  let chart = charts[key];
  if (!chart || chart.isDisposed()) {
    chart = echarts.init(el);
    charts[key] = chart;
    chart.on('click', (p) => {
      const rows = key === 'score' ? scoreRows.value : roundRows.value;
      const hit = rows[p.dataIndex];
      if (hit) onBucketClick(hit.bucket, key);
    });
  }
  return chart;
}

function renderCharts() {
  const s = ensureChart('score', scoreRef.value);
  if (s) s.setOption(barOption(scoreRows.value, bucket.value), true);
  const r = ensureChart('round', roundRef.value);
  if (r) r.setOption(barOption(roundRows.value, bucket.value), true);
  charts.score && charts.score.resize();
  charts.round && charts.round.resize();
}

function onTabChange() {
  nextTick(() => renderCharts());
}

function onDimClick(d) {
  dimId.value = String(dimId.value) === String(d.dimId) ? 'ALL' : String(d.dimId);
  bucket.value = 'ALL';
  page.value = 1;
  loadList();
  loadDist();
}

function clearDim() {
  dimId.value = 'ALL';
  page.value = 1;
  loadList();
  loadDist();
}

function clearBucket() {
  bucket.value = 'ALL';
  page.value = 1;
  loadList();
  renderCharts();
}

function clearAll() {
  dimId.value = 'ALL';
  bucket.value = 'ALL';
  page.value = 1;
  loadList();
  loadDist();
}

function onBucketClick(code, key) {
  if (key === 'score') {
    bucket.value = bucket.value === code ? 'ALL' : code;
  } else {
    bucket.value = 'ALL';
    ElMessage.info('轮次差分布用于定位差异大小，清单按分值段筛选');
  }
  dimId.value = 'ALL';
  page.value = 1;
  loadList();
  loadDist();
}

function onPageChange(p) {
  page.value = p;
  loadList();
  nextTick(() => {
    const el = document.querySelector('.yjg-list');
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}

function openComment(row) {
  commentDlg.row = row;
  commentDlg.open = true;
}

const taskDlg = reactive({ open: false, path: TASK_FORM, id: null });
const commentDlg = reactive({ open: false, row: null });
const navDlg = reactive({ open: false, pageCode: '', pageName: '', routePath: '', publishedCnt: 0, paramsText: '', fallback: '' });

function openTask(row) {
  taskDlg.id = row.taskId;
  taskDlg.open = true;
}

async function goTarget(pageCode, row) {
  if (navLoading.value) return;
  navLoading.value = true;
  try {
    const { rows } = toRows(await call(SVC.nav, {}));
    const hit = rows.find((r) => r.pageCode === pageCode);
    if (!hit) {
      ElMessage.warning('目标页状态未登记，暂不能跳转');
      return;
    }
    const params = {};
    if (pageCode === 'yuejuan-pingfen' && row) {
      params.taskId = row.taskId;
      params.questionNo = row.questionNo;
    }
    if (hit.publishedCnt > 0) {
      await router.push({ path: hit.routePath, query: params });
      ElMessage.success('已打开' + (hit.pageName || pageCode));
      return;
    }
    navDlg.pageCode = hit.pageCode;
    navDlg.pageName = hit.pageName;
    navDlg.routePath = hit.routePath;
    navDlg.publishedCnt = num(hit.publishedCnt);
    navDlg.paramsText = Object.keys(params).length ? JSON.stringify(params) : '';
    navDlg.open = true;
  } catch (e) {
    ElMessage.error('目标页状态查询失败，请稍后重试');
  } finally {
    navLoading.value = false;
  }
}

async function recheckNav() {
  const code = navDlg.pageCode;
  navDlg.open = false;
  await goTarget(code);
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await Promise.all([loadKpi(), loadDims(), loadDist(), loadList()]);
    ElMessage.success('已刷新');
  } finally {
    refreshing.value = false;
  }
}

function onResize() {
  charts.score && charts.score.resize();
  charts.round && charts.round.resize();
}

onMounted(async () => {
  window.addEventListener('resize', onResize);
  await Promise.all([loadKpi(), loadDims()]);
  await Promise.all([loadDist(), loadList()]);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize);
  Object.keys(charts).forEach((k) => {
    if (charts[k] && !charts[k].isDisposed()) charts[k].dispose();
    charts[k] = null;
  });
});

return (_ctx, _cache) => {
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (!activeDim.value && !activeBucket.value)
          ? (openBlock(), createElementBlock("span", _hoisted_4, "全部考试 · 全部分值段"))
          : createCommentVNode("", true),
        (activeDim.value)
          ? (openBlock(), createElementBlock("span", _hoisted_5, [
              createTextVNode(" 按考试：" + toDisplayString(activeDim.value.dimName) + " ", 1),
              createElementVNode("i", {
                class: "yjg-chip__x",
                title: "清除考试筛选",
                onClick: clearDim
              }, "×")
            ]))
          : createCommentVNode("", true),
        (activeBucket.value)
          ? (openBlock(), createElementBlock("span", _hoisted_6, [
              createTextVNode(" 分值段：" + toDisplayString(bucketName(activeBucket.value)) + " ", 1),
              createElementVNode("i", {
                class: "yjg-chip__x",
                title: "清除分值段筛选",
                onClick: clearBucket
              }, "×")
            ]))
          : createCommentVNode("", true),
        createElementVNode("span", _hoisted_7, "数据截至 " + toDisplayString(kpi.dataTime || '—'), 1)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["yjg-spin", { 'is-on': refreshing.value }])
          }, null, 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_9),
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--ghost",
          disabled: navLoading.value,
          onClick: _cache[0] || (_cache[0] = $event => (goTarget('wd-yuejuan')))
        }, "回到我的阅卷", 8, _hoisted_10),
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--primary",
          disabled: navLoading.value,
          onClick: _cache[1] || (_cache[1] = $event => (goTarget('yuejuan-pingfen')))
        }, "去阅卷评分", 8, _hoisted_11)
      ])
    ]),
    createElementVNode("section", _hoisted_12, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (c) => {
        return (openBlock(), createElementBlock("article", {
          key: c.key,
          class: normalizeClass(["yjg-kpi", 'yjg-kpi--' + c.tone])
        }, [
          _cache[8] || (_cache[8] = createElementVNode("span", { class: "yjg-kpi__bar" }, null, -1)),
          createElementVNode("div", _hoisted_13, toDisplayString(c.label), 1),
          createElementVNode("div", _hoisted_14, [
            createTextVNode(toDisplayString(c.value), 1),
            (c.unit)
              ? (openBlock(), createElementBlock("em", _hoisted_15, toDisplayString(c.unit), 1))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_16, toDisplayString(c.foot), 1),
          (c.key === 'rate')
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                createElementVNode("i", {
                  style: normalizeStyle({ width: pct(kpi.doneRate) })
                }, null, 4)
              ]))
            : createCommentVNode("", true)
        ], 2))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_18, [
      createElementVNode("div", _hoisted_19, [
        createElementVNode("div", null, [
          _cache[9] || (_cache[9] = createElementVNode("h2", { class: "yjg-sec-head__title" }, [
            createTextVNode("分维度均分"),
            createElementVNode("span", { class: "yjg-sec-head__sub" }, "按考试")
          ], -1)),
          createElementVNode("p", _hoisted_20, "点一张卡按该场考试收窄下方题目得分清单；再点同卡取消。共 " + toDisplayString(dims.value.length) + " 场考试。", 1)
        ]),
        createElementVNode("div", _hoisted_21, [
          _cache[10] || (_cache[10] = createTextVNode("我的均分 ", -1)),
          createElementVNode("b", null, toDisplayString(fmt(kpi.avgScore)), 1),
          _cache[11] || (_cache[11] = createTextVNode(" 分", -1))
        ])
      ]),
      (dimsLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_22, [
            (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
              return createElementVNode("div", {
                key: n,
                class: "yjg-dim yjg-dim--skeleton"
              })
            }), 64))
          ]))
        : (dimsError.value)
          ? (openBlock(), createElementBlock("p", _hoisted_23, [
              createTextVNode(toDisplayString(dimsError.value) + " ", 1),
              createElementVNode("button", {
                class: "yjg-btn yjg-btn--mini",
                onClick: loadDims
              }, "重试")
            ]))
          : (!dims.value.length)
            ? (openBlock(), createElementBlock("p", _hoisted_24, "当前范围内暂无考试维度数据"))
            : (openBlock(), createElementBlock("div", _hoisted_25, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(dims.value, (d) => {
                  return (openBlock(), createElementBlock("article", {
                    key: d.dimId,
                    class: normalizeClass(["yjg-dim", { 'is-selected': dimId.value === d.dimId }]),
                    title: d.dimName,
                    onClick: $event => (onDimClick(d))
                  }, [
                    createElementVNode("div", _hoisted_27, toDisplayString(d.dimName), 1),
                    createElementVNode("div", _hoisted_28, [
                      createTextVNode(toDisplayString(fmt(d.avgScore)), 1),
                      _cache[12] || (_cache[12] = createElementVNode("em", null, "分", -1))
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      createElementVNode("i", {
                        style: normalizeStyle({ width: pct(d.doneRate) })
                      }, null, 4)
                    ]),
                    createElementVNode("div", _hoisted_30, [
                      createElementVNode("span", null, "已评 " + toDisplayString(d.scoredCnt) + "/" + toDisplayString(d.expectCnt), 1),
                      createElementVNode("span", null, toDisplayString(d.taskCnt) + " 个任务", 1)
                    ])
                  ], 10, _hoisted_26))
                }), 128))
              ]))
    ]),
    createElementVNode("section", _hoisted_31, [
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((activeTab).value = $event)),
        class: "yjg-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: '分值段分布（' + bucketTotal.value + '）',
            name: "score"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_32, [
                createElementVNode("div", {
                  ref_key: "scoreRef",
                  ref: scoreRef,
                  class: "yjg-chart"
                }, null, 512),
                (!bucketTotal.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_33, "当前范围暂无评分记录"))
                  : createCommentVNode("", true)
              ])
            ]),
            _: 1
          }, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '轮次差分布（' + roundTotal.value + '）',
            name: "round"
          }, {
            default: withCtx(() => [
              createElementVNode("div", _hoisted_34, [
                createElementVNode("div", {
                  ref_key: "roundRef",
                  ref: roundRef,
                  class: "yjg-chart"
                }, null, 512),
                (!roundTotal.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_35, "暂无第二轮评分记录"))
                  : createCommentVNode("", true)
              ])
            ]),
            _: 1
          }, 8, ["label"])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      _cache[13] || (_cache[13] = createElementVNode("p", { class: "yjg-charts__tip" }, "点柱＝按该段筛选下方清单（替换式，再点同柱取消）；轮次差＝该轮得分与本任务第一轮均分之差。", -1))
    ]),
    createElementVNode("section", _hoisted_36, [
      createElementVNode("div", _hoisted_37, [
        createElementVNode("div", null, [
          _cache[14] || (_cache[14] = createElementVNode("h2", { class: "yjg-list__title" }, "题目得分清单", -1)),
          createElementVNode("p", _hoisted_38, "共 " + toDisplayString(list.total) + " 条 · 每页 " + toDisplayString(perPage.value) + " 条 · 按评分时间倒序", 1)
        ]),
        (activeDim.value || activeBucket.value)
          ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "yjg-btn yjg-btn--mini",
              onClick: clearAll
            }, "清除筛选"))
          : createCommentVNode("", true)
      ]),
      (list.error)
        ? (openBlock(), createElementBlock("p", _hoisted_39, [
            createTextVNode(toDisplayString(list.error) + " ", 1),
            createElementVNode("button", {
              class: "yjg-btn yjg-btn--mini",
              onClick: loadList
            }, "重试")
          ]))
        : createCommentVNode("", true),
      withDirectives((openBlock(), createBlock(_component_el_table, {
        data: list.rows,
        size: "small",
        class: "yjg-table",
        "empty-text": "没有符合条件的题目得分",
        onRowClick: openComment
      }, {
        default: withCtx(() => [
          createVNode(_component_el_table_column, {
            label: "题序",
            width: "72"
          }, {
            default: withCtx(({ row }) => [
              createElementVNode("span", _hoisted_40, toDisplayString(row.questionNo), 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            prop: "sectionName",
            label: "所属题组",
            "min-width": "150",
            "show-overflow-tooltip": ""
          }),
          createVNode(_component_el_table_column, {
            prop: "examName",
            label: "考试",
            "min-width": "200",
            "show-overflow-tooltip": ""
          }),
          createVNode(_component_el_table_column, {
            prop: "taskName",
            label: "任务",
            "min-width": "200",
            "show-overflow-tooltip": ""
          }),
          createVNode(_component_el_table_column, {
            label: "单题得分",
            width: "104",
            align: "right"
          }, {
            default: withCtx(({ row }) => [
              createElementVNode("b", {
                class: normalizeClass(["yjg-score", scoreTone(row)])
              }, toDisplayString(fmt(row.scoreValue)), 3)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "轮次",
            width: "76",
            align: "center"
          }, {
            default: withCtx(({ row }) => [
              createElementVNode("span", {
                class: normalizeClass(["yjg-round", { 'is-second': Number(row.scoreRound) >= 2 }])
              }, "第 " + toDisplayString(row.scoreRound) + " 轮", 3)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            prop: "markerName",
            label: "评分人",
            width: "96"
          }),
          createVNode(_component_el_table_column, {
            prop: "scoreTime",
            label: "评分时间",
            width: "140"
          }),
          createVNode(_component_el_table_column, {
            label: "操作",
            width: "160",
            fixed: "right"
          }, {
            default: withCtx(({ row }) => [
              createElementVNode("button", {
                class: "yjg-link",
                onClick: withModifiers($event => (openTask(row)), ["stop"])
              }, "看任务", 8, _hoisted_41),
              createElementVNode("button", {
                class: "yjg-link yjg-link--accent",
                onClick: withModifiers($event => (goTarget('yuejuan-pingfen', row)), ["stop"])
              }, "去重评", 8, _hoisted_42)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["data"])), [
        [_directive_loading, list.loading]
      ]),
      createElementVNode("div", _hoisted_43, [
        createVNode(_component_el_pagination, {
          "current-page": page.value,
          "page-size": perPage.value,
          total: list.total,
          layout: "prev, pager, next, total",
          background: "",
          onCurrentChange: onPageChange
        }, null, 8, ["current-page", "page-size", "total"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: taskDlg.open,
      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((taskDlg.open) = $event)),
      title: "阅卷任务（只读）",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "yjg-dlg"
    }, {
      default: withCtx(() => [
        _cache[15] || (_cache[15] = createElementVNode("p", { class: "yjg-dlg__tip" }, "任务属性以平台生成的阅卷任务表单只读渲染；修改仍在阅卷任务台账完成，本页不手写 CRUD。", -1)),
        (taskDlg.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: taskDlg.path,
              mode: 'view',
              id: taskDlg.id
            }, null, 8, ["path", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: commentDlg.open,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((commentDlg.open) = $event)),
      title: "评分评语",
      width: "640px",
      "align-center": "",
      "append-to-body": "",
      class: "yjg-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--ghost",
          onClick: _cache[4] || (_cache[4] = $event => (commentDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "题序" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(commentDlg.row ? commentDlg.row.questionNo : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "单题得分" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(commentDlg.row ? fmt(commentDlg.row.scoreValue) : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "轮次" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(commentDlg.row ? '第 ' + commentDlg.row.scoreRound + ' 轮' : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "评分时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(commentDlg.row ? commentDlg.row.scoreTime : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "题组",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(commentDlg.row ? commentDlg.row.sectionName : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "评语",
              span: 2
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_44, toDisplayString(commentDlg.row ? commentDlg.row.scoreComment : '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: navDlg.open,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((navDlg.open) = $event)),
      title: "前往目标页",
      width: "560px",
      "align-center": "",
      "append-to-body": "",
      class: "yjg-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--ghost",
          disabled: navLoading.value,
          onClick: recheckNav
        }, toDisplayString(navLoading.value ? '检测中…' : '重新检测'), 9, _hoisted_45),
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--primary",
          onClick: _cache[6] || (_cache[6] = $event => (navDlg.open = false))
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
                createTextVNode(toDisplayString(navDlg.pageName || navDlg.pageCode), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "目标路由" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(navDlg.routePath), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "发布状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(navDlg.publishedCnt > 0 ? '已发布' : '未发布'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "携带参数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(navDlg.paramsText || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[16] || (_cache[16] = createElementVNode("p", { class: "yjg-dlg__tip" }, " 目标页尚未发布，已按占位模态兜底：发布后本按钮将带当前参数直接打开该页，不再出现本提示。 ", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-0e519403"]]);

export { Page, Page as default };
