const { reactive, ref, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, normalizeClass, createTextVNode, toDisplayString, createCommentVNode, createBlock, withDirectives, vShow, unref  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kj-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = {
  class: "kj-top",
  role: "region",
  "aria-label": "口径定义步骤"
};
const _hoisted_3 = { class: "kj-top__steps" };
const _hoisted_4 = { class: "kj-top__right" };
const _hoisted_5 = {
  key: 0,
  class: "kj-error"
};
const _hoisted_6 = { class: "kj-main" };
const _hoisted_7 = {
  class: "kj-ledger",
  "aria-label": "口径台账"
};
const _hoisted_8 = { class: "kj-kpis" };
const _hoisted_9 = { class: "kj-kpi__label" };
const _hoisted_10 = { class: "kj-kpi__value" };
const _hoisted_11 = { class: "kj-kpi__sub" };
const _hoisted_12 = { class: "kj-filters" };
const _hoisted_13 = { class: "kj-filters__row" };
const _hoisted_14 = { class: "kj-filters__stamp" };
const _hoisted_15 = {
  key: 0,
  class: "kj-state kj-state--loading"
};
const _hoisted_16 = {
  key: 1,
  class: "kj-state kj-state--empty"
};
const _hoisted_17 = { class: "kj-list" };
const _hoisted_18 = ["onClick"];
const _hoisted_19 = { class: "kj-item__head" };
const _hoisted_20 = ["title"];
const _hoisted_21 = { class: "kj-item__code" };
const _hoisted_22 = { class: "kj-item__meta" };
const _hoisted_23 = { class: "kj-pager" };
const _hoisted_24 = {
  class: "kj-wizard",
  "aria-label": "口径定义向导"
};
const _hoisted_25 = { class: "kj-wizard__head" };
const _hoisted_26 = { class: "kj-wizard__title" };
const _hoisted_27 = { key: 0 };
const _hoisted_28 = { class: "kj-wizard__chip" };
const _hoisted_29 = ["disabled"];
const _hoisted_30 = { class: "kj-panel" };
const _hoisted_31 = { class: "kj-panel" };
const _hoisted_32 = { class: "kj-panel kj-panel--confirm" };
const _hoisted_33 = { class: "kj-trial" };
const _hoisted_34 = { class: "kj-trial__head" };
const _hoisted_35 = { class: "kj-trial__batch" };
const _hoisted_36 = ["disabled"];
const _hoisted_37 = {
  key: 0,
  class: "kj-trial__unsupported"
};
const _hoisted_38 = {
  key: 1,
  class: "kj-trial__grid"
};
const _hoisted_39 = { class: "kj-trial__cell" };
const _hoisted_40 = { class: "kj-trial__value" };
const _hoisted_41 = { class: "kj-trial__sub" };
const _hoisted_42 = { class: "kj-trial__cell" };
const _hoisted_43 = { class: "kj-trial__value kj-trial__value--main" };
const _hoisted_44 = { class: "kj-trial__cell" };
const _hoisted_45 = { class: "kj-trial__value" };
const _hoisted_46 = { class: "kj-trial__sub" };
const _hoisted_47 = { class: "kj-trial__cell" };
const _hoisted_48 = { class: "kj-trial__sub" };
const _hoisted_49 = { class: "kj-checks" };
const _hoisted_50 = { class: "kj-checks__head" };
const _hoisted_51 = { class: "kj-checks__list" };
const _hoisted_52 = { class: "kj-check__label" };
const _hoisted_53 = { class: "kj-check__detail" };
const _hoisted_54 = ["onClick"];
const _hoisted_55 = { class: "kj-impact" };
const _hoisted_56 = { class: "kj-impact__head" };
const _hoisted_57 = ["disabled"];
const _hoisted_58 = { class: "kj-impact__grid" };
const _hoisted_59 = { class: "kj-impact__cell" };
const _hoisted_60 = ["disabled"];
const _hoisted_61 = { class: "kj-impact__cell" };
const _hoisted_62 = { class: "kj-impact__cell" };
const _hoisted_63 = { class: "kj-impact__cell" };
const _hoisted_64 = { class: "kj-impact__note" };
const _hoisted_65 = { class: "kj-bar" };
const _hoisted_66 = { class: "kj-bar__left" };
const _hoisted_67 = { class: "kj-bar__name" };
const _hoisted_68 = { class: "kj-bar__meta" };
const _hoisted_69 = { class: "kj-bar__right" };
const _hoisted_70 = ["disabled"];
const _hoisted_71 = ["disabled"];
const _hoisted_72 = ["disabled"];
const _hoisted_73 = ["disabled"];
const _hoisted_74 = ["disabled"];
const DRAFT_PREFIX = 'kj_koujing_draft_';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { QuestionFilled  } = window.ElementPlusIconsVue || {};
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
  kpi: '/api/lc/data-service/kj_mt_kpi',
  ledger: '/api/lc/data-service/kj_mt_ledger',
  detail: '/api/lc/data-service/kj_mt_detail',
  types: '/api/lc/data-service/kj_mt_types',
  validate: '/api/lc/data-service/kj_mt_validate',
  trial: '/api/lc/data-service/kj_mt_trial',
  impact: '/api/lc/data-service/kj_mt_impact',
  impactRefs: '/api/lc/data-service/kj_mt_impact_refs',
  save: '/api/lc/data-service/kj_mt_save',
  create: '/api/lc/data-service/kj_mt_create'
};

const FORM_PATH = '/app/' + APP_ID + '/dynamic/lc_analysis_metric_lnfumi/form';
const ANALYSIS_PATH = '/app/' + APP_ID + '/dynamic/lc_score_analysis_lnfumi/cj-fenxi';
const STEP_TITLES = ['基本信息', '算法与范围', '试算确认'];
const STATUS_OPTIONS = [
  { value: '', label: '全部状态' },
  { value: '启用', label: '仅启用' },
  { value: '停用', label: '仅停用' }
];
const KPI_CARDS = [
  { key: 'total', label: '口径总数', field: 'metricCnt', sub: '台账全部' },
  { key: 'enabled', label: '启用', field: 'enabledCnt', sub: '三页选择器可见' },
  { key: 'disabled', label: '停用', field: 'disabledCnt', sub: '保留不删' },
  { key: 'refs', label: '分析引用', field: 'refRows', sub: '条关系记录' }
];
const STEP_OF_FIELD = {
  metric_name: 0,
  metric_code: 0,
  metric_type: 0,
  metric_formula: 1,
  exclude_absent: 1,
  trim_extreme: 1
};

const kpi = reactive({ metricCnt: 0, enabledCnt: 0, disabledCnt: 0, typeCnt: 0, splitCnt: 0, refRows: 0, dataTime: '' });
const ledger = ref([]);
const ledgerTotal = ref(0);
const ledgerLoading = ref(false);
const page = ref(1);
const perPage = ref(10);
const keyword = ref('');
const filterStatus = ref('');
const filterType = ref('');
const types = ref([]);
const error = ref('');
const step = ref(0);
const dirty = ref(false);
const saving = ref(false);
const draftSavedAt = ref('');
const codeState = ref('');
const codeTip = ref('编码全局唯一，保存前会再校验一次');
const checks = ref([]);
const impact = reactive({ refCnt: 0, analysisCnt: 0, monthCnt: 0, lastRefTime: '' });
const impactRefs = ref([]);
const trialLoading = ref(false);
const trial = reactive({
  sampleLabel: '',
  batchDate: '',
  sampleCnt: 0,
  trimCnt: 0,
  trialValue: null,
  baselineValue: null,
  baselineTrim: '0',
  supported: '1'
});
const fieldError = reactive({ metric_name: '', metric_code: '', metric_type: '', metric_formula: '' });
const confirmDlg = reactive({ open: false });
const refDrawer = reactive({ open: false });
const formDlg = reactive({ open: false, path: '', id: '', mode: 'view' });
const form = reactive({
  metricId: '',
  metricName: '',
  metricCode: '',
  typeId: '',
  baseName: '',
  formula: '',
  excludeAbsent: '0',
  trimExtreme: '0',
  status: '停用',
  refCnt: 0,
  updateTime: ''
});

let draftTimer = null;
let codeTimer = null;
let keywordTimer = null;
let seq = 0;
let applyGuard = false;

const stepTitlesShort = computed(() => STEP_TITLES.join(' → '));
const saveStateText = computed(() => {
  if (dirty.value) return '未保存变更';
  if (draftSavedAt.value) return '草稿已保存 ' + draftSavedAt.value;
  return '已同步';
});
const formulaSplit = computed(() => {
  const text = String(form.formula || '');
  return text.indexOf('分子') >= 0 && text.indexOf('分母') >= 0;
});
const formulaTip = computed(() => {
  if (!String(form.formula || '').trim()) return '尚未填写算法说明：须写明分子、分母与取数范围';
  if (formulaSplit.value) return '分子与分母均已写明，可在第 3 步试算校验';
  return '算法说明缺分子或分母，提交前校验会拦下';
});
const canNext = computed(() => {
  if (step.value === 0) return !!(String(form.metricName || '').trim() && String(form.metricCode || '').trim() && String(form.typeId || '').trim());
  if (step.value === 1) return formulaSplit.value;
  return true;
});
const allPassed = computed(() => checks.value.length === 6 && checks.value.every((item) => String(item.passed) === '1'));
const passedCnt = computed(() => checks.value.filter((item) => String(item.passed) === '1').length);
const diffText = computed(() => {
  const trialValue = Number(trial.trialValue);
  const baseline = Number(trial.baselineValue);
  if (trial.supported === '0' || trial.trialValue === null || trial.baselineValue === null) return '—';
  if (Number.isNaN(trialValue) || Number.isNaN(baseline) || baseline === 0) return '—';
  const rate = ((trialValue - baseline) / baseline) * 100;
  return (rate > 0 ? '+' : '') + rate.toFixed(1) + '%';
});
const trialNote = computed(() => {
  if (trial.supported === '0') return '不可复算';
  if (diffText.value === '—') return '无基线';
  if (Math.abs(Number(diffText.value.replace('%', ''))) < 0.05) return '与启用口径一致';
  return '相对启用口径偏差';
});
const baselineTip = computed(() => {
  return '样本批次 ' + (trial.batchDate || '—') + '；基线取同名且启用的最新一条口径，去极值开关 ' + (trial.baselineTrim === '1' ? '开' : '关') + '；偏差＝(试算值-基线值)/基线值';
});
const unsupportedText = computed(() => {
  const name = displayName();
  return '「' + (name || '该口径') + '」缺可复算原表列（M22 只存聚合值），试算不可用：请核对算法说明后直接提交，不影响保存与启用。';
});
const impactNote = computed(() => {
  if (!form.metricId) return '新建口径尚未产生引用；保存并启用后，成绩分析再次计算即可引用。';
  if (!Number(impact.refCnt)) return '暂无分析引用，可作为新口径启用；启用后三张分析页的口径选择器可见。';
  return '引用条数来自成绩分析的 analysis_metrics 关系，停用后三页选择器不再出现，但历史分析结果不变。';
});
const confirmTip = computed(() => {
  if (form.status === '启用') return '启用后成绩分析/试题分析/考试结果汇总的口径选择器立即出现该口径';
  return '停用后三张分析页口径选择器不再出现该口径，历史分析结果不变';
});
const ledgerEmptyText = computed(() => {
  if (!String(keyword.value).trim() && !filterStatus.value && !filterType.value) return '台账暂无口径，点右上「新建口径」开始定义';
  return '没有符合条件的口径，可清空筛选后重试';
});

function stepDesc(idx) {
  if (idx === 0) return '名称 / 编码 / 类型';
  if (idx === 1) return '算法 / 含缺考 / 去极值';
  return '试算 / 校验 / 影响面';
}

function flagText(row) {
  const absent = row.excludeAbsent === '1' ? '含缺考' : '不含缺考';
  const trim = row.trimExtreme === '1' ? '去极值' : '不去极值';
  return absent + ' · ' + trim;
}

function displayName() {
  const raw = String(form.baseName || form.metricName || '');
  return raw.replace('【测试】', '').trim();
}

function trialText(value) {
  if (value === null || value === undefined || value === '') return '—';
  const num = Number(value);
  if (Number.isNaN(num)) return '—';
  const name = displayName();
  const unit = (name === '及格率' || name === '优秀率' || name === '得分率') ? '%' : '';
  return num.toFixed(unit === '%' ? 1 : 2) + unit;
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

function markDirty() {
  dirty.value = true;
  clearFieldErrors();
  if (codeTimer) window.clearTimeout(codeTimer);
  if (step.value === 0 && String(form.metricCode || '').trim()) {
    codeTimer = window.setTimeout(() => checkCode(false), 300);
  }
  queueDraft();
}

function clearFieldErrors() {
  Object.keys(fieldError).forEach((key) => {
    fieldError[key] = '';
  });
}

function queueDraft() {
  if (draftTimer) window.clearTimeout(draftTimer);
  draftTimer = window.setTimeout(saveDraftNow, 400);
}

function draftKey() {
  return DRAFT_PREFIX + (form.metricId ? String(form.metricId) : 'new');
}

function saveDraftNow() {
  if (!String(form.metricName || '').trim() && !String(form.metricCode || '').trim() && !String(form.formula || '').trim()) {
    return;
  }
  const stamp = new Date();
  const hh = String(stamp.getHours()).padStart(2, '0');
  const mm = String(stamp.getMinutes()).padStart(2, '0');
  const payload = {
    step: step.value,
    savedAt: hh + ':' + mm,
    metricName: form.metricName,
    metricCode: form.metricCode,
    typeId: form.typeId,
    formula: form.formula,
    excludeAbsent: form.excludeAbsent,
    trimExtreme: form.trimExtreme,
    status: form.status
  };
  try {
    window.localStorage.setItem(draftKey(), JSON.stringify(payload));
    draftSavedAt.value = payload.savedAt;
  } catch (e) {
    draftSavedAt.value = '';
  }
}

function readDraft() {
  try {
    const raw = window.localStorage.getItem(draftKey());
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function clearDraft() {
  try {
    window.localStorage.removeItem(draftKey());
  } catch (e) {
    /* 忽略本地存储不可用 */
  }
  draftSavedAt.value = '';
}

function goStep(idx) {
  if (idx > 0 && !canNext.value) {
    ElMessage.warning('请先完成当前步骤的必填项');
    return;
  }
  if (idx > step.value + 1) return;
  if (idx === 2) {
    step.value = 2;
    runValidate();
    if (trial.supported !== '0') runTrial(false);
    return;
  }
  step.value = idx;
  queueDraft();
}

function prevStep() {
  if (step.value > 0) step.value -= 1;
  queueDraft();
}

function nextStep() {
  if (!canNext.value) {
    ElMessage.warning(step.value === 0 ? '名称、编码、类型均为必填' : '算法说明须同时写明分子与分母');
    return;
  }
  if (step.value < 2) step.value += 1;
  if (step.value === 2) {
    runValidate();
    runTrial(false);
  }
  queueDraft();
}

function locateField(fieldName) {
  const target = STEP_OF_FIELD[fieldName];
  if (target === undefined) return;
  step.value = target;
  const key = fieldName;
  clearFieldErrors();
  fieldError[key] = '请修正该项后重新提交';
  ElMessage.warning('已定位到「' + (fieldLabel(fieldName)) + '」');
  window.setTimeout(() => {
    fieldError[key] = '';
  }, 4000);
}

function fieldLabel(fieldName) {
  const map = {
    metric_name: '指标名称',
    metric_code: '指标编码',
    metric_type: '指标类型',
    metric_formula: '算法说明',
    exclude_absent: '是否含缺考',
    trim_extreme: '是否去极值'
  };
  return map[fieldName] || fieldName;
}

async function checkCode(showToast) {
  const code = String(form.metricCode || '').trim();
  if (!code) {
    codeState.value = '';
    codeTip.value = '编码全局唯一，保存前会再校验一次';
    return false;
  }
  codeState.value = 'checking';
  codeTip.value = '正在校验编码唯一性…';
  try {
    const data = await callService(SVC.validate, {
      metricId: form.metricId || '',
      name: form.metricName || '',
      code: code,
      typeId: form.typeId || '',
      formula: form.formula || '',
      excludeAbsent: form.excludeAbsent,
      trimExtreme: form.trimExtreme
    });
    const hit = (data.rows || []).find((row) => row.checkKey === 'code');
    const passed = hit && String(hit.passed) === '1';
    codeState.value = passed ? 'ok' : 'dup';
    codeTip.value = passed ? '编码可用' : ((hit && hit.detail) || '编码已被其它口径占用');
    if (!passed && showToast) ;
    return !!passed;
  } catch (e) {
    codeState.value = '';
    codeTip.value = '校验服务暂不可用，保存前会再校验一次';
    return false;
  }
}

function onCodeInput() {
  if (codeTimer) window.clearTimeout(codeTimer);
  markDirty();
}

function onKeywordInput() {
  if (keywordTimer) window.clearTimeout(keywordTimer);
  keywordTimer = window.setTimeout(() => {
    page.value = 1;
    loadLedger();
  }, 300);
}

function onFilterChange() {
  page.value = 1;
  loadLedger();
}

function resetFilters() {
  keyword.value = '';
  filterStatus.value = '';
  filterType.value = '';
  page.value = 1;
  loadLedger();
}

function onPage(value) {
  page.value = value;
  loadLedger(true);
}

async function loadKpi() {
  try {
    const data = await callService(SVC.kpi, { page: 1, perPage: 1 });
    const head = firstRow(data);
    Object.keys(kpi).forEach((key) => {
      if (head[key] !== undefined && head[key] !== null) kpi[key] = head[key];
    });
    kpi.metricCnt = Number(head.metricCnt || 0);
    kpi.enabledCnt = Number(head.enabledCnt || 0);
    kpi.disabledCnt = Number(head.disabledCnt || 0);
    kpi.refRows = Number(head.refRows || 0);
  } catch (e) {
    error.value = '台账 KPI 加载失败：' + ((e && e.message) || '未知原因');
  }
}

async function loadTypes() {
  try {
    const data = await callService(SVC.types, { page: 1, perPage: 50 });
    types.value = (data.rows || []).map((row) => ({
      typeId: String(row.typeId),
      typeName: String(row.typeName || ''),
      metricCnt: Number(row.metricCnt || 0)
    }));
  } catch (e) {
    error.value = '指标类型加载失败：' + ((e && e.message) || '未知原因');
  }
}

async function loadLedger(keepPage) {
  const mine = ++seq;
  ledgerLoading.value = true;
  error.value = '';
  try {
    const data = await callService(SVC.ledger, {
      status: filterStatus.value,
      typeId: filterType.value,
      keyword: String(keyword.value || '').trim(),
      page: page.value,
      perPage: perPage.value
    });
    if (mine !== seq) return;
    ledger.value = (data.rows || []).map((row) => ({
      metricId: String(row.metricId),
      metricName: String(row.metricName || ''),
      baseName: String(row.baseName || row.metricName || ''),
      metricCode: String(row.metricCode || ''),
      typeId: String(row.typeId || ''),
      typeName: String(row.typeName || '未分类'),
      status: String(row.status || ''),
      excludeAbsent: String(row.excludeAbsent || '0'),
      trimExtreme: String(row.trimExtreme || '0'),
      refCnt: Number(row.refCnt || 0),
      updateTime: String(row.updateTime || '')
    }));
    ledgerTotal.value = Number(data.total || ledger.value.length);
    if (!keepPage && ledger.value.length && !form.metricId) {
      const first = ledger.value[0];
      await applyMetric(first.metricId, false);
    }
  } catch (e) {
    if (mine !== seq) return;
    error.value = '口径台账加载失败：' + ((e && e.message) || '未知原因');
  } finally {
    if (mine === seq) ledgerLoading.value = false;
  }
}

function rowToForm(row) {
  form.metricId = String(row.metricId || '');
  form.metricName = String(row.metricName || '');
  form.baseName = String(row.baseName || '');
  form.metricCode = String(row.metricCode || '');
  form.typeId = String(row.typeId || '');
  form.formula = String(row.formula || '');
  form.excludeAbsent = String(row.excludeAbsent || '0');
  form.trimExtreme = String(row.trimExtreme || '0');
  form.status = String(row.status || '停用');
  form.refCnt = Number(row.refCnt || 0);
  form.updateTime = String(row.updateTime || '');
}

async function applyMetric(metricId, restoreDraft) {
  applyGuard = true;
  try {
    const data = await callService(SVC.detail, { metricId: String(metricId), metricCode: '', page: 1, perPage: 1 });
    const head = firstRow(data);
    if (!head || !head.metricId) {
      error.value = '该口径详情加载为空，请刷新台账后重试';
      return;
    }
    rowToForm(head);
    dirty.value = false;
    step.value = 0;
    checks.value = [];
    codeState.value = '';
    codeTip.value = '编码全局唯一，保存前会再校验一次';
    await Promise.all([loadImpact(), runTrial(false)]);
    if (restoreDraft !== false) restoreFromDraft();
  } catch (e) {
    error.value = '口径详情加载失败：' + ((e && e.message) || '未知原因');
  } finally {
    window.setTimeout(() => { applyGuard = false; }, 0);
  }
}

function restoreFromDraft() {
  const draft = readDraft();
  if (!draft) return;
  const patchFields = ['metricName', 'metricCode', 'typeId', 'formula', 'excludeAbsent', 'trimExtreme', 'status'];
  let changed = false;
  patchFields.forEach((key) => {
    if (draft[key] !== undefined && String(draft[key]) !== String(form[key] || '')) {
      form[key] = draft[key];
      changed = true;
    }
  });
  step.value = Math.min(Number(draft.step || 0), 2);
  if (changed) {
    dirty.value = true;
    draftSavedAt.value = String(draft.savedAt || '');
    ElMessage.info('已恢复上次未提交的草稿（第 ' + (step.value + 1) + ' 步）');
  }
}

async function selectMetric(row) {
  if (row.metricId === form.metricId) return;
  if (dirty.value) {
    try {
      await ElMessageBox.confirm('当前口径有未保存的草稿，切换后将保留在本机。是否继续切换？', '切换口径', {
        confirmButtonText: '继续切换',
        cancelButtonText: '留在当前',
        type: 'warning'
      });
      saveDraftNow();
    } catch (e) {
      return;
    }
  }
  await applyMetric(row.metricId, true);
}

function startNew() {
  if (dirty.value) {
    ElMessageBox.confirm('当前口径有未保存内容，新建会先保存草稿。是否继续？', '新建口径', {
      confirmButtonText: '新建',
      cancelButtonText: '取消',
      type: 'warning'
    }).then(() => {
      saveDraftNow();
      enterNew();
    }).catch(() => {});
    return;
  }
  enterNew();
}

function enterNew() {
  applyGuard = true;
  form.metricId = '';
  form.metricName = '';
  form.baseName = '';
  form.metricCode = '';
  form.typeId = types.value.length ? types.value[0].typeId : '';
  form.formula = '';
  form.excludeAbsent = '0';
  form.trimExtreme = '0';
  form.status = '停用';
  form.refCnt = 0;
  form.updateTime = '';
  step.value = 0;
  dirty.value = false;
  draftSavedAt.value = '';
  checks.value = [];
  codeState.value = '';
  codeTip.value = '编码全局唯一，保存前会再校验一次';
  Object.keys(impact).forEach((key) => {
    impact[key] = key === 'lastRefTime' ? '' : 0;
  });
  impactRefs.value = [];
  Object.keys(trial).forEach((key) => {
    trial[key] = key === 'supported' ? '1' : (key === 'baselineTrim' ? '0' : (typeof trial[key] === 'number' ? 0 : (typeof trial[key] === 'string' ? '' : null)));
  });
  trial.trialValue = null;
  trial.baselineValue = null;
  const draft = readDraft();
  if (draft) {
    ElMessage.info('检测到未提交的新建草稿，已回填（第 ' + (Number(draft.step || 0) + 1) + ' 步）');
    restoreFromDraft();
  }
  window.setTimeout(() => { applyGuard = false; }, 0);
}

async function loadImpact() {
  if (!form.metricId) {
    Object.keys(impact).forEach((key) => {
      impact[key] = key === 'lastRefTime' ? '' : 0;
    });
    return;
  }
  try {
    const data = await callService(SVC.impact, { metricId: form.metricId, page: 1, perPage: 1 });
    const head = firstRow(data);
    impact.refCnt = Number(head.refCnt || 0);
    impact.analysisCnt = Number(head.analysisCnt || 0);
    impact.monthCnt = Number(head.monthCnt || 0);
    impact.lastRefTime = String(head.lastRefTime || '');
  } catch (e) {
    impact.refCnt = 0;
  }
}

async function openRefs() {
  if (!form.metricId) return;
  refDrawer.open = true;
  try {
    const data = await callService(SVC.impactRefs, { metricId: form.metricId, page: 1, perPage: 10 });
    impactRefs.value = (data.rows || []).map((row) => ({
      analysisId: String(row.analysisId || ''),
      analysisName: String(row.analysisName || ''),
      analysisTime: String(row.analysisTime || ''),
      avgScore: row.avgScore === null || row.avgScore === undefined ? '—' : String(row.avgScore),
      passRate: row.passRate === null || row.passRate === undefined ? '—' : String(row.passRate)
    }));
  } catch (e) {
    impactRefs.value = [];
    ElMessage.warning('引用明细加载失败，请稍后重试');
  }
}

function jumpToAnalysis() {
  if (!form.metricId) return;
  window.open(ANALYSIS_PATH, '_blank');
}

async function runTrial(showToast) {
  const name = displayName();
  if (!name) {
    ElMessage.warning('请先填写指标名称再试算');
    return;
  }
  trialLoading.value = true;
  try {
    const data = await callService(SVC.trial, { name: name, trimExtreme: form.trimExtreme, page: 1, perPage: 1 });
    const head = firstRow(data);
    trial.sampleLabel = String(head.sampleLabel || '');
    trial.batchDate = String(head.batchDate || '');
    trial.sampleCnt = Number(head.sampleCnt || 0);
    trial.trimCnt = Number(head.trimCnt || 0);
    trial.supported = String(head.supported === undefined ? '1' : head.supported);
    trial.baselineTrim = String(head.baselineTrim || '0');
    trial.trialValue = head.trialValue === undefined ? null : head.trialValue;
    trial.baselineValue = head.baselineValue === undefined ? null : head.baselineValue;
    if (showToast) {
      if (trial.supported === '0') ElMessage.warning('该口径缺可复算原表列，试算不可用');
      else ElMessage.success('已按最近一次分析批次完成试算');
    }
  } catch (e) {
    trial.supported = '0';
    trial.sampleLabel = '';
    ElMessage.error('试算失败：' + ((e && e.message) || '未知原因'));
  } finally {
    trialLoading.value = false;
  }
}

async function runValidate() {
  try {
    const data = await callService(SVC.validate, {
      metricId: form.metricId || '',
      name: form.metricName || '',
      code: form.metricCode || '',
      typeId: form.typeId || '',
      formula: form.formula || '',
      excludeAbsent: form.excludeAbsent,
      trimExtreme: form.trimExtreme
    });
    checks.value = (data.rows || []).map((row) => ({
      checkKey: String(row.checkKey || ''),
      checkLabel: String(row.checkLabel || ''),
      fieldName: String(row.fieldName || ''),
      passed: String(row.passed === undefined ? '0' : row.passed),
      detail: String(row.detail || '')
    }));
    const codeHit = checks.value.find((item) => item.checkKey === 'code');
    if (codeHit) {
      codeState.value = codeHit.passed === '1' ? 'ok' : 'dup';
      codeTip.value = codeHit.detail;
    }
  } catch (e) {
    checks.value = [];
    ElMessage.error('校验失败：' + ((e && e.message) || '未知原因'));
  }
}

function askSave() {
  runValidate().then(() => {
    if (!allPassed.value) {
      const firstBad = checks.value.find((item) => item.passed !== '1');
      if (firstBad) locateField(firstBad.fieldName);
      ElMessage.error('校验未通过，已定位到需要修正的字段');
      return;
    }
    confirmDlg.open = true;
  });
}

async function checkConcurrent() {
  if (!form.metricId) return true;
  try {
    const data = await callService(SVC.detail, { metricId: form.metricId, metricCode: '', page: 1, perPage: 1 });
    const head = firstRow(data);
    if (head && head.updateTime && head.updateTime !== form.updateTime) {
      try {
        await ElMessageBox.confirm('该口径已被他人更新（' + head.updateTime + '），是否覆盖保存？', '并发提示', {
          confirmButtonText: '覆盖保存',
          cancelButtonText: '取消',
          type: 'warning'
        });
        return true;
      } catch (e) {
        return false;
      }
    }
    return true;
  } catch (e) {
    return true;
  }
}

async function doSave() {
  confirmDlg.open = false;
  saving.value = true;
  try {
    if (!(await checkConcurrent())) {
      saving.value = false;
      return;
    }
    if (form.metricId) {
      await callService(SVC.save, {
        metricId: form.metricId,
        name: form.metricName,
        code: form.metricCode,
        typeId: form.typeId,
        formula: form.formula,
        excludeAbsent: form.excludeAbsent,
        trimExtreme: form.trimExtreme,
        status: form.status
      });
    } else {
      await callService(SVC.create, {
        name: form.metricName,
        code: form.metricCode,
        typeId: form.typeId,
        formula: form.formula,
        excludeAbsent: form.excludeAbsent,
        trimExtreme: form.trimExtreme
      });
      const back = await callService(SVC.detail, { metricId: '', metricCode: form.metricCode, page: 1, perPage: 1 });
      const head = firstRow(back);
      if (!head || !head.metricId) throw new Error('新建后回读失败，请刷新台账核对');
      form.metricId = String(head.metricId);
      form.updateTime = String(head.updateTime || '');
      if (form.status === '启用') {
        await callService(SVC.save, {
          metricId: form.metricId,
          name: form.metricName,
          code: form.metricCode,
          typeId: form.typeId,
          formula: form.formula,
          excludeAbsent: form.excludeAbsent,
          trimExtreme: form.trimExtreme,
          status: '启用'
        });
      }
    }
    clearDraft();
    dirty.value = false;
    await Promise.all([loadKpi(), loadLedger(true), loadImpact()]);
    await applyMetric(form.metricId, false);
    step.value = 0;
    ElMessage.success('口径已保存（' + form.metricCode + '），台账与 KPI 已刷新');
  } catch (e) {
    ElMessage.error('保存失败：' + ((e && e.message) || '未知原因') + '；输入与草稿已保留');
  } finally {
    saving.value = false;
  }
}

function openForm() {
  if (!form.metricId) return;
  formDlg.id = form.metricId;
  formDlg.mode = 'view';
  formDlg.path = FORM_PATH + '?id=' + form.metricId;
  formDlg.open = true;
}

function onFormSuccess() {
  formDlg.open = false;
}

function onFormSwitch(mode) {
  formDlg.mode = mode || 'view';
}

async function reloadAll(showToast) {
  await Promise.all([loadKpi(), loadTypes(), loadLedger(true)]);
  if (form.metricId) await applyMetric(form.metricId, true);
}

watch(
  () => [form.metricName, form.metricCode, form.typeId, form.formula, form.excludeAbsent, form.trimExtreme, form.status],
  () => {
    if (applyGuard) return;
    if (!dirty.value) dirty.value = true;
  }
);

onMounted(async () => {
  await Promise.all([loadKpi(), loadTypes()]);
  await loadLedger();
  if (!form.metricId) {
    const draft = readDraft();
    if (draft) enterNew();
  }
  saveDraftNow();
});

onBeforeUnmount(() => {
  if (draftTimer) window.clearTimeout(draftTimer);
  if (codeTimer) window.clearTimeout(codeTimer);
  if (keywordTimer) window.clearTimeout(keywordTimer);
});

return (_ctx, _cache) => {
  const _component_el_step = resolveComponent("el-step");
  const _component_el_steps = resolveComponent("el-steps");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_skeleton = resolveComponent("el-skeleton");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_radio_button = resolveComponent("el-radio-button");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_steps, {
          active: step.value,
          "finish-status": "success",
          "align-center": "",
          class: "kj-steps"
        }, {
          default: withCtx(() => [
            (openBlock(), createElementBlock(Fragment, null, renderList(STEP_TITLES, (title, idx) => {
              return createVNode(_component_el_step, {
                key: title,
                title: title,
                description: stepDesc(idx),
                onClick: $event => (goStep(idx))
              }, null, 8, ["title", "description", "onClick"])
            }), 64))
          ]),
          _: 1
        }, 8, ["active"])
      ]),
      createElementVNode("div", _hoisted_4, [
        createElementVNode("span", {
          class: normalizeClass(["kj-save", { 'is-dirty': dirty.value, 'is-saved': !dirty.value && draftSavedAt.value }])
        }, [
          createElementVNode("i", {
            class: normalizeClass(["fa-solid", dirty.value ? 'fa-pen-to-square' : (draftSavedAt.value ? 'fa-cloud-arrow-up' : 'fa-circle-check')])
          }, null, 2),
          createTextVNode(" " + toDisplayString(saveStateText.value), 1)
        ], 2),
        createElementVNode("button", {
          class: "kj-btn kj-btn--primary",
          onClick: startNew
        }, [...(_cache[16] || (_cache[16] = [
          createElementVNode("i", { class: "fa-solid fa-plus" }, null, -1),
          createTextVNode(" 新建口径 ", -1)
        ]))])
      ])
    ]),
    (error.value)
      ? (openBlock(), createElementBlock("p", _hoisted_5, [
          _cache[17] || (_cache[17] = createElementVNode("i", { class: "fa-solid fa-triangle-exclamation" }, null, -1)),
          createTextVNode(" " + toDisplayString(error.value) + " ", 1),
          createElementVNode("button", {
            class: "kj-error__retry",
            onClick: _cache[0] || (_cache[0] = $event => (reloadAll()))
          }, "重试")
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_6, [
      createElementVNode("aside", _hoisted_7, [
        createElementVNode("div", _hoisted_8, [
          (openBlock(), createElementBlock(Fragment, null, renderList(KPI_CARDS, (card) => {
            return createElementVNode("div", {
              key: card.key,
              class: normalizeClass(["kj-kpi", { 'is-bad': card.key === 'disabled' && kpi.disabledCnt > 0 }])
            }, [
              createElementVNode("span", _hoisted_9, toDisplayString(card.label), 1),
              createElementVNode("strong", _hoisted_10, toDisplayString(kpi[card.field]), 1),
              createElementVNode("span", _hoisted_11, toDisplayString(card.sub), 1)
            ], 2)
          }), 64))
        ]),
        createElementVNode("div", _hoisted_12, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
            size: "small",
            clearable: "",
            placeholder: "名称或编码",
            class: "kj-filters__kw",
            onInput: onKeywordInput
          }, {
            prefix: withCtx(() => [...(_cache[18] || (_cache[18] = [
              createElementVNode("i", { class: "fa-solid fa-magnifying-glass" }, null, -1)
            ]))]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_13, [
            createVNode(_component_el_select, {
              modelValue: filterStatus.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filterStatus).value = $event)),
              size: "small",
              class: "kj-filters__sel",
              onChange: onFilterChange
            }, {
              default: withCtx(() => [
                (openBlock(), createElementBlock(Fragment, null, renderList(STATUS_OPTIONS, (opt) => {
                  return createVNode(_component_el_option, {
                    key: opt.value,
                    label: opt.label,
                    value: opt.value
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_select, {
              modelValue: filterType.value,
              "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((filterType).value = $event)),
              size: "small",
              class: "kj-filters__sel",
              clearable: "",
              placeholder: "全部类型",
              onChange: onFilterChange
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(types.value, (t) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: t.typeId,
                    label: t.typeName + '（' + t.metricCnt + '）',
                    value: t.typeId
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          createElementVNode("div", _hoisted_14, "数据截至 " + toDisplayString(kpi.dataTime || '待取数'), 1)
        ]),
        (ledgerLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_15, [
              createVNode(_component_el_skeleton, {
                rows: 8,
                animated: ""
              }),
              _cache[19] || (_cache[19] = createElementVNode("span", { class: "kj-state__tip" }, "正在加载口径台账…", -1))
            ]))
          : (!ledger.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                _cache[20] || (_cache[20] = createElementVNode("i", { class: "fa-regular fa-folder-open" }, null, -1)),
                createElementVNode("p", null, toDisplayString(ledgerEmptyText.value), 1),
                createElementVNode("button", {
                  class: "kj-btn kj-btn--plain",
                  onClick: resetFilters
                }, "清空筛选")
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                createElementVNode("ul", _hoisted_17, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(ledger.value, (row) => {
                    return (openBlock(), createElementBlock("li", {
                      key: row.metricId
                    }, [
                      createElementVNode("button", {
                        class: normalizeClass(["kj-item", { 'is-active': row.metricId === form.metricId, 'is-off': row.status === '停用' }]),
                        onClick: $event => (selectMetric(row))
                      }, [
                        createElementVNode("span", _hoisted_19, [
                          createElementVNode("span", {
                            class: "kj-item__name",
                            title: row.metricName
                          }, toDisplayString(row.baseName), 9, _hoisted_20),
                          createVNode(_component_el_tag, {
                            size: "small",
                            type: row.status === '启用' ? 'success' : 'danger',
                            effect: "light"
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(row.status), 1)
                            ]),
                            _: 2
                          }, 1032, ["type"])
                        ]),
                        createElementVNode("span", _hoisted_21, toDisplayString(row.metricCode), 1),
                        createElementVNode("span", _hoisted_22, [
                          createElementVNode("span", null, toDisplayString(row.typeName), 1),
                          createElementVNode("span", null, "引用 " + toDisplayString(row.refCnt), 1),
                          createElementVNode("span", null, toDisplayString(flagText(row)), 1)
                        ])
                      ], 10, _hoisted_18)
                    ]))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_23, [
                  createVNode(_component_el_pagination, {
                    small: "",
                    background: "",
                    layout: "total, prev, pager, next",
                    total: ledgerTotal.value,
                    "page-size": perPage.value,
                    "current-page": page.value,
                    onCurrentChange: onPage
                  }, null, 8, ["total", "page-size", "current-page"])
                ])
              ], 64))
      ]),
      createElementVNode("section", _hoisted_24, [
        createElementVNode("div", _hoisted_25, [
          createElementVNode("span", _hoisted_26, [
            createTextVNode(toDisplayString(form.metricId ? (form.baseName || '当前口径') : '新建口径') + " ", 1),
            (form.metricCode)
              ? (openBlock(), createElementBlock("em", _hoisted_27, "· " + toDisplayString(form.metricCode), 1))
              : createCommentVNode("", true)
          ]),
          createElementVNode("span", _hoisted_28, "第 " + toDisplayString(step.value + 1) + " / 3 步", 1),
          createElementVNode("button", {
            class: "kj-btn kj-btn--plain",
            disabled: !form.metricId,
            onClick: openForm
          }, [...(_cache[21] || (_cache[21] = [
            createElementVNode("i", { class: "fa-regular fa-file-lines" }, null, -1),
            createTextVNode(" 生成页 ", -1)
          ]))], 8, _hoisted_29)
        ]),
        withDirectives(createElementVNode("div", _hoisted_30, [
          createVNode(_component_el_form, {
            model: form,
            "label-width": "96px",
            "label-position": "right",
            class: "kj-form"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: "指标名称",
                error: fieldError.metric_name
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.metricName,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.metricName) = $event)),
                    size: "small",
                    maxlength: "100",
                    placeholder: "如：【测试】平均分",
                    onInput: markDirty
                  }, null, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, {
                label: "指标编码",
                error: fieldError.metric_code
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.metricCode,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.metricCode) = $event)),
                    size: "small",
                    maxlength: "50",
                    placeholder: "全局唯一，如：TEST-METRIC-001",
                    onInput: onCodeInput
                  }, null, 8, ["modelValue"]),
                  createElementVNode("p", {
                    class: normalizeClass(["kj-field__tip", { 'is-bad': codeState.value === 'dup', 'is-ok': codeState.value === 'ok' }])
                  }, toDisplayString(codeTip.value), 3)
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, {
                label: "指标类型",
                error: fieldError.metric_type
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: form.typeId,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.typeId) = $event)),
                    size: "small",
                    placeholder: "选择指标类型",
                    class: "kj-field__wide",
                    onChange: markDirty
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(types.value, (t) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: t.typeId,
                          label: t.typeName + '（' + t.metricCnt + ' 条口径）',
                          value: t.typeId
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, { label: "指标状态" }, {
                default: withCtx(() => [
                  createVNode(_component_el_radio_group, {
                    modelValue: form.status,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.status) = $event)),
                    size: "small",
                    onChange: markDirty
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_radio_button, { value: "启用" }, {
                        default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                          createTextVNode("启用", -1)
                        ]))]),
                        _: 1
                      }),
                      createVNode(_component_el_radio_button, { value: "停用" }, {
                        default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                          createTextVNode("停用", -1)
                        ]))]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["modelValue"]),
                  _cache[24] || (_cache[24] = createElementVNode("p", { class: "kj-field__tip" }, "停用后三张分析页的口径选择器不再出现该口径；新建默认停用。", -1))
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model"])
        ], 512), [
          [vShow, step.value === 0]
        ]),
        withDirectives(createElementVNode("div", _hoisted_31, [
          createVNode(_component_el_form, {
            model: form,
            "label-width": "96px",
            "label-position": "right",
            class: "kj-form"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_form_item, {
                label: "算法说明",
                error: fieldError.metric_formula
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.formula,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.formula) = $event)),
                    type: "textarea",
                    autosize: { minRows: 5, maxRows: 10 },
                    maxlength: "2000",
                    "show-word-limit": "",
                    placeholder: "分子：…；分母：…；范围：…（须同时写明分子与分母，提交前会校验）",
                    onInput: markDirty
                  }, null, 8, ["modelValue"]),
                  createElementVNode("p", {
                    class: normalizeClass(["kj-field__tip", { 'is-warn': !formulaSplit.value }])
                  }, [
                    createElementVNode("i", {
                      class: normalizeClass(["fa-solid", formulaSplit.value ? 'fa-circle-check' : 'fa-circle-exclamation'])
                    }, null, 2),
                    createTextVNode(" " + toDisplayString(formulaTip.value), 1)
                  ], 2)
                ]),
                _: 1
              }, 8, ["error"]),
              createVNode(_component_el_form_item, { label: "是否含缺考" }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: form.excludeAbsent,
                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.excludeAbsent) = $event)),
                    "active-value": "1",
                    "inactive-value": "0",
                    "active-text": "含缺考",
                    "inactive-text": "不含缺考",
                    onChange: markDirty
                  }, null, 8, ["modelValue"]),
                  _cache[25] || (_cache[25] = createElementVNode("p", { class: "kj-field__tip" }, "含缺考＝分母包含缺考人数；不含＝只统计有效答卷。", -1))
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "是否去极值" }, {
                default: withCtx(() => [
                  createVNode(_component_el_switch, {
                    modelValue: form.trimExtreme,
                    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.trimExtreme) = $event)),
                    "active-value": "1",
                    "inactive-value": "0",
                    "active-text": "去最高最低",
                    "inactive-text": "不去极值",
                    onChange: markDirty
                  }, null, 8, ["modelValue"]),
                  _cache[26] || (_cache[26] = createElementVNode("p", { class: "kj-field__tip" }, "去极值＝剔除样本最高与最低各一条后重算；试算按该开关重算样本。", -1))
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, { label: "适用范围" }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createElementVNode("p", { class: "kj-scope" }, [
                    createTextVNode(" 本口径被 "),
                    createElementVNode("b", null, "成绩分析 / 试题分析 / 考试结果汇总"),
                    createTextVNode(" 三张分析页共用；修改算法只影响后续分析计算，不改历史分析结果。 ")
                  ], -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["model"])
        ], 512), [
          [vShow, step.value === 1]
        ]),
        withDirectives(createElementVNode("div", _hoisted_32, [
          createElementVNode("div", _hoisted_33, [
            createElementVNode("div", _hoisted_34, [
              _cache[28] || (_cache[28] = createElementVNode("span", { class: "kj-trial__title" }, [
                createElementVNode("i", { class: "fa-solid fa-flask" }),
                createTextVNode(" 样本试算 ")
              ], -1)),
              createElementVNode("span", _hoisted_35, toDisplayString(trial.sampleLabel || '尚未试算'), 1),
              createElementVNode("button", {
                class: "kj-btn",
                disabled: trialLoading.value,
                onClick: _cache[11] || (_cache[11] = $event => (runTrial(true)))
              }, [
                createElementVNode("i", {
                  class: normalizeClass(["fa-solid fa-rotate", { 'kj-spin': trialLoading.value }])
                }, null, 2),
                createTextVNode(" " + toDisplayString(trialLoading.value ? '试算中…' : '试算'), 1)
              ], 8, _hoisted_36)
            ]),
            (trial.supported === '0')
              ? (openBlock(), createElementBlock("div", _hoisted_37, [
                  _cache[29] || (_cache[29] = createElementVNode("i", { class: "fa-solid fa-circle-info" }, null, -1)),
                  createTextVNode(" " + toDisplayString(unsupportedText.value), 1)
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_38, [
                  createElementVNode("div", _hoisted_39, [
                    _cache[30] || (_cache[30] = createElementVNode("span", { class: "kj-trial__label" }, "样本数", -1)),
                    createElementVNode("strong", _hoisted_40, toDisplayString(trial.sampleCnt || 0), 1),
                    createElementVNode("span", _hoisted_41, "去极值后 " + toDisplayString(trial.trimCnt || 0) + " 条", 1)
                  ]),
                  createElementVNode("div", _hoisted_42, [
                    _cache[31] || (_cache[31] = createElementVNode("span", { class: "kj-trial__label" }, "试算值", -1)),
                    createElementVNode("strong", _hoisted_43, toDisplayString(trialText(trial.trialValue)), 1),
                    _cache[32] || (_cache[32] = createElementVNode("span", { class: "kj-trial__sub" }, "按当前草稿口径", -1))
                  ]),
                  createElementVNode("div", _hoisted_44, [
                    _cache[34] || (_cache[34] = createElementVNode("span", { class: "kj-trial__label" }, "启用口径基线", -1)),
                    createElementVNode("strong", _hoisted_45, toDisplayString(trialText(trial.baselineValue)), 1),
                    createVNode(_component_el_tooltip, {
                      content: baselineTip.value,
                      placement: "top"
                    }, {
                      default: withCtx(() => [
                        createElementVNode("span", _hoisted_46, [
                          _cache[33] || (_cache[33] = createTextVNode("同名启用口径", -1)),
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(QuestionFilled))
                            ]),
                            _: 1
                          })
                        ])
                      ]),
                      _: 1
                    }, 8, ["content"])
                  ]),
                  createElementVNode("div", _hoisted_47, [
                    _cache[35] || (_cache[35] = createElementVNode("span", { class: "kj-trial__label" }, "偏差", -1)),
                    createElementVNode("strong", {
                      class: normalizeClass(["kj-trial__value", { 'is-warn': Math.abs(Number(trial.diffRate || 0)) >= 1 }])
                    }, toDisplayString(diffText.value), 3),
                    createElementVNode("span", _hoisted_48, toDisplayString(trialNote.value), 1)
                  ])
                ]))
          ]),
          createElementVNode("div", _hoisted_49, [
            createElementVNode("div", _hoisted_50, [
              _cache[36] || (_cache[36] = createElementVNode("span", { class: "kj-checks__title" }, [
                createElementVNode("i", { class: "fa-solid fa-list-check" }),
                createTextVNode(" 提交前校验")
              ], -1)),
              createElementVNode("span", {
                class: normalizeClass(["kj-checks__sum", { 'is-ok': allPassed.value }])
              }, toDisplayString(passedCnt.value) + " / 6 项通过", 3)
            ]),
            createElementVNode("ul", _hoisted_51, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (item) => {
                return (openBlock(), createElementBlock("li", {
                  key: item.checkKey,
                  class: normalizeClass(["kj-check", { 'is-bad': String(item.passed) !== '1' }])
                }, [
                  createElementVNode("i", {
                    class: normalizeClass(["fa-solid", String(item.passed) === '1' ? 'fa-circle-check' : 'fa-circle-xmark'])
                  }, null, 2),
                  createElementVNode("span", _hoisted_52, toDisplayString(item.checkLabel), 1),
                  createElementVNode("span", _hoisted_53, toDisplayString(item.detail), 1),
                  (String(item.passed) !== '1')
                    ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        class: "kj-check__locate",
                        onClick: $event => (locateField(item.fieldName))
                      }, "定位", 8, _hoisted_54))
                    : createCommentVNode("", true)
                ], 2))
              }), 128))
            ])
          ]),
          createElementVNode("div", _hoisted_55, [
            createElementVNode("div", _hoisted_56, [
              _cache[37] || (_cache[37] = createElementVNode("span", { class: "kj-impact__title" }, [
                createElementVNode("i", { class: "fa-solid fa-diagram-project" }),
                createTextVNode(" 影响面")
              ], -1)),
              createElementVNode("button", {
                class: "kj-btn kj-btn--plain",
                disabled: !form.metricId,
                onClick: openRefs
              }, "查看引用明细", 8, _hoisted_57)
            ]),
            createElementVNode("div", _hoisted_58, [
              createElementVNode("div", _hoisted_59, [
                _cache[38] || (_cache[38] = createElementVNode("span", { class: "kj-impact__label" }, "引用条数", -1)),
                createElementVNode("button", {
                  class: "kj-impact__num",
                  disabled: !form.metricId,
                  onClick: jumpToAnalysis
                }, toDisplayString(impact.refCnt || 0), 9, _hoisted_60)
              ]),
              createElementVNode("div", _hoisted_61, [
                _cache[39] || (_cache[39] = createElementVNode("span", { class: "kj-impact__label" }, "涉及分析", -1)),
                createElementVNode("strong", null, toDisplayString(impact.analysisCnt || 0), 1)
              ]),
              createElementVNode("div", _hoisted_62, [
                _cache[40] || (_cache[40] = createElementVNode("span", { class: "kj-impact__label" }, "跨月份", -1)),
                createElementVNode("strong", null, toDisplayString(impact.monthCnt || 0), 1)
              ]),
              createElementVNode("div", _hoisted_63, [
                _cache[41] || (_cache[41] = createElementVNode("span", { class: "kj-impact__label" }, "最近引用", -1)),
                createElementVNode("strong", null, toDisplayString(impact.lastRefTime || '—'), 1)
              ])
            ]),
            createElementVNode("p", _hoisted_64, [
              _cache[42] || (_cache[42] = createElementVNode("i", { class: "fa-solid fa-circle-info" }, null, -1)),
              createTextVNode(" " + toDisplayString(impactNote.value), 1)
            ])
          ])
        ], 512), [
          [vShow, step.value === 2]
        ])
      ])
    ]),
    createElementVNode("footer", _hoisted_65, [
      createElementVNode("div", _hoisted_66, [
        createElementVNode("span", _hoisted_67, toDisplayString(form.metricName || '未命名口径'), 1),
        createElementVNode("span", _hoisted_68, toDisplayString(step.value + 1) + " / 3 步 · " + toDisplayString(stepTitlesShort.value), 1),
        createElementVNode("span", {
          class: normalizeClass(["kj-bar__dirty", { 'is-dirty': dirty.value }])
        }, toDisplayString(dirty.value ? '未保存变更' : '已保存'), 3)
      ]),
      createElementVNode("div", _hoisted_69, [
        createElementVNode("button", {
          class: "kj-btn",
          disabled: step.value === 0,
          onClick: prevStep
        }, "上一步", 8, _hoisted_70),
        (step.value < 2)
          ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "kj-btn",
              disabled: !canNext.value,
              onClick: nextStep
            }, "下一步", 8, _hoisted_71))
          : createCommentVNode("", true),
        createElementVNode("button", {
          class: "kj-btn",
          disabled: saving.value,
          onClick: saveDraftNow
        }, [...(_cache[43] || (_cache[43] = [
          createElementVNode("i", { class: "fa-regular fa-floppy-disk" }, null, -1),
          createTextVNode(" 保存草稿 ", -1)
        ]))], 8, _hoisted_72),
        createElementVNode("button", {
          class: "kj-btn kj-btn--primary",
          disabled: saving.value || !allPassed.value,
          onClick: askSave
        }, toDisplayString(saving.value ? '保存中…' : (form.status === '启用' ? '保存并启用' : '保存并停用')), 9, _hoisted_73)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: confirmDlg.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((confirmDlg.open) = $event)),
      title: "确认保存口径",
      width: "480px",
      "append-to-body": "",
      class: "kj-dialog"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kj-btn",
          onClick: _cache[12] || (_cache[12] = $event => (confirmDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "kj-btn kj-btn--primary",
          disabled: saving.value,
          onClick: doSave
        }, "确认保存", 8, _hoisted_74)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "指标名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(form.metricName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "指标编码" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(form.metricCode), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "目标状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(form.status), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "影响提示" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(confirmTip.value), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: refDrawer.open,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((refDrawer.open) = $event)),
      title: "引用该口径的成绩分析",
      size: "620px",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        _cache[44] || (_cache[44] = createElementVNode("p", { class: "kj-drawer__tip" }, "按 M22 关系表 `analysis_metrics` 反查，最多显示 10 条；点行可跳转成绩分析页核对。", -1)),
        createVNode(_component_el_table, {
          data: impactRefs.value,
          size: "small",
          border: "",
          "empty-text": "该口径暂无分析引用"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "analysisName",
              label: "分析名称",
              "min-width": "260",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "analysisTime",
              label: "分析时间",
              width: "110"
            }),
            createVNode(_component_el_table_column, {
              prop: "avgScore",
              label: "平均分",
              width: "90"
            }),
            createVNode(_component_el_table_column, {
              prop: "passRate",
              label: "及格率",
              width: "90"
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((formDlg.open) = $event)),
      title: "口径记录（生成页表单）",
      width: "82%",
      top: "5vh",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "kj-dialog"
    }, {
      default: withCtx(() => [
        _cache[45] || (_cache[45] = createElementVNode("p", { class: "kj-drawer__tip" }, "打开平台生成的分析指标口径表单（只读），字段校验、字典翻译与页签由生成页负责。", -1)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-984cc16d"]]);

export { Page, Page as default };
