const { computed, ref, reactive, watch, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createCommentVNode, createVNode, withKeys, createTextVNode, Fragment, renderList, withDirectives, withCtx, createBlock, vShow, nextTick  } = window.__HC_VUE__ || {};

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
const _hoisted_3 = { class: "zj-hero__cur" };
const _hoisted_4 = ["title"];
const _hoisted_5 = {
  key: 1,
  class: "zj-cur__code is-empty"
};
const _hoisted_6 = {
  key: 2,
  class: "zj-tag zj-tag--warn"
};
const _hoisted_7 = { class: "zj-hero__tools" };
const _hoisted_8 = { class: "zj-hero__time" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "zj-metrics" };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "zj-metric__body" };
const _hoisted_13 = { class: "zj-metric__label" };
const _hoisted_14 = { class: "zj-metric__num" };
const _hoisted_15 = { class: "zj-metric__hint" };
const _hoisted_16 = { class: "zj-steps" };
const _hoisted_17 = ["onClick"];
const _hoisted_18 = { class: "zj-step__dot" };
const _hoisted_19 = { class: "zj-step__text" };
const _hoisted_20 = {
  key: 0,
  class: "zj-step__line"
};
const _hoisted_21 = { class: "zj-stage" };
const _hoisted_22 = {
  key: 0,
  class: "zj-skeleton"
};
const _hoisted_23 = {
  key: 1,
  class: "zj-error"
};
const _hoisted_24 = { class: "zj-panel" };
const _hoisted_25 = { class: "zj-form__row" };
const _hoisted_26 = {
  key: 0,
  class: "zj-field-err"
};
const _hoisted_27 = {
  key: 1,
  class: "zj-field-ok"
};
const _hoisted_28 = { class: "zj-form__row" };
const _hoisted_29 = { class: "zj-panel" };
const _hoisted_30 = { class: "zj-panel__head" };
const _hoisted_31 = { class: "zj-rulebar__type" };
const _hoisted_32 = { class: "zj-rulebar__expect" };
const _hoisted_33 = {
  key: 0,
  class: "zj-rulebar__bad"
};
const _hoisted_34 = { class: "zj-opt__tools" };
const _hoisted_35 = ["disabled"];
const _hoisted_36 = {
  key: 0,
  class: "zj-opt__tip"
};
const _hoisted_37 = {
  key: 1,
  class: "zj-opt__tip"
};
const _hoisted_38 = {
  key: 0,
  class: "zj-empty"
};
const _hoisted_39 = ["onClick"];
const _hoisted_40 = {
  key: 2,
  class: "zj-check"
};
const _hoisted_41 = { class: "zj-panel" };
const _hoisted_42 = { class: "zj-selected" };
const _hoisted_43 = { class: "zj-selected__label" };
const _hoisted_44 = ["onClick"];
const _hoisted_45 = {
  key: 0,
  class: "zj-selected__empty"
};
const _hoisted_46 = { class: "zj-opt__tools" };
const _hoisted_47 = {
  key: 0,
  class: "zj-tag zj-tag--on"
};
const _hoisted_48 = {
  key: 1,
  class: "zj-tag zj-tag--off"
};
const _hoisted_49 = { class: "zj-pager" };
const _hoisted_50 = { class: "zj-panel" };
const _hoisted_51 = ["onClick"];
const _hoisted_52 = {
  key: 1,
  class: "zj-muted"
};
const _hoisted_53 = { class: "zj-release" };
const _hoisted_54 = ["disabled"];
const _hoisted_55 = { class: "zj-release__tip" };
const _hoisted_56 = { class: "zj-summary" };
const _hoisted_57 = { class: "zj-summary__cells" };
const _hoisted_58 = { class: "zj-summary__cell" };
const _hoisted_59 = { class: "zj-summary__cell" };
const _hoisted_60 = { class: "zj-summary__cell" };
const _hoisted_61 = { class: "zj-summary__cell" };
const _hoisted_62 = { class: "zj-summary__cell" };
const _hoisted_63 = { class: "zj-summary__acts" };
const _hoisted_64 = {
  key: 0,
  class: "zj-saved"
};
const _hoisted_65 = {
  key: 1,
  class: "zj-saved is-warn"
};
const _hoisted_66 = ["disabled"];
const _hoisted_67 = ["disabled"];
const _hoisted_68 = {
  key: 3,
  class: "zj-btn zj-btn--ghost",
  disabled: true
};
const _hoisted_69 = ["disabled"];
const _hoisted_70 = { class: "zj-resume__tools" };
const _hoisted_71 = {
  key: 0,
  class: "zj-tag zj-tag--warn"
};
const _hoisted_72 = { class: "zj-muted" };
const _hoisted_73 = {
  key: 0,
  class: "zj-loading"
};
const _hoisted_74 = {
  key: 1,
  class: "zj-empty"
};
const _hoisted_75 = ["title"];
const _hoisted_76 = ["onClick"];
const _hoisted_77 = { class: "zj-pager" };
const _hoisted_78 = {
  key: 0,
  class: "zj-formview"
};
const _hoisted_79 = { class: "zj-formview__tip" };
const UNBIND_URL = '/lowCode/data/relations/unbind';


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
  draft: '/api/lc/data-service/tk_zj_draft_list',
  detail: '/api/lc/data-service/tk_zj_q_detail',
  options: '/api/lc/data-service/tk_zj_option_list',
  points: '/api/lc/data-service/tk_zj_point_options',
  courses: '/api/lc/data-service/tk_zj_course_options',
  stat: '/api/lc/data-service/tk_zj_qc_stat',
  qc: '/api/lc/data-service/tk_zj_qc_check',
  qAdd: '/api/lc/data-service/tk_zj_q_add',
  qUpd: '/api/lc/data-service/tk_zj_q_upd',
  qStatus: '/api/lc/data-service/tk_zj_q_status',
  courseBind: '/api/lc/data-service/tk_zj_course_bind',
  optAdd: '/api/lc/data-service/tk_zj_opt_add',
  optUpd: '/api/lc/data-service/tk_zj_opt_upd',
  optDel: '/api/lc/data-service/tk_zj_opt_del',
  optLink: '/api/lc/data-service/tk_zj_opt_link',
  markAdd: '/api/lc/data-service/tk_zj_mark_add',
  markLink: '/api/lc/data-service/tk_zj_mark_link',
  markRemove: '/api/lc/data-service/tk_zj_mark_remove'
};

// 关系行只能走平台接口：数据服务 SQL 被平台屏蔽 delete / drop / alter 等关键字
const typeOptions = ['单选', '多选', '判断', '填空', '简答'];
const difficultyOptions = ['易', '中', '难'];
const statusOptions = ['草稿', '启用', '停用'];

// 与 §〇 B-02 / 第 4 步 R4~R6 同一套口径：单选题恰 1 正确项、多选 ≥2、判断恰 2 项 1 正确、填空/简答 0 项
const TYPE_RULES = {
  单选: { min: 2, max: 8, correctMin: 1, correctMax: 1, allowOption: true, hint: '单选：至少 2 个选项，正确项恰 1 个', expect: '选项 ≥2 条、正确项恰 1 个' },
  多选: { min: 2, max: 8, correctMin: 2, correctMax: 8, allowOption: true, hint: '多选：至少 2 个选项，正确项 ≥2 个', expect: '选项 ≥2 条、正确项 ≥2 个' },
  判断: { min: 2, max: 2, correctMin: 1, correctMax: 1, allowOption: true, hint: '判断：固定 2 个选项，正确项恰 1 个', expect: '选项恰 2 条、正确项恰 1 个' },
  填空: { min: 0, max: 0, correctMin: 0, correctMax: 0, allowOption: false, hint: '填空：不产生选项行（已有的要清掉才能过质检）', expect: '选项 0 条' },
  简答: { min: 0, max: 0, correctMin: 0, correctMax: 0, allowOption: false, hint: '简答：不产生选项行（已有的要清掉才能过质检）', expect: '选项 0 条' }
};

const typeRule = computed(() => TYPE_RULES[form.typeName] || { min: 0, max: 0, correctMin: 0, correctMax: 0, allowOption: false, hint: '先在第 1 步选题型', expect: '先选题型' });

async function call(url, data) {
  const res = await request({ url, method: 'post', data: data || {} });
  if (!res || res.code !== 200) {
    throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  }
  return res.data;
}

function toPage(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = data && Array.isArray(data.rows) ? data.rows : [];
  const total = Number(data && data.total != null ? data.total : rows.length) || 0;
  return { rows, total };
}

function affectedCount(data) {
  if (data == null) return 0;
  if (typeof data === 'number') return data;
  if (Array.isArray(data)) return data.length;
  if (typeof data === 'object') {
    const n = data.affectedRows != null ? data.affectedRows : data.total;
    return Number(n) || 0;
  }
  const num = Number(data);
  return Number.isFinite(num) ? num : 0;
}

function plain(html, limit) {
  const text = String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  return limit ? text.slice(0, limit) : text;
}

function nowText() {
  const d = new Date();
  const p = (n) => String(n).padStart(2, '0');
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
}

async function unbindPair(payload) {
  await request({ url: UNBIND_URL, method: 'post', data: payload });
}

/* ---------- 全局状态 ---------- */
const updatedAt = ref('');
const refreshing = ref(false);
const searchKeyword = ref('');
const stageState = ref('ready'); // ready / loading / error
const stageError = ref('');
const step = ref(1);
const saving = ref(false);
const releasing = ref(false);
const savedAt = ref('');
const dirty = ref(false);
const loadingForm = ref(false);

/* ---------- 当前题 ---------- */
const form = reactive({
  questionId: '',
  code: '',
  stem: '',
  typeName: '',
  difficulty: '易',
  score: 5,
  courseId: '',
  courseName: '',
  status: ''
});
const dupConflict = ref(null);
const dupChecked = ref(false);

const statusTagClass = computed(() => {
  if (form.status === '启用') return 'zj-tag--ok';
  if (form.status === '停用') return 'zj-tag--off';
  if (form.status === '草稿') return 'zj-tag--warn';
  return 'zj-tag--off';
});

watch(
  form,
  () => {
    if (loadingForm.value) return;
    if (form.questionId || form.code) dirty.value = true;
  },
  { deep: true }
);

/* ---------- 指标 ---------- */
const stat = reactive({ questionTotal: 0, draftCount: 0, optionNoise: 0, markMissing: 0, dupCode: 0, enabledCount: 0, scoreBad: 0 });
const metricCards = computed(() => [
  { key: 'draft', label: '草稿待交', value: stat.draftCount, hint: '点开续录', tone: 'tone-a', preset: { status: '草稿' } },
  { key: 'noise', label: '非选择题带选项', value: stat.optionNoise, hint: '需清理选项行', tone: 'tone-b', preset: { qc: 'optionNoise' } },
  { key: 'miss', label: '未挂知识点', value: stat.markMissing, hint: '补第 3 步', tone: 'tone-c', preset: { qc: 'markMissing' } },
  { key: 'dup', label: '编号冲突', value: stat.dupCode, hint: '同编号重复', tone: 'tone-d', preset: { qc: 'dupCode' } }
]);

/* ---------- 步骤条 ---------- */
const optionRows = ref([]);
const selectedPoints = ref([]);
const qcRows = ref([]);
const passCount = computed(() => qcRows.value.filter((r) => r.result === 'PASS').length);
const correctCount = computed(() => optionRows.value.filter((r) => r.isCorrect === '1').length);
const blockedSummary = computed(() => {
  const hit = qcRows.value.find((r) => r.result !== 'PASS');
  return hit ? hit.ruleName + '：' + hit.evidence : '';
});

const step1Done = computed(() => !!form.questionId && !!form.code && !!form.stem);
const step2Done = computed(() => optionErrors.value.length === 0 && (typeRule.value.allowOption ? optionRows.value.length > 0 : optionRows.value.length === 0));
const step3Done = computed(() => selectedPoints.value.length > 0);
const step4Done = computed(() => passCount.value === 7);

const steps = computed(() => [
  { no: 1, title: '题干与基本信息', desc: '必填 ' + [form.stem, form.code, form.typeName, form.difficulty, form.score, form.courseId].filter((v) => v !== '' && v !== null && v !== undefined).length + '/6' },
  { no: 2, title: '选项与正确项', desc: '选项 ' + optionRows.value.length + ' 条 / 正确 ' + correctCount.value + ' 个' },
  { no: 3, title: '知识点标注', desc: '已挂 ' + selectedPoints.value.length + '/3' },
  { no: 4, title: '质检放行', desc: '通过 ' + passCount.value + '/7' }
]);

const doneFlags = computed(() => [step1Done.value, step2Done.value, step3Done.value, step4Done.value]);

function stepClass(s) {
  const done = doneFlags.value[s.no - 1];
  if (done && s.no !== step.value) return 'is-done';
  if (s.no === step.value) return 'is-current';
  return 'is-todo';
}

function goStep(no) {
  if (no >= step.value) return;
  step.value = no;
  loadStage();
}

function prevStep() {
  if (step.value > 1) {
    step.value -= 1;
    loadStage();
  }
}

/* ---------- 课程下拉 ---------- */
const courseOptions = ref([]);
async function searchCourses(keyword) {
  try {
    const data = await call(SVC.courses, { keyword: keyword || '', page: 1, perPage: 10 });
    courseOptions.value = toPage(data).rows;
  } catch (e) {
    ElMessage.error('课程候选加载失败：' + e.message);
  }
}
function onCourseChange(v) {
  const hit = courseOptions.value.find((c) => String(c.courseId) === String(v));
  form.courseName = hit ? hit.courseName : '';
}

/* ---------- 指标刷新 ---------- */
async function loadStat() {
  const data = await call(SVC.stat, {});
  const row = Array.isArray(data) ? data[0] : (data.rows ? data.rows[0] : data);
  Object.assign(stat, row || {});
  updatedAt.value = nowText();
}

/* ---------- 第 1 步 ---------- */
async function checkDup() {
  dupConflict.value = null;
  dupChecked.value = false;
  if (!form.code) return;
  try {
    const data = await call(SVC.detail, { keyword: form.code, page: 1, perPage: 5 });
    const hit = toPage(data).rows.find(
      (r) => String(r.questionCode).toUpperCase() === String(form.code).toUpperCase() && String(r.questionId) !== String(form.questionId)
    );
    if (hit) dupConflict.value = hit;
    else dupChecked.value = true;
  } catch (e) {
    ElMessage.error('编号查重失败：' + e.message);
  }
}

function resumeFromDup() {
  if (!dupConflict.value) return;
  pickResume(dupConflict.value);
}

function onTypeChange() {
  if (!typeRule.value.allowOption) {
    optionRows.value = [];
  }
}

function validateStep1() {
  const errs = [];
  if (!String(form.stem || '').trim()) errs.push('题干不能为空');
  if (!String(form.code || '').trim()) errs.push('试题编号不能为空');
  if (!form.typeName) errs.push('请选择题型');
  if (!form.difficulty) errs.push('请选择难度');
  if (!(Number(form.score) > 0)) errs.push('分值须大于 0');
  if (!form.courseId) errs.push('请选择所属课程');
  return errs;
}

async function saveStep1() {
  const errs = validateStep1();
  if (errs.length) {
    ElMessage.warning(errs[0]);
    return false;
  }
  await checkDup();
  if (dupConflict.value) {
    ElMessage.error('该试题编号已被占用：' + dupConflict.value.questionCode);
    return false;
  }
  saving.value = true;
  try {
    const body = {
      code: form.code.trim(),
      stem: form.stem,
      typeName: form.typeName,
      difficulty: form.difficulty,
      score: Number(form.score)
    };
    let affected = 0;
    if (form.questionId) {
      affected = affectedCount(await call(SVC.qUpd, Object.assign({ questionId: form.questionId }, body)));
    } else {
      affected = affectedCount(await call(SVC.qAdd, body));
      if (affected === 0) {
        ElMessage.error('该编号刚被占用，已刷新清单');
        await checkDup();
        return false;
      }
    }
    if (!form.questionId) {
      const data = await call(SVC.detail, { keyword: form.code.trim(), page: 1, perPage: 5 });
      const hit = toPage(data).rows.find((r) => String(r.questionCode).toUpperCase() === String(form.code).toUpperCase());
      if (hit) form.questionId = hit.questionId;
    }
    if (!form.questionId) {
      ElMessage.error('草稿已保存但回读不到题，请重试');
      return false;
    }
    if (form.courseId) {
      await call(SVC.courseBind, { questionId: form.questionId, courseId: form.courseId });
    }
    await reloadDetail();
    await loadStat();
    savedAt.value = nowText();
    dirty.value = false;
    return true;
  } catch (e) {
    ElMessage.error('保存未成功：' + e.message);
    return false;
  } finally {
    saving.value = false;
  }
}

async function reloadDetail() {
  if (!form.questionId) return null;
  const data = await call(SVC.detail, { questionId: form.questionId, page: 1, perPage: 1 });
  const row = toPage(data).rows[0];
  if (!row) return null;
  loadingForm.value = true;
  form.code = row.questionCode || form.code;
  form.stem = row.questionStem || form.stem;
  form.typeName = row.typeName || form.typeName;
  form.difficulty = row.difficulty || form.difficulty;
  form.score = row.questionScore != null ? Number(row.questionScore) : form.score;
  form.courseId = row.courseId || form.courseId;
  form.courseName = row.courseName || form.courseName;
  form.status = row.questionStatus || '';
  await nextTick();
  loadingForm.value = false;
  return row;
}

/* ---------- 第 2 步 ---------- */
const optionErrors = computed(() => {
  const out = [];
  const rule = typeRule.value;
  if (!form.typeName) return out;
  if (!rule.allowOption) {
    if (optionRows.value.length > 0) out.push('该题型不产生选项行，清掉 ' + optionRows.value.length + ' 条后再继续');
    return out;
  }
  if (optionRows.value.length < rule.min) out.push('选项不足：至少 ' + rule.min + ' 条');
  if (optionRows.value.length > rule.max) out.push('选项过多：最多 ' + rule.max + ' 条');
  optionRows.value.forEach((r, i) => {
    if (!String(r.optionContent || '').trim()) out.push('第 ' + (i + 1) + ' 行选项内容为空');
  });
  if (correctCount.value < rule.correctMin) out.push('正确项不足：至少 ' + rule.correctMin + ' 个');
  if (correctCount.value > rule.correctMax) out.push('正确项过多：最多 ' + rule.correctMax + ' 个');
  return out;
});

async function loadOptions() {
  if (!form.questionId) {
    optionRows.value = [];
    return;
  }
  const data = await call(SVC.options, { questionId: form.questionId, page: 1, perPage: 50 });
  optionRows.value = toPage(data).rows.map((r) => ({
    optionId: r.optionId,
    optionNo: r.optionNo != null ? Number(r.optionNo) : 0,
    optionContent: r.optionContent || '',
    isCorrect: String(r.isCorrect) === '1' ? '1' : '0',
    optionScore: r.optionScore != null ? Number(r.optionScore) : 0,
    optionRemark: r.optionRemark || ''
  }));
}

function addOptionRow() {
  const rule = typeRule.value;
  if (!rule.allowOption) return;
  if (optionRows.value.length >= rule.max) {
    ElMessage.warning('该题型最多 ' + rule.max + ' 条选项');
    return;
  }
  const nextNo = optionRows.value.length + 1;
  optionRows.value.push({ optionId: '', optionNo: nextNo, optionContent: '', isCorrect: '0', optionScore: 0, optionRemark: '' });
  dirty.value = true;
}

async function removeOptionRow(row, index) {
  try {
    await ElMessageBox.confirm(
      '确定删掉第 ' + row.optionNo + ' 行选项？保存时该行会被软删除并解绑关系。',
      '删选项行',
      { type: 'warning', confirmButtonText: '删行', cancelButtonText: '取消' }
    );
  } catch (e) {
    return;
  }
  if (row.optionId && form.questionId) {
    try {
      await unbindPair({
        mainTable: 'lc_question_lnfumi',
        mainId: String(form.questionId),
        fieldName: 'question_options',
        relateTable: 'lc_question_option_lnfumi',
        relateIds: [String(row.optionId)]
      });
      await call(SVC.optDel, { optionId: row.optionId });
    } catch (e) {
      ElMessage.error('删行失败：' + e.message);
      return;
    }
  }
  optionRows.value.splice(index, 1);
  optionRows.value.forEach((r, i) => {
    r.optionNo = i + 1;
  });
  dirty.value = true;
  ElMessage.success('已删掉该行');
}

async function saveStep2() {
  if (optionErrors.value.length) {
    ElMessage.warning(optionErrors.value[0]);
    return false;
  }
  if (!form.questionId) {
    ElMessage.warning('先在第 1 步保存题干与编号');
    return false;
  }
  saving.value = true;
  try {
    for (const row of optionRows.value) {
      if (row.optionId) {
        await call(SVC.optUpd, {
          optionId: row.optionId,
          content: row.optionContent,
          isCorrect: row.isCorrect,
          score: row.optionScore,
          remark: row.optionRemark
        });
      } else {
        await call(SVC.optAdd, {
          questionId: form.questionId,
          optionNo: row.optionNo,
          content: row.optionContent,
          isCorrect: row.isCorrect,
          score: row.optionScore,
          remark: row.optionRemark
        });
      }
    }
    await call(SVC.optLink, { questionId: form.questionId });
    await loadOptions();
    await reloadDetail();
    await loadStat();
    savedAt.value = nowText();
    dirty.value = false;
    return true;
  } catch (e) {
    ElMessage.error('选项未保存成功：' + e.message);
    return false;
  } finally {
    saving.value = false;
  }
}

/* ---------- 第 3 步 ---------- */
const pointRows = ref([]);
const pointTotal = ref(0);
const pointPage = ref(1);
const pointKeyword = ref('');

async function loadPoints() {
  if (!form.questionId) return;
  const data = await call(SVC.points, {
    questionId: form.questionId,
    keyword: pointKeyword.value,
    page: pointPage.value,
    perPage: 10
  });
  const page = toPage(data);
  pointTotal.value = page.total;
  pointRows.value = page.rows;
  const attached = page.rows.filter((r) => Number(r.attachedCount) > 0);
  attached.forEach((r) => {
    if (!isPointChecked(r.pointId)) {
      selectedPoints.value.push({
        pointId: r.pointId,
        pointName: r.pointName,
        pointCode: r.pointCode,
        weight: '1.00',
        markId: r.attachedMarkId
      });
    }
  });
}

function isPointChecked(pointId) {
  return selectedPoints.value.some((p) => String(p.pointId) === String(pointId));
}

function pointWeightOf(pointId) {
  const hit = selectedPoints.value.find((p) => String(p.pointId) === String(pointId));
  return hit ? hit.weight : '1.00';
}

function setPointWeight(pointId, weight) {
  const hit = selectedPoints.value.find((p) => String(p.pointId) === String(pointId));
  if (hit) hit.weight = weight;
  dirty.value = true;
}

function togglePoint(row, checked) {
  if (checked) {
    if (selectedPoints.value.length >= 3) {
      ElMessage.warning('一题最多挂 3 个知识点');
      return;
    }
    selectedPoints.value.push({
      pointId: row.pointId,
      pointName: row.pointName,
      pointCode: row.pointCode,
      weight: '1.00',
      markId: Number(row.attachedCount) > 0 ? row.attachedMarkId : ''
    });
  } else {
    selectedPoints.value = selectedPoints.value.filter((p) => String(p.pointId) !== String(row.pointId));
  }
  dirty.value = true;
}

function uncheckPoint(p) {
  selectedPoints.value = selectedPoints.value.filter((x) => String(x.pointId) !== String(p.pointId));
  dirty.value = true;
}

async function saveStep3() {
  if (!form.questionId) {
    ElMessage.warning('先在第 1 步保存题干与编号');
    return false;
  }
  if (selectedPoints.value.length < 1) {
    ElMessage.warning('至少挂 1 个知识点');
    return false;
  }
  if (selectedPoints.value.length > 3) {
    ElMessage.warning('一题最多挂 3 个知识点');
    return false;
  }
  saving.value = true;
  try {
    const keep = selectedPoints.value.map((p) => String(p.pointId));
    const removed = (currentAttached.value || []).filter((p) => keep.indexOf(String(p.pointId)) < 0);
    for (const p of removed) {
      if (p.markId) {
        await unbindPair({
          mainTable: 'lc_question_lnfumi',
          mainId: String(form.questionId),
          fieldName: 'question_knowledge',
          relateTable: 'lc_question_knowledge_lnfumi',
          relateIds: [String(p.markId)]
        });
        await unbindPair({
          mainTable: 'lc_question_knowledge_lnfumi',
          mainId: String(p.markId),
          fieldName: 'knowledge_ref',
          relateTable: 'lc_knowledge_point_lnfumi',
          relateIds: [String(p.pointId)]
        });
      }
      await call(SVC.markRemove, { questionId: form.questionId, pointId: p.pointId });
    }
    for (const p of selectedPoints.value) {
      if (p.markId) continue;
      await call(SVC.markAdd, {
        questionId: form.questionId,
        pointIds: p.pointId,
        weight: p.weight,
        remark: '录入质检工作台标注'
      });
      await call(SVC.markLink, { questionId: form.questionId });
    }
    await refreshSelected();
    await reloadDetail();
    await loadStat();
    savedAt.value = nowText();
    dirty.value = false;
    return true;
  } catch (e) {
    ElMessage.error('标注未保存成功：' + e.message);
    return false;
  } finally {
    saving.value = false;
  }
}

const currentAttached = ref([]);

async function refreshSelected() {
  if (!form.questionId) return;
  const data = await call(SVC.points, { questionId: form.questionId, page: 1, perPage: 200 });
  const rows = toPage(data).rows.filter((r) => Number(r.attachedCount) > 0);
  currentAttached.value = rows.map((r) => ({ pointId: r.pointId, pointName: r.pointName, markId: r.attachedMarkId }));
  selectedPoints.value = rows.map((r) => {
    const old = selectedPoints.value.find((p) => String(p.pointId) === String(r.pointId));
    return { pointId: r.pointId, pointName: r.pointName, pointCode: r.pointCode, weight: old ? old.weight : '1.00', markId: r.attachedMarkId };
  });
}

/* ---------- 第 4 步 ---------- */
async function loadQc() {
  if (!form.questionId) {
    qcRows.value = [];
    return;
  }
  const data = await call(SVC.qc, { questionId: form.questionId, page: 1, perPage: 20 });
  qcRows.value = (toPage(data).rows || []).map((r) => ({
    ruleCode: r.ruleCode,
    ruleName: r.ruleName,
    result: r.result,
    evidence: r.evidence
  }));
}

function fixStepOf(ruleCode) {
  return { R1: 1, R2: 1, R3: 1, R4: 2, R5: 2, R6: 2, R7: 3 }[ruleCode] || 1;
}

function goFix(ruleCode) {
  step.value = fixStepOf(ruleCode);
  loadStage();
}

async function release() {
  if (passCount.value !== 7) {
    ElMessage.warning('还有拦截项未通过，不能放行');
    return;
  }
  try {
    await ElMessageBox.confirm(
      '七条质检规则全部通过。启用后本题进入可选池，可在「试题管理」中查到；如需再改请先在列表页停用。',
      '质检通过并启用',
      { type: 'warning', confirmButtonText: '确认启用', cancelButtonText: '取消' }
    );
  } catch (e) {
    return;
  }
  releasing.value = true;
  try {
    const affected = affectedCount(await call(SVC.qStatus, { questionId: form.questionId, status: '启用' }));
    if (affected === 0) {
      ElMessage.error('状态未变更，请重试');
      return;
    }
    await reloadDetail();
    await loadStat();
    await loadQc();
    savedAt.value = nowText();
    ElMessage.success('已启用，本题可在试题管理中查到');
  } catch (e) {
    ElMessage.error('放行失败：' + e.message);
  } finally {
    releasing.value = false;
  }
}

/* ---------- 步骤调度 ---------- */
async function loadStage() {
  stageState.value = 'loading';
  stageError.value = '';
  try {
    if (step.value === 1) {
      if (courseOptions.value.length === 0) await searchCourses('');
    } else if (step.value === 2) {
      await loadOptions();
    } else if (step.value === 3) {
      await refreshSelected();
      await loadPoints();
    } else if (step.value === 4) {
      await loadQc();
    }
    stageState.value = 'ready';
  } catch (e) {
    stageError.value = e.message;
    stageState.value = 'error';
  }
}

function retryStage() {
  loadStage();
}

async function nextStep() {
  let ok = false;
  if (step.value === 1) ok = await saveStep1();
  else if (step.value === 2) ok = await saveStep2();
  else if (step.value === 3) ok = await saveStep3();
  if (!ok) return;
  if (step.value < 4) {
    step.value += 1;
    await loadStage();
  }
}

/* ---------- 续录 / 检索 ---------- */
const qcPresetLabel = computed(() => ({ optionNoise: '只看非选择题带选项', markMissing: '只看未挂知识点', dupCode: '只看编号冲突' }[resume.qc] || ''));
const resume = reactive({ open: false, keyword: '', status: '', qc: '', rows: [], total: 0, page: 1, loading: false });

async function openResume(preset) {
  resume.open = true;
  resume.keyword = (preset && preset.keyword) || '';
  resume.status = (preset && preset.status) || '';
  resume.qc = (preset && preset.qc) || '';
  resume.page = 1;
  await loadResume(1);
}

async function loadResume(page) {
  const target = typeof page === 'number' ? page : resume.page;
  resume.page = target;
  resume.loading = true;
  try {
    const data = await call(SVC.draft, {
      keyword: resume.keyword,
      status: resume.status,
      qc: resume.qc,
      page: target,
      perPage: 10
    });
    const p = toPage(data);
    resume.rows = p.rows;
    resume.total = p.total;
  } catch (e) {
    ElMessage.error('试题清单加载失败：' + e.message);
    resume.rows = [];
  } finally {
    resume.loading = false;
  }
}

async function pickResume(row) {
  resume.open = false;
  await loadQuestion(row.questionId);
}

const deriveStep = (row) => {
  if (!row) return 1;
  const rule = TYPE_RULES[row.typeName] || { min: 0, allowOption: false };
  const opts = Number(row.optionCount || 0);
  const marks = Number(row.markCount || 0);
  if (!row.questionCode || !row.questionStem) return 1;
  if (rule.allowOption ? opts < Math.max(rule.min, 1) : opts > 0) return 2;
  if (marks < 1) return 3;
  return 4;
};

async function loadQuestion(questionId) {
  stageState.value = 'loading';
  try {
    const data = await call(SVC.detail, { questionId, page: 1, perPage: 1 });
    const row = toPage(data).rows[0];
    if (!row) {
      ElMessage.warning('该试题已不存在');
      stageState.value = 'ready';
      return;
    }
    loadingForm.value = true;
    form.questionId = row.questionId;
    form.code = row.questionCode || '';
    form.stem = row.questionStem || '';
    form.typeName = row.typeName || '';
    form.difficulty = row.difficulty || '易';
    form.score = row.questionScore != null ? Number(row.questionScore) : 5;
    form.courseId = row.courseId || '';
    form.courseName = row.courseName || '';
    form.status = row.questionStatus || '';
    await nextTick();
    loadingForm.value = false;
    await refreshSelected();
    await loadOptions();
    step.value = deriveStep(row);
    dirty.value = false;
    await loadStage();
  } catch (e) {
    stageState.value = 'error';
    stageError.value = e.message;
  }
}

function onSearch() {
  const kw = String(searchKeyword.value || '').trim();
  openResume({ keyword: kw });
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadStat();
    if (form.questionId) {
      await reloadDetail();
      await loadStage();
    }
  } catch (e) {
    ElMessage.error('刷新失败：' + e.message);
  } finally {
    setTimeout(() => {
      refreshing.value = false;
    }, 2000);
  }
}

async function newQuestion() {
  if (dirty.value) {
    try {
      await ElMessageBox.confirm('当前题有未保存修改，新建会丢掉这些改动。', '新建一题', {
        type: 'warning',
        confirmButtonText: '新建',
        cancelButtonText: '取消'
      });
    } catch (e) {
      return;
    }
  }
  loadingForm.value = false;
  Object.assign(form, { questionId: '', code: '', stem: '', typeName: '', difficulty: '易', score: 5, courseId: '', courseName: '', status: '' });
  optionRows.value = [];
  selectedPoints.value = [];
  currentAttached.value = [];
  qcRows.value = [];
  dupConflict.value = null;
  dupChecked.value = false;
  savedAt.value = '';
  dirty.value = false;
  step.value = 1;
  await loadStage();
}

/* ---------- 查看试题（生成 form） ---------- */
const formDlg = reactive({ open: false, path: '', mode: 'view', id: '' });

function openFormView() {
  if (!form.questionId) return;
  formDlg.open = true;
  formDlg.path = '/app/' + APP_ID + '/dynamic/lc_question_lnfumi/form';
  formDlg.mode = 'view';
  formDlg.id = String(form.questionId);
}

async function onFormSuccess() {
  formDlg.open = false;
  if (form.questionId) {
    await reloadDetail();
    await loadStat();
    await loadStage();
  }
}

function onFormSwitch(mode, id) {
  formDlg.mode = mode;
  formDlg.id = String(id || formDlg.id);
}

onMounted(async () => {
  try {
    await loadStat();
  } catch (e) {
    ElMessage.error('指标加载失败：' + e.message);
  }
  await searchCourses('');
  await loadStage();
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[23] || (_cache[23] = createElementVNode("div", { class: "zj-hero__main" }, [
        createElementVNode("h1", null, "试题录入质检工作台"),
        createElementVNode("p", null, "题干 → 选项 → 知识点 → 质检放行：四步录完一道题，未过质检不放行")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        _cache[22] || (_cache[22] = createElementVNode("span", { class: "zj-cur__label" }, "当前题", -1)),
        (form.questionId)
          ? (openBlock(), createElementBlock("a", {
              key: 0,
              class: "zj-cur__code",
              href: "javascript:void(0)",
              title: '查看试题：' + (form.code || ''),
              onClick: openFormView
            }, toDisplayString(form.code || '未编号'), 9, _hoisted_4))
          : (openBlock(), createElementBlock("span", _hoisted_5, "未保存")),
        createElementVNode("span", {
          class: normalizeClass(["zj-tag", statusTagClass.value])
        }, toDisplayString(form.status || '未保存'), 3),
        (dirty.value)
          ? (openBlock(), createElementBlock("span", _hoisted_6, "未保存"))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_7, [
        createVNode(_component_el_input, {
          modelValue: searchKeyword.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((searchKeyword).value = $event)),
          class: "zj-search",
          clearable: "",
          placeholder: "试题编号 / 题干关键字，回车续录",
          onKeyup: withKeys(onSearch, ["enter"]),
          onClear: _cache[1] || (_cache[1] = $event => (searchKeyword.value = ''))
        }, null, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_8, "数据截至 " + toDisplayString(updatedAt.value || '—'), 1),
        createElementVNode("button", {
          class: "zj-btn zj-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["zj-spin", { 'is-on': refreshing.value }])
          }, "↻", 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_9)
      ])
    ]),
    createElementVNode("section", _hoisted_10, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(metricCards.value, (m) => {
        return (openBlock(), createElementBlock("div", {
          key: m.key,
          class: normalizeClass(["zj-metric", [m.tone, { 'is-zero': Number(m.value) === 0 }]]),
          onClick: $event => (openResume(m.preset))
        }, [
          _cache[24] || (_cache[24] = createElementVNode("span", { class: "zj-metric__bar" }, null, -1)),
          createElementVNode("div", _hoisted_12, [
            createElementVNode("span", _hoisted_13, toDisplayString(m.label), 1),
            createElementVNode("b", _hoisted_14, toDisplayString(m.value), 1)
          ]),
          createElementVNode("span", _hoisted_15, toDisplayString(m.hint), 1)
        ], 10, _hoisted_11))
      }), 128)),
      createElementVNode("button", {
        class: "zj-btn zj-btn--primary zj-resume",
        onClick: _cache[2] || (_cache[2] = $event => (openResume({})))
      }, "继续上次录入")
    ]),
    createElementVNode("nav", _hoisted_16, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(steps.value, (s) => {
        return (openBlock(), createElementBlock("div", {
          key: s.no,
          class: normalizeClass(["zj-step", [stepClass(s), { 'is-clickable': s.no < step.value }]]),
          onClick: $event => (goStep(s.no))
        }, [
          createElementVNode("span", _hoisted_18, toDisplayString(s.no), 1),
          createElementVNode("div", _hoisted_19, [
            createElementVNode("b", null, toDisplayString(s.title), 1),
            createElementVNode("em", null, toDisplayString(s.desc), 1)
          ]),
          (s.no < steps.value.length)
            ? (openBlock(), createElementBlock("span", _hoisted_20))
            : createCommentVNode("", true)
        ], 10, _hoisted_17))
      }), 128))
    ]),
    createElementVNode("main", _hoisted_21, [
      (stageState.value === 'loading')
        ? (openBlock(), createElementBlock("div", _hoisted_22, [
            (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
              return createElementVNode("span", {
                class: "zj-skeleton__row",
                key: n
              })
            }), 64))
          ]))
        : (stageState.value === 'error')
          ? (openBlock(), createElementBlock("div", _hoisted_23, [
              _cache[25] || (_cache[25] = createElementVNode("i", { class: "zj-error__icon" }, "!", -1)),
              _cache[26] || (_cache[26] = createElementVNode("b", null, "当前步数据加载失败", -1)),
              createElementVNode("span", null, toDisplayString(stageError.value || '服务没有返回数据'), 1),
              createElementVNode("button", {
                class: "zj-btn zj-btn--ghost zj-error__retry",
                onClick: retryStage
              }, "重试")
            ]))
          : createCommentVNode("", true),
      withDirectives(createElementVNode("section", _hoisted_24, [
        _cache[28] || (_cache[28] = createElementVNode("header", { class: "zj-panel__head" }, [
          createElementVNode("h2", null, "第 1 步 · 题干与基本信息"),
          createElementVNode("p", null, "先落一张草稿题：题干、编号、题型、难度、分值与所属课程，编号重复在提交前就拦下")
        ], -1)),
        createVNode(_component_el_form, {
          "label-width": "96px",
          class: "zj-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, {
              label: "题干",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: form.stem,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.stem) = $event)),
                  type: "textarea",
                  rows: 5,
                  maxlength: "2000",
                  "show-word-limit": "",
                  placeholder: "粘贴或输入题干，可含简单 HTML；建议写明题型与设问"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createElementVNode("div", _hoisted_25, [
              createVNode(_component_el_form_item, {
                label: "试题编号",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input, {
                    modelValue: form.code,
                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.code) = $event)),
                    placeholder: "如 TEST-Q121",
                    onBlur: checkDup
                  }, null, 8, ["modelValue"]),
                  (dupConflict.value)
                    ? (openBlock(), createElementBlock("span", _hoisted_26, [
                        createTextVNode(" 该编号已被占用（题型 " + toDisplayString(dupConflict.value.typeName) + " / " + toDisplayString(dupConflict.value.questionStatus) + "）， ", 1),
                        createElementVNode("a", {
                          href: "javascript:void(0)",
                          onClick: resumeFromDup
                        }, "改为续录该题")
                      ]))
                    : (dupChecked.value)
                      ? (openBlock(), createElementBlock("span", _hoisted_27, "编号可用"))
                      : createCommentVNode("", true)
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "题型",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: form.typeName,
                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.typeName) = $event)),
                    placeholder: "选择题型",
                    onChange: onTypeChange
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createElementBlock(Fragment, null, renderList(typeOptions, (t) => {
                        return createVNode(_component_el_option, {
                          key: t,
                          label: t,
                          value: t
                        }, null, 8, ["label", "value"])
                      }), 64))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "难度",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: form.difficulty,
                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.difficulty) = $event)),
                    placeholder: "选择难度"
                  }, {
                    default: withCtx(() => [
                      (openBlock(), createElementBlock(Fragment, null, renderList(difficultyOptions, (d) => {
                        return createVNode(_component_el_option, {
                          key: d,
                          label: d,
                          value: d
                        }, null, 8, ["label", "value"])
                      }), 64))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })
            ]),
            createElementVNode("div", _hoisted_28, [
              createVNode(_component_el_form_item, {
                label: "分值",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_input_number, {
                    modelValue: form.score,
                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.score) = $event)),
                    min: 0,
                    max: 100,
                    step: 0.5,
                    "controls-position": "right"
                  }, null, 8, ["modelValue"]),
                  _cache[27] || (_cache[27] = createElementVNode("span", { class: "zj-field-tip" }, "总分值须大于 0", -1))
                ]),
                _: 1
              }),
              createVNode(_component_el_form_item, {
                label: "所属课程",
                required: ""
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_select, {
                    modelValue: form.courseId,
                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.courseId) = $event)),
                    filterable: "",
                    remote: "",
                    "remote-method": searchCourses,
                    placeholder: "按课程名称 / 编码检索",
                    onChange: onCourseChange
                  }, {
                    default: withCtx(() => [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(courseOptions.value, (c) => {
                        return (openBlock(), createBlock(_component_el_option, {
                          key: c.courseId,
                          label: c.courseName + '（' + c.courseStatus + '）',
                          value: c.courseId
                        }, null, 8, ["label", "value"]))
                      }), 128))
                    ]),
                    _: 1
                  }, 8, ["modelValue"])
                ]),
                _: 1
              })
            ])
          ]),
          _: 1
        }),
        _cache[29] || (_cache[29] = createElementVNode("p", { class: "zj-note" }, " 保存后在左侧菜单「试题管理」可见该草稿；离开页面时未过质检的题不会进入可选池。 ", -1))
      ], 512), [
        [vShow, step.value === 1 && stageState.value === 'ready']
      ]),
      withDirectives(createElementVNode("section", _hoisted_29, [
        createElementVNode("header", _hoisted_30, [
          _cache[30] || (_cache[30] = createElementVNode("h2", null, "第 2 步 · 选项与正确项", -1)),
          createElementVNode("p", null, toDisplayString(typeRule.value.hint), 1)
        ]),
        createElementVNode("div", {
          class: normalizeClass(["zj-rulebar", { 'is-bad': optionErrors.value.length > 0 }])
        }, [
          createElementVNode("span", _hoisted_31, toDisplayString(form.typeName || '未选题型'), 1),
          createElementVNode("span", null, "选项 " + toDisplayString(optionRows.value.length) + " 条 / 正确项 " + toDisplayString(correctCount.value) + " 个", 1),
          createElementVNode("span", _hoisted_32, "要求：" + toDisplayString(typeRule.value.expect), 1),
          (optionErrors.value.length)
            ? (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(optionErrors.value[0]), 1))
            : createCommentVNode("", true)
        ], 2),
        createElementVNode("div", _hoisted_34, [
          createElementVNode("button", {
            class: "zj-btn zj-btn--ghost",
            disabled: !typeRule.value.allowOption || optionRows.value.length >= typeRule.value.max,
            onClick: addOptionRow
          }, " 加一行 ", 8, _hoisted_35),
          (!typeRule.value.allowOption)
            ? (openBlock(), createElementBlock("span", _hoisted_36, "该题型不产生选项行，直接进入下一步"))
            : (openBlock(), createElementBlock("span", _hoisted_37, "勾选「正确项」，同题序号唯一"))
        ]),
        (optionRows.value.length === 0)
          ? (openBlock(), createElementBlock("div", _hoisted_38, [
              _cache[31] || (_cache[31] = createElementVNode("i", null, "◌", -1)),
              createElementVNode("b", null, toDisplayString(typeRule.value.allowOption ? '还没有选项行' : '这个题型不需要选项'), 1),
              createElementVNode("span", null, toDisplayString(typeRule.value.allowOption ? '点「加一行」开始录选项' : '点底部「下一步」保存并进入第 3 步'), 1)
            ]))
          : (openBlock(), createBlock(_component_el_table, {
              key: 1,
              data: optionRows.value,
              class: "zj-table",
              border: "",
              size: "small",
              "max-height": "360"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "optionNo",
                  label: "序号",
                  width: "72"
                }),
                createVNode(_component_el_table_column, {
                  label: "选项内容",
                  "min-width": "320"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_input, {
                      modelValue: row.optionContent,
                      "onUpdate:modelValue": $event => ((row.optionContent) = $event),
                      size: "small",
                      maxlength: "200",
                      placeholder: "选项内容"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "正确项",
                  width: "96"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_switch, {
                      modelValue: row.isCorrect,
                      "onUpdate:modelValue": $event => ((row.isCorrect) = $event),
                      "active-value": "1",
                      "inactive-value": "0"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "分值",
                  width: "120"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_input_number, {
                      modelValue: row.optionScore,
                      "onUpdate:modelValue": $event => ((row.optionScore) = $event),
                      min: 0,
                      max: 100,
                      step: 0.5,
                      size: "small",
                      "controls-position": "right"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "备注",
                  "min-width": "160"
                }, {
                  default: withCtx(({ row }) => [
                    createVNode(_component_el_input, {
                      modelValue: row.optionRemark,
                      "onUpdate:modelValue": $event => ((row.optionRemark) = $event),
                      size: "small",
                      maxlength: "100",
                      placeholder: "选填"
                    }, null, 8, ["modelValue", "onUpdate:modelValue"])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "操作",
                  width: "88",
                  align: "center"
                }, {
                  default: withCtx(({ row, $index }) => [
                    createElementVNode("a", {
                      class: "zj-link zj-link--danger",
                      href: "javascript:void(0)",
                      onClick: $event => (removeOptionRow(row, $index))
                    }, "删行", 8, _hoisted_39)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])),
        (optionErrors.value.length)
          ? (openBlock(), createElementBlock("ul", _hoisted_40, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(optionErrors.value, (e, i) => {
                return (openBlock(), createElementBlock("li", { key: i }, toDisplayString(e), 1))
              }), 128))
            ]))
          : createCommentVNode("", true)
      ], 512), [
        [vShow, step.value === 2 && stageState.value === 'ready']
      ]),
      withDirectives(createElementVNode("section", _hoisted_41, [
        _cache[32] || (_cache[32] = createElementVNode("header", { class: "zj-panel__head" }, [
          createElementVNode("h2", null, "第 3 步 · 知识点标注"),
          createElementVNode("p", null, "勾 1~3 个知识点并给权重（0.50 低 / 1.00 主 / 2.00 高）；一题最多 3 个，重复挂载会被幂等跳过")
        ], -1)),
        createElementVNode("div", _hoisted_42, [
          createElementVNode("span", _hoisted_43, "本题已挂 " + toDisplayString(selectedPoints.value.length) + " / 3", 1),
          (openBlock(true), createElementBlock(Fragment, null, renderList(selectedPoints.value, (p) => {
            return (openBlock(), createElementBlock("span", {
              key: p.pointId,
              class: "zj-chip"
            }, [
              createTextVNode(toDisplayString(p.pointName) + " ", 1),
              createElementVNode("em", null, toDisplayString(p.weight), 1),
              createElementVNode("a", {
                href: "javascript:void(0)",
                onClick: $event => (uncheckPoint(p))
              }, "×", 8, _hoisted_44)
            ]))
          }), 128)),
          (selectedPoints.value.length === 0)
            ? (openBlock(), createElementBlock("span", _hoisted_45, "还没挂知识点，下方勾选"))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_46, [
          createVNode(_component_el_input, {
            modelValue: pointKeyword.value,
            "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((pointKeyword).value = $event)),
            class: "zj-search",
            size: "small",
            clearable: "",
            placeholder: "知识点名称 / 编码",
            onKeyup: withKeys(_ctx.reloadPoints, ["enter"]),
            onClear: _ctx.reloadPoints
          }, null, 8, ["modelValue", "onKeyup", "onClear"]),
          createElementVNode("button", {
            class: "zj-btn zj-btn--ghost",
            onClick: _cache[10] || (_cache[10] = (...args) => (_ctx.reloadPoints && _ctx.reloadPoints(...args)))
          }, "检索")
        ]),
        createVNode(_component_el_table, {
          data: pointRows.value,
          class: "zj-table",
          border: "",
          size: "small",
          "max-height": "320"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              label: "选择",
              width: "72",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_checkbox, {
                  "model-value": isPointChecked(row.pointId),
                  disabled: !isPointChecked(row.pointId) && selectedPoints.value.length >= 3,
                  onChange: (v) => togglePoint(row, v)
                }, null, 8, ["model-value", "disabled", "onChange"])
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "pointName",
              label: "知识点",
              "min-width": "200",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              prop: "pointCode",
              label: "编码",
              width: "130"
            }),
            createVNode(_component_el_table_column, {
              prop: "pointLevel",
              label: "层级",
              width: "80"
            }),
            createVNode(_component_el_table_column, {
              label: "状态",
              width: "90"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: normalizeClass(["zj-tag", row.pointStatus === '启用' ? 'zj-tag--ok' : 'zj-tag--off'])
                }, toDisplayString(row.pointStatus), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "本题标注",
              width: "110"
            }, {
              default: withCtx(({ row }) => [
                (Number(row.attachedCount) > 0)
                  ? (openBlock(), createElementBlock("span", _hoisted_47, "已挂"))
                  : (openBlock(), createElementBlock("span", _hoisted_48, "未挂"))
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              label: "权重",
              width: "150"
            }, {
              default: withCtx(({ row }) => [
                createVNode(_component_el_select, {
                  "model-value": pointWeightOf(row.pointId),
                  size: "small",
                  disabled: !isPointChecked(row.pointId),
                  onChange: (v) => setPointWeight(row.pointId, v)
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_option, {
                      label: "低 0.50",
                      value: "0.50"
                    }),
                    createVNode(_component_el_option, {
                      label: "主 1.00",
                      value: "1.00"
                    }),
                    createVNode(_component_el_option, {
                      label: "高 2.00",
                      value: "2.00"
                    })
                  ]),
                  _: 1
                }, 8, ["model-value", "disabled", "onChange"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        createElementVNode("div", _hoisted_49, [
          createVNode(_component_el_pagination, {
            "current-page": pointPage.value,
            "onUpdate:currentPage": _cache[11] || (_cache[11] = $event => ((pointPage).value = $event)),
            "page-size": 10,
            total: pointTotal.value,
            layout: "total, prev, pager, next",
            background: "",
            small: "",
            onCurrentChange: loadPoints
          }, null, 8, ["current-page", "total"])
        ])
      ], 512), [
        [vShow, step.value === 3 && stageState.value === 'ready']
      ]),
      withDirectives(createElementVNode("section", _hoisted_50, [
        _cache[33] || (_cache[33] = createElementVNode("header", { class: "zj-panel__head" }, [
          createElementVNode("h2", null, "第 4 步 · 质检放行"),
          createElementVNode("p", null, "七条规则逐条判定；有拦截项时不可放行，点「去修」回到对应步骤")
        ], -1)),
        createElementVNode("div", {
          class: normalizeClass(["zj-qc__bar", passCount.value === 7 ? 'is-ok' : 'is-bad'])
        }, [
          createElementVNode("b", null, "质检 " + toDisplayString(passCount.value) + "/7", 1),
          createElementVNode("span", null, toDisplayString(passCount.value === 7 ? '全部通过，可放行启用' : (qcRows.value.find((r) => r.result !== 'PASS') || {}).evidence || ''), 1),
          createElementVNode("button", {
            class: "zj-btn zj-btn--ghost",
            onClick: loadQc
          }, "重新质检")
        ], 2),
        createVNode(_component_el_table, {
          data: qcRows.value,
          class: "zj-table",
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "ruleCode",
              label: "规则",
              width: "76"
            }),
            createVNode(_component_el_table_column, {
              prop: "ruleName",
              label: "规则名",
              "min-width": "240",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              label: "结果",
              width: "96",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                createElementVNode("span", {
                  class: normalizeClass(["zj-tag", row.result === 'PASS' ? 'zj-tag--ok' : 'zj-tag--bad'])
                }, toDisplayString(row.result === 'PASS' ? '通过' : '拦截'), 3)
              ]),
              _: 1
            }),
            createVNode(_component_el_table_column, {
              prop: "evidence",
              label: "证据",
              "min-width": "280",
              "show-overflow-tooltip": ""
            }),
            createVNode(_component_el_table_column, {
              label: "去向",
              width: "110",
              align: "center"
            }, {
              default: withCtx(({ row }) => [
                (row.result !== 'PASS')
                  ? (openBlock(), createElementBlock("a", {
                      key: 0,
                      class: "zj-link",
                      href: "javascript:void(0)",
                      onClick: $event => (goFix(row.ruleCode))
                    }, " 去第 " + toDisplayString(fixStepOf(row.ruleCode)) + " 步修 ", 9, _hoisted_51))
                  : (openBlock(), createElementBlock("span", _hoisted_52, "—"))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"]),
        createElementVNode("div", _hoisted_53, [
          createElementVNode("button", {
            class: "zj-btn zj-btn--primary",
            disabled: passCount.value !== 7 || releasing.value,
            onClick: release
          }, toDisplayString(releasing.value ? '放行中' : '质检通过并启用'), 9, _hoisted_54),
          createElementVNode("span", _hoisted_55, toDisplayString(passCount.value === 7 ? '启用后本题进入可选池，可在试题管理里查到' : '存在拦截项，按钮不可用：' + blockedSummary.value), 1)
        ])
      ], 512), [
        [vShow, step.value === 4 && stageState.value === 'ready']
      ])
    ]),
    createElementVNode("footer", _hoisted_56, [
      createElementVNode("div", _hoisted_57, [
        createElementVNode("span", _hoisted_58, [
          _cache[34] || (_cache[34] = createElementVNode("em", null, "题号", -1)),
          createElementVNode("b", null, toDisplayString(form.code || '—'), 1)
        ]),
        createElementVNode("span", _hoisted_59, [
          _cache[35] || (_cache[35] = createElementVNode("em", null, "题型", -1)),
          createElementVNode("b", null, toDisplayString(form.typeName || '—'), 1)
        ]),
        createElementVNode("span", _hoisted_60, [
          _cache[36] || (_cache[36] = createElementVNode("em", null, "选项", -1)),
          createElementVNode("b", null, toDisplayString(optionRows.value.length) + " 条", 1)
        ]),
        createElementVNode("span", _hoisted_61, [
          _cache[37] || (_cache[37] = createElementVNode("em", null, "知识点", -1)),
          createElementVNode("b", null, toDisplayString(selectedPoints.value.length) + " 个", 1)
        ]),
        createElementVNode("span", {
          class: normalizeClass(["zj-summary__cell", { 'is-bad': passCount.value < 7 }])
        }, [
          _cache[38] || (_cache[38] = createElementVNode("em", null, "质检", -1)),
          createElementVNode("b", null, toDisplayString(passCount.value) + "/7", 1)
        ], 2),
        createElementVNode("span", _hoisted_62, [
          _cache[39] || (_cache[39] = createElementVNode("em", null, "状态", -1)),
          createElementVNode("b", null, toDisplayString(form.status || '未保存'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_63, [
        (savedAt.value)
          ? (openBlock(), createElementBlock("span", _hoisted_64, "已保存 " + toDisplayString(savedAt.value), 1))
          : (dirty.value)
            ? (openBlock(), createElementBlock("span", _hoisted_65, "有未保存修改"))
            : createCommentVNode("", true),
        createElementVNode("button", {
          class: "zj-btn zj-btn--ghost",
          disabled: step.value === 1 || saving.value,
          onClick: prevStep
        }, "上一步", 8, _hoisted_66),
        (step.value < 4)
          ? (openBlock(), createElementBlock("button", {
              key: 2,
              class: "zj-btn zj-btn--primary",
              disabled: saving.value,
              onClick: nextStep
            }, toDisplayString(saving.value ? '保存中' : '下一步（保存并继续）'), 9, _hoisted_67))
          : (openBlock(), createElementBlock("button", _hoisted_68, "已完成")),
        createElementVNode("button", {
          class: "zj-btn zj-btn--ghost",
          disabled: saving.value,
          onClick: newQuestion
        }, "新建一题", 8, _hoisted_69)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: resume.open,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((resume.open) = $event)),
      title: "续录 / 检索选题",
      width: "90%",
      top: "5vh",
      "append-to-body": "",
      class: "zj-dialog"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_70, [
          createVNode(_component_el_input, {
            modelValue: resume.keyword,
            "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((resume.keyword) = $event)),
            class: "zj-search",
            clearable: "",
            placeholder: "试题编号 / 题干关键字",
            onKeyup: _cache[13] || (_cache[13] = withKeys($event => {resume.qc = ''; loadResume(1);}, ["enter"])),
            onClear: _cache[14] || (_cache[14] = $event => {resume.qc = ''; loadResume(1);})
          }, null, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: resume.status,
            "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((resume.status) = $event)),
            clearable: "",
            placeholder: "全部状态",
            onChange: _cache[16] || (_cache[16] = $event => {resume.qc = ''; loadResume(1);})
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(statusOptions, (s) => {
                return createVNode(_component_el_option, {
                  key: s,
                  label: s,
                  value: s
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("button", {
            class: "zj-btn zj-btn--ghost",
            onClick: _cache[17] || (_cache[17] = $event => {resume.qc = ''; loadResume(1);})
          }, "检索"),
          (resume.qc)
            ? (openBlock(), createElementBlock("span", _hoisted_71, toDisplayString(qcPresetLabel.value), 1))
            : createCommentVNode("", true),
          createElementVNode("span", _hoisted_72, "共 " + toDisplayString(resume.total) + " 条，每页 10 条", 1)
        ]),
        (resume.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_73, "正在取试题清单…"))
          : (resume.rows.length === 0)
            ? (openBlock(), createElementBlock("div", _hoisted_74, [
                _cache[40] || (_cache[40] = createElementVNode("i", null, "◌", -1)),
                _cache[41] || (_cache[41] = createElementVNode("b", null, "没有匹配的试题", -1)),
                _cache[42] || (_cache[42] = createElementVNode("span", null, "换个编号或清空检索条件再试", -1)),
                createElementVNode("button", {
                  class: "zj-btn zj-btn--ghost",
                  onClick: _cache[18] || (_cache[18] = $event => {resume.keyword = ''; loadResume(1);})
                }, "清空检索")
              ]))
            : (openBlock(), createBlock(_component_el_table, {
                key: 2,
                data: resume.rows,
                class: "zj-table",
                border: "",
                size: "small",
                "max-height": "420"
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_table_column, {
                    prop: "questionCode",
                    label: "题号",
                    width: "120"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "题干",
                    "min-width": "320"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        title: plain(row.questionStem)
                      }, toDisplayString(plain(row.questionStem, 46)), 9, _hoisted_75)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "typeName",
                    label: "题型",
                    width: "80"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "difficulty",
                    label: "难度",
                    width: "72"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "questionScore",
                    label: "分值",
                    width: "72"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "状态",
                    width: "86"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("span", {
                        class: normalizeClass(["zj-tag", row.questionStatus === '启用' ? 'zj-tag--ok' : (row.questionStatus === '草稿' ? 'zj-tag--warn' : 'zj-tag--off')])
                      }, toDisplayString(row.questionStatus), 3)
                    ]),
                    _: 1
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "optionCount",
                    label: "选项",
                    width: "72"
                  }),
                  createVNode(_component_el_table_column, {
                    prop: "markCount",
                    label: "知识点",
                    width: "80"
                  }),
                  createVNode(_component_el_table_column, {
                    label: "操作",
                    width: "96",
                    align: "center"
                  }, {
                    default: withCtx(({ row }) => [
                      createElementVNode("a", {
                        class: "zj-link",
                        href: "javascript:void(0)",
                        onClick: $event => (pickResume(row))
                      }, "续录", 8, _hoisted_76)
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["data"])),
        createElementVNode("div", _hoisted_77, [
          createVNode(_component_el_pagination, {
            "current-page": resume.page,
            "onUpdate:currentPage": _cache[19] || (_cache[19] = $event => ((resume.page) = $event)),
            "page-size": 10,
            total: resume.total,
            layout: "total, prev, pager, next",
            background: "",
            onCurrentChange: loadResume
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[21] || (_cache[21] = $event => ((formDlg.open) = $event)),
      title: "查看试题",
      width: "80%",
      top: "5vh",
      "append-to-body": "",
      class: "zj-dialog"
    }, {
      default: withCtx(() => [
        (formDlg.open)
          ? (openBlock(), createElementBlock("div", _hoisted_78, [
              createElementVNode("p", _hoisted_79, " 题号 " + toDisplayString(form.code || '—') + " · 题型 " + toDisplayString(form.typeName || '—') + " · 状态 " + toDisplayString(form.status || '—') + "； 本页只读查看由生成本单承载，字段校验与字典翻译均交给生成页，关闭后自动重取指标与当前步。 ", 1),
              createVNode(_component_dynamic_renderer, {
                path: formDlg.path,
                mode: formDlg.mode,
                id: formDlg.id,
                onSuccess: onFormSuccess,
                onSwitchMode: onFormSwitch
              }, null, 8, ["path", "mode", "id"])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-5066b59b"]]);

export { Page, Page as default };
