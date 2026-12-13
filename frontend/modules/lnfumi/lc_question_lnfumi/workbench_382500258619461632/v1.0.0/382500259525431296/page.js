const { ref, computed, reactive, watch, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, normalizeClass, createElementVNode, toDisplayString, createVNode, withCtx, unref, createBlock, createTextVNode, createCommentVNode, withDirectives, Fragment, renderList, withModifiers, vShow, withKeys  } = window.__HC_VUE__ || {};
const { useRoute  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "wb-body" };
const _hoisted_2 = {
  key: 0,
  class: "wb-left-nav"
};
const _hoisted_3 = { class: "wb-left-list-panel" };
const _hoisted_4 = { class: "wb-left-list-head" };
const _hoisted_5 = { class: "wb-left-list-title" };
const _hoisted_6 = { class: "wb-left-cards" };
const _hoisted_7 = ["onClick"];
const _hoisted_8 = { class: "wb-left-card-top" };
const _hoisted_9 = ["title"];
const _hoisted_10 = { class: "wb-left-card-mid" };
const _hoisted_11 = { class: "wb-left-card-progress" };
const _hoisted_12 = { class: "wb-left-card-meta" };
const _hoisted_13 = { class: "wb-content" };
const _hoisted_14 = { class: "wb-tab-content" };
const _hoisted_15 = { class: "wb-panel-head" };
const _hoisted_16 = { class: "wb-panel-actions" };
const _hoisted_17 = ["innerHTML"];
const _hoisted_18 = { key: 0 };
const _hoisted_19 = { key: 0 };
const _hoisted_20 = { key: 0 };
const _hoisted_21 = { key: 0 };
const _hoisted_22 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_23 = {
  key: 0,
  style: {"white-space":"pre-wrap"}
};
const _hoisted_24 = { key: 0 };
const _hoisted_25 = { class: "wb-tab-content" };
const _hoisted_26 = { class: "wb-list-toolbar" };
const _hoisted_27 = { class: "wb-query-row" };
const _hoisted_28 = { class: "wb-query-item" };
const _hoisted_29 = { class: "wb-query-item" };
const _hoisted_30 = { class: "wb-query-item" };
const _hoisted_31 = { class: "wb-btn-row" };
const _hoisted_32 = { key: 1 };
const _hoisted_33 = { class: "wb-tab-content" };
const _hoisted_34 = { class: "wb-list-toolbar" };
const _hoisted_35 = { class: "wb-btn-row" };
const _hoisted_36 = { key: 1 };
const _hoisted_37 = { class: "wb-tab-content wb-lr-right" };
const _hoisted_38 = { class: "wb-lr-right-head" };
const _hoisted_39 = { key: 1 };
const _hoisted_40 = {
  key: 0,
  class: "wb-advanced-body"
};
const _hoisted_41 = { class: "wb-advanced-item" };
const _hoisted_42 = { class: "wb-advanced-item" };
const _hoisted_43 = { class: "wb-advanced-item" };
const _hoisted_44 = { class: "wb-advanced-actions" };
const _hoisted_45 = {
  key: 1,
  class: "wb-advanced-body"
};
const _hoisted_46 = { class: "wb-advanced-actions" };
const workbenchName = '试题与标注维护工作台';
const mainModuleName = '试题';
const mainTableName = 'lc_question_lnfumi';
const mainModelId = '382500068382609408';
const leftTableName = "lc_question_lnfumi";
const leftModuleName = "试题";
const leftListServiceCode = "";
const rightTableName = "lc_question_option_lnfumi";
const rightModuleName = "试题选项";
const rightListServiceCode = "api_wb_382500258619461632_list_lc_question_option_lnfumi_p_lc_question_lnfumi";
const rightRelateFieldName = "question_options";
const leftPageSize = 8;
const rightPageSize = 10;

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined }
},
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Grid  } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


const SELECT_TYPES = ['select', 'cascader', 'checkbox', 'radio', 'tree-select', 'transfer', 'checkbox-group', 'select-multiple'];
const props = __props;
const route = useRoute();
const metadataStore = useMetadataStore();
const appId = ref(sessionStorage.getItem('App-Id'));
const currentId = computed(() => props.id ?? route.query?.id ?? route.query?.mainId ?? route.params?.id);
const lc_question_lnfumi_question_typeOptions = ref([]);
const lc_question_lnfumi_difficultyOptions = ref([]);
const lc_question_lnfumi_question_statusOptions = ref([]);
const modelPerms = reactive({});
const formModes = reactive({});
const queryNode = computed(() => {
  const q = route.query || {};
  const raw = q.node || q.panel || q.menu || '';
  return Array.isArray(raw) ? String(raw[0] || '') : String(raw || '')
});
const soloMode = computed(() => {
  const q = route.query || {};
  const raw = q.only ?? q.solo ?? q.embed;
  const v = Array.isArray(raw) ? raw[0] : raw;
  return v === true || v === 1 || v === '1' || v === 'true'
});
const activeNode = ref('main');

const mainRecord = ref({});
const mainForm = ref({});
const mainSaving = ref(false);
const selectedLeftId = ref(null);
reactive({});
const subState = reactive({});
const subSelection = reactive({});
const leftRows = ref([]);
const leftLoading = ref(false);
const leftTotal = ref(0);
const leftPage = ref(1);
const rightRows = ref([]);
const rightLoading = ref(false);
const rightTotal = ref(0);
const rightPage = ref(1);
const leftDetailForm = ref({});
ref(false);
const singleDetailForm = ref({});
ref(false);
const formOpen = ref(false);
const formTitle = ref('');
const formMode = ref('add');
const formId = ref(null);
const formTableName = ref('');
const formExtra = ref({});
const advancedVisible = ref(false);
const advancedTable = ref('');

computed(() => {
  const v = cellText("lc_question_lnfumi", "question_code", "input", mainRecord.value);
  if (v !== null && v !== undefined && v !== '' && v !== '—') return v
  return workbenchName
});

const fieldOptions = reactive({});
function subOf(key) {
  const k = String(key || '');
  if (k === "lc_question_option_lnfumi" || k === "试题选项" || k === "382500068915286016") return { tableName: "lc_question_option_lnfumi", moduleName: "试题选项", id: "382500068915286016", oneToOne: false, listServiceCode: "api_wb_382500258619461632_list_lc_question_option_lnfumi", linkMode: "relation", relateFieldName: "question_options", fkColumnName: "" }
  if (k === "lc_question_knowledge_lnfumi" || k === "试题知识点" || k === "382500069435379712") return { tableName: "lc_question_knowledge_lnfumi", moduleName: "试题知识点", id: "382500069435379712", oneToOne: false, listServiceCode: "api_wb_382500258619461632_list_lc_question_knowledge_lnfumi", linkMode: "relation", relateFieldName: "question_knowledge", fkColumnName: "" }
  return null
}

function isKnownNode(key) {
  const k = String(key || '');
  if (!k) return false
  if (k === 'main' || k === 'lr_panel' || k === 'single_sub') return true
  return !!subOf(k)
}

function cellText(tableName, columnName, componentType, record) {
  if (!record) return '—'
  const raw = record[columnName];
  if (raw === null || raw === undefined || raw === '') return '—'
  if (SELECT_TYPES.includes(componentType)) {
    const label = getLabel(fieldOptions[String(tableName) + '.' + String(columnName)] || [], raw);
    return label == null || label === '' ? formatValue(raw) : label
  }
  return formatValue(raw)
}

function emptyPerm() {
  return { loaded: false, canView: 0, canAdd: 0, canEdit: 0, canDelete: 0, canImport: 0, canExport: 0 }
}

function hasPerm(tableName, key) {
  if (!tableName) return false
  const p = modelPerms[tableName];
  return !!(p && p.loaded && Number(p[key]) === 1)
}

function isFormReadOnly(tableName) {
  return (formModes[tableName] || 'view') !== 'edit'
}

function startEditForm(tableName) {
  if (!hasPerm(tableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  formModes[tableName] = 'edit';
}

async function cancelEditMainForm() {
  formModes[mainTableName] = 'view';
  await loadMainRecord();
}

async function loadPermForModel(modelId, tableName) {
  if (!modelId || !tableName) return
  if (!modelPerms[tableName]) modelPerms[tableName] = emptyPerm();
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const p = modelPerms[tableName]
      ;['canView', 'canAdd', 'canEdit', 'canDelete', 'canImport', 'canExport'].forEach(k => {
        if (res.data[k] !== undefined && res.data[k] !== null) {
          p[k] = Number(res.data[k]) === 1 ? 1 : 0;
        }
      });
      if (res.data.canList != null && res.data.canView == null) {
        p.canView = Number(res.data.canList) === 1 ? 1 : 0;
      }
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerms[tableName].loaded = true;
  }
}

async function loadAllModelPermissions() {
  await Promise.all([
    loadPermForModel(mainModelId, mainTableName),
    loadPermForModel("382500068915286016", "lc_question_option_lnfumi"),
    loadPermForModel("382500069435379712", "lc_question_knowledge_lnfumi"),
    loadPermForModel("382500068382609408", "lc_question_lnfumi"),
    loadPermForModel("382500068915286016", "lc_question_option_lnfumi")
  ]);
}

function parseTextOptions(raw) {
  if (raw == null) return []
  const text = String(raw).trim();
  if (!text || text === '[]') return []
  try {
    const parsed = JSON.parse(text);
    if (Array.isArray(parsed)) {
      return parsed.map(item => {
        if (item == null || typeof item !== 'object') {
          const s = String(item);
          return { id: s, label: s, name: s }
        }
        const id = item.id ?? item.value ?? '';
        const label = item.label || item.name || String(id);
        const node = { id, label, name: item.name || label };
        if (Array.isArray(item.children) && item.children.length) {
          node.children = parseTextOptions(JSON.stringify(item.children));
        }
        return node
      })
    }
  } catch (e) { /* ignore */ }
  return text.split(',').map(item => {
    const parts = item.split(':');
    const id = (parts[0] || '').trim();
    const label = (parts.length > 1 ? parts.slice(1).join(':') : parts[0] || '').trim();
    return { id, label, name: label }
  }).filter(o => o.id !== '' || o.label !== '')
}

async function loadAllFieldOptions() {
  try {
    const data = await metadataStore.getCategoryTree("lc_question_lnfumi_question_type", appId.value);
    fieldOptions["lc_question_lnfumi.question_type"] = ['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes("select")
      ? ((data && data.length > 0 && data[0].children) ? data[0].children : (data || []))
      : (data || []);
  } catch (e) {
    fieldOptions["lc_question_lnfumi.question_type"] = [];
  }
  fieldOptions["lc_question_lnfumi.difficulty"] = parseTextOptions("易,中,难");
  await loadOneToOneFormOptions();
}

async function loadOneToOneFormOptions() {
  metadataStore.getCategoryTree('lc_question_lnfumi_question_type', appId.value).then(data => {
    if (['select', 'radio', 'checkbox', 'checkbox-group', 'transfer', 'select-multiple'].includes('select')) {
      lc_question_lnfumi_question_typeOptions.value = (data && data.length > 0 && data[0].children) ? data[0].children : (data || []);
    } else {
      lc_question_lnfumi_question_typeOptions.value = data || [];
    }
  });
  lc_question_lnfumi_difficultyOptions.value = [{"id":"易","label":"易","name":"易"},{"id":"中","label":"中","name":"中"},{"id":"难","label":"难","name":"难"}];
  lc_question_lnfumi_question_statusOptions.value = [{"id":"草稿","label":"草稿","name":"草稿"},{"id":"启用","label":"启用","name":"启用"},{"id":"停用","label":"停用","name":"停用"}];
}

function normalizeLoadedForm(tableName, row) {
  const form = { ...(row || {}) };
    if (tableName === "lc_question_option_lnfumi") {
    {
      const v = form["is_correct"];
      form["is_correct"] = (v === true || v === 1 || v === '1') ? '1' : '0';
    }

  }
  return form
}

function normalizeSubmitForm(tableName, row) {
  const form = { ...(row || {}) };
  return form
}

function getLabel(options, value) {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = JSON.parse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (!node || typeof node !== 'object') continue
      if (String(node.id ?? node.value) === String(val)) return node.name || node.label
      if (Array.isArray(node.children) && node.children.length > 0) {
        for (const child of node.children) {
          if (child != null) stack.push(child);
        }
      }
    }
    return val
  };
  if (Array.isArray(valArr)) return valArr.map(v => getValueLabel(v)).join(', ')
  return getValueLabel(valArr)
}

subState["lc_question_option_lnfumi"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_question_option_lnfumi"] = [];
subState["lc_question_knowledge_lnfumi"] = { rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false, form: {}, query: {} };
subSelection["lc_question_knowledge_lnfumi"] = [];

function selectNavNode(key) {
  const next = resolveNodeKey(key);
  activeNode.value = next;
  refreshActivePanel();
}

function resolveNodeKey(raw) {
  if (!raw && raw !== 0) return defaultNodeKey()
  const key = String(raw);
  const sub = subOf(key);
  if (sub) return sub.tableName
  if ((key === leftTableName || key === leftModuleName || key === 'lr_panel')) return 'lr_panel'
  if (key === 'main') return 'main'
  return defaultNodeKey()
}

function defaultNodeKey() {
  return 'main'
}

function applyRouteNode() {
  const raw = queryNode.value;
  if (!raw) {
    activeNode.value = defaultNodeKey();
    refreshActivePanel();
    return
  }
  selectNavNode(raw);
}

function formatValue(v) {
  if (v === null || v === undefined || v === '') return '—'
  if (typeof v === 'object') { try { return JSON.stringify(v) } catch (e) { return String(v) } }
  return v
}

function buildRelateQuery(linkMode, fkColumn, relateField, parentId, parentTable) {
  // 无父级或无有效关联条件时，返回不可能命中的条件，禁止查全表
  const empty = { id: -1 };
  if (!parentId) return empty
  if (linkMode === 'fk' && fkColumn) {
    return { [fkColumn]: parentId }
  }
  // relation：走中间表（bind 只写中间表，不能靠父行字段拼 id）
  if (linkMode === 'relation' && relateField && parentTable) {
    return {
      relateMainTable: parentTable,
      relateMainId: parentId,
      relateFieldName: relateField
    }
  }
  return empty
}

/** 专用列表数据服务参数：mainId + 查询条件（不再走默认 /lowCode/data 列表） */
function buildListServiceParams(mainId, query) {
  if (!mainId) return null
  return { mainId, ...cleanQuery(query) }
}

/** 解析数据服务列表结果：AjaxResult.data 内为 TableDataInfo，兼容顶层 rows */
function normalizeServiceListResult(res) {
  if (!res) return { rows: [], total: 0 }
  let payload = res;
  if (res.data != null && (Array.isArray(res.data) || Array.isArray(res.data.rows) || res.data.total != null)) {
    payload = res.data;
  }
  let rows = [];
  if (Array.isArray(payload)) {
    rows = payload;
  } else if (Array.isArray(payload?.rows)) {
    rows = payload.rows;
  } else if (Array.isArray(res.rows)) {
    rows = res.rows;
  }
  rows = rows.filter(r => r != null);
  const total = Array.isArray(payload)
    ? rows.length
    : (Number(payload?.total ?? res.total) || rows.length || 0);
  return { rows, total }
}

async function fetchListByService(serviceCode, params, page, pageSize) {
  if (!serviceCode) {
    console.warn('缺少 listServiceCode，跳过默认全表查询');
    return { rows: [], total: 0 }
  }
  if (!params || params.mainId == null || params.mainId === '') {
    return { rows: [], total: 0 }
  }
  const res = await request({
    url: '/api/lc/data-service/' + serviceCode,
    method: 'get',
    params: { ...params, pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return normalizeServiceListResult(res)
}

async function fetchList(tableName, params, page, pageSize) {
  const res = await request({
    url: '/lowCode/data/' + tableName + '/list',
    method: 'get',
    params: { ...(params || {}), pageNum: page, pageSize }
  });
  if (res.code !== 200) throw new Error(res.msg || '查询失败')
  return { rows: res.rows || [], total: res.total || 0 }
}

async function loadMainRecord() {
  if (!currentId.value) {
    mainRecord.value = {};
    mainForm.value = {};
    return
  }
  try {
    const res = await request({ url: '/lowCode/data/' + mainTableName + '/' + currentId.value, method: 'get' });
    if (res.code === 200 && res.data) {
      mainRecord.value = res.data;
      mainForm.value = normalizeLoadedForm(mainTableName, res.data);
    }
  } catch (e) { console.error(e); }
}

async function saveMainForm() {
  if (!currentId.value) return
  if (!hasPerm(mainTableName, 'canEdit')) {
    ElMessage.warning('没有修改权限');
    return
  }
  mainSaving.value = true;
  try {
    const payload = normalizeSubmitForm(mainTableName, { ...mainForm.value, id: currentId.value });
    const res = await request({ url: '/lowCode/data/' + mainTableName, method: 'put', data: payload });
    if (res.code === 200) {
      ElMessage.success('保存成功');
      formModes[mainTableName] = 'view';
      await loadMainRecord();
    }
  } catch (e) { console.error(e); }
  finally { mainSaving.value = false; }
}

function cleanQuery(query) {
  const out = {};
  Object.keys(query || {}).forEach(k => {
    const v = query[k];
    if (v !== undefined && v !== null && v !== '') out[k] = v;
  });
  return out
}

function asSub(tableName) {
  return subOf(tableName)
}

async function loadSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.rows = [];
    state.total = 0;
    return
  }
  state.loading = true;
  try {
    // 子模块列表必须按关联主模块过滤，只走专用数据服务，禁止 /lowCode/data/.../list
    const data = await fetchListByService(sub.listServiceCode, buildListServiceParams(currentId.value, state.query), state.page, state.pageSize);
    state.rows = data.rows;
    state.total = data.total;
  } catch (e) {
    console.error(e);
    state.rows = [];
    state.total = 0;
  } finally { state.loading = false; }
}

async function loadSubForm(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  const state = subState[sub.tableName];
  if (!state) return
  if (!currentId.value) {
    state.form = normalizeLoadedForm(sub.tableName, {});
    return
  }
  state.loading = true;
  try {
    if (sub.linkMode === 'relation' && sub.relateFieldName) {
      const relRes = await request({
        url: '/lowCode/data/' + mainTableName + '/' + currentId.value + '/relations/' + sub.relateFieldName,
        method: 'get'
      });
      const relateId = (relRes.code === 200 && Array.isArray(relRes.data) && relRes.data[0])
        ? (relRes.data[0].relateId || relRes.data[0].relate_id)
        : null;
      if (!relateId) {
        state.form = normalizeLoadedForm(sub.tableName, {});
        return
      }
      const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + relateId, method: 'get' });
      state.form = normalizeLoadedForm(sub.tableName, (res.code === 200 && res.data) ? res.data : {});
      return
    }
    const params = buildRelateQuery(sub.linkMode, sub.fkColumnName, sub.relateFieldName, currentId.value, mainTableName);
    const data = await fetchList(sub.tableName, params, 1, 1);
    state.form = normalizeLoadedForm(sub.tableName, data.rows[0] || {});
  } catch (e) {
    console.error(e);
    state.form = normalizeLoadedForm(sub.tableName, {});
  } finally { state.loading = false; }
}

async function loadSubPanel(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!subState[sub.tableName]) {
    subState[sub.tableName] = {
      rows: [], total: 0, page: 1, pageSize: 10, loading: false, saving: false,
      form: {}, query: {}
    };
    subSelection[sub.tableName] = [];
  }
  formModes[sub.tableName] = 'view';
  if (sub.oneToOne) await loadSubForm(sub.tableName);
  else await loadSubList(sub.tableName);
}

function runSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) state.page = 1;
  loadSubList(sub.tableName);
}

function resetSubQuery(tableName) {
  const sub = asSub(tableName);
  if (!sub) return
  const state = subState[sub.tableName];
  if (state) {
    state.query = {};
    state.page = 1;
  }
  loadSubList(sub.tableName);
}

function openAdvancedQuery(tableName) {
  advancedTable.value = tableName;
  advancedVisible.value = true;
}

function onSubSelectionChange(tableName, rows) {
  subSelection[tableName] = rows || [];
}

function hasSingleSelection(tableName) {
  return (subSelection[tableName] || []).length === 1
}

function hasSelection(tableName) {
  return (subSelection[tableName] || []).length > 0
}

async function removeSelected(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  const rows = subSelection[sub.tableName] || [];
  if (!rows.length) {
    ElMessage.warning('请选择要删除的数据');
    return
  }
  const ids = rows.map(r => r.id).filter(Boolean);
  if (!ids.length) return
  try {
    await ElMessageBox.confirm('确认删除选中的 ' + ids.length + ' 条记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + sub.tableName + '/' + ids.join(','), method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      subSelection[sub.tableName] = [];
      await loadSubList(sub.tableName);
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function editSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'edit');
}

function viewSelected(tableName) {
  const row = (subSelection[tableName] || [])[0];
  if (!row) return
  openEditor('sub', row, tableName, 'view');
}

function exportSubList(tableName) {
  const sub = asSub(tableName);
  if (!sub?.tableName) return
  if (!hasPerm(sub.tableName, 'canExport')) {
    ElMessage.warning('没有导出权限');
    return
  }
  if (!sub.listServiceCode || !currentId.value) {
    ElMessage.warning('暂无可导出的关联数据');
    return
  }
  const state = subState[sub.tableName];
  const params = new URLSearchParams({
    ...buildListServiceParams(currentId.value, state?.query),
    pageNum: 1,
    pageSize: 10000
  });
  window.open('/api/lc/data-service/' + sub.listServiceCode + '?' + params.toString(), '_blank');
}

async function openDetailView(tableName, row) {
  if (!tableName || !row?.id) return
  const sub = subOf(tableName);
  if (sub) {
    openEditor('sub', row, sub.tableName, 'view');
    return
  }
  if (rightTableName === tableName) {
    openEditor('right', row, null, 'view');
    return
  }
  if (leftTableName === tableName) {
    openEditor('left', row, null, 'view');
    return
  }
  ElMessage.warning('没有查看权限');
}

async function loadLeftList() {
  const serviceCode = leftListServiceCode ;
  if (!currentId.value) {
    leftRows.value = [];
    leftTotal.value = 0;
    return
  }
  leftLoading.value = true;
  try {
    const data = await fetchListByService(serviceCode, buildListServiceParams(currentId.value, {}), leftPage.value, leftPageSize);
    leftRows.value = data.rows;
    leftTotal.value = data.total;
    // 当前就在左右列表/单子模块面板时，才自动选中第一条；否则保持分类节点选中
    const leftPanelActive = activeNode.value === 'lr_panel' || activeNode.value === 'single_sub';
    if (!selectedLeftId.value && data.rows.length && leftPanelActive) {
      onLeftRowClick(data.rows[0]);
    }
  } catch (e) {
    console.error(e);
    leftRows.value = [];
    leftTotal.value = 0;
  } finally { leftLoading.value = false; }
}

async function loadRightList() {
  if (!selectedLeftId.value) {
    rightRows.value = [];
    rightTotal.value = 0;
    return
  }
  rightLoading.value = true;
  try {
    const data = await fetchListByService(
      rightListServiceCode,
      buildListServiceParams(selectedLeftId.value, {}),
      rightPage.value,
      rightPageSize
    );
    rightRows.value = data.rows;
    rightTotal.value = data.total;
  } catch (e) {
    console.error(e);
    rightRows.value = [];
    rightTotal.value = 0;
  } finally { rightLoading.value = false; }
}

async function loadSingleDetail() {
  if (!selectedLeftId.value || true) {
    singleDetailForm.value = {};
    return
  }
}

function onLeftRowClick(row) {
  selectedLeftId.value = row?.id;
  formModes[leftTableName] = 'view';
  {
    selectNavNode('lr_panel');
    rightPage.value = 1;
    loadRightList();
  }
}

function leftCardTagClass(v) {
  const s = v == null ? '' : String(v);
  if (/高|urgent|high/i.test(s)) return 'tag-high'
  if (/中|important|medium/i.test(s)) return 'tag-mid'
  if (/低|normal|low/i.test(s)) return 'tag-low'
  return 'tag-default'
}

function leftCardProgress(v) {
  const s = v == null ? '' : String(v);
  if (!s) return ''
  if (/%$/.test(s)) return s
  if (/^\d+(\.\d+)?$/.test(s)) return s + '%'
  return s
}

async function removeLeftRow(row) {
  const id = row?.id;
  if (!id) return
  const tableName = leftTableName ;
  await removeRow(tableName, id, async () => {
    if (String(selectedLeftId.value) === String(id)) {
      selectedLeftId.value = null;
      rightRows.value = [];
      leftDetailForm.value = {};
      singleDetailForm.value = {};
    }
    await loadLeftList();
  });
}

function openEditor(mode, row, tableNameArg, pageMode) {
  let tableName = '';
  let title = '编辑';
  const extra = { _panelMode: mode };
  const sub = mode === 'sub' ? subOf(tableNameArg) : null;
  if (mode === 'sub' && sub) {
    tableName = sub.tableName;
    title = (row ? '修改' : '新增') + (sub.moduleName || '');
    extra._subTableName = sub.tableName;
    if (!row && currentId.value) {
      if (sub.linkMode === 'fk' && sub.fkColumnName) {
        extra._fkColumn = sub.fkColumnName;
        extra._fkValue = currentId.value;
      } else if (sub.linkMode === 'relation' && sub.relateFieldName) {
        extra._relateMainTable = mainTableName;
        extra._relateMainId = currentId.value;
        extra._relateFieldName = sub.relateFieldName;
      } else if (sub.linkMode === 'reverse' && sub.relateFieldName) {
        extra._reverseFieldName = sub.relateFieldName;
        extra._reverseRelateTable = mainTableName;
        extra._reverseRelateId = currentId.value;
      }
    }
  } else if (mode === 'left') {
    tableName = leftTableName;
    title = (row ? '修改' : '新增') + (leftModuleName);
    if (!row && currentId.value) ;
  } else if (mode === 'right') {
    tableName = rightTableName;
    title = (row ? '修改' : '新增') + (rightModuleName);
    if (!row && selectedLeftId.value) {
      {
        extra._relateMainTable = leftTableName;
        extra._relateMainId = selectedLeftId.value;
        extra._relateFieldName = rightRelateFieldName;
      }
    }
  }
  if (!tableName) {
    ElMessage.warning('未配置目标模块');
    return
  }
  if ((mode === 'sub' || mode === 'left') && !currentId.value) {
    ElMessage.warning('请先选择主数据');
    return
  }
  if (mode === 'right' && !selectedLeftId.value) {
    ElMessage.warning('请先选择左侧数据');
    return
  }
  const resolvedMode = pageMode || (row?.id ? 'edit' : 'add');
  if (resolvedMode === 'view') {
    if (!hasPerm(tableName, 'canView')) {
      ElMessage.warning('没有查看权限');
      return
    }
    title = '查看' + (title.replace(/^(修改|新增)/, '') || '');
  } else if (resolvedMode === 'edit') {
    if (!hasPerm(tableName, 'canEdit')) {
      ElMessage.warning('没有修改权限');
      return
    }
  } else if (!hasPerm(tableName, 'canAdd')) {
    ElMessage.warning('没有新增权限');
    return
  }
  formTableName.value = tableName;
  formMode.value = resolvedMode;
  formId.value = row?.id || null;
  formTitle.value = title;
  formExtra.value = extra;
  formOpen.value = true;
}

function getFormPath() {
  if (!formTableName.value) return ''
  const path = '/dynamic/' + formTableName.value + '/form';
  const aid = sessionStorage.getItem('App-Id');
  return aid ? ('/app/' + aid + path) : path
}

function handleFormSwitchMode(mode, id) {
  formMode.value = mode;
  if (id) formId.value = id;
}

async function reloadAfterForm(extra) {
  const ctx = extra || formExtra.value || {};
  if (ctx._panelMode === 'sub' && ctx._subTableName) {
    const sub = subOf(ctx._subTableName);
    if (sub) await loadSubPanel(sub.tableName);
  } else if (ctx._panelMode === 'left') {
    await loadLeftList();
  } else if (ctx._panelMode === 'right') {
    await loadRightList();
  }
}

async function handleFormSuccess(entryId) {
  const extra = formExtra.value || {};
  const tableName = formTableName.value;
  const wasAdd = formMode.value === 'add';
  formOpen.value = false;
  if (wasAdd && entryId) {
    // relation：写入父模块关联（子→孙 时父=子模块；主→子 时父=主模块）
    if (extra._relateMainTable && extra._relateMainId && extra._relateFieldName) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: extra._relateMainTable,
            mainId: extra._relateMainId,
            fieldName: extra._relateFieldName,
            relateTable: tableName,
            relateIds: [entryId]
          }
        });
      } catch (e) {
        console.error('绑定关联失败:', e);
      }
    }
    // 反向：相关字段在子表，中间表 main=新建子记录，relate=当前父记录
    if (extra._reverseFieldName && extra._reverseRelateTable && extra._reverseRelateId) {
      try {
        await request({
          url: '/lowCode/data/relations/bind',
          method: 'post',
          data: {
            mainTable: tableName,
            mainId: entryId,
            fieldName: extra._reverseFieldName,
            relateTable: extra._reverseRelateTable,
            relateIds: [extra._reverseRelateId]
          }
        });
      } catch (e) {
        console.error('绑定反向关联失败:', e);
      }
    }
    // fk：回写子/孙表外键列
    if (extra._fkColumn && extra._fkValue) {
      try {
        await request({
          url: '/lowCode/data/' + tableName + '/' + entryId,
          method: 'put',
          data: { id: entryId, [extra._fkColumn]: extra._fkValue }
        });
      } catch (e) {
        console.error('回写外键失败:', e);
      }
    }
  }
  // 绑到主表时刷新主记录；绑到左侧子表时刷新右侧孙列表（走中间表查询）
  if (extra._relateMainTable && String(extra._relateMainTable) === String(mainTableName)) {
    await loadMainRecord();
  }
  await reloadAfterForm(extra);
}

async function handleFormDialogClose() {
  await reloadAfterForm(formExtra.value);
}

async function removeRow(tableName, id, reloadFn) {
  if (!tableName || !id) return
  if (!hasPerm(tableName, 'canDelete')) {
    ElMessage.warning('没有删除权限');
    return
  }
  try {
    await ElMessageBox.confirm('确认删除该记录？', '提示', { type: 'warning' });
    const res = await request({ url: '/lowCode/data/' + tableName + '/' + id, method: 'delete' });
    if (res.code === 200) {
      ElMessage.success('删除成功');
      if (typeof reloadFn === 'function') await reloadFn();
    }
  } catch (e) {
    if (e !== 'cancel') console.error(e);
  }
}

function refreshActivePanel() {
  const key = String(activeNode.value || '');
  if (!key || key === 'main') return
  if (key === 'lr_panel') {
    loadLeftList();
    if (selectedLeftId.value) {
      loadRightList();
    }
    return
  }
  if (key === 'single_sub') {
    loadLeftList();
    if (selectedLeftId.value) loadSingleDetail();
    return
  }
  const sub = subOf(key);
  if (sub) loadSubPanel(sub.tableName);
}

watch(currentId, async () => {
  selectedLeftId.value = null;
  await loadMainRecord();
  await loadLeftList();
  refreshActivePanel();
});

watch(queryNode, () => {
  applyRouteNode();
});

onMounted(async () => {
  // no groups
  await loadAllModelPermissions();
  await loadAllFieldOptions();
  await loadMainRecord();
  applyRouteNode();
  await loadLeftList();
  refreshActivePanel();
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_empty = resolveComponent("el-empty");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_Editor = resolveComponent("Editor");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", {
    class: normalizeClass(["wb-detail", { 'wb-solo': soloMode.value }])
  }, [
    createElementVNode("div", _hoisted_1, [
      (!soloMode.value)
        ? (openBlock(), createElementBlock("div", _hoisted_2, [
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'main' }]),
              onClick: _cache[0] || (_cache[0] = $event => (selectNavNode('main')))
            }, [
              createElementVNode("span", null, toDisplayString(mainModuleName))
            ], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_question_option_lnfumi' }]),
              onClick: _cache[1] || (_cache[1] = $event => (selectNavNode('lc_question_option_lnfumi')))
            }, [...(_cache[58] || (_cache[58] = [
              createElementVNode("span", null, "试题选项", -1)
            ]))], 2),
            createElementVNode("div", {
              class: normalizeClass(["wb-nav-item", { active: activeNode.value === 'lc_question_knowledge_lnfumi' }]),
              onClick: _cache[2] || (_cache[2] = $event => (selectNavNode('lc_question_knowledge_lnfumi')))
            }, [...(_cache[59] || (_cache[59] = [
              createElementVNode("span", null, "试题知识点", -1)
            ]))], 2),
            createElementVNode("div", _hoisted_3, [
              createElementVNode("div", _hoisted_4, [
                createElementVNode("div", _hoisted_5, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Grid))
                    ]),
                    _: 1
                  }),
                  _cache[60] || (_cache[60] = createElementVNode("span", null, "试题", -1))
                ]),
                (modelPerms['lc_question_lnfumi']?.canAdd === 1)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      type: "primary",
                      size: "small",
                      onClick: _cache[3] || (_cache[3] = $event => (openEditor('left', null)))
                    }, {
                      default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                        createTextVNode(" 添加试题 ", -1)
                      ]))]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ]),
              withDirectives((openBlock(), createElementBlock("div", _hoisted_6, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(leftRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row?.id,
                    class: normalizeClass(["wb-left-card", { active: String(selectedLeftId.value) === String(row?.id) }]),
                    onClick: $event => (onLeftRowClick(row))
                  }, [
                    createElementVNode("div", {
                      class: "wb-left-card-ops",
                      onClick: _cache[4] || (_cache[4] = withModifiers(() => {}, ["stop"]))
                    }, [
                      (modelPerms['lc_question_lnfumi']?.canEdit === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 0,
                            link: "",
                            type: "primary",
                            onClick: $event => (openEditor('left', row, null, 'edit'))
                          }, {
                            default: withCtx(() => [...(_cache[62] || (_cache[62] = [
                              createTextVNode("编辑", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true),
                      (modelPerms['lc_question_lnfumi']?.canDelete === 1)
                        ? (openBlock(), createBlock(_component_el_button, {
                            key: 1,
                            link: "",
                            type: "danger",
                            onClick: $event => (removeLeftRow(row))
                          }, {
                            default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                              createTextVNode("删除", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"]))
                        : createCommentVNode("", true)
                    ]),
                    createElementVNode("div", _hoisted_8, [
                      createElementVNode("div", {
                        class: "wb-left-card-title",
                        title: (row && row['question_code'] != null ? row['question_code'] : '')
                      }, toDisplayString((row && row['question_code'] != null ? row['question_code'] : '') || '-'), 9, _hoisted_9)
                    ]),
                    createElementVNode("div", _hoisted_10, [
                      createElementVNode("span", {
                        class: normalizeClass(["wb-left-card-tag", leftCardTagClass((row && row['question_type'] != null ? row['question_type'] : ''))])
                      }, toDisplayString((row && row['question_type'] != null ? row['question_type'] : '')), 3),
                      createElementVNode("span", _hoisted_11, toDisplayString(leftCardProgress((row && row['difficulty'] != null ? row['difficulty'] : ''))), 1)
                    ]),
                    createElementVNode("div", _hoisted_12, toDisplayString((row && row['question_score'] != null ? row['question_score'] : '')), 1)
                  ], 10, _hoisted_7))
                }), 128)),
                (!leftLoading.value && !(leftRows.value || []).length)
                  ? (openBlock(), createBlock(_component_el_empty, {
                      key: 0,
                      "image-size": 48,
                      description: "暂无数据"
                    }))
                  : createCommentVNode("", true)
              ])), [
                [_directive_loading, leftLoading.value]
              ]),
              (leftTotal.value > 0)
                ? (openBlock(), createBlock(_component_el_pagination, {
                    key: 0,
                    class: "wb-pager",
                    small: "",
                    layout: "prev, pager, next",
                    total: leftTotal.value,
                    "current-page": leftPage.value,
                    "onUpdate:currentPage": _cache[5] || (_cache[5] = $event => ((leftPage).value = $event)),
                    "page-size": leftPageSize,
                    onCurrentChange: loadLeftList
                  }, null, 8, ["total", "current-page"]))
                : createCommentVNode("", true)
            ])
          ]))
        : createCommentVNode("", true),
      createElementVNode("div", _hoisted_13, [
        withDirectives(createElementVNode("div", _hoisted_14, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_15, [
                  createElementVNode("span", null, toDisplayString(mainModuleName)),
                  createElementVNode("div", _hoisted_16, [
                    (modelPerms[mainTableName]?.canEdit === 1 && isFormReadOnly(mainTableName))
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          size: "small",
                          onClick: _cache[6] || (_cache[6] = $event => (startEditForm(mainTableName)))
                        }, {
                          default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (!isFormReadOnly(mainTableName))
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createVNode(_component_el_button, {
                            size: "small",
                            onClick: cancelEditMainForm
                          }, {
                            default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                              createTextVNode("取消", -1)
                            ]))]),
                            _: 1
                          }),
                          (modelPerms[mainTableName]?.canEdit === 1)
                            ? (openBlock(), createBlock(_component_el_button, {
                                key: 0,
                                type: "primary",
                                size: "small",
                                loading: mainSaving.value,
                                onClick: saveMainForm
                              }, {
                                default: withCtx(() => [...(_cache[66] || (_cache[66] = [
                                  createTextVNode("保存", -1)
                                ]))]),
                                _: 1
                              }, 8, ["loading"]))
                            : createCommentVNode("", true)
                        ], 64))
                      : createCommentVNode("", true)
                  ])
                ]),
                createVNode(_component_el_form, {
                  model: mainForm.value,
                  "label-width": "160px",
                  class: "lc-table-form",
                  disabled: isFormReadOnly(mainTableName)
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_row, null, {
                      default: withCtx(() => [
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "试题题干",
                              prop: "question_stem",
                              class: "is-vertical"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_question_lnfumi'))
                                  ? (openBlock(), createElementBlock("div", {
                                      key: 0,
                                      innerHTML: mainForm.value.question_stem,
                                      class: "editor-content-view"
                                    }, null, 8, _hoisted_17))
                                  : (openBlock(), createBlock(_component_Editor, {
                                      key: 1,
                                      modelValue: mainForm.value.question_stem,
                                      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((mainForm.value.question_stem) = $event)),
                                      "min-height": 500
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "试题编号",
                              prop: "question_code"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_question_lnfumi'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_18, toDisplayString(mainForm.value.question_code), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      modelValue: mainForm.value.question_code,
                                      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((mainForm.value.question_code) = $event)),
                                      placeholder: "请输入试题编号"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "题型",
                              prop: "question_type"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_question_lnfumi'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_19, toDisplayString(getLabel(lc_question_lnfumi_question_typeOptions.value, mainForm.value.question_type)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: mainForm.value.question_type,
                                      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((mainForm.value.question_type) = $event)),
                                      placeholder: "请选择题型",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(lc_question_lnfumi_question_typeOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "难度",
                              prop: "difficulty"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_question_lnfumi'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_20, toDisplayString(getLabel(lc_question_lnfumi_difficultyOptions.value, mainForm.value.difficulty)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: mainForm.value.difficulty,
                                      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((mainForm.value.difficulty) = $event)),
                                      placeholder: "请选择难度",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(lc_question_lnfumi_difficultyOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "分值",
                              prop: "question_score"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_question_lnfumi'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_21, toDisplayString(mainForm.value.question_score), 1))
                                  : (openBlock(), createBlock(_component_el_input_number, {
                                      key: 1,
                                      modelValue: mainForm.value.question_score,
                                      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((mainForm.value.question_score) = $event)),
                                      placeholder: "请输入分值"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "所属课程",
                              prop: "course_ref"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: mainForm.value.course_ref,
                                  "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((mainForm.value.course_ref) = $event)),
                                  "table-name": "lc_question_lnfumi",
                                  "column-name": "course_ref",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择所属课程",
                                  disabled: isFormReadOnly('lc_question_lnfumi')
                                }, null, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "参考答案",
                              prop: "standard_answer"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_question_lnfumi'))
                                  ? (openBlock(), createElementBlock("div", _hoisted_22, toDisplayString(mainForm.value.standard_answer), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: mainForm.value.standard_answer,
                                      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((mainForm.value.standard_answer) = $event)),
                                      rows: 3,
                                      placeholder: "请输入参考答案"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "试题解析",
                              prop: "question_analysis"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_question_lnfumi'))
                                  ? (openBlock(), createElementBlock("div", _hoisted_23, toDisplayString(mainForm.value.question_analysis), 1))
                                  : (openBlock(), createBlock(_component_el_input, {
                                      key: 1,
                                      type: "textarea",
                                      modelValue: mainForm.value.question_analysis,
                                      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((mainForm.value.question_analysis) = $event)),
                                      rows: 3,
                                      placeholder: "请输入试题解析"
                                    }, null, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 12 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "试题状态",
                              prop: "question_status"
                            }, {
                              default: withCtx(() => [
                                (isFormReadOnly('lc_question_lnfumi'))
                                  ? (openBlock(), createElementBlock("span", _hoisted_24, toDisplayString(getLabel(lc_question_lnfumi_question_statusOptions.value, mainForm.value.question_status)), 1))
                                  : (openBlock(), createBlock(_component_el_select, {
                                      key: 1,
                                      modelValue: mainForm.value.question_status,
                                      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((mainForm.value.question_status) = $event)),
                                      placeholder: "请选择试题状态",
                                      style: {"width":"100%"}
                                    }, {
                                      default: withCtx(() => [
                                        (openBlock(true), createElementBlock(Fragment, null, renderList(lc_question_lnfumi_question_statusOptions.value, (item) => {
                                          return (openBlock(), createBlock(_component_el_option, {
                                            key: item.id,
                                            label: item.label,
                                            value: item.id
                                          }, null, 8, ["label", "value"]))
                                        }), 128))
                                      ]),
                                      _: 1
                                    }, 8, ["modelValue"]))
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "试题选项",
                              prop: "question_options"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: mainForm.value.question_options,
                                  "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((mainForm.value.question_options) = $event)),
                                  "table-name": "lc_question_lnfumi",
                                  "column-name": "question_options",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择试题选项",
                                  disabled: isFormReadOnly('lc_question_lnfumi')
                                }, null, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }),
                        createVNode(_component_el_col, { span: 24 }, {
                          default: withCtx(() => [
                            createVNode(_component_el_form_item, {
                              label: "试题知识点",
                              prop: "question_knowledge"
                            }, {
                              default: withCtx(() => [
                                createVNode(_component_RelatedField, {
                                  modelValue: mainForm.value.question_knowledge,
                                  "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((mainForm.value.question_knowledge) = $event)),
                                  "table-name": "lc_question_lnfumi",
                                  "column-name": "question_knowledge",
                                  "dialog-type": "select",
                                  "show-type": "title",
                                  placeholder: "请选择试题知识点",
                                  disabled: isFormReadOnly('lc_question_lnfumi')
                                }, null, 8, ["modelValue", "disabled"])
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        })
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["model", "disabled"])
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'main']
        ]),
        withDirectives(createElementVNode("div", _hoisted_25, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_26, [
                  createElementVNode("div", _hoisted_27, [
                    createElementVNode("div", _hoisted_28, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_question_option_lnfumi'].query['option_no'],
                        "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subState['lc_question_option_lnfumi'].query['option_no']) = $event)),
                        clearable: "",
                        placeholder: "请输入选项序号",
                        onKeyup: _cache[19] || (_cache[19] = withKeys($event => (runSubQuery('lc_question_option_lnfumi')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_29, [
                      createVNode(_component_el_input, {
                        modelValue: subState['lc_question_option_lnfumi'].query['option_content'],
                        "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((subState['lc_question_option_lnfumi'].query['option_content']) = $event)),
                        clearable: "",
                        placeholder: "请输入选项内容",
                        onKeyup: _cache[21] || (_cache[21] = withKeys($event => (runSubQuery('lc_question_option_lnfumi')), ["enter"]))
                      }, null, 8, ["modelValue"])
                    ]),
                    createElementVNode("div", _hoisted_30, [
                      createVNode(_component_el_select, {
                        modelValue: subState['lc_question_option_lnfumi'].query['is_correct'],
                        "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((subState['lc_question_option_lnfumi'].query['is_correct']) = $event)),
                        clearable: "",
                        placeholder: "请选择是否正确项",
                        style: {"width":"100%"}
                      }, {
                        default: withCtx(() => [
                          createVNode(_component_el_option, {
                            label: "全部",
                            value: ""
                          })
                        ]),
                        _: 1
                      }, 8, ["modelValue"])
                    ])
                  ]),
                  createElementVNode("div", _hoisted_31, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[23] || (_cache[23] = $event => (runSubQuery('lc_question_option_lnfumi')))
                    }, {
                      default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[24] || (_cache[24] = $event => (resetSubQuery('lc_question_option_lnfumi')))
                    }, {
                      default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[25] || (_cache[25] = $event => (openAdvancedQuery('lc_question_option_lnfumi')))
                    }, {
                      default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_question_option_lnfumi']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[26] || (_cache[26] = $event => (openEditor('sub', null, 'lc_question_option_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[70] || (_cache[70] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_option_lnfumi']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_question_option_lnfumi'),
                          onClick: _cache[27] || (_cache[27] = $event => (editSelected('lc_question_option_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_option_lnfumi']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_question_option_lnfumi'),
                          onClick: _cache[28] || (_cache[28] = $event => (removeSelected('lc_question_option_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[72] || (_cache[72] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_option_lnfumi']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_question_option_lnfumi'),
                          onClick: _cache[29] || (_cache[29] = $event => (viewSelected('lc_question_option_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[73] || (_cache[73] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_option_lnfumi']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[30] || (_cache[30] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[74] || (_cache[74] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_option_lnfumi']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[31] || (_cache[31] = $event => (exportSubList('lc_question_option_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[75] || (_cache[75] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_question_option_lnfumi']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[32] || (_cache[32] = rows => onSubSelectionChange('lc_question_option_lnfumi', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "选项序号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_question_option_lnfumi']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_question_option_lnfumi', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_question_option_lnfumi", "option_no", "number", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_32, toDisplayString(cellText("lc_question_option_lnfumi", "option_no", "number", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "选项内容",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_question_option_lnfumi", "option_content", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "是否正确项",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_question_option_lnfumi", "is_correct", "switch", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_question_option_lnfumi']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_question_option_lnfumi', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[76] || (_cache[76] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_question_option_lnfumi']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_question_option_lnfumi', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[77] || (_cache[77] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_question_option_lnfumi']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_question_option_lnfumi', row.id, () => loadSubList('lc_question_option_lnfumi')))
                            }, {
                              default: withCtx(() => [...(_cache[78] || (_cache[78] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_question_option_lnfumi']?.loading]
                ]),
                ((subState['lc_question_option_lnfumi']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_question_option_lnfumi'].total,
                      "current-page": subState['lc_question_option_lnfumi'].page,
                      "onUpdate:currentPage": _cache[33] || (_cache[33] = $event => ((subState['lc_question_option_lnfumi'].page) = $event)),
                      "page-size": subState['lc_question_option_lnfumi'].pageSize,
                      onCurrentChange: _cache[34] || (_cache[34] = () => loadSubList('lc_question_option_lnfumi'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_question_option_lnfumi']
        ]),
        withDirectives(createElementVNode("div", _hoisted_33, [
          (!currentId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 0,
                description: "请先选择一条主数据",
                "image-size": 72
              }))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_34, [
                  _cache[88] || (_cache[88] = createElementVNode("div", { class: "wb-query-row" }, null, -1)),
                  createElementVNode("div", _hoisted_35, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      icon: "Search",
                      onClick: _cache[35] || (_cache[35] = $event => (runSubQuery('lc_question_knowledge_lnfumi')))
                    }, {
                      default: withCtx(() => [...(_cache[79] || (_cache[79] = [
                        createTextVNode("查询", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Refresh",
                      onClick: _cache[36] || (_cache[36] = $event => (resetSubQuery('lc_question_knowledge_lnfumi')))
                    }, {
                      default: withCtx(() => [...(_cache[80] || (_cache[80] = [
                        createTextVNode("重置", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      icon: "Operation",
                      onClick: _cache[37] || (_cache[37] = $event => (openAdvancedQuery('lc_question_knowledge_lnfumi')))
                    }, {
                      default: withCtx(() => [...(_cache[81] || (_cache[81] = [
                        createTextVNode("高级查询", -1)
                      ]))]),
                      _: 1
                    }),
                    (modelPerms['lc_question_knowledge_lnfumi']?.canAdd === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          type: "primary",
                          plain: "",
                          icon: "Plus",
                          onClick: _cache[38] || (_cache[38] = $event => (openEditor('sub', null, 'lc_question_knowledge_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[82] || (_cache[82] = [
                            createTextVNode("添加", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_knowledge_lnfumi']?.canEdit === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 1,
                          plain: "",
                          icon: "Edit",
                          disabled: !hasSingleSelection('lc_question_knowledge_lnfumi'),
                          onClick: _cache[39] || (_cache[39] = $event => (editSelected('lc_question_knowledge_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[83] || (_cache[83] = [
                            createTextVNode("修改", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_knowledge_lnfumi']?.canDelete === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 2,
                          type: "danger",
                          plain: "",
                          icon: "Delete",
                          disabled: !hasSelection('lc_question_knowledge_lnfumi'),
                          onClick: _cache[40] || (_cache[40] = $event => (removeSelected('lc_question_knowledge_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[84] || (_cache[84] = [
                            createTextVNode("删除", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_knowledge_lnfumi']?.canView === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 3,
                          plain: "",
                          icon: "View",
                          disabled: !hasSingleSelection('lc_question_knowledge_lnfumi'),
                          onClick: _cache[41] || (_cache[41] = $event => (viewSelected('lc_question_knowledge_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[85] || (_cache[85] = [
                            createTextVNode("查看", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled"]))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_knowledge_lnfumi']?.canImport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 4,
                          plain: "",
                          icon: "Upload",
                          onClick: _cache[42] || (_cache[42] = $event => (unref(ElMessage).info('请在模块列表页使用导入')))
                        }, {
                          default: withCtx(() => [...(_cache[86] || (_cache[86] = [
                            createTextVNode("导入", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (modelPerms['lc_question_knowledge_lnfumi']?.canExport === 1)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 5,
                          plain: "",
                          icon: "Download",
                          onClick: _cache[43] || (_cache[43] = $event => (exportSubList('lc_question_knowledge_lnfumi')))
                        }, {
                          default: withCtx(() => [...(_cache[87] || (_cache[87] = [
                            createTextVNode("导出", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ])
                ]),
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: subState['lc_question_knowledge_lnfumi']?.rows || [],
                  style: {"width":"100%"},
                  border: "",
                  onSelectionChange: _cache[44] || (_cache[44] = rows => onSubSelectionChange('lc_question_knowledge_lnfumi', rows))
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "48",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      type: "index",
                      label: "序号",
                      width: "55",
                      align: "center"
                    }),
                    createVNode(_component_el_table_column, {
                      label: "标注权重",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_question_knowledge_lnfumi']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_question_knowledge_lnfumi', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_question_knowledge_lnfumi", "point_weight", "number", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_36, toDisplayString(cellText("lc_question_knowledge_lnfumi", "point_weight", "number", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_question_knowledge_lnfumi']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_question_knowledge_lnfumi', 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[89] || (_cache[89] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_question_knowledge_lnfumi']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('sub', row, 'lc_question_knowledge_lnfumi', 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[90] || (_cache[90] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_question_knowledge_lnfumi']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_question_knowledge_lnfumi', row.id, () => loadSubList('lc_question_knowledge_lnfumi')))
                            }, {
                              default: withCtx(() => [...(_cache[91] || (_cache[91] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, subState['lc_question_knowledge_lnfumi']?.loading]
                ]),
                ((subState['lc_question_knowledge_lnfumi']?.total || 0) > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: subState['lc_question_knowledge_lnfumi'].total,
                      "current-page": subState['lc_question_knowledge_lnfumi'].page,
                      "onUpdate:currentPage": _cache[45] || (_cache[45] = $event => ((subState['lc_question_knowledge_lnfumi'].page) = $event)),
                      "page-size": subState['lc_question_knowledge_lnfumi'].pageSize,
                      onCurrentChange: _cache[46] || (_cache[46] = () => loadSubList('lc_question_knowledge_lnfumi'))
                    }, null, 8, ["total", "current-page", "page-size"]))
                  : createCommentVNode("", true)
              ], 64))
        ], 512), [
          [vShow, activeNode.value === 'lc_question_knowledge_lnfumi']
        ]),
        (activeNode.value && !isKnownNode(activeNode.value))
          ? (openBlock(), createBlock(_component_el_empty, {
              key: 0,
              description: "未找到对应子模块面板",
              "image-size": 72
            }))
          : createCommentVNode("", true),
        withDirectives(createElementVNode("div", _hoisted_37, [
          createElementVNode("div", _hoisted_38, [
            _cache[93] || (_cache[93] = createElementVNode("span", null, "试题选项", -1)),
            (selectedLeftId.value && modelPerms['lc_question_option_lnfumi']?.canAdd === 1)
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  type: "primary",
                  size: "small",
                  onClick: _cache[47] || (_cache[47] = $event => (openEditor('right', null)))
                }, {
                  default: withCtx(() => [...(_cache[92] || (_cache[92] = [
                    createTextVNode("添加", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ]),
          (selectedLeftId.value)
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                withDirectives((openBlock(), createBlock(_component_el_table, {
                  data: rightRows.value,
                  style: {"width":"100%"},
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      label: "选项序号",
                      "min-width": "120",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_question_option_lnfumi']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openDetailView('lc_question_option_lnfumi', row))
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(cellText("lc_question_option_lnfumi", "option_no", "number", row)), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"]))
                          : (openBlock(), createElementBlock("span", _hoisted_39, toDisplayString(cellText("lc_question_option_lnfumi", "option_no", "number", row)), 1))
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "选项内容",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_question_option_lnfumi", "option_content", "input", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "是否正确项",
                      "min-width": "110",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx(({ row }) => [
                        createTextVNode(toDisplayString(cellText("lc_question_option_lnfumi", "is_correct", "switch", row)), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "操作",
                      width: "180",
                      align: "center",
                      fixed: "right"
                    }, {
                      default: withCtx(({ row }) => [
                        (modelPerms['lc_question_option_lnfumi']?.canEdit === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 0,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'edit'))
                            }, {
                              default: withCtx(() => [...(_cache[94] || (_cache[94] = [
                                createTextVNode("修改", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_question_option_lnfumi']?.canView === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 1,
                              link: "",
                              type: "primary",
                              onClick: $event => (openEditor('right', row, null, 'view'))
                            }, {
                              default: withCtx(() => [...(_cache[95] || (_cache[95] = [
                                createTextVNode("查看", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true),
                        (modelPerms['lc_question_option_lnfumi']?.canDelete === 1)
                          ? (openBlock(), createBlock(_component_el_button, {
                              key: 2,
                              link: "",
                              type: "danger",
                              onClick: $event => (removeRow('lc_question_option_lnfumi', row.id, loadRightList))
                            }, {
                              default: withCtx(() => [...(_cache[96] || (_cache[96] = [
                                createTextVNode("删除", -1)
                              ]))]),
                              _: 1
                            }, 8, ["onClick"]))
                          : createCommentVNode("", true)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"])), [
                  [_directive_loading, rightLoading.value]
                ]),
                (rightTotal.value > 0)
                  ? (openBlock(), createBlock(_component_el_pagination, {
                      key: 0,
                      class: "wb-pager",
                      layout: "total, prev, pager, next",
                      total: rightTotal.value,
                      "current-page": rightPage.value,
                      "onUpdate:currentPage": _cache[48] || (_cache[48] = $event => ((rightPage).value = $event)),
                      "page-size": rightPageSize,
                      onCurrentChange: loadRightList
                    }, null, 8, ["total", "current-page"]))
                  : createCommentVNode("", true)
              ], 64))
            : createCommentVNode("", true),
          (!selectedLeftId.value)
            ? (openBlock(), createBlock(_component_el_empty, {
                key: 1,
                description: "请在左侧选择一条数据",
                "image-size": 72
              }))
            : createCommentVNode("", true)
        ], 512), [
          [vShow, activeNode.value === 'lr_panel']
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: advancedVisible.value,
      "onUpdate:modelValue": _cache[56] || (_cache[56] = $event => ((advancedVisible).value = $event)),
      title: "高级查询",
      direction: "rtl",
      size: "420px",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        (advancedTable.value === 'lc_question_option_lnfumi')
          ? (openBlock(), createElementBlock("div", _hoisted_40, [
              createElementVNode("div", _hoisted_41, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_question_option_lnfumi'].query['option_no'],
                  "onUpdate:modelValue": _cache[49] || (_cache[49] = $event => ((subState['lc_question_option_lnfumi'].query['option_no']) = $event)),
                  clearable: "",
                  placeholder: "请输入选项序号"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_42, [
                createVNode(_component_el_input, {
                  modelValue: subState['lc_question_option_lnfumi'].query['option_content'],
                  "onUpdate:modelValue": _cache[50] || (_cache[50] = $event => ((subState['lc_question_option_lnfumi'].query['option_content']) = $event)),
                  clearable: "",
                  placeholder: "请输入选项内容"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_43, [
                createVNode(_component_el_select, {
                  modelValue: subState['lc_question_option_lnfumi'].query['is_correct'],
                  "onUpdate:modelValue": _cache[51] || (_cache[51] = $event => ((subState['lc_question_option_lnfumi'].query['is_correct']) = $event)),
                  clearable: "",
                  placeholder: "请选择是否正确项",
                  style: {"width":"100%"}
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "全部",
                      value: ""
                    })
                  ]),
                  _: 1
                }, 8, ["modelValue"])
              ]),
              createElementVNode("div", _hoisted_44, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[52] || (_cache[52] = $event => {runSubQuery('lc_question_option_lnfumi'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[97] || (_cache[97] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[53] || (_cache[53] = $event => (resetSubQuery('lc_question_option_lnfumi')))
                }, {
                  default: withCtx(() => [...(_cache[98] || (_cache[98] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true),
        (advancedTable.value === 'lc_question_knowledge_lnfumi')
          ? (openBlock(), createElementBlock("div", _hoisted_45, [
              createElementVNode("div", _hoisted_46, [
                createVNode(_component_el_button, {
                  type: "primary",
                  onClick: _cache[54] || (_cache[54] = $event => {runSubQuery('lc_question_knowledge_lnfumi'); advancedVisible.value = false;})
                }, {
                  default: withCtx(() => [...(_cache[99] || (_cache[99] = [
                    createTextVNode("查询", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  onClick: _cache[55] || (_cache[55] = $event => (resetSubQuery('lc_question_knowledge_lnfumi')))
                }, {
                  default: withCtx(() => [...(_cache[100] || (_cache[100] = [
                    createTextVNode("重置", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formOpen.value,
      "onUpdate:modelValue": _cache[57] || (_cache[57] = $event => ((formOpen).value = $event)),
      title: formTitle.value,
      width: "80%",
      "align-center": "",
      draggable: "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "form-dialog",
      "show-close": false,
      onClose: handleFormDialogClose
    }, {
      default: withCtx(() => [
        (formOpen.value)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: getFormPath(),
              mode: formMode.value,
              id: formId.value,
              onSuccess: handleFormSuccess,
              onSwitchMode: handleFormSwitchMode
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ], 2))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-64152783"]]);

export { Page, Page as default };
