const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, Fragment, renderList, normalizeClass, createTextVNode, createVNode, createCommentVNode, withCtx, createBlock, normalizeStyle, withKeys  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zj-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "zj-hero" };
const _hoisted_3 = { class: "zj-hero__stats" };
const _hoisted_4 = { class: "zj-stat" };
const _hoisted_5 = { class: "zj-stat zj-stat--draft" };
const _hoisted_6 = { class: "zj-stat zj-stat--done" };
const _hoisted_7 = { class: "zj-stat zj-stat--rule" };
const _hoisted_8 = { class: "zj-hero__meta" };
const _hoisted_9 = { class: "zj-hero__time" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = { class: "zj-steps" };
const _hoisted_12 = ["onClick"];
const _hoisted_13 = { class: "zj-step__no" };
const _hoisted_14 = { class: "zj-step__text" };
const _hoisted_15 = { class: "zj-main" };
const _hoisted_16 = {
  key: 0,
  class: "zj-panel"
};
const _hoisted_17 = { class: "zj-panel__head" };
const _hoisted_18 = { class: "zj-form" };
const _hoisted_19 = { class: "zj-field" };
const _hoisted_20 = { class: "zj-field" };
const _hoisted_21 = { class: "zj-field" };
const _hoisted_22 = { class: "zj-field" };
const _hoisted_23 = { class: "zj-segs" };
const _hoisted_24 = ["onClick"];
const _hoisted_25 = { class: "zj-field" };
const _hoisted_26 = { class: "zj-field" };
const _hoisted_27 = { class: "zj-field zj-field--wide" };
const _hoisted_28 = { class: "zj-panel__actions" };
const _hoisted_29 = ["disabled"];
const _hoisted_30 = ["disabled"];
const _hoisted_31 = {
  key: 1,
  class: "zj-panel"
};
const _hoisted_32 = { class: "zj-panel__head" };
const _hoisted_33 = { class: "zj-panel__badge" };
const _hoisted_34 = {
  key: 0,
  class: "zj-inapplicable"
};
const _hoisted_35 = { class: "zj-triple" };
const _hoisted_36 = { class: "zj-triple__item" };
const _hoisted_37 = { class: "zj-triple__item" };
const _hoisted_38 = { class: "zj-triple__bar" };
const _hoisted_39 = { class: "zj-toolbar" };
const _hoisted_40 = { class: "zj-picked" };
const _hoisted_41 = { class: "zj-table zj-table--rules" };
const _hoisted_42 = {
  key: 0,
  class: "zj-state"
};
const _hoisted_43 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_44 = {
  key: 2,
  class: "zj-state"
};
const _hoisted_45 = ["onClick"];
const _hoisted_46 = ["title"];
const _hoisted_47 = { class: "zj-num-strong" };
const _hoisted_48 = { class: "zj-tag zj-tag--ok" };
const _hoisted_49 = { class: "zj-pager" };
const _hoisted_50 = { class: "zj-panel__actions" };
const _hoisted_51 = ["disabled"];
const _hoisted_52 = {
  key: 2,
  class: "zj-panel"
};
const _hoisted_53 = { class: "zj-panel__head" };
const _hoisted_54 = { class: "zj-panel__badge" };
const _hoisted_55 = { class: "zj-triple" };
const _hoisted_56 = { class: "zj-triple__item" };
const _hoisted_57 = { class: "zj-triple__item" };
const _hoisted_58 = { class: "zj-triple__bar" };
const _hoisted_59 = { class: "zj-subhead" };
const _hoisted_60 = { class: "zj-subhead__ops" };
const _hoisted_61 = ["disabled"];
const _hoisted_62 = ["disabled"];
const _hoisted_63 = { class: "zj-table zj-table--sections" };
const _hoisted_64 = {
  key: 0,
  class: "zj-state"
};
const _hoisted_65 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_66 = {
  key: 2,
  class: "zj-state"
};
const _hoisted_67 = ["onClick"];
const _hoisted_68 = { class: "zj-secrow__no" };
const _hoisted_69 = { class: "zj-tag" };
const _hoisted_70 = ["title"];
const _hoisted_71 = { class: "zj-num-strong" };
const _hoisted_72 = { class: "zj-subhead" };
const _hoisted_73 = { key: 0 };
const _hoisted_74 = {
  key: 1,
  class: "zj-dup"
};
const _hoisted_75 = { class: "zj-subhead__ops" };
const _hoisted_76 = ["disabled"];
const _hoisted_77 = { class: "zj-table zj-table--questions" };
const _hoisted_78 = {
  key: 0,
  class: "zj-state"
};
const _hoisted_79 = {
  key: 1,
  class: "zj-state"
};
const _hoisted_80 = {
  key: 2,
  class: "zj-state zj-state--error"
};
const _hoisted_81 = {
  key: 3,
  class: "zj-state"
};
const _hoisted_82 = { class: "zj-ellipsis" };
const _hoisted_83 = ["onClick"];
const _hoisted_84 = {
  key: 0,
  class: "zj-hint"
};
const _hoisted_85 = { class: "zj-panel__actions" };
const _hoisted_86 = ["disabled"];
const _hoisted_87 = {
  key: 3,
  class: "zj-panel"
};
const _hoisted_88 = { class: "zj-panel__head" };
const _hoisted_89 = {
  key: 0,
  class: "zj-state"
};
const _hoisted_90 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_91 = { class: "zj-checks" };
const _hoisted_92 = { class: "zj-check__mark" };
const _hoisted_93 = { class: "zj-check__name" };
const _hoisted_94 = { class: "zj-check__detail" };
const _hoisted_95 = ["onClick"];
const _hoisted_96 = { class: "zj-release" };
const _hoisted_97 = { class: "zj-release__text" };
const _hoisted_98 = { class: "zj-release__ops" };
const _hoisted_99 = ["disabled"];
const _hoisted_100 = ["disabled"];
const _hoisted_101 = {
  key: 0,
  class: "zj-hint"
};
const _hoisted_102 = { class: "zj-panel__actions" };
const _hoisted_103 = ["disabled"];
const _hoisted_104 = { class: "zj-foot" };
const _hoisted_105 = { class: "zj-summary" };
const _hoisted_106 = { class: "zj-summary__item" };
const _hoisted_107 = { class: "zj-summary__item" };
const _hoisted_108 = { class: "zj-summary__item" };
const _hoisted_109 = { class: "zj-summary__item" };
const _hoisted_110 = { class: "zj-summary__item" };
const _hoisted_111 = { class: "zj-summary__item" };
const _hoisted_112 = { class: "zj-summary__item" };
const _hoisted_113 = {
  key: 0,
  class: "zj-summary__item zj-summary__item--ok"
};
const _hoisted_114 = { class: "zj-foot__ops" };
const _hoisted_115 = ["disabled"];
const _hoisted_116 = ["disabled"];
const _hoisted_117 = { class: "zj-drawer" };
const _hoisted_118 = { class: "zj-toolbar" };
const _hoisted_119 = { class: "zj-table zj-table--drafts" };
const _hoisted_120 = {
  key: 0,
  class: "zj-state"
};
const _hoisted_121 = {
  key: 1,
  class: "zj-state zj-state--error"
};
const _hoisted_122 = {
  key: 2,
  class: "zj-state"
};
const _hoisted_123 = ["onClick"];
const _hoisted_124 = ["title"];
const _hoisted_125 = { class: "zj-pager" };
const _hoisted_126 = { class: "zj-confirm" };
const _hoisted_127 = { class: "zj-confirm__lead" };
const _hoisted_128 = { class: "zj-confirm__lines" };
const _hoisted_129 = ["disabled"];
const _hoisted_130 = ["disabled"];
const _hoisted_131 = { class: "zj-help" };
const BIND_URL = '/lowCode/data/relations/bind';
const UNBIND_URL = '/lowCode/data/relations/unbind';
const rulePageSize = 8;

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
  overview: '/api/lc/data-service/sj_zj_overview',
  drafts: '/api/lc/data-service/sj_zj_draft_list',
  detail: '/api/lc/data-service/sj_zj_paper_detail',
  courses: '/api/lc/data-service/sj_zj_course_list',
  rules: '/api/lc/data-service/sj_zj_rule_list',
  sections: '/api/lc/data-service/sj_zj_section_list',
  questions: '/api/lc/data-service/sj_zj_question_list',
  check: '/api/lc/data-service/sj_zj_check',
  create: '/api/lc/data-service/sj_zj_paper_create',
  update: '/api/lc/data-service/sj_zj_paper_update',
  questionSave: '/api/lc/data-service/sj_zj_question_save',
  confirm: '/api/lc/data-service/sj_zj_confirm'
};
const modes = ['手工编排', '规则抽题'];
const SECTION_FORM = '/app/' + APP_ID + '/dynamic/lc_paper_section_lnfumi/form';
const QUESTION_FORM = '/app/' + APP_ID + '/dynamic/lc_section_question_lnfumi/form';

/* ---------- 基础工具 ---------- */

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
  const rows = data && Array.isArray(data.rows) ? data.rows : [];
  const total = Number(data && data.total != null ? data.total : rows.length) || 0;
  return { rows, total };
}

function affect(data) {
  const n = Number(data);
  return Number.isFinite(n) ? n : 0;
}

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function fmtScore(value) {
  const n = num(value);
  return Number.isInteger(n) ? String(n) : n.toFixed(1);
}

function fmtDiff(value) {
  const n = num(value);
  if (Math.abs(n) < 0.001) return '0';
  return (n > 0 ? '+' : '') + fmtScore(n);
}

function diffClass(value) {
  const n = num(value);
  if (Math.abs(n) < 0.001) return 'is-even';
  return n > 0 ? 'is-plus' : 'is-minus';
}

function isPass(flag) {
  return flag === 1 || flag === '1' || flag === true;
}

function extractId(payload) {
  if (payload == null) return '';
  if (typeof payload === 'string' || typeof payload === 'number') return String(payload);
  for (const key of ['id', 'recordId', 'dataId', 'rowId']) {
    if (payload[key] != null && payload[key] !== '') return String(payload[key]);
  }
  if (payload.data) return extractId(payload.data);
  return '';
}

/* ---------- 页面状态 ---------- */

const step = ref(0);
const maxStep = ref(0);
const refreshing = ref(false);
const step1Busy = ref(false);
const step2Busy = ref(false);
const step3Busy = ref(false);
const releaseBusy = ref(false);
const nextBusy = ref(false);
const updatedAt = ref('');
const released = ref(false);
const codeTip = ref('');
const codeBad = ref(false);

const overview = reactive({ paperTotal: 0, draftCnt: 0, composedCnt: 0, ruleEnabledCnt: 0 });

const paper = reactive({
  paperId: '',
  paperName: '',
  paperCode: '',
  courseId: '',
  courseName: '',
  composeMode: '手工编排',
  totalScore: 100,
  passScore: 60,
  paperRemark: '',
  statusName: '',
  sectionCount: 0,
  sectionSum: 0,
  questionCount: 0,
  ruleId: '',
  ruleName: '',
  ruleStatus: '',
  ruleCount: 0,
  rulePerScore: 0,
  ruleSubtotal: 0
});
const savedRelation = reactive({ courseId: '', ruleId: '' });

const courses = ref([]);
const courseState = ref('idle');

const rules = ref([]);
const ruleTotal = ref(0);
const rulePage = ref(1);
const ruleKeyword = ref('');
const ruleState = ref('idle');
const ruleError = ref('');

const sections = ref([]);
const sectionState = ref('idle');
const sectionError = ref('');
const currentSectionId = ref('');

const questions = ref([]);
const qState = ref('idle');
const qError = ref('');

const checks = ref([]);
const checkState = ref('idle');
const checkError = ref('');

const draft = reactive({
  open: false,
  rows: [],
  total: 0,
  page: 1,
  pageSize: 8,
  keyword: '',
  state: 'idle',
  error: ''
});

const sectionForm = reactive({ open: false, title: '新增大题', path: SECTION_FORM, mode: 'add', id: '' });
const questionForm = reactive({ open: false, title: '补题', path: QUESTION_FORM, mode: 'add', id: '' });
const confirm = reactive({ open: false, kind: '', title: '', lead: '', lines: [], danger: false, busy: false, payload: null });
const help = reactive({
  open: false,
  lines: [
    '总分大于 0；及格线必须低于总分。',
    '卷面必须有 4 个大题，且四段分值合计等于试卷总分。',
    '每段至少 1 条题序，单题分值必须大于 0。',
    '同一大题内题序不得重号（1..n 连续）。',
    '规则抽题的卷必须挂一条启用状态的抽题规则；手工编排不看规则。',
    '放行只把草稿改为已组卷；已组卷/已发布/已归档的卷不能再回改卷头。'
  ]
});

/* ---------- 计算属性 ---------- */

const steps = computed(() => [
  { label: '建卷', hint: paper.paperId ? '已保存：' + (paper.paperCode || '') : (step1Missing.value ? '还差 ' + step1Missing.value + ' 项' : '待保存') },
  {
    label: '定口径',
    hint: paper.composeMode === '手工编排' ? '不适用（手工编排）' : (paper.ruleId ? '已选：' + (paper.ruleName || '') : '选 1 条启用规则')
  },
  { label: '排卷面', hint: sections.value.length + ' 段 / ' + questionTotal.value + ' 题' },
  { label: '校验放行', hint: released.value ? '已组卷' : (checkState.value === 'ready' ? (failChecks.value.length ? failChecks.value.length + ' 条待处理' : '6 条全通过') : '待校验') }
]);

const step1Missing = computed(() => {
  let n = 0;
  if (!String(paper.paperName || '').trim()) n += 1;
  if (!String(paper.paperCode || '').trim()) n += 1;
  if (!paper.courseId) n += 1;
  if (!paper.composeMode) n += 1;
  if (!(num(paper.totalScore) > 0)) n += 1;
  if (!(num(paper.passScore) > 0)) n += 1;
  return n;
});

const ruleSubtotal = computed(() => {
  if (paper.ruleId) return num(paper.ruleSubtotal);
  return 0;
});
const ruleDiff = computed(() => num(paper.totalScore) - num(ruleSubtotal.value));
const ruleBarWidth = computed(() => {
  const base = num(paper.totalScore) || 1;
  const pct = Math.max(0, Math.min(100, (num(ruleSubtotal.value) / base) * 100));
  return pct.toFixed(1) + '%';
});

const currentSection = computed(() => sections.value.find((row) => String(row.sectionId) === String(currentSectionId.value)) || null);
const sectionSum = computed(() => sections.value.reduce((sum, row) => sum + num(row.sectionScore), 0));
const sectionDiff = computed(() => num(paper.totalScore) - sectionSum.value);
const sectionBarWidth = computed(() => {
  const base = num(paper.totalScore) || 1;
  const pct = Math.max(0, Math.min(100, (sectionSum.value / base) * 100));
  return pct.toFixed(1) + '%';
});
const questionTotal = computed(() => {
  if (sections.value.length) return sections.value.reduce((sum, row) => sum + num(row.questionCount), 0);
  return num(paper.questionCount);
});
const dupCount = computed(() => {
  const seen = {};
  let dup = 0;
  questions.value.forEach((row) => {
    const key = String(row.questionNo);
    if (seen[key]) dup += 1;
    seen[key] = true;
  });
  return dup;
});
const failChecks = computed(() => checks.value.filter((row) => !isPass(row.passFlag)));
const canRelease = computed(() => checkState.value === 'ready' && checks.value.length === 6 && failChecks.value.length === 0 && !released.value);
const checkSummary = computed(() => {
  if (checkState.value === 'loading') return '校验中';
  if (checkState.value === 'error') return '校验失败';
  if (!checks.value.length) return '待校验';
  if (released.value) return '已组卷';
  return failChecks.value.length ? failChecks.value.length + ' 条未通过' : '6 条全通过';
});

/* ---------- 取数 ---------- */

async function loadOverview() {
  try {
    const data = await call(SVC.overview, {});
    const row = Array.isArray(data) ? data[0] : (data && data.rows ? data.rows[0] : data);
    if (row) {
      overview.paperTotal = row.paperTotal;
      overview.draftCnt = row.draftCnt;
      overview.composedCnt = row.composedCnt;
      overview.ruleEnabledCnt = row.ruleEnabledCnt;
    }
    updatedAt.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  } catch (e) {
    updatedAt.value = '—';
  }
}

async function loadCourses() {
  courseState.value = 'loading';
  try {
    const data = await call(SVC.courses, { keyword: '' });
    courses.value = toRows(data).rows;
    courseState.value = courses.value.length ? 'ready' : 'empty';
  } catch (e) {
    courseState.value = 'error';
  }
}

async function loadDetail(code) {
  const key = code || paper.paperCode;
  if (!key) return null;
  try {
    const data = await call(SVC.detail, { paperCode: key });
    const row = toRows(data).rows[0];
    if (!row) return null;
    paper.paperId = String(row.paperId || '');
    paper.paperName = row.paperName || '';
    paper.paperCode = row.paperCode || '';
    paper.courseId = row.courseId || '';
    paper.courseName = row.courseName || '';
    paper.composeMode = row.composeMode || '手工编排';
    paper.totalScore = num(row.totalScore);
    paper.passScore = num(row.passScore);
    paper.paperRemark = row.paperRemark || '';
    paper.statusName = row.statusName || '';
    paper.sectionCount = num(row.sectionCount);
    paper.sectionSum = num(row.sectionSum);
    paper.questionCount = num(row.questionCount);
    paper.ruleId = row.ruleId ? String(row.ruleId) : '';
    paper.ruleName = row.ruleName || '';
    paper.ruleStatus = row.ruleStatus || '';
    paper.ruleCount = num(row.ruleCount);
    paper.rulePerScore = num(row.rulePerScore);
    paper.ruleSubtotal = num(row.ruleSubtotal);
    savedRelation.courseId = row.courseId ? String(row.courseId) : '';
    savedRelation.ruleId = row.ruleId ? String(row.ruleId) : '';
    released.value = row.statusName === '已组卷';
    saved.value = true;
    return row;
  } catch (e) {
    ElMessage.error('读取试卷失败：' + (e.message || '未知原因'));
    return null;
  }
}

async function loadRules() {
  if (paper.composeMode !== '规则抽题') {
    ruleState.value = 'idle';
    return;
  }
  ruleState.value = 'loading';
  ruleError.value = '';
  try {
    const data = await call(SVC.rules, {
      keyword: ruleKeyword.value,
      page: rulePage.value,
      perPage: rulePageSize
    });
    const parsed = toRows(data);
    rules.value = parsed.rows;
    ruleTotal.value = parsed.total;
    ruleState.value = parsed.rows.length ? 'ready' : 'empty';
  } catch (e) {
    ruleState.value = 'error';
    ruleError.value = e.message || '未知原因';
  }
}

function searchRules() {
  rulePage.value = 1;
  loadRules();
}

function onRulePage(page) {
  rulePage.value = page;
  loadRules();
}

function onDraftPage(page) {
  draft.page = page;
  loadDrafts();
}

function clearRuleKeyword() {
  ruleKeyword.value = '';
  searchRules();
}

function pickRule(row) {
  paper.ruleId = String(row.ruleId);
  paper.ruleName = row.ruleName;
  paper.ruleStatus = row.ruleStatus;
  paper.ruleCount = num(row.questionCount);
  paper.rulePerScore = num(row.perScore);
  paper.ruleSubtotal = num(row.ruleSubtotal);
}

function clearRule() {
  paper.ruleId = '';
  paper.ruleName = '';
  paper.ruleStatus = '';
  paper.ruleCount = 0;
  paper.rulePerScore = 0;
  paper.ruleSubtotal = 0;
}

async function loadSections() {
  if (!paper.paperCode) {
    sections.value = [];
    return;
  }
  sectionState.value = 'loading';
  sectionError.value = '';
  try {
    const data = await call(SVC.sections, { paperCode: paper.paperCode });
    sections.value = toRows(data).rows;
    sectionState.value = sections.value.length ? 'ready' : 'empty';
    if (!sections.value.length) {
      currentSectionId.value = '';
      questions.value = [];
      qState.value = 'idle';
    } else if (!sections.value.some((row) => String(row.sectionId) === String(currentSectionId.value))) {
      await selectSection(sections.value[0]);
    }
  } catch (e) {
    sectionState.value = 'error';
    sectionError.value = e.message || '未知原因';
  }
}

async function selectSection(row) {
  currentSectionId.value = String(row.sectionId);
  await loadQuestions();
}

async function loadQuestions() {
  if (!currentSectionId.value) {
    questions.value = [];
    qState.value = 'idle';
    return;
  }
  qState.value = 'loading';
  qError.value = '';
  try {
    const data = await call(SVC.questions, {
      paperCode: paper.paperCode,
      sectionId: currentSectionId.value
    });
    questions.value = toRows(data).rows;
    qState.value = questions.value.length ? 'ready' : 'empty';
  } catch (e) {
    qState.value = 'error';
    qError.value = e.message || '未知原因';
  }
}

async function loadCheck() {
  if (!paper.paperCode) {
    checkState.value = 'idle';
    return;
  }
  checkState.value = 'loading';
  checkError.value = '';
  try {
    const data = await call(SVC.check, { paperCode: paper.paperCode });
    checks.value = toRows(data).rows;
    checkState.value = 'ready';
  } catch (e) {
    checkState.value = 'error';
    checkError.value = e.message || '未知原因';
  }
}

async function refreshAll() {
  refreshing.value = true;
  await loadOverview();
  await loadCourses();
  if (paper.paperCode) {
    await loadDetail(paper.paperCode);
    if (step.value === 1 && paper.composeMode === '规则抽题') await loadRules();
    if (step.value === 2) {
      await loadSections();
      await loadQuestions();
    }
    if (step.value === 3) await loadCheck();
  }
  refreshing.value = false;
}

/* ---------- 关系写入 ---------- */

async function bindRelation(mainTable, fieldName, mainId, relateTable, relateId) {
  const res = await request({
    url: BIND_URL,
    method: 'post',
    data: {
      mainTable,
      fieldName,
      mainId: String(mainId),
      relateTable,
      relateIds: [String(relateId)]
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '绑定失败');
}

async function unbindRelation(mainTable, fieldName, mainId, relateTable, relateId) {
  const res = await request({
    url: UNBIND_URL,
    method: 'post',
    data: {
      mainTable,
      fieldName,
      mainId: String(mainId),
      relateTable,
      relateIds: [String(relateId)]
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '解绑失败');
}

/* ---------- ③ 建卷 ---------- */

const saved = ref(false);

function checkCode() {
  const code = String(paper.paperCode || '').trim();
  codeTip.value = '';
  codeBad.value = false;
  if (!code) return;
  if (!/^[A-Za-z0-9_-]{4,50}$/.test(code)) {
    codeTip.value = '编码只允许字母、数字、下划线与短横线（4~50 位）';
    codeBad.value = true;
    return;
  }
  if (paper.paperId && code === paper.paperCode) {
    codeTip.value = '编码与当前卷一致';
    return;
  }
  call(SVC.detail, { paperCode: code })
    .then((data) => {
      const rows = toRows(data).rows;
      if (rows.length && String(rows[0].paperId) !== String(paper.paperId)) {
        codeTip.value = '编码已存在：' + rows[0].paperName;
        codeBad.value = true;
      } else {
        codeTip.value = '编码可用';
      }
    })
    .catch(() => {
      codeTip.value = '';
    });
}

async function saveStep1(showToast) {
  if (step1Missing.value > 0) {
    ElMessage.warning('还有 ' + step1Missing.value + ' 项必填未完成');
    return false;
  }
  const code = String(paper.paperCode || '').trim();
  if (!/^[A-Za-z0-9_-]{4,50}$/.test(code)) {
    ElMessage.error('卷编码格式不合法：只允许字母、数字、下划线与短横线');
    return false;
  }
  step1Busy.value = true;
  const chosenCourse = String(paper.courseId || '');
  try {
    if (paper.paperId) {
      const affected = affect(await call(SVC.update, {
        paperCode: paper.paperCode,
        paperName: paper.paperName,
        composeMode: paper.composeMode,
        totalScore: paper.totalScore,
        passScore: paper.passScore,
        paperRemark: paper.paperRemark || ''
      }));
      if (affected !== 1) {
        ElMessage.warning('该卷已不是草稿，卷头不能再改');
        return false;
      }
    } else {
      const affected = affect(await call(SVC.create, {
        paperName: paper.paperName,
        paperCode: code,
        composeMode: paper.composeMode,
        totalScore: paper.totalScore,
        passScore: paper.passScore,
        paperRemark: paper.paperRemark || ''
      }));
      if (affected !== 1) {
        ElMessage.error('新建失败：编码可能已被占用');
        return false;
      }
    }
    const row = await loadDetail(code);
    if (!row) throw new Error('保存后未读到该卷');
    paper.courseId = chosenCourse;
    if (paper.courseId && String(paper.courseId) !== String(savedRelation.courseId)) {
      if (savedRelation.courseId) {
        await unbindRelation('lc_paper_lnfumi', 'paper_course', paper.paperId, 'lc_course_lnfumi', savedRelation.courseId);
      }
      await bindRelation('lc_paper_lnfumi', 'paper_course', paper.paperId, 'lc_course_lnfumi', paper.courseId);
      savedRelation.courseId = String(paper.courseId);
      await loadDetail(code);
    }
    saved.value = true;
    maxStep.value = Math.max(maxStep.value, 1);
    await loadOverview();
    if (showToast) ElMessage.success('草稿已保存：' + code);
    return true;
  } catch (e) {
    ElMessage.error('保存失败：' + (e.message || '未知原因'));
    return false;
  } finally {
    step1Busy.value = false;
  }
}

async function nextFromStep1() {
  nextBusy.value = true;
  try {
    const ok = await saveStep1(false);
    if (!ok) return;
    step.value = 1;
    if (paper.composeMode === '规则抽题') await loadRules();
  } finally {
    nextBusy.value = false;
  }
}

function openDrafts() {
  draft.open = true;
  draft.page = 1;
  draft.keyword = '';
  loadDrafts();
}

async function loadDrafts() {
  draft.state = 'loading';
  draft.error = '';
  try {
    const data = await call(SVC.drafts, {
      keyword: draft.keyword,
      page: draft.page,
      perPage: draft.pageSize
    });
    const parsed = toRows(data);
    draft.rows = parsed.rows;
    draft.total = parsed.total;
    draft.state = parsed.rows.length ? 'ready' : 'empty';
  } catch (e) {
    draft.state = 'error';
    draft.error = e.message || '未知原因';
  }
}

async function resumePaper(row) {
  draft.open = false;
  const got = await loadDetail(row.paperCode);
  if (!got) return;
  sections.value = [];
  checks.value = [];
  currentSectionId.value = '';
  maxStep.value = 3;
  step.value = 0;
  ElMessage.success('已按编码回填：' + row.paperCode);
}

/* ---------- ④ 定口径 ---------- */

async function saveStep2() {
  if (paper.composeMode === '规则抽题' && !paper.ruleId) {
    ElMessage.warning('规则抽题必须选 1 条启用规则');
    return;
  }
  step2Busy.value = true;
  try {
    if (paper.composeMode === '规则抽题' && String(paper.ruleId) !== String(savedRelation.ruleId)) {
      if (savedRelation.ruleId) {
        await unbindRelation('lc_paper_lnfumi', 'paper_rules', paper.paperId, 'lc_paper_rule_lnfumi', savedRelation.ruleId);
      }
      await bindRelation('lc_paper_lnfumi', 'paper_rules', paper.paperId, 'lc_paper_rule_lnfumi', paper.ruleId);
      savedRelation.ruleId = String(paper.ruleId);
      await loadDetail(paper.paperCode);
    }
    maxStep.value = Math.max(maxStep.value, 2);
    await loadSections();
    step.value = 2;
    await loadQuestions();
  } catch (e) {
    ElMessage.error('保存口径失败：' + (e.message || '未知原因'));
  } finally {
    step2Busy.value = false;
  }
}

/* ---------- ⑤⑥ 排卷面 ---------- */

async function nextFromStep3() {
  step3Busy.value = true;
  try {
    await loadDetail(paper.paperCode);
    await loadCheck();
    maxStep.value = Math.max(maxStep.value, 3);
    step.value = 3;
  } finally {
    step3Busy.value = false;
  }
}

function scoreBad(row) {
  const score = num(row.questionScore);
  const sectionScore = currentSection.value ? num(currentSection.value.sectionScore) : 0;
  return !(score > 0) || (sectionScore > 0 && score > sectionScore);
}

async function commitQuestion(row) {
  try {
    const affected = affect(await call(SVC.questionSave, {
      questionId: row.questionRowId,
      questionNo: row.questionNo,
      questionScore: row.questionScore,
      requiredFlag: row.requiredFlag
    }));
    if (affected === 1) {
      ElMessage.success('已保存：题序 ' + row.questionNo + '，' + fmtScore(row.questionScore) + ' 分');
    } else {
      ElMessage.info('没有变化，已按库内值刷新');
    }
    await loadQuestions();
    await loadSections();
    await loadDetail(paper.paperCode);
  } catch (e) {
    ElMessage.error('题序保存失败：' + (e.message || '未知原因'));
    await loadQuestions();
  }
}

function openAddSection() {
  sectionForm.title = '新增大题';
  sectionForm.mode = 'add';
  sectionForm.id = '';
  sectionForm.open = true;
}

function openEditSection() {
  if (!currentSection.value) return;
  sectionForm.title = '编辑大题';
  sectionForm.mode = 'view';
  sectionForm.id = String(currentSection.value.sectionId);
  sectionForm.open = true;
}

function onFormSwitch(mode) {
  if (sectionForm.open) sectionForm.mode = mode === 'edit' ? 'edit' : 'view';
}

async function onSectionSuccess(payload) {
  const wasAdd = sectionForm.mode === 'add';
  sectionForm.open = false;
  await loadSections();
  await loadDetail(paper.paperCode);
  if (wasAdd) {
    const id = extractId(payload);
    if (id) {
      try {
        await bindRelation('lc_paper_lnfumi', 'paper_sections', paper.paperId, 'lc_paper_section_lnfumi', id);
        await loadSections();
        await loadDetail(paper.paperCode);
        const created = sections.value.find((row) => String(row.sectionId) === String(id));
        if (created) await selectSection(created);
        ElMessage.success('大题已写入并挂到本卷');
      } catch (e) {
        ElMessage.warning('大题已建，但未挂到本卷：' + (e.message || '未知原因'));
      }
    } else {
      ElMessage.warning('大题已建，但没取到新记录 id：请到「试卷大题管理」把该大题挂到本卷');
    }
  } else {
    ElMessage.success('大题已更新');
  }
}

async function askRemoveSection() {
  if (!currentSection.value) return;
  confirm.open = true;
  confirm.kind = 'section-remove';
  confirm.title = '移出卷面';
  confirm.danger = true;
  confirm.lead = '把第 ' + currentSection.value.sectionNo + ' 段「' + (currentSection.value.typeName || '') + '」从本卷卷面移出？';
  confirm.lines = [
    '大题序号：' + currentSection.value.sectionNo + ' · 分值：' + fmtScore(currentSection.value.sectionScore),
    '只解绑试卷与大题的关系，试卷大题记录保留（不物理删除）',
    '移出后本卷四段合计会减少 ' + fmtScore(currentSection.value.sectionScore) + ' 分'
  ];
  confirm.payload = { sectionId: currentSection.value.sectionId };
}

function openAddQuestion() {
  if (!currentSection.value) {
    ElMessage.warning('先点上方一个大题');
    return;
  }
  questionForm.title = '补题';
  questionForm.mode = 'add';
  questionForm.id = '';
  questionForm.open = true;
}

async function onQuestionSuccess(payload) {
  questionForm.open = false;
  await loadQuestions();
  await loadSections();
  await loadDetail(paper.paperCode);
  const id = extractId(payload);
  if (id && currentSection.value) {
    try {
      await bindRelation('lc_paper_section_lnfumi', 'section_questions', currentSection.value.sectionId, 'lc_section_question_lnfumi', id);
      await loadQuestions();
      await loadSections();
      await loadDetail(paper.paperCode);
      ElMessage.success('题序已写入并挂到本段');
    } catch (e) {
      ElMessage.warning('题序已建，但未挂到本段：' + (e.message || '未知原因'));
    }
  } else {
    ElMessage.warning('题序已建，但没取到新记录 id：请到「大题试题管理」把该题挂到本大题');
  }
}

async function askRemoveQuestion(row) {
  confirm.open = true;
  confirm.kind = 'question-remove';
  confirm.title = '移除题序';
  confirm.danger = true;
  confirm.lead = '把题序 ' + row.questionNo + '（' + (row.questionCode || '无编码') + '）从本段移除？';
  confirm.lines = [
    '只解绑大题与题序的关系，题序记录保留',
    '本段题数与单题合计会即时重算'
  ];
  confirm.payload = { questionRowId: row.questionRowId };
}

/* ---------- ⑦ 校验放行 ---------- */

function goFix(row) {
  const n = Number(row.stepNo);
  if (n <= 2) {
    step.value = 0;
  } else if (n === 6) {
    step.value = 1;
    if (paper.composeMode === '规则抽题') loadRules();
  } else {
    step.value = 2;
    loadSections();
  }
}

function askRelease() {
  if (!canRelease.value) return;
  confirm.open = true;
  confirm.kind = 'release';
  confirm.title = '置为已组卷';
  confirm.danger = false;
  confirm.lead = '本卷 6 条校验全部通过，确认把状态由草稿改为「已组卷」？';
  confirm.lines = [
    '试卷：' + paper.paperName,
    '总分 ' + fmtScore(paper.totalScore) + ' · 四段合计 ' + fmtScore(sectionSum.value) + ' · 题序 ' + questionTotal.value + ' 条',
    '状态改为已组卷后不能回改卷头；如需返工请新建一卷'
  ];
  confirm.payload = { paperCode: paper.paperCode };
}

async function runConfirm() {
  confirm.busy = true;
  try {
    if (confirm.kind === 'section-remove') {
      await unbindRelation('lc_paper_lnfumi', 'paper_sections', paper.paperId, 'lc_paper_section_lnfumi', confirm.payload.sectionId);
      confirm.open = false;
      ElMessage.success('已移出卷面');
      await loadSections();
      await loadDetail(paper.paperCode);
      await loadOverview();
    } else if (confirm.kind === 'question-remove') {
      if (!currentSection.value) throw new Error('未选中大题');
      await unbindRelation('lc_paper_section_lnfumi', 'section_questions', currentSection.value.sectionId, 'lc_section_question_lnfumi', confirm.payload.questionRowId);
      confirm.open = false;
      ElMessage.success('已移除题序');
      await loadQuestions();
      await loadSections();
      await loadDetail(paper.paperCode);
    } else if (confirm.kind === 'release') {
      releaseBusy.value = true;
      const affected = affect(await call(SVC.confirm, { paperCode: paper.paperCode }));
      confirm.open = false;
      if (affected === 1) {
        released.value = true;
        ElMessage.success('已置为已组卷');
        await loadDetail(paper.paperCode);
        await loadOverview();
      } else {
        ElMessage.warning('校验已变化或该卷已不是草稿，请重新校验');
        await loadCheck();
      }
    }
  } catch (e) {
    ElMessage.error('操作未完成：' + (e.message || '未知原因'));
  } finally {
    confirm.busy = false;
    releaseBusy.value = false;
  }
}

/* ---------- 导航 ---------- */

function gotoStep(index) {
  if (index > maxStep.value) {
    ElMessage.info('先完成第 ' + (maxStep.value + 1) + ' 步');
    return;
  }
  step.value = index;
  if (index === 1 && paper.composeMode === '规则抽题') loadRules();
  if (index === 2) loadSections();
  if (index === 3) loadCheck();
}

async function goNext() {
  if (step.value === 0) return nextFromStep1();
  if (step.value === 1) return saveStep2();
  if (step.value === 2) return nextFromStep3();
}

function resetAll() {
  paper.paperId = '';
  paper.paperName = '';
  paper.paperCode = '';
  paper.courseId = '';
  paper.courseName = '';
  paper.composeMode = '手工编排';
  paper.totalScore = 100;
  paper.passScore = 60;
  paper.paperRemark = '';
  paper.statusName = '';
  paper.sectionCount = 0;
  paper.questionCount = 0;
  paper.ruleId = '';
  paper.ruleName = '';
  paper.ruleSubtotal = 0;
  paper.ruleStatus = '';
  savedRelation.courseId = '';
  savedRelation.ruleId = '';
  saved.value = false;
  released.value = false;
  sections.value = [];
  questions.value = [];
  checks.value = [];
  currentSectionId.value = '';
  step.value = 0;
  maxStep.value = 0;
  codeTip.value = '';
  codeBad.value = false;
}

onMounted(async () => {
  await loadOverview();
  await loadCourses();
  const seg = (window.location.pathname || '').split('/').filter(Boolean);
  const qs = new URLSearchParams(window.location.search || '');
  const code = qs.get('pageCode') || qs.get('paperCode') || '';
  if (code) {
    await loadDetail(code);
    maxStep.value = 3;
    step.value = 0;
  }
  if (seg.length && !code) {
    saved.value = false;
  }
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[25] || (_cache[25] = createElementVNode("div", { class: "zj-hero__main" }, [
        createElementVNode("h1", { class: "zj-hero__title" }, "组卷工作台"),
        createElementVNode("p", { class: "zj-hero__sub" }, "四步建卷 · 建卷 → 定口径 → 排卷面 → 校验放行 · 每步可存、可按编码续填")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("b", null, toDisplayString(overview.paperTotal || 0), 1),
          _cache[21] || (_cache[21] = createElementVNode("span", null, "试卷", -1))
        ]),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(overview.draftCnt || 0), 1),
          _cache[22] || (_cache[22] = createElementVNode("span", null, "草稿", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(overview.composedCnt || 0), 1),
          _cache[23] || (_cache[23] = createElementVNode("span", null, "已组卷", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(overview.ruleEnabledCnt || 0), 1),
          _cache[24] || (_cache[24] = createElementVNode("span", null, "启用规则", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "zj-btn zj-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, toDisplayString(refreshing.value ? '刷新中' : '刷新'), 9, _hoisted_10),
        createElementVNode("button", {
          class: "zj-btn zj-btn--ghost",
          onClick: _cache[0] || (_cache[0] = $event => (help.open = true))
        }, "组卷规则")
      ])
    ]),
    createElementVNode("nav", _hoisted_11, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(steps.value, (item, i) => {
        return (openBlock(), createElementBlock("button", {
          key: 'st' + i,
          class: normalizeClass(["zj-step", {
          'is-done': i < step.value,
          'is-current': i === step.value,
          'is-locked': i > maxStep.value
        }]),
          onClick: $event => (gotoStep(i))
        }, [
          createElementVNode("span", _hoisted_13, toDisplayString(i < step.value ? '✓' : i + 1), 1),
          createElementVNode("span", _hoisted_14, [
            createElementVNode("b", null, toDisplayString(item.label), 1),
            createElementVNode("small", null, toDisplayString(item.hint), 1)
          ])
        ], 10, _hoisted_12))
      }), 128))
    ]),
    createElementVNode("main", _hoisted_15, [
      (step.value === 0)
        ? (openBlock(), createElementBlock("section", _hoisted_16, [
            createElementVNode("div", _hoisted_17, [
              _cache[26] || (_cache[26] = createElementVNode("h2", null, "第 1 步 · 建卷", -1)),
              createElementVNode("span", {
                class: normalizeClass(["zj-panel__badge", { 'is-warn': step1Missing.value > 0 }])
              }, toDisplayString(step1Missing.value > 0 ? '本步还差 ' + step1Missing.value + ' 项' : '必填项已齐'), 3)
            ]),
            _cache[34] || (_cache[34] = createElementVNode("p", { class: "zj-panel__lead" }, " 卷名与卷编码是整条流程的主键；编码重复会被库侧唯一条件拦住。已有草稿可按编码续填，填写内容随保存落 M08。 ", -1)),
            createElementVNode("div", _hoisted_18, [
              createElementVNode("label", _hoisted_19, [
                _cache[27] || (_cache[27] = createElementVNode("span", { class: "zj-field__label" }, [
                  createTextVNode("试卷名称 "),
                  createElementVNode("i", null, "*")
                ], -1)),
                createVNode(_component_el_input, {
                  modelValue: paper.paperName,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((paper.paperName) = $event)),
                  maxlength: "100",
                  placeholder: "如：【测试】2025-2026 学年第一学期《高等数学（上）》期末考试卷（A 卷）"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("label", _hoisted_20, [
                _cache[28] || (_cache[28] = createElementVNode("span", { class: "zj-field__label" }, [
                  createTextVNode("卷编码 "),
                  createElementVNode("i", null, "*")
                ], -1)),
                createVNode(_component_el_input, {
                  modelValue: paper.paperCode,
                  "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((paper.paperCode) = $event)),
                  maxlength: "50",
                  placeholder: "如：TEST-SJ-P031（字母/数字/短横线）",
                  onBlur: checkCode
                }, null, 8, ["modelValue"]),
                (codeTip.value)
                  ? (openBlock(), createElementBlock("small", {
                      key: 0,
                      class: normalizeClass(["zj-field__tip", { 'is-bad': codeBad.value }])
                    }, toDisplayString(codeTip.value), 3))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("label", _hoisted_21, [
                _cache[29] || (_cache[29] = createElementVNode("span", { class: "zj-field__label" }, [
                  createTextVNode("适用课程 "),
                  createElementVNode("i", null, "*")
                ], -1)),
                createVNode(_component_el_select, {
                  modelValue: paper.courseId,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((paper.courseId) = $event)),
                  filterable: "",
                  clearable: "",
                  placeholder: "选一门课程",
                  loading: courseState.value === 'loading'
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(courses.value, (c) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: 'c' + c.courseId,
                        label: c.courseName + '（' + c.courseCode + '）',
                        value: c.courseId
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "loading"])
              ]),
              createElementVNode("label", _hoisted_22, [
                _cache[30] || (_cache[30] = createElementVNode("span", { class: "zj-field__label" }, [
                  createTextVNode("组卷方式 "),
                  createElementVNode("i", null, "*")
                ], -1)),
                createElementVNode("div", _hoisted_23, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(modes, (mode) => {
                    return createElementVNode("button", {
                      key: mode,
                      class: normalizeClass(["zj-seg", { 'is-on': paper.composeMode === mode }]),
                      onClick: $event => (paper.composeMode = mode)
                    }, toDisplayString(mode), 11, _hoisted_24)
                  }), 64))
                ])
              ]),
              createElementVNode("label", _hoisted_25, [
                _cache[31] || (_cache[31] = createElementVNode("span", { class: "zj-field__label" }, [
                  createTextVNode("试卷总分 "),
                  createElementVNode("i", null, "*")
                ], -1)),
                createVNode(_component_el_input_number, {
                  modelValue: paper.totalScore,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((paper.totalScore) = $event)),
                  min: 1,
                  max: 300,
                  step: 10,
                  "controls-position": "right"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("label", _hoisted_26, [
                _cache[32] || (_cache[32] = createElementVNode("span", { class: "zj-field__label" }, [
                  createTextVNode("及格线 "),
                  createElementVNode("i", null, "*")
                ], -1)),
                createVNode(_component_el_input_number, {
                  modelValue: paper.passScore,
                  "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((paper.passScore) = $event)),
                  min: 1,
                  max: 300,
                  step: 5,
                  "controls-position": "right"
                }, null, 8, ["modelValue"])
              ]),
              createElementVNode("label", _hoisted_27, [
                _cache[33] || (_cache[33] = createElementVNode("span", { class: "zj-field__label" }, "备注", -1)),
                createVNode(_component_el_input, {
                  modelValue: paper.paperRemark,
                  "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((paper.paperRemark) = $event)),
                  type: "textarea",
                  rows: 2,
                  maxlength: "200",
                  placeholder: "给教研组看的组卷说明（可空）"
                }, null, 8, ["modelValue"])
              ])
            ]),
            createElementVNode("div", _hoisted_28, [
              createElementVNode("button", {
                class: "zj-btn",
                onClick: openDrafts
              }, "按编码续填"),
              createElementVNode("button", {
                class: "zj-btn",
                disabled: step1Busy.value,
                onClick: _cache[7] || (_cache[7] = $event => (saveStep1(true)))
              }, toDisplayString(step1Busy.value ? '保存中…' : '保存草稿'), 9, _hoisted_29),
              createElementVNode("button", {
                class: "zj-btn zj-btn--primary",
                disabled: step1Busy.value,
                onClick: nextFromStep1
              }, " 下一步：定口径 ", 8, _hoisted_30)
            ])
          ]))
        : (step.value === 1)
          ? (openBlock(), createElementBlock("section", _hoisted_31, [
              createElementVNode("div", _hoisted_32, [
                _cache[35] || (_cache[35] = createElementVNode("h2", null, "第 2 步 · 定口径", -1)),
                createElementVNode("span", _hoisted_33, toDisplayString(paper.composeMode === '规则抽题' ? '规则抽题' : '手工编排'), 1)
              ]),
              (paper.composeMode === '手工编排')
                ? (openBlock(), createElementBlock("div", _hoisted_34, [...(_cache[36] || (_cache[36] = [
                    createElementVNode("strong", null, "本步不适用", -1),
                    createElementVNode("p", null, "组卷方式为「手工编排」时不选抽题规则，第 2 步整段折叠；卷面四段在第 3 步逐段填分值。", -1),
                    createElementVNode("p", { class: "zj-inapplicable__note" }, "分支只看组卷方式，不看已挂的规则条数（造数里两类卷都挂了 1 条规则关系）。", -1)
                  ]))]))
                : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                    createElementVNode("div", _hoisted_35, [
                      createElementVNode("div", _hoisted_36, [
                        _cache[37] || (_cache[37] = createElementVNode("span", null, "试卷总分", -1)),
                        createElementVNode("b", null, toDisplayString(fmtScore(paper.totalScore)), 1)
                      ]),
                      createElementVNode("div", _hoisted_37, [
                        _cache[38] || (_cache[38] = createElementVNode("span", null, "规则小计（抽题数量 × 每题分值）", -1)),
                        createElementVNode("b", null, toDisplayString(fmtScore(ruleSubtotal.value)), 1)
                      ]),
                      createElementVNode("div", {
                        class: normalizeClass(["zj-triple__item", diffClass(ruleDiff.value)])
                      }, [
                        _cache[39] || (_cache[39] = createElementVNode("span", null, "差额（总分 − 小计）", -1)),
                        createElementVNode("b", null, toDisplayString(fmtDiff(ruleDiff.value)), 1)
                      ], 2),
                      createElementVNode("div", _hoisted_38, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: ruleBarWidth.value })
                        }, null, 4)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_39, [
                      createVNode(_component_el_input, {
                        modelValue: ruleKeyword.value,
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((ruleKeyword).value = $event)),
                        size: "small",
                        clearable: "",
                        placeholder: "规则名称",
                        class: "zj-toolbar__search",
                        onKeyup: withKeys(searchRules, ["enter"]),
                        onClear: searchRules
                      }, null, 8, ["modelValue"]),
                      createElementVNode("button", {
                        class: "zj-btn zj-btn--sm",
                        onClick: searchRules
                      }, "检索"),
                      createElementVNode("div", _hoisted_40, [
                        _cache[40] || (_cache[40] = createTextVNode(" 已选规则：", -1)),
                        createElementVNode("b", null, toDisplayString(paper.ruleName || '未选'), 1),
                        (paper.ruleId)
                          ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              class: "zj-link",
                              onClick: clearRule
                            }, "清除选择"))
                          : createCommentVNode("", true)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_41, [
                      _cache[42] || (_cache[42] = createElementVNode("div", { class: "zj-table__head" }, [
                        createElementVNode("span"),
                        createElementVNode("span", null, "规则名称"),
                        createElementVNode("span", null, "题型"),
                        createElementVNode("span", null, "难度"),
                        createElementVNode("span", null, "抽题数量"),
                        createElementVNode("span", null, "每题分值"),
                        createElementVNode("span", null, "规则小计"),
                        createElementVNode("span", null, "状态")
                      ], -1)),
                      (ruleState.value === 'loading')
                        ? (openBlock(), createElementBlock("div", _hoisted_42, "加载中…"))
                        : (ruleState.value === 'error')
                          ? (openBlock(), createElementBlock("div", _hoisted_43, [
                              createTextVNode(" 规则加载失败：" + toDisplayString(ruleError.value) + " ", 1),
                              createElementVNode("button", {
                                class: "zj-btn zj-btn--sm",
                                onClick: loadRules
                              }, "重试")
                            ]))
                          : (!rules.value.length)
                            ? (openBlock(), createElementBlock("div", _hoisted_44, [
                                _cache[41] || (_cache[41] = createTextVNode(" 没有启用规则 ", -1)),
                                createElementVNode("button", {
                                  class: "zj-btn zj-btn--sm",
                                  onClick: clearRuleKeyword
                                }, "清除关键字")
                              ]))
                            : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(rules.value, (r) => {
                                return (openBlock(), createElementBlock("div", {
                                  key: 'r' + r.ruleId,
                                  class: normalizeClass(["zj-table__row zj-rule", { 'is-on': String(paper.ruleId) === String(r.ruleId) }]),
                                  onClick: $event => (pickRule(r))
                                }, [
                                  createElementVNode("span", {
                                    class: normalizeClass(["zj-radio", { 'is-on': String(paper.ruleId) === String(r.ruleId) }])
                                  }, null, 2),
                                  createElementVNode("span", {
                                    class: "zj-ellipsis",
                                    title: r.ruleName
                                  }, toDisplayString(r.ruleName), 9, _hoisted_46),
                                  createElementVNode("span", null, toDisplayString(r.typeName || '—'), 1),
                                  createElementVNode("span", null, toDisplayString(r.difficulty || '—'), 1),
                                  createElementVNode("span", null, toDisplayString(r.questionCount), 1),
                                  createElementVNode("span", null, toDisplayString(fmtScore(r.perScore)), 1),
                                  createElementVNode("span", _hoisted_47, toDisplayString(fmtScore(r.ruleSubtotal)), 1),
                                  createElementVNode("span", _hoisted_48, toDisplayString(r.ruleStatus), 1)
                                ], 10, _hoisted_45))
                              }), 128))
                    ]),
                    createElementVNode("div", _hoisted_49, [
                      createVNode(_component_el_pagination, {
                        small: "",
                        layout: "total, prev, pager, next",
                        total: ruleTotal.value,
                        "page-size": rulePageSize,
                        "current-page": rulePage.value,
                        onCurrentChange: onRulePage
                      }, null, 8, ["total", "current-page"])
                    ])
                  ], 64)),
              createElementVNode("div", _hoisted_50, [
                createElementVNode("button", {
                  class: "zj-btn",
                  onClick: _cache[9] || (_cache[9] = $event => (step.value = 0))
                }, "上一步"),
                createElementVNode("button", {
                  class: "zj-btn zj-btn--primary",
                  disabled: step2Busy.value,
                  onClick: saveStep2
                }, toDisplayString(step2Busy.value ? '保存中…' : '下一步：排卷面'), 9, _hoisted_51)
              ])
            ]))
          : (step.value === 2)
            ? (openBlock(), createElementBlock("section", _hoisted_52, [
                createElementVNode("div", _hoisted_53, [
                  _cache[43] || (_cache[43] = createElementVNode("h2", null, "第 3 步 · 排卷面", -1)),
                  createElementVNode("span", _hoisted_54, toDisplayString(sections.value.length) + " 段 / " + toDisplayString(questionTotal.value) + " 题", 1)
                ]),
                createElementVNode("div", _hoisted_55, [
                  createElementVNode("div", _hoisted_56, [
                    _cache[44] || (_cache[44] = createElementVNode("span", null, "试卷总分", -1)),
                    createElementVNode("b", null, toDisplayString(fmtScore(paper.totalScore)), 1)
                  ]),
                  createElementVNode("div", _hoisted_57, [
                    _cache[45] || (_cache[45] = createElementVNode("span", null, "四段大题合计", -1)),
                    createElementVNode("b", null, toDisplayString(fmtScore(sectionSum.value)), 1)
                  ]),
                  createElementVNode("div", {
                    class: normalizeClass(["zj-triple__item", diffClass(sectionDiff.value)])
                  }, [
                    _cache[46] || (_cache[46] = createElementVNode("span", null, "差额（总分 − 合计）", -1)),
                    createElementVNode("b", null, toDisplayString(fmtDiff(sectionDiff.value)), 1)
                  ], 2),
                  createElementVNode("div", _hoisted_58, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: sectionBarWidth.value })
                    }, null, 4)
                  ])
                ]),
                createElementVNode("div", _hoisted_59, [
                  _cache[47] || (_cache[47] = createElementVNode("h3", null, "卷面大题", -1)),
                  createElementVNode("div", _hoisted_60, [
                    createElementVNode("button", {
                      class: "zj-btn zj-btn--sm",
                      onClick: openAddSection
                    }, "新增大题"),
                    createElementVNode("button", {
                      class: "zj-btn zj-btn--sm",
                      disabled: !currentSection.value,
                      onClick: openEditSection
                    }, "编辑大题", 8, _hoisted_61),
                    createElementVNode("button", {
                      class: "zj-btn zj-btn--sm zj-btn--danger",
                      disabled: !currentSection.value,
                      onClick: askRemoveSection
                    }, " 移出卷面 ", 8, _hoisted_62)
                  ])
                ]),
                createElementVNode("div", _hoisted_63, [
                  _cache[49] || (_cache[49] = createElementVNode("div", { class: "zj-table__head" }, [
                    createElementVNode("span", null, "序号"),
                    createElementVNode("span", null, "大题类型"),
                    createElementVNode("span", null, "大题标题"),
                    createElementVNode("span", null, "大题分值"),
                    createElementVNode("span", null, "题数"),
                    createElementVNode("span", null, "单题合计"),
                    createElementVNode("span", null, "排序号")
                  ], -1)),
                  (sectionState.value === 'loading')
                    ? (openBlock(), createElementBlock("div", _hoisted_64, "加载中…"))
                    : (sectionState.value === 'error')
                      ? (openBlock(), createElementBlock("div", _hoisted_65, [
                          createTextVNode(" 大题加载失败：" + toDisplayString(sectionError.value) + " ", 1),
                          createElementVNode("button", {
                            class: "zj-btn zj-btn--sm",
                            onClick: loadSections
                          }, "重试")
                        ]))
                      : (!sections.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_66, [
                            _cache[48] || (_cache[48] = createTextVNode(" 这一卷还没有大题 ", -1)),
                            createElementVNode("button", {
                              class: "zj-btn zj-btn--sm",
                              onClick: openAddSection
                            }, "新增大题")
                          ]))
                        : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(sections.value, (s) => {
                            return (openBlock(), createElementBlock("div", {
                              key: 's' + s.sectionId,
                              class: normalizeClass(["zj-table__row zj-secrow", { 'is-on': String(currentSectionId.value) === String(s.sectionId) }]),
                              onClick: $event => (selectSection(s))
                            }, [
                              createElementVNode("span", _hoisted_68, toDisplayString(s.sectionNo), 1),
                              createElementVNode("span", null, [
                                createElementVNode("span", _hoisted_69, toDisplayString(s.typeName || '—'), 1)
                              ]),
                              createElementVNode("span", {
                                class: "zj-ellipsis",
                                title: s.sectionTitle
                              }, toDisplayString(s.sectionTitle || '—'), 9, _hoisted_70),
                              createElementVNode("span", _hoisted_71, toDisplayString(fmtScore(s.sectionScore)), 1),
                              createElementVNode("span", null, toDisplayString(s.questionCount), 1),
                              createElementVNode("span", null, toDisplayString(fmtScore(s.questionScoreSum)), 1),
                              createElementVNode("span", null, toDisplayString(s.sortNo), 1)
                            ], 10, _hoisted_67))
                          }), 128))
                ]),
                createElementVNode("div", _hoisted_72, [
                  createElementVNode("h3", null, [
                    _cache[50] || (_cache[50] = createTextVNode(" 题序 ", -1)),
                    (currentSection.value)
                      ? (openBlock(), createElementBlock("small", _hoisted_73, "· 第 " + toDisplayString(currentSection.value.sectionNo) + " 段 " + toDisplayString(currentSection.value.typeName), 1))
                      : createCommentVNode("", true),
                    (dupCount.value > 0)
                      ? (openBlock(), createElementBlock("small", _hoisted_74, "重号 " + toDisplayString(dupCount.value) + " 处", 1))
                      : createCommentVNode("", true)
                  ]),
                  createElementVNode("div", _hoisted_75, [
                    createElementVNode("button", {
                      class: "zj-btn zj-btn--sm",
                      disabled: !currentSection.value,
                      onClick: openAddQuestion
                    }, "补题", 8, _hoisted_76)
                  ])
                ]),
                createElementVNode("div", _hoisted_77, [
                  _cache[52] || (_cache[52] = createElementVNode("div", { class: "zj-table__head" }, [
                    createElementVNode("span", null, "题序"),
                    createElementVNode("span", null, "题库编码"),
                    createElementVNode("span", null, "题型"),
                    createElementVNode("span", null, "单题分值"),
                    createElementVNode("span", null, "必答"),
                    createElementVNode("span", null, "操作")
                  ], -1)),
                  (!currentSection.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_78, "先点上方一个大题"))
                    : (qState.value === 'loading')
                      ? (openBlock(), createElementBlock("div", _hoisted_79, "加载中…"))
                      : (qState.value === 'error')
                        ? (openBlock(), createElementBlock("div", _hoisted_80, [
                            createTextVNode(" 题序加载失败：" + toDisplayString(qError.value) + " ", 1),
                            createElementVNode("button", {
                              class: "zj-btn zj-btn--sm",
                              onClick: loadQuestions
                            }, "重试")
                          ]))
                        : (!questions.value.length)
                          ? (openBlock(), createElementBlock("div", _hoisted_81, [
                              _cache[51] || (_cache[51] = createTextVNode(" 本段还没有题序 ", -1)),
                              createElementVNode("button", {
                                class: "zj-btn zj-btn--sm",
                                onClick: openAddQuestion
                              }, "补题")
                            ]))
                          : (openBlock(true), createElementBlock(Fragment, { key: 4 }, renderList(questions.value, (q) => {
                              return (openBlock(), createElementBlock("div", {
                                key: 'q' + q.questionRowId,
                                class: normalizeClass(["zj-table__row zj-qrow", { 'is-bad': scoreBad(q) }])
                              }, [
                                createElementVNode("span", null, [
                                  createVNode(_component_el_input_number, {
                                    modelValue: q.questionNo,
                                    "onUpdate:modelValue": $event => ((q.questionNo) = $event),
                                    min: 1,
                                    max: 99,
                                    size: "small",
                                    "controls-position": "right",
                                    class: "zj-num",
                                    onChange: $event => (commitQuestion(q))
                                  }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                ]),
                                createElementVNode("span", _hoisted_82, toDisplayString(q.questionCode || '—'), 1),
                                createElementVNode("span", null, toDisplayString(q.typeName || '—'), 1),
                                createElementVNode("span", null, [
                                  createVNode(_component_el_input_number, {
                                    modelValue: q.questionScore,
                                    "onUpdate:modelValue": $event => ((q.questionScore) = $event),
                                    min: 0.5,
                                    max: 200,
                                    step: 0.5,
                                    precision: 1,
                                    size: "small",
                                    "controls-position": "right",
                                    class: "zj-num",
                                    onChange: $event => (commitQuestion(q))
                                  }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                ]),
                                createElementVNode("span", null, [
                                  createVNode(_component_el_switch, {
                                    modelValue: q.requiredFlag,
                                    "onUpdate:modelValue": $event => ((q.requiredFlag) = $event),
                                    "active-value": "1",
                                    "inactive-value": "0",
                                    size: "small",
                                    onChange: $event => (commitQuestion(q))
                                  }, null, 8, ["modelValue", "onUpdate:modelValue", "onChange"])
                                ]),
                                createElementVNode("span", null, [
                                  createElementVNode("button", {
                                    class: "zj-link zj-link--danger",
                                    onClick: $event => (askRemoveQuestion(q))
                                  }, "移除", 8, _hoisted_83)
                                ])
                              ], 2))
                            }), 128))
                ]),
                (currentSection.value)
                  ? (openBlock(), createElementBlock("p", _hoisted_84, " 本段单题合计 " + toDisplayString(fmtScore(currentSection.value.questionScoreSum)) + " / 大题分值 " + toDisplayString(fmtScore(currentSection.value.sectionScore)) + "； 超大题分值或出现重号时整行标红，改完即时重算。 ", 1))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_85, [
                  createElementVNode("button", {
                    class: "zj-btn",
                    onClick: _cache[10] || (_cache[10] = $event => (step.value = 1))
                  }, "上一步"),
                  createElementVNode("button", {
                    class: "zj-btn zj-btn--primary",
                    disabled: step3Busy.value,
                    onClick: nextFromStep3
                  }, toDisplayString(step3Busy.value ? '校验中…' : '下一步：校验放行'), 9, _hoisted_86)
                ])
              ]))
            : (openBlock(), createElementBlock("section", _hoisted_87, [
                createElementVNode("div", _hoisted_88, [
                  _cache[53] || (_cache[53] = createElementVNode("h2", null, "第 4 步 · 校验放行", -1)),
                  createElementVNode("span", {
                    class: normalizeClass(["zj-panel__badge", checkState.value === 'ready' ? (failChecks.value.length ? 'is-warn' : 'is-ok') : ''])
                  }, toDisplayString(checkSummary.value), 3)
                ]),
                (checkState.value === 'loading')
                  ? (openBlock(), createElementBlock("div", _hoisted_89, "正在校验…"))
                  : (checkState.value === 'error')
                    ? (openBlock(), createElementBlock("div", _hoisted_90, [
                        createTextVNode(" 校验失败：" + toDisplayString(checkError.value) + " ", 1),
                        createElementVNode("button", {
                          class: "zj-btn zj-btn--sm",
                          onClick: loadCheck
                        }, "重试")
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                        createElementVNode("ul", _hoisted_91, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(checks.value, (c) => {
                            return (openBlock(), createElementBlock("li", {
                              key: 'ck' + c.stepNo,
                              class: normalizeClass(["zj-check", c.passFlag === '1' || c.passFlag === 1 ? 'is-pass' : 'is-fail'])
                            }, [
                              createElementVNode("span", _hoisted_92, toDisplayString(c.passFlag === '1' || c.passFlag === 1 ? '✓' : '✕'), 1),
                              createElementVNode("span", _hoisted_93, toDisplayString(c.ruleName), 1),
                              createElementVNode("span", _hoisted_94, toDisplayString(c.detail), 1),
                              (!(c.passFlag === '1' || c.passFlag === 1))
                                ? (openBlock(), createElementBlock("button", {
                                    key: 0,
                                    class: "zj-link",
                                    onClick: $event => (goFix(c))
                                  }, " 去第 " + toDisplayString(c.stepNo <= 2 ? 1 : (c.stepNo === 6 ? 2 : 3)) + " 步处理 ", 9, _hoisted_95))
                                : createCommentVNode("", true)
                            ], 2))
                          }), 128))
                        ]),
                        createElementVNode("div", _hoisted_96, [
                          createElementVNode("div", _hoisted_97, [
                            createElementVNode("strong", null, toDisplayString(released.value ? '本卷已组卷' : (failChecks.value.length ? '还有 ' + failChecks.value.length + ' 条未通过' : '6 条校验全部通过')), 1),
                            createElementVNode("span", null, toDisplayString(released.value ? '试卷状态已由草稿改为已组卷，试卷列表可见。' : '放行把 M08 的 paper_status 由草稿改为已组卷，改后不再回到草稿。'), 1)
                          ]),
                          createElementVNode("div", _hoisted_98, [
                            createElementVNode("button", {
                              class: "zj-btn",
                              disabled: released.value,
                              onClick: loadCheck
                            }, "重新校验", 8, _hoisted_99),
                            createElementVNode("button", {
                              class: "zj-btn zj-btn--primary",
                              disabled: !canRelease.value || releaseBusy.value,
                              onClick: askRelease
                            }, toDisplayString(releaseBusy.value ? '写入中…' : '校验通过并置为已组卷'), 9, _hoisted_100)
                          ])
                        ]),
                        (released.value)
                          ? (openBlock(), createElementBlock("p", _hoisted_101, [
                              _cache[54] || (_cache[54] = createTextVNode(" 定稿后可继续新建下一卷，或到试卷列表按编码回看四步摘要。 ", -1)),
                              createElementVNode("button", {
                                class: "zj-link",
                                onClick: resetAll
                              }, "继续新建下一卷")
                            ]))
                          : createCommentVNode("", true)
                      ], 64)),
                createElementVNode("div", _hoisted_102, [
                  createElementVNode("button", {
                    class: "zj-btn",
                    disabled: released.value,
                    onClick: _cache[11] || (_cache[11] = $event => (step.value = 2))
                  }, "上一步", 8, _hoisted_103)
                ])
              ]))
    ]),
    createElementVNode("footer", _hoisted_104, [
      createElementVNode("div", _hoisted_105, [
        createElementVNode("span", _hoisted_106, [
          _cache[55] || (_cache[55] = createElementVNode("i", null, "卷名", -1)),
          createTextVNode(toDisplayString(paper.paperName || '尚未保存'), 1)
        ]),
        createElementVNode("span", _hoisted_107, [
          _cache[56] || (_cache[56] = createElementVNode("i", null, "编码", -1)),
          createTextVNode(toDisplayString(paper.paperCode || '—'), 1)
        ]),
        createElementVNode("span", _hoisted_108, [
          _cache[57] || (_cache[57] = createElementVNode("i", null, "方式", -1)),
          createTextVNode(toDisplayString(paper.composeMode || '—'), 1)
        ]),
        createElementVNode("span", _hoisted_109, [
          _cache[58] || (_cache[58] = createElementVNode("i", null, "总分", -1)),
          createTextVNode(toDisplayString(fmtScore(paper.totalScore)), 1)
        ]),
        createElementVNode("span", _hoisted_110, [
          _cache[59] || (_cache[59] = createElementVNode("i", null, "规则", -1)),
          createTextVNode(toDisplayString(paper.composeMode === '手工编排' ? '不适用' : (paper.ruleName || '未选')), 1)
        ]),
        createElementVNode("span", _hoisted_111, [
          _cache[60] || (_cache[60] = createElementVNode("i", null, "大题", -1)),
          createTextVNode(toDisplayString(sections.value.length) + " 段", 1)
        ]),
        createElementVNode("span", _hoisted_112, [
          _cache[61] || (_cache[61] = createElementVNode("i", null, "题序", -1)),
          createTextVNode(toDisplayString(questionTotal.value) + " 条", 1)
        ]),
        (released.value)
          ? (openBlock(), createElementBlock("span", _hoisted_113, [...(_cache[62] || (_cache[62] = [
              createElementVNode("i", null, "状态", -1),
              createTextVNode("已组卷", -1)
            ]))]))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_114, [
        createElementVNode("button", {
          class: "zj-btn",
          disabled: step.value === 0,
          onClick: _cache[12] || (_cache[12] = $event => (step.value = Math.max(0, step.value - 1)))
        }, "上一步", 8, _hoisted_115),
        (step.value < 3)
          ? (openBlock(), createElementBlock("button", {
              key: 0,
              class: "zj-btn zj-btn--primary",
              disabled: nextBusy.value,
              onClick: goNext
            }, toDisplayString(nextBusy.value ? '处理中…' : '下一步'), 9, _hoisted_116))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: draft.open,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((draft.open) = $event)),
      title: "按编码续填（草稿卷）",
      size: "60%",
      "with-header": true
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_117, [
          createElementVNode("div", _hoisted_118, [
            createVNode(_component_el_input, {
              modelValue: draft.keyword,
              "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((draft.keyword) = $event)),
              size: "small",
              clearable: "",
              placeholder: "卷名 / 卷编码",
              class: "zj-toolbar__search",
              onKeyup: withKeys(loadDrafts, ["enter"]),
              onClear: loadDrafts
            }, null, 8, ["modelValue"]),
            createElementVNode("button", {
              class: "zj-btn zj-btn--sm",
              onClick: loadDrafts
            }, "检索"),
            _cache[63] || (_cache[63] = createElementVNode("span", { class: "zj-hint" }, "只列草稿卷；点一行回填到第 1 步。", -1))
          ]),
          createElementVNode("div", _hoisted_119, [
            _cache[65] || (_cache[65] = createElementVNode("div", { class: "zj-table__head" }, [
              createElementVNode("span", null, "卷名"),
              createElementVNode("span", null, "卷编码"),
              createElementVNode("span", null, "组卷方式"),
              createElementVNode("span", null, "总分"),
              createElementVNode("span", null, "大题数"),
              createElementVNode("span", null, "创建时间")
            ], -1)),
            (draft.state === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_120, "加载中…"))
              : (draft.state === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_121, [
                    createTextVNode(" 草稿加载失败：" + toDisplayString(draft.error) + " ", 1),
                    createElementVNode("button", {
                      class: "zj-btn zj-btn--sm",
                      onClick: loadDrafts
                    }, "重试")
                  ]))
                : (!draft.rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_122, [
                      _cache[64] || (_cache[64] = createTextVNode(" 还没有草稿卷 ", -1)),
                      createElementVNode("button", {
                        class: "zj-btn zj-btn--sm",
                        onClick: _cache[14] || (_cache[14] = $event => (draft.open = false))
                      }, "关闭并新建第一卷")
                    ]))
                  : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(draft.rows, (d) => {
                      return (openBlock(), createElementBlock("div", {
                        key: 'd' + d.paperId,
                        class: "zj-table__row zj-draftrow",
                        onClick: $event => (resumePaper(d))
                      }, [
                        createElementVNode("span", {
                          class: "zj-ellipsis",
                          title: d.paperName
                        }, toDisplayString(d.paperName), 9, _hoisted_124),
                        createElementVNode("span", null, toDisplayString(d.paperCode), 1),
                        createElementVNode("span", null, toDisplayString(d.composeMode), 1),
                        createElementVNode("span", null, toDisplayString(fmtScore(d.totalScore)), 1),
                        createElementVNode("span", null, toDisplayString(d.sectionCount), 1),
                        createElementVNode("span", null, toDisplayString(d.createTime), 1)
                      ], 8, _hoisted_123))
                    }), 128))
          ]),
          createElementVNode("div", _hoisted_125, [
            createVNode(_component_el_pagination, {
              small: "",
              layout: "total, prev, pager, next",
              total: draft.total,
              "page-size": draft.pageSize,
              "current-page": draft.page,
              onCurrentChange: onDraftPage
            }, null, 8, ["total", "page-size", "current-page"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: sectionForm.open,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((sectionForm.open) = $event)),
      title: sectionForm.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[66] || (_cache[66] = createElementVNode("p", { class: "zj-dialog__tip" }, " 大题的新增与编辑都走平台生成的试卷大题表单页：字段、字典翻译、必填校验与权限由生成页负责； 新增保存成功后本页把新大题挂到当前试卷的卷面。 ", -1)),
        (sectionForm.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: sectionForm.path,
              mode: sectionForm.mode,
              id: sectionForm.id,
              onSuccess: onSectionSuccess,
              onSwitchMode: onFormSwitch
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: questionForm.open,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((questionForm.open) = $event)),
      title: questionForm.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[67] || (_cache[67] = createElementVNode("p", { class: "zj-dialog__tip" }, " 补题走平台生成的大题试题表单页，选定试题后保存；本页随后把新题序行挂到当前大题，并刷新题数与本段单题合计。 ", -1)),
        (questionForm.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: questionForm.path,
              mode: questionForm.mode,
              id: questionForm.id,
              onSuccess: onQuestionSuccess,
              onSwitchMode: onFormSwitch
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: confirm.open,
      "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((confirm.open) = $event)),
      title: confirm.title,
      width: "520px",
      "align-center": "",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zj-btn",
          disabled: confirm.busy,
          onClick: _cache[18] || (_cache[18] = $event => (confirm.open = false))
        }, "取消", 8, _hoisted_129),
        createElementVNode("button", {
          class: normalizeClass(["zj-btn", confirm.danger ? 'zj-btn--danger' : 'zj-btn--primary']),
          disabled: confirm.busy,
          onClick: runConfirm
        }, toDisplayString(confirm.busy ? '执行中…' : '确认执行'), 11, _hoisted_130)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_126, [
          createElementVNode("p", _hoisted_127, toDisplayString(confirm.lead), 1),
          createElementVNode("ul", _hoisted_128, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(confirm.lines, (line, i) => {
              return (openBlock(), createElementBlock("li", {
                key: 'cl' + i
              }, toDisplayString(line), 1))
            }), 128))
          ]),
          _cache[68] || (_cache[68] = createElementVNode("p", { class: "zj-confirm__warn" }, "确认后立即写库或改关系，完成后会重新读取本卷数据。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: help.open,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((help.open) = $event)),
      title: "组卷规则",
      width: "560px",
      "align-center": "",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        _cache[69] || (_cache[69] = createElementVNode("p", { class: "zj-help__lead" }, "放行前逐条校验，任一条不通过都会停在第四步，按钮不可点。", -1)),
        createElementVNode("ul", _hoisted_131, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(help.lines, (line, i) => {
            return (openBlock(), createElementBlock("li", {
              key: 'hl' + i
            }, toDisplayString(line), 1))
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-43c01630"]]);

export { Page, Page as default };
