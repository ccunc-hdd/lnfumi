const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, toDisplayString, normalizeClass, createCommentVNode, withDirectives, vShow  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "hz-page",
  "data-page-archetype": "A9"
};
const _hoisted_2 = {
  class: "hz-filter",
  "aria-label": "学期筛选与导出"
};
const _hoisted_3 = { class: "hz-filter__left" };
const _hoisted_4 = { class: "hz-chip" };
const _hoisted_5 = { class: "hz-chip hz-chip--muted" };
const _hoisted_6 = { class: "hz-filter__stamp" };
const _hoisted_7 = { class: "hz-filter__right" };
const _hoisted_8 = ["disabled"];
const _hoisted_9 = ["disabled"];
const _hoisted_10 = {
  key: 0,
  class: "hz-error"
};
const _hoisted_11 = {
  class: "hz-kpis",
  "aria-label": "学期 KPI"
};
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "hz-kpi__label" };
const _hoisted_14 = { class: "hz-kpi__value" };
const _hoisted_15 = { class: "hz-kpi__sub" };
const _hoisted_16 = {
  class: "hz-depts",
  "aria-label": "院系折叠"
};
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "hz-dept__name" };
const _hoisted_19 = { class: "hz-dept__meta" };
const _hoisted_20 = {
  key: 0,
  class: "hz-depts__empty"
};
const _hoisted_21 = { class: "hz-main" };
const _hoisted_22 = {
  class: "hz-timeline",
  "aria-label": "学期时间轴"
};
const _hoisted_23 = {
  key: 0,
  class: "hz-state"
};
const _hoisted_24 = {
  key: 1,
  class: "hz-state hz-state--empty"
};
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "hz-month__name" };
const _hoisted_27 = { class: "hz-month__count" };
const _hoisted_28 = ["onClick"];
const _hoisted_29 = { class: "hz-node__head" };
const _hoisted_30 = { class: "hz-node__dept" };
const _hoisted_31 = { class: "hz-node__date" };
const _hoisted_32 = {
  key: 0,
  class: "hz-node__badge"
};
const _hoisted_33 = {
  key: 1,
  class: "hz-node__badge hz-node__badge--ok"
};
const _hoisted_34 = { class: "hz-node__name" };
const _hoisted_35 = { class: "hz-node__meta" };
const _hoisted_36 = { class: "hz-pager" };
const _hoisted_37 = {
  class: "hz-detail",
  "aria-label": "节点详情"
};
const _hoisted_38 = { class: "hz-detail__head" };
const _hoisted_39 = {
  key: 0,
  class: "hz-state hz-state--empty"
};
const _hoisted_40 = { class: "hz-detail__name" };
const _hoisted_41 = { class: "hz-detail__sub" };
const _hoisted_42 = { class: "hz-detail__grid" };
const _hoisted_43 = { class: "hz-detail__cell" };
const _hoisted_44 = { class: "hz-detail__cell" };
const _hoisted_45 = { class: "hz-detail__cell" };
const _hoisted_46 = { class: "hz-detail__cell" };
const _hoisted_47 = { class: "hz-detail__rows" };
const _hoisted_48 = {
  key: 0,
  class: "hz-alert"
};
const _hoisted_49 = {
  key: 1,
  class: "hz-alert hz-alert--ok"
};
const _hoisted_50 = { class: "hz-detail__foot" };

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
  terms: '/api/lc/data-service/jg_hz_term_options',
  kpi: '/api/lc/data-service/jg_hz_kpi',
  nodes: '/api/lc/data-service/jg_hz_nodes',
  depts: '/api/lc/data-service/jg_hz_dept_groups'
};

const FORM_PATH = '/app/' + APP_ID + '/dynamic/lc_exam_summary_lnfumi/form';

const KPI_CARDS = [
  { key: 'exam', label: '考试场次', field: 'examCnt', unit: '' },
  { key: 'candidate', label: '参考人次', field: 'candidateCnt', unit: '' },
  { key: 'absent', label: '缺考人次', field: 'absentCnt', unit: '' },
  { key: 'pass', label: '平均及格率', field: 'passRate', unit: '%' },
  { key: 'abnormal', label: '异常场次', field: 'abnormalCnt', unit: '' }
];

const termOptions = ref([]);
const termId = ref('');
const termsLoading = ref(false);
const loading = ref(false);
const error = ref('');
const nodes = ref([]);
const depts = ref([]);
const currentId = ref('');
const collapsedDepts = ref([]);
const abnormalOnly = ref(false);
const monthCollapsed = reactive({});
const page = ref(1);
const perPage = ref(10);
const exporting = ref(false);

const kpi = reactive({
  termLabel: '',
  nodeCnt: 0,
  monthCnt: 0,
  examCnt: 0,
  candidateCnt: 0,
  absentCnt: 0,
  absentRate: 0,
  avgScore: 0,
  passRate: 0,
  abnormalCnt: 0,
  beginTime: '',
  endTime: '',
  dataTime: ''
});

let seq = 0;

const termLabel = computed(() => {
  const hit = termOptions.value.find((opt) => opt.termId === termId.value);
  return hit ? hit.termLabel : '';
});

const abnormalTotal = computed(() => {
  return nodes.value.filter((node) => isAbnormal(node)).length;
});

const filteredNodes = computed(() => {
  return nodes.value.filter((node) => {
    if (collapsedDepts.value.indexOf(node.deptName) >= 0) return false;
    if (abnormalOnly.value && !isAbnormal(node)) return false;
    return true;
  });
});

const pagedNodes = computed(() => {
  const start = (page.value - 1) * perPage.value;
  return filteredNodes.value.slice(start, start + perPage.value);
});

const monthGroups = computed(() => {
  const map = new Map();
  pagedNodes.value.forEach((node) => {
    const key = node.monthKey || '未分月';
    if (!map.has(key)) map.set(key, []);
    map.get(key).push(node);
  });
  return [...map.entries()].map(([monthKey, list]) => ({ monthKey, nodes: list }));
});

const current = computed(() => {
  return nodes.value.find((node) => node.nodeId === currentId.value) || null;
});

const emptyText = computed(() => {
  if (!nodes.value.length) return '该学期暂无汇总记录，可切换其它学期查看';
  if (abnormalOnly.value) return '该学期没有缺考率 ≥15% 的异常场次，点「异常场次」卡可取消筛选';
  return '当前筛选下没有节点，展开院系或取消筛选后重试';
});

function isAbnormal(node) {
  return node && Number(node.abnormal) === 1;
}

function rateText(value) {
  if (value === null || value === undefined || value === '') return '无数据';
  const num = Number(value);
  return Number.isNaN(num) ? '无数据' : num.toFixed(1) + '%';
}

function scoreText(value) {
  if (value === null || value === undefined || value === '') return '无数据';
  const num = Number(value);
  return Number.isNaN(num) ? '无数据' : num.toFixed(2);
}

function kpiText(card) {
  const value = kpi[card.field];
  if (value === null || value === undefined || value === '') return '0';
  if (card.unit === '%') return Number(value).toFixed(1) + '%';
  return String(value);
}

function kpiSub(card) {
  if (card.key === 'absent') return '缺考率 ' + rateText(kpi.absentRate);
  if (card.key === 'pass') return '按节点等权平均';
  if (card.key === 'abnormal') return '缺考率 ≥15%';
  if (card.key === 'exam') return kpi.monthCnt ? '跨 ' + kpi.monthCnt + ' 个月' : '学期内合计';
  return '各场次相加';
}

function isKpiActive(key) {
  return key === 'abnormal' && abnormalOnly.value;
}

function onKpiClick(key) {
  if (key !== 'abnormal') return;
  abnormalOnly.value = !abnormalOnly.value;
  page.value = 1;
}

function isDeptFolded(name) {
  return collapsedDepts.value.indexOf(name) >= 0;
}

function toggleDept(name) {
  const idx = collapsedDepts.value.indexOf(name);
  if (idx >= 0) collapsedDepts.value.splice(idx, 1);
  else collapsedDepts.value.push(name);
  page.value = 1;
}

function resetDepts() {
  collapsedDepts.value = [];
  abnormalOnly.value = false;
  page.value = 1;
}

function isMonthCollapsed(key) {
  return !!monthCollapsed[key];
}

function toggleMonth(key) {
  monthCollapsed[key] = !monthCollapsed[key];
}

function onPage(value) {
  page.value = value;
}

function selectNode(node) {
  currentId.value = node.nodeId;
}

function callService(url, params) {
  return request({ url, method: 'post', data: params || {} }).then((res) => {
    if (res && res.code !== undefined && Number(res.code) !== 200) {
      throw new Error(res.msg || '接口异常');
    }
    const data = res && res.data !== undefined ? res.data : res;
    if (Array.isArray(data)) return { rows: data, total: data.length };
    return {
      rows: Array.isArray(data && data.rows) ? data.rows : [],
      total: data && data.total !== undefined ? Number(data.total) : 0
    };
  });
}

function firstRow(data) {
  const rows = data && data.rows ? data.rows : [];
  return rows.length ? rows[0] : {};
}

async function loadTerms() {
  termsLoading.value = true;
  try {
    const data = await callService(SVC.terms, {});
    termOptions.value = (data.rows || []).map((row) => ({
      termId: String(row.termId),
      termLabel: String(row.termLabel || ''),
      nodeCnt: Number(row.nodeCnt || 0),
      abnormalCnt: Number(row.abnormalCnt || 0),
      dataTime: String(row.dataTime || '')
    }));
    if (!termId.value && termOptions.value.length) {
      // 默认学期：服务按 node_name 倒序返回，首项即最近学期
      termId.value = termOptions.value[0].termId;
    }
  } catch (e) {
    error.value = '学期选项加载失败：' + ((e && e.message) || '未知原因');
  } finally {
    termsLoading.value = false;
  }
}

async function loadAll(keepSelection) {
  const mine = ++seq;
  loading.value = true;
  error.value = '';
  try {
    const params = { termId: termId.value };
    const [kpiData, nodeData, deptData] = await Promise.all([
      callService(SVC.kpi, Object.assign({ page: 1, perPage: 1 }, params)),
      callService(SVC.nodes, Object.assign({ page: 1, perPage: 500 }, params)),
      callService(SVC.depts, Object.assign({ page: 1, perPage: 200 }, params))
    ]);
    if (mine !== seq) return;
    const head = firstRow(kpiData);
    Object.keys(kpi).forEach((key) => {
      if (head[key] !== undefined && head[key] !== null) kpi[key] = head[key];
    });
    kpi.nodeCnt = Number(head.nodeCnt || 0);
    kpi.monthCnt = Number(head.monthCnt || 0);
    kpi.examCnt = Number(head.examCnt || 0);
    kpi.candidateCnt = Number(head.candidateCnt || 0);
    kpi.absentCnt = Number(head.absentCnt || 0);
    kpi.abnormalCnt = Number(head.abnormalCnt || 0);
    kpi.absentRate = Number(head.absentRate || 0);
    kpi.passRate = Number(head.passRate || 0);
    kpi.avgScore = Number(head.avgScore || 0);
    nodes.value = (nodeData.rows || []).map((row) => ({
      nodeId: String(row.nodeId),
      summaryName: String(row.summaryName || ''),
      deptName: String(row.deptName || '未标注院系'),
      summaryDate: String(row.summaryDate || ''),
      summaryTime: String(row.summaryTime || ''),
      monthKey: String(row.monthKey || ''),
      examCount: Number(row.examCount || 0),
      candidateCount: Number(row.candidateCount || 0),
      absentCount: Number(row.absentCount || 0),
      absentRate: row.absentRate === null || row.absentRate === undefined ? null : Number(row.absentRate),
      avgScore: row.avgScore === null || row.avgScore === undefined ? null : Number(row.avgScore),
      passRate: row.passRate === null || row.passRate === undefined ? null : Number(row.passRate),
      abnormal: Number(row.abnormal || 0),
      termLabel: String(row.termLabel || '')
    }));
    depts.value = (deptData.rows || []).map((row) => ({
      deptName: String(row.deptName || '未标注院系'),
      nodeCnt: Number(row.nodeCnt || 0),
      candidateCnt: Number(row.candidateCnt || 0),
      absentCnt: Number(row.absentCnt || 0),
      abnormalCnt: Number(row.abnormalCnt || 0),
      absentRate: row.absentRate === null || row.absentRate === undefined ? null : Number(row.absentRate)
    }));
    const stillVisible = nodes.value.some((node) => node.nodeId === currentId.value);
    if (!keepSelection || !stillVisible) {
      currentId.value = nodes.value.length ? nodes.value[0].nodeId : '';
    }
    page.value = 1;
  } catch (e) {
    if (mine !== seq) return;
    error.value = '学期数据加载失败：' + ((e && e.message) || '未知原因');
  } finally {
    if (mine === seq) loading.value = false;
  }
}

function onTermChange() {
  collapsedDepts.value = [];
  abnormalOnly.value = false;
  page.value = 1;
  loadAll(false);
}

function reload(showToast) {
  loadAll(true).then(() => {
    if (showToast && !error.value) ElMessage.success('已刷新当前学期汇总');
  });
}

function openForm(node) {
  if (!node) return;
  formDlg.id = node.nodeId;
  formDlg.mode = 'view';
  formDlg.path = FORM_PATH + '?id=' + node.nodeId;
  formDlg.open = true;
}

const formDlg = reactive({ open: false, path: '', id: '', mode: 'view' });

function onFormSuccess() {
  formDlg.open = false;
}

function onFormSwitch(mode) {
  formDlg.mode = mode || 'view';
}

function copyName(node) {
  if (!node) return;
  const text = node.summaryName;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(
      () => ElMessage.success('已复制汇总名'),
      () => ElMessage.warning('复制失败，请手动选择文本')
    );
    return;
  }
  ElMessage.warning('当前浏览器不支持一键复制，请手动选择文本');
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
  if (!nodes.value.length) {
    ElMessage.warning('当前学期没有可导出的节点');
    return;
  }
  exporting.value = true;
  try {
    const label = termLabel.value || kpi.termLabel || '学期汇总';
    const lines = [];
    lines.push(['学期', '院系', '场次', '参考', '缺考', '均分', '及格率'].map(csvCell).join(','));
    nodes.value.forEach((node) => {
      lines.push([
        node.termLabel || label,
        node.deptName,
        node.examCount,
        node.candidateCount,
        node.absentCount,
        scoreText(node.avgScore),
        rateText(node.passRate)
      ].map(csvCell).join(','));
    });
    const csv = '\uFEFF' + lines.join('\r\n');
    const name = '考试结果汇总_' + label + '_' + nodes.value.length + '行_' + Date.now() + '.csv';
    hostDownload('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), {}, name);
    ElMessage.success('已导出 ' + nodes.value.length + ' 行（学期×院系汇总）');
  } catch (e) {
    ElMessage.error('导出失败，请重试');
  } finally {
    exporting.value = false;
  }
}

onMounted(async () => {
  await loadTerms();
  await loadAll(false);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[9] || (_cache[9] = createElementVNode("span", { class: "hz-filter__label" }, "学期", -1)),
        createVNode(_component_el_select, {
          modelValue: termId.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((termId).value = $event)),
          class: "hz-filter__select",
          size: "small",
          filterable: "",
          placeholder: "选择学期",
          loading: termsLoading.value,
          onChange: onTermChange
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(termOptions.value, (opt) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: opt.termId,
                label: opt.termLabel + '（' + opt.nodeCnt + ' 个节点）',
                value: opt.termId
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "loading"]),
        createElementVNode("span", _hoisted_4, [
          _cache[6] || (_cache[6] = createTextVNode("节点 ", -1)),
          createElementVNode("b", null, toDisplayString(nodes.value.length), 1)
        ]),
        createElementVNode("span", {
          class: normalizeClass(["hz-chip hz-chip--bad", { 'is-off': !abnormalTotal.value }])
        }, [
          _cache[7] || (_cache[7] = createTextVNode("异常 ", -1)),
          createElementVNode("b", null, toDisplayString(abnormalTotal.value), 1)
        ], 2),
        createElementVNode("span", _hoisted_5, [
          _cache[8] || (_cache[8] = createTextVNode("院系 ", -1)),
          createElementVNode("b", null, toDisplayString(depts.value.length), 1)
        ]),
        createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(kpi.dataTime || '待取数'), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("button", {
          class: "hz-btn",
          disabled: exporting.value || !nodes.value.length,
          onClick: doExport
        }, [
          _cache[10] || (_cache[10] = createElementVNode("i", { class: "fa-solid fa-download" }, null, -1)),
          createTextVNode(" " + toDisplayString(exporting.value ? '导出中…' : '导出汇总'), 1)
        ], 8, _hoisted_8),
        createElementVNode("button", {
          class: "hz-btn hz-btn--plain",
          disabled: loading.value,
          onClick: _cache[1] || (_cache[1] = $event => (reload(true)))
        }, [
          createElementVNode("i", {
            class: normalizeClass(["fa-solid fa-rotate", { 'hz-spin': loading.value }])
          }, null, 2),
          createTextVNode(" " + toDisplayString(loading.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_9)
      ])
    ]),
    (error.value)
      ? (openBlock(), createElementBlock("p", _hoisted_10, [
          _cache[11] || (_cache[11] = createElementVNode("i", { class: "fa-solid fa-triangle-exclamation" }, null, -1)),
          createTextVNode(" " + toDisplayString(error.value) + " ", 1),
          createElementVNode("button", {
            class: "hz-error__retry",
            onClick: _cache[2] || (_cache[2] = $event => (reload(false)))
          }, "重试")
        ]))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_11, [
      (openBlock(), createElementBlock(Fragment, null, renderList(KPI_CARDS, (card) => {
        return createElementVNode("button", {
          key: card.key,
          class: normalizeClass(["hz-kpi", { 'is-active': isKpiActive(card.key), 'is-bad': card.key === 'abnormal' && abnormalTotal.value > 0 }]),
          onClick: $event => (onKpiClick(card.key))
        }, [
          createElementVNode("span", _hoisted_13, toDisplayString(card.label), 1),
          createElementVNode("strong", _hoisted_14, toDisplayString(kpiText(card)), 1),
          createElementVNode("span", _hoisted_15, toDisplayString(kpiSub(card)), 1)
        ], 10, _hoisted_12)
      }), 64))
    ]),
    createElementVNode("section", _hoisted_16, [
      createElementVNode("button", {
        class: normalizeClass(["hz-dept hz-dept--all", { 'is-active': !collapsedDepts.value.length }]),
        onClick: resetDepts
      }, " 全部院系 ", 2),
      (openBlock(true), createElementBlock(Fragment, null, renderList(depts.value, (d) => {
        return (openBlock(), createElementBlock("button", {
          key: d.deptName,
          class: normalizeClass(["hz-dept", { 'is-folded': isDeptFolded(d.deptName), 'is-bad': Number(d.abnormalCnt) > 0 }]),
          onClick: $event => (toggleDept(d.deptName))
        }, [
          createElementVNode("span", _hoisted_18, toDisplayString(d.deptName), 1),
          createElementVNode("span", _hoisted_19, toDisplayString(d.nodeCnt) + " 场 · 异常 " + toDisplayString(d.abnormalCnt), 1)
        ], 10, _hoisted_17))
      }), 128)),
      (!depts.value.length && !loading.value)
        ? (openBlock(), createElementBlock("span", _hoisted_20, "该学期无院系分组"))
        : createCommentVNode("", true)
    ]),
    createElementVNode("div", _hoisted_21, [
      createElementVNode("section", _hoisted_22, [
        (loading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_23, [
              createVNode(_component_el_skeleton, {
                rows: 6,
                animated: ""
              }),
              _cache[12] || (_cache[12] = createElementVNode("span", { class: "hz-state__tip" }, "正在加载该学期汇总节点…", -1))
            ]))
          : (!monthGroups.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_24, [
                _cache[13] || (_cache[13] = createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1)),
                createElementVNode("p", null, toDisplayString(emptyText.value), 1),
                (filteredNodes.value.length === 0 && nodes.value.length)
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "hz-btn hz-btn--plain",
                      onClick: resetDepts
                    }, " 展开全部院系 "))
                  : createCommentVNode("", true)
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(monthGroups.value, (group) => {
                  return (openBlock(), createElementBlock("div", {
                    key: group.monthKey,
                    class: "hz-month"
                  }, [
                    createElementVNode("button", {
                      class: "hz-month__head",
                      onClick: $event => (toggleMonth(group.monthKey))
                    }, [
                      createElementVNode("span", _hoisted_26, toDisplayString(group.monthKey), 1),
                      createElementVNode("span", _hoisted_27, toDisplayString(group.nodes.length) + " 场", 1),
                      createElementVNode("i", {
                        class: normalizeClass(["fa-solid", isMonthCollapsed(group.monthKey) ? 'fa-chevron-right' : 'fa-chevron-down'])
                      }, null, 2)
                    ], 8, _hoisted_25),
                    withDirectives(createVNode(_component_el_timeline, { class: "hz-timeline__list" }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(group.nodes, (node) => {
                          return (openBlock(), createBlock(_component_el_timeline_item, {
                            key: node.nodeId,
                            timestamp: node.summaryTime,
                            placement: "top",
                            color: isAbnormal(node) ? '#C24B4B' : '#1B5FA8'
                          }, {
                            default: withCtx(() => [
                              createElementVNode("button", {
                                class: normalizeClass(["hz-node", { 'is-active': node.nodeId === currentId.value, 'is-bad': isAbnormal(node) }]),
                                onClick: $event => (selectNode(node))
                              }, [
                                createElementVNode("span", _hoisted_29, [
                                  createElementVNode("span", _hoisted_30, toDisplayString(node.deptName), 1),
                                  createElementVNode("span", _hoisted_31, toDisplayString(node.summaryDate), 1),
                                  (isAbnormal(node))
                                    ? (openBlock(), createElementBlock("span", _hoisted_32, "缺考率 ≥15%"))
                                    : (openBlock(), createElementBlock("span", _hoisted_33, "正常"))
                                ]),
                                createElementVNode("span", _hoisted_34, toDisplayString(node.summaryName), 1),
                                createElementVNode("span", _hoisted_35, [
                                  _cache[14] || (_cache[14] = createTextVNode(" 场次 ", -1)),
                                  createElementVNode("b", null, toDisplayString(node.examCount), 1),
                                  _cache[15] || (_cache[15] = createTextVNode(" 参考 ", -1)),
                                  createElementVNode("b", null, toDisplayString(node.candidateCount), 1),
                                  _cache[16] || (_cache[16] = createTextVNode(" 缺考 ", -1)),
                                  createElementVNode("b", null, toDisplayString(node.absentCount), 1),
                                  _cache[17] || (_cache[17] = createTextVNode(" 缺考率 ", -1)),
                                  createElementVNode("b", null, toDisplayString(rateText(node.absentRate)), 1),
                                  _cache[18] || (_cache[18] = createTextVNode(" 均分 ", -1)),
                                  createElementVNode("b", null, toDisplayString(scoreText(node.avgScore)), 1),
                                  _cache[19] || (_cache[19] = createTextVNode(" 及格率 ", -1)),
                                  createElementVNode("b", null, toDisplayString(rateText(node.passRate)), 1)
                                ])
                              ], 10, _hoisted_28)
                            ]),
                            _: 2
                          }, 1032, ["timestamp", "color"]))
                        }), 128))
                      ]),
                      _: 2
                    }, 1536), [
                      [vShow, !isMonthCollapsed(group.monthKey)]
                    ])
                  ]))
                }), 128)),
                createElementVNode("div", _hoisted_36, [
                  createVNode(_component_el_pagination, {
                    small: "",
                    background: "",
                    layout: "total, prev, pager, next",
                    total: filteredNodes.value.length,
                    "page-size": perPage.value,
                    "current-page": page.value,
                    onCurrentChange: onPage
                  }, null, 8, ["total", "page-size", "current-page"])
                ])
              ], 64))
      ]),
      createElementVNode("aside", _hoisted_37, [
        createElementVNode("div", _hoisted_38, [
          _cache[20] || (_cache[20] = createElementVNode("span", { class: "hz-detail__title" }, "场次详情", -1)),
          (current.value)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(["hz-detail__tag", { 'is-bad': isAbnormal(current.value) }])
              }, toDisplayString(isAbnormal(current.value) ? '异常场次' : '正常场次'), 3))
            : createCommentVNode("", true)
        ]),
        (!current.value)
          ? (openBlock(), createElementBlock("div", _hoisted_39, [...(_cache[21] || (_cache[21] = [
              createElementVNode("i", { class: "fa-regular fa-hand-pointer" }, null, -1),
              createElementVNode("p", null, "点左侧时间轴节点查看该场次的参考、缺考、均分与及格率", -1)
            ]))]))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("p", _hoisted_40, toDisplayString(current.value.summaryName), 1),
              createElementVNode("p", _hoisted_41, toDisplayString(current.value.deptName) + " · " + toDisplayString(current.value.summaryTime), 1),
              createElementVNode("div", _hoisted_42, [
                createElementVNode("div", _hoisted_43, [
                  _cache[22] || (_cache[22] = createElementVNode("span", null, "参考人数", -1)),
                  createElementVNode("strong", null, toDisplayString(current.value.candidateCount), 1)
                ]),
                createElementVNode("div", _hoisted_44, [
                  _cache[23] || (_cache[23] = createElementVNode("span", null, "缺考人数", -1)),
                  createElementVNode("strong", {
                    class: normalizeClass({ 'is-bad': isAbnormal(current.value) })
                  }, toDisplayString(current.value.absentCount), 3)
                ]),
                createElementVNode("div", _hoisted_45, [
                  _cache[24] || (_cache[24] = createElementVNode("span", null, "平均分", -1)),
                  createElementVNode("strong", null, toDisplayString(scoreText(current.value.avgScore)), 1)
                ]),
                createElementVNode("div", _hoisted_46, [
                  _cache[25] || (_cache[25] = createElementVNode("span", null, "及格率", -1)),
                  createElementVNode("strong", null, toDisplayString(rateText(current.value.passRate)), 1)
                ])
              ]),
              createElementVNode("div", _hoisted_47, [
                createElementVNode("p", null, [
                  _cache[26] || (_cache[26] = createElementVNode("span", null, "考试场次", -1)),
                  createElementVNode("b", null, toDisplayString(current.value.examCount), 1)
                ]),
                createElementVNode("p", null, [
                  _cache[27] || (_cache[27] = createElementVNode("span", null, "缺考率", -1)),
                  createElementVNode("b", {
                    class: normalizeClass({ 'is-bad': isAbnormal(current.value) })
                  }, toDisplayString(rateText(current.value.absentRate)), 3)
                ]),
                createElementVNode("p", null, [
                  _cache[28] || (_cache[28] = createElementVNode("span", null, "所属学期", -1)),
                  createElementVNode("b", null, toDisplayString(current.value.termLabel || termLabel.value), 1)
                ])
              ]),
              (isAbnormal(current.value))
                ? (openBlock(), createElementBlock("p", _hoisted_48, [
                    _cache[29] || (_cache[29] = createElementVNode("i", { class: "fa-solid fa-triangle-exclamation" }, null, -1)),
                    createTextVNode(" 缺考率 " + toDisplayString(rateText(current.value.absentRate)) + " ≥ 15%，已计入异常场次，建议核对考场与参考名单 ", 1)
                  ]))
                : (openBlock(), createElementBlock("p", _hoisted_49, [
                    _cache[30] || (_cache[30] = createElementVNode("i", { class: "fa-solid fa-circle-check" }, null, -1)),
                    createTextVNode(" 缺考率 " + toDisplayString(rateText(current.value.absentRate)) + " 低于 15% 阈值，未计入异常 ", 1)
                  ])),
              createElementVNode("div", _hoisted_50, [
                createElementVNode("button", {
                  class: "hz-btn hz-btn--primary",
                  onClick: _cache[3] || (_cache[3] = $event => (openForm(current.value)))
                }, [...(_cache[31] || (_cache[31] = [
                  createElementVNode("i", { class: "fa-solid fa-up-right-from-square" }, null, -1),
                  createTextVNode(" 查看详情 ", -1)
                ]))]),
                createElementVNode("button", {
                  class: "hz-btn hz-btn--plain",
                  onClick: _cache[4] || (_cache[4] = $event => (copyName(current.value)))
                }, [...(_cache[32] || (_cache[32] = [
                  createElementVNode("i", { class: "fa-regular fa-copy" }, null, -1),
                  createTextVNode(" 复制汇总名 ", -1)
                ]))])
              ])
            ], 64))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((formDlg.open) = $event)),
      title: "汇总记录详情",
      width: "82%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "hz-dialog"
    }, {
      default: withCtx(() => [
        _cache[33] || (_cache[33] = createElementVNode("p", { class: "hz-dialog__tip" }, "打开平台生成的考试结果汇总表单（只读），字段校验、字典翻译与权限由生成页负责。", -1)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b30ef8b4"]]);

export { Page, Page as default };
