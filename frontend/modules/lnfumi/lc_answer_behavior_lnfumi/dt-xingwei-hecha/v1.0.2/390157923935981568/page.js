const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, createTextVNode, toDisplayString, normalizeClass, normalizeStyle, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "dt-xw-page",
  "data-page-archetype": "A9"
};
const _hoisted_2 = { class: "dt-xw-filter" };
const _hoisted_3 = { class: "dt-xw-filter__main" };
const _hoisted_4 = { class: "dt-xw-field" };
const _hoisted_5 = { class: "dt-xw-field" };
const _hoisted_6 = { class: "dt-xw-field" };
const _hoisted_7 = { class: "dt-xw-field" };
const _hoisted_8 = { class: "dt-xw-filter__side" };
const _hoisted_9 = { class: "dt-xw-scope" };
const _hoisted_10 = { class: "dt-xw-scope__time" };
const _hoisted_11 = ["disabled"];
const _hoisted_12 = ["disabled"];
const _hoisted_13 = { class: "dt-xw-stat" };
const _hoisted_14 = {
  key: 0,
  class: "dt-xw-stat__list"
};
const _hoisted_15 = {
  key: 1,
  class: "dt-xw-stat__list"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "dt-xw-bar__name" };
const _hoisted_18 = { class: "dt-xw-bar__track" };
const _hoisted_19 = { class: "dt-xw-bar__cnt" };
const _hoisted_20 = {
  key: 0,
  class: "dt-xw-error"
};
const _hoisted_21 = { class: "dt-xw-axis" };
const _hoisted_22 = {
  key: 0,
  class: "dt-xw-axis__body"
};
const _hoisted_23 = {
  key: 1,
  class: "dt-xw-axis__body"
};
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "dt-xw-node__card" };
const _hoisted_26 = { class: "dt-xw-node__top" };
const _hoisted_27 = { class: "dt-xw-node__time" };
const _hoisted_28 = {
  key: 0,
  class: "dt-xw-node__checked"
};
const _hoisted_29 = {
  key: 1,
  class: "dt-xw-node__pending"
};
const _hoisted_30 = { class: "dt-xw-node__meta" };
const _hoisted_31 = { class: "dt-xw-node__sheet" };
const _hoisted_32 = { class: "dt-xw-node__exam" };
const _hoisted_33 = {
  key: 0,
  class: "dt-xw-node__remark"
};
const _hoisted_34 = {
  key: 2,
  class: "dt-xw-empty"
};
const _hoisted_35 = { class: "dt-xw-axis__foot" };
const _hoisted_36 = { class: "dt-xw-axis__page" };
const _hoisted_37 = {
  key: 0,
  class: "dt-xw-drawer"
};
const _hoisted_38 = { class: "dt-xw-drawer__head" };
const _hoisted_39 = { class: "dt-xw-drawer__time" };
const _hoisted_40 = {
  key: 0,
  class: "dt-xw-node__checked"
};
const _hoisted_41 = {
  key: 1,
  class: "dt-xw-node__pending"
};
const _hoisted_42 = { class: "dt-xw-drawer__info" };
const _hoisted_43 = { class: "dt-xw-drawer__seg" };
const _hoisted_44 = { class: "dt-xw-drawer__seghead" };
const _hoisted_45 = {
  key: 0,
  class: "dt-xw-drawer__win"
};
const _hoisted_46 = {
  key: 0,
  class: "dt-xw-skeleton dt-xw-skeleton--node"
};
const _hoisted_47 = {
  key: 2,
  class: "dt-xw-error"
};
const _hoisted_48 = {
  key: 3,
  class: "dt-xw-empty dt-xw-empty--small"
};
const _hoisted_49 = { class: "dt-xw-drawer__form" };
const _hoisted_50 = { class: "dt-xw-drawer__ops" };
const _hoisted_51 = ["disabled"];
const DATA_URL = '/lowCode/data/lc_answer_behavior_lnfumi';
const PAGE_SIZE = 20;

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
  const hit = (typeof window !== 'undefined' ? window.location.pathname : '').match(/\/app\/([^/]+)/);
  return hit ? hit[1] : '';
})();

const SVC = {
  scope: '/api/lc/data-service/dt_xw_scope',
  filters: '/api/lc/data-service/dt_xw_filters',
  axis: '/api/lc/data-service/dt_xw_axis',
  stat: '/api/lc/data-service/dt_xw_type_stat',
  segment: '/api/lc/data-service/dt_xw_segment'
};
const RISK_TYPES = ['切屏', '断线重连'];

const filters = reactive({ examId: '', sheetId: '', typeId: '', range: [], startTime: '', endTime: '' });
const scope = reactive({
  behaviorTotal: 0, typeTotal: 0, checkedTotal: 0, pendingTotal: 0, sheetTotal: 0,
  firstDate: '', lastDate: '', dataTime: '', loading: false, error: ''
});
const opts = reactive({ exams: [], sheets: [], types: [], loading: false, error: '' });
const stat = reactive({ rows: [], loading: false, error: '' });
const axis = reactive({ rows: [], total: 0, page: 1, perPage: PAGE_SIZE, loading: false, error: '' });
const drawer = reactive({
  open: false, node: null, note: '', saving: false,
  seg: { rows: [], loading: false, error: '', inWindow: 0, anchorTime: '' }
});
const selectedId = ref('');
const exporting = ref(false);
const operator = ref('');
const seq = ref(0);

const maxCnt = computed(() => {
  const list = stat.rows.map((row) => Number(row.cnt) || 0);
  return list.length ? Math.max.apply(null, list) : 1;
});

const filterSummary = computed(() => {
  const parts = [];
  if (filters.examId) parts.push('考试已收窄');
  if (filters.sheetId) parts.push('答卷已收窄');
  if (filters.typeId) parts.push('仅看所选类型');
  if (filters.startTime || filters.endTime) parts.push('时间段已收窄');
  return parts.join(' · ');
});

function barWidth(cnt) {
  const value = Number(cnt) || 0;
  if (!value) return '0%';
  return Math.max(6, Math.round((value / maxCnt.value) * 100)) + '%';
}

function isRisk(name) {
  return RISK_TYPES.indexOf(name) >= 0;
}

function typeClass(name) {
  if (isRisk(name)) return 'is-risk';
  return 'is-normal';
}

function operatorOf(remark) {
  const text = String(remark || '');
  const hit = text.match(/操作人：([^｜]+)/);
  return hit ? hit[1] : '未记录';
}

function scoreText(row) {
  if (row.markStatus === '待阅') return '待阅';
  const value = row.answerScore;
  if (value === null || value === undefined || value === '') return '未回填';
  return Number(value).toFixed(1) + ' 分';
}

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
  const data = res.data;
  if (Array.isArray(data)) return { rows: data, total: data.length };
  return data || { rows: [], total: 0 };
}

function toRows(data) {
  if (!data) return { rows: [], total: 0 };
  if (Array.isArray(data)) return { rows: data, total: data.length };
  return { rows: data.rows || [], total: Number(data.total) || 0 };
}

function filterParams() {
  return {
    examId: filters.examId || '',
    sheetId: filters.sheetId || '',
    typeId: filters.typeId || '',
    startTime: filters.startTime || '',
    endTime: filters.endTime || ''
  };
}

async function loadWhoAmI() {
  try {
    const res = await request({
      url: '/getInfo',
      method: 'get',
      headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
    });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    operator.value = user.nickName || user.userName || '';
  } catch (e) {
    operator.value = '';
  }
}

async function loadScope() {
  scope.loading = true;
  scope.error = '';
  try {
    const data = await callService(SVC.scope, {});
    const row = toRows(data).rows[0] || {};
    scope.behaviorTotal = Number(row.behaviorTotal) || 0;
    scope.typeTotal = Number(row.typeTotal) || 0;
    scope.checkedTotal = Number(row.checkedTotal) || 0;
    scope.pendingTotal = Number(row.pendingTotal) || 0;
    scope.sheetTotal = Number(row.sheetTotal) || 0;
    scope.firstDate = row.firstDate || '';
    scope.lastDate = row.lastDate || '';
    scope.dataTime = row.dataTime || '';
  } catch (e) {
    scope.error = '范围数据加载失败，请刷新重试';
  } finally {
    scope.loading = false;
  }
}

async function loadOptions() {
  opts.loading = true;
  opts.error = '';
  try {
    const rows = toRows(await callService(SVC.filters, { examId: filters.examId || '' })).rows;
    opts.exams = rows.filter((row) => row.kind === 'exam');
    opts.sheets = rows.filter((row) => row.kind === 'sheet');
    opts.types = rows.filter((row) => row.kind === 'type');
  } catch (e) {
    opts.error = '筛选选项加载失败';
  } finally {
    opts.loading = false;
  }
}

async function loadStat() {
  stat.loading = true;
  stat.error = '';
  try {
    const rows = toRows(await callService(SVC.stat, {
      examId: filters.examId || '',
      sheetId: filters.sheetId || '',
      startTime: filters.startTime || '',
      endTime: filters.endTime || ''
    })).rows;
    stat.rows = rows;
  } catch (e) {
    stat.error = '分布数据加载失败';
  } finally {
    stat.loading = false;
  }
}

async function loadAxis(reset) {
  const token = seq.value + 1;
  seq.value = token;
  axis.loading = true;
  axis.error = '';
  if (reset) axis.page = 1;
  try {
    const params = filterParams();
    params.page = axis.page;
    params.perPage = axis.perPage;
    const data = toRows(await callService(SVC.axis, params));
    if (token !== seq.value) return;
    axis.rows = data.rows.map((row) => Object.assign({}, row, {
      checked: Number(row.checked) || 0,
      inWindow: Number(row.inWindow) || 0
    }));
    axis.total = data.total;
    if (filterSummary.value === '' && !selectedId.value && axis.rows.length) {
      selectedId.value = '';
    }
  } catch (e) {
    if (token === seq.value) axis.error = '时间轴加载失败';
  } finally {
    if (token === seq.value) axis.loading = false;
  }
}

function onFilterChange() {
  loadAxis(true);
  loadStat();
}

function onExamChange() {
  filters.sheetId = '';
  loadOptions();
  onFilterChange();
}

function onRangeChange(value) {
  const range = value || [];
  filters.startTime = range[0] || '';
  filters.endTime = range[1] || '';
  onFilterChange();
}

function onTypeClick(row) {
  if (filters.typeId === row.typeId) {
    filters.typeId = '';
    onFilterChange();
    return;
  }
  filters.typeId = row.typeId;
  loadStat();
  loadAxis(true).then(() => {
    if (axis.rows.length) {
      selectedId.value = axis.rows[0].behaviorId;
    }
  });
}

function onPageChange(page) {
  axis.page = page;
  loadAxis(false);
}

function resetFilters() {
  filters.examId = '';
  filters.sheetId = '';
  filters.typeId = '';
  filters.range = [];
  filters.startTime = '';
  filters.endTime = '';
  selectedId.value = '';
  loadOptions();
  loadAxis(true);
  loadStat();
}

async function refreshAll() {
  await Promise.all([loadScope(), loadOptions(), loadStat()]);
  await loadAxis(false);
  ElMessage.success('已刷新');
}

async function loadSegment(behaviorId) {
  drawer.seg.loading = true;
  drawer.seg.error = '';
  drawer.seg.rows = [];
  drawer.seg.inWindow = 0;
  try {
    const rows = toRows(await callService(SVC.segment, { behaviorId })).rows;
    drawer.seg.rows = rows;
    drawer.seg.inWindow = rows.some((row) => Number(row.inWindow) === 1) ? 1 : 0;
    drawer.seg.anchorTime = rows.length ? rows[0].anchorTime : '';
  } catch (e) {
    drawer.seg.error = '明细片段加载失败';
  } finally {
    drawer.seg.loading = false;
  }
}

function openNode(row) {
  selectedId.value = row.behaviorId;
  drawer.node = row;
  drawer.note = '';
  drawer.open = true;
  loadSegment(row.behaviorId);
}

async function submitCheck() {
  const note = String(drawer.note || '').trim();
  if (!note) {
    ElMessage.warning('请先填写核查结论');
    return;
  }
  if (!drawer.node) return;
  drawer.saving = true;
  try {
    const stamp = new Date();
    const pad = (n) => (n < 10 ? '0' + n : '' + n);
    const timeText = stamp.getFullYear() + '-' + pad(stamp.getMonth() + 1) + '-' + pad(stamp.getDate())
      + ' ' + pad(stamp.getHours()) + ':' + pad(stamp.getMinutes());
    const remark = '【核查】' + note + '｜操作人：' + (operator.value || '当前用户') + '｜' + timeText;
    const node = drawer.node;
    const res = await request({
      url: DATA_URL + '/' + node.behaviorId,
      method: 'put',
      data: {
        behavior_type: node.typeId || '',
        occur_time: node.occurTime || '',
        device_info: node.deviceInfo || '',
        ip_addr: node.ipAddr || '',
        behavior_remark: remark
      },
      headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
    });
    if (!res || (res.code !== 200 && res.code !== 0)) {
      throw new Error((res && (res.msg || res.message)) || '写入失败');
    }
    drawer.node.checked = 1;
    drawer.node.remark = remark;
    drawer.node.checkedTime = timeText;
    ElMessage.success('核查已保存');
    await Promise.all([loadScope(), loadStat()]);
    await loadAxis(false);
  } catch (e) {
    ElMessage.error('核查未保存，请重试');
  } finally {
    drawer.saving = false;
  }
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"';
}

async function doExport() {
  if (!axis.total) {
    ElMessage.warning('当前筛选没有可导出的行');
    return;
  }
  exporting.value = true;
  try {
    const params = filterParams();
    params.page = 1;
    params.perPage = 500;
    const rows = toRows(await callService(SVC.axis, params)).rows;
    const lines = [['答卷', '行为类型', '发生时间', '设备', 'IP', '核查备注'].join(',')];
    rows.forEach((row) => {
      const remark = row.checked ? row.remark : '待核查';
      lines.push([
        csvCell(row.sheetName),
        csvCell(row.typeName),
        csvCell(row.occurTime),
        csvCell(row.deviceInfo),
        csvCell(row.ipAddr),
        csvCell(remark)
      ].join(','));
    });
    const csv = '\uFEFF' + lines.join('\r\n');
    const name = '行为核查清单_' + new Date().getTime() + '.csv';
    const hostSave = typeof window.saveAs === 'function' ? window.saveAs : null;
    const hostDownload = typeof window.__HC_DOWNLOAD__ === 'function' ? window.__HC_DOWNLOAD__ : null;
    if (hostSave) {
      hostSave(new Blob([csv], { type: 'text/csv;charset=utf-8' }), name);
    } else if (hostDownload) {
      hostDownload('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), {}, name);
    } else {
      ElMessage.warning('下载器未注入，暂不能导出');
      return;
    }
    ElMessage.success('已导出 ' + rows.length + ' 行');
  } catch (e) {
    ElMessage.error('导出失败，请重试');
  } finally {
    exporting.value = false;
  }
}

onMounted(async () => {
  await Promise.all([loadWhoAmI(), loadScope(), loadOptions()]);
  await Promise.all([loadStat(), loadAxis(true)]);
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("label", _hoisted_4, [
          _cache[7] || (_cache[7] = createElementVNode("span", { class: "dt-xw-field__label" }, "考试", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.examId,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.examId) = $event)),
            class: "dt-xw-field__ctl",
            clearable: "",
            filterable: "",
            placeholder: "全部考试",
            disabled: opts.loading,
            onChange: onExamChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(opts.exams, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.optValue,
                  label: opt.optLabel,
                  value: opt.optValue
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "disabled"])
        ]),
        createElementVNode("label", _hoisted_5, [
          _cache[8] || (_cache[8] = createElementVNode("span", { class: "dt-xw-field__label" }, "答卷", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.sheetId,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.sheetId) = $event)),
            class: "dt-xw-field__ctl dt-xw-field__ctl--wide",
            clearable: "",
            filterable: "",
            placeholder: "全部答卷",
            disabled: opts.loading,
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(opts.sheets, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.optValue,
                  label: opt.optLabel,
                  value: opt.optValue
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue", "disabled"])
        ]),
        createElementVNode("label", _hoisted_6, [
          _cache[9] || (_cache[9] = createElementVNode("span", { class: "dt-xw-field__label" }, "行为类型", -1)),
          createVNode(_component_el_select, {
            modelValue: filters.typeId,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.typeId) = $event)),
            class: "dt-xw-field__ctl",
            clearable: "",
            placeholder: "全部类型",
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(opts.types, (opt) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: opt.optValue,
                  label: opt.optLabel + '（' + (opt.optExtra || '0') + '）',
                  value: opt.optValue
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("label", _hoisted_7, [
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "dt-xw-field__label" }, "时间段", -1)),
          createVNode(_component_el_date_picker, {
            modelValue: filters.range,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.range) = $event)),
            class: "dt-xw-field__ctl dt-xw-field__ctl--wide",
            type: "datetimerange",
            "value-format": "YYYY-MM-DD HH:mm:ss",
            "start-placeholder": "开始时间",
            "end-placeholder": "结束时间",
            clearable: true,
            onChange: onRangeChange
          }, null, 8, ["modelValue"])
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, [
          _cache[11] || (_cache[11] = createTextVNode(" 当前筛选 ", -1)),
          createElementVNode("b", null, toDisplayString(axis.total), 1),
          _cache[12] || (_cache[12] = createTextVNode(" 条 · 已核查 ", -1)),
          createElementVNode("b", null, toDisplayString(scope.checkedTotal), 1),
          _cache[13] || (_cache[13] = createTextVNode(" · 待核查 ", -1)),
          createElementVNode("b", null, toDisplayString(scope.pendingTotal), 1)
        ]),
        createElementVNode("span", _hoisted_10, "数据截至 " + toDisplayString(scope.dataTime || '取数中'), 1),
        createElementVNode("button", {
          type: "button",
          class: "dt-xw-btn",
          disabled: axis.loading,
          onClick: refreshAll
        }, [
          createElementVNode("i", {
            class: normalizeClass(["fa-solid fa-rotate", { 'is-spin': axis.loading }])
          }, null, 2),
          _cache[14] || (_cache[14] = createTextVNode(" 刷新 ", -1))
        ], 8, _hoisted_11),
        createElementVNode("button", {
          type: "button",
          class: "dt-xw-btn dt-xw-btn--ghost",
          disabled: exporting.value || !axis.total,
          onClick: doExport
        }, [
          _cache[15] || (_cache[15] = createElementVNode("i", { class: "fa-solid fa-file-arrow-down" }, null, -1)),
          createTextVNode(" " + toDisplayString(exporting.value ? '正在生成' : '导出核查清单'), 1)
        ], 8, _hoisted_12)
      ])
    ]),
    createElementVNode("section", _hoisted_13, [
      _cache[16] || (_cache[16] = createElementVNode("div", { class: "dt-xw-stat__head" }, [
        createElementVNode("span", { class: "dt-xw-stat__title" }, [
          createElementVNode("i", { class: "fa-solid fa-chart-simple" }),
          createTextVNode(" 行为类型分布")
        ]),
        createElementVNode("span", { class: "dt-xw-stat__hint" }, "点横条只看该类型并选中最近一条，再点还原")
      ], -1)),
      (stat.loading)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
              return createElementVNode("div", {
                key: 'sk' + n,
                class: "dt-xw-skeleton dt-xw-skeleton--bar"
              })
            }), 64))
          ]))
        : (openBlock(), createElementBlock("div", _hoisted_15, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(stat.rows, (row) => {
              return (openBlock(), createElementBlock("button", {
                key: row.typeId,
                type: "button",
                class: normalizeClass(["dt-xw-bar", { 'is-active': filters.typeId === row.typeId, 'is-zero': Number(row.cnt) === 0 }]),
                onClick: $event => (onTypeClick(row))
              }, [
                createElementVNode("span", {
                  class: normalizeClass(["dt-xw-bar__dot", typeClass(row.typeName)])
                }, null, 2),
                createElementVNode("span", _hoisted_17, toDisplayString(row.typeName), 1),
                createElementVNode("span", _hoisted_18, [
                  createElementVNode("span", {
                    class: "dt-xw-bar__fill",
                    style: normalizeStyle({ width: barWidth(row.cnt) })
                  }, null, 4)
                ]),
                createElementVNode("span", _hoisted_19, toDisplayString(row.cnt), 1)
              ], 10, _hoisted_16))
            }), 128)),
            (stat.error)
              ? (openBlock(), createElementBlock("p", _hoisted_20, [
                  createTextVNode(toDisplayString(stat.error) + " ", 1),
                  createElementVNode("a", {
                    href: "javascript:void(0)",
                    onClick: loadStat
                  }, "重新加载")
                ]))
              : createCommentVNode("", true)
          ]))
    ]),
    createElementVNode("section", _hoisted_21, [
      _cache[24] || (_cache[24] = createElementVNode("div", { class: "dt-xw-axis__head" }, [
        createElementVNode("span", { class: "dt-xw-axis__title" }, [
          createElementVNode("i", { class: "fa-solid fa-timeline" }),
          createTextVNode(" 行为时间轴")
        ]),
        createElementVNode("span", { class: "dt-xw-axis__hint" }, "按发生时间倒序，同秒按记录 id 倒序稳定排列")
      ], -1)),
      (axis.loading)
        ? (openBlock(), createElementBlock("div", _hoisted_22, [
            (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
              return createElementVNode("div", {
                key: 'ask' + n,
                class: "dt-xw-skeleton dt-xw-skeleton--node"
              })
            }), 64))
          ]))
        : (axis.rows.length)
          ? (openBlock(), createElementBlock("div", _hoisted_23, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(axis.rows, (row) => {
                return (openBlock(), createElementBlock("article", {
                  key: row.behaviorId,
                  class: normalizeClass(["dt-xw-node", { 'is-selected': selectedId.value === row.behaviorId, 'is-risk': isRisk(row.typeName) }]),
                  onClick: $event => (openNode(row))
                }, [
                  _cache[21] || (_cache[21] = createElementVNode("span", { class: "dt-xw-node__axis" }, null, -1)),
                  createElementVNode("div", _hoisted_25, [
                    createElementVNode("div", _hoisted_26, [
                      createElementVNode("span", {
                        class: normalizeClass(["dt-xw-node__type", typeClass(row.typeName)])
                      }, toDisplayString(row.typeName), 3),
                      createElementVNode("span", _hoisted_27, toDisplayString(row.occurTime), 1),
                      (row.checked)
                        ? (openBlock(), createElementBlock("span", _hoisted_28, [
                            _cache[17] || (_cache[17] = createElementVNode("i", { class: "fa-solid fa-circle-check" }, null, -1)),
                            createTextVNode(" 已核查 · " + toDisplayString(operatorOf(row.remark)) + " · " + toDisplayString(row.checkedTime), 1)
                          ]))
                        : (openBlock(), createElementBlock("span", _hoisted_29, "待核查"))
                    ]),
                    createElementVNode("div", _hoisted_30, [
                      createElementVNode("span", null, [
                        _cache[18] || (_cache[18] = createElementVNode("i", { class: "fa-solid fa-desktop" }, null, -1)),
                        createTextVNode(" " + toDisplayString(row.deviceInfo || '设备未回填'), 1)
                      ]),
                      createElementVNode("span", null, [
                        _cache[19] || (_cache[19] = createElementVNode("i", { class: "fa-solid fa-network-wired" }, null, -1)),
                        createTextVNode(" IP " + toDisplayString(row.ipAddr || '未回填'), 1)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      _cache[20] || (_cache[20] = createElementVNode("i", { class: "fa-solid fa-file-lines" }, null, -1)),
                      createTextVNode(" " + toDisplayString(row.sheetName) + " ", 1),
                      createElementVNode("em", _hoisted_32, toDisplayString(row.examName), 1)
                    ]),
                    (row.remark && !row.checked)
                      ? (openBlock(), createElementBlock("p", _hoisted_33, "原始备注：" + toDisplayString(row.remark), 1))
                      : createCommentVNode("", true)
                  ])
                ], 10, _hoisted_24))
              }), 128))
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_34, [
              _cache[22] || (_cache[22] = createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1)),
              _cache[23] || (_cache[23] = createElementVNode("p", null, "当前筛选没有行为记录", -1)),
              createElementVNode("button", {
                type: "button",
                class: "dt-xw-btn dt-xw-btn--ghost",
                onClick: resetFilters
              }, "重置筛选")
            ])),
      createElementVNode("div", _hoisted_35, [
        createVNode(_component_el_pagination, {
          "current-page": axis.page,
          "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((axis.page) = $event)),
          "page-size": axis.perPage,
          total: axis.total,
          layout: "prev, pager, next, total",
          background: "",
          onCurrentChange: onPageChange
        }, null, 8, ["current-page", "page-size", "total"]),
        createElementVNode("span", _hoisted_36, "每页 " + toDisplayString(axis.perPage) + " 条 · 共 " + toDisplayString(axis.total) + " 条", 1)
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawer.open,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((drawer.open) = $event)),
      title: "行为核查",
      size: "560px",
      "destroy-on-close": true
    }, {
      default: withCtx(() => [
        (drawer.node)
          ? (openBlock(), createElementBlock("div", _hoisted_37, [
              createElementVNode("div", _hoisted_38, [
                createElementVNode("span", {
                  class: normalizeClass(["dt-xw-node__type", typeClass(drawer.node.typeName)])
                }, toDisplayString(drawer.node.typeName), 3),
                createElementVNode("span", _hoisted_39, toDisplayString(drawer.node.occurTime), 1),
                (drawer.node.checked)
                  ? (openBlock(), createElementBlock("span", _hoisted_40, [...(_cache[25] || (_cache[25] = [
                      createElementVNode("i", { class: "fa-solid fa-circle-check" }, null, -1),
                      createTextVNode(" 已核查 ", -1)
                    ]))]))
                  : (openBlock(), createElementBlock("span", _hoisted_41, "待核查"))
              ]),
              createElementVNode("dl", _hoisted_42, [
                createElementVNode("div", null, [
                  _cache[26] || (_cache[26] = createElementVNode("dt", null, "答卷", -1)),
                  createElementVNode("dd", null, toDisplayString(drawer.node.sheetName), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[27] || (_cache[27] = createElementVNode("dt", null, "考试", -1)),
                  createElementVNode("dd", null, toDisplayString(drawer.node.examName), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[28] || (_cache[28] = createElementVNode("dt", null, "设备", -1)),
                  createElementVNode("dd", null, toDisplayString(drawer.node.deviceInfo || '设备未回填'), 1)
                ]),
                createElementVNode("div", null, [
                  _cache[29] || (_cache[29] = createElementVNode("dt", null, "IP", -1)),
                  createElementVNode("dd", null, toDisplayString(drawer.node.ipAddr || '未回填'), 1)
                ])
              ]),
              createElementVNode("div", _hoisted_43, [
                createElementVNode("div", _hoisted_44, [
                  _cache[30] || (_cache[30] = createElementVNode("span", { class: "dt-xw-drawer__title" }, "发生时间前后 5 分钟明细片段", -1)),
                  (!drawer.seg.loading && drawer.seg.rows.length)
                    ? (openBlock(), createElementBlock("span", _hoisted_45, toDisplayString(drawer.seg.inWindow ? '窗口命中' : '邻近片段（窗口未命中）'), 1))
                    : createCommentVNode("", true)
                ]),
                (drawer.seg.loading)
                  ? (openBlock(), createElementBlock("div", _hoisted_46))
                  : (drawer.seg.rows.length)
                    ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createVNode(_component_el_table, {
                          data: drawer.seg.rows,
                          size: "small",
                          border: "",
                          class: "dt-xw-segtable"
                        }, {
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              prop: "questionNo",
                              label: "题序",
                              width: "64"
                            }),
                            createVNode(_component_el_table_column, {
                              prop: "answerContent",
                              label: "内容",
                              "min-width": "200",
                              "show-overflow-tooltip": ""
                            }),
                            createVNode(_component_el_table_column, {
                              label: "单题得分",
                              width: "92"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", null, toDisplayString(scoreText(scope.row)), 1)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"]),
                        _cache[31] || (_cache[31] = createElementVNode("p", { class: "dt-xw-drawer__note" }, "片段取该答卷明细，最多 10 条，不是全卷。", -1))
                      ], 64))
                    : (drawer.seg.error)
                      ? (openBlock(), createElementBlock("div", _hoisted_47, toDisplayString(drawer.seg.error), 1))
                      : (openBlock(), createElementBlock("div", _hoisted_48, [...(_cache[32] || (_cache[32] = [
                          createElementVNode("p", null, "该答卷没有作答明细片段", -1)
                        ]))]))
              ]),
              createElementVNode("div", _hoisted_49, [
                _cache[34] || (_cache[34] = createElementVNode("span", { class: "dt-xw-drawer__title" }, "核查结论", -1)),
                createVNode(_component_el_input, {
                  modelValue: drawer.note,
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((drawer.note) = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "记录核查结论，例如：切屏 12 秒后返回答题，无异常"
                }, null, 8, ["modelValue"]),
                createElementVNode("div", _hoisted_50, [
                  _cache[33] || (_cache[33] = createElementVNode("span", { class: "dt-xw-drawer__tip" }, "提交后写入行为备注，重复提交只保留最后一次", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "dt-xw-btn dt-xw-btn--primary",
                    disabled: drawer.saving,
                    onClick: submitCheck
                  }, toDisplayString(drawer.saving ? '提交中' : '提交核查'), 9, _hoisted_51)
                ])
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-9e724429"]]);

export { Page, Page as default };
