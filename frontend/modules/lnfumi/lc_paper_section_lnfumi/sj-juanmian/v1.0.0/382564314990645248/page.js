const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, withKeys, Fragment, renderList, normalizeClass, withCtx, withModifiers, createTextVNode, normalizeStyle, createCommentVNode, createBlock  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "jm-page",
  "data-page-archetype": "A3"
};
const _hoisted_2 = { class: "jm-hero" };
const _hoisted_3 = { class: "jm-hero__stats" };
const _hoisted_4 = { class: "jm-stat" };
const _hoisted_5 = { class: "jm-stat jm-stat--warn" };
const _hoisted_6 = { class: "jm-stat" };
const _hoisted_7 = { class: "jm-stat" };
const _hoisted_8 = { class: "jm-stat jm-stat--ok" };
const _hoisted_9 = { class: "jm-hero__meta" };
const _hoisted_10 = { class: "jm-hero__time" };
const _hoisted_11 = ["disabled"];
const _hoisted_12 = { class: "jm-body" };
const _hoisted_13 = { class: "jm-left" };
const _hoisted_14 = { class: "jm-left__filters" };
const _hoisted_15 = { class: "jm-segs" };
const _hoisted_16 = ["onClick"];
const _hoisted_17 = {
  key: 1,
  class: "jm-error"
};
const _hoisted_18 = {
  key: 2,
  class: "jm-empty"
};
const _hoisted_19 = ["aria-label", "onClick", "onKeydown"];
const _hoisted_20 = { class: "jm-card__top" };
const _hoisted_21 = ["title"];
const _hoisted_22 = { class: "jm-card__meta" };
const _hoisted_23 = ["title"];
const _hoisted_24 = { class: "jm-card__foot" };
const _hoisted_25 = { class: "jm-left__pager" };
const _hoisted_26 = { class: "jm-right" };
const _hoisted_27 = { class: "jm-paperhead" };
const _hoisted_28 = {
  key: 0,
  class: "jm-empty jm-empty--inline"
};
const _hoisted_29 = { class: "jm-paperhead__main" };
const _hoisted_30 = ["title"];
const _hoisted_31 = { class: "jm-paperhead__sub" };
const _hoisted_32 = { class: "jm-triple" };
const _hoisted_33 = { class: "jm-triple__cell" };
const _hoisted_34 = { class: "jm-triple__cell" };
const _hoisted_35 = { class: "jm-triple__cell" };
const _hoisted_36 = { class: "jm-progress" };
const _hoisted_37 = { class: "jm-progress__row" };
const _hoisted_38 = { class: "jm-progress__track" };
const _hoisted_39 = { class: "jm-progress__row" };
const _hoisted_40 = { class: "jm-progress__track" };
const _hoisted_41 = { class: "jm-progress__row" };
const _hoisted_42 = { class: "jm-progress__track" };
const _hoisted_43 = { class: "jm-panel jm-sections" };
const _hoisted_44 = { class: "jm-panel__head" };
const _hoisted_45 = { class: "jm-count" };
const _hoisted_46 = { class: "jm-panel__acts" };
const _hoisted_47 = ["disabled"];
const _hoisted_48 = { class: "jm-panel__body" };
const _hoisted_49 = {
  key: 1,
  class: "jm-error"
};
const _hoisted_50 = {
  key: 2,
  class: "jm-empty"
};
const _hoisted_51 = { class: "jm-empty__title" };
const _hoisted_52 = ["disabled"];
const _hoisted_53 = ["onDragover", "onDrop", "onClick"];
const _hoisted_54 = ["onDragstart"];
const _hoisted_55 = { class: "jm-secrow__no" };
const _hoisted_56 = { class: "jm-secrow__type" };
const _hoisted_57 = ["title"];
const _hoisted_58 = { class: "jm-secrow__score" };
const _hoisted_59 = { class: "jm-secrow__q" };
const _hoisted_60 = { class: "jm-secrow__acts" };
const _hoisted_61 = ["disabled", "onClick"];
const _hoisted_62 = ["disabled", "onClick"];
const _hoisted_63 = ["onClick"];
const _hoisted_64 = ["onClick"];
const _hoisted_65 = { class: "jm-panel jm-questions" };
const _hoisted_66 = { class: "jm-panel__head" };
const _hoisted_67 = { class: "jm-count" };
const _hoisted_68 = {
  key: 0,
  class: "jm-flag"
};
const _hoisted_69 = { class: "jm-panel__acts" };
const _hoisted_70 = ["disabled"];
const _hoisted_71 = ["disabled"];
const _hoisted_72 = { class: "jm-qtable" };
const _hoisted_73 = {
  key: 1,
  class: "jm-error jm-error--inline"
};
const _hoisted_74 = {
  key: 2,
  class: "jm-empty jm-empty--inline"
};
const _hoisted_75 = {
  key: 3,
  class: "jm-empty jm-empty--inline"
};
const _hoisted_76 = ["onDragover", "onDrop"];
const _hoisted_77 = ["onDragstart"];
const _hoisted_78 = { class: "jm-qrow__no" };
const _hoisted_79 = { class: "jm-qrow__code" };
const _hoisted_80 = { class: "jm-qrow__req" };
const _hoisted_81 = { class: "jm-qrow__acts" };
const _hoisted_82 = ["disabled", "onClick"];
const _hoisted_83 = ["disabled", "onClick"];
const _hoisted_84 = ["onClick"];
const _hoisted_85 = { class: "jm-qtable__foot" };
const _hoisted_86 = { class: "jm-qtable__sum" };
const _hoisted_87 = { class: "jm-drawer" };
const _hoisted_88 = { class: "jm-drawer__filters" };
const _hoisted_89 = {
  key: 1,
  class: "jm-error"
};
const _hoisted_90 = {
  key: 2,
  class: "jm-empty"
};
const _hoisted_91 = ["onClick"];
const _hoisted_92 = { class: "jm-poolrow__check" };
const _hoisted_93 = { class: "jm-poolrow__code" };
const _hoisted_94 = ["title"];
const _hoisted_95 = { class: "jm-poolrow__meta" };
const _hoisted_96 = {
  key: 0,
  class: "jm-poolrow__flag"
};
const _hoisted_97 = { class: "jm-drawer__foot" };
const _hoisted_98 = ["disabled"];
const _hoisted_99 = { class: "jm-confirm" };
const _hoisted_100 = { class: "jm-confirm__lead" };
const _hoisted_101 = { class: "jm-confirm__lines" };
const _hoisted_102 = ["disabled"];
const _hoisted_103 = ["disabled"];
const _hoisted_104 = { class: "jm-help" };
const BIND_URL = '/lowCode/data/relations/bind';
const UNBIND_URL = '/lowCode/data/relations/unbind';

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
  overview: '/api/lc/data-service/sj_jm_overview',
  paperList: '/api/lc/data-service/sj_jm_paper_list',
  paperDetail: '/api/lc/data-service/sj_jm_paper_detail',
  sectionList: '/api/lc/data-service/sj_jm_section_list',
  questionList: '/api/lc/data-service/sj_jm_question_list',
  questionPool: '/api/lc/data-service/sj_jm_question_pool',
  sectionReorder: '/api/lc/data-service/sj_jm_section_reorder',
  questionReorder: '/api/lc/data-service/sj_jm_question_reorder',
  questionScore: '/api/lc/data-service/sj_jm_question_score',
  requiredToggle: '/api/lc/data-service/sj_jm_required_toggle',
  questionAdd: '/api/lc/data-service/sj_jm_question_add',
  questionNew: '/api/lc/data-service/sj_jm_question_new'
};
const FORM_PATH = '/app/' + APP_ID + '/dynamic/lc_paper_section_lnfumi/form';

const statusSegs = [
  { value: '', label: '全部' },
  { value: '草稿', label: '草稿' },
  { value: '已组卷', label: '已组卷' },
  { value: '已发布', label: '已发布' },
  { value: '已归档', label: '已归档' }
];
const typeOptions = ['单选', '多选', '判断', '填空', '简答'];
const scoreOptions = [2, 3, 5, 10, 15];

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

function diffClass(row) {
  const n = num(row && row.diffScore);
  if (Math.abs(n) < 0.001) return 'is-even';
  return n > 0 ? 'is-plus' : 'is-minus';
}

function diffText(value) {
  const n = num(value);
  if (Math.abs(n) < 0.001) return '持平';
  return n > 0 ? '合计低于总分' : '合计高于总分';
}

function shortName(name) {
  const text = String(name || '');
  const trimmed = text.replace(/^【测试】/, '');
  return trimmed.length > 26 ? trimmed.slice(0, 26) + '…' : trimmed;
}

const updatedAt = ref('');
const refreshing = ref(false);

const overview = reactive({
  paperTotal: 0,
  diffPaperCnt: 0,
  sectionTotal: 0,
  questionTotal: 0,
  requiredCnt: 0,
  optionalCnt: 0,
  typeCnt: 0
});

const filters = reactive({ keyword: '', status: '', mode: '' });
const papers = ref([]);
const paperState = ref('loading');
const paperError = ref('');
const paperPage = reactive({ page: 1, perPage: 8, total: 0 });
const cardsRef = ref(null);

const current = reactive({
  paperId: '',
  paperCode: '',
  paperName: '',
  statusName: '',
  composeMode: '',
  totalScore: 0,
  passScore: 0,
  sectionCount: 0,
  sectionSum: 0,
  diffScore: 0,
  questionTotal: 0,
  requiredCnt: 0,
  optionalCnt: 0,
  sectionId: '',
  sectionNo: '',
  sectionScore: 0,
  typeName: ''
});

const sections = ref([]);
const sectionState = ref('idle');
const sectionError = ref('');
const secDrag = reactive({ from: -1, over: -1 });

const questions = ref([]);
const questionState = ref('idle');
const questionError = ref('');
const questionPage = reactive({ page: 1, perPage: 10, total: 0 });
const qDrag = reactive({ from: -1, over: -1 });
const batchScore = ref('');

const drawer = reactive({
  open: false,
  typeName: '',
  keyword: '',
  page: 1,
  perPage: 10,
  total: 0,
  busy: false
});
const pool = ref([]);
const poolState = ref('idle');
const poolError = ref('');
const picked = ref([]);

const formDlg = reactive({ open: false, title: '编辑大题', path: FORM_PATH, mode: 'view', id: '' });

const confirm = reactive({
  open: false,
  title: '',
  lead: '',
  lines: [],
  busy: false,
  kind: '',
  payload: null
});

const help = reactive({
  open: false,
  lines: [
    '一、大题序号（section_no）与排序号（sort_no）由拖动或上移下移写入，同一试卷内为 1~n 连续值。',
    '二、题序（question_no）在大题内为 1~n 连续值；重号会在题序区表头给出角标提示。',
    '三、单题分值取 2 / 3 / 5 / 10 / 15 五档；小题单题分值合计应等于该大题分值。',
    '四、必答开关对应 is_required：1 为必答、0 为选答；切换即时写库。',
    '五、移出大题或题序只解绑关系，试卷大题与大题试题的记录保留，不会被物理删除。',
    '六、从题库补题只列「启用」状态的题，同一题重复挂入会被拦下。'
  ]
});

const sectionTarget = computed(() => 4);
const questionTarget = computed(() => (Number(current.sectionCount) || 0) * 5 || 5);

const sectionPct = computed(() => {
  const target = sectionTarget.value || 1;
  return Math.min(100, Math.round((num(current.sectionCount) / target) * 100));
});
const questionPct = computed(() => {
  const target = questionTarget.value || 1;
  return Math.min(100, Math.round((num(current.questionTotal) / target) * 100));
});
const requiredPct = computed(() => {
  const total = num(current.questionTotal);
  return total ? Math.round((num(current.requiredCnt) / total) * 100) : 0;
});

const questionSum = computed(() => questions.value.reduce((sum, row) => sum + num(row.questionScore), 0));

const sectionGap = computed(() => num(current.sectionScore) - questionSum.value);
const sectionGapText = computed(() => {
  if (!num(current.sectionScore)) return '';
  const gap = sectionGap.value;
  if (Math.abs(gap) < 0.001) return '（与大题分值持平）';
  return '（差 ' + fmtDiff(gap) + ' 分）';
});
const sectionGapClass = computed(() => {
  const gap = sectionGap.value;
  if (Math.abs(gap) < 0.001) return 'is-even';
  return gap > 0 ? 'is-plus' : 'is-minus';
});

const dupCount = computed(() => {
  const seen = {};
  let dup = 0;
  questions.value.forEach((row) => {
    const key = String(row.questionNo);
    if (seen[key]) dup += 1;
    else seen[key] = true;
  });
  return dup;
});

function cardClass(row) {
  return [diffClass(row), row.paperCode === current.paperCode ? 'is-active' : ''];
}

function sectionBars(row) {
  const list = String(row.sectionScores || '')
    .split(',')
    .map((item) => Number(item))
    .filter((n) => Number.isFinite(n) && n > 0);
  if (!list.length) {
    return [{ width: '100%', color: '#E3ECF7' }];
  }
  const max = Math.max.apply(null, list) || 1;
  return list.map((score) => ({
    width: Math.max(8, Math.round((score / max) * 100 / list.length)) + '%',
    color: score >= max * 0.9 ? '#1B5FA8' : '#7FB6E8'
  }));
}

function scoreBad(row) {
  const score = num(row.questionScore);
  if (score <= 0) return true;
  const sectionScore = num(current.sectionScore);
  if (!sectionScore) return false;
  return questionSum.value > sectionScore;
}

async function loadOverview() {
  try {
    const data = await call(SVC.overview, {});
    const row = Array.isArray(data) ? data[0] || {} : data || {};
    Object.keys(overview).forEach((key) => {
      overview[key] = row[key] != null ? row[key] : 0;
    });
  } catch (e) {
    Object.keys(overview).forEach((key) => {
      overview[key] = 0;
    });
  }
}

async function loadPapers(page) {
  paperState.value = 'loading';
  paperError.value = '';
  try {
    const data = await call(SVC.paperList, {
      keyword: filters.keyword,
      statusName: filters.status,
      modeFilter: filters.mode,
      page: page || 1,
      perPage: paperPage.perPage
    });
    const pack = toRows(data);
    papers.value = pack.rows;
    paperPage.total = pack.total;
    paperPage.page = page || 1;
    paperState.value = 'ready';
    if (!current.paperCode && pack.rows.length) selectPaper(pack.rows[0]);
  } catch (e) {
    paperState.value = 'error';
    paperError.value = e.message || '卷卡列表读取失败';
  }
}

function searchPapers() {
  paperPage.page = 1;
  loadPapers(1);
}

function setStatus(value) {
  filters.status = value;
  searchPapers();
}

function clearFilters() {
  filters.keyword = '';
  filters.status = '';
  filters.mode = '';
  searchPapers();
}

function onPaperPage(page) {
  loadPapers(page);
}

function focusCard(index) {
  const list = cardsRef.value;
  if (!list) return;
  const cards = list.querySelectorAll('.jm-card');
  const target = cards[index];
  if (target && target.focus) target.focus();
}

async function selectPaper(row) {
  current.paperCode = row.paperCode;
  current.sectionNo = '';
  sections.value = [];
  questions.value = [];
  questionPage.total = 0;
  await loadPaperDetail();
  await loadSections();
  if (sections.value.length) selectSection(sections.value[0]);
}

async function loadPaperDetail() {
  if (!current.paperCode) return;
  try {
    const data = await call(SVC.paperDetail, { paperCode: current.paperCode });
    const row = Array.isArray(data) ? data[0] || {} : data || {};
    current.paperId = row.paperId ? String(row.paperId) : current.paperId;
    current.paperName = row.paperName || current.paperName;
    current.statusName = row.statusName || '';
    current.composeMode = row.composeMode || '';
    current.totalScore = row.totalScore != null ? row.totalScore : 0;
    current.passScore = row.passScore != null ? row.passScore : 0;
    current.sectionCount = row.sectionCount != null ? row.sectionCount : 0;
    current.sectionSum = row.sectionSum != null ? row.sectionSum : 0;
    current.diffScore = row.diffScore != null ? row.diffScore : 0;
    current.questionTotal = row.questionTotal != null ? row.questionTotal : 0;
    current.requiredCnt = row.requiredCnt != null ? row.requiredCnt : 0;
    current.optionalCnt = row.optionalCnt != null ? row.optionalCnt : 0;
  } catch (e) {
    ElMessage.error('卷面头读取失败：' + (e.message || '未知原因'));
  }
}

async function loadSections() {
  if (!current.paperCode) {
    sections.value = [];
    sectionState.value = 'idle';
    return;
  }
  sectionState.value = 'loading';
  sectionError.value = '';
  try {
    const data = await call(SVC.sectionList, { paperCode: current.paperCode });
    const pack = toRows(data);
    sections.value = pack.rows;
    sectionState.value = 'ready';
    const keep = sections.value.find((row) => String(row.sectionId) === String(current.sectionId));
    if (keep) {
      current.sectionNo = String(keep.sectionNo);
      current.sectionScore = keep.sectionScore;
      current.typeName = keep.typeName || '';
    } else {
      current.sectionId = '';
      current.sectionNo = '';
      current.sectionScore = 0;
      current.typeName = '';
      questions.value = [];
      questionPage.total = 0;
    }
  } catch (e) {
    sectionState.value = 'error';
    sectionError.value = e.message || '大题读取失败';
  }
}

async function selectSection(row) {
  current.sectionId = row ? String(row.sectionId) : '';
  current.sectionNo = row ? String(row.sectionNo) : '';
  current.sectionScore = row ? row.sectionScore : 0;
  current.typeName = row && row.typeName ? row.typeName : '';
  questionPage.page = 1;
  await loadQuestions(1);
}

async function loadQuestions(page) {
  if (!current.paperCode || !current.sectionNo) {
    questions.value = [];
    questionState.value = 'idle';
    questionPage.total = 0;
    return;
  }
  questionState.value = 'loading';
  questionError.value = '';
  try {
    const data = await call(SVC.questionList, {
      paperCode: current.paperCode,
      sectionNo: current.sectionNo,
      page: page || 1,
      perPage: questionPage.perPage
    });
    const pack = toRows(data);
    questions.value = pack.rows.map((row) => Object.assign({}, row, { originScore: num(row.questionScore) }));
    questionPage.total = pack.total;
    questionPage.page = page || 1;
    questionState.value = 'ready';
  } catch (e) {
    questionState.value = 'error';
    questionError.value = e.message || '题序读取失败';
  }
}

function onQuestionPage(page) {
  loadQuestions(page);
}

async function reloadPaper() {
  refreshing.value = true;
  try {
    await loadOverview();
    await loadPaperDetail();
    await loadSections();
    if (current.sectionNo) await loadQuestions(questionPage.page);
    updatedAt.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
  } finally {
    refreshing.value = false;
  }
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await Promise.all([loadOverview(), loadPapers(paperPage.page)]);
    if (current.paperCode) {
      await loadPaperDetail();
      await loadSections();
      if (current.sectionNo) await loadQuestions(questionPage.page);
    }
    updatedAt.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
    ElMessage.success('已刷新');
  } finally {
    refreshing.value = false;
  }
}

/* ---------- ④ 大题：拖动 / 上移下移 / 增删 ---------- */

function onSecStart(idx) {
  secDrag.from = idx;
  secDrag.over = idx;
}

function onSecOver(idx) {
  if (secDrag.from === -1) return;
  secDrag.over = idx;
}

function onSecEnd() {
  secDrag.from = -1;
  secDrag.over = -1;
}

function onSecDrop(idx) {
  const from = secDrag.from;
  onSecEnd();
  if (from === -1 || from === idx) return;
  moveSection(from, idx - from);
}

async function moveSection(from, delta) {
  const to = from + delta;
  if (to < 0 || to >= sections.value.length) return;
  const before = sections.value.slice();
  const next = sections.value.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  sections.value = next;
  await saveSectionOrder(before);
}

async function saveSectionOrder(before) {
  const ids = sections.value.map((row) => String(row.sectionId)).join(',');
  try {
    const affected = affect(await call(SVC.sectionReorder, { paperCode: current.paperCode, sectionIds: ids }));
    if (!affected) throw new Error('没有写入任何行');
    await loadSections();
    await loadPaperDetail();
    ElMessage.success('大题顺序已保存');
  } catch (e) {
    sections.value = before;
    ElMessage.error('大题顺序未保存，已恢复原顺序：' + (e.message || '未知原因'));
  }
}

function openAddSection() {
  if (!current.paperCode) {
    ElMessage.warning('先选一份试卷');
    return;
  }
  formDlg.title = '新增大题';
  formDlg.mode = 'add';
  formDlg.id = '';
  formDlg.open = true;
}

function editSection(row) {
  formDlg.title = '查看 / 编辑大题';
  formDlg.mode = 'view';
  formDlg.id = String(row.sectionId);
  formDlg.open = true;
}

function onFormSwitch(mode) {
  formDlg.mode = mode === 'edit' ? 'edit' : 'view';
}

async function onFormSuccess(recordId) {
  const wasAdd = formDlg.mode === 'add';
  formDlg.open = false;
  await loadPaperDetail();
  await loadSections();
  if (wasAdd) {
    const isScalar = typeof recordId === 'string' || typeof recordId === 'number';
    if (isScalar && String(recordId)) {
      await bindSection(String(recordId));
    } else {
      ElMessage.warning('大题已建，但没取到新记录 id：请到「试卷大题管理」把该大题挂到本卷');
    }
  } else if (current.sectionId) {
    await loadQuestions(questionPage.page);
  }
  ElMessage.success(wasAdd ? '大题已写入本卷卷面' : '大题已更新');
}

async function bindSection(sectionId) {
  try {
    const paperId = await ensurePaperId();
    if (!paperId) throw new Error('未取到试卷 id');
    const res = await request({
      url: BIND_URL,
      method: 'post',
      data: {
        mainTable: 'lc_paper_lnfumi',
        fieldName: 'paper_sections',
        mainId: String(paperId),
        relateTable: 'lc_paper_section_lnfumi',
        relateIds: [String(sectionId)]
      }
    });
    if (!res || res.code !== 200) throw new Error((res && res.msg) || '绑定失败');
    await loadSections();
    await loadPaperDetail();
    await loadOverview();
    const created = sections.value.find((row) => String(row.sectionId) === String(sectionId));
    if (created) await selectSection(created);
    ElMessage.success('新大题已挂到 ' + current.paperCode);
  } catch (e) {
    ElMessage.error('大题已建但未挂到本卷：' + (e.message || '未知原因'));
  }
}

function askRemoveSection(row) {
  confirm.open = true;
  confirm.kind = 'section-remove';
  confirm.title = '移出大题';
  confirm.lead = '把「' + (row.sectionTitle || row.typeName || '该大题') + '」从本卷卷面移出？';
  confirm.lines = [
    '大题序号：' + row.sectionNo + ' · 类型：' + row.typeName + ' · 分值：' + fmtScore(row.sectionScore),
    '影响：卷面大题数由 ' + sections.value.length + ' 变为 ' + Math.max(0, sections.value.length - 1),
    '只解绑试卷与大题的关系，试卷大题记录保留（不物理删除）'
  ];
  confirm.payload = { sectionId: String(row.sectionId), sectionNo: row.sectionNo };
  confirm.busy = false;
}

/* ---------- ⑤ 题序：拖动 / 分值 / 必答 / 移出 ---------- */

function onQStart(idx) {
  qDrag.from = idx;
  qDrag.over = idx;
}

function onQOver(idx) {
  if (qDrag.from === -1) return;
  qDrag.over = idx;
}

function onQEnd() {
  qDrag.from = -1;
  qDrag.over = -1;
}

function onQDrop(idx) {
  const from = qDrag.from;
  onQEnd();
  if (from === -1 || from === idx) return;
  moveQuestion(from, idx - from);
}

async function moveQuestion(from, delta) {
  const to = from + delta;
  if (to < 0 || to >= questions.value.length) return;
  const before = questions.value.slice();
  const next = questions.value.slice();
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  questions.value = next;
  await saveQuestionOrder(before);
}

async function saveQuestionOrder(before) {
  const ids = questions.value.map((row) => String(row.questionRowId)).join(',');
  try {
    const affected = affect(await call(SVC.questionReorder, {
      paperCode: current.paperCode,
      sectionNo: current.sectionNo,
      questionIds: ids
    }));
    if (!affected) throw new Error('没有写入任何行');
    await loadQuestions(questionPage.page);
    ElMessage.success('题序已保存');
  } catch (e) {
    questions.value = before;
    ElMessage.error('题序未保存，已恢复原顺序：' + (e.message || '未知原因'));
  }
}

async function commitScore(row) {
  const score = num(row.questionScore);
  const origin = num(row.originScore != null ? row.originScore : row.questionScore);
  if (score <= 0) {
    ElMessage.warning('单题分值必须大于 0');
    await loadQuestions(questionPage.page);
    return;
  }
  if (Math.abs(score - origin) < 0.001) return;
  try {
    const affected = affect(await call(SVC.questionScore, {
      paperCode: current.paperCode,
      sectionNo: current.sectionNo,
      questionIds: String(row.questionRowId),
      questionScore: String(score)
    }));
    if (!affected) throw new Error('没有写入任何行');
    await loadQuestions(questionPage.page);
    await loadPaperDetail();
    ElMessage.success('单题分值已保存');
  } catch (e) {
    ElMessage.error('分值未保存：' + (e.message || '未知原因'));
    await loadQuestions(questionPage.page);
  }
}

async function onRequiredChange(row, value) {
  const next = value ? '1' : '0';
  try {
    const affected = affect(await call(SVC.requiredToggle, {
      questionRowId: String(row.questionRowId),
      requiredFlag: next
    }));
    row.requiredFlag = next;
    if (affected) {
      await loadPaperDetail();
      await loadOverview();
      ElMessage.success(next === '1' ? '已设为必答' : '已设为选答');
    }
  } catch (e) {
    ElMessage.error('必答设置未保存：' + (e.message || '未知原因'));
    await loadQuestions(questionPage.page);
  }
}

function askBatchScore() {
  if (!questions.value.length) return;
  const score = batchScore.value || scoreOptions[0];
  confirm.open = true;
  confirm.kind = 'batch-score';
  confirm.title = '批量设单题分值';
  confirm.lead = '把本大题当前 ' + questions.value.length + ' 条题序的单题分值统一改成 ' + score + ' 分？';
  confirm.lines = [
    '范围：' + current.paperCode + ' 第 ' + current.sectionNo + ' 大题（本页显示的全部题序）',
    '影响：写 M11 question_score，题序与行数不变',
    '改完该大题单题分值合计会重算，并与大题分值对差'
  ];
  confirm.payload = { questionScore: String(score) };
  confirm.busy = false;
}

function askRemoveQuestion(row) {
  confirm.open = true;
  confirm.kind = 'question-remove';
  confirm.title = '移出题序';
  confirm.lead = '把题序 ' + row.questionNo + '（' + (row.questionCode || '—') + '）从该大题移出？';
  confirm.lines = [
    '题型：' + (row.typeName || '—') + ' · 单题分值：' + fmtScore(row.questionScore),
    '影响：本大题题序数由 ' + questions.value.length + ' 变为 ' + Math.max(0, questions.value.length - 1) + '（不重排其余题序）',
    '只解绑大题与题序的关系，大题试题记录保留（不物理删除）'
  ];
  confirm.payload = { questionRowId: String(row.questionRowId), questionNo: row.questionNo };
  confirm.busy = false;
}

async function runConfirm() {
  if (!confirm.kind || confirm.busy) return;
  confirm.busy = true;
  try {
    if (confirm.kind === 'section-remove') {
      await unbindSection(confirm.payload.sectionId);
      await loadSections();
      await loadPaperDetail();
      await loadOverview();
      ElMessage.success('大题已移出卷面，记录保留');
    } else if (confirm.kind === 'question-remove') {
      await unbindQuestion(confirm.payload.questionRowId);
      await loadQuestions(questionPage.page);
      await loadPaperDetail();
      ElMessage.success('题序已移出该大题，记录保留');
    } else if (confirm.kind === 'batch-score') {
      const ids = questions.value.map((row) => String(row.questionRowId)).join(',');
      const affected = affect(await call(SVC.questionScore, {
        paperCode: current.paperCode,
        sectionNo: current.sectionNo,
        questionIds: ids,
        questionScore: confirm.payload.questionScore
      }));
      await loadQuestions(questionPage.page);
      await loadPaperDetail();
      ElMessage.success('已改 ' + affected + ' 条单题分值');
    }
    confirm.open = false;
  } catch (e) {
    ElMessage.error('操作未完成：' + (e.message || '未知原因'));
  } finally {
    confirm.busy = false;
  }
}

async function unbindSection(sectionId) {
  const paperId = await ensurePaperId();
  const res = await request({
    url: UNBIND_URL,
    method: 'post',
    data: {
      mainTable: 'lc_paper_lnfumi',
      fieldName: 'paper_sections',
      mainId: String(paperId),
      relateTable: 'lc_paper_section_lnfumi',
      relateIds: [String(sectionId)]
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '解绑失败');
}

async function unbindQuestion(questionRowId) {
  const sectionId = await ensureSectionId();
  const res = await request({
    url: UNBIND_URL,
    method: 'post',
    data: {
      mainTable: 'lc_paper_section_lnfumi',
      fieldName: 'section_questions',
      mainId: String(sectionId),
      relateTable: 'lc_section_question_lnfumi',
      relateIds: [String(questionRowId)]
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '解绑失败');
}

/* ---------- ⑥ 选题抽屉 ---------- */

async function openDrawer() {
  if (!current.sectionNo) {
    ElMessage.warning('先点一个大题');
    return;
  }
  drawer.open = true;
  drawer.page = 1;
  drawer.typeName = current.typeName || '';
  drawer.keyword = '';
  picked.value = [];
  await loadPool(1);
}

async function loadPool(page) {
  poolState.value = 'loading';
  poolError.value = '';
  try {
    const data = await call(SVC.questionPool, {
      sectionTypeName: drawer.typeName,
      keyword: drawer.keyword,
      page: page || 1,
      perPage: drawer.perPage
    });
    const pack = toRows(data);
    pool.value = pack.rows;
    drawer.total = pack.total;
    drawer.page = page || 1;
    poolState.value = 'ready';
  } catch (e) {
    poolState.value = 'error';
    poolError.value = e.message || '题库候选读取失败';
  }
}

function searchPool() {
  drawer.page = 1;
  loadPool(1);
}

function onPoolPage(page) {
  loadPool(page);
}

function clearPoolFilters() {
  drawer.typeName = '';
  drawer.keyword = '';
  searchPool();
}

function isPicked(questionId) {
  return picked.value.some((item) => String(item.questionId) === String(questionId));
}

function isExists(questionCode) {
  return questions.value.some((row) => String(row.questionCode) === String(questionCode));
}

function togglePick(row) {
  if (isExists(row.questionCode)) return;
  if (isPicked(row.questionId)) {
    picked.value = picked.value.filter((item) => String(item.questionId) !== String(row.questionId));
  } else {
    picked.value = picked.value.concat([{
      questionId: String(row.questionId),
      questionCode: row.questionCode || '',
      typeName: row.typeName || ''
    }]);
  }
}

async function submitAddQuestions() {
  if (!picked.value.length || drawer.busy) return;
  drawer.busy = true;
  const sectionId = await ensureSectionId();
  if (!sectionId) {
    drawer.busy = false;
    ElMessage.warning('先点一个大题再挂题');
    return;
  }
  let added = 0;
  let blocked = 0;
  try {
    for (const item of picked.value) {
      const affected = affect(await call(SVC.questionAdd, {
        paperCode: current.paperCode,
        sectionNo: current.sectionNo,
        questionId: String(item.questionId)
      }));
      if (!affected) {
        blocked += 1;
        continue;
      }
      await bindNewQuestion(sectionId, item.questionId);
      added += 1;
    }
    await loadQuestions(questionPage.page);
    await loadPaperDetail();
    await loadOverview();
    await loadPool(drawer.page);
    picked.value = [];
    if (added) ElMessage.success('已挂入 ' + added + ' 题' + (blocked ? '，' + blocked + ' 题已存在被跳过' : ''));
    else ElMessage.warning('这些题都已在该大题，未重复挂入');
  } catch (e) {
    ElMessage.error('挂入未完成：' + (e.message || '未知原因'));
  } finally {
    drawer.busy = false;
  }
}

async function bindNewQuestion(sectionId, questionId) {
  const data = await call(SVC.questionNew, { questionId: String(questionId) });
  const rows = Array.isArray(data) ? data : (data && data.rows) || [];
  const rowId = rows.length ? String(rows[0].questionRowId) : '';
  if (!rowId) throw new Error('新挂入的题序行未找到（可能已被挂入）');
  const res = await request({
    url: BIND_URL,
    method: 'post',
    data: {
      mainTable: 'lc_paper_section_lnfumi',
      fieldName: 'section_questions',
      mainId: String(sectionId),
      relateTable: 'lc_section_question_lnfumi',
      relateIds: [rowId]
    }
  });
  if (!res || res.code !== 200) throw new Error((res && res.msg) || '题序绑定失败');
  const res2 = await request({
    url: BIND_URL,
    method: 'post',
    data: {
      mainTable: 'lc_section_question_lnfumi',
      fieldName: 'question_ref',
      mainId: rowId,
      relateTable: 'lc_question_lnfumi',
      relateIds: [String(questionId)]
    }
  });
  if (!res2 || res2.code !== 200) throw new Error((res2 && res2.msg) || '题库引用绑定失败');
}

/* ---------- 标识补齐：平台路由不传大整数 id，按卷编码/大题序号解析 ---------- */

async function ensurePaperId() {
  if (current.paperId) return current.paperId;
  await loadPaperDetail();
  return current.paperId;
}

async function ensureSectionId() {
  if (current.sectionId) return current.sectionId;
  const hit = sections.value.find((row) => String(row.sectionNo) === String(current.sectionNo));
  return hit ? String(hit.sectionId) : '';
}

onMounted(async () => {
  await loadOverview();
  await loadPapers(1);
  updatedAt.value = new Date().toLocaleTimeString('zh-CN', { hour12: false });
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tag = resolveComponent("el-tag");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_drawer = resolveComponent("el-drawer");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[20] || (_cache[20] = createElementVNode("div", { class: "jm-hero__main" }, [
        createElementVNode("h1", { class: "jm-hero__title" }, "卷面编排工作台"),
        createElementVNode("p", { class: "jm-hero__sub" }, " 左栏选卷 · 右栏拖大题与题序 · 拖动即写排序号 · 卷面合计与总分差额常显 ")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("b", null, toDisplayString(overview.paperTotal || 0), 1),
          _cache[15] || (_cache[15] = createElementVNode("span", null, "试卷", -1))
        ]),
        createElementVNode("div", _hoisted_5, [
          createElementVNode("b", null, toDisplayString(overview.diffPaperCnt || 0), 1),
          _cache[16] || (_cache[16] = createElementVNode("span", null, "卷面差额卷", -1))
        ]),
        createElementVNode("div", _hoisted_6, [
          createElementVNode("b", null, toDisplayString(overview.sectionTotal || 0), 1),
          _cache[17] || (_cache[17] = createElementVNode("span", null, "大题", -1))
        ]),
        createElementVNode("div", _hoisted_7, [
          createElementVNode("b", null, toDisplayString(overview.questionTotal || 0), 1),
          _cache[18] || (_cache[18] = createElementVNode("span", null, "题序", -1))
        ]),
        createElementVNode("div", _hoisted_8, [
          createElementVNode("b", null, toDisplayString(overview.requiredCnt || 0) + " / " + toDisplayString(overview.optionalCnt || 0), 1),
          _cache[19] || (_cache[19] = createElementVNode("span", null, "必答 / 选答", -1))
        ])
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("span", _hoisted_10, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "jm-btn jm-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, toDisplayString(refreshing.value ? '刷新中' : '刷新'), 9, _hoisted_11),
        createElementVNode("button", {
          class: "jm-btn jm-btn--ghost",
          onClick: _cache[0] || (_cache[0] = $event => (help.open = true))
        }, "卷面规则")
      ])
    ]),
    createElementVNode("div", _hoisted_12, [
      createElementVNode("aside", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          createVNode(_component_el_input, {
            modelValue: filters.keyword,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.keyword) = $event)),
            size: "small",
            clearable: "",
            placeholder: "卷名 / 卷编码",
            onKeyup: withKeys(searchPapers, ["enter"]),
            onClear: searchPapers
          }, null, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_15, [
            (openBlock(), createElementBlock(Fragment, null, renderList(statusSegs, (seg) => {
              return createElementVNode("button", {
                key: 'st' + seg.value,
                class: normalizeClass(["jm-seg", { 'is-on': filters.status === seg.value }]),
                onClick: $event => (setStatus(seg.value))
              }, toDisplayString(seg.label), 11, _hoisted_16)
            }), 64))
          ]),
          createVNode(_component_el_select, {
            modelValue: filters.mode,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.mode) = $event)),
            size: "small",
            placeholder: "全部组卷方式",
            onChange: searchPapers
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部组卷方式",
                value: ""
              }),
              createVNode(_component_el_option, {
                label: "手工编排",
                value: "手工编排"
              }),
              createVNode(_component_el_option, {
                label: "规则抽题",
                value: "规则抽题"
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", {
          ref_key: "cardsRef",
          ref: cardsRef,
          class: "jm-left__list"
        }, [
          (paperState.value === 'loading')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(4, (n) => {
                return createElementVNode("div", {
                  key: 'ps' + n,
                  class: "jm-card jm-card--skeleton"
                })
              }), 64))
            : (paperState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_17, [
                  _cache[21] || (_cache[21] = createElementVNode("span", { class: "jm-error__icon" }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(paperError.value || '卷卡列表读取失败'), 1),
                  createElementVNode("button", {
                    class: "jm-btn jm-btn--ghost",
                    onClick: _cache[3] || (_cache[3] = $event => (loadPapers(paperPage.page)))
                  }, "重试")
                ]))
              : (!papers.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    _cache[22] || (_cache[22] = createElementVNode("span", { class: "jm-empty__icon" }, "☰", -1)),
                    _cache[23] || (_cache[23] = createElementVNode("p", { class: "jm-empty__title" }, "没有匹配的试卷", -1)),
                    _cache[24] || (_cache[24] = createElementVNode("p", { class: "jm-empty__sub" }, "清掉关键字或状态筛选再试", -1)),
                    createElementVNode("button", {
                      class: "jm-btn jm-btn--ghost",
                      onClick: clearFilters
                    }, "清除筛选")
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(papers.value, (row, idx) => {
                    return (openBlock(), createElementBlock("article", {
                      key: row.paperCode,
                      class: normalizeClass(["jm-card", cardClass(row)]),
                      tabindex: "0",
                      role: "button",
                      "aria-label": '选卷 ' + row.paperName,
                      onClick: $event => (selectPaper(row)),
                      onKeydown: [
                        withKeys($event => (selectPaper(row)), ["enter"]),
                        withKeys(withModifiers($event => (focusCard(idx - 1)), ["prevent"]), ["up"]),
                        withKeys(withModifiers($event => (focusCard(idx + 1)), ["prevent"]), ["down"])
                      ]
                    }, [
                      createElementVNode("div", _hoisted_20, [
                        createElementVNode("span", {
                          class: "jm-card__name",
                          title: row.paperName
                        }, toDisplayString(shortName(row.paperName)), 9, _hoisted_21),
                        createElementVNode("span", {
                          class: normalizeClass(["jm-card__diff", diffClass(row)])
                        }, toDisplayString(fmtDiff(row.diffScore)), 3)
                      ]),
                      createElementVNode("div", _hoisted_22, [
                        createVNode(_component_el_tag, {
                          size: "small",
                          effect: "plain"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(row.statusName), 1)
                          ]),
                          _: 2
                        }, 1024),
                        createElementVNode("span", null, toDisplayString(row.composeMode), 1),
                        createElementVNode("span", null, toDisplayString(row.sectionCount) + " 大题 / " + toDisplayString(row.questionCount) + " 题序", 1)
                      ]),
                      createElementVNode("div", {
                        class: "jm-bars",
                        title: '四段大题分值：' + (row.sectionScores || '—')
                      }, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(sectionBars(row), (seg, i) => {
                          return (openBlock(), createElementBlock("i", {
                            key: 'b' + i,
                            class: "jm-bars__seg",
                            style: normalizeStyle({ width: seg.width, background: seg.color })
                          }, null, 4))
                        }), 128))
                      ], 8, _hoisted_23),
                      createElementVNode("div", _hoisted_24, [
                        createElementVNode("span", null, "总分 " + toDisplayString(fmtScore(row.totalScore)), 1),
                        createElementVNode("span", null, "合计 " + toDisplayString(fmtScore(row.sectionSum)), 1)
                      ])
                    ], 42, _hoisted_19))
                  }), 128))
        ], 512),
        createElementVNode("div", _hoisted_25, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            total: paperPage.total,
            "page-size": paperPage.perPage,
            "current-page": paperPage.page,
            onCurrentChange: onPaperPage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      createElementVNode("main", _hoisted_26, [
        createElementVNode("section", _hoisted_27, [
          (!current.paperCode)
            ? (openBlock(), createElementBlock("div", _hoisted_28, [...(_cache[25] || (_cache[25] = [
                createElementVNode("span", { class: "jm-empty__icon" }, "⌁", -1),
                createElementVNode("p", { class: "jm-empty__title" }, "先在左栏选一份试卷", -1),
                createElementVNode("p", { class: "jm-empty__sub" }, "选中后这里显示总分、卷面合计与差额，右下方给出四个大题", -1)
              ]))]))
            : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                createElementVNode("div", _hoisted_29, [
                  createElementVNode("h2", {
                    class: "jm-paperhead__name",
                    title: current.paperName
                  }, toDisplayString(current.paperName), 9, _hoisted_30),
                  createElementVNode("div", _hoisted_31, [
                    createElementVNode("b", null, toDisplayString(current.paperCode), 1),
                    createVNode(_component_el_tag, {
                      size: "small",
                      effect: "plain"
                    }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(current.statusName), 1)
                      ]),
                      _: 1
                    }),
                    createElementVNode("span", null, toDisplayString(current.composeMode), 1),
                    createElementVNode("span", null, "及格线 " + toDisplayString(fmtScore(current.passScore)), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_32, [
                  createElementVNode("div", _hoisted_33, [
                    _cache[26] || (_cache[26] = createElementVNode("span", null, "试卷总分", -1)),
                    createElementVNode("b", null, toDisplayString(fmtScore(current.totalScore)), 1)
                  ]),
                  createElementVNode("div", _hoisted_34, [
                    _cache[27] || (_cache[27] = createElementVNode("span", null, "卷面合计", -1)),
                    createElementVNode("b", null, toDisplayString(fmtScore(current.sectionSum)), 1)
                  ]),
                  createElementVNode("div", _hoisted_35, [
                    _cache[28] || (_cache[28] = createElementVNode("span", null, "差额", -1)),
                    createElementVNode("b", {
                      class: normalizeClass(diffClass(current))
                    }, toDisplayString(fmtDiff(current.diffScore)), 3),
                    createElementVNode("i", {
                      class: normalizeClass(["jm-triple__tag", diffClass(current)])
                    }, toDisplayString(diffText(current.diffScore)), 3)
                  ])
                ]),
                createElementVNode("div", _hoisted_36, [
                  createElementVNode("div", _hoisted_37, [
                    createElementVNode("span", null, "大题 " + toDisplayString(current.sectionCount) + " / " + toDisplayString(sectionTarget.value), 1),
                    createElementVNode("div", _hoisted_38, [
                      createElementVNode("i", {
                        style: normalizeStyle({ width: sectionPct.value + '%' })
                      }, null, 4)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_39, [
                    createElementVNode("span", null, "题序 " + toDisplayString(current.questionTotal) + " / " + toDisplayString(questionTarget.value), 1),
                    createElementVNode("div", _hoisted_40, [
                      createElementVNode("i", {
                        style: normalizeStyle({ width: questionPct.value + '%' })
                      }, null, 4)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_41, [
                    createElementVNode("span", null, "必答 " + toDisplayString(current.requiredCnt) + " · 选答 " + toDisplayString(current.optionalCnt), 1),
                    createElementVNode("div", _hoisted_42, [
                      createElementVNode("i", {
                        class: "is-ok",
                        style: normalizeStyle({ width: requiredPct.value + '%' })
                      }, null, 4)
                    ])
                  ])
                ]),
                createElementVNode("button", {
                  class: "jm-btn jm-btn--ghost jm-paperhead__recalc",
                  onClick: reloadPaper
                }, "重算")
              ], 64))
        ]),
        createElementVNode("section", _hoisted_43, [
          createElementVNode("div", _hoisted_44, [
            createElementVNode("h3", null, [
              _cache[29] || (_cache[29] = createTextVNode(" 大题与题序结构 ", -1)),
              createElementVNode("span", _hoisted_45, toDisplayString(sections.value.length), 1),
              _cache[30] || (_cache[30] = createElementVNode("span", { class: "jm-panel__hint" }, "拖动左侧手柄改 `section_no`/`sort_no`", -1))
            ]),
            createElementVNode("div", _hoisted_46, [
              createElementVNode("button", {
                class: "jm-btn jm-btn--primary",
                disabled: !current.paperCode,
                onClick: openAddSection
              }, " 新增大题 ", 8, _hoisted_47)
            ])
          ]),
          createElementVNode("div", _hoisted_48, [
            (sectionState.value === 'loading')
              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: 'ss' + n,
                    class: "jm-secrow jm-secrow--skeleton"
                  })
                }), 64))
              : (sectionState.value === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_49, [
                    _cache[31] || (_cache[31] = createElementVNode("span", { class: "jm-error__icon" }, "!", -1)),
                    createElementVNode("p", null, toDisplayString(sectionError.value || '大题读取失败'), 1),
                    createElementVNode("button", {
                      class: "jm-btn jm-btn--ghost",
                      onClick: loadSections
                    }, "重试")
                  ]))
                : (!sections.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_50, [
                      _cache[32] || (_cache[32] = createElementVNode("span", { class: "jm-empty__icon" }, "＋", -1)),
                      createElementVNode("p", _hoisted_51, toDisplayString(current.paperCode ? '这份卷还没有大题' : '先选一份试卷'), 1),
                      _cache[33] || (_cache[33] = createElementVNode("p", { class: "jm-empty__sub" }, "用「新增大题」建第一段，保存后自动挂到当前卷", -1)),
                      createElementVNode("button", {
                        class: "jm-btn jm-btn--ghost",
                        disabled: !current.paperCode,
                        onClick: openAddSection
                      }, "新增大题", 8, _hoisted_52)
                    ]))
                  : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(sections.value, (row, idx) => {
                      return (openBlock(), createElementBlock("div", {
                        key: row.sectionId,
                        class: normalizeClass(["jm-secrow", {
                  'is-active': String(row.sectionNo) === String(current.sectionNo),
                  'is-drag': secDrag.from === idx,
                  'is-over': secDrag.over === idx && secDrag.from !== -1 && secDrag.from !== idx
                }]),
                        onDragover: withModifiers($event => (onSecOver(idx)), ["prevent"]),
                        onDrop: withModifiers($event => (onSecDrop(idx)), ["prevent"]),
                        onClick: $event => (selectSection(row))
                      }, [
                        createElementVNode("span", {
                          class: "jm-grip",
                          draggable: "true",
                          title: "拖动调整大题顺序",
                          onDragstart: $event => (onSecStart(idx)),
                          onDragend: onSecEnd
                        }, "⋮⋮", 40, _hoisted_54),
                        createElementVNode("span", _hoisted_55, toDisplayString(row.sectionNo), 1),
                        createElementVNode("span", _hoisted_56, toDisplayString(row.typeName), 1),
                        createElementVNode("span", {
                          class: "jm-secrow__title",
                          title: row.sectionTitle
                        }, toDisplayString(row.sectionTitle), 9, _hoisted_57),
                        createElementVNode("span", _hoisted_58, toDisplayString(fmtScore(row.sectionScore)) + " 分", 1),
                        createElementVNode("span", _hoisted_59, toDisplayString(row.questionCount) + " 题 · 单题合计 " + toDisplayString(fmtScore(row.questionScoreSum)), 1),
                        createElementVNode("span", _hoisted_60, [
                          createElementVNode("button", {
                            class: "jm-link",
                            disabled: idx === 0,
                            onClick: withModifiers($event => (moveSection(idx, -1)), ["stop"])
                          }, "上移", 8, _hoisted_61),
                          createElementVNode("button", {
                            class: "jm-link",
                            disabled: idx === sections.value.length - 1,
                            onClick: withModifiers($event => (moveSection(idx, 1)), ["stop"])
                          }, "下移", 8, _hoisted_62),
                          createElementVNode("button", {
                            class: "jm-link",
                            onClick: withModifiers($event => (editSection(row)), ["stop"])
                          }, "编辑", 8, _hoisted_63),
                          createElementVNode("button", {
                            class: "jm-link is-danger",
                            onClick: withModifiers($event => (askRemoveSection(row)), ["stop"])
                          }, "移出", 8, _hoisted_64)
                        ])
                      ], 42, _hoisted_53))
                    }), 128))
          ])
        ]),
        createElementVNode("section", _hoisted_65, [
          createElementVNode("div", _hoisted_66, [
            createElementVNode("h3", null, [
              _cache[34] || (_cache[34] = createTextVNode(" 题序与单题分值 ", -1)),
              createElementVNode("span", _hoisted_67, toDisplayString(questionPage.total), 1),
              (dupCount.value)
                ? (openBlock(), createElementBlock("span", _hoisted_68, "题序重号 " + toDisplayString(dupCount.value) + " 处", 1))
                : createCommentVNode("", true)
            ]),
            createElementVNode("div", _hoisted_69, [
              createVNode(_component_el_select, {
                modelValue: batchScore.value,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((batchScore).value = $event)),
                size: "small",
                placeholder: "单题分值",
                class: "jm-batch"
              }, {
                default: withCtx(() => [
                  (openBlock(), createElementBlock(Fragment, null, renderList(scoreOptions, (opt) => {
                    return createVNode(_component_el_option, {
                      key: 'sc' + opt,
                      label: opt + ' 分',
                      value: opt
                    }, null, 8, ["label", "value"])
                  }), 64))
                ]),
                _: 1
              }, 8, ["modelValue"]),
              createElementVNode("button", {
                class: "jm-btn jm-btn--ghost",
                disabled: !questions.value.length,
                onClick: askBatchScore
              }, " 批量设分值 ", 8, _hoisted_70),
              createElementVNode("button", {
                class: "jm-btn jm-btn--primary",
                disabled: !current.sectionNo,
                onClick: openDrawer
              }, " 从题库选题 ", 8, _hoisted_71)
            ])
          ]),
          createElementVNode("div", _hoisted_72, [
            _cache[40] || (_cache[40] = createElementVNode("div", { class: "jm-qtable__head" }, [
              createElementVNode("span"),
              createElementVNode("span", null, "题序"),
              createElementVNode("span", null, "题库编码"),
              createElementVNode("span", null, "题型"),
              createElementVNode("span", null, "难度"),
              createElementVNode("span", null, "单题分值"),
              createElementVNode("span", null, "必答"),
              createElementVNode("span", null, "操作")
            ], -1)),
            (questionState.value === 'loading')
              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: 'qs' + n,
                    class: "jm-qrow jm-qrow--skeleton"
                  })
                }), 64))
              : (questionState.value === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_73, [
                    _cache[35] || (_cache[35] = createElementVNode("span", { class: "jm-error__icon" }, "!", -1)),
                    createElementVNode("p", null, toDisplayString(questionError.value || '题序读取失败'), 1),
                    createElementVNode("button", {
                      class: "jm-btn jm-btn--ghost",
                      onClick: _cache[5] || (_cache[5] = $event => (loadQuestions(questionPage.page)))
                    }, "重试")
                  ]))
                : (!current.sectionNo)
                  ? (openBlock(), createElementBlock("div", _hoisted_74, [...(_cache[36] || (_cache[36] = [
                      createElementVNode("span", { class: "jm-empty__icon" }, "☞", -1),
                      createElementVNode("p", { class: "jm-empty__title" }, "先点上方一个大题", -1),
                      createElementVNode("p", { class: "jm-empty__sub" }, "选中大题后这里列出它的题序、单题分值与必答开关", -1)
                    ]))]))
                  : (!questions.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_75, [
                        _cache[37] || (_cache[37] = createElementVNode("span", { class: "jm-empty__icon" }, "＋", -1)),
                        _cache[38] || (_cache[38] = createElementVNode("p", { class: "jm-empty__title" }, "该大题还没有题序", -1)),
                        _cache[39] || (_cache[39] = createElementVNode("p", { class: "jm-empty__sub" }, "用「从题库选题」把启用题挂进来，题序自动落末位", -1)),
                        createElementVNode("button", {
                          class: "jm-btn jm-btn--ghost",
                          onClick: openDrawer
                        }, "从题库选题")
                      ]))
                    : (openBlock(true), createElementBlock(Fragment, { key: 4 }, renderList(questions.value, (row, idx) => {
                        return (openBlock(), createElementBlock("div", {
                          key: row.questionRowId,
                          class: normalizeClass(["jm-qrow", {
                  'is-over': qDrag.over === idx && qDrag.from !== -1 && qDrag.from !== idx,
                  'is-drag': qDrag.from === idx
                }]),
                          onDragover: withModifiers($event => (onQOver(idx)), ["prevent"]),
                          onDrop: withModifiers($event => (onQDrop(idx)), ["prevent"])
                        }, [
                          createElementVNode("span", {
                            class: "jm-grip",
                            draggable: "true",
                            title: "拖动调整题序",
                            onDragstart: $event => (onQStart(idx)),
                            onDragend: onQEnd
                          }, "⋮⋮", 40, _hoisted_77),
                          createElementVNode("span", _hoisted_78, toDisplayString(row.questionNo), 1),
                          createElementVNode("span", _hoisted_79, toDisplayString(row.questionCode || '—'), 1),
                          createElementVNode("span", null, toDisplayString(row.typeName || '—'), 1),
                          createElementVNode("span", null, toDisplayString(row.difficulty || '—'), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["jm-qrow__score", { 'is-bad': scoreBad(row) }])
                          }, [
                            createVNode(_component_el_input, {
                              modelValue: row.questionScore,
                              "onUpdate:modelValue": $event => ((row.questionScore) = $event),
                              size: "small",
                              onBlur: $event => (commitScore(row)),
                              onKeyup: withKeys($event => (commitScore(row)), ["enter"])
                            }, null, 8, ["modelValue", "onUpdate:modelValue", "onBlur", "onKeyup"])
                          ], 2),
                          createElementVNode("span", _hoisted_80, [
                            createVNode(_component_el_switch, {
                              "model-value": String(row.requiredFlag) === '1',
                              size: "small",
                              onChange: $event => (onRequiredChange(row, $event))
                            }, null, 8, ["model-value", "onChange"])
                          ]),
                          createElementVNode("span", _hoisted_81, [
                            createElementVNode("button", {
                              class: "jm-link",
                              disabled: idx === 0,
                              onClick: $event => (moveQuestion(idx, -1))
                            }, "上移", 8, _hoisted_82),
                            createElementVNode("button", {
                              class: "jm-link",
                              disabled: idx === questions.value.length - 1,
                              onClick: $event => (moveQuestion(idx, 1))
                            }, "下移", 8, _hoisted_83),
                            createElementVNode("button", {
                              class: "jm-link is-danger",
                              onClick: $event => (askRemoveQuestion(row))
                            }, "移出", 8, _hoisted_84)
                          ])
                        ], 42, _hoisted_76))
                      }), 128))
          ]),
          createElementVNode("div", _hoisted_85, [
            createElementVNode("span", _hoisted_86, [
              createTextVNode(" 本题序单题分值合计 " + toDisplayString(questionSum.value) + " 分 ", 1),
              (current.sectionScore)
                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode(" · 大题分值 " + toDisplayString(fmtScore(current.sectionScore)) + " 分 ", 1),
                    createElementVNode("b", {
                      class: normalizeClass(sectionGapClass.value)
                    }, toDisplayString(sectionGapText.value), 3)
                  ], 64))
                : createCommentVNode("", true)
            ]),
            createVNode(_component_el_pagination, {
              small: "",
              layout: "prev, pager, next",
              total: questionPage.total,
              "page-size": questionPage.perPage,
              "current-page": questionPage.page,
              onCurrentChange: onQuestionPage
            }, null, 8, ["total", "page-size", "current-page"])
          ])
        ])
      ])
    ]),
    createVNode(_component_el_drawer, {
      modelValue: drawer.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((drawer.open) = $event)),
      title: "从题库选题",
      size: "60%",
      "close-on-click-modal": false
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_87, [
          createElementVNode("div", _hoisted_88, [
            createVNode(_component_el_select, {
              modelValue: drawer.typeName,
              "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((drawer.typeName) = $event)),
              size: "small",
              placeholder: "全部题型",
              onChange: searchPool
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "全部题型",
                  value: ""
                }),
                (openBlock(), createElementBlock(Fragment, null, renderList(typeOptions, (opt) => {
                  return createVNode(_component_el_option, {
                    key: 'tp' + opt,
                    label: opt,
                    value: opt
                  }, null, 8, ["label", "value"])
                }), 64))
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_input, {
              modelValue: drawer.keyword,
              "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((drawer.keyword) = $event)),
              size: "small",
              clearable: "",
              placeholder: "题编码 / 题干关键字",
              onKeyup: withKeys(searchPool, ["enter"]),
              onClear: searchPool
            }, null, 8, ["modelValue"]),
            _cache[41] || (_cache[41] = createElementVNode("span", { class: "jm-drawer__tip" }, " 只列题库「启用」状态的题；已挂入本大题的题置灰不可选 ", -1))
          ]),
          (poolState.value === 'loading')
            ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: 'pl' + n,
                  class: "jm-poolrow jm-poolrow--skeleton"
                })
              }), 64))
            : (poolState.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_89, [
                  _cache[42] || (_cache[42] = createElementVNode("span", { class: "jm-error__icon" }, "!", -1)),
                  createElementVNode("p", null, toDisplayString(poolError.value || '题库候选读取失败'), 1),
                  createElementVNode("button", {
                    class: "jm-btn jm-btn--ghost",
                    onClick: _cache[8] || (_cache[8] = $event => (loadPool(drawer.page)))
                  }, "重试")
                ]))
              : (!pool.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_90, [
                    _cache[43] || (_cache[43] = createElementVNode("span", { class: "jm-empty__icon" }, "☰", -1)),
                    _cache[44] || (_cache[44] = createElementVNode("p", { class: "jm-empty__title" }, "没有匹配的启用题", -1)),
                    _cache[45] || (_cache[45] = createElementVNode("p", { class: "jm-empty__sub" }, "换题型或清掉关键字再试", -1)),
                    createElementVNode("button", {
                      class: "jm-btn jm-btn--ghost",
                      onClick: clearPoolFilters
                    }, "清除筛选")
                  ]))
                : (openBlock(true), createElementBlock(Fragment, { key: 3 }, renderList(pool.value, (row) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.questionId,
                      class: normalizeClass(["jm-poolrow", { 'is-picked': isPicked(row.questionId), 'is-exists': isExists(row.questionCode) }]),
                      onClick: $event => (togglePick(row))
                    }, [
                      createElementVNode("span", _hoisted_92, toDisplayString(isPicked(row.questionId) ? '✓' : ''), 1),
                      createElementVNode("span", _hoisted_93, toDisplayString(row.questionCode), 1),
                      createElementVNode("span", {
                        class: "jm-poolrow__stem",
                        title: row.stem
                      }, toDisplayString(row.stem), 9, _hoisted_94),
                      createElementVNode("span", _hoisted_95, toDisplayString(row.typeName) + " · " + toDisplayString(row.difficulty) + " · " + toDisplayString(fmtScore(row.questionScore)) + " 分", 1),
                      (isExists(row.questionCode))
                        ? (openBlock(), createElementBlock("span", _hoisted_96, "已在该大题"))
                        : createCommentVNode("", true)
                    ], 10, _hoisted_91))
                  }), 128)),
          createElementVNode("div", _hoisted_97, [
            createElementVNode("span", null, "已选 " + toDisplayString(picked.value.length) + " 题" + toDisplayString(drawer.typeName ? '（' + drawer.typeName + '）' : ''), 1),
            createVNode(_component_el_pagination, {
              small: "",
              layout: "prev, pager, next",
              total: drawer.total,
              "page-size": drawer.perPage,
              "current-page": drawer.page,
              onCurrentChange: onPoolPage
            }, null, 8, ["total", "page-size", "current-page"]),
            createElementVNode("button", {
              class: "jm-btn jm-btn--ghost",
              onClick: _cache[9] || (_cache[9] = $event => (drawer.open = false))
            }, "关闭"),
            createElementVNode("button", {
              class: "jm-btn jm-btn--primary",
              disabled: !picked.value.length || drawer.busy,
              onClick: submitAddQuestions
            }, toDisplayString(drawer.busy ? '挂入中…' : '挂入当前大题'), 9, _hoisted_98)
          ])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      default: withCtx(() => [
        _cache[46] || (_cache[46] = createElementVNode("p", { class: "jm-dialog__tip" }, " 大题的新增与编辑都走平台生成的试卷大题表单页：字段、字典翻译、必填校验与权限由生成页负责； 保存成功后本页把新大题挂到当前试卷。 ", -1)),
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
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: confirm.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((confirm.open) = $event)),
      title: confirm.title,
      width: "480px",
      "align-center": "",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "jm-btn jm-btn--ghost",
          disabled: confirm.busy,
          onClick: _cache[12] || (_cache[12] = $event => (confirm.open = false))
        }, "取消", 8, _hoisted_102),
        createElementVNode("button", {
          class: "jm-btn jm-btn--danger",
          disabled: confirm.busy,
          onClick: runConfirm
        }, toDisplayString(confirm.busy ? '执行中…' : '确认执行'), 9, _hoisted_103)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_99, [
          createElementVNode("p", _hoisted_100, toDisplayString(confirm.lead), 1),
          createElementVNode("ul", _hoisted_101, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(confirm.lines, (line, i) => {
              return (openBlock(), createElementBlock("li", {
                key: 'cl' + i
              }, toDisplayString(line), 1))
            }), 128))
          ]),
          _cache[47] || (_cache[47] = createElementVNode("p", { class: "jm-confirm__warn" }, "确认后立即写库，完成后会重新读取该卷的卷面与合计。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: help.open,
      "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((help.open) = $event)),
      title: "卷面编排规则",
      width: "520px",
      "align-center": "",
      "append-to-body": ""
    }, {
      default: withCtx(() => [
        _cache[48] || (_cache[48] = createElementVNode("p", { class: "jm-help__lead" }, "本页只做卷面结构的编排：大题序号与题序由拖动直写排序号，单题分值、必答开关与题库补题逐次落库，判定口径如下。", -1)),
        createElementVNode("ul", _hoisted_104, [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-15792475"]]);

export { Page, Page as default };
