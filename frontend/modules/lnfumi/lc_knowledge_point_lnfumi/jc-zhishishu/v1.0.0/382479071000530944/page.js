const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createCommentVNode, normalizeClass, createTextVNode, createVNode, withKeys, Fragment, renderList, withCtx, withModifiers, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "jc-zs",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "zs-hero" };
const _hoisted_3 = { class: "zs-hero__meta" };
const _hoisted_4 = {
  key: 0,
  class: "zs-hero__course"
};
const _hoisted_5 = { class: "zs-hero__time" };
const _hoisted_6 = ["disabled"];
const _hoisted_7 = { class: "zs-body" };
const _hoisted_8 = { class: "zs-left" };
const _hoisted_9 = { class: "zs-left__head" };
const _hoisted_10 = { class: "zs-left__count" };
const _hoisted_11 = {
  key: 0,
  class: "zs-skeleton"
};
const _hoisted_12 = {
  key: 1,
  class: "zs-error"
};
const _hoisted_13 = {
  key: 2,
  class: "zs-cards"
};
const _hoisted_14 = ["onClick"];
const _hoisted_15 = ["title"];
const _hoisted_16 = { class: "zs-card__code" };
const _hoisted_17 = { class: "zs-card__foot" };
const _hoisted_18 = { class: "zs-card__num" };
const _hoisted_19 = { class: "zs-card__num zs-card__num--ok" };
const _hoisted_20 = { class: "zs-card__num" };
const _hoisted_21 = {
  key: 3,
  class: "zs-empty"
};
const _hoisted_22 = { class: "zs-left__pager" };
const _hoisted_23 = { class: "zs-right" };
const _hoisted_24 = { class: "zs-statbar" };
const _hoisted_25 = { class: "zs-statbar__nums" };
const _hoisted_26 = { class: "zs-stat" };
const _hoisted_27 = { class: "zs-stat zs-stat--ok" };
const _hoisted_28 = { class: "zs-stat" };
const _hoisted_29 = { class: "zs-statbar__tools" };
const _hoisted_30 = ["disabled"];
const _hoisted_31 = ["disabled"];
const _hoisted_32 = {
  key: 0,
  class: "zs-empty"
};
const _hoisted_33 = {
  key: 1,
  class: "zs-skeleton"
};
const _hoisted_34 = {
  key: 2,
  class: "zs-error"
};
const _hoisted_35 = {
  key: 3,
  class: "zs-empty"
};
const _hoisted_36 = {
  key: 4,
  class: "zs-tree"
};
const _hoisted_37 = { class: "zs-group__head" };
const _hoisted_38 = { class: "zs-group__name" };
const _hoisted_39 = { class: "zs-group__count" };
const _hoisted_40 = ["onDragover", "onDragleave", "onDrop"];
const _hoisted_41 = { class: "zs-path__name" };
const _hoisted_42 = { class: "zs-path__count" };
const _hoisted_43 = ["onDragstart", "onDragover", "onDragleave", "onDrop"];
const _hoisted_44 = ["checked", "onChange"];
const _hoisted_45 = { class: "zs-node__index" };
const _hoisted_46 = ["title", "onClick"];
const _hoisted_47 = { class: "zs-node__code" };
const _hoisted_48 = { class: "zs-node__level" };
const _hoisted_49 = { class: "zs-node__sort" };
const _hoisted_50 = { class: "zs-node__ops" };
const _hoisted_51 = ["disabled", "onClick"];
const _hoisted_52 = ["disabled", "onClick"];
const _hoisted_53 = {
  key: 0,
  class: "zs-empty zs-empty--inline"
};
const _hoisted_54 = {
  key: 0,
  class: "zs-skeleton"
};
const _hoisted_55 = {
  key: 1,
  class: "zs-error"
};
const _hoisted_56 = { class: "zs-checkcards" };
const _hoisted_57 = { class: "zs-checkcard" };
const _hoisted_58 = { class: "zs-checkcard" };
const _hoisted_59 = { class: "zs-checkcard" };
const _hoisted_60 = { class: "zs-checkcard" };
const _hoisted_61 = {
  key: 0,
  class: "zs-table"
};
const _hoisted_62 = { class: "zs-tag zs-tag--warn" };
const _hoisted_63 = { class: "zs-cell-main" };
const _hoisted_64 = { class: "is-act" };
const _hoisted_65 = ["onClick"];
const _hoisted_66 = {
  key: 1,
  class: "zs-ok"
};
const BIND_URL = '/lowCode/data/relations/bind';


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
  course: '/api/lc/data-service/jc_zs_course_list',
  tree: '/api/lc/data-service/jc_zs_tree',
  groupStat: '/api/lc/data-service/jc_zs_group_stat',
  check: '/api/lc/data-service/jc_zs_check',
  move: '/api/lc/data-service/jc_zs_move',
  status: '/api/lc/data-service/jc_zs_status',
  last: '/api/lc/data-service/jc_zs_last'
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

function shortPath(name) {
  return String(name || '').split('/').pop() || String(name || '未分路径');
}

const updatedAt = ref('');
const refreshing = ref(false);
const activeTab = ref('tree');

const courseKeyword = ref('');
const courseRows = ref([]);
const courseLoading = ref(true);
const courseError = ref('');
const coursePage = reactive({ page: 1, perPage: 8, total: 0 });
const currentCourse = ref(null);

const treeRows = ref([]);
const treeLoading = ref(false);
const treeError = ref('');
const treeKeyword = ref('');
const hitId = ref('');
const selectedIds = ref([]);
const draggingId = ref('');
const dropKey = ref('');

const groupStat = ref([]);
const check = reactive({ total: 0, noPath: 0, brokenPath: 0, noSort: 0, dupSort: 0 });
const checkLoading = ref(false);
const checkError = ref('');

const formDlg = reactive({ open: false, title: '', path: '', mode: 'add', id: null });
const lastSeenMax = ref('');

const enabledCount = computed(() => treeRows.value.filter((r) => r.point_status === '启用').length);

const groups = computed(() => {
  const map = new Map();
  treeRows.value.forEach((point) => {
    const full = point.path_name || '未分路径';
    const head = full.split('/')[0] || '未分路径';
    if (!map.has(head)) map.set(head, { key: head, paths: new Map(), total: 0, enabled: 0 });
    const group = map.get(head);
    const pid = String(point.path_id || '');
    if (!group.paths.has(pid)) {
      group.paths.set(pid, { pathId: pid, pathName: shortPath(full), fullName: full, points: [] });
    }
    group.paths.get(pid).points.push(point);
    group.total += 1;
    if (point.point_status === '启用') group.enabled += 1;
  });
  return Array.from(map.values()).map((group) => {
    const paths = Array.from(group.paths.values());
    paths.forEach((path) => {
      path.points.sort((a, b) => (Number(a.sort_no) || 0) - (Number(b.sort_no) || 0) || String(a.id).localeCompare(String(b.id)));
    });
    return { key: group.key, paths, total: group.total, enabled: group.enabled };
  });
});

const visibleNodeCount = computed(() => groups.value.reduce((sum, g) => sum + g.paths.reduce((s2, p) => s2 + filteredPoints(p).length, 0), 0));

function filteredPoints(path) {
  const kw = (treeKeyword.value || '').trim().toLowerCase();
  if (!kw) return path.points;
  return path.points.filter((p) => (p.point_name || '').toLowerCase().includes(kw) || (p.point_code || '').toLowerCase().includes(kw));
}

const checkRows = computed(() => {
  const rows = [];
  const sortMap = new Map();
  treeRows.value.forEach((p) => {
    const pid = String(p.path_id || '');
    if (!pid) {
      rows.push({ key: 'nopath-' + p.id, type: '二级无路径', name: p.point_name, code: p.point_code, path: '—', id: String(p.id) });
    }
    if (p.point_level === '一级' && (p.sort_no == null || p.sort_no === '')) {
      rows.push({ key: 'nosort-' + p.id, type: '一级无排序号', name: p.point_name, code: p.point_code, path: p.path_name || '—', id: String(p.id) });
    }
    const pair = pid + '#' + (p.sort_no == null ? 'null' : p.sort_no);
    if (sortMap.has(pair)) {
      rows.push({ key: 'dup-' + p.id, type: '同路径排序重复', name: p.point_name, code: p.point_code, path: p.path_name || '—', id: String(p.id) });
    } else {
      sortMap.set(pair, true);
    }
  });
  return rows;
});

function stamp() {
  const d = new Date();
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  updatedAt.value = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

function tagClass(status) {
  if (status === '启用') return 'zs-tag--ok';
  if (status === '停用') return 'zs-tag--off';
  return 'zs-tag--draft';
}

function clearCourseKeyword() {
  courseKeyword.value = '';
  reloadCourses();
}

async function loadCourses() {
  courseLoading.value = true;
  courseError.value = '';
  try {
    const data = await call(SVC.course, { keyword: courseKeyword.value, page: coursePage.page, perPage: coursePage.perPage });
    const r = toRows(data);
    courseRows.value = r.rows;
    coursePage.total = r.total;
    if (!currentCourse.value && r.rows.length) selectCourse(r.rows[0], true);
  } catch (e) {
    courseRows.value = [];
    coursePage.total = 0;
    courseError.value = e.message || '课程读取失败';
  } finally {
    courseLoading.value = false;
  }
}

function reloadCourses() {
  coursePage.page = 1;
  loadCourses();
}

async function selectCourse(row, silent) {
  if (!silent && currentCourse.value && String(currentCourse.value.id) === String(row.id)) return;
  if (!silent && (draggingId.value || dropKey.value)) {
    ElMessage.warning('拖拽进行中，先放开再切课程');
    return;
  }
  currentCourse.value = row;
  selectedIds.value = [];
  treeKeyword.value = '';
  hitId.value = '';
  treeRows.value = [];
  await Promise.all([loadTree(), loadGroupStat(), loadCheck()]);
  stamp();
}

async function loadTree() {
  if (!currentCourse.value) return;
  treeLoading.value = true;
  treeError.value = '';
  try {
    const data = await call(SVC.tree, { courseId: currentCourse.value.id });
    treeRows.value = Array.isArray(data) ? data : [];
    const maxId = treeRows.value.reduce((m, r) => (String(r.id) > m ? String(r.id) : m), '');
    if (maxId) lastSeenMax.value = maxId;
    selectedIds.value = selectedIds.value.filter((id) => treeRows.value.some((r) => String(r.id) === id));
  } catch (e) {
    treeRows.value = [];
    treeError.value = e.message || '知识树读取失败';
  } finally {
    treeLoading.value = false;
  }
}

async function loadGroupStat() {
  if (!currentCourse.value) return;
  try {
    const data = await call(SVC.groupStat, { courseId: currentCourse.value.id });
    groupStat.value = Array.isArray(data) ? data : [];
  } catch (e) {
    groupStat.value = [];
  }
}

async function loadCheck() {
  if (!currentCourse.value) return;
  checkLoading.value = true;
  checkError.value = '';
  try {
    const data = await call(SVC.check, { courseId: currentCourse.value.id });
    const row = Array.isArray(data) ? (data[0] || {}) : (data || {});
    check.total = Number(row.total) || 0;
    check.noPath = Number(row.noPath) || 0;
    check.brokenPath = Number(row.brokenPath) || 0;
    check.noSort = Number(row.noSort) || 0;
    check.dupSort = Number(row.dupSort) || 0;
  } catch (e) {
    checkError.value = e.message || '层级校验失败';
  } finally {
    checkLoading.value = false;
  }
}

function toggleSelect(point) {
  const id = String(point.id);
  const idx = selectedIds.value.indexOf(id);
  if (idx >= 0) selectedIds.value.splice(idx, 1);
  else selectedIds.value.push(id);
}

function onTabChange(name) {
  if (name === 'check' && !check.total && !checkLoading.value) loadCheck();
}

function onDragStart(point) {
  draggingId.value = String(point.id);
}

function onDragEnd() {
  draggingId.value = '';
  dropKey.value = '';
}

function onDragOver(key) {
  if (draggingId.value) dropKey.value = key;
}

function onDragLeave(key) {
  if (dropKey.value === key) dropKey.value = '';
}

async function onDropPath(path) {
  const id = draggingId.value;
  dropKey.value = '';
  draggingId.value = '';
  if (!id) return;
  const point = treeRows.value.find((r) => String(r.id) === id);
  if (!point) return;
  if (String(point.path_id) === String(path.pathId)) {
    ElMessage.info('该节点已经在这条路径下');
    return;
  }
  try {
    await ElMessageBox.confirm(
      '把「' + point.point_name + '」从「' + shortPath(point.path_name) + '」移到「' + path.pathName + '」？位序会排到该路径末尾。',
      '变更上级路径', { confirmButtonText: '确认变更', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return;
  }
  const maxSort = path.points.reduce((m, p) => Math.max(m, Number(p.sort_no) || 0), 0);
  await doMove(point, path.pathId, maxSort + 1);
}

async function onDropNode(target, path) {
  const id = draggingId.value;
  dropKey.value = '';
  draggingId.value = '';
  if (!id || String(target.id) === id) return;
  const point = treeRows.value.find((r) => String(r.id) === id);
  if (!point) return;
  const changedPath = String(point.path_id) !== String(target.path_id);
  if (changedPath) {
    try {
      await ElMessageBox.confirm(
        '把「' + point.point_name + '」移到「' + path.pathName + '」并排到「' + target.point_name + '」之前？',
        '变更上级路径', { confirmButtonText: '确认变更', cancelButtonText: '取消', type: 'warning' }
      );
    } catch (e) {
      return;
    }
  }
  await doMove(point, target.path_id, Number(target.sort_no) || 0);
}

async function moveByButton(point, path, delta) {
  const list = path.points;
  const index = list.findIndex((p) => String(p.id) === String(point.id));
  const target = list[index + delta];
  if (!target) return;
  await doMove(point, target.path_id, Number(target.sort_no) || 0);
}

async function doMove(point, pathId, sortNo) {
  try {
    await call(SVC.move, {
      pointId: point.id,
      pathId: pathId,
      level: point.point_level || '二级',
      sortNo: sortNo
    });
    ElMessage.success('已调整位序并保存');
    await Promise.all([loadTree(), loadGroupStat(), loadCheck()]);
    stamp();
  } catch (e) {
    ElMessage.error(e.message || '保存失败，已保留原顺序');
    await loadTree();
  }
}

async function batchStatus(status) {
  if (!selectedIds.value.length) return;
  try {
    await ElMessageBox.confirm(
      '把勾选的 ' + selectedIds.value.length + ' 个节点置为「' + status + '」？停用节点灰显且不计入启用数。',
      '批量' + status, { confirmButtonText: '确认', cancelButtonText: '取消', type: 'warning' }
    );
  } catch (e) {
    return;
  }
  let ok = 0;
  let fail = 0;
  for (const id of selectedIds.value.slice()) {
    try {
      await call(SVC.status, { pointId: id, status: status });
      ok += 1;
    } catch (e) {
      fail += 1;
    }
  }
  selectedIds.value = [];
  ElMessage[fail ? 'warning' : 'success']('成功 ' + ok + ' 条' + (fail ? '，失败 ' + fail + ' 条' : ''));
  await Promise.all([loadTree(), loadGroupStat(), loadCheck()]);
}

function locateByKeyword() {
  const kw = (treeKeyword.value || '').trim().toLowerCase();
  if (!kw) {
    hitId.value = '';
    return;
  }
  const hit = treeRows.value.find((p) => (p.point_name || '').toLowerCase().includes(kw) || (p.point_code || '').toLowerCase().includes(kw));
  if (!hit) {
    hitId.value = '';
    ElMessage.info('没有匹配的节点');
    return;
  }
  hitId.value = String(hit.id);
  setTimeout(() => { hitId.value = ''; }, 1200);
}

function locate(item) {
  treeKeyword.value = item.code || item.name;
  activeTab.value = 'tree';
  hitId.value = item.id;
  setTimeout(() => { hitId.value = ''; }, 1200);
}

function formPath() {
  const base = '/dynamic/lc_knowledge_point_lnfumi/form';
  return APP_ID ? '/app/' + APP_ID + base : base;
}

function openView(point) {
  formDlg.mode = 'view';
  formDlg.id = point.id;
  formDlg.title = '知识点 · ' + (point.point_name || '');
  formDlg.path = formPath();
  formDlg.open = true;
}

function openAdd() {
  formDlg.mode = 'add';
  formDlg.id = null;
  formDlg.title = '新增知识点 · ' + (currentCourse.value ? currentCourse.value.course_name : '');
  formDlg.path = formPath();
  formDlg.open = true;
}

async function onFormSuccess() {
  const wasAdd = formDlg.mode === 'add';
  formDlg.open = false;
  ElMessage.success('已保存');
  if (wasAdd && currentCourse.value) {
    await bindLatestPoint();
  }
  await Promise.all([loadTree(), loadGroupStat(), loadCheck(), loadCourses()]);
}

async function bindLatestPoint() {
  try {
    const data = await call(SVC.last, {});
    const row = Array.isArray(data) ? (data[0] || {}) : (data || {});
    const newId = row.id ? String(row.id) : '';
    if (!newId || newId === lastSeenMax.value) return;
    const res = await request({
      url: BIND_URL,
      method: 'post',
      data: {
        mainTable: 'lc_course_lnfumi',
        fieldName: 'knowledge_points',
        mainId: String(currentCourse.value.id),
        relateTable: 'lc_knowledge_point_lnfumi',
        relateId: newId
      }
    });
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '绑定失败');
    ElMessage.success('新知识点已挂到本课程');
  } catch (e) {
    ElMessage.warning('知识点已建，但未挂到本课程：请在课程表单里补挂');
  }
}

function onFormSwitch(mode, id) {
  formDlg.mode = mode || 'view';
  formDlg.id = id != null ? id : formDlg.id;
}

async function refreshTree() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await Promise.all([loadTree(), loadGroupStat(), loadCheck()]);
    stamp();
    ElMessage.success('已刷新');
  } catch (e) {
    ElMessage.error('刷新失败，请重试');
  } finally {
    setTimeout(() => { refreshing.value = false; }, 240);
  }
}

onMounted(async () => {
  await loadCourses();
  stamp();
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[9] || (_cache[9] = createElementVNode("div", { class: "zs-hero__main" }, [
        createElementVNode("h1", { class: "zs-hero__title" }, "知识点树编排"),
        createElementVNode("p", { class: "zs-hero__sub" }, "按课程编排两级知识树：拖拽改上级与位序，停用即灰显，层级异常一处校验")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        (currentCourse.value)
          ? (openBlock(), createElementBlock("span", _hoisted_4, toDisplayString(currentCourse.value.course_name), 1))
          : createCommentVNode("", true),
        createElementVNode("span", _hoisted_5, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "zs-btn zs-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshTree
        }, [
          createElementVNode("span", {
            class: normalizeClass(["zs-spin", { 'is-on': refreshing.value }])
          }, null, 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_6)
      ])
    ]),
    createElementVNode("div", _hoisted_7, [
      createElementVNode("aside", _hoisted_8, [
        createElementVNode("div", _hoisted_9, [
          _cache[10] || (_cache[10] = createElementVNode("h2", null, "课程", -1)),
          createElementVNode("span", _hoisted_10, toDisplayString(coursePage.total) + " 门", 1)
        ]),
        createVNode(_component_el_input, {
          modelValue: courseKeyword.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((courseKeyword).value = $event)),
          placeholder: "课程名称 / 编码",
          clearable: "",
          size: "small",
          class: "zs-left__search",
          onKeyup: withKeys(reloadCourses, ["enter"]),
          onClear: reloadCourses
        }, null, 8, ["modelValue"]),
        (courseLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_11))
          : (courseError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_12, [
                _cache[11] || (_cache[11] = createElementVNode("span", { class: "zs-error__icon" }, "!", -1)),
                createElementVNode("p", null, toDisplayString(courseError.value), 1),
                createElementVNode("button", {
                  class: "zs-btn zs-btn--ghost",
                  onClick: loadCourses
                }, "重试")
              ]))
            : (courseRows.value.length)
              ? (openBlock(), createElementBlock("ul", _hoisted_13, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(courseRows.value, (row) => {
                    return (openBlock(), createElementBlock("li", {
                      key: row.id,
                      class: normalizeClass(["zs-card", { 'is-active': currentCourse.value && currentCourse.value.id === row.id }]),
                      onClick: $event => (selectCourse(row))
                    }, [
                      createElementVNode("span", {
                        class: "zs-card__name",
                        title: row.course_name
                      }, toDisplayString(row.course_name), 9, _hoisted_15),
                      createElementVNode("span", _hoisted_16, toDisplayString(row.course_code), 1),
                      createElementVNode("span", _hoisted_17, [
                        createElementVNode("span", _hoisted_18, toDisplayString(row.point_count) + " 节点", 1),
                        createElementVNode("span", _hoisted_19, toDisplayString(row.enabled_count) + " 启用", 1),
                        createElementVNode("span", _hoisted_20, toDisplayString(row.path_count) + " 路径", 1)
                      ]),
                      createElementVNode("span", {
                        class: normalizeClass(["zs-card__tag", tagClass(row.course_status)])
                      }, toDisplayString(row.course_status), 3)
                    ], 10, _hoisted_14))
                  }), 128))
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_21, [
                  _cache[12] || (_cache[12] = createElementVNode("p", { class: "zs-empty__main" }, "没有符合条件的课程", -1)),
                  _cache[13] || (_cache[13] = createElementVNode("p", { class: "zs-empty__sub" }, "清空检索词再看看", -1)),
                  createElementVNode("button", {
                    class: "zs-btn zs-btn--ghost",
                    onClick: clearCourseKeyword
                  }, "清空检索")
                ])),
        createElementVNode("div", _hoisted_22, [
          createVNode(_component_el_pagination, {
            "current-page": coursePage.page,
            "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => ((coursePage.page) = $event)),
            "page-size": coursePage.perPage,
            total: coursePage.total,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: loadCourses
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("section", _hoisted_23, [
        createElementVNode("div", _hoisted_24, [
          createElementVNode("div", _hoisted_25, [
            createElementVNode("span", _hoisted_26, [
              createElementVNode("b", null, toDisplayString(treeRows.value.length), 1),
              _cache[14] || (_cache[14] = createTextVNode(" 节点", -1))
            ]),
            createElementVNode("span", _hoisted_27, [
              createElementVNode("b", null, toDisplayString(enabledCount.value), 1),
              _cache[15] || (_cache[15] = createTextVNode(" 启用", -1))
            ]),
            createElementVNode("span", _hoisted_28, [
              createElementVNode("b", null, toDisplayString(groupStat.value.length), 1),
              _cache[16] || (_cache[16] = createTextVNode(" 路径组", -1))
            ]),
            createElementVNode("span", {
              class: normalizeClass(["zs-stat", { 'zs-stat--warn': check.total > 0 }])
            }, [
              createElementVNode("b", null, toDisplayString(check.total), 1),
              _cache[17] || (_cache[17] = createTextVNode(" 异常", -1))
            ], 2)
          ]),
          createElementVNode("div", _hoisted_29, [
            createVNode(_component_el_input, {
              modelValue: treeKeyword.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((treeKeyword).value = $event)),
              placeholder: "节点名称 / 编码，回车定位",
              clearable: "",
              size: "small",
              class: "zs-statbar__input",
              onKeyup: withKeys(locateByKeyword, ["enter"]),
              onClear: _cache[3] || (_cache[3] = $event => (treeKeyword.value = ''))
            }, null, 8, ["modelValue"]),
            createElementVNode("button", {
              class: "zs-btn zs-btn--primary",
              onClick: openAdd
            }, "新增知识点"),
            createElementVNode("button", {
              class: "zs-btn zs-btn--ghost",
              disabled: !selectedIds.value.length,
              onClick: _cache[4] || (_cache[4] = $event => (batchStatus('启用')))
            }, "批量启用", 8, _hoisted_30),
            createElementVNode("button", {
              class: "zs-btn zs-btn--ghost",
              disabled: !selectedIds.value.length,
              onClick: _cache[5] || (_cache[5] = $event => (batchStatus('停用')))
            }, "批量停用", 8, _hoisted_31)
          ])
        ]),
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((activeTab).value = $event)),
          class: "zs-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "知识树",
              name: "tree"
            }, {
              default: withCtx(() => [
                (!currentCourse.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_32, [...(_cache[18] || (_cache[18] = [
                      createElementVNode("p", { class: "zs-empty__main" }, "先从左侧选一门课程", -1),
                      createElementVNode("p", { class: "zs-empty__sub" }, "右侧按该课程展开两级知识树", -1)
                    ]))]))
                  : (treeLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_33))
                    : (treeError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_34, [
                          _cache[19] || (_cache[19] = createElementVNode("span", { class: "zs-error__icon" }, "!", -1)),
                          createElementVNode("p", null, toDisplayString(treeError.value), 1),
                          createElementVNode("button", {
                            class: "zs-btn zs-btn--ghost",
                            onClick: loadTree
                          }, "重试")
                        ]))
                      : (!groups.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_35, [
                            _cache[20] || (_cache[20] = createElementVNode("p", { class: "zs-empty__main" }, "这门课程还没有知识单元", -1)),
                            _cache[21] || (_cache[21] = createElementVNode("p", { class: "zs-empty__sub" }, "点「新增知识点」建第一批节点，再回来拖拽编排", -1)),
                            createElementVNode("button", {
                              class: "zs-btn zs-btn--primary",
                              onClick: openAdd
                            }, "新增知识点")
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_36, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (group) => {
                              return (openBlock(), createElementBlock("div", {
                                key: group.key,
                                class: "zs-group"
                              }, [
                                createElementVNode("div", _hoisted_37, [
                                  createElementVNode("span", _hoisted_38, toDisplayString(group.key), 1),
                                  createElementVNode("span", _hoisted_39, toDisplayString(group.total) + " 节点 · " + toDisplayString(group.enabled) + " 启用", 1)
                                ]),
                                (openBlock(true), createElementBlock(Fragment, null, renderList(group.paths, (path) => {
                                  return (openBlock(), createElementBlock("div", {
                                    key: path.pathId,
                                    class: normalizeClass(["zs-path", { 'is-dragover': dropKey.value === 'path-' + path.pathId }]),
                                    onDragover: withModifiers($event => (onDragOver('path-' + path.pathId)), ["prevent"]),
                                    onDragleave: $event => (onDragLeave('path-' + path.pathId)),
                                    onDrop: withModifiers($event => (onDropPath(path)), ["prevent"])
                                  }, [
                                    createElementVNode("span", _hoisted_41, toDisplayString(path.pathName), 1),
                                    createElementVNode("span", _hoisted_42, toDisplayString(path.points.length) + " 节点", 1),
                                    _cache[22] || (_cache[22] = createElementVNode("span", { class: "zs-path__hint" }, "拖到这里改上级", -1))
                                  ], 42, _hoisted_40))
                                }), 128)),
                                (openBlock(true), createElementBlock(Fragment, null, renderList(group.paths, (path) => {
                                  return (openBlock(), createElementBlock(Fragment, {
                                    key: 'n-' + path.pathId
                                  }, [
                                    (openBlock(true), createElementBlock(Fragment, null, renderList(filteredPoints(path), (point, index) => {
                                      return (openBlock(), createElementBlock("div", {
                                        key: point.id,
                                        class: normalizeClass(["zs-node", {
                      'is-disabled': point.point_status !== '启用',
                      'is-selected': selectedIds.value.includes(String(point.id)),
                      'is-dragging': draggingId.value === String(point.id),
                      'is-dragover': dropKey.value === 'node-' + point.id,
                      'is-hit': hitId.value === String(point.id)
                    }]),
                                        draggable: "true",
                                        onDragstart: $event => (onDragStart(point)),
                                        onDragend: onDragEnd,
                                        onDragover: withModifiers($event => (onDragOver('node-' + point.id)), ["prevent"]),
                                        onDragleave: $event => (onDragLeave('node-' + point.id)),
                                        onDrop: withModifiers($event => (onDropNode(point, path)), ["prevent"])
                                      }, [
                                        createElementVNode("input", {
                                          type: "checkbox",
                                          class: "zs-node__check",
                                          checked: selectedIds.value.includes(String(point.id)),
                                          onChange: $event => (toggleSelect(point))
                                        }, null, 40, _hoisted_44),
                                        createElementVNode("span", _hoisted_45, toDisplayString(index + 1), 1),
                                        createElementVNode("a", {
                                          class: "zs-node__name",
                                          title: point.point_name,
                                          onClick: $event => (openView(point))
                                        }, toDisplayString(point.point_name), 9, _hoisted_46),
                                        createElementVNode("span", _hoisted_47, toDisplayString(point.point_code), 1),
                                        createElementVNode("span", _hoisted_48, toDisplayString(point.point_level), 1),
                                        createElementVNode("span", _hoisted_49, "排序 " + toDisplayString(point.sort_no == null ? 0 : point.sort_no), 1),
                                        createElementVNode("span", {
                                          class: normalizeClass(["zs-tag", tagClass(point.point_status)])
                                        }, toDisplayString(point.point_status), 3),
                                        createElementVNode("span", _hoisted_50, [
                                          createElementVNode("button", {
                                            class: "zs-btn zs-btn--link",
                                            disabled: index === 0,
                                            onClick: withModifiers($event => (moveByButton(point, path, -1)), ["stop"])
                                          }, "上移", 8, _hoisted_51),
                                          createElementVNode("button", {
                                            class: "zs-btn zs-btn--link",
                                            disabled: index === path.points.length - 1,
                                            onClick: withModifiers($event => (moveByButton(point, path, 1)), ["stop"])
                                          }, "下移", 8, _hoisted_52)
                                        ])
                                      ], 42, _hoisted_43))
                                    }), 128))
                                  ], 64))
                                }), 128))
                              ]))
                            }), 128)),
                            (!visibleNodeCount.value)
                              ? (openBlock(), createElementBlock("div", _hoisted_53, [
                                  _cache[23] || (_cache[23] = createElementVNode("p", { class: "zs-empty__main" }, "没有匹配的节点", -1)),
                                  _cache[24] || (_cache[24] = createElementVNode("p", { class: "zs-empty__sub" }, "检索词太具体，或节点都在这条路径之外", -1)),
                                  createElementVNode("button", {
                                    class: "zs-btn zs-btn--ghost",
                                    onClick: _cache[6] || (_cache[6] = $event => (treeKeyword.value = ''))
                                  }, "清空检索")
                                ]))
                              : createCommentVNode("", true)
                          ])),
                _cache[25] || (_cache[25] = createElementVNode("p", { class: "zs-tip" }, "拖节点到「路径」行改上级；拖到其它节点上改位序。停用节点灰显，不计入启用数。", -1))
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: '层级校验（' + check.total + '）',
              name: "check"
            }, {
              default: withCtx(() => [
                (checkLoading.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_54))
                  : (checkError.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_55, [
                        _cache[26] || (_cache[26] = createElementVNode("span", { class: "zs-error__icon" }, "!", -1)),
                        createElementVNode("p", null, toDisplayString(checkError.value), 1),
                        createElementVNode("button", {
                          class: "zs-btn zs-btn--ghost",
                          onClick: loadCheck
                        }, "重试")
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                        createElementVNode("div", _hoisted_56, [
                          createElementVNode("div", _hoisted_57, [
                            _cache[27] || (_cache[27] = createElementVNode("span", null, "二级无路径", -1)),
                            createElementVNode("b", {
                              class: normalizeClass({ 'is-warn': check.noPath })
                            }, toDisplayString(check.noPath), 3)
                          ]),
                          createElementVNode("div", _hoisted_58, [
                            _cache[28] || (_cache[28] = createElementVNode("span", null, "路径断裂", -1)),
                            createElementVNode("b", {
                              class: normalizeClass({ 'is-warn': check.brokenPath })
                            }, toDisplayString(check.brokenPath), 3)
                          ]),
                          createElementVNode("div", _hoisted_59, [
                            _cache[29] || (_cache[29] = createElementVNode("span", null, "一级无排序号", -1)),
                            createElementVNode("b", {
                              class: normalizeClass({ 'is-warn': check.noSort })
                            }, toDisplayString(check.noSort), 3)
                          ]),
                          createElementVNode("div", _hoisted_60, [
                            _cache[30] || (_cache[30] = createElementVNode("span", null, "同路径排序重复", -1)),
                            createElementVNode("b", {
                              class: normalizeClass({ 'is-warn': check.dupSort })
                            }, toDisplayString(check.dupSort), 3)
                          ])
                        ]),
                        (checkRows.value.length)
                          ? (openBlock(), createElementBlock("table", _hoisted_61, [
                              _cache[31] || (_cache[31] = createElementVNode("thead", null, [
                                createElementVNode("tr", null, [
                                  createElementVNode("th", null, "异常类型"),
                                  createElementVNode("th", null, "节点"),
                                  createElementVNode("th", null, "编码"),
                                  createElementVNode("th", null, "所在路径"),
                                  createElementVNode("th", { class: "is-act" }, "操作")
                                ])
                              ], -1)),
                              createElementVNode("tbody", null, [
                                (openBlock(true), createElementBlock(Fragment, null, renderList(checkRows.value, (item) => {
                                  return (openBlock(), createElementBlock("tr", {
                                    key: item.key,
                                    class: "zs-table__row"
                                  }, [
                                    createElementVNode("td", null, [
                                      createElementVNode("span", _hoisted_62, toDisplayString(item.type), 1)
                                    ]),
                                    createElementVNode("td", _hoisted_63, toDisplayString(item.name), 1),
                                    createElementVNode("td", null, toDisplayString(item.code), 1),
                                    createElementVNode("td", null, toDisplayString(item.path), 1),
                                    createElementVNode("td", _hoisted_64, [
                                      createElementVNode("button", {
                                        class: "zs-btn zs-btn--link",
                                        onClick: $event => (locate(item))
                                      }, "定位", 8, _hoisted_65)
                                    ])
                                  ]))
                                }), 128))
                              ])
                            ]))
                          : (openBlock(), createElementBlock("div", _hoisted_66, [...(_cache[32] || (_cache[32] = [
                              createElementVNode("span", { class: "zs-ok__icon" }, "✓", -1),
                              createElementVNode("p", null, "层级无误：路径完整、排序号齐全且同路径不重复", -1)
                            ]))]))
                      ], 64))
              ]),
              _: 1
            }, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "zs-dialog"
    }, {
      default: withCtx(() => [
        _cache[33] || (_cache[33] = createElementVNode("p", { class: "zs-dialog__tip" }, "查看与新增都使用平台生成的知识点表单页渲染，字段校验与字典翻译由生成页负责；新增成功后本页把它挂到当前课程。", -1)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d2ea2f0a"]]);

export { Page, Page as default };
