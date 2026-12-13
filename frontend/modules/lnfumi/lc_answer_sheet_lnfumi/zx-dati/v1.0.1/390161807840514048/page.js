const { ref, computed, reactive, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, createTextVNode, createCommentVNode, normalizeClass, createVNode, withCtx, Fragment, renderList, createBlock, createStaticVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "zd-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "zd-top" };
const _hoisted_3 = { class: "zd-top__ctx" };
const _hoisted_4 = { class: "zd-top__name" };
const _hoisted_5 = { class: "zd-top__sub" };
const _hoisted_6 = {
  key: 0,
  class: "zd-top__ip"
};
const _hoisted_7 = { class: "zd-top__clock" };
const _hoisted_8 = { class: "zd-top__prog" };
const _hoisted_9 = { class: "zd-top__label" };
const _hoisted_10 = { class: "zd-top__ops" };
const _hoisted_11 = ["disabled"];
const _hoisted_12 = ["disabled"];
const _hoisted_13 = { class: "zd-steps" };
const _hoisted_14 = { class: "zd-chips" };
const _hoisted_15 = { class: "zd-chip" };
const _hoisted_16 = {
  key: 0,
  class: "zd-chip is-warn"
};
const _hoisted_17 = {
  key: 0,
  class: "zd-state is-loading"
};
const _hoisted_18 = {
  key: 1,
  class: "zd-state is-error"
};
const _hoisted_19 = {
  key: 2,
  class: "zd-verify"
};
const _hoisted_20 = { class: "zd-verify__row" };
const _hoisted_21 = ["disabled"];
const _hoisted_22 = {
  key: 0,
  class: "zd-verify__info"
};
const _hoisted_23 = { class: "zd-verify__line" };
const _hoisted_24 = { class: "zd-verify__line" };
const _hoisted_25 = {
  key: 1,
  class: "zd-verify__line is-muted"
};
const _hoisted_26 = {
  key: 3,
  class: "zd-body"
};
const _hoisted_27 = { class: "zd-q" };
const _hoisted_28 = { class: "zd-q__head" };
const _hoisted_29 = { class: "zd-q__no" };
const _hoisted_30 = { class: "zd-q__type" };
const _hoisted_31 = { class: "zd-q__score" };
const _hoisted_32 = ["disabled"];
const _hoisted_33 = ["innerHTML"];
const _hoisted_34 = { class: "zd-q__answer" };
const _hoisted_35 = { class: "zd-q__ops" };
const _hoisted_36 = ["disabled"];
const _hoisted_37 = ["disabled"];
const _hoisted_38 = { class: "zd-nav" };
const _hoisted_39 = { class: "zd-nav__head" };
const _hoisted_40 = { class: "zd-nav__badge" };
const _hoisted_41 = { class: "zd-nav__grid" };
const _hoisted_42 = ["disabled", "onClick"];
const _hoisted_43 = {
  key: 4,
  class: "zd-expired"
};
const _hoisted_44 = { class: "zd-save__text" };
const _hoisted_45 = { class: "zd-save__time" };
const _hoisted_46 = ["disabled"];
const _hoisted_47 = { class: "zd-sub" };
const _hoisted_48 = { class: "zd-sub__row" };
const _hoisted_49 = { class: "zd-sub__row" };
const _hoisted_50 = {
  key: 0,
  class: "zd-sub__warn"
};
const _hoisted_51 = { class: "zd-sub__tip" };
const _hoisted_52 = ["disabled"];
const _hoisted_53 = { class: "zd-drawer" };
const _hoisted_54 = { class: "zd-drawer__sum" };
const _hoisted_55 = {
  key: 0,
  class: "zd-drawer__empty"
};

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
  exams: '/api/lc/data-service/zx_dt_exams',
  scope: '/api/lc/data-service/zx_dt_scope',
  questions: '/api/lc/data-service/zx_dt_questions',
  progress: '/api/lc/data-service/zx_dt_progress',
  save: '/api/lc/data-service/zx_dt_save',
  submit: '/api/lc/data-service/zx_dt_submit',
  start: '/api/lc/data-service/zx_dt_start',
  startDetails: '/api/lc/data-service/zx_dt_start_details',
  behavior: '/api/lc/data-service/zx_dt_behavior_log'
};

const OBJECTIVE = ['单选', '多选', '判断', '填空'];

const loginName = ref('');
const sheetId = ref('');
const step = ref(1);
const loading = ref(false);
const loadError = ref('');
const starting = ref(false);
const saving = ref(false);
const submitting = ref(false);
const editable = computed(() => !locked.value && !expired.value);
const locked = ref(false);
const expired = ref(false);
const saveState = ref('idle');
const pendingCount = ref(0);
const lastSavedAt = ref('');
const currentNo = ref(1);
const remainSeconds = ref(0);
const submitOpen = ref(false);
const submitType = ref('主动交卷');
const drawerOpen = ref(false);
const evPage = ref(1);
const examPick = ref('');
const exams = ref([]);
const questions = ref([]);
const events = ref([]);
const answers = reactive({});
const marks = reactive({});
const dirty = reactive({});
const startedAt = reactive({});
const seq = ref(0);
const clock = ref(null);
const ticker = ref(null);
const scope = reactive({
  sheetId: '', sheetName: '', sheetStatus: '', submitType: '', examName: '', sessionName: '',
  sessionStart: '', sessionEnd: '', startTime: '', submitTime: '', objectiveScore: 0, totalScore: 0,
  remainSeconds: 0, totalQuestions: 0, answeredCount: 0, markedCount: 0, behaviorCount: 0,
  rosterOk: 0, previewMode: 0, loginIp: '', dataTime: '', userId: ''
});
const progress = reactive({ total: 0, answered: 0, marked: 0, pending: 0, objectiveScore: 0, behaviorCount: 0 });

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
  return res.data;
}

function toRows(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = data && Array.isArray(data.rows) ? data.rows : [];
  const total = Number(data && data.total != null ? data.total : rows.length) || 0;
  return { rows, total };
}

function nowTime() {
  const d = new Date();
  const p = (n) => (n < 10 ? '0' + n : '' + n);
  return p(d.getHours()) + ':' + p(d.getMinutes()) + ':' + p(d.getSeconds());
}

function pad2(n) {
  return n < 10 ? '0' + n : '' + n;
}

const current = computed(() => questions.value.find((q) => q.questionNo === currentNo.value) || {});
const totalCount = computed(() => Number(progress.total || scope.totalQuestions || questions.value.length || 0));
const answeredCount = computed(() => {
  if (!questions.value.length) return Number(progress.answered || 0);
  return questions.value.filter((q) => String(answers[q.questionNo] || '').trim() !== '').length;
});
const unansweredCount = computed(() => Math.max(totalCount.value - answeredCount.value, 0));
const markedCount = computed(() => questions.value.filter((q) => marks[q.questionNo]).length);
const pendingCount2 = computed(() => Number(progress.pending || 0));
const progressPct = computed(() => (totalCount.value ? Math.round((answeredCount.value / totalCount.value) * 100) : 0));
const remainWarn = computed(() => remainSeconds.value > 0 && remainSeconds.value <= 300);
const remainText = computed(() => {
  if (locked.value) return '已交卷';
  if (expired.value) return '已超时';
  if (scope.sheetStatus && scope.sheetStatus !== '作答中') return '已结束';
  const s = Math.max(remainSeconds.value, 0);
  return pad2(Math.floor(s / 60)) + ':' + pad2(s % 60);
});
const sheetShort = computed(() => (scope.sheetId ? String(scope.sheetId).slice(-6) : '待载入'));
const sessionText = computed(() => {
  if (scope.sessionName && scope.sessionName !== '场次待补') {
    return scope.sessionName + ' ' + (scope.sessionStart || '') + ' 至 ' + (scope.sessionEnd || '');
  }
  return '场次待补';
});
const statusCls = computed(() => {
  if (scope.sheetStatus === '作答中') return 'doing';
  if (scope.sheetStatus === '已交卷') return 'done';
  if (scope.sheetStatus === '已批阅') return 'marked';
  return 'idle';
});
const stepOneDesc = computed(() => {
  if (!scope.sheetId) return '待选择考试';
  if (scope.sheetStatus === '作答中') return '已恢复作答中答卷';
  if (scope.sheetStatus === '已交卷' || scope.sheetStatus === '已批阅') return '本卷' + scope.sheetStatus;
  return '已校验待建卷';
});
const stepTwoDesc = computed(() => '已答 ' + answeredCount.value + ' / ' + totalCount.value);
const currentMarked = computed(() => !!marks[current.value.questionNo]);
const answerKind = computed(() => {
  const t = current.value.typeName || '';
  if (t === '多选') return 'checkbox';
  if (t === '单选' || t === '判断') return 'radio';
  if (t === '简答') return 'textarea';
  return 'input';
});
const currentOptions = computed(() => {
  const t = current.value.typeName || '';
  if (t === '判断') {
    return [{ key: '正确', label: '正确' }, { key: '错误', label: '错误' }];
  }
  const raw = current.value.optionText || '';
  if (!raw) return [];
  return raw.split('||').map((seg) => {
    const idx = seg.indexOf('|');
    const no = idx >= 0 ? seg.slice(0, idx) : '';
    const text = idx >= 0 ? seg.slice(idx + 1) : seg;
    const letter = no ? String.fromCharCode(64 + Number(no)) : '';
    return { key: letter, label: letter + '．' + text };
  }).filter((opt) => opt.key);
});
const multiAnswers = computed({
  get() {
    const v = answers[current.value.questionNo];
    return v ? String(v).split('') : [];
  },
  set(val) {
    answers[current.value.questionNo] = (val || []).slice().sort().join('');
    dirty[current.value.questionNo] = true;
  }
});
const feedbackText = computed(() => {
  const q = current.value;
  if (!q || !q.questionNo) return '';
  if (String(answers[q.questionNo] || '').trim() === '') return '';
  if (q.typeName && OBJECTIVE.indexOf(q.typeName) < 0) return '已提交，主观题待阅（不计 0 分）';
  if (q.isCorrect === '1') return '本题已判：正确，得 ' + (q.answerScore === '' ? 0 : q.answerScore) + ' 分';
  if (q.isCorrect === '0') return '本题已判：错误，得 0 分';
  return '已保存，等待判分';
});
const feedbackCls = computed(() => (current.value.isCorrect === '1' ? 'is-ok' : current.value.isCorrect === '0' ? 'is-bad' : 'is-idle'));
const saveText = computed(() => {
  if (saveState.value === 'saving') return '正在暂存本题';
  if (saveState.value === 'error') return '暂存写入异常，可点重试';
  if (pendingCount.value) return '有 ' + pendingCount.value + ' 题待暂存';
  return '答案已全部暂存';
});
const pagedEvents = computed(() => events.value.slice((evPage.value - 1) * 5, evPage.value * 5));
const pickedExam = computed(() => exams.value.find((e) => e.examId === examPick.value) || null);

function dirtyCount() {
  return Object.keys(dirty).filter((k) => dirty[k]).length;
}

function cellClass(item) {
  const isCur = item.questionNo === currentNo.value;
  const isMark = !!marks[item.questionNo];
  const isDone = String(answers[item.questionNo] || '').trim() !== '' || Number(item.answered) === 1;
  return {
    'is-cur': isCur,
    'is-mark': !isCur && isMark,
    'is-done': !isCur && !isMark && isDone,
    'is-todo': !isCur && !isMark && !isDone
  };
}

function applyScope(row) {
  Object.keys(scope).forEach((key) => {
    if (row && row[key] !== undefined && row[key] !== null) scope[key] = row[key];
  });
  scope.rosterOk = Number(row && row.rosterOk) || 0;
  scope.previewMode = Number(row && row.previewMode) || 0;
  sheetId.value = scope.sheetId || '';
  remainSeconds.value = Number(scope.remainSeconds) || 0;
}

async function loadLogin() {
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    loginName.value = user.userName || 'admin';
  } catch (err) {
    loginName.value = 'admin';
  }
}

async function loadScope() {
  const data = toRows(await callService(SVC.scope, { sheetId: sheetId.value, loginName: loginName.value }));
  applyScope(data.rows[0] || null);
}

async function loadQuestions(silent) {
  const data = toRows(await callService(SVC.questions, { sheetId: sheetId.value, loginName: loginName.value }));
  const rows = data.rows || [];
  if (silent) {
    rows.forEach((row) => {
      const hit = questions.value.find((q) => q.questionNo === row.questionNo);
      if (hit) {
        hit.isCorrect = row.isCorrect;
        hit.answerScore = row.answerScore;
        hit.markStatus = row.markStatus;
        hit.answered = row.answered;
        hit.marked = row.marked;
      }
      if (dirty[row.questionNo] !== undefined && !dirty[row.questionNo]) {
        marks[row.questionNo] = Number(row.marked) === 1;
      }
    });
    return;
  }
  questions.value = rows;
  rows.forEach((row) => {
    if (answers[row.questionNo] === undefined) answers[row.questionNo] = row.answerContent || '';
    marks[row.questionNo] = Number(row.marked) === 1;
    dirty[row.questionNo] = false;
    startedAt[row.questionNo] = startedAt[row.questionNo] || Date.now();
  });
  if (!rows.some((row) => row.questionNo === currentNo.value) && rows.length) {
    currentNo.value = rows[0].questionNo;
  }
}

async function loadProgress() {
  const data = toRows(await callService(SVC.progress, { sheetId: sheetId.value, loginName: loginName.value }));
  const row = data.rows[0] || {};
  progress.total = Number(row.total) || 0;
  progress.answered = Number(row.answered) || 0;
  progress.marked = Number(row.marked) || 0;
  progress.pending = Number(row.pending) || 0;
  progress.objectiveScore = Number(row.objectiveScore) || 0;
  progress.behaviorCount = Number(row.behaviorCount) || 0;
}

async function loadExams() {
  const data = toRows(await callService(SVC.exams, { loginName: loginName.value, keyword: '' }));
  exams.value = data.rows || [];
  if (!examPick.value && exams.value.length) examPick.value = exams.value[0].examId;
}

async function loadAll() {
  loading.value = true;
  loadError.value = '';
  try {
    await loadScope();
    if (scope.sheetStatus) {
      await loadQuestions(false);
      await loadProgress();
      step.value = 2;
      locked.value = scope.sheetStatus !== '作答中';
      expired.value = !locked.value && Number(remainSeconds.value) <= 0;
    } else {
      await loadExams();
      step.value = 1;
    }
  } catch (err) {
    loadError.value = '取数异常：' + String((err && err.message) || err);
  } finally {
    loading.value = false;
  }
}

async function reloadAll() {
  await loadAll();
  startClock();
}

function startClock() {
  if (ticker.value) window.clearInterval(ticker.value);
  ticker.value = window.setInterval(() => {
    if (step.value !== 2 || locked.value || expired.value) return;
    if (remainSeconds.value > 0) {
      remainSeconds.value -= 1;
      if (remainSeconds.value === 0) autoSubmit();
    }
  }, 1000);
  if (clock.value) window.clearInterval(clock.value);
  clock.value = window.setInterval(() => {
    if (!editable.value || step.value !== 2) return;
    if (dirtyCount()) saveCurrent(false);
  }, 30000);
}

async function saveCurrent(force) {
  if (!editable.value) return;
  const q = current.value;
  if (!q || !q.questionNo || !sheetId.value) return;
  if (!force && !dirty[q.questionNo]) return;
  const no = q.questionNo;
  const myseq = ++seq.value;
  saving.value = true;
  saveState.value = 'saving';
  const spent = Math.max(Math.round((Date.now() - (startedAt[no] || Date.now())) / 1000), 0);
  try {
    await callService(SVC.save, {
      sheetId: sheetId.value,
      questionNo: String(no),
      answerContent: String(answers[no] || ''),
      duration: String(spent),
      mark: marks[no] ? '1' : '0'
    });
    if (myseq !== seq.value) return;
    dirty[no] = false;
    pendingCount.value = dirtyCount();
    lastSavedAt.value = nowTime();
    saveState.value = pendingCount.value ? 'pending' : 'idle';
    await loadQuestions(true);
    await loadProgress();
  } catch (err) {
    if (myseq !== seq.value) return;
    saveState.value = 'error';
  } finally {
    saving.value = false;
  }
}

async function flushAll() {
  const list = questions.value.filter((q) => dirty[q.questionNo]);
  for (let i = 0; i < list.length; i += 1) {
    currentNo.value = list[i].questionNo;
    await saveCurrent(true);
  }
  pendingCount.value = dirtyCount();
}

async function goto(no) {
  if (!editable.value || !no) return;
  if (no === currentNo.value) return;
  await saveCurrent(true);
  currentNo.value = no;
  startedAt[no] = Date.now();
}

async function toggleMark() {
  if (!editable.value) return;
  const no = current.value.questionNo;
  marks[no] = !marks[no];
  dirty[no] = true;
  await saveCurrent(true);
}

function openSubmit() {
  if (locked.value) return;
  submitType.value = expired.value ? '超时自动交卷' : '主动交卷';
  submitOpen.value = true;
}

async function confirmSubmit(type) {
  if (submitting.value) return;
  submitting.value = true;
  try {
    await flushAll();
    await callService(SVC.submit, { sheetId: sheetId.value, submitType: type });
    locked.value = true;
    submitOpen.value = false;
    await loadScope();
    await loadProgress();
    ElMessage.success(type === '超时自动交卷' ? '时长已用尽，已自动交卷' : '交卷成功');
  } catch (err) {
    ElMessage.warning('交卷未成功：' + String((err && err.message) || err));
  } finally {
    submitting.value = false;
  }
}

async function autoSubmit() {
  if (locked.value) return;
  locked.value = true;
  try {
    await flushAll();
    await callService(SVC.submit, { sheetId: sheetId.value, submitType: '超时自动交卷' });
    await loadScope();
    await loadProgress();
    ElMessage.warning('倒计时归零，已自动交卷');
  } catch (err) {
    locked.value = false;
  }
}

async function startExam() {
  if (!pickedExam.value || starting.value) return;
  starting.value = true;
  try {
    const before = pickedExam.value.sheetStatus;
    await callService(SVC.start, {
      examId: examPick.value,
      sessionId: pickedExam.value.sessionId || '',
      loginName: loginName.value
    });
    sheetId.value = '';
    await loadScope();
    if (scope.sheetStatus === '作答中') {
      await loadQuestions(false);
      await loadProgress();
      step.value = 2;
      locked.value = false;
      startClock();
      ElMessage.success(before === '作答中' ? '已恢复作答中答卷' : '已校验名单并建卷，开始作答');
    }
  } catch (err) {
    ElMessage.warning('校验或建卷未成功：' + String((err && err.message) || err));
  } finally {
    starting.value = false;
  }
}

function logBehavior(typeName) {
  if (!sheetId.value || !editable.value || scope.sheetStatus !== '作答中') return;
  const now = Date.now();
  const last = events.value.find((e) => e.typeName === typeName);
  if (last && now - last.ts < 3000) return;
  const item = {
    typeName,
    occurTime: nowTime(),
    device: String((typeof navigator !== 'undefined' && navigator.userAgent) || '').slice(0, 60),
    ip: scope.loginIp || '',
    ts: now
  };
  events.value.unshift(item);
  callService(SVC.behavior, {
    sheetId: sheetId.value,
    typeName,
    deviceInfo: item.device,
    loginName: loginName.value
  }).catch(() => {});
}

function onVisibility() {
  logBehavior(document.hidden ? '切屏' : '返回');
}

function onOffline() {
  logBehavior('断线重连');
}

function onOnline() {
  logBehavior('断线重连');
}

function onLeave() {
  logBehavior('返回');
}

onMounted(async () => {
  const query = (typeof window !== 'undefined' && window.location.search) || '';
  const params = new URLSearchParams(query);
  sheetId.value = String(params.get('sheet_id') || params.get('sheetId') || '');
  loading.value = true;
  try {
    await loadLogin();
  } catch (err) {
    loginName.value = 'admin';
  }
  await loadAll();
  if (step.value === 2) startClock();
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('offline', onOffline);
  window.addEventListener('online', onOnline);
  window.addEventListener('beforeunload', onLeave);
});

onBeforeUnmount(() => {
  if (ticker.value) window.clearInterval(ticker.value);
  if (clock.value) window.clearInterval(clock.value);
  document.removeEventListener('visibilitychange', onVisibility);
  window.removeEventListener('offline', onOffline);
  window.removeEventListener('online', onOnline);
  window.removeEventListener('beforeunload', onLeave);
});

return (_ctx, _cache) => {
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_step = resolveComponent("el-step");
  const _component_el_steps = resolveComponent("el-steps");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_radio = resolveComponent("el-radio");
  const _component_el_radio_group = resolveComponent("el-radio-group");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_checkbox_group = resolveComponent("el-checkbox-group");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_drawer = resolveComponent("el-drawer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, toDisplayString(scope.sheetName || '尚未载入答卷'), 1),
        createElementVNode("div", _hoisted_5, [
          createTextVNode(toDisplayString(scope.examName || '考试待关联') + " · " + toDisplayString(sessionText.value) + " ", 1),
          (scope.loginIp)
            ? (openBlock(), createElementBlock("span", _hoisted_6, "登录 IP " + toDisplayString(scope.loginIp), 1))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        _cache[14] || (_cache[14] = createElementVNode("span", { class: "zd-top__label" }, "剩余时长", -1)),
        createElementVNode("span", {
          class: normalizeClass(["zd-top__time", { 'is-warn': remainWarn.value, 'is-off': locked.value }])
        }, toDisplayString(remainText.value), 3)
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("div", _hoisted_9, "答题进度 " + toDisplayString(answeredCount.value) + " / " + toDisplayString(totalCount.value), 1),
        createVNode(_component_el_progress, {
          percentage: progressPct.value,
          "stroke-width": 8,
          "show-text": false,
          color: "#1B5FA8"
        }, null, 8, ["percentage"])
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("button", {
          class: "zd-btn zd-btn--ghost",
          disabled: !editable.value || saving.value,
          onClick: _cache[0] || (_cache[0] = $event => (saveCurrent(true)))
        }, [...(_cache[15] || (_cache[15] = [
          createElementVNode("i", { class: "fa-solid fa-floppy-disk" }, null, -1),
          createTextVNode(" 全局暂存 ", -1)
        ]))], 8, _hoisted_11),
        createElementVNode("button", {
          class: "zd-btn zd-btn--primary",
          disabled: !editable.value,
          onClick: openSubmit
        }, [...(_cache[16] || (_cache[16] = [
          createElementVNode("i", { class: "fa-solid fa-paper-plane" }, null, -1),
          createTextVNode(" 交卷 ", -1)
        ]))], 8, _hoisted_12)
      ])
    ]),
    createElementVNode("section", _hoisted_13, [
      createVNode(_component_el_steps, {
        active: step.value - 1,
        "align-center": "",
        "finish-status": "success",
        class: "zd-steps__bar"
      }, {
        default: withCtx(() => [
          createVNode(_component_el_step, {
            title: "校验与建卷",
            description: stepOneDesc.value
          }, null, 8, ["description"]),
          createVNode(_component_el_step, {
            title: "逐题作答",
            description: stepTwoDesc.value
          }, null, 8, ["description"])
        ]),
        _: 1
      }, 8, ["active"]),
      createElementVNode("div", _hoisted_14, [
        createElementVNode("span", {
          class: normalizeClass(["zd-chip", scope.rosterOk ? 'is-ok' : 'is-warn'])
        }, [
          _cache[17] || (_cache[17] = createElementVNode("i", { class: "fa-solid fa-id-card" }, null, -1)),
          createTextVNode(" 名单在册：" + toDisplayString(scope.rosterOk ? '是' : '否'), 1)
        ], 2),
        createElementVNode("span", {
          class: normalizeClass(["zd-chip", 'is-' + statusCls.value])
        }, [
          _cache[18] || (_cache[18] = createElementVNode("i", { class: "fa-solid fa-circle-dot" }, null, -1)),
          createTextVNode(" 答卷状态：" + toDisplayString(scope.sheetStatus || '无'), 1)
        ], 2),
        createElementVNode("span", _hoisted_15, [
          _cache[19] || (_cache[19] = createElementVNode("i", { class: "fa-solid fa-hashtag" }, null, -1)),
          createTextVNode(" 答卷号 " + toDisplayString(sheetShort.value), 1)
        ]),
        (scope.previewMode === 1)
          ? (openBlock(), createElementBlock("span", _hoisted_16, [...(_cache[20] || (_cache[20] = [
              createElementVNode("i", { class: "fa-solid fa-eye" }, null, -1),
              createTextVNode(" 未绑定学号·预览模式 ", -1)
            ]))]))
          : createCommentVNode("", true)
      ])
    ]),
    (loading.value)
      ? (openBlock(), createElementBlock("div", _hoisted_17, [...(_cache[21] || (_cache[21] = [
          createElementVNode("i", { class: "fa-solid fa-spinner fa-spin" }, null, -1),
          createTextVNode(" 正在加载答卷与题目 ", -1)
        ]))]))
      : (loadError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_18, [
            _cache[22] || (_cache[22] = createElementVNode("i", { class: "fa-solid fa-triangle-exclamation" }, null, -1)),
            createTextVNode(" " + toDisplayString(loadError.value) + " ", 1),
            createElementVNode("button", {
              class: "zd-btn zd-btn--ghost",
              onClick: reloadAll
            }, "重试")
          ]))
        : (step.value === 1)
          ? (openBlock(), createElementBlock("section", _hoisted_19, [
              _cache[24] || (_cache[24] = createElementVNode("div", { class: "zd-verify__head" }, "步骤 1 · 校验本人名单后建卷或恢复", -1)),
              createElementVNode("div", _hoisted_20, [
                _cache[23] || (_cache[23] = createElementVNode("span", { class: "zd-verify__label" }, "待答考试", -1)),
                createVNode(_component_el_select, {
                  modelValue: examPick.value,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((examPick).value = $event)),
                  filterable: "",
                  class: "zd-verify__sel",
                  placeholder: "选择本人名单内的考试"
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(exams.value, (item) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: item.examId,
                        label: item.examName,
                        value: item.examId
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue"]),
                createElementVNode("button", {
                  class: "zd-btn zd-btn--primary",
                  disabled: !examPick.value || starting.value,
                  onClick: startExam
                }, toDisplayString(starting.value ? '处理中' : '校验并开始'), 9, _hoisted_21)
              ]),
              (pickedExam.value)
                ? (openBlock(), createElementBlock("div", _hoisted_22, [
                    createElementVNode("div", _hoisted_23, "场次：" + toDisplayString(pickedExam.value.sessionName) + " · " + toDisplayString(pickedExam.value.sessionStart) + " 至 " + toDisplayString(pickedExam.value.sessionEnd), 1),
                    createElementVNode("div", _hoisted_24, [
                      createTextVNode(" 校验结果：本人名单" + toDisplayString(pickedExam.value.rosterOk ? '在册' : '未在册') + " · 现有答卷 " + toDisplayString(pickedExam.value.sheetStatus || '无') + " ", 1),
                      (pickedExam.value.sheetStatus === '作答中')
                        ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                            createTextVNode("（点「校验并开始」将恢复该卷，不新建）")
                          ], 64))
                        : (!pickedExam.value.sheetStatus)
                          ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                              createTextVNode("（点「校验并开始」将新建一份作答中答卷）")
                            ], 64))
                          : createCommentVNode("", true)
                    ])
                  ]))
                : createCommentVNode("", true),
              (!exams.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_25, " 名单里还没有可作答的考试，请回到我的考试查看考务是否已编场。 "))
                : createCommentVNode("", true),
              _cache[25] || (_cache[25] = createElementVNode("div", { class: "zd-verify__line is-muted" }, " 校验规则：只允许本人名单所在场次、且答卷状态不是已交卷；已有作答中答卷一律恢复原卷，不重复建卷。 ", -1))
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_26, [
              createElementVNode("section", _hoisted_27, [
                createElementVNode("div", _hoisted_28, [
                  createElementVNode("span", _hoisted_29, "第 " + toDisplayString(current.value.questionNo || 1) + " 题", 1),
                  createElementVNode("span", _hoisted_30, toDisplayString(current.value.typeName || '未分类'), 1),
                  createElementVNode("span", _hoisted_31, toDisplayString(current.value.score || 0) + " 分", 1),
                  createElementVNode("button", {
                    class: normalizeClass(["zd-mark", { 'is-on': currentMarked.value }]),
                    disabled: !editable.value,
                    onClick: toggleMark
                  }, [
                    _cache[26] || (_cache[26] = createElementVNode("i", { class: "fa-solid fa-flag" }, null, -1)),
                    createTextVNode(" " + toDisplayString(currentMarked.value ? '取消标记' : '标记'), 1)
                  ], 10, _hoisted_32)
                ]),
                createElementVNode("div", {
                  class: "zd-q__stem",
                  innerHTML: current.value.stem || ''
                }, null, 8, _hoisted_33),
                createElementVNode("div", _hoisted_34, [
                  (answerKind.value === 'radio')
                    ? (openBlock(), createBlock(_component_el_radio_group, {
                        key: 0,
                        modelValue: answers[current.value.questionNo],
                        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((answers[current.value.questionNo]) = $event)),
                        disabled: !editable.value
                      }, {
                        default: withCtx(() => [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(currentOptions.value, (opt) => {
                            return (openBlock(), createBlock(_component_el_radio, {
                              key: opt.key,
                              label: opt.key,
                              class: "zd-opt"
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(opt.label), 1)
                              ]),
                              _: 2
                            }, 1032, ["label"]))
                          }), 128))
                        ]),
                        _: 1
                      }, 8, ["modelValue", "disabled"]))
                    : (answerKind.value === 'checkbox')
                      ? (openBlock(), createBlock(_component_el_checkbox_group, {
                          key: 1,
                          modelValue: multiAnswers.value,
                          "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((multiAnswers).value = $event)),
                          disabled: !editable.value
                        }, {
                          default: withCtx(() => [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(currentOptions.value, (opt) => {
                              return (openBlock(), createBlock(_component_el_checkbox, {
                                key: opt.key,
                                label: opt.key,
                                class: "zd-opt"
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(opt.label), 1)
                                ]),
                                _: 2
                              }, 1032, ["label"]))
                            }), 128))
                          ]),
                          _: 1
                        }, 8, ["modelValue", "disabled"]))
                      : (answerKind.value === 'textarea')
                        ? (openBlock(), createBlock(_component_el_input, {
                            key: 2,
                            modelValue: answers[current.value.questionNo],
                            "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((answers[current.value.questionNo]) = $event)),
                            type: "textarea",
                            rows: 6,
                            disabled: !editable.value,
                            placeholder: "请写出作答过程与结论"
                          }, null, 8, ["modelValue", "disabled"]))
                        : (openBlock(), createBlock(_component_el_input, {
                            key: 3,
                            modelValue: answers[current.value.questionNo],
                            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((answers[current.value.questionNo]) = $event)),
                            disabled: !editable.value,
                            placeholder: "填写答案"
                          }, null, 8, ["modelValue", "disabled"]))
                ]),
                (feedbackText.value)
                  ? (openBlock(), createElementBlock("div", {
                      key: 0,
                      class: normalizeClass(["zd-q__fb", feedbackCls.value])
                    }, toDisplayString(feedbackText.value), 3))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_35, [
                  createElementVNode("button", {
                    class: "zd-btn zd-btn--ghost",
                    disabled: !editable.value || current.value.questionNo <= 1,
                    onClick: _cache[6] || (_cache[6] = $event => (goto(current.value.questionNo - 1)))
                  }, " 上一题 ", 8, _hoisted_36),
                  createElementVNode("button", {
                    class: "zd-btn zd-btn--ghost",
                    disabled: !editable.value || current.value.questionNo >= totalCount.value,
                    onClick: _cache[7] || (_cache[7] = $event => (goto(current.value.questionNo + 1)))
                  }, " 下一题 ", 8, _hoisted_37),
                  _cache[27] || (_cache[27] = createElementVNode("span", { class: "zd-q__hint" }, "切题即自动暂存；每 30 秒再存一次", -1))
                ])
              ]),
              createElementVNode("aside", _hoisted_38, [
                createElementVNode("div", _hoisted_39, [
                  _cache[28] || (_cache[28] = createTextVNode(" 题号导航 ", -1)),
                  createElementVNode("span", _hoisted_40, "未答 " + toDisplayString(unansweredCount.value) + " · 标记 " + toDisplayString(markedCount.value), 1)
                ]),
                createElementVNode("div", _hoisted_41, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(questions.value, (item) => {
                    return (openBlock(), createElementBlock("button", {
                      key: item.questionNo,
                      type: "button",
                      class: normalizeClass(["zd-cell", cellClass(item)]),
                      disabled: !editable.value,
                      onClick: $event => (goto(item.questionNo))
                    }, toDisplayString(item.questionNo), 11, _hoisted_42))
                  }), 128))
                ]),
                _cache[29] || (_cache[29] = createStaticVNode("<div class=\"zd-nav__legend\" data-v-c24a95f3><span class=\"zd-lg\" data-v-c24a95f3><i class=\"zd-dot is-cur\" data-v-c24a95f3></i>当前</span><span class=\"zd-lg\" data-v-c24a95f3><i class=\"zd-dot is-done\" data-v-c24a95f3></i>已答</span><span class=\"zd-lg\" data-v-c24a95f3><i class=\"zd-dot is-mark\" data-v-c24a95f3></i>标记</span><span class=\"zd-lg\" data-v-c24a95f3><i class=\"zd-dot is-todo\" data-v-c24a95f3></i>未答</span></div>", 1)),
                createElementVNode("button", {
                  class: "zd-btn zd-btn--ghost zd-nav__more",
                  onClick: _cache[8] || (_cache[8] = $event => (drawerOpen.value = true))
                }, " 留痕流水 " + toDisplayString(scope.behaviorCount || 0) + " 条 ", 1)
              ])
            ])),
    (expired.value && !locked.value)
      ? (openBlock(), createElementBlock("div", _hoisted_43, [...(_cache[30] || (_cache[30] = [
          createElementVNode("i", { class: "fa-solid fa-hourglass-end" }, null, -1),
          createTextVNode(" 本卷作答时长已用尽，作答区已锁定；点顶部「交卷」以超时自动交卷方式提交。 ", -1)
        ]))]))
      : createCommentVNode("", true),
    createElementVNode("section", {
      class: normalizeClass(["zd-save", 'is-' + saveState.value])
    }, [
      _cache[31] || (_cache[31] = createElementVNode("i", { class: "fa-solid fa-cloud-arrow-up" }, null, -1)),
      createElementVNode("span", _hoisted_44, toDisplayString(saveText.value), 1),
      createElementVNode("span", _hoisted_45, "最后暂存 " + toDisplayString(lastSavedAt.value || '尚未暂存'), 1),
      (pendingCount.value)
        ? (openBlock(), createElementBlock("button", {
            key: 0,
            class: "zd-btn zd-btn--ghost zd-save__retry",
            disabled: !editable.value || saving.value,
            onClick: flushAll
          }, " 重试 " + toDisplayString(pendingCount.value) + " 题 ", 9, _hoisted_46))
        : createCommentVNode("", true)
    ], 2),
    createVNode(_component_el_dialog, {
      modelValue: submitOpen.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((submitOpen).value = $event)),
      title: "确认交卷",
      width: "520px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "zd-btn zd-btn--ghost",
          onClick: _cache[9] || (_cache[9] = $event => (submitOpen.value = false))
        }, "继续作答"),
        createElementVNode("button", {
          class: "zd-btn zd-btn--primary",
          disabled: submitting.value,
          onClick: _cache[10] || (_cache[10] = $event => (confirmSubmit(submitType.value)))
        }, toDisplayString(submitting.value ? '交卷中' : '确认交卷'), 9, _hoisted_52)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_47, [
          createElementVNode("div", _hoisted_48, [
            _cache[32] || (_cache[32] = createElementVNode("span", null, "已答", -1)),
            createElementVNode("b", null, toDisplayString(answeredCount.value) + " 题", 1)
          ]),
          createElementVNode("div", {
            class: normalizeClass(["zd-sub__row", { 'is-warn': unansweredCount.value > 0 }])
          }, [
            _cache[33] || (_cache[33] = createElementVNode("span", null, "未答", -1)),
            createElementVNode("b", null, toDisplayString(unansweredCount.value) + " 题", 1)
          ], 2),
          createElementVNode("div", _hoisted_49, [
            _cache[34] || (_cache[34] = createElementVNode("span", null, "待阅主观题", -1)),
            createElementVNode("b", null, toDisplayString(pendingCount2.value) + " 题", 1)
          ]),
          (unansweredCount.value > 0)
            ? (openBlock(), createElementBlock("div", _hoisted_50, " 还有 " + toDisplayString(unansweredCount.value) + " 题没有作答，交卷后不能再修改答案。 ", 1))
            : createCommentVNode("", true),
          createElementVNode("div", _hoisted_51, "主观题交卷后为「待阅」，不计 0 分；本次交卷类型：" + toDisplayString(submitType.value), 1)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_drawer, {
      modelValue: drawerOpen.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((drawerOpen).value = $event)),
      title: "本次作答自动留痕",
      size: "420px"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_53, [
          createElementVNode("div", _hoisted_54, " 该卷累计留痕 " + toDisplayString(scope.behaviorCount || 0) + " 条，其中切屏与断线由本页自动写入 ", 1),
          createVNode(_component_el_table, {
            data: pagedEvents.value,
            size: "small",
            class: "zd-drawer__tb"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                prop: "typeName",
                label: "类型",
                width: "96"
              }),
              createVNode(_component_el_table_column, {
                prop: "occurTime",
                label: "发生时间",
                width: "150"
              }),
              createVNode(_component_el_table_column, {
                prop: "device",
                label: "设备",
                "show-overflow-tooltip": ""
              }),
              createVNode(_component_el_table_column, {
                prop: "ip",
                label: "IP",
                width: "110"
              })
            ]),
            _: 1
          }, 8, ["data"]),
          (!events.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_55, "本轮还没有触发切屏、返回或断线"))
            : createCommentVNode("", true),
          createVNode(_component_el_pagination, {
            "current-page": evPage.value,
            "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((evPage).value = $event)),
            "page-size": 5,
            total: events.value.length,
            layout: "prev, pager, next",
            class: "zd-drawer__pg"
          }, null, 8, ["current-page", "total"])
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c24a95f3"]]);

export { Page, Page as default };
