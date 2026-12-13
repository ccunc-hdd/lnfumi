const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createTextVNode, Fragment, renderList, normalizeStyle, createCommentVNode, createVNode, withCtx, withKeys, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "jc-gk",
  "data-page-archetype": "A2"
};
const _hoisted_2 = { class: "gk-hero" };
const _hoisted_3 = { class: "gk-hero__meta" };
const _hoisted_4 = { class: "gk-hero__time" };
const _hoisted_5 = ["disabled"];
const _hoisted_6 = { class: "gk-body" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "gk-kpi__label" };
const _hoisted_9 = { class: "gk-kpi__value" };
const _hoisted_10 = { class: "gk-kpi__foot" };
const _hoisted_11 = { class: "gk-kpi__icon" };
const _hoisted_12 = { class: "gk-duo" };
const _hoisted_13 = { class: "gk-panel gk-dist" };
const _hoisted_14 = { class: "gk-panel__head" };
const _hoisted_15 = {
  key: 0,
  class: "gk-chip"
};
const _hoisted_16 = {
  key: 1,
  class: "gk-panel__hint"
};
const _hoisted_17 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--row"
};
const _hoisted_18 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_19 = {
  key: 2,
  class: "gk-bars"
};
const _hoisted_20 = ["onClick"];
const _hoisted_21 = { class: "gk-bars__name" };
const _hoisted_22 = { class: "gk-bars__track" };
const _hoisted_23 = { class: "gk-bars__num" };
const _hoisted_24 = {
  key: 3,
  class: "gk-empty"
};
const _hoisted_25 = { class: "gk-panel gk-term" };
const _hoisted_26 = { class: "gk-panel__head" };
const _hoisted_27 = {
  key: 0,
  class: "gk-chip"
};
const _hoisted_28 = {
  key: 1,
  class: "gk-panel__hint"
};
const _hoisted_29 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--row"
};
const _hoisted_30 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_31 = {
  key: 2,
  class: "gk-cols"
};
const _hoisted_32 = ["onClick"];
const _hoisted_33 = { class: "gk-cols__num" };
const _hoisted_34 = ["title"];
const _hoisted_35 = {
  key: 3,
  class: "gk-empty"
};
const _hoisted_36 = {
  key: 0,
  class: "gk-gap"
};
const _hoisted_37 = { class: "gk-gap__text" };
const _hoisted_38 = { class: "gk-list" };
const _hoisted_39 = { class: "gk-toolbar" };
const _hoisted_40 = ["disabled"];
const _hoisted_41 = {
  key: 0,
  class: "gk-skeleton"
};
const _hoisted_42 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_43 = {
  key: 2,
  class: "gk-table"
};
const _hoisted_44 = { class: "gk-cell-main" };
const _hoisted_45 = ["onClick"];
const _hoisted_46 = ["title"];
const _hoisted_47 = { class: "is-num" };
const _hoisted_48 = { class: "is-num" };
const _hoisted_49 = { class: "is-act" };
const _hoisted_50 = ["onClick"];
const _hoisted_51 = {
  key: 3,
  class: "gk-empty gk-empty--inline"
};
const _hoisted_52 = { class: "gk-pager" };
const _hoisted_53 = { class: "gk-toolbar" };
const _hoisted_54 = ["disabled"];
const _hoisted_55 = {
  key: 0,
  class: "gk-skeleton"
};
const _hoisted_56 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_57 = {
  key: 2,
  class: "gk-table"
};
const _hoisted_58 = { class: "gk-cell-main" };
const _hoisted_59 = ["onClick"];
const _hoisted_60 = { class: "is-num" };
const _hoisted_61 = { class: "is-num" };
const _hoisted_62 = {
  key: 3,
  class: "gk-empty gk-empty--inline"
};
const _hoisted_63 = { class: "gk-pager" };
const _hoisted_64 = {
  key: 0,
  class: "gk-skeleton gk-skeleton--row"
};
const _hoisted_65 = {
  key: 1,
  class: "gk-error"
};
const _hoisted_66 = {
  key: 2,
  class: "gk-table"
};
const _hoisted_67 = { class: "gk-cell-main" };
const _hoisted_68 = { class: "is-num" };
const _hoisted_69 = {
  key: 3,
  class: "gk-empty"
};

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
  stat: '/api/lc/data-service/jc_gk_stat',
  structure: '/api/lc/data-service/jc_gk_structure',
  term: '/api/lc/data-service/jc_gk_term',
  course: '/api/lc/data-service/jc_gk_course_list',
  group: '/api/lc/data-service/jc_gk_group_list',
  points: '/api/lc/data-service/jc_gk_point_list'
};

async function call(url, data) {
  const res = await request({ url, method: 'post', data: data || {} });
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

const updatedAt = ref('');
const refreshing = ref(false);
const activeKpi = ref('');
const activeTab = ref('course');

const stat = reactive({
  courseTotal: 0, enabledCourse: 0, groupTotal: 0, pointTotal: 0,
  memberInGroup: 0, pointGapCourses: 0
});

const structure = ref([]);
const terms = ref([]);
const status = reactive({ structure: 'loading', term: 'loading' });

const filters = reactive({ keyword: '', typeName: '', termName: '', status: '', onlyGap: '0', onlyDraft: false });
const groupFilters = reactive({ keyword: '', typeName: '', status: '' });

const courseRows = ref([]);
const courseLoading = ref(true);
const courseError = ref('');
const coursePage = reactive({ page: 1, perPage: 10, total: 0 });

const groupRows = ref([]);
const groupLoading = ref(false);
const groupError = ref('');
const groupPage = reactive({ page: 1, perPage: 10, total: 0 });

const pointDlg = reactive({ open: false, title: '', loading: false, error: '', rows: [], courseId: '' });
const formDlg = reactive({ open: false, title: '', path: '', mode: 'add', id: null, kind: 'course' });

const kpiCards = computed(() => ([
  { key: 'course', label: '课程总数', value: stat.courseTotal, foot: '启用 ' + stat.enabledCourse + ' 门', tone: 'blue', icon: '▤' },
  { key: 'enabled', label: '启用课程', value: stat.enabledCourse, foot: '占比 ' + pct(stat.enabledCourse, stat.courseTotal), tone: 'green', icon: '✓' },
  { key: 'group', label: '学生分组', value: stat.groupTotal, foot: '在组名单 ' + stat.memberInGroup + ' 人', tone: 'cyan', icon: '◍' },
  { key: 'point', label: '知识点', value: stat.pointTotal, foot: '缺口课程 ' + stat.pointGapCourses + ' 门', tone: 'amber', icon: '⌘' }
]));

function pct(a, b) {
  if (!b) return '0%';
  return Math.round((a / b) * 100) + '%';
}

function shortTerm(name) {
  if (!name) return '—';
  return name.replace('学年', '').replace('学期', '');
}

function tagClass(value) {
  if (value === '启用') return 'gk-tag--ok';
  if (value === '停用') return 'gk-tag--off';
  if (value === '已移出') return 'gk-tag--off';
  return 'gk-tag--draft';
}

const termBars = computed(() => {
  const list = terms.value || [];
  const max = list.reduce((m, it) => Math.max(m, Number(it.cnt) || 0), 0);
  return list.map((it) => ({
    termName: it.termName || '未排学期',
    cnt: Number(it.cnt) || 0,
    height: max ? Math.max(6, Math.round((Number(it.cnt) || 0) / max * 100)) : 6
  }));
});

function stamp() {
  const d = new Date();
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  updatedAt.value = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

async function loadStat() {
  const data = await call(SVC.stat);
  const row = Array.isArray(data) ? (data[0] || {}) : (data || {});
  Object.keys(stat).forEach((k) => {
    stat[k] = Number(row[k]) || 0;
  });
}

async function loadStructure() {
  status.structure = 'loading';
  try {
    const data = await call(SVC.structure);
    const rows = Array.isArray(data) ? data : [];
    const total = rows.reduce((s, it) => s + (Number(it.cnt) || 0), 0);
    structure.value = rows.map((it) => ({
      typeName: it.typeName || '未分类',
      cnt: Number(it.cnt) || 0,
      ratio: total ? Math.round((Number(it.cnt) || 0) / total * 100) : 0
    }));
    status.structure = 'ready';
  } catch (e) {
    status.structure = 'error';
    structure.value = [];
  }
}

async function loadTerm() {
  status.term = 'loading';
  try {
    const data = await call(SVC.term);
    terms.value = Array.isArray(data) ? data : [];
    status.term = 'ready';
  } catch (e) {
    status.term = 'error';
    terms.value = [];
  }
}

async function loadCourse() {
  courseLoading.value = true;
  courseError.value = '';
  try {
    const data = await call(SVC.course, {
      keyword: filters.keyword,
      typeName: filters.typeName,
      termName: filters.termName,
      status: filters.onlyDraft ? '草稿' : filters.status,
      onlyGap: filters.onlyGap,
      page: coursePage.page,
      perPage: coursePage.perPage
    });
    const r = toRows(data);
    courseRows.value = r.rows;
    coursePage.total = r.total;
  } catch (e) {
    courseRows.value = [];
    coursePage.total = 0;
    courseError.value = e.message || '课程台账读取失败';
  } finally {
    courseLoading.value = false;
  }
}

async function loadGroup() {
  groupLoading.value = true;
  groupError.value = '';
  try {
    const data = await call(SVC.group, {
      keyword: groupFilters.keyword,
      typeName: groupFilters.typeName,
      status: groupFilters.status,
      page: groupPage.page,
      perPage: groupPage.perPage
    });
    const r = toRows(data);
    groupRows.value = r.rows;
    groupPage.total = r.total;
  } catch (e) {
    groupRows.value = [];
    groupPage.total = 0;
    groupError.value = e.message || '分组台账读取失败';
  } finally {
    groupLoading.value = false;
  }
}

function reloadCourse() {
  coursePage.page = 1;
  loadCourse();
}

function reloadGroup() {
  groupPage.page = 1;
  loadGroup();
}

function onCourseSize() {
  coursePage.page = 1;
  loadCourse();
}

function onGroupSize() {
  groupPage.page = 1;
  loadGroup();
}

function resetCourse() {
  filters.keyword = '';
  filters.typeName = '';
  filters.termName = '';
  filters.status = '';
  filters.onlyGap = '0';
  filters.onlyDraft = false;
  activeKpi.value = '';
  reloadCourse();
}

function resetGroup() {
  groupFilters.keyword = '';
  groupFilters.typeName = '';
  groupFilters.status = '';
  reloadGroup();
}

function toggleType(item) {
  const name = item.typeName || '未分类';
  filters.typeName = filters.typeName === name ? '' : name;
  activeKpi.value = '';
  activeTab.value = 'course';
  reloadCourse();
}

function clearType() {
  filters.typeName = '';
  reloadCourse();
}

function toggleTerm(item) {
  filters.termName = filters.termName === item.termName ? '' : item.termName;
  activeTab.value = 'course';
  reloadCourse();
}

function clearTerm() {
  filters.termName = '';
  reloadCourse();
}

function toggleDraft() {
  filters.onlyDraft = !filters.onlyDraft;
  activeKpi.value = '';
  reloadCourse();
}

function onlyGapCourses() {
  filters.onlyGap = filters.onlyGap === '1' ? '0' : '1';
  activeKpi.value = '';
  activeTab.value = 'course';
  reloadCourse();
}

function onKpiClick(card) {
  activeKpi.value = activeKpi.value === card.key ? '' : card.key;
  if (card.key === 'group') {
    activeTab.value = 'group';
    loadGroup();
    return;
  }
  activeTab.value = 'course';
  if (card.key === 'enabled') {
    filters.status = '启用';
    filters.onlyDraft = false;
  } else if (card.key === 'point') {
    filters.onlyGap = filters.onlyGap === '1' ? '0' : '1';
  } else {
    filters.status = '';
  }
  reloadCourse();
}

function onTabChange(name) {
  if (name === 'group' && !groupRows.value.length) loadGroup();
  if (name === 'course' && !courseRows.value.length) loadCourse();
}

async function openPoints(row) {
  pointDlg.open = true;
  pointDlg.title = '课程知识点 · ' + (row.course_name || '');
  pointDlg.courseId = row.id;
  await loadPoints();
}

async function loadPoints() {
  pointDlg.loading = true;
  pointDlg.error = '';
  try {
    const data = await call(SVC.points, { courseId: pointDlg.courseId });
    pointDlg.rows = Array.isArray(data) ? data : [];
  } catch (e) {
    pointDlg.rows = [];
    pointDlg.error = e.message || '知识点读取失败';
  } finally {
    pointDlg.loading = false;
  }
}

function openForm(kind, mode, row) {
  formDlg.kind = kind;
  formDlg.mode = mode;
  formDlg.id = mode === 'add' ? null : (row && row.id);
  formDlg.title = (kind === 'course' ? '课程' : '学生分组') + (mode === 'add' ? ' · 新增' : ' · 查看');
  const table = kind === 'course' ? 'lc_course_lnfumi' : 'lc_student_group_lnfumi';
  const base = '/dynamic/' + table + '/form';
  formDlg.path = APP_ID ? '/app/' + APP_ID + base : base;
  formDlg.open = true;
}

function onFormSuccess() {
  formDlg.open = false;
  ElMessage.success('已保存');
  loadStat();
  if (formDlg.kind === 'course') {
    loadStructure();
    loadCourse();
  } else {
    loadGroup();
  }
}

function onFormSwitch(mode, id) {
  formDlg.mode = mode || 'view';
  formDlg.id = id != null ? id : formDlg.id;
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await Promise.all([loadStat(), loadStructure(), loadTerm()]);
    if (activeTab.value === 'course') await loadCourse();
    else await loadGroup();
    stamp();
    ElMessage.success('已刷新');
  } catch (e) {
    ElMessage.error('刷新失败，请重试');
  } finally {
    setTimeout(() => { refreshing.value = false; }, 240);
  }
}

function csvCell(value) {
  const text = value == null ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"';
}

async function exportCsv() {
  try {
    if (activeTab.value === 'course') {
      if (coursePage.total > 200) {
        await ElMessageBox.confirm('当前 ' + coursePage.total + ' 条，只导出前 200 条，确认导出？', '导出确认', {
          confirmButtonText: '确认导出', cancelButtonText: '取消', type: 'warning'
        });
      }
      const data = await call(SVC.course, {
        keyword: filters.keyword, typeName: filters.typeName, termName: filters.termName,
        status: filters.onlyDraft ? '草稿' : filters.status, onlyGap: filters.onlyGap, page: 1, perPage: 200
      });
      const rows = toRows(data).rows;
      const head = ['课程名称', '课程编码', '课程性质', '开课学期', '学分', '课程状态', '知识点数'];
      const body = rows.map((r) => [r.course_name, r.course_code, r.course_type_name, r.term_name, r.course_credit, r.course_status, r.point_count]);
      download('基础数据总览-课程台账.csv', [head].concat(body));
      ElMessage.success('已导出 ' + rows.length + ' 条');
    } else {
      const data = await call(SVC.group, {
        keyword: groupFilters.keyword, typeName: groupFilters.typeName, status: groupFilters.status, page: 1, perPage: 200
      });
      const rows = toRows(data).rows;
      const head = ['分组名称', '分组编码', '分组类型', '年级', '分组人数', '在组人数', '分组状态'];
      const body = rows.map((r) => [r.group_name, r.group_code, r.group_type_name, r.grade_name, r.student_count, r.member_count, r.group_status]);
      download('基础数据总览-分组台账.csv', [head].concat(body));
      ElMessage.success('已导出 ' + rows.length + ' 条');
    }
  } catch (e) {
    if (e !== 'cancel') ElMessage.error('导出失败，请重试');
  }
}

function download(filename, matrix) {
  const text = matrix.map((line) => line.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

onMounted(async () => {
  try {
    await loadStat();
  } catch (e) {
    ElMessage.error('汇总指标读取失败，请点刷新重试');
  }
  loadStructure();
  loadTerm();
  loadCourse();
  stamp();
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[18] || (_cache[18] = createElementVNode("div", { class: "gk-hero__main" }, [
        createElementVNode("h1", { class: "gk-hero__title" }, "基础数据总览"),
        createElementVNode("p", { class: "gk-hero__sub" }, "课程 · 学生分组 · 知识点 · 名单 一屏核对，缺什么补什么")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "gk-btn gk-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["gk-spin", { 'is-on': refreshing.value }])
          }, null, 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_5),
        createElementVNode("button", {
          class: "gk-btn gk-btn--primary",
          onClick: exportCsv
        }, "导出")
      ])
    ]),
    createElementVNode("div", _hoisted_6, [
      createElementVNode("section", {
        class: normalizeClass(["gk-kpi", { 'gk-kpi--active': activeKpi.value }])
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: card.key,
            class: normalizeClass(["gk-kpi__card", ['gk-kpi__card--' + card.tone, { 'is-selected': activeKpi.value === card.key }]]),
            onClick: $event => (onKpiClick(card))
          }, [
            _cache[19] || (_cache[19] = createElementVNode("span", { class: "gk-kpi__bar" }, null, -1)),
            createElementVNode("div", _hoisted_8, toDisplayString(card.label), 1),
            createElementVNode("div", _hoisted_9, toDisplayString(card.value), 1),
            createElementVNode("div", _hoisted_10, toDisplayString(card.foot), 1),
            createElementVNode("i", _hoisted_11, toDisplayString(card.icon), 1)
          ], 10, _hoisted_7))
        }), 128))
      ], 2),
      createElementVNode("section", _hoisted_12, [
        createElementVNode("div", _hoisted_13, [
          createElementVNode("div", _hoisted_14, [
            _cache[20] || (_cache[20] = createElementVNode("h2", null, "课程性质结构", -1)),
            (filters.typeName)
              ? (openBlock(), createElementBlock("span", _hoisted_15, [
                  createTextVNode(" 已筛选：" + toDisplayString(filters.typeName) + " ", 1),
                  createElementVNode("i", {
                    class: "gk-chip__x",
                    onClick: clearType
                  }, "×")
                ]))
              : (openBlock(), createElementBlock("span", _hoisted_16, "点条形按性质下钻"))
          ]),
          (status.structure === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_17))
            : (status.structure === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_18, [
                  _cache[21] || (_cache[21] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
                  _cache[22] || (_cache[22] = createElementVNode("p", null, "课程性质结构读取失败", -1)),
                  createElementVNode("button", {
                    class: "gk-btn gk-btn--ghost",
                    onClick: loadStructure
                  }, "重试")
                ]))
              : (structure.value.length)
                ? (openBlock(), createElementBlock("ul", _hoisted_19, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(structure.value, (item) => {
                      return (openBlock(), createElementBlock("li", {
                        key: item.typeName,
                        class: normalizeClass(["gk-bars__row", { 'is-active': filters.typeName === item.typeName }]),
                        onClick: $event => (toggleType(item))
                      }, [
                        createElementVNode("span", _hoisted_21, toDisplayString(item.typeName || '未分类'), 1),
                        createElementVNode("span", _hoisted_22, [
                          createElementVNode("span", {
                            class: "gk-bars__fill",
                            style: normalizeStyle({ width: item.ratio + '%' })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_23, toDisplayString(item.cnt), 1)
                      ], 10, _hoisted_20))
                    }), 128))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_24, [
                    _cache[23] || (_cache[23] = createElementVNode("p", { class: "gk-empty__main" }, "还没有课程性质数据", -1)),
                    _cache[24] || (_cache[24] = createElementVNode("p", { class: "gk-empty__sub" }, "先在课程台账新增课程，再回来看结构", -1)),
                    createElementVNode("button", {
                      class: "gk-btn gk-btn--ghost",
                      onClick: _cache[0] || (_cache[0] = $event => (openForm('course', 'add')))
                    }, "新增课程")
                  ]))
        ]),
        createElementVNode("div", _hoisted_25, [
          createElementVNode("div", _hoisted_26, [
            _cache[25] || (_cache[25] = createElementVNode("h2", null, "学期开课量", -1)),
            (filters.termName)
              ? (openBlock(), createElementBlock("span", _hoisted_27, [
                  createTextVNode(" 已筛选：" + toDisplayString(filters.termName) + " ", 1),
                  createElementVNode("i", {
                    class: "gk-chip__x",
                    onClick: clearTerm
                  }, "×")
                ]))
              : (openBlock(), createElementBlock("span", _hoisted_28, "点柱按学期下钻"))
          ]),
          (status.term === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_29))
            : (status.term === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_30, [
                  _cache[26] || (_cache[26] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
                  _cache[27] || (_cache[27] = createElementVNode("p", null, "学期开课量读取失败", -1)),
                  createElementVNode("button", {
                    class: "gk-btn gk-btn--ghost",
                    onClick: loadTerm
                  }, "重试")
                ]))
              : (termBars.value.length)
                ? (openBlock(), createElementBlock("ul", _hoisted_31, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(termBars.value, (item) => {
                      return (openBlock(), createElementBlock("li", {
                        key: item.termName,
                        class: normalizeClass(["gk-cols__item", { 'is-active': filters.termName === item.termName }]),
                        onClick: $event => (toggleTerm(item))
                      }, [
                        createElementVNode("span", _hoisted_33, toDisplayString(item.cnt), 1),
                        createElementVNode("span", {
                          class: "gk-cols__bar",
                          style: normalizeStyle({ height: item.height + '%' })
                        }, null, 4),
                        createElementVNode("span", {
                          class: "gk-cols__label",
                          title: item.termName
                        }, toDisplayString(shortTerm(item.termName)), 9, _hoisted_34)
                      ], 10, _hoisted_32))
                    }), 128))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_35, [...(_cache[28] || (_cache[28] = [
                    createElementVNode("p", { class: "gk-empty__main" }, "还没有学期数据", -1),
                    createElementVNode("p", { class: "gk-empty__sub" }, "课程上的开课学期为空时会落到这里", -1)
                  ]))]))
        ])
      ]),
      (stat.pointGapCourses > 0)
        ? (openBlock(), createElementBlock("div", _hoisted_36, [
            _cache[31] || (_cache[31] = createElementVNode("span", { class: "gk-gap__icon" }, "!", -1)),
            createElementVNode("span", _hoisted_37, [
              _cache[29] || (_cache[29] = createTextVNode(" 有 ", -1)),
              createElementVNode("b", null, toDisplayString(stat.pointGapCourses), 1),
              _cache[30] || (_cache[30] = createTextVNode(" 门课程还没有任何知识点，组卷与试题标注会取不到口径 ", -1))
            ]),
            createElementVNode("button", {
              class: "gk-btn gk-btn--warn",
              onClick: onlyGapCourses
            }, "只看缺口课程")
          ]))
        : createCommentVNode("", true),
      createElementVNode("section", _hoisted_38, [
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((activeTab).value = $event)),
          class: "gk-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "课程台账",
              name: "course"
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_39, [
                  createVNode(_component_el_input, {
                    modelValue: filters.keyword,
                    "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.keyword) = $event)),
                    placeholder: "课程名称 / 课程编码",
                    clearable: "",
                    class: "gk-toolbar__input",
                    onKeyup: withKeys(reloadCourse, ["enter"])
                  }, null, 8, ["modelValue"]),
                  createVNode(_component_el_select, {
                    modelValue: filters.typeName,
                    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.typeName) = $event)),
                    placeholder: "课程性质",
                    clearable: "",
                    class: "gk-toolbar__select",
                    onChange: reloadCourse
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(structure.value, (item) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: item.typeName,
                          label: item.typeName,
                          value: item.typeName
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode(_component_el_select, {
                    modelValue: filters.status,
                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filters.status) = $event)),
                    placeholder: "课程状态",
                    clearable: "",
                    class: "gk-toolbar__select",
                    onChange: reloadCourse
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "草稿",
                        value: "草稿"
                      }),
                      createVNode(_component_el_option, {
                        label: "启用",
                        value: "启用"
                      }),
                      createVNode(_component_el_option, {
                        label: "停用",
                        value: "停用"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createElementVNode("button", {
                    class: normalizeClass(["gk-btn gk-btn--ghost", { 'is-on': filters.onlyDraft }]),
                    onClick: toggleDraft
                  }, "只看待启用", 2),
                  createElementVNode("button", {
                    class: "gk-btn gk-btn--primary",
                    onClick: _cache[4] || (_cache[4] = $event => (openForm('course', 'add')))
                  }, "新增课程"),
                  createElementVNode("button", {
                    class: "gk-btn gk-btn--ghost",
                    disabled: courseLoading.value,
                    onClick: reloadCourse
                  }, "查询", 8, _hoisted_40),
                  createElementVNode("button", {
                    class: "gk-btn gk-btn--link",
                    onClick: resetCourse
                  }, "重置")
                ]),
                (courseLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_41))
                  : (courseError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_42, [
                        _cache[32] || (_cache[32] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
                        createElementVNode("p", null, toDisplayString(courseError.value), 1),
                        createElementVNode("button", {
                          class: "gk-btn gk-btn--ghost",
                          onClick: loadCourse
                        }, "重试")
                      ]))
                    : (openBlock(), createElementBlock("table", _hoisted_43, [
                        _cache[33] || (_cache[33] = createElementVNode("thead", null, [
                          createElementVNode("tr", null, [
                            createElementVNode("th", null, "课程名称"),
                            createElementVNode("th", null, "课程编码"),
                            createElementVNode("th", null, "课程性质"),
                            createElementVNode("th", null, "开课学期"),
                            createElementVNode("th", { class: "is-num" }, "学分"),
                            createElementVNode("th", null, "状态"),
                            createElementVNode("th", { class: "is-num" }, "知识点"),
                            createElementVNode("th", { class: "is-act" }, "操作")
                          ])
                        ], -1)),
                        createElementVNode("tbody", null, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(courseRows.value, (row) => {
                            return (openBlock(), createElementBlock("tr", {
                              key: row.id,
                              class: "gk-table__row"
                            }, [
                              createElementVNode("td", _hoisted_44, [
                                createElementVNode("a", {
                                  class: "gk-link",
                                  onClick: $event => (openForm('course', 'view', row))
                                }, toDisplayString(row.course_name), 9, _hoisted_45)
                              ]),
                              createElementVNode("td", null, toDisplayString(row.course_code), 1),
                              createElementVNode("td", null, toDisplayString(row.course_type_name || '—'), 1),
                              createElementVNode("td", {
                                title: row.term_name
                              }, toDisplayString(shortTerm(row.term_name)), 9, _hoisted_46),
                              createElementVNode("td", _hoisted_47, toDisplayString(row.course_credit), 1),
                              createElementVNode("td", null, [
                                createElementVNode("span", {
                                  class: normalizeClass(["gk-tag", tagClass(row.course_status)])
                                }, toDisplayString(row.course_status), 3)
                              ]),
                              createElementVNode("td", _hoisted_48, [
                                createElementVNode("span", {
                                  class: normalizeClass({ 'gk-num--warn': !row.point_count })
                                }, toDisplayString(row.point_count), 3)
                              ]),
                              createElementVNode("td", _hoisted_49, [
                                createElementVNode("button", {
                                  class: "gk-btn gk-btn--link",
                                  onClick: $event => (openPoints(row))
                                }, "知识点", 8, _hoisted_50)
                              ])
                            ]))
                          }), 128))
                        ])
                      ])),
                (!courseLoading.value && !courseError.value && !courseRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_51, [
                      _cache[34] || (_cache[34] = createElementVNode("p", { class: "gk-empty__main" }, "没有符合条件的课程", -1)),
                      _cache[35] || (_cache[35] = createElementVNode("p", { class: "gk-empty__sub" }, "换个性质或清空筛选再看看", -1)),
                      createElementVNode("button", {
                        class: "gk-btn gk-btn--ghost",
                        onClick: resetCourse
                      }, "清空筛选")
                    ]))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_52, [
                  createVNode(_component_el_pagination, {
                    "current-page": coursePage.page,
                    "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((coursePage.page) = $event)),
                    "page-size": coursePage.perPage,
                    "onUpdate:pageSize": _cache[6] || (_cache[6] = $event => ((coursePage.perPage) = $event)),
                    "page-sizes": [10, 20, 50],
                    total: coursePage.total,
                    layout: "total, sizes, prev, pager, next",
                    background: "",
                    onCurrentChange: loadCourse,
                    onSizeChange: onCourseSize
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "分组台账",
              name: "group"
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_53, [
                  createVNode(_component_el_input, {
                    modelValue: groupFilters.keyword,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((groupFilters.keyword) = $event)),
                    placeholder: "分组名称 / 分组编码",
                    clearable: "",
                    class: "gk-toolbar__input",
                    onKeyup: withKeys(reloadGroup, ["enter"])
                  }, null, 8, ["modelValue"]),
                  createVNode(_component_el_select, {
                    modelValue: groupFilters.typeName,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((groupFilters.typeName) = $event)),
                    placeholder: "分组类型",
                    clearable: "",
                    class: "gk-toolbar__select",
                    onChange: reloadGroup
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "行政班",
                        value: "行政班"
                      }),
                      createVNode(_component_el_option, {
                        label: "教学班",
                        value: "教学班"
                      }),
                      createVNode(_component_el_option, {
                        label: "实验组",
                        value: "实验组"
                      }),
                      createVNode(_component_el_option, {
                        label: "考试组",
                        value: "考试组"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createVNode(_component_el_select, {
                    modelValue: groupFilters.status,
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((groupFilters.status) = $event)),
                    placeholder: "分组状态",
                    clearable: "",
                    class: "gk-toolbar__select",
                    onChange: reloadGroup
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_option, {
                        label: "草稿",
                        value: "草稿"
                      }),
                      createVNode(_component_el_option, {
                        label: "启用",
                        value: "启用"
                      }),
                      createVNode(_component_el_option, {
                        label: "停用",
                        value: "停用"
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  createElementVNode("button", {
                    class: "gk-btn gk-btn--primary",
                    onClick: _cache[10] || (_cache[10] = $event => (openForm('group', 'add')))
                  }, "新增分组"),
                  createElementVNode("button", {
                    class: "gk-btn gk-btn--ghost",
                    disabled: groupLoading.value,
                    onClick: reloadGroup
                  }, "查询", 8, _hoisted_54),
                  createElementVNode("button", {
                    class: "gk-btn gk-btn--link",
                    onClick: resetGroup
                  }, "重置")
                ]),
                (groupLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_55))
                  : (groupError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_56, [
                        _cache[36] || (_cache[36] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
                        createElementVNode("p", null, toDisplayString(groupError.value), 1),
                        createElementVNode("button", {
                          class: "gk-btn gk-btn--ghost",
                          onClick: loadGroup
                        }, "重试")
                      ]))
                    : (openBlock(), createElementBlock("table", _hoisted_57, [
                        _cache[37] || (_cache[37] = createElementVNode("thead", null, [
                          createElementVNode("tr", null, [
                            createElementVNode("th", null, "分组名称"),
                            createElementVNode("th", null, "分组编码"),
                            createElementVNode("th", null, "分组类型"),
                            createElementVNode("th", null, "年级"),
                            createElementVNode("th", { class: "is-num" }, "分组人数"),
                            createElementVNode("th", { class: "is-num" }, "在组人数"),
                            createElementVNode("th", null, "状态")
                          ])
                        ], -1)),
                        createElementVNode("tbody", null, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(groupRows.value, (row) => {
                            return (openBlock(), createElementBlock("tr", {
                              key: row.id,
                              class: "gk-table__row"
                            }, [
                              createElementVNode("td", _hoisted_58, [
                                createElementVNode("a", {
                                  class: "gk-link",
                                  onClick: $event => (openForm('group', 'view', row))
                                }, toDisplayString(row.group_name), 9, _hoisted_59)
                              ]),
                              createElementVNode("td", null, toDisplayString(row.group_code), 1),
                              createElementVNode("td", null, toDisplayString(row.group_type_name || '—'), 1),
                              createElementVNode("td", null, toDisplayString(row.grade_name || '—'), 1),
                              createElementVNode("td", _hoisted_60, toDisplayString(row.student_count), 1),
                              createElementVNode("td", _hoisted_61, toDisplayString(row.member_count), 1),
                              createElementVNode("td", null, [
                                createElementVNode("span", {
                                  class: normalizeClass(["gk-tag", tagClass(row.group_status)])
                                }, toDisplayString(row.group_status), 3)
                              ])
                            ]))
                          }), 128))
                        ])
                      ])),
                (!groupLoading.value && !groupError.value && !groupRows.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_62, [
                      _cache[38] || (_cache[38] = createElementVNode("p", { class: "gk-empty__main" }, "没有符合条件的分组", -1)),
                      _cache[39] || (_cache[39] = createElementVNode("p", { class: "gk-empty__sub" }, "可以切回课程台账继续核对", -1)),
                      createElementVNode("button", {
                        class: "gk-btn gk-btn--ghost",
                        onClick: _cache[11] || (_cache[11] = $event => (activeTab.value = 'course'))
                      }, "切到课程台账")
                    ]))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_63, [
                  createVNode(_component_el_pagination, {
                    "current-page": groupPage.page,
                    "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((groupPage.page) = $event)),
                    "page-size": groupPage.perPage,
                    "onUpdate:pageSize": _cache[13] || (_cache[13] = $event => ((groupPage.perPage) = $event)),
                    "page-sizes": [10, 20, 50],
                    total: groupPage.total,
                    layout: "total, sizes, prev, pager, next",
                    background: "",
                    onCurrentChange: loadGroup,
                    onSizeChange: onGroupSize
                  }, null, 8, ["current-page", "page-size", "total"])
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: pointDlg.open,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((pointDlg.open) = $event)),
      title: pointDlg.title,
      width: "90%",
      class: "gk-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "gk-btn gk-btn--ghost",
          onClick: _cache[15] || (_cache[15] = $event => (pointDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        (pointDlg.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_64))
          : (pointDlg.error)
            ? (openBlock(), createElementBlock("div", _hoisted_65, [
                _cache[40] || (_cache[40] = createElementVNode("span", { class: "gk-error__icon" }, "!", -1)),
                createElementVNode("p", null, toDisplayString(pointDlg.error), 1),
                createElementVNode("button", {
                  class: "gk-btn gk-btn--ghost",
                  onClick: loadPoints
                }, "重试")
              ]))
            : (pointDlg.rows.length)
              ? (openBlock(), createElementBlock("table", _hoisted_66, [
                  _cache[41] || (_cache[41] = createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      createElementVNode("th", null, "知识点名称"),
                      createElementVNode("th", null, "编码"),
                      createElementVNode("th", null, "知识路径"),
                      createElementVNode("th", null, "层级"),
                      createElementVNode("th", { class: "is-num" }, "排序号"),
                      createElementVNode("th", null, "状态")
                    ])
                  ], -1)),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(pointDlg.rows, (p) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: p.id,
                        class: "gk-table__row"
                      }, [
                        createElementVNode("td", _hoisted_67, toDisplayString(p.point_name), 1),
                        createElementVNode("td", null, toDisplayString(p.point_code), 1),
                        createElementVNode("td", null, toDisplayString(p.path_name || '—'), 1),
                        createElementVNode("td", null, toDisplayString(p.point_level), 1),
                        createElementVNode("td", _hoisted_68, toDisplayString(p.sort_no), 1),
                        createElementVNode("td", null, [
                          createElementVNode("span", {
                            class: normalizeClass(["gk-tag", tagClass(p.point_status)])
                          }, toDisplayString(p.point_status), 3)
                        ])
                      ]))
                    }), 128))
                  ])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_69, [...(_cache[42] || (_cache[42] = [
                  createElementVNode("p", { class: "gk-empty__main" }, "这门课程还没有知识点", -1),
                  createElementVNode("p", { class: "gk-empty__sub" }, "到「知识点树编排工作台」编排后再回来核对", -1)
                ]))]))
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "gk-dialog"
    }, {
      default: withCtx(() => [
        _cache[43] || (_cache[43] = createElementVNode("p", { class: "gk-dialog__tip" }, "新增与查看都使用平台生成的表单页渲染，字段校验、字典翻译与权限由生成页负责，本页不手写 CRUD 表单。", -1)),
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
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-299f4046"]]);

export { Page, Page as default };
