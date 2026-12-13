const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, createCommentVNode, normalizeClass, Fragment, renderList, normalizeStyle, withKeys, withModifiers, createVNode, withCtx, createBlock  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "jg-page",
  "data-page-archetype": "A6"
};
const _hoisted_2 = { class: "jg-hero" };
const _hoisted_3 = { class: "jg-hero__chips" };
const _hoisted_4 = {
  key: 0,
  class: "jg-chip"
};
const _hoisted_5 = {
  key: 1,
  class: "jg-chip"
};
const _hoisted_6 = {
  key: 2,
  class: "jg-chip"
};
const _hoisted_7 = {
  key: 3,
  class: "jg-hero__hint"
};
const _hoisted_8 = { class: "jg-hero__meta" };
const _hoisted_9 = { class: "jg-hero__time" };
const _hoisted_10 = ["disabled"];
const _hoisted_11 = ["disabled"];
const _hoisted_12 = { class: "jg-body" };
const _hoisted_13 = { class: "jg-top" };
const _hoisted_14 = { class: "jg-panel jg-pair" };
const _hoisted_15 = {
  key: 0,
  class: "jg-skeleton jg-skeleton--rows"
};
const _hoisted_16 = {
  key: 1,
  class: "jg-error"
};
const _hoisted_17 = { class: "jg-error__text" };
const _hoisted_18 = {
  key: 2,
  class: "jg-pair__body"
};
const _hoisted_19 = { class: "jg-pair__list" };
const _hoisted_20 = ["onClick"];
const _hoisted_21 = ["title"];
const _hoisted_22 = { class: "jg-pair__cell" };
const _hoisted_23 = { class: "jg-pair__num" };
const _hoisted_24 = { class: "jg-pair__track" };
const _hoisted_25 = { class: "jg-pair__pct" };
const _hoisted_26 = { class: "jg-pair__cell" };
const _hoisted_27 = { class: "jg-pair__num" };
const _hoisted_28 = { class: "jg-pair__track" };
const _hoisted_29 = { class: "jg-pair__pct" };
const _hoisted_30 = ["title"];
const _hoisted_31 = { class: "jg-pair__total" };
const _hoisted_32 = {
  key: 3,
  class: "jg-empty"
};
const _hoisted_33 = { class: "jg-panel jg-cover" };
const _hoisted_34 = {
  key: 0,
  class: "jg-skeleton jg-skeleton--cards"
};
const _hoisted_35 = {
  key: 1,
  class: "jg-error"
};
const _hoisted_36 = { class: "jg-error__text" };
const _hoisted_37 = {
  key: 2,
  class: "jg-cover__list"
};
const _hoisted_38 = { class: "jg-cover__body" };
const _hoisted_39 = { class: "jg-cover__label" };
const _hoisted_40 = { class: "jg-cover__value" };
const _hoisted_41 = { class: "jg-cover__note" };
const _hoisted_42 = ["onClick"];
const _hoisted_43 = { class: "jg-bottom" };
const _hoisted_44 = { class: "jg-left" };
const _hoisted_45 = { class: "jg-panel jg-matrix" };
const _hoisted_46 = {
  key: 0,
  class: "jg-skeleton jg-skeleton--grid"
};
const _hoisted_47 = {
  key: 1,
  class: "jg-error"
};
const _hoisted_48 = { class: "jg-error__text" };
const _hoisted_49 = ["title"];
const _hoisted_50 = ["title", "onClick", "onKeydown"];
const _hoisted_51 = { class: "jg-grid__num" };
const _hoisted_52 = { class: "jg-grid__sum" };
const _hoisted_53 = { class: "jg-grid__sum jg-grid__sum--foot" };
const _hoisted_54 = {
  key: 3,
  class: "jg-empty jg-empty--slim"
};
const _hoisted_55 = {
  key: 0,
  class: "jg-panel jg-causes"
};
const _hoisted_56 = { class: "jg-causes__list" };
const _hoisted_57 = { class: "jg-causes__icon" };
const _hoisted_58 = { class: "jg-causes__label" };
const _hoisted_59 = { class: "jg-causes__count" };
const _hoisted_60 = ["onClick"];
const _hoisted_61 = {
  key: 1,
  class: "jg-panel jg-causes jg-causes--calm"
};
const _hoisted_62 = {
  key: 2,
  class: "jg-panel jg-causes"
};
const _hoisted_63 = { class: "jg-panel jg-locate" };
const _hoisted_64 = { class: "jg-locate__bar" };
const _hoisted_65 = { class: "jg-locate__scope" };
const _hoisted_66 = {
  key: 0,
  class: "jg-skeleton jg-skeleton--rows"
};
const _hoisted_67 = {
  key: 1,
  class: "jg-error"
};
const _hoisted_68 = { class: "jg-error__text" };
const _hoisted_69 = {
  key: 2,
  class: "jg-table"
};
const _hoisted_70 = { key: 0 };
const _hoisted_71 = { key: 1 };
const _hoisted_72 = {
  key: 2,
  class: "is-num"
};
const _hoisted_73 = { class: "jg-cell-main" };
const _hoisted_74 = ["onClick"];
const _hoisted_75 = { key: 1 };
const _hoisted_76 = { key: 0 };
const _hoisted_77 = { key: 1 };
const _hoisted_78 = { class: "is-num" };
const _hoisted_79 = {
  key: 2,
  class: "is-num"
};
const _hoisted_80 = { class: "is-num" };
const _hoisted_81 = { class: "is-num" };
const _hoisted_82 = {
  key: 3,
  class: "jg-empty"
};
const _hoisted_83 = { class: "jg-pager" };
const _hoisted_84 = { class: "jg-locate__bar jg-locate__bar--filters" };
const _hoisted_85 = {
  key: 0,
  class: "jg-skeleton jg-skeleton--rows"
};
const _hoisted_86 = {
  key: 1,
  class: "jg-error"
};
const _hoisted_87 = { class: "jg-error__text" };
const _hoisted_88 = {
  key: 2,
  class: "jg-table jg-table--gap"
};
const _hoisted_89 = ["onClick"];
const _hoisted_90 = ["title"];
const _hoisted_91 = { class: "is-num" };
const _hoisted_92 = ["title"];
const _hoisted_93 = {
  key: 3,
  class: "jg-empty"
};
const _hoisted_94 = { class: "jg-pager" };
const _hoisted_95 = { class: "jg-dialog__tip" };
const _hoisted_96 = {
  key: 0,
  class: "jg-skeleton jg-skeleton--rows"
};
const _hoisted_97 = {
  key: 1,
  class: "jg-error"
};
const _hoisted_98 = { class: "jg-error__text" };
const _hoisted_99 = {
  key: 2,
  class: "jg-table"
};
const _hoisted_100 = { key: 0 };
const _hoisted_101 = { key: 1 };
const _hoisted_102 = { key: 2 };
const _hoisted_103 = {
  key: 3,
  class: "is-num"
};
const _hoisted_104 = { key: 4 };
const _hoisted_105 = { key: 5 };
const _hoisted_106 = { key: 6 };
const _hoisted_107 = { key: 7 };
const _hoisted_108 = { key: 8 };
const _hoisted_109 = {
  key: 9,
  class: "is-num"
};
const _hoisted_110 = { key: 10 };
const _hoisted_111 = { key: 11 };
const _hoisted_112 = { key: 12 };
const _hoisted_113 = { key: 13 };
const _hoisted_114 = { key: 14 };
const _hoisted_115 = {
  key: 15,
  class: "is-num"
};
const _hoisted_116 = { key: 16 };
const _hoisted_117 = { key: 17 };
const _hoisted_118 = { key: 18 };
const _hoisted_119 = { key: 19 };
const _hoisted_120 = { key: 20 };
const _hoisted_121 = {
  key: 21,
  class: "is-num"
};
const _hoisted_122 = { key: 22 };
const _hoisted_123 = { class: "jg-cell-main" };
const _hoisted_124 = { class: "is-num" };
const _hoisted_125 = ["onClick"];
const _hoisted_126 = ["title"];
const _hoisted_127 = { class: "is-num" };
const _hoisted_128 = { class: "jg-tag jg-tag--warn" };
const _hoisted_129 = { class: "jg-cell-main" };
const _hoisted_130 = ["onClick"];
const _hoisted_131 = ["title"];
const _hoisted_132 = { class: "is-num" };
const _hoisted_133 = { class: "jg-cell-main" };
const _hoisted_134 = ["onClick"];
const _hoisted_135 = ["title"];
const _hoisted_136 = { class: "is-num" };
const _hoisted_137 = ["title"];
const _hoisted_138 = {
  key: 3,
  class: "jg-empty"
};
const _hoisted_139 = { class: "jg-empty__main" };
const _hoisted_140 = { class: "jg-empty__sub" };
const _hoisted_141 = {
  key: 4,
  class: "jg-pager"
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


const router = useRouter();

const APP_ID = (() => {
  if (typeof window !== 'undefined' && window.__HC_APP_ID__) return window.__HC_APP_ID__;
  const seg = (window.location.pathname || '').split('/').filter(Boolean);
  const i = seg.indexOf('app');
  return i >= 0 && seg[i + 1] ? seg[i + 1] : '';
})();

const SVC = {
  pair: '/api/lc/data-service/tk_jg_pair',
  matrix: '/api/lc/data-service/tk_jg_matrix',
  cover: '/api/lc/data-service/tk_jg_cover',
  diffCourse: '/api/lc/data-service/tk_jg_diff_course',
  gap: '/api/lc/data-service/tk_jg_gap_list',
  gapCourse: '/api/lc/data-service/tk_jg_gap_course',
  questions: '/api/lc/data-service/tk_jg_question_list',
  points: '/api/lc/data-service/tk_jg_point_list',
  single: '/api/lc/data-service/tk_jg_single_list',
  disabled: '/api/lc/data-service/tk_jg_disabled_list'
};

const DIFFS = ['易', '中', '难'];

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
const exporting = ref(false);
const activeTab = ref('diff');

const pairRows = ref([]);
const pairStatus = ref('loading');
const pairError = ref('');

const matrixRows = ref([]);
const matrixStatus = ref('loading');
const matrixError = ref('');

const cover = reactive({
  questionTotal: 0, scoreTotal: 0, pointTotal: 0, pointCovered: 0, coveredPct: null,
  singleMark: 0, disabledPoint: 0, disabledMark: 0, draftQuestions: 0, offCourseQuestions: 0
});
const coverStatus = ref('loading');
const coverError = ref('');

const filters = reactive({ typeName: '', diffName: '' });
const gapFilter = ref('非启用');
const gapCourseFilter = ref('');
const gapCourses = ref([]);

const diffRows = ref([]);
const diffLoading = ref(true);
const diffError = ref('');
const diffPage = reactive({ page: 1, perPage: 8, total: 0 });

const gapRows = ref([]);
const gapLoading = ref(false);
const gapError = ref('');
const gapPage = reactive({ page: 1, perPage: 8, total: 0 });

const formDlg = reactive({ open: false, title: '', path: '', mode: 'add', id: null });

const drill = reactive({
  open: false, kind: 'questions', title: '', tip: '', loading: false, error: '',
  rows: [], total: 0, page: 1, perPage: 10, typeName: '', diffName: '',
  emptyMain: '该组合暂无试题', emptySub: '换个矩阵格或清除筛选再看'
});

const pairTotal = computed(() => {
  const cnt = pairRows.value.reduce((sum, row) => sum + Number(row.cnt || 0), 0);
  const scoreSum = pairRows.value.reduce((sum, row) => sum + Number(row.scoreSum || 0), 0);
  return { cnt, scoreSum };
});

const maxGap = computed(() => {
  if (!pairRows.value.length) return null;
  return pairRows.value.reduce((best, row) => (
    Math.abs(Number(row.diffPp || 0)) > Math.abs(Number(best.diffPp || 0)) ? row : best
  ), pairRows.value[0]);
});

const matrixTypes = computed(() => pairRows.value.map((row) => row.typeName).filter(Boolean));
const diffColumns = computed(() => DIFFS);

const matrixMap = computed(() => {
  const map = {};
  matrixRows.value.forEach((row) => {
    if (!map[row.typeName]) map[row.typeName] = {};
    map[row.typeName][row.diffName] = Number(row.cnt || 0);
  });
  return map;
});

const matrixTotal = computed(() => matrixTypes.value.reduce((sum, type) => sum + typeSum(type), 0));

function cellCount(type, diff) {
  const row = matrixMap.value[type];
  return row && row[diff] != null ? Number(row[diff]) : 0;
}

function typeSum(type) {
  return DIFFS.reduce((sum, diff) => sum + cellCount(type, diff), 0);
}

function diffSum(diff) {
  return matrixTypes.value.reduce((sum, type) => sum + cellCount(type, diff), 0);
}

function cellClass(type, diff) {
  const cnt = cellCount(type, diff);
  const selected = filters.typeName === type && filters.diffName === diff;
  return {
    'is-zero': cnt === 0,
    'is-low': cnt > 0 && cnt < 8,
    'is-steady': cnt >= 8,
    'is-selected': selected
  };
}

const coverCards = computed(() => ([
  {
    key: 'cover', tone: 'green', label: '知识点覆盖率', value: fmtPct(cover.coveredPct, 1), unit: '',
    note: cover.pointCovered + ' / ' + cover.pointTotal + ' 个知识点至少有 1 题',
    actionText: '看清单', selected: false, action: () => openPoints()
  },
  {
    key: 'single', tone: 'amber', label: '单标注试题', value: String(cover.singleMark || 0), unit: ' 条',
    note: '只挂 1 个知识点，待补第二知识点',
    actionText: '去补标', selected: false, action: () => openSingle()
  },
  {
    key: 'disabled', tone: 'slate', label: '停用知识点仍挂标注', value: String(cover.disabledMark || 0), unit: ' 条',
    note: cover.disabledPoint + ' 个停用知识点仍在被引用',
    actionText: '看清单', selected: false, action: () => openDisabled()
  }
]));

const causes = computed(() => {
  const list = [];
  if (maxGap.value && Math.abs(Number(maxGap.value.diffPp || 0)) >= 8) {
    list.push({
      key: 'pair', tone: 'danger', icon: '▼',
      label: '题型分值配比失衡：' + maxGap.value.typeName + ' 题量占 ' + fmtPct(maxGap.value.cntRatio, 1),
      count: fmtPp(maxGap.value.diffPp)
    });
  }
  if (Number(cover.offCourseQuestions || 0) > 0) {
    list.push({
      key: 'gap', tone: 'warn', icon: '⚠',
      label: '非启用课程仍挂试题',
      count: cover.offCourseQuestions + ' 题'
    });
  }
  if (Number(cover.disabledMark || 0) > 0) {
    list.push({
      key: 'disabled', tone: 'muted', icon: '⊙',
      label: '停用知识点仍有标注',
      count: cover.disabledMark + ' 条'
    });
  }
  return list;
});

const exportable = computed(() => {
  if (activeTab.value === 'gap') return Number(gapPage.total || 0) > 0;
  return Number(diffPage.total || 0) > 0;
});

function fmtScore(value) {
  const num = Number(value || 0);
  if (!Number.isFinite(num)) return '0';
  return Number.isInteger(num) ? String(num) : num.toFixed(1);
}

function fmtPct(value, digits) {
  if (value === null || value === undefined || value === '') return '—';
  const num = Number(value);
  if (!Number.isFinite(num)) return '—';
  return num.toFixed(digits == null ? 1 : digits) + '%';
}

function fmtPp(value) {
  const num = Number(value || 0);
  if (!Number.isFinite(num)) return '0.0pp';
  const sign = num > 0 ? '+' : (num < 0 ? '−' : '');
  return sign + Math.abs(num).toFixed(1) + 'pp';
}

function barWidth(ratio, scale) {
  const num = Number(ratio || 0);
  if (!Number.isFinite(num) || num <= 0) return '0%';
  return Math.min(100, Math.round(num * (scale || 1))) + '%';
}

function diffStyle(pp) {
  const num = Number(pp || 0);
  const width = Math.min(50, (Math.abs(num) / 20) * 50);
  return num >= 0
    ? { left: '50%', width: width + '%' }
    : { left: (50 - width) + '%', width: width + '%' };
}

function sharePct(scoreSum) {
  const total = Number(cover.scoreTotal || 0) || pairTotal.value.scoreSum;
  if (!total) return '—';
  return fmtPct((Number(scoreSum || 0) / total) * 100, 1);
}

function plain(html) {
  const text = String(html || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
  return text.length > 40 ? text.slice(0, 40) + '…' : text;
}

function tagClass(value) {
  if (value === '启用') return 'jg-tag--ok';
  if (value === '停用') return 'jg-tag--off';
  return 'jg-tag--warn';
}

function statusLabel(value) {
  return value === '非启用' ? '停用+草稿' : value;
}

function rowKey(row, idx) {
  return (row.courseId || row.typeName || 'row') + '-' + idx;
}

function prevCourse(row) {
  const i = gapRows.value.indexOf(row);
  return i > 0 ? gapRows.value[i - 1].courseName : '';
}

function stamp() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return pad(now.getHours()) + ':' + pad(now.getMinutes()) + ':' + pad(now.getSeconds());
}

async function loadPair() {
  pairStatus.value = 'loading';
  pairError.value = '';
  try {
    const data = await call(SVC.pair);
    pairRows.value = toRows(data).rows;
    pairStatus.value = 'ok';
  } catch (err) {
    pairError.value = err.message || '题库结构读取失败';
    pairStatus.value = 'error';
  }
}

async function loadMatrix() {
  matrixStatus.value = 'loading';
  matrixError.value = '';
  try {
    const data = await call(SVC.matrix);
    matrixRows.value = toRows(data).rows;
    matrixStatus.value = 'ok';
  } catch (err) {
    matrixError.value = err.message || '配比矩阵读取失败';
    matrixStatus.value = 'error';
  }
}

async function loadCover() {
  coverStatus.value = 'loading';
  coverError.value = '';
  try {
    const data = await call(SVC.cover);
    const row = toRows(data).rows[0] || {};
    Object.keys(cover).forEach((key) => {
      cover[key] = row[key] != null ? row[key] : cover[key];
    });
    coverStatus.value = 'ok';
  } catch (err) {
    coverError.value = err.message || '覆盖结论读取失败';
    coverStatus.value = 'error';
  }
}

async function loadDiff() {
  diffLoading.value = true;
  diffError.value = '';
  try {
    if (!filters.typeName) {
      diffRows.value = pairRows.value.slice();
      diffPage.total = pairRows.value.length;
      diffPage.page = 1;
      diffLoading.value = false;
      return;
    }
    const data = await call(SVC.diffCourse, {
      typeName: filters.typeName,
      diffName: filters.diffName || '',
      page: diffPage.page,
      perPage: diffPage.perPage
    });
    const result = toRows(data);
    diffRows.value = result.rows;
    diffPage.total = result.total;
  } catch (err) {
    diffError.value = err.message || '差异明细读取失败';
  } finally {
    diffLoading.value = false;
  }
}

async function loadGap() {
  gapLoading.value = true;
  gapError.value = '';
  try {
    const data = await call(SVC.gap, {
      typeName: filters.typeName || '',
      courseStatus: gapFilter.value || '',
      courseName: gapCourseFilter.value || '',
      page: gapPage.page,
      perPage: gapPage.perPage
    });
    const result = toRows(data);
    gapRows.value = result.rows;
    gapPage.total = result.total;
  } catch (err) {
    gapError.value = err.message || '缺口清单读取失败';
  } finally {
    gapLoading.value = false;
  }
}

async function loadGapCourses() {
  try {
    const data = await call(SVC.gapCourse, { courseStatus: gapFilter.value || '' });
    gapCourses.value = toRows(data).rows;
  } catch (err) {
    gapCourses.value = [];
  }
}

function selectType(typeName) {
  if (!typeName) return;
  if (filters.typeName === typeName) {
    clearType();
    return;
  }
  filters.typeName = typeName;
  filters.diffName = '';
  activeTab.value = 'diff';
  diffPage.page = 1;
  loadDiff();
}

function clearType() {
  filters.typeName = '';
  filters.diffName = '';
  diffPage.page = 1;
  loadDiff();
}

function clearDiff() {
  filters.diffName = '';
  loadDiff();
  loadGap();
}

function clearCourseStatus() {
  gapFilter.value = '非启用';
  gapCourseFilter.value = '';
  gapPage.page = 1;
  loadGapCourses();
  loadGap();
}

function onGapFilterChange() {
  gapPage.page = 1;
  loadGapCourses();
  loadGap();
}

function resetGapFilters() {
  gapFilter.value = '非启用';
  gapCourseFilter.value = '';
  gapPage.page = 1;
  loadGapCourses();
  loadGap();
}

function onDiffSize() {
  diffPage.page = 1;
  loadDiff();
}

function onGapSize() {
  gapPage.page = 1;
  loadGap();
}

function onTabChange(name) {
  if (name === 'gap') {
    if (!gapCourses.value.length) loadGapCourses();
    loadGap();
  } else {
    loadDiff();
  }
}

function onGridKey(event) {
  const keys = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'];
  if (keys.indexOf(event.key) < 0) return;
  const cells = Array.from(event.currentTarget.querySelectorAll('.jg-grid__cell'));
  const cell = event.target.closest ? event.target.closest('.jg-grid__cell') : event.target;
  const current = cells.indexOf(cell);
  if (current < 0) return;
  event.preventDefault();
  const step = event.key === 'ArrowLeft' ? -1 : event.key === 'ArrowRight' ? 1 : event.key === 'ArrowUp' ? -3 : 3;
  const next = cells[current + step];
  if (next) next.focus();
}

function openDrill(typeName, diffName) {
  filters.typeName = typeName;
  filters.diffName = diffName;
  drill.open = true;
  drill.kind = 'questions';
  drill.typeName = typeName;
  drill.diffName = diffName;
  drill.page = 1;
  drill.total = 0;
  drill.rows = [];
  drill.title = '题单 · ' + typeName + ' × ' + diffName;
  drill.tip = '只读题单：本页不改题目，行内「题号」打开生成表单查看或修改。';
  drill.emptyMain = '该组合暂无试题';
  drill.emptySub = '换个矩阵格或清除筛选再看';
  activeTab.value = 'diff';
  diffPage.page = 1;
  loadDiff();
  loadDrill();
}

async function loadDrill() {
  drill.loading = true;
  drill.error = '';
  try {
    let data = null;
    if (drill.kind === 'points') {
      data = await call(SVC.points, {
        page: drill.page,
        perPage: drill.perPage
      });
    } else if (drill.kind === 'questions') {
      data = await call(SVC.questions, {
        typeName: drill.typeName,
        diffName: drill.diffName,
        page: drill.page,
        perPage: drill.perPage
      });
    } else if (drill.kind === 'single') {
      data = await call(SVC.single, {
        typeName: drill.typeName || '',
        page: drill.page,
        perPage: drill.perPage
      });
    } else {
      data = await call(SVC.disabled, {
        pointStatus: '停用',
        page: drill.page,
        perPage: drill.perPage
      });
    }
    const result = toRows(data);
    drill.rows = result.rows;
    drill.total = result.total;
  } catch (err) {
    drill.error = err.message || '清单读取失败';
  } finally {
    drill.loading = false;
  }
}

function openPoints() {
  drill.open = true;
  drill.kind = 'points';
  drill.typeName = '';
  drill.diffName = '';
  drill.page = 1;
  drill.total = 0;
  drill.rows = [];
  drill.title = '知识点覆盖清单（60 个知识点）';
  drill.tip = '只读清单：分母含停用知识点；标注数 0 的知识点即覆盖缺口。';
  drill.emptyMain = '还没有知识点';
  drill.emptySub = '先到「知识点树编排工作台」建立知识点';
  loadDrill();
}

function openSingle() {
  drill.open = true;
  drill.kind = 'single';
  drill.typeName = filters.typeName || '';
  drill.diffName = '';
  drill.page = 1;
  drill.total = 0;
  drill.rows = [];
  drill.title = '单标注试题（待补第二知识点）';
  drill.tip = '只读清单：这里只列问题，补标注请到「试题批量标注工作台」。';
  drill.emptyMain = '没有单标注试题';
  drill.emptySub = '所有试题都已挂到 2 个及以上知识点';
  loadDrill();
}

function openDisabled() {
  drill.open = true;
  drill.kind = 'disabled';
  drill.typeName = '';
  drill.diffName = '';
  drill.page = 1;
  drill.total = 0;
  drill.rows = [];
  drill.title = '停用知识点下的标注（待清理）';
  drill.tip = '只读清单：停用知识点仍被引用，清理动作在「试题批量标注工作台」完成。';
  drill.emptyMain = '没有停用知识点标注';
  drill.emptySub = '停用知识点都已被清理干净';
  loadDrill();
}

function openCause(cause) {
  if (cause.key === 'pair') {
    if (maxGap.value) selectType(maxGap.value.typeName);
    return;
  }
  if (cause.key === 'gap') {
    activeTab.value = 'gap';
    gapFilter.value = '非启用';
    gapCourseFilter.value = '';
    gapPage.page = 1;
    loadGapCourses();
    loadGap();
    return;
  }
  openDisabled();
}

function openForm(mode, row) {
  formDlg.mode = mode;
  formDlg.id = mode === 'add' ? null : (row && row.id);
  formDlg.title = mode === 'add' ? '试题 · 新增' : '试题 · 查看';
  formDlg.path = '/app/' + (APP_ID || 'lnfumi') + '/dynamic/lc_question_lnfumi/form';
  formDlg.open = true;
}

function openDisabledForm(row) {
  openForm('view', { id: row.questionId });
}

function onFormSuccess() {
  formDlg.open = false;
  ElMessage.success('已保存，正在重取结构数据');
  refreshAll();
}

function onFormSwitch(payload) {
  if (!payload) return;
  formDlg.mode = payload.mode || 'view';
  formDlg.id = payload.id != null ? payload.id : formDlg.id;
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await Promise.all([loadPair(), loadMatrix(), loadCover()]);
    await loadDiff();
    if (activeTab.value === 'gap') {
      await loadGapCourses();
      await loadGap();
    }
    updatedAt.value = stamp();
  } finally {
    setTimeout(() => { refreshing.value = false; }, 300);
  }
}

function csvCell(value) {
  const text = value == null ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"';
}

function downloadCsv(filename, matrix) {
  const text = matrix.map((line) => line.map(csvCell).join(',')).join('\r\n');
  const blob = new Blob(['\ufeff' + text], { type: 'text/csv;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  URL.revokeObjectURL(url);
}

async function exportCsv() {
  if (exporting.value) return;
  exporting.value = true;
  try {
    if (activeTab.value === 'diff') {
      const head = ['题型', '课程', '题量', '均分', '分值合计', '分值占比'];
      const body = filters.typeName
        ? diffRows.value.map((row) => [row.typeName, row.courseName, row.cnt, row.avgScore, fmtScore(row.scoreSum), sharePct(row.scoreSum)])
        : diffRows.value.map((row) => [row.typeName, '—', row.cnt, '—', fmtScore(row.scoreSum), fmtPct(row.scoreRatio)]);
      downloadCsv('题库结构看板-差异明细.csv', [head].concat(body));
      ElMessage.success('已导出 ' + body.length + ' 条差异明细');
    } else {
      const data = await call(SVC.gap, {
        typeName: filters.typeName || '',
        courseStatus: gapFilter.value || '',
        courseName: gapCourseFilter.value || '',
        page: 1,
        perPage: 200
      });
      const rows = toRows(data).rows;
      const head = ['题号', '题干', '题型', '难度', '分值', '题目状态', '所属课程', '课程状态'];
      const body = rows.map((row) => [
        row.questionCode, plain(row.questionStem), row.typeName, row.difficulty,
        fmtScore(row.questionScore), row.questionStatus, row.courseName, row.courseStatus
      ]);
      downloadCsv('题库结构看板-缺口清单.csv', [head].concat(body));
      ElMessage.success('已导出 ' + body.length + ' 条缺口试题');
    }
  } catch (err) {
    ElMessage.error('导出失败，请重试');
  } finally {
    exporting.value = false;
  }
}

async function goQuality() {
  const params = {
    courseStatus: '草稿',
    courseName: gapCourseFilter.value || '',
    typeName: filters.typeName || ''
  };
  try {
    await ElMessageBox.confirm(
      '将带着当前筛选（题型 ' + (params.typeName || '全部') + ' · 课程 ' + (params.courseName || '全部')
        + '）进入「试题录入质检工作台」继续补录草稿题。该工作台是独立页面，本页不写库。',
      '草稿待补录',
      { confirmButtonText: '前往质检台', cancelButtonText: '留在看板', type: 'info' }
    );
  } catch (err) {
    return;
  }
  try {
    await router.push({
      path: '/dynamic/lc_question_lnfumi/tk-zhijian',
      query: { courseStatus: params.courseStatus, courseName: params.courseName, typeName: params.typeName }
    });
  } catch (err) {
    ElMessage.warning('质检台（tk-zhijian）尚未发布，已保留当前筛选');
  }
}

onMounted(() => {
  refreshAll();
});

return (_ctx, _cache) => {
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[16] || (_cache[16] = createElementVNode("div", { class: "jg-hero__main" }, [
        createElementVNode("h1", { class: "jg-hero__title" }, "题库结构看板"),
        createElementVNode("p", { class: "jg-hero__sub" }, "题量 vs 分值贡献双期对照 · 5×3 难易配比 · 课程与知识点缺口定位")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        (filters.typeName)
          ? (openBlock(), createElementBlock("span", _hoisted_4, [
              _cache[13] || (_cache[13] = createTextVNode(" 题型 ", -1)),
              createElementVNode("b", null, toDisplayString(filters.typeName), 1),
              createElementVNode("i", {
                class: "jg-chip__x",
                title: "清除题型",
                onClick: clearType
              }, "×")
            ]))
          : createCommentVNode("", true),
        (filters.diffName)
          ? (openBlock(), createElementBlock("span", _hoisted_5, [
              _cache[14] || (_cache[14] = createTextVNode(" 难度 ", -1)),
              createElementVNode("b", null, toDisplayString(filters.diffName), 1),
              createElementVNode("i", {
                class: "jg-chip__x",
                title: "清除难度",
                onClick: clearDiff
              }, "×")
            ]))
          : createCommentVNode("", true),
        (filters.courseStatus)
          ? (openBlock(), createElementBlock("span", _hoisted_6, [
              _cache[15] || (_cache[15] = createTextVNode(" 课程状态 ", -1)),
              createElementVNode("b", null, toDisplayString(statusLabel(filters.courseStatus)), 1),
              createElementVNode("i", {
                class: "jg-chip__x",
                title: "清除课程状态",
                onClick: clearCourseStatus
              }, "×")
            ]))
          : createCommentVNode("", true),
        (!filters.typeName && !filters.diffName && !filters.courseStatus)
          ? (openBlock(), createElementBlock("span", _hoisted_7, " 点差异条或矩阵格即可定位薄弱题型 "))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "jg-btn jg-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["jg-spin", { 'is-on': refreshing.value }])
          }, "↻", 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_10),
        createElementVNode("button", {
          class: "jg-btn jg-btn--ghost",
          disabled: !exportable.value || exporting.value,
          onClick: exportCsv
        }, toDisplayString(exporting.value ? '导出中' : '导出'), 9, _hoisted_11),
        createElementVNode("button", {
          class: "jg-btn jg-btn--primary",
          onClick: goQuality
        }, "草稿待补录")
      ])
    ]),
    createElementVNode("div", _hoisted_12, [
      createElementVNode("section", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          _cache[25] || (_cache[25] = createElementVNode("div", { class: "jg-panel__head" }, [
            createElementVNode("h2", { class: "jg-panel__title" }, "题量结构与分值贡献对照"),
            createElementVNode("span", { class: "jg-panel__hint" }, "差异 = 分值占比 − 题量占比")
          ], -1)),
          (pairStatus.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_15))
            : (pairStatus.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_16, [
                  _cache[17] || (_cache[17] = createElementVNode("span", { class: "jg-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_17, toDisplayString(pairError.value || '题库结构读取失败'), 1),
                  createElementVNode("button", {
                    class: "jg-btn jg-btn--ghost",
                    onClick: loadPair
                  }, "重试")
                ]))
              : (pairRows.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    _cache[22] || (_cache[22] = createElementVNode("div", { class: "jg-pair__cols" }, [
                      createElementVNode("span", null, "题型"),
                      createElementVNode("span", null, "题量（占比）"),
                      createElementVNode("span", null, "分值（贡献）"),
                      createElementVNode("span", null, "差异条"),
                      createElementVNode("span", { class: "is-num" }, "差异 pp")
                    ], -1)),
                    createElementVNode("ul", _hoisted_19, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(pairRows.value, (row) => {
                        return (openBlock(), createElementBlock("li", {
                          key: row.typeName,
                          class: normalizeClass(["jg-pair__row", { 'is-active': filters.typeName === row.typeName }]),
                          onClick: $event => (selectType(row.typeName))
                        }, [
                          createElementVNode("span", {
                            class: "jg-pair__name",
                            title: row.typeName
                          }, toDisplayString(row.typeName || '未分类'), 9, _hoisted_21),
                          createElementVNode("span", _hoisted_22, [
                            createElementVNode("b", _hoisted_23, toDisplayString(row.cnt), 1),
                            createElementVNode("span", _hoisted_24, [
                              createElementVNode("span", {
                                class: "jg-pair__fill jg-pair__fill--cnt",
                                style: normalizeStyle({ width: barWidth(row.cntRatio, 1) })
                              }, null, 4)
                            ]),
                            createElementVNode("em", _hoisted_25, toDisplayString(fmtPct(row.cntRatio)), 1)
                          ]),
                          createElementVNode("span", _hoisted_26, [
                            createElementVNode("b", _hoisted_27, toDisplayString(fmtScore(row.scoreSum)), 1),
                            createElementVNode("span", _hoisted_28, [
                              createElementVNode("span", {
                                class: "jg-pair__fill jg-pair__fill--score",
                                style: normalizeStyle({ width: barWidth(row.scoreRatio, 2.6) })
                              }, null, 4)
                            ]),
                            createElementVNode("em", _hoisted_29, toDisplayString(fmtPct(row.scoreRatio)), 1)
                          ]),
                          createElementVNode("span", {
                            class: "jg-diffbar",
                            title: '差异 ' + fmtPp(row.diffPp)
                          }, [
                            _cache[18] || (_cache[18] = createElementVNode("span", { class: "jg-diffbar__axis" }, null, -1)),
                            createElementVNode("span", {
                              class: normalizeClass(["jg-diffbar__fill", row.diffPp >= 0 ? 'is-plus' : 'is-minus']),
                              style: normalizeStyle(diffStyle(row.diffPp))
                            }, null, 6)
                          ], 8, _hoisted_30),
                          createElementVNode("span", {
                            class: normalizeClass(["jg-pair__pp", row.diffPp >= 0 ? 'is-plus' : 'is-minus'])
                          }, toDisplayString(fmtPp(row.diffPp)), 3)
                        ], 10, _hoisted_20))
                      }), 128))
                    ]),
                    createElementVNode("div", _hoisted_31, [
                      _cache[19] || (_cache[19] = createElementVNode("span", null, "合计", -1)),
                      createElementVNode("span", null, toDisplayString(pairTotal.value.cnt) + " 题 · " + toDisplayString(fmtPct(100)), 1),
                      createElementVNode("span", null, toDisplayString(fmtScore(pairTotal.value.scoreSum)) + " 分 · 100.0%", 1),
                      _cache[20] || (_cache[20] = createElementVNode("span", { class: "jg-pair__total-note" }, "分值差最大的题型会被⑤差异原因第 1 行点名", -1)),
                      _cache[21] || (_cache[21] = createElementVNode("span", { class: "is-num" }, "0.0pp", -1))
                    ])
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_32, [
                    _cache[23] || (_cache[23] = createElementVNode("p", { class: "jg-empty__main" }, "题库还没有试题", -1)),
                    _cache[24] || (_cache[24] = createElementVNode("p", { class: "jg-empty__sub" }, "结构对照需要先有题，录入一道再回来看", -1)),
                    createElementVNode("button", {
                      class: "jg-btn jg-btn--ghost",
                      onClick: _cache[0] || (_cache[0] = $event => (openForm('add', null)))
                    }, "去录入试题")
                  ]))
        ]),
        createElementVNode("div", _hoisted_33, [
          _cache[28] || (_cache[28] = createElementVNode("div", { class: "jg-panel__head" }, [
            createElementVNode("h2", { class: "jg-panel__title" }, "标注覆盖结论"),
            createElementVNode("span", { class: "jg-panel__hint" }, "C07 知识点标注复核")
          ], -1)),
          (coverStatus.value === 'loading')
            ? (openBlock(), createElementBlock("div", _hoisted_34))
            : (coverStatus.value === 'error')
              ? (openBlock(), createElementBlock("div", _hoisted_35, [
                  _cache[26] || (_cache[26] = createElementVNode("span", { class: "jg-error__icon" }, "!", -1)),
                  createElementVNode("p", _hoisted_36, toDisplayString(coverError.value || '覆盖结论读取失败'), 1),
                  createElementVNode("button", {
                    class: "jg-btn jg-btn--ghost",
                    onClick: loadCover
                  }, "重试")
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_37, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(coverCards.value, (card) => {
                    return (openBlock(), createElementBlock("article", {
                      key: card.key,
                      class: normalizeClass(["jg-cover__card", ['jg-cover__card--' + card.tone, { 'is-selected': card.selected }]])
                    }, [
                      _cache[27] || (_cache[27] = createElementVNode("span", { class: "jg-cover__bar" }, null, -1)),
                      createElementVNode("div", _hoisted_38, [
                        createElementVNode("div", _hoisted_39, toDisplayString(card.label), 1),
                        createElementVNode("div", _hoisted_40, [
                          createTextVNode(toDisplayString(card.value), 1),
                          createElementVNode("em", null, toDisplayString(card.unit), 1)
                        ]),
                        createElementVNode("div", _hoisted_41, toDisplayString(card.note), 1)
                      ]),
                      createElementVNode("button", {
                        class: "jg-btn jg-btn--link",
                        onClick: $event => (card.action())
                      }, toDisplayString(card.actionText), 9, _hoisted_42)
                    ], 2))
                  }), 128))
                ]))
        ])
      ]),
      createElementVNode("section", _hoisted_43, [
        createElementVNode("div", _hoisted_44, [
          createElementVNode("div", _hoisted_45, [
            _cache[34] || (_cache[34] = createElementVNode("div", { class: "jg-panel__head" }, [
              createElementVNode("h2", { class: "jg-panel__title" }, "题型 × 难度 配比"),
              createElementVNode("span", { class: "jg-panel__hint" }, "每格题数 · 点击下钻题单")
            ], -1)),
            (matrixStatus.value === 'loading')
              ? (openBlock(), createElementBlock("div", _hoisted_46))
              : (matrixStatus.value === 'error')
                ? (openBlock(), createElementBlock("div", _hoisted_47, [
                    _cache[29] || (_cache[29] = createElementVNode("span", { class: "jg-error__icon" }, "!", -1)),
                    createElementVNode("p", _hoisted_48, toDisplayString(matrixError.value || '配比矩阵读取失败'), 1),
                    createElementVNode("button", {
                      class: "jg-btn jg-btn--ghost",
                      onClick: loadMatrix
                    }, "重试")
                  ]))
                : (matrixTypes.value.length)
                  ? (openBlock(), createElementBlock("div", {
                      key: 2,
                      class: "jg-grid",
                      onKeydown: onGridKey
                    }, [
                      _cache[30] || (_cache[30] = createElementVNode("div", { class: "jg-grid__corner" }, "题型 \\ 难度", -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(diffColumns.value, (diff) => {
                        return (openBlock(), createElementBlock("div", {
                          key: 'h-' + diff,
                          class: "jg-grid__head"
                        }, toDisplayString(diff), 1))
                      }), 128)),
                      _cache[31] || (_cache[31] = createElementVNode("div", { class: "jg-grid__head jg-grid__head--sum" }, "合计", -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(matrixTypes.value, (type) => {
                        return (openBlock(), createElementBlock(Fragment, {
                          key: 'r-' + type
                        }, [
                          createElementVNode("div", {
                            class: "jg-grid__rowhead",
                            title: type
                          }, toDisplayString(type), 9, _hoisted_49),
                          (openBlock(true), createElementBlock(Fragment, null, renderList(diffColumns.value, (diff) => {
                            return (openBlock(), createElementBlock("button", {
                              key: type + '-' + diff,
                              class: normalizeClass(["jg-grid__cell", cellClass(type, diff)]),
                              title: type + ' × ' + diff + '：' + cellCount(type, diff) + ' 题',
                              tabindex: 0,
                              onClick: $event => (openDrill(type, diff)),
                              onKeydown: withKeys(withModifiers($event => (openDrill(type, diff)), ["prevent"]), ["enter"])
                            }, [
                              createElementVNode("span", _hoisted_51, toDisplayString(cellCount(type, diff)), 1)
                            ], 42, _hoisted_50))
                          }), 128)),
                          createElementVNode("div", _hoisted_52, toDisplayString(typeSum(type)), 1)
                        ], 64))
                      }), 128)),
                      _cache[32] || (_cache[32] = createElementVNode("div", { class: "jg-grid__rowhead jg-grid__rowhead--sum" }, "合计", -1)),
                      (openBlock(true), createElementBlock(Fragment, null, renderList(diffColumns.value, (diff) => {
                        return (openBlock(), createElementBlock("div", {
                          key: 'f-' + diff,
                          class: "jg-grid__sum jg-grid__sum--foot"
                        }, toDisplayString(diffSum(diff)), 1))
                      }), 128)),
                      createElementVNode("div", _hoisted_53, toDisplayString(matrixTotal.value), 1)
                    ], 32))
                  : (openBlock(), createElementBlock("div", _hoisted_54, [...(_cache[33] || (_cache[33] = [
                      createElementVNode("p", { class: "jg-empty__main" }, "还没有可统计的配比", -1),
                      createElementVNode("p", { class: "jg-empty__sub" }, "题型与难度都填齐后这里才有格子", -1)
                    ]))]))
          ]),
          (causes.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_55, [
                _cache[35] || (_cache[35] = createElementVNode("div", { class: "jg-panel__head" }, [
                  createElementVNode("h2", { class: "jg-panel__title" }, "差异原因"),
                  createElementVNode("span", { class: "jg-panel__hint" }, "点「定位」直接收窄到具体行")
                ], -1)),
                createElementVNode("ul", _hoisted_56, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(causes.value, (cause) => {
                    return (openBlock(), createElementBlock("li", {
                      key: cause.key,
                      class: normalizeClass(["jg-causes__row", 'is-' + cause.tone])
                    }, [
                      createElementVNode("span", _hoisted_57, toDisplayString(cause.icon), 1),
                      createElementVNode("span", _hoisted_58, toDisplayString(cause.label), 1),
                      createElementVNode("span", _hoisted_59, toDisplayString(cause.count), 1),
                      createElementVNode("button", {
                        class: "jg-btn jg-btn--ghost jg-btn--sm",
                        onClick: $event => (openCause(cause))
                      }, "定位", 8, _hoisted_60)
                    ], 2))
                  }), 128))
                ])
              ]))
            : (pairStatus.value === 'ok' && coverStatus.value === 'ok')
              ? (openBlock(), createElementBlock("div", _hoisted_61, [...(_cache[36] || (_cache[36] = [
                  createElementVNode("span", { class: "jg-causes__icon is-ok" }, "✓", -1),
                  createElementVNode("span", null, "本批未发现结构性问题：题型分值配比、课程挂题与知识点标注均在阈值内。", -1)
                ]))]))
              : (openBlock(), createElementBlock("div", _hoisted_62, [...(_cache[37] || (_cache[37] = [
                  createElementVNode("div", { class: "jg-skeleton jg-skeleton--rows" }, null, -1)
                ]))]))
        ]),
        createElementVNode("div", _hoisted_63, [
          createVNode(_component_el_tabs, {
            modelValue: activeTab.value,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((activeTab).value = $event)),
            class: "jg-tabs",
            onTabChange: onTabChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                label: "差异明细",
                name: "diff"
              }, {
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_64, [
                    createElementVNode("span", _hoisted_65, toDisplayString(filters.typeName ? filters.typeName + ' · 课程行（' + diffPage.total + ' 条）' : '五题型汇总（5 条）'), 1),
                    (filters.typeName)
                      ? (openBlock(), createElementBlock("button", {
                          key: 0,
                          class: "jg-btn jg-btn--link",
                          onClick: clearType
                        }, "还原全量"))
                      : createCommentVNode("", true)
                  ]),
                  (diffLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_66))
                    : (diffError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_67, [
                          _cache[38] || (_cache[38] = createElementVNode("span", { class: "jg-error__icon" }, "!", -1)),
                          createElementVNode("p", _hoisted_68, toDisplayString(diffError.value), 1),
                          createElementVNode("button", {
                            class: "jg-btn jg-btn--ghost",
                            onClick: loadDiff
                          }, "重试")
                        ]))
                      : (diffRows.value.length)
                        ? (openBlock(), createElementBlock("table", _hoisted_69, [
                            createElementVNode("thead", null, [
                              createElementVNode("tr", null, [
                                createElementVNode("th", null, toDisplayString(filters.typeName ? '课程' : '题型'), 1),
                                (filters.typeName)
                                  ? (openBlock(), createElementBlock("th", _hoisted_70, "课程状态"))
                                  : createCommentVNode("", true),
                                (filters.typeName)
                                  ? (openBlock(), createElementBlock("th", _hoisted_71, "题型"))
                                  : createCommentVNode("", true),
                                _cache[39] || (_cache[39] = createElementVNode("th", { class: "is-num" }, "题量", -1)),
                                (filters.typeName)
                                  ? (openBlock(), createElementBlock("th", _hoisted_72, "均分"))
                                  : createCommentVNode("", true),
                                _cache[40] || (_cache[40] = createElementVNode("th", { class: "is-num" }, "分值合计", -1)),
                                _cache[41] || (_cache[41] = createElementVNode("th", { class: "is-num" }, "分值占比", -1))
                              ])
                            ]),
                            createElementVNode("tbody", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(diffRows.value, (row, idx) => {
                                return (openBlock(), createElementBlock("tr", {
                                  key: rowKey(row, idx),
                                  class: "jg-table__row"
                                }, [
                                  createElementVNode("td", _hoisted_73, [
                                    (filters.typeName)
                                      ? (openBlock(), createElementBlock("a", {
                                          key: 0,
                                          class: "jg-link",
                                          onClick: $event => (openForm('view', row))
                                        }, toDisplayString(row.courseName), 9, _hoisted_74))
                                      : (openBlock(), createElementBlock("span", _hoisted_75, toDisplayString(row.typeName), 1))
                                  ]),
                                  (filters.typeName)
                                    ? (openBlock(), createElementBlock("td", _hoisted_76, [
                                        createElementVNode("span", {
                                          class: normalizeClass(["jg-tag", tagClass(row.courseStatus)])
                                        }, toDisplayString(row.courseStatus), 3)
                                      ]))
                                    : createCommentVNode("", true),
                                  (filters.typeName)
                                    ? (openBlock(), createElementBlock("td", _hoisted_77, toDisplayString(row.typeName), 1))
                                    : createCommentVNode("", true),
                                  createElementVNode("td", _hoisted_78, toDisplayString(row.cnt), 1),
                                  (filters.typeName)
                                    ? (openBlock(), createElementBlock("td", _hoisted_79, toDisplayString(row.avgScore), 1))
                                    : createCommentVNode("", true),
                                  createElementVNode("td", _hoisted_80, toDisplayString(fmtScore(row.scoreSum)), 1),
                                  createElementVNode("td", _hoisted_81, toDisplayString(sharePct(row.scoreSum)), 1)
                                ]))
                              }), 128))
                            ])
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_82, [
                            _cache[42] || (_cache[42] = createElementVNode("p", { class: "jg-empty__main" }, "该题型下没有课程行", -1)),
                            _cache[43] || (_cache[43] = createElementVNode("p", { class: "jg-empty__sub" }, "可能是课程关系未绑定，或该题型暂时没有题", -1)),
                            createElementVNode("button", {
                              class: "jg-btn jg-btn--ghost",
                              onClick: clearType
                            }, "清除筛选")
                          ])),
                  createElementVNode("div", _hoisted_83, [
                    createVNode(_component_el_pagination, {
                      "current-page": diffPage.page,
                      "onUpdate:currentPage": _cache[1] || (_cache[1] = $event => ((diffPage.page) = $event)),
                      "page-size": diffPage.perPage,
                      "onUpdate:pageSize": _cache[2] || (_cache[2] = $event => ((diffPage.perPage) = $event)),
                      "page-sizes": [8, 20, 50],
                      total: diffPage.total,
                      layout: "total, sizes, prev, pager, next",
                      background: "",
                      small: "",
                      onCurrentChange: loadDiff,
                      onSizeChange: onDiffSize
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_tab_pane, {
                label: "缺口清单",
                name: "gap"
              }, {
                default: withCtx(() => [
                  createElementVNode("div", _hoisted_84, [
                    createVNode(_component_el_select, {
                      modelValue: gapFilter.value,
                      "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((gapFilter).value = $event)),
                      size: "small",
                      class: "jg-select",
                      placeholder: "课程状态",
                      onChange: onGapFilterChange
                    }, {
                      default: withCtx(() => [
                        createVNode(_component_el_option, {
                          label: "非启用（停用+草稿）",
                          value: "非启用"
                        }),
                        createVNode(_component_el_option, {
                          label: "停用",
                          value: "停用"
                        }),
                        createVNode(_component_el_option, {
                          label: "草稿",
                          value: "草稿"
                        })
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    createVNode(_component_el_select, {
                      modelValue: gapCourseFilter.value,
                      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((gapCourseFilter).value = $event)),
                      size: "small",
                      class: "jg-select jg-select--wide",
                      placeholder: "全部非启用课程",
                      clearable: "",
                      onChange: onGapFilterChange
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(gapCourses.value, (item) => {
                          return (openBlock(), createBlock(_component_el_option, {
                            key: item.courseName,
                            label: item.courseName + '（' + item.cnt + ' 题 / ' + item.courseStatus + '）',
                            value: item.courseName
                          }, null, 8, ["label", "value"]))
                        }), 128))
                      ]),
                      _: 1
                    }, 8, ["modelValue"]),
                    createElementVNode("button", {
                      class: "jg-btn jg-btn--link",
                      onClick: resetGapFilters
                    }, "清除筛选")
                  ]),
                  (gapLoading.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_85))
                    : (gapError.value)
                      ? (openBlock(), createElementBlock("div", _hoisted_86, [
                          _cache[44] || (_cache[44] = createElementVNode("span", { class: "jg-error__icon" }, "!", -1)),
                          createElementVNode("p", _hoisted_87, toDisplayString(gapError.value), 1),
                          createElementVNode("button", {
                            class: "jg-btn jg-btn--ghost",
                            onClick: loadGap
                          }, "重试")
                        ]))
                      : (gapRows.value.length)
                        ? (openBlock(), createElementBlock("table", _hoisted_88, [
                            _cache[45] || (_cache[45] = createElementVNode("thead", null, [
                              createElementVNode("tr", null, [
                                createElementVNode("th", null, "题号"),
                                createElementVNode("th", null, "题干"),
                                createElementVNode("th", null, "题型"),
                                createElementVNode("th", null, "难度"),
                                createElementVNode("th", { class: "is-num" }, "分值"),
                                createElementVNode("th", null, "题目状态"),
                                createElementVNode("th", null, "所属课程"),
                                createElementVNode("th", null, "课程状态")
                              ])
                            ], -1)),
                            createElementVNode("tbody", null, [
                              (openBlock(true), createElementBlock(Fragment, null, renderList(gapRows.value, (row) => {
                                return (openBlock(), createElementBlock("tr", {
                                  key: row.id,
                                  class: normalizeClass(["jg-table__row", { 'is-group-first': row.courseName !== prevCourse(row) }])
                                }, [
                                  createElementVNode("td", null, [
                                    createElementVNode("a", {
                                      class: "jg-link jg-link--code",
                                      onClick: $event => (openForm('view', row))
                                    }, toDisplayString(row.questionCode), 9, _hoisted_89)
                                  ]),
                                  createElementVNode("td", {
                                    class: "jg-cell-stem",
                                    title: plain(row.questionStem)
                                  }, toDisplayString(plain(row.questionStem)), 9, _hoisted_90),
                                  createElementVNode("td", null, toDisplayString(row.typeName), 1),
                                  createElementVNode("td", null, toDisplayString(row.difficulty), 1),
                                  createElementVNode("td", _hoisted_91, toDisplayString(fmtScore(row.questionScore)), 1),
                                  createElementVNode("td", null, [
                                    createElementVNode("span", {
                                      class: normalizeClass(["jg-tag", tagClass(row.questionStatus)])
                                    }, toDisplayString(row.questionStatus), 3)
                                  ]),
                                  createElementVNode("td", {
                                    class: "jg-cell-main",
                                    title: row.courseName
                                  }, toDisplayString(row.courseName), 9, _hoisted_92),
                                  createElementVNode("td", null, [
                                    createElementVNode("span", {
                                      class: normalizeClass(["jg-tag", tagClass(row.courseStatus)])
                                    }, toDisplayString(row.courseStatus), 3)
                                  ])
                                ], 2))
                              }), 128))
                            ])
                          ]))
                        : (openBlock(), createElementBlock("div", _hoisted_93, [
                            _cache[46] || (_cache[46] = createElementVNode("p", { class: "jg-empty__main" }, "非启用课程下没有挂题", -1)),
                            _cache[47] || (_cache[47] = createElementVNode("p", { class: "jg-empty__sub" }, "停用与草稿课程都没有试题，结构上是干净的状态", -1)),
                            createElementVNode("button", {
                              class: "jg-btn jg-btn--ghost",
                              onClick: _cache[5] || (_cache[5] = $event => (activeTab.value = 'diff'))
                            }, "回到差异明细")
                          ])),
                  createElementVNode("div", _hoisted_94, [
                    createVNode(_component_el_pagination, {
                      "current-page": gapPage.page,
                      "onUpdate:currentPage": _cache[6] || (_cache[6] = $event => ((gapPage.page) = $event)),
                      "page-size": gapPage.perPage,
                      "onUpdate:pageSize": _cache[7] || (_cache[7] = $event => ((gapPage.perPage) = $event)),
                      "page-sizes": [8, 20, 50],
                      total: gapPage.total,
                      layout: "total, sizes, prev, pager, next",
                      background: "",
                      small: "",
                      onCurrentChange: loadGap,
                      onSizeChange: onGapSize
                    }, null, 8, ["current-page", "page-size", "total"])
                  ])
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["modelValue"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: drill.open,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((drill.open) = $event)),
      title: drill.title,
      width: "90%",
      class: "jg-dialog",
      "append-to-body": "",
      "destroy-on-close": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "jg-btn jg-btn--ghost",
          onClick: _cache[10] || (_cache[10] = $event => (drill.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_95, toDisplayString(drill.tip), 1),
        (drill.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_96))
          : (drill.error)
            ? (openBlock(), createElementBlock("div", _hoisted_97, [
                _cache[48] || (_cache[48] = createElementVNode("span", { class: "jg-error__icon" }, "!", -1)),
                createElementVNode("p", _hoisted_98, toDisplayString(drill.error), 1),
                createElementVNode("button", {
                  class: "jg-btn jg-btn--ghost",
                  onClick: loadDrill
                }, "重试")
              ]))
            : (drill.rows.length)
              ? (openBlock(), createElementBlock("table", _hoisted_99, [
                  createElementVNode("thead", null, [
                    createElementVNode("tr", null, [
                      (drill.kind === 'points')
                        ? (openBlock(), createElementBlock("th", _hoisted_100, "知识点"))
                        : createCommentVNode("", true),
                      (drill.kind === 'points')
                        ? (openBlock(), createElementBlock("th", _hoisted_101, "知识点编码"))
                        : createCommentVNode("", true),
                      (drill.kind === 'points')
                        ? (openBlock(), createElementBlock("th", _hoisted_102, "层级"))
                        : createCommentVNode("", true),
                      (drill.kind === 'points')
                        ? (openBlock(), createElementBlock("th", _hoisted_103, "标注数"))
                        : createCommentVNode("", true),
                      (drill.kind === 'points')
                        ? (openBlock(), createElementBlock("th", _hoisted_104, "知识点状态"))
                        : createCommentVNode("", true),
                      (drill.kind === 'single')
                        ? (openBlock(), createElementBlock("th", _hoisted_105, "题号"))
                        : createCommentVNode("", true),
                      (drill.kind === 'single')
                        ? (openBlock(), createElementBlock("th", _hoisted_106, "题干"))
                        : createCommentVNode("", true),
                      (drill.kind === 'single')
                        ? (openBlock(), createElementBlock("th", _hoisted_107, "题型"))
                        : createCommentVNode("", true),
                      (drill.kind === 'single')
                        ? (openBlock(), createElementBlock("th", _hoisted_108, "难度"))
                        : createCommentVNode("", true),
                      (drill.kind === 'single')
                        ? (openBlock(), createElementBlock("th", _hoisted_109, "标注数"))
                        : createCommentVNode("", true),
                      (drill.kind === 'single')
                        ? (openBlock(), createElementBlock("th", _hoisted_110, "所属课程"))
                        : createCommentVNode("", true),
                      (drill.kind === 'questions')
                        ? (openBlock(), createElementBlock("th", _hoisted_111, "题号"))
                        : createCommentVNode("", true),
                      (drill.kind === 'questions')
                        ? (openBlock(), createElementBlock("th", _hoisted_112, "题干"))
                        : createCommentVNode("", true),
                      (drill.kind === 'questions')
                        ? (openBlock(), createElementBlock("th", _hoisted_113, "题型"))
                        : createCommentVNode("", true),
                      (drill.kind === 'questions')
                        ? (openBlock(), createElementBlock("th", _hoisted_114, "难度"))
                        : createCommentVNode("", true),
                      (drill.kind === 'questions')
                        ? (openBlock(), createElementBlock("th", _hoisted_115, "分值"))
                        : createCommentVNode("", true),
                      (drill.kind === 'questions')
                        ? (openBlock(), createElementBlock("th", _hoisted_116, "状态"))
                        : createCommentVNode("", true),
                      (drill.kind === 'disabled')
                        ? (openBlock(), createElementBlock("th", _hoisted_117, "知识点"))
                        : createCommentVNode("", true),
                      (drill.kind === 'disabled')
                        ? (openBlock(), createElementBlock("th", _hoisted_118, "知识点编码"))
                        : createCommentVNode("", true),
                      (drill.kind === 'disabled')
                        ? (openBlock(), createElementBlock("th", _hoisted_119, "题号"))
                        : createCommentVNode("", true),
                      (drill.kind === 'disabled')
                        ? (openBlock(), createElementBlock("th", _hoisted_120, "题干"))
                        : createCommentVNode("", true),
                      (drill.kind === 'disabled')
                        ? (openBlock(), createElementBlock("th", _hoisted_121, "标注权重"))
                        : createCommentVNode("", true),
                      (drill.kind === 'disabled')
                        ? (openBlock(), createElementBlock("th", _hoisted_122, "标注备注"))
                        : createCommentVNode("", true)
                    ])
                  ]),
                  createElementVNode("tbody", null, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(drill.rows, (row, idx) => {
                      return (openBlock(), createElementBlock("tr", {
                        key: drill.kind + '-' + (row.id || idx),
                        class: "jg-table__row"
                      }, [
                        (drill.kind === 'points')
                          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                              createElementVNode("td", _hoisted_123, toDisplayString(row.pointName), 1),
                              createElementVNode("td", null, toDisplayString(row.pointCode), 1),
                              createElementVNode("td", null, toDisplayString(row.pointLevel), 1),
                              createElementVNode("td", _hoisted_124, [
                                createElementVNode("span", {
                                  class: normalizeClass(["jg-tag", row.markCount > 0 ? 'jg-tag--ok' : 'jg-tag--off'])
                                }, toDisplayString(row.markCount), 3)
                              ]),
                              createElementVNode("td", null, [
                                createElementVNode("span", {
                                  class: normalizeClass(["jg-tag", tagClass(row.pointStatus)])
                                }, toDisplayString(row.pointStatus), 3)
                              ])
                            ], 64))
                          : (drill.kind === 'single')
                            ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                createElementVNode("td", null, [
                                  createElementVNode("a", {
                                    class: "jg-link jg-link--code",
                                    onClick: $event => (openForm('view', row))
                                  }, toDisplayString(row.questionCode), 9, _hoisted_125)
                                ]),
                                createElementVNode("td", {
                                  class: "jg-cell-stem",
                                  title: plain(row.questionStem)
                                }, toDisplayString(plain(row.questionStem)), 9, _hoisted_126),
                                createElementVNode("td", null, toDisplayString(row.typeName), 1),
                                createElementVNode("td", null, toDisplayString(row.difficulty), 1),
                                createElementVNode("td", _hoisted_127, [
                                  createElementVNode("span", _hoisted_128, toDisplayString(row.markCount), 1)
                                ]),
                                createElementVNode("td", _hoisted_129, toDisplayString(row.courseName || '—'), 1)
                              ], 64))
                            : (drill.kind === 'questions')
                              ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                                  createElementVNode("td", null, [
                                    createElementVNode("a", {
                                      class: "jg-link jg-link--code",
                                      onClick: $event => (openForm('view', row))
                                    }, toDisplayString(row.questionCode), 9, _hoisted_130)
                                  ]),
                                  createElementVNode("td", {
                                    class: "jg-cell-stem",
                                    title: plain(row.questionStem)
                                  }, toDisplayString(plain(row.questionStem)), 9, _hoisted_131),
                                  createElementVNode("td", null, toDisplayString(row.typeName), 1),
                                  createElementVNode("td", null, toDisplayString(row.difficulty), 1),
                                  createElementVNode("td", _hoisted_132, toDisplayString(fmtScore(row.questionScore)), 1),
                                  createElementVNode("td", null, [
                                    createElementVNode("span", {
                                      class: normalizeClass(["jg-tag", tagClass(row.questionStatus)])
                                    }, toDisplayString(row.questionStatus), 3)
                                  ])
                                ], 64))
                              : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                                  createElementVNode("td", _hoisted_133, toDisplayString(row.pointName), 1),
                                  createElementVNode("td", null, toDisplayString(row.pointCode), 1),
                                  createElementVNode("td", null, [
                                    createElementVNode("a", {
                                      class: "jg-link jg-link--code",
                                      onClick: $event => (openDisabledForm(row))
                                    }, toDisplayString(row.questionCode), 9, _hoisted_134)
                                  ]),
                                  createElementVNode("td", {
                                    class: "jg-cell-stem",
                                    title: plain(row.questionStem)
                                  }, toDisplayString(plain(row.questionStem)), 9, _hoisted_135),
                                  createElementVNode("td", _hoisted_136, toDisplayString(row.pointWeight), 1),
                                  createElementVNode("td", {
                                    class: "jg-cell-note",
                                    title: row.markRemark
                                  }, toDisplayString(row.markRemark), 9, _hoisted_137)
                                ], 64))
                      ]))
                    }), 128))
                  ])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_138, [
                  createElementVNode("p", _hoisted_139, toDisplayString(drill.emptyMain), 1),
                  createElementVNode("p", _hoisted_140, toDisplayString(drill.emptySub), 1)
                ])),
        (drill.total > drill.perPage)
          ? (openBlock(), createElementBlock("div", _hoisted_141, [
              createVNode(_component_el_pagination, {
                "current-page": drill.page,
                "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((drill.page) = $event)),
                "page-size": drill.perPage,
                total: drill.total,
                layout: "total, prev, pager, next",
                background: "",
                small: "",
                onCurrentChange: loadDrill
              }, null, 8, ["current-page", "page-size", "total"])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "title"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((formDlg.open) = $event)),
      title: formDlg.title,
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "jg-dialog"
    }, {
      default: withCtx(() => [
        _cache[49] || (_cache[49] = createElementVNode("p", { class: "jg-dialog__tip" }, "新增与查看都使用平台生成的表单页渲染，字段校验、字典翻译与权限由生成页负责，本页不手写 CRUD 表单。", -1)),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-cfd8ed60"]]);

export { Page, Page as default };
