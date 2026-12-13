const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, withKeys, createElementVNode, toDisplayString, createCommentVNode, normalizeClass, createTextVNode, createVNode, withCtx, Fragment, renderList, createBlock, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "md-hero" };
const _hoisted_2 = { class: "md-hero__meta" };
const _hoisted_3 = {
  key: 0,
  class: "md-hero__group"
};
const _hoisted_4 = ["title"];
const _hoisted_5 = { class: "md-hero__group-code" };
const _hoisted_6 = { class: "md-hero__time" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = { class: "md-groups" };
const _hoisted_9 = { class: "md-groups__head" };
const _hoisted_10 = { class: "md-groups__title" };
const _hoisted_11 = { class: "md-groups__tools" };
const _hoisted_12 = ["disabled"];
const _hoisted_13 = ["disabled"];
const _hoisted_14 = {
  key: 0,
  class: "md-group-track"
};
const _hoisted_15 = {
  key: 1,
  class: "md-inline-error"
};
const _hoisted_16 = {
  key: 2,
  class: "md-empty md-empty--band"
};
const _hoisted_17 = {
  key: 3,
  class: "md-group-track"
};
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "md-group-card__top" };
const _hoisted_20 = ["title"];
const _hoisted_21 = { class: "md-group-card__code" };
const _hoisted_22 = { class: "md-group-card__tags" };
const _hoisted_23 = { class: "md-mini-tag" };
const _hoisted_24 = { class: "md-mini-tag" };
const _hoisted_25 = { class: "md-group-card__nums" };
const _hoisted_26 = { class: "md-num md-num--ok" };
const _hoisted_27 = { class: "md-num md-num--danger" };
const _hoisted_28 = { class: "md-body" };
const _hoisted_29 = { class: "md-pane md-pool" };
const _hoisted_30 = { class: "md-pane__head" };
const _hoisted_31 = { class: "md-pane__title" };
const _hoisted_32 = { class: "md-pane__count" };
const _hoisted_33 = { class: "md-pane__stat" };
const _hoisted_34 = { class: "md-chip" };
const _hoisted_35 = { class: "md-chip md-chip--ok" };
const _hoisted_36 = { class: "md-chip md-chip--danger" };
const _hoisted_37 = { class: "md-pane__tools" };
const _hoisted_38 = ["disabled"];
const _hoisted_39 = { class: "md-pane__scroll" };
const _hoisted_40 = {
  key: 0,
  class: "md-skeleton-rows"
};
const _hoisted_41 = {
  key: 1,
  class: "md-inline-error"
};
const _hoisted_42 = {
  key: 2,
  class: "md-empty"
};
const _hoisted_43 = ["onClick"];
const _hoisted_44 = { class: "md-pane__foot" };
const _hoisted_45 = { class: "md-pane__hint" };
const _hoisted_46 = { class: "md-rail" };
const _hoisted_47 = { class: "md-rail__block" };
const _hoisted_48 = { class: "md-rail__num md-rail__num--ok" };
const _hoisted_49 = ["disabled"];
const _hoisted_50 = ["disabled"];
const _hoisted_51 = { class: "md-rail__block" };
const _hoisted_52 = { class: "md-rail__num md-rail__num--danger" };
const _hoisted_53 = ["disabled"];
const _hoisted_54 = {
  key: 0,
  class: "md-rail__tip"
};
const _hoisted_55 = { class: "md-pane md-members" };
const _hoisted_56 = { class: "md-pane__head" };
const _hoisted_57 = { class: "md-pane__title" };
const _hoisted_58 = { class: "md-pane__count" };
const _hoisted_59 = { class: "md-pane__stat" };
const _hoisted_60 = { class: "md-seam-note" };
const _hoisted_61 = { class: "md-pane__tools" };
const _hoisted_62 = { class: "md-pane__scroll" };
const _hoisted_63 = {
  key: 0,
  class: "md-skeleton-rows"
};
const _hoisted_64 = {
  key: 1,
  class: "md-inline-error"
};
const _hoisted_65 = {
  key: 2,
  class: "md-empty"
};
const _hoisted_66 = ["onClick"];
const _hoisted_67 = { class: "md-tag md-tag--muted" };
const _hoisted_68 = ["onClick"];
const _hoisted_69 = { class: "md-tag md-tag--danger" };
const _hoisted_70 = {
  key: 1,
  class: "md-empty"
};
const _hoisted_71 = { class: "md-pane__foot" };
const _hoisted_72 = { class: "md-pane__hint" };
const _hoisted_73 = { class: "md-tray" };
const _hoisted_74 = { class: "md-tray__left" };
const _hoisted_75 = { class: "md-tray__ok" };
const _hoisted_76 = { class: "md-tray__danger" };
const _hoisted_77 = {
  key: 0,
  class: "md-tray__names"
};
const _hoisted_78 = {
  key: 1,
  class: "md-tray__names md-tray__names--muted"
};
const _hoisted_79 = { class: "md-tray__right" };
const _hoisted_80 = {
  key: 0,
  class: "md-tray__result"
};
const _hoisted_81 = {
  key: 1,
  class: "md-tray__hint"
};
const _hoisted_82 = { class: "md-dialog__body" };
const _hoisted_83 = { class: "md-dialog__lead" };
const _hoisted_84 = { class: "md-dialog__list" };
const _hoisted_85 = { class: "md-dialog__who" };
const _hoisted_86 = {
  key: 0,
  class: "md-dialog__note"
};
const _hoisted_87 = {
  key: 1,
  class: "md-dialog__note"
};
const _hoisted_88 = ["disabled"];
const _hoisted_89 = ["disabled"];
const _hoisted_90 = { class: "md-dialog__body" };
const _hoisted_91 = { class: "md-dialog__lead" };
const _hoisted_92 = { class: "md-dialog__list" };
const _hoisted_93 = { class: "md-dialog__who" };
const _hoisted_94 = ["disabled"];
const _hoisted_95 = ["disabled"];
const _hoisted_96 = { class: "md-dialog__body" };
const TABLE = 'lc_group_member_lnfumi';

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
  groups: '/api/lc/data-service/jc_md_group_list',
  stat: '/api/lc/data-service/jc_md_group_stat',
  pool: '/api/lc/data-service/jc_md_pool_list',
  members: '/api/lc/data-service/jc_md_member_list',
  memberStat: '/api/lc/data-service/jc_md_member_stat',
  add: '/api/lc/data-service/jc_md_add',
  remove: '/api/lc/data-service/jc_md_remove'
};

async function call(url, data) {
  const res = await request({ url, method: 'post', data: data || {} });
  if (!res || res.code !== 200) {
    throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  }
  return res.data;
}

function toPage(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = (data && Array.isArray(data.rows)) ? data.rows : [];
  const total = Number((data && data.total) != null ? data.total : rows.length) || 0;
  return { rows, total };
}

const updatedAt = ref('');
const refreshing = ref(false);
const lastResult = ref('');

const groupKeyword = ref('');
const groupStatus = ref('');
const groupRows = ref([]);
const groupLoading = ref(true);
const groupError = ref('');
const groupPage = reactive({ page: 1, perPage: 6, total: 0 });
const currentGroup = ref(null);

const groupStat = reactive({ member_total: 0, active_cnt: 0, removed_cnt: 0, pool_total: 0, pool_active: 0, pool_removed: 0 });

const poolKeyword = ref('');
const poolStatus = ref('在组');
const poolRows = ref([]);
const poolLoading = ref(false);
const poolError = ref('');
const poolPage = reactive({ page: 1, perPage: 8, total: 0 });
const poolSelection = ref([]);
const poolTableRef = ref(null);
const poolSearchRef = ref(null);

const memberTab = ref('在组');
const memberKeyword = ref('');
const memberRows = ref([]);
const removedRows = ref([]);
const memberLoading = ref(false);
const memberError = ref('');
const memberPage = reactive({ page: 1, perPage: 8, total: 0 });
const memberSelection = ref([]);
const memberTableRef = ref(null);

const addDlg = reactive({ open: false, rows: [], busy: false, hasCross: false });
const removeDlg = reactive({ open: false, rows: [], reason: '', busy: false });
const detailDlg = reactive({ open: false, id: null, title: '', row: {} });

const formPath = computed(() => (APP_ID ? '/app/' + APP_ID + '/dynamic/' + TABLE + '/form' : '/dynamic/' + TABLE + '/form'));
const groupPages = computed(() => Math.max(1, Math.ceil(groupPage.total / groupPage.perPage)) || 1);
const poolStat = computed(() => ({
  total: Number(groupStat.pool_total) || 0,
  active: Number(groupStat.pool_active) || 0,
  removed: Number(groupStat.pool_removed) || 0
}));
const hasSelection = computed(() => poolSelection.value.length > 0 || memberSelection.value.length > 0);
const groupWritable = computed(() => !!currentGroup.value && currentGroup.value.group_status !== '停用');
const canAdd = computed(() => groupWritable.value && poolSelection.value.length > 0);
const canRemove = computed(() => groupWritable.value && memberTab.value === '在组' && memberSelection.value.length > 0);
const pendingNames = computed(() => {
  const names = []
    .concat(poolSelection.value.map((r) => r.student_name))
    .concat(memberSelection.value.map((r) => r.student_name));
  if (!names.length) return '';
  return names.slice(0, 3).join('、') + (names.length > 3 ? ' 等 ' + names.length + ' 人' : '');
});

function stamp() {
  const d = new Date();
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  updatedAt.value = d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
}

function fmtTime(value) {
  if (!value) return '—';
  return String(value).replace('T', ' ').slice(0, 16);
}

function groupDotClass(status) {
  if (status === '启用') return 'md-dot--ok';
  if (status === '停用') return 'md-dot--off';
  return 'md-dot--warn';
}

function memberTagClass(status) {
  if (status === '在组') return 'md-tag--ok';
  if (status === '已移出') return 'md-tag--danger';
  return 'md-tag--muted';
}

function poolSelectable(row) {
  return row.member_status === '在组' && groupWritable.value;
}

function onPoolSelect(rows) {
  poolSelection.value = rows || [];
}

function onMemberSelect(rows) {
  memberSelection.value = rows || [];
}

function selectAllPool() {
  const table = poolTableRef.value;
  if (!table) return;
  const all = poolRows.value.filter((row) => poolSelectable(row));
  const selected = poolSelection.value.length === all.length && all.length > 0;
  poolRows.value.forEach((row) => table.toggleRowSelection(row, !selected && poolSelectable(row)));
}

function clearSelections() {
  poolSelection.value = [];
  memberSelection.value = [];
  if (poolTableRef.value) poolTableRef.value.clearSelection();
  if (memberTableRef.value) memberTableRef.value.clearSelection();
}

async function loadGroups(selectFirst) {
  groupLoading.value = true;
  groupError.value = '';
  try {
    const data = await call(SVC.groups, {
      keyword: groupKeyword.value,
      status: groupStatus.value,
      page: groupPage.page,
      perPage: groupPage.perPage
    });
    const page = toPage(data);
    groupRows.value = page.rows;
    groupPage.total = page.total;
    if (groupPage.page > groupPages.value) {
      groupPage.page = groupPages.value;
      return loadGroups(selectFirst);
    }
    if (selectFirst === true && !currentGroup.value && page.rows.length) {
      currentGroup.value = page.rows[0];
      await loadAll();
    } else if (currentGroup.value) {
      const fresh = page.rows.find((row) => String(row.id) === String(currentGroup.value.id));
      if (fresh) currentGroup.value = fresh;
    }
  } catch (e) {
    groupRows.value = [];
    groupPage.total = 0;
    groupError.value = e.message || '分组读取失败';
  } finally {
    groupLoading.value = false;
  }
}

function reloadGroups() {
  groupPage.page = 1;
  loadGroups(false);
}

function resetGroupFilter() {
  groupKeyword.value = '';
  groupStatus.value = '';
  reloadGroups();
}

function flipGroupPage(delta) {
  const next = groupPage.page + delta;
  if (next < 1 || next > groupPages.value) return;
  groupPage.page = next;
  loadGroups(false);
}

async function loadStat() {
  if (!currentGroup.value) return;
  try {
    const data = await call(SVC.stat, { groupId: currentGroup.value.id, page: 1, perPage: 1 });
    const page = toPage(data);
    const row = page.rows[0] || {};
    groupStat.member_total = Number(row.member_total) || 0;
    groupStat.active_cnt = Number(row.active_cnt) || 0;
    groupStat.removed_cnt = Number(row.removed_cnt) || 0;
    groupStat.pool_total = Number(row.pool_total) || 0;
    groupStat.pool_active = Number(row.pool_active) || 0;
    groupStat.pool_removed = Number(row.pool_removed) || 0;
  } catch (e) {
    groupStat.member_total = 0;
    groupStat.active_cnt = 0;
    groupStat.removed_cnt = 0;
    groupStat.pool_total = 0;
    groupStat.pool_active = 0;
    groupStat.pool_removed = 0;
  }
}

async function loadPool() {
  if (!currentGroup.value) return;
  poolLoading.value = true;
  poolError.value = '';
  try {
    const data = await call(SVC.pool, {
      groupId: currentGroup.value.id,
      keyword: poolKeyword.value,
      status: poolStatus.value,
      page: poolPage.page,
      perPage: poolPage.perPage
    });
    const page = toPage(data);
    poolRows.value = page.rows;
    poolPage.total = page.total;
    poolSelection.value = [];
    if (poolTableRef.value) poolTableRef.value.clearSelection();
  } catch (e) {
    poolRows.value = [];
    poolPage.total = 0;
    poolError.value = e.message || '候选池读取失败';
  } finally {
    poolLoading.value = false;
  }
}

function reloadPool() {
  poolPage.page = 1;
  loadPool();
}

function resetPoolFilter() {
  poolKeyword.value = '';
  poolStatus.value = '在组';
  reloadPool();
}

async function loadMember() {
  if (!currentGroup.value) return;
  memberLoading.value = true;
  memberError.value = '';

  if (memberTab.value === '已移出') {
    try {
      const data = await call(SVC.members, {
        groupId: currentGroup.value.id,
        status: '已移出',
        keyword: memberKeyword.value,
        page: 1,
        perPage: 200
      });
      removedRows.value = toPage(data).rows;
    } catch (e) {
      removedRows.value = [];
      memberError.value = e.message || '已移出名单读取失败';
    } finally {
      memberLoading.value = false;
    }
    return;
  }

  try {
    const data = await call(SVC.members, {
      groupId: currentGroup.value.id,
      status: '在组',
      keyword: memberKeyword.value,
      page: memberPage.page,
      perPage: memberPage.perPage
    });
    const page = toPage(data);
    memberRows.value = page.rows;
    memberPage.total = page.total;
    memberSelection.value = [];
    if (memberTableRef.value) memberTableRef.value.clearSelection();
  } catch (e) {
    memberRows.value = [];
    memberPage.total = 0;
    memberError.value = e.message || '在组名单读取失败';
  } finally {
    memberLoading.value = false;
  }
}

function reloadMember() {
  memberPage.page = 1;
  loadMember();
}

function onMemberTab() {
  memberPage.page = 1;
  memberSelection.value = [];
  if (memberTableRef.value) memberTableRef.value.clearSelection();
  loadMember();
}

async function loadAll() {
  await Promise.all([loadStat(), loadPool(), loadMember()]);
  stamp();
}

async function selectGroup(row) {
  if (currentGroup.value && String(currentGroup.value.id) === String(row.id)) return;
  if (hasSelection.value) {
    try {
      await ElMessageBox.confirm('切换分组会清空本次勾选，继续吗？', '放弃本次勾对？', {
        confirmButtonText: '继续切换',
        cancelButtonText: '留在本组',
        type: 'warning'
      });
    } catch (e) {
      return;
    }
  }
  currentGroup.value = row;
  clearSelections();
  groupStat.member_total = 0;
  groupStat.active_cnt = 0;
  groupStat.removed_cnt = 0;
  memberTab.value = '在组';
  poolKeyword.value = '';
  memberKeyword.value = '';
  poolPage.page = 1;
  memberPage.page = 1;
  await loadAll();
}

function askAdd() {
  if (!canAdd.value) return;
  addDlg.rows = poolSelection.value.slice();
  addDlg.hasCross = addDlg.rows.some((row) => Number(row.group_count) > 0);
  addDlg.busy = false;
  addDlg.open = true;
}

async function confirmAdd() {
  if (!currentGroup.value || !addDlg.rows.length) return;
  addDlg.busy = true;
  let created = 0;
  let repeated = 0;
  let failed = 0;
  for (const row of addDlg.rows) {
    try {
      const affected = await call(SVC.add, { groupId: currentGroup.value.id, memberId: row.id });
      if (Number(affected) === 0) repeated += 1;
      else created += 1;
    } catch (e) {
      failed += 1;
    }
  }
  addDlg.busy = false;
  addDlg.open = false;
  lastResult.value = '加入完成：新增 ' + created + ' 人' + (repeated ? '，已在组 ' + repeated + ' 人' : '') + (failed ? '，失败 ' + failed + ' 人' : '');
  if (failed) ElMessage.warning(lastResult.value);
  else if (repeated && !created) ElMessage.info('所选学生均已在本组，未重复写入');
  else ElMessage.success(lastResult.value);
  clearSelections();
  await Promise.all([loadAll(), loadGroups(false)]);
}

function askRemove() {
  if (!canRemove.value) return;
  removeDlg.rows = memberSelection.value.slice();
  removeDlg.reason = '';
  removeDlg.busy = false;
  removeDlg.open = true;
}

async function confirmRemove() {
  if (!currentGroup.value || !removeDlg.rows.length || !removeDlg.reason) return;
  removeDlg.busy = true;
  let ok = 0;
  let failed = 0;
  for (const row of removeDlg.rows) {
    try {
      await call(SVC.remove, { memberId: row.id, reason: removeDlg.reason });
      ok += 1;
    } catch (e) {
      failed += 1;
    }
  }
  removeDlg.busy = false;
  removeDlg.open = false;
  lastResult.value = '移出完成：成功 ' + ok + ' 人' + (failed ? '，失败 ' + failed + ' 人' : '');
  if (failed) ElMessage.warning(lastResult.value);
  else ElMessage.success(lastResult.value);
  clearSelections();
  await Promise.all([loadAll(), loadGroups(false)]);
}

async function openDetail(row) {
  detailDlg.row = row || {};
  detailDlg.id = row && row.id != null ? row.id : null;
  detailDlg.title = '学生详情 · ' + ((row && row.student_name) || '');
  detailDlg.open = true;
  if (!detailDlg.id) return;
  try {
    const data = await call(SVC.memberStat, { memberId: detailDlg.id, page: 1, perPage: 1 });
    const fresh = toPage(data).rows[0];
    if (fresh) detailDlg.row = Object.assign({}, row, fresh);
  } catch (e) {
    // 详情兜底：取不到最新归属时保留列表行，不阻塞查看
  }
}

function onFormSwitch(mode, id) {
  if (id != null) detailDlg.id = id;
}

function focusPool() {
  if (poolSearchRef.value && poolSearchRef.value.focus) poolSearchRef.value.focus();
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await Promise.all([loadGroups(false), loadAll()]);
    ElMessage.success('已刷新');
  } catch (e) {
    ElMessage.error('刷新失败，请重试');
  } finally {
    setTimeout(() => { refreshing.value = false; }, 220);
  }
}

onMounted(async () => {
  await loadGroups(true);
  stamp();
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", {
    class: "jc-md",
    "data-page-archetype": "A7",
    onKeydown: withKeys(clearSelections, ["esc"])
  }, [
    createElementVNode("header", _hoisted_1, [
      _cache[16] || (_cache[16] = createElementVNode("div", { class: "md-hero__main" }, [
        createElementVNode("div", { class: "md-hero__badge" }, "分组名单 · 勾对编排"),
        createElementVNode("h1", { class: "md-hero__title" }, "分组名单编排工作台"),
        createElementVNode("p", { class: "md-hero__sub" }, "左边挑人、右边点名，一次勾对写清入组与移出；同一学生重复加入只提示不重复写。")
      ], -1)),
      createElementVNode("div", _hoisted_2, [
        (currentGroup.value)
          ? (openBlock(), createElementBlock("div", _hoisted_3, [
              createElementVNode("span", {
                class: "md-hero__group-name",
                title: currentGroup.value.group_name
              }, toDisplayString(currentGroup.value.group_name), 9, _hoisted_4),
              createElementVNode("span", _hoisted_5, toDisplayString(currentGroup.value.group_code), 1)
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_6, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "md-btn md-btn--ghost-light",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["md-spin", { 'is-on': refreshing.value }])
          }, null, 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_7)
      ])
    ]),
    createElementVNode("section", _hoisted_8, [
      createElementVNode("div", _hoisted_9, [
        createElementVNode("h2", _hoisted_10, [
          _cache[17] || (_cache[17] = createTextVNode("分组 ", -1)),
          createElementVNode("span", null, toDisplayString(groupPage.total), 1)
        ]),
        createElementVNode("div", _hoisted_11, [
          createVNode(_component_el_input, {
            modelValue: groupKeyword.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((groupKeyword).value = $event)),
            class: "md-search md-search--group",
            size: "small",
            clearable: "",
            placeholder: "分组名称 / 编码，回车检索",
            onKeyup: withKeys(reloadGroups, ["enter"]),
            onClear: reloadGroups
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: groupStatus.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((groupStatus).value = $event)),
            class: "md-select md-select--group",
            size: "small",
            placeholder: "全部状态",
            onChange: reloadGroups
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部状态",
                value: ""
              }),
              createVNode(_component_el_option, {
                label: "启用",
                value: "启用"
              }),
              createVNode(_component_el_option, {
                label: "草稿",
                value: "草稿"
              }),
              createVNode(_component_el_option, {
                label: "停用",
                value: "停用"
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("button", {
            class: "md-btn md-btn--ghost",
            disabled: groupPage.page <= 1,
            onClick: _cache[2] || (_cache[2] = $event => (flipGroupPage(-1)))
          }, "上一页", 8, _hoisted_12),
          createElementVNode("button", {
            class: "md-btn md-btn--ghost",
            disabled: groupPage.page >= groupPages.value,
            onClick: _cache[3] || (_cache[3] = $event => (flipGroupPage(1)))
          }, "下一页", 8, _hoisted_13)
        ])
      ]),
      (groupLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            (openBlock(), createElementBlock(Fragment, null, renderList(6, (i) => {
              return createElementVNode("div", {
                key: 'gs' + i,
                class: "md-group-card md-skeleton-card"
              })
            }), 64))
          ]))
        : (groupError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_15, [
              _cache[18] || (_cache[18] = createElementVNode("span", { class: "md-inline-error__icon" }, "!", -1)),
              createElementVNode("span", null, toDisplayString(groupError.value), 1),
              createElementVNode("button", {
                class: "md-btn md-btn--ghost",
                onClick: loadGroups
              }, "重试")
            ]))
          : (!groupRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                _cache[19] || (_cache[19] = createElementVNode("span", { class: "md-empty__main" }, "没有符合条件的分组", -1)),
                _cache[20] || (_cache[20] = createElementVNode("span", { class: "md-empty__sub" }, "清空检索词或切回「全部状态」再试", -1)),
                createElementVNode("button", {
                  class: "md-btn md-btn--ghost",
                  onClick: resetGroupFilter
                }, "清空筛选")
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_17, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(groupRows.value, (row) => {
                  return (openBlock(), createElementBlock("button", {
                    key: row.id,
                    class: normalizeClass(["md-group-card", { 'is-active': currentGroup.value && String(currentGroup.value.id) === String(row.id), 'is-off': row.group_status === '停用' }]),
                    onClick: $event => (selectGroup(row))
                  }, [
                    createElementVNode("span", _hoisted_19, [
                      createElementVNode("span", {
                        class: "md-group-card__name",
                        title: row.group_name
                      }, toDisplayString(row.group_name), 9, _hoisted_20),
                      createElementVNode("span", {
                        class: normalizeClass(["md-dot", groupDotClass(row.group_status)])
                      }, null, 2)
                    ]),
                    createElementVNode("span", _hoisted_21, toDisplayString(row.group_code), 1),
                    createElementVNode("span", _hoisted_22, [
                      createElementVNode("span", _hoisted_23, toDisplayString(row.group_type || '未分类'), 1),
                      createElementVNode("span", _hoisted_24, toDisplayString(row.grade || '未设年级'), 1)
                    ]),
                    createElementVNode("span", _hoisted_25, [
                      createElementVNode("span", _hoisted_26, [
                        createElementVNode("b", null, toDisplayString(row.active_cnt), 1),
                        _cache[21] || (_cache[21] = createTextVNode(" 在组", -1))
                      ]),
                      createElementVNode("span", _hoisted_27, [
                        createElementVNode("b", null, toDisplayString(row.removed_cnt), 1),
                        _cache[22] || (_cache[22] = createTextVNode(" 已移出", -1))
                      ])
                    ])
                  ], 10, _hoisted_18))
                }), 128))
              ]))
    ]),
    createElementVNode("section", _hoisted_28, [
      createElementVNode("div", _hoisted_29, [
        createElementVNode("div", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            _cache[23] || (_cache[23] = createElementVNode("h2", null, "候选学生池", -1)),
            createElementVNode("span", _hoisted_32, toDisplayString(poolPage.total) + " 人", 1)
          ]),
          createElementVNode("div", _hoisted_33, [
            createElementVNode("span", _hoisted_34, [
              _cache[24] || (_cache[24] = createTextVNode("候选 ", -1)),
              createElementVNode("b", null, toDisplayString(poolStat.value.total), 1)
            ]),
            createElementVNode("span", _hoisted_35, [
              _cache[25] || (_cache[25] = createTextVNode("在组 ", -1)),
              createElementVNode("b", null, toDisplayString(poolStat.value.active), 1)
            ]),
            createElementVNode("span", _hoisted_36, [
              _cache[26] || (_cache[26] = createTextVNode("已移出 ", -1)),
              createElementVNode("b", null, toDisplayString(poolStat.value.removed), 1)
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_37, [
          createVNode(_component_el_input, {
            ref_key: "poolSearchRef",
            ref: poolSearchRef,
            modelValue: poolKeyword.value,
            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((poolKeyword).value = $event)),
            class: "md-search",
            size: "small",
            clearable: "",
            placeholder: "学号 / 姓名，回车检索",
            onKeyup: withKeys(reloadPool, ["enter"]),
            onClear: reloadPool
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: poolStatus.value,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((poolStatus).value = $event)),
            class: "md-select",
            size: "small",
            onChange: reloadPool
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "在组候选人",
                value: "在组"
              }),
              createVNode(_component_el_option, {
                label: "已移出（只读）",
                value: "已移出"
              }),
              createVNode(_component_el_option, {
                label: "全部",
                value: ""
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("button", {
            class: "md-btn md-btn--ghost",
            disabled: !poolRows.value.length,
            onClick: selectAllPool
          }, "全选本页", 8, _hoisted_38)
        ]),
        createElementVNode("div", _hoisted_39, [
          (poolLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_40, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                  return createElementVNode("div", {
                    key: 'ps' + i,
                    class: "md-skeleton-row"
                  })
                }), 64))
              ]))
            : (poolError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_41, [
                  _cache[27] || (_cache[27] = createElementVNode("span", { class: "md-inline-error__icon" }, "!", -1)),
                  createElementVNode("span", null, toDisplayString(poolError.value), 1),
                  createElementVNode("button", {
                    class: "md-btn md-btn--ghost",
                    onClick: loadPool
                  }, "重试")
                ]))
              : (!poolRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_42, [
                    _cache[28] || (_cache[28] = createElementVNode("span", { class: "md-empty__main" }, "该组已无候选学生", -1)),
                    _cache[29] || (_cache[29] = createElementVNode("span", { class: "md-empty__sub" }, "换一个分组，或清空检索条件再看看", -1)),
                    createElementVNode("button", {
                      class: "md-btn md-btn--ghost",
                      onClick: resetPoolFilter
                    }, "清空检索")
                  ]))
                : (openBlock(), createBlock(_component_el_table, {
                    key: 3,
                    ref_key: "poolTableRef",
                    ref: poolTableRef,
                    data: poolRows.value,
                    "row-key": "id",
                    height: "100%",
                    class: "md-table",
                    onSelectionChange: onPoolSelect
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_table_column, {
                        type: "selection",
                        width: "42",
                        selectable: poolSelectable
                      }),
                      createVNode(_component_el_table_column, {
                        label: "学号",
                        prop: "student_no",
                        width: "118"
                      }),
                      createVNode(_component_el_table_column, {
                        label: "姓名",
                        "min-width": "104"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("button", {
                            class: "md-link",
                            onClick: withModifiers($event => (openDetail(row)), ["stop"])
                          }, toDisplayString(row.student_name), 9, _hoisted_43)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "状态",
                        width: "88"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["md-tag", memberTagClass(row.member_status)])
                          }, toDisplayString(row.member_status), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "归属",
                        width: "96"
                      }, {
                        default: withCtx(({ row }) => [
                          createElementVNode("span", {
                            class: normalizeClass(["md-tag", Number(row.group_count) > 0 ? 'md-tag--warn' : 'md-tag--muted'])
                          }, toDisplayString(Number(row.group_count) > 0 ? '跨组 ' + row.group_count : '未入组'), 3)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_table_column, {
                        label: "加入时间",
                        "min-width": "132"
                      }, {
                        default: withCtx(({ row }) => [
                          createTextVNode(toDisplayString(fmtTime(row.join_time)), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_44, [
          createElementVNode("span", _hoisted_45, "本页已选 " + toDisplayString(poolSelection.value.length) + " / 全部 " + toDisplayString(poolPage.total), 1),
          createVNode(_component_el_pagination, {
            "current-page": poolPage.page,
            "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((poolPage.page) = $event)),
            "page-size": poolPage.perPage,
            total: poolPage.total,
            layout: "prev, pager, next",
            small: "",
            background: "",
            onCurrentChange: loadPool
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ]),
      createElementVNode("div", _hoisted_46, [
        createElementVNode("div", _hoisted_47, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "md-rail__label" }, "待入组", -1)),
          createElementVNode("b", _hoisted_48, toDisplayString(poolSelection.value.length), 1),
          _cache[31] || (_cache[31] = createElementVNode("span", { class: "md-rail__unit" }, "人", -1))
        ]),
        createElementVNode("button", {
          class: "md-btn md-btn--primary md-rail__btn",
          disabled: !canAdd.value,
          onClick: askAdd
        }, [...(_cache[32] || (_cache[32] = [
          createTextVNode(" 加入本组 ", -1),
          createElementVNode("span", { class: "md-rail__arrow" }, "→", -1)
        ]))], 8, _hoisted_49),
        _cache[36] || (_cache[36] = createElementVNode("div", { class: "md-rail__seam" }, [
          createElementVNode("span", null, "勾对")
        ], -1)),
        createElementVNode("button", {
          class: "md-btn md-btn--danger-ghost md-rail__btn",
          disabled: !canRemove.value,
          onClick: askRemove
        }, [...(_cache[33] || (_cache[33] = [
          createElementVNode("span", { class: "md-rail__arrow" }, "←", -1),
          createTextVNode(" 移出本组 ", -1)
        ]))], 8, _hoisted_50),
        createElementVNode("div", _hoisted_51, [
          _cache[34] || (_cache[34] = createElementVNode("span", { class: "md-rail__label" }, "待移出", -1)),
          createElementVNode("b", _hoisted_52, toDisplayString(memberSelection.value.length), 1),
          _cache[35] || (_cache[35] = createElementVNode("span", { class: "md-rail__unit" }, "人", -1))
        ]),
        createElementVNode("button", {
          class: "md-btn md-btn--text",
          disabled: !hasSelection.value,
          onClick: clearSelections
        }, "清空勾选", 8, _hoisted_53),
        (currentGroup.value && currentGroup.value.group_status === '停用')
          ? (openBlock(), createElementBlock("p", _hoisted_54, "分组已停用，编排动作不可用"))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_55, [
        createElementVNode("div", _hoisted_56, [
          createElementVNode("div", _hoisted_57, [
            _cache[37] || (_cache[37] = createElementVNode("h2", null, "本组名单", -1)),
            createElementVNode("span", _hoisted_58, "名单 " + toDisplayString(groupStat.member_total) + " 人", 1)
          ]),
          createElementVNode("div", _hoisted_59, [
            createElementVNode("span", _hoisted_60, [
              _cache[38] || (_cache[38] = createTextVNode("在组 ", -1)),
              createElementVNode("b", null, toDisplayString(groupStat.active_cnt), 1),
              _cache[39] || (_cache[39] = createTextVNode(" · 已移出 ", -1)),
              createElementVNode("b", null, toDisplayString(groupStat.removed_cnt), 1)
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_61, [
          createVNode(_component_el_input, {
            modelValue: memberKeyword.value,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((memberKeyword).value = $event)),
            class: "md-search",
            size: "small",
            clearable: "",
            placeholder: "学号 / 姓名，回车检索",
            onKeyup: withKeys(reloadMember, ["enter"]),
            onClear: reloadMember
          }, null, 8, ["modelValue"]),
          _cache[40] || (_cache[40] = createElementVNode("span", { class: "md-pane__hint md-pane__hint--inline" }, "点姓名看详情，勾选后从右侧移出", -1))
        ]),
        createElementVNode("div", _hoisted_62, [
          createVNode(_component_el_tabs, {
            modelValue: memberTab.value,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((memberTab).value = $event)),
            class: "md-tabs",
            onTabChange: onMemberTab
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                label: '在组成员 ' + groupStat.active_cnt,
                name: "在组"
              }, {
                default: withCtx(() => [
                  (memberLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_63, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(4, (i) => {
                          return createElementVNode("div", {
                            key: 'ms' + i,
                            class: "md-skeleton-row"
                          })
                        }), 64))
                      ]))
                    : (memberError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_64, [
                          _cache[41] || (_cache[41] = createElementVNode("span", { class: "md-inline-error__icon" }, "!", -1)),
                          createElementVNode("span", null, toDisplayString(memberError.value), 1),
                          createElementVNode("button", {
                            class: "md-btn md-btn--ghost",
                            onClick: loadMember
                          }, "重试")
                        ]))
                      : (!memberRows.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_65, [
                            _cache[42] || (_cache[42] = createElementVNode("span", { class: "md-empty__main" }, "这个组还没有在组成员", -1)),
                            _cache[43] || (_cache[43] = createElementVNode("span", { class: "md-empty__sub" }, "从左侧候选池勾选学生，点「加入本组」", -1)),
                            createElementVNode("button", {
                              class: "md-btn md-btn--ghost",
                              onClick: focusPool
                            }, "去候选池")
                          ]))
                        : (openBlock(), createBlock(_component_el_table, {
                            key: 3,
                            ref_key: "memberTableRef",
                            ref: memberTableRef,
                            data: memberRows.value,
                            "row-key": "id",
                            class: "md-table",
                            onSelectionChange: onMemberSelect
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_table_column, {
                                type: "selection",
                                width: "42"
                              }),
                              createVNode(_component_el_table_column, {
                                label: "学号",
                                prop: "student_no",
                                width: "118"
                              }),
                              createVNode(_component_el_table_column, {
                                label: "姓名",
                                "min-width": "100"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("button", {
                                    class: "md-link",
                                    onClick: withModifiers($event => (openDetail(row)), ["stop"])
                                  }, toDisplayString(row.student_name), 9, _hoisted_66)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "状态",
                                width: "84"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", {
                                    class: normalizeClass(["md-tag", memberTagClass(row.member_status)])
                                  }, toDisplayString(row.member_status), 3)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "跨组",
                                width: "76"
                              }, {
                                default: withCtx(({ row }) => [
                                  createElementVNode("span", _hoisted_67, toDisplayString(row.group_count) + " 组", 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_table_column, {
                                label: "加入时间",
                                "min-width": "130"
                              }, {
                                default: withCtx(({ row }) => [
                                  createTextVNode(toDisplayString(fmtTime(row.join_time)), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }, 8, ["data"]))
                ]),
                _: 1
              }, 8, ["label"]),
              createVNode(_component_el_tab_pane, {
                label: '已移出 ' + groupStat.removed_cnt,
                name: "已移出"
              }, {
                default: withCtx(() => [
                  (removedRows.value.length)
                    ? (openBlock(), createBlock(_component_el_table, {
                        key: 0,
                        data: removedRows.value,
                        "row-key": "id",
                        class: "md-table"
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_table_column, {
                            label: "学号",
                            prop: "student_no",
                            width: "118"
                          }),
                          createVNode(_component_el_table_column, {
                            label: "姓名",
                            "min-width": "100"
                          }, {
                            default: withCtx(({ row }) => [
                              createElementVNode("button", {
                                class: "md-link",
                                onClick: withModifiers($event => (openDetail(row)), ["stop"])
                              }, toDisplayString(row.student_name), 9, _hoisted_68)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "状态",
                            width: "84"
                          }, {
                            default: withCtx(({ row }) => [
                              createElementVNode("span", _hoisted_69, toDisplayString(row.member_status), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "移出时间",
                            "min-width": "130"
                          }, {
                            default: withCtx(({ row }) => [
                              createTextVNode(toDisplayString(fmtTime(row.leave_time)), 1)
                            ]),
                            _: 1
                          }),
                          createVNode(_component_el_table_column, {
                            label: "原因",
                            "min-width": "120"
                          }, {
                            default: withCtx(({ row }) => [
                              createTextVNode(toDisplayString(row.leave_reason || '未填'), 1)
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }, 8, ["data"]))
                    : (openBlock(), createElementBlock("div", _hoisted_70, [...(_cache[44] || (_cache[44] = [
                        createElementVNode("span", { class: "md-empty__main" }, "还没有已移出记录", -1),
                        createElementVNode("span", { class: "md-empty__sub" }, "在「在组成员」页签勾选后移出，会在这里留痕", -1)
                      ]))]))
                ]),
                _: 1
              }, 8, ["label"])
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_71, [
          createElementVNode("span", _hoisted_72, toDisplayString(memberTab.value === '在组' ? '在组 · 每页 ' + memberPage.perPage + ' 条' : '已移出 · 全部 ' + removedRows.value.length + ' 条'), 1),
          (memberTab.value === '在组')
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": memberPage.page,
                "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((memberPage.page) = $event)),
                "page-size": memberPage.perPage,
                total: memberPage.total,
                layout: "prev, pager, next",
                small: "",
                background: "",
                onCurrentChange: loadMember
              }, null, 8, ["current-page", "page-size", "total"]))
            : createCommentVNode("", true)
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_73, [
      createElementVNode("div", _hoisted_74, [
        _cache[48] || (_cache[48] = createElementVNode("span", { class: "md-tray__label" }, "本次勾对", -1)),
        createElementVNode("span", {
          class: normalizeClass(["md-tray__sum", { 'is-on': hasSelection.value }])
        }, [
          _cache[45] || (_cache[45] = createTextVNode(" 待入组 ", -1)),
          createElementVNode("b", _hoisted_75, toDisplayString(poolSelection.value.length), 1),
          _cache[46] || (_cache[46] = createTextVNode(" 人 · 待移出 ", -1)),
          createElementVNode("b", _hoisted_76, toDisplayString(memberSelection.value.length), 1),
          _cache[47] || (_cache[47] = createTextVNode(" 人 ", -1))
        ], 2),
        (pendingNames.value)
          ? (openBlock(), createElementBlock("span", _hoisted_77, toDisplayString(pendingNames.value), 1))
          : (openBlock(), createElementBlock("span", _hoisted_78, "勾选左侧候选或右侧成员后，这里显示即将写入的名单"))
      ]),
      createElementVNode("div", _hoisted_79, [
        (lastResult.value)
          ? (openBlock(), createElementBlock("span", _hoisted_80, toDisplayString(lastResult.value), 1))
          : (openBlock(), createElementBlock("span", _hoisted_81, "写库只走本页：加入写关系、移出改状态，均带幂等与二次确认"))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: addDlg.open,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((addDlg.open) = $event)),
      title: "加入本组",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "md-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "md-btn md-btn--ghost",
          disabled: addDlg.busy,
          onClick: _cache[10] || (_cache[10] = $event => (addDlg.open = false))
        }, "取消", 8, _hoisted_88),
        createElementVNode("button", {
          class: "md-btn md-btn--primary",
          disabled: addDlg.busy,
          onClick: confirmAdd
        }, toDisplayString(addDlg.busy ? '写入中…' : '确认加入'), 9, _hoisted_89)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_82, [
          createElementVNode("p", _hoisted_83, "把以下 " + toDisplayString(addDlg.rows.length) + " 名学生加入「" + toDisplayString(currentGroup.value && currentGroup.value.group_name) + "」。", 1),
          createElementVNode("ul", _hoisted_84, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(addDlg.rows, (row) => {
              return (openBlock(), createElementBlock("li", {
                key: row.id
              }, [
                createElementVNode("span", _hoisted_85, toDisplayString(row.student_no) + " · " + toDisplayString(row.student_name), 1),
                createElementVNode("span", {
                  class: normalizeClass(["md-tag", Number(row.group_count) > 0 ? 'md-tag--warn' : 'md-tag--muted'])
                }, toDisplayString(Number(row.group_count) > 0 ? '已在 ' + row.group_count + ' 个组' : '尚未入组'), 3)
              ]))
            }), 128))
          ]),
          (addDlg.hasCross)
            ? (openBlock(), createElementBlock("p", _hoisted_86, "橙色项已在其他组，加入后成为跨组学生；关系表会新增本组一条，不会改动原组。"))
            : (openBlock(), createElementBlock("p", _hoisted_87, "加入后候选池移除这些人，右栏在组名单与统计同步刷新。"))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: removeDlg.open,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((removeDlg.open) = $event)),
      title: "移出本组",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "md-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "md-btn md-btn--ghost",
          disabled: removeDlg.busy,
          onClick: _cache[13] || (_cache[13] = $event => (removeDlg.open = false))
        }, "取消", 8, _hoisted_94),
        createElementVNode("button", {
          class: "md-btn md-btn--danger",
          disabled: removeDlg.busy || !removeDlg.reason,
          onClick: confirmRemove
        }, toDisplayString(removeDlg.busy ? '写入中…' : '确认移出'), 9, _hoisted_95)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_90, [
          createElementVNode("p", _hoisted_91, "把以下 " + toDisplayString(removeDlg.rows.length) + " 名学生从「" + toDisplayString(currentGroup.value && currentGroup.value.group_name) + "」移出。", 1),
          createElementVNode("ul", _hoisted_92, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(removeDlg.rows, (row) => {
              return (openBlock(), createElementBlock("li", {
                key: row.id
              }, [
                createElementVNode("span", _hoisted_93, toDisplayString(row.student_no) + " · " + toDisplayString(row.student_name), 1),
                _cache[49] || (_cache[49] = createElementVNode("span", { class: "md-tag md-tag--danger" }, "在组 → 已移出", -1))
              ]))
            }), 128))
          ]),
          createVNode(_component_el_select, {
            modelValue: removeDlg.reason,
            "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((removeDlg.reason) = $event)),
            class: "md-dialog__reason",
            size: "small",
            placeholder: "选择移出原因（必填）"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "转组",
                value: "转组"
              }),
              createVNode(_component_el_option, {
                label: "退课",
                value: "退课"
              }),
              createVNode(_component_el_option, {
                label: "休学",
                value: "休学"
              }),
              createVNode(_component_el_option, {
                label: "其他",
                value: "其他"
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          _cache[50] || (_cache[50] = createElementVNode("p", { class: "md-dialog__note" }, "移出只改在组状态并记移出时间，名单历史保留；可在「已移出」页签回看。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detailDlg.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((detailDlg.open) = $event)),
      title: detailDlg.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "md-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_96, [
          createVNode(_component_el_descriptions, {
            column: 2,
            border: "",
            size: "small"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "学号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailDlg.row.student_no), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "姓名" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailDlg.row.student_name), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "在组状态" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailDlg.row.member_status), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "加入时间" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(fmtTime(detailDlg.row.join_time)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "移出时间" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(fmtTime(detailDlg.row.leave_time)), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "移出原因" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(detailDlg.row.leave_reason || '—'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }),
          _cache[51] || (_cache[51] = createElementVNode("p", { class: "md-dialog__note" }, "下方为平台生成的学生表单（只读），字段校验与字典翻译由生成页负责。", -1)),
          (detailDlg.open)
            ? (openBlock(), createBlock(_component_dynamic_renderer, {
                key: 0,
                path: formPath.value,
                mode: "view",
                id: detailDlg.id,
                onSwitchMode: onFormSwitch
              }, null, 8, ["path", "id"]))
            : createCommentVNode("", true)
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 32))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-fccc18ed"]]);

export { Page, Page as default };
