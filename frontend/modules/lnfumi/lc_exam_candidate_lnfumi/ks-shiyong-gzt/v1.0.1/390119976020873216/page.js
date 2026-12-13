const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, createCommentVNode, Fragment, createVNode, withKeys, withCtx, renderList, normalizeClass, normalizeStyle, withDirectives, createBlock  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "ksgz-page",
  "data-page-archetype": "A11"
};
const _hoisted_2 = { class: "ksgz-bar" };
const _hoisted_3 = { class: "ksgz-bar-id" };
const _hoisted_4 = { class: "ksgz-bar-txt" };
const _hoisted_5 = { class: "ksgz-bar-name" };
const _hoisted_6 = {
  key: 0,
  class: "ksgz-preview-tag"
};
const _hoisted_7 = { class: "ksgz-bar-sub" };
const _hoisted_8 = { class: "ksgz-bar-right" };
const _hoisted_9 = { class: "ksgz-datatime" };
const _hoisted_10 = {
  class: "ksgz-steps",
  role: "tablist",
  "aria-label": "入场步骤"
};
const _hoisted_11 = ["aria-selected", "disabled", "onClick"];
const _hoisted_12 = { class: "ksgz-step-dot" };
const _hoisted_13 = { class: "ksgz-step-txt" };
const _hoisted_14 = { class: "ksgz-step-badge" };
const _hoisted_15 = { class: "ksgz-context" };
const _hoisted_16 = { class: "ksgz-context-strong" };
const _hoisted_17 = {
  key: 0,
  class: "ksgz-context-code"
};
const _hoisted_18 = { class: "ksgz-context-sub" };
const _hoisted_19 = { class: "ksgz-context-step" };
const _hoisted_20 = {
  key: 0,
  class: "ksgz-err"
};
const _hoisted_21 = { class: "ksgz-err-txt" };
const _hoisted_22 = { class: "ksgz-stage" };
const _hoisted_23 = {
  key: 0,
  class: "ksgz-card"
};
const _hoisted_24 = {
  key: 0,
  class: "ksgz-empty"
};
const _hoisted_25 = {
  key: 1,
  class: "ksgz-identity"
};
const _hoisted_26 = {
  key: 2,
  class: "ksgz-block-note warn"
};
const _hoisted_27 = { class: "ksgz-subhead" };
const _hoisted_28 = { class: "ksgz-subhead-cnt" };
const _hoisted_29 = { class: "ksgz-pager" };
const _hoisted_30 = { class: "ksgz-actions" };
const _hoisted_31 = { class: "ksgz-actions-hint" };
const _hoisted_32 = {
  key: 1,
  class: "ksgz-card"
};
const _hoisted_33 = { class: "ksgz-notice" };
const _hoisted_34 = { class: "ksgz-notice-head" };
const _hoisted_35 = {
  key: 0,
  class: "ksgz-notice-file"
};
const _hoisted_36 = {
  key: 1,
  class: "ksgz-notice-none"
};
const _hoisted_37 = { class: "ksgz-notice-body" };
const _hoisted_38 = { class: "ksgz-subhead" };
const _hoisted_39 = { class: "ksgz-subhead-cnt" };
const _hoisted_40 = {
  key: 1,
  class: "ksgz-block-note"
};
const _hoisted_41 = { class: "ksgz-actions" };
const _hoisted_42 = {
  key: 2,
  class: "ksgz-card"
};
const _hoisted_43 = { class: "ksgz-checkbar-icon" };
const _hoisted_44 = { class: "ksgz-checkbar-txt" };
const _hoisted_45 = { class: "ksgz-checkbar-timer" };
const _hoisted_46 = {
  key: 0,
  class: "ksgz-ok"
};
const _hoisted_47 = { class: "ksgz-ok-txt" };
const _hoisted_48 = { class: "ksgz-actions" };
const _hoisted_49 = {
  key: 3,
  class: "ksgz-card"
};
const _hoisted_50 = { class: "ksgz-actions" };
const _hoisted_51 = { class: "ksgz-summary" };
const _hoisted_52 = { class: "ksgz-foot" };
const _hoisted_53 = { class: "ksgz-foot-step" };
const _hoisted_54 = { class: "ksgz-foot-time" };
const ANSWER_PAGE = '/dynamic/lc_answer_sheet_lnfumi/zx-dati';
const MY_EXAM = '/dynamic/lc_exam_candidate_lnfumi/wd-kaoshi';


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

const STEPS = [
  { key: 'identity', title: '核身份与场次' },
  { key: 'notice', title: '确认须知与规则' },
  { key: 'admit', title: '入场核验' },
  { key: 'answer', title: '进入答题' }
];

const SVC = {
  scope: '/api/lc/data-service/ks_gz_scope',
  sessions: '/api/lc/data-service/ks_gz_sessions',
  detail: '/api/lc/data-service/ks_gz_detail',
  admit: '/api/lc/data-service/ks_gz_admit'
};

// 跨子系统：学生在线考试 · 在线答题（zx-dati 尚未发布，发布后置 true 即真跳转）
const STATUS_COLOR = {
  待入场: '#D98A1F',
  作答中: '#1B5FA8',
  已交卷: '#2E9E5B',
  缺考: '#C24B4B'
};

const router = useRouter();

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

function statusStyle(name) {
  const color = STATUS_COLOR[name] || '#7FB6E8';
  return { color, borderColor: color + '55', background: color + '14' };
}

// 平台时间列按北京时间（+08:00）入库；显式带偏移解析，避免浏览器时区不同导致入场窗口判断漂移
function parseTime(value) {
  if (!value) return 0;
  const text = String(value).trim().replace(' ', 'T');
  const full = text.length === 16 ? text + ':00' : text;
  const ts = Date.parse(full + '+08:00');
  return Number.isNaN(ts) ? 0 : ts;
}

function two(n) {
  return String(n).padStart(2, '0');
}

function humanSpan(ms) {
  if (ms <= 0) return '00:00:00';
  const total = Math.floor(ms / 1000);
  const d = Math.floor(total / 86400);
  const h = Math.floor((total % 86400) / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = total % 60;
  return (d > 0 ? d + ' 天 ' : '') + two(h) + ':' + two(m) + ':' + two(s);
}

const step = ref(0);
const nowTs = ref(Date.now());
const loading = ref(false);
const admitting = ref(false);
const noticeChecked = ref(false);
const previewNo = ref('');
const errorText = ref('');
const footMsg = ref('');
const footTone = ref('info');
const seq = ref(0);
let timer = null;

const who = reactive({
  loginName: '',
  matched: 0,
  matchedStudentNo: '',
  previewAllowed: 0,
  candidateTotal: 0,
  pendingTotal: 0,
  defaultStudentNo: '',
  dataTime: '',
  loaded: false
});

const sessions = reactive({ rows: [], total: 0, page: 1, perPage: 5, loading: false, studentNo: '' });

const detail = reactive({
  candidateId: '',
  studentNo: '',
  studentName: '',
  statusId: '',
  statusName: '',
  admitTime: '',
  submitTime: '',
  absentReason: '',
  examId: '',
  examName: '',
  examCode: '',
  examStart: '',
  examEnd: '',
  sessionId: '',
  sessionName: '',
  sessionStart: '',
  sessionEnd: '',
  sessionStatus: '',
  ruleId: '',
  ruleStatus: '',
  durationMinutes: 0,
  attemptMax: 0,
  switchMax: 0,
  leaveMax: 0,
  lateMinutes: 0,
  randomQuestion: '0',
  randomOption: '0',
  showAnswer: '0',
  ruleTotal: 0,
  ruleEnabledTotal: 0,
  dataTime: ''
});

const confirm = reactive({ open: false, now: '' });
const jump = reactive({ open: false, path: ANSWER_PAGE, candidateId: '', examId: '', sessionId: '' });

const isPreview = computed(() => who.matched === 0 && who.previewAllowed === 1);
const admitted = computed(() => !!detail.admitTime);
const sessionRange = computed(() => {
  if (!detail.sessionStart && !detail.sessionEnd) return '场次时间未配置';
  return (detail.sessionStart || '未配置') + ' 至 ' + (detail.sessionEnd || '未配置');
});

function flagText(v) {
  return String(v) === '1' ? '开启' : '关闭';
}

function summaryClass(done) {
  return done ? 'ksgz-summary-ok' : 'ksgz-summary-wait';
}

function stepBadge(i) {
  if (i === 0) return sessions.total + ' 场';
  if (i === 1) return (detail.ruleEnabledTotal || 0) + ' 规则';
  if (i === 2) return admitted.value ? '已入场' : '待核验';
  return '1 场';
}

function stepHint(i) {
  if (i === 0) return detail.studentNo ? '学号已核' : '待核身份';
  if (i === 1) return noticeChecked.value ? '须知已阅' : '待勾选';
  if (i === 2) return admitted.value ? '入场已写入' : '待确认入场';
  return admitted.value ? '可进入' : '需先入场';
}

function stepClass(i) {
  const done = (i === 0 && !!detail.studentNo) || (i === 1 && noticeChecked.value) || (i === 2 && admitted.value) || (i === 3 && admitted.value);
  return {
    'is-current': step.value === i,
    'is-done': done && step.value !== i,
    'is-pending': !done && step.value !== i
  };
}

const canNext1 = computed(() => !!detail.candidateId && !!detail.examId);

function canGoto(i) {
  if (i === step.value) return false;
  if (i < step.value) return true;
  if (i === 1) return canNext1.value;
  if (i === 2) return canNext1.value && noticeChecked.value;
  if (i === 3) return admitted.value;
  return false;
}

function goto(i) {
  if (i === step.value) return;
  if (i > step.value && !canGoto(i)) return;
  step.value = i;
  footMsg.value = '';
}

function rowClass({ row }) {
  return row.candidateId === detail.candidateId ? 'ksgz-row-active' : '';
}

// 入场时间窗：上界＝MIN(session_start + late_minutes, session_end)；late_minutes=0 时上界＝session_start
const windowInfo = computed(() => {
  const out = { can: false, tone: 'block', icon: '!', title: '不可入场', reason: '', timer: '' };
  if (!detail.candidateId) {
    out.reason = '未载入名单，先在第一步选择场次。';
    return out;
  }
  if (!detail.examId) {
    out.reason = '该场次未关联考试，无法核验入场。';
    return out;
  }
  if (admitted.value) {
    out.can = false;
    out.tone = 'done';
    out.icon = '✓';
    out.title = '已入场';
    out.reason = '入场时间 ' + detail.admitTime + '，名单状态 ' + detail.statusName + '。';
    out.timer = '入场已完成';
    return out;
  }
  if (detail.statusName && detail.statusName !== '待入场') {
    out.reason = '名单状态为「' + detail.statusName + '」，不可再入场。';
    return out;
  }
  const start = parseTime(detail.sessionStart);
  const end = parseTime(detail.sessionEnd);
  if (!start || !end) {
    out.reason = '场次起止时间缺失，无法核验入场。';
    return out;
  }
  const late = Number(detail.lateMinutes || 0) || 0;
  const lateLimit = start + late * 60000;
  const now = nowTs.value;
  out.timer = '距场次结束 ' + humanSpan(end - now);
  if (now > end) {
    out.title = '场次已结束';
    out.reason = '当前时间已晚于场次结束时间 ' + detail.sessionEnd + '，不可入场。';
    return out;
  }
  if (now > lateLimit) {
    out.title = '已超过迟到上限';
    out.reason = '本场迟到允许 ' + late + ' 分钟，开考后超过该时长不可入场（缺考由教务在台账标注）。';
    return out;
  }
  out.can = true;
  out.tone = 'ready';
  out.icon = '✓';
  out.title = '可以入场';
  out.reason = now < start
    ? '未到开考时间，可提前入场候考；开考后迟到上限 ' + late + ' 分钟。'
    : '已开考 ' + Math.max(0, Math.floor((now - start) / 60000)) + ' 分钟，仍在迟到上限 ' + late + ' 分钟内。';
  out.timer = now < start ? '距开考 ' + humanSpan(start - now) : '距场次结束 ' + humanSpan(end - now);
  return out;
});

function fillDetail(row) {
  Object.keys(detail).forEach((key) => {
    if (row && Object.prototype.hasOwnProperty.call(row, key)) {
      detail[key] = row[key] == null ? '' : row[key];
    }
  });
}

async function loadScope() {
  let loginName = '';
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    loginName = user.userName || '';
  } catch (e) {
    loginName = '';
  }
  who.loginName = loginName;
  const data = toRows(await callService(SVC.scope, { loginName })).rows[0] || {};
  who.matched = Number(data.matched) || 0;
  who.matchedStudentNo = data.matchedStudentNo || '';
  who.previewAllowed = Number(data.previewAllowed) || 0;
  who.candidateTotal = Number(data.candidateTotal) || 0;
  who.pendingTotal = Number(data.pendingTotal) || 0;
  who.defaultStudentNo = data.defaultStudentNo || '';
  who.dataTime = data.dataTime || '';
  who.loaded = true;
  return who.matched === 1 && who.matchedStudentNo ? who.matchedStudentNo : who.defaultStudentNo;
}

async function loadSessions(studentNo, page) {
  const token = ++seq.value;
  sessions.loading = true;
  sessions.studentNo = studentNo;
  sessions.page = page || sessions.page || 1;
  try {
    const data = toRows(await callService(SVC.sessions, {
      studentNo,
      page: sessions.page,
      perPage: sessions.perPage
    }));
    if (token !== seq.value) return null;
    sessions.rows = data.rows;
    sessions.total = data.total;
    return data.rows;
  } finally {
    if (token === seq.value) sessions.loading = false;
  }
}

async function loadDetail(candidateId) {
  if (!candidateId) {
    fillDetail(null);
    detail.candidateId = '';
    detail.dataTime = who.dataTime;
    return;
  }
  const token = ++seq.value;
  const data = toRows(await callService(SVC.detail, { candidateId })).rows[0];
  if (token !== seq.value) return;
  if (!data) {
    fillDetail(null);
    detail.candidateId = '';
    return;
  }
  fillDetail(data);
  if (detail.admitTime) {
    step.value = 2;
    noticeChecked.value = true;
  }
}

async function reload() {
  loading.value = true;
  errorText.value = '';
  try {
    const studentNo = sessions.studentNo || previewNo.value || who.defaultStudentNo || who.matchedStudentNo;
    const rows = await loadSessions(studentNo, sessions.page);
    if (rows && rows.length) {
      const current = rows.find((r) => r.candidateId === detail.candidateId) || rows[0];
      await loadDetail(current.candidateId);
    } else {
      detail.candidateId = '';
    }
    if (isPreview.value) previewNo.value = studentNo;
  } catch (e) {
    errorText.value = (e && e.message) || '数据加载异常，请重试';
  } finally {
    loading.value = false;
  }
}

async function loadByNo(studentNo) {
  const target = String(studentNo || '').trim();
  if (!target) {
    ElMessage.warning('请输入要预览的学号');
    return;
  }
  loading.value = true;
  errorText.value = '';
  try {
    const rows = await loadSessions(target, 1);
    if (!rows || !rows.length) {
      errorText.value = '该学号不在名单内：' + target + '（已保留上次载入结果）';
      return;
    }
    noticeChecked.value = false;
    step.value = 0;
    await loadDetail(rows[0].candidateId);
  } catch (e) {
    errorText.value = (e && e.message) || '载入学号失败，请重试';
  } finally {
    loading.value = false;
  }
}

async function turnPage(page) {
  try {
    const rows = await loadSessions(sessions.studentNo, page);
    if (rows && rows.length) {
      const current = rows.find((r) => r.candidateId === detail.candidateId) || rows[0];
      await loadDetail(current.candidateId);
    }
  } catch (e) {
    errorText.value = (e && e.message) || '翻页失败，请重试';
  }
}

async function pickSession(row) {
  if (!row || row.candidateId === detail.candidateId) return;
  noticeChecked.value = false;
  step.value = 0;
  errorText.value = '';
  try {
    await loadDetail(row.candidateId);
  } catch (e) {
    errorText.value = (e && e.message) || '切换场次失败，请重试';
  }
}

function downloadNotice() {
  const name = detail.attachment || '考生须知';
  const url = String(name);
  if (typeof window !== 'undefined' && typeof window.__HC_DOWNLOAD__ === 'function') {
    window.__HC_DOWNLOAD__(url, name);
    return;
  }
  window.open(url, '_blank');
}

function askAdmit() {
  if (!windowInfo.value.can) return;
  confirm.now = detail.dataTime || new Date().toISOString().slice(0, 16).replace('T', ' ');
  confirm.open = true;
}

async function doAdmit() {
  if (admitting.value) return;
  admitting.value = true;
  footMsg.value = '';
  try {
    const affected = await callService(SVC.admit, { candidateId: detail.candidateId });
    const back = toRows(await callService(SVC.detail, { candidateId: detail.candidateId })).rows[0] || null;
    if (!back || !back.admitTime) {
      footTone.value = 'error';
      footMsg.value = '入场写入未生效，请重试';
      ElMessage.warning('入场写入未生效，请重试');
      return;
    }
    fillDetail(back);
    noticeChecked.value = true;
    step.value = 2;
    const skipped = Number(affected) === 0;
    footTone.value = skipped ? 'info' : 'ok';
    footMsg.value = skipped ? '已入场（幂等跳过写库）· ' + back.admitTime : '入场已写入 · ' + back.admitTime;
    confirm.open = false;
  } catch (e) {
    footTone.value = 'error';
    footMsg.value = (e && e.message) || '入场写入失败，请重试';
    ElMessage.warning(footMsg.value);
  } finally {
    admitting.value = false;
  }
}

function enterAnswer() {
  if (!admitted.value) return;
  jump.path = ANSWER_PAGE;
  jump.candidateId = detail.candidateId;
  jump.examId = detail.examId;
  jump.sessionId = detail.sessionId;
  {
    jump.open = true;
    return;
  }
}

async function copyJump() {
  const text = jump.path + '?candidate_id=' + jump.candidateId + '&exam_id=' + jump.examId + '&session_id=' + jump.sessionId;
  try {
    await navigator.clipboard.writeText(text);
    ElMessage.success('链接已复制');
  } catch (e) {
    ElMessage.warning('复制失败，请手工选中链接');
  }
}

function backToMyExam() {
  router.push({ path: MY_EXAM, query: { candidate_id: detail.candidateId } }).catch(() => {
    ElMessage.warning('我的考试暂不可达');
  });
}

onMounted(async () => {
  loading.value = true;
  try {
    const studentNo = await loadScope();
    previewNo.value = studentNo;
    const rows = await loadSessions(studentNo, 1);
    if (rows && rows.length) {
      await loadDetail(rows[0].candidateId);
    }
  } catch (e) {
    errorText.value = (e && e.message) || '数据加载异常，请重试';
  } finally {
    loading.value = false;
  }
  timer = setInterval(() => {
    nowTs.value = Date.now();
  }, 1000);
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
  timer = null;
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "ksgz-avatar" }, "考", -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("div", _hoisted_5, [
            createTextVNode(toDisplayString(detail.studentName || '未载入考生') + " ", 1),
            (isPreview.value)
              ? (openBlock(), createElementBlock("span", _hoisted_6, "未绑定学号·预览模式"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_7, [
            createTextVNode(" 学号 " + toDisplayString(detail.studentNo || '未绑定') + " ", 1),
            _cache[14] || (_cache[14] = createElementVNode("i", { class: "ksgz-dot" }, null, -1)),
            createTextVNode(" 本院名单 " + toDisplayString(who.candidateTotal || 0) + " 人 · 待入场 " + toDisplayString(who.pendingTotal || 0) + " 人 ", 1)
          ])
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        (isPreview.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(_component_el_input, {
                modelValue: previewNo.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((previewNo).value = $event)),
                class: "ksgz-preview-input",
                size: "small",
                placeholder: "输入学号载入",
                onKeyup: _cache[1] || (_cache[1] = withKeys($event => (loadByNo(previewNo.value)), ["enter"]))
              }, null, 8, ["modelValue"]),
              createVNode(_component_el_button, {
                size: "small",
                loading: loading.value,
                onClick: _cache[2] || (_cache[2] = $event => (loadByNo(previewNo.value)))
              }, {
                default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                  createTextVNode("载入", -1)
                ]))]),
                _: 1
              }, 8, ["loading"])
            ], 64))
          : createCommentVNode("", true),
        createElementVNode("span", _hoisted_9, "数据截至 " + toDisplayString(detail.dataTime || who.dataTime || '--'), 1),
        createVNode(_component_el_button, {
          size: "small",
          class: "ksgz-ghost-btn",
          loading: loading.value,
          onClick: reload
        }, {
          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ])
    ]),
    createElementVNode("div", _hoisted_10, [
      (openBlock(), createElementBlock(Fragment, null, renderList(STEPS, (s, i) => {
        return createElementVNode("button", {
          key: s.key,
          class: normalizeClass(["ksgz-step", stepClass(i)]),
          role: "tab",
          "aria-selected": step.value === i,
          disabled: !canGoto(i),
          type: "button",
          onClick: $event => (goto(i))
        }, [
          createElementVNode("span", _hoisted_12, toDisplayString(i + 1), 1),
          createElementVNode("span", _hoisted_13, [
            createElementVNode("b", null, toDisplayString(s.title), 1),
            createElementVNode("em", null, toDisplayString(stepHint(i)), 1)
          ]),
          createElementVNode("span", _hoisted_14, toDisplayString(stepBadge(i)), 1)
        ], 10, _hoisted_11)
      }), 64))
    ]),
    createElementVNode("div", _hoisted_15, [
      createElementVNode("span", _hoisted_16, toDisplayString(detail.examName || '未载入考试'), 1),
      (detail.examCode)
        ? (openBlock(), createElementBlock("span", _hoisted_17, toDisplayString(detail.examCode), 1))
        : createCommentVNode("", true),
      createElementVNode("span", _hoisted_18, toDisplayString(detail.sessionName || '未载入场次') + " · " + toDisplayString(sessionRange.value), 1),
      createElementVNode("span", _hoisted_19, "第 " + toDisplayString(step.value + 1) + "/4 步", 1)
    ]),
    (errorText.value)
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createElementVNode("span", _hoisted_21, toDisplayString(errorText.value), 1),
          createVNode(_component_el_button, {
            size: "small",
            text: "",
            onClick: reload
          }, {
            default: withCtx(() => [...(_cache[18] || (_cache[18] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_22, [
      (step.value === 0)
        ? (openBlock(), createElementBlock("div", _hoisted_23, [
            _cache[24] || (_cache[24] = createElementVNode("div", { class: "ksgz-card-head" }, [
              createElementVNode("h2", { class: "ksgz-card-title" }, "核身份与场次"),
              createElementVNode("span", { class: "ksgz-card-sub" }, "先确认是本人、场次属于该考试，再进下一步")
            ], -1)),
            (!detail.candidateId && !loading.value)
              ? (openBlock(), createElementBlock("div", _hoisted_24, [...(_cache[19] || (_cache[19] = [
                  createElementVNode("p", { class: "ksgz-empty-title" }, "本人没有可办理的场次", -1),
                  createElementVNode("p", { class: "ksgz-empty-sub" }, "名单由教务下达后出现在这里；如已下达仍未显示，请刷新或联系教务核对学号。", -1)
                ]))]))
              : createCommentVNode("", true),
            (detail.candidateId)
              ? (openBlock(), createElementBlock("div", _hoisted_25, [
                  createVNode(_component_el_descriptions, {
                    column: 2,
                    border: "",
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_descriptions_item, { label: "学号" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.studentNo), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "姓名" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.studentName), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "考试名称" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.examName), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "考试编码" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.examCode || '未关联考试'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "场次名称" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.sessionName), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "场次起止" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(sessionRange.value), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "场次状态" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.sessionStatus || '未配置'), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "名单状态" }, {
                        default: withCtx(() => [
                          createElementVNode("span", {
                            class: "ksgz-tag",
                            style: normalizeStyle(statusStyle(detail.statusName))
                          }, toDisplayString(detail.statusName), 5)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true),
            (detail.candidateId && !detail.examId)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  _cache[21] || (_cache[21] = createTextVNode(" 该场次未关联考试，无法入场；请让教务在「教务考务工作台」补排场次后再来。 ", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    text: "",
                    onClick: backToMyExam
                  }, {
                    default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                      createTextVNode("退回我的考试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true),
            createElementVNode("div", _hoisted_27, [
              _cache[22] || (_cache[22] = createElementVNode("span", null, "本人场次（每页 5 条，按场次开始升序）", -1)),
              createElementVNode("span", _hoisted_28, "共 " + toDisplayString(sessions.total) + " 条", 1)
            ]),
            withDirectives((openBlock(), createBlock(_component_el_table, {
              data: sessions.rows,
              size: "small",
              border: "",
              "empty-text": "本人没有可办理的场次",
              "highlight-current-row": "",
              "row-class-name": rowClass,
              onRowClick: pickSession
            }, {
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  prop: "sessionName",
                  label: "场次",
                  "min-width": "180",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  prop: "sessionStart",
                  label: "开始",
                  width: "140"
                }),
                createVNode(_component_el_table_column, {
                  prop: "sessionEnd",
                  label: "结束",
                  width: "140"
                }),
                createVNode(_component_el_table_column, {
                  prop: "sessionStatus",
                  label: "场次状态",
                  width: "96"
                }),
                createVNode(_component_el_table_column, {
                  prop: "statusName",
                  label: "名单状态",
                  width: "96"
                }),
                createVNode(_component_el_table_column, {
                  prop: "admitTime",
                  label: "入场时间",
                  width: "140"
                }, {
                  default: withCtx((scope) => [
                    createTextVNode(toDisplayString(scope.row.admitTime || '未入场'), 1)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])), [
              [_directive_loading, sessions.loading]
            ]),
            createElementVNode("div", _hoisted_29, [
              createVNode(_component_el_pagination, {
                background: "",
                layout: "prev, pager, next, total",
                total: sessions.total,
                "page-size": sessions.perPage,
                "current-page": sessions.page,
                onCurrentChange: turnPage
              }, null, 8, ["total", "page-size", "current-page"])
            ]),
            createElementVNode("div", _hoisted_30, [
              createElementVNode("span", _hoisted_31, "已选：" + toDisplayString(detail.sessionName || '未选择场次'), 1),
              createVNode(_component_el_button, {
                type: "primary",
                disabled: !canNext1.value,
                onClick: _cache[3] || (_cache[3] = $event => (goto(1)))
              }, {
                default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                  createTextVNode("下一步：确认须知与规则", -1)
                ]))]),
                _: 1
              }, 8, ["disabled"])
            ])
          ]))
        : (step.value === 1)
          ? (openBlock(), createElementBlock("div", _hoisted_32, [
              _cache[30] || (_cache[30] = createElementVNode("div", { class: "ksgz-card-head" }, [
                createElementVNode("h2", { class: "ksgz-card-title" }, "确认须知与规则"),
                createElementVNode("span", { class: "ksgz-card-sub" }, "本场考试的作答规则与考生须知，勾选后放行")
              ], -1)),
              createElementVNode("div", _hoisted_33, [
                createElementVNode("div", _hoisted_34, [
                  _cache[25] || (_cache[25] = createElementVNode("span", { class: "ksgz-notice-title" }, "考生须知", -1)),
                  (detail.attachment)
                    ? (openBlock(), createElementBlock("span", _hoisted_35, [
                        createVNode(_component_el_button, {
                          size: "small",
                          text: "",
                          onClick: downloadNotice
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(detail.attachment), 1)
                          ]),
                          _: 1
                        })
                      ]))
                    : (openBlock(), createElementBlock("span", _hoisted_36, "未上传须知"))
                ]),
                createElementVNode("p", _hoisted_37, toDisplayString(detail.examInvigilate || '未填写监考说明'), 1)
              ]),
              createElementVNode("div", _hoisted_38, [
                _cache[26] || (_cache[26] = createElementVNode("span", null, "本场启用规则", -1)),
                createElementVNode("span", _hoisted_39, toDisplayString(detail.ruleStatus || '未配置') + " · 全院规则 " + toDisplayString(detail.ruleEnabledTotal || 0) + "/" + toDisplayString(detail.ruleTotal || 0) + " 条启用 ", 1)
              ]),
              (detail.ruleId)
                ? (openBlock(), createBlock(_component_el_descriptions, {
                    key: 0,
                    column: 2,
                    border: "",
                    size: "small"
                  }, {
                    default: withCtx(() => [
                      createVNode(_component_el_descriptions_item, { label: "作答时长" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.durationMinutes) + " 分钟", 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "允许交卷次数" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.attemptMax) + " 次", 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "切屏上限" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.switchMax) + " 次", 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "离屏上限" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.leaveMax) + " 次", 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "迟到允许" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(detail.lateMinutes) + " 分钟", 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "题目乱序" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(flagText(detail.randomQuestion)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "选项乱序" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(flagText(detail.randomOption)), 1)
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_descriptions_item, { label: "交卷后显示答案" }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(flagText(detail.showAnswer)), 1)
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }))
                : (openBlock(), createElementBlock("div", _hoisted_40, "未配置考试规则，按场次起止执行入场核验。")),
              createVNode(_component_el_checkbox, {
                modelValue: noticeChecked.value,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((noticeChecked).value = $event)),
                class: "ksgz-check"
              }, {
                default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                  createTextVNode("我已阅读并同意以上须知与规则", -1)
                ]))]),
                _: 1
              }, 8, ["modelValue"]),
              createElementVNode("div", _hoisted_41, [
                createVNode(_component_el_button, {
                  onClick: _cache[5] || (_cache[5] = $event => (goto(0)))
                }, {
                  default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                    createTextVNode("上一步", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_el_button, {
                  type: "primary",
                  disabled: !noticeChecked.value,
                  onClick: _cache[6] || (_cache[6] = $event => (goto(2)))
                }, {
                  default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                    createTextVNode("下一步：入场核验", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"])
              ])
            ]))
          : (step.value === 2)
            ? (openBlock(), createElementBlock("div", _hoisted_42, [
                _cache[36] || (_cache[36] = createElementVNode("div", { class: "ksgz-card-head" }, [
                  createElementVNode("h2", { class: "ksgz-card-title" }, "入场核验"),
                  createElementVNode("span", { class: "ksgz-card-sub" }, "确认后写入入场时间，名单状态由待入场转为作答中")
                ], -1)),
                createElementVNode("div", {
                  class: normalizeClass(["ksgz-checkbar", windowInfo.value.tone])
                }, [
                  createElementVNode("span", _hoisted_43, toDisplayString(windowInfo.value.icon), 1),
                  createElementVNode("div", _hoisted_44, [
                    createElementVNode("b", null, toDisplayString(windowInfo.value.title), 1),
                    createElementVNode("em", null, toDisplayString(windowInfo.value.reason), 1)
                  ]),
                  createElementVNode("span", _hoisted_45, toDisplayString(windowInfo.value.timer), 1)
                ], 2),
                createVNode(_component_el_descriptions, {
                  column: 2,
                  border: "",
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, { label: "学号" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.studentNo), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "姓名" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.studentName), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "考试名称" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.examName), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "场次名称" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.sessionName), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "场次起止" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(sessionRange.value), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "迟到允许" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.lateMinutes) + " 分钟", 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "须知确认" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(noticeChecked.value ? '已阅读' : '待确认'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "入场时间" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.admitTime || '未入场'), 1)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                (admitted.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_46, [
                      _cache[32] || (_cache[32] = createElementVNode("span", { class: "ksgz-ok-icon" }, "✓", -1)),
                      createElementVNode("div", _hoisted_47, [
                        _cache[31] || (_cache[31] = createElementVNode("b", null, "已入场", -1)),
                        createElementVNode("em", null, "入场时间 " + toDisplayString(detail.admitTime) + "，名单状态 " + toDisplayString(detail.statusName) + "；重复确认不会重复写库。", 1)
                      ])
                    ]))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_48, [
                  createVNode(_component_el_button, {
                    onClick: _cache[7] || (_cache[7] = $event => (goto(1)))
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("上一步", -1)
                    ]))]),
                    _: 1
                  }),
                  (!admitted.value)
                    ? (openBlock(), createBlock(_component_el_button, {
                        key: 0,
                        type: "primary",
                        disabled: !windowInfo.value.can,
                        loading: admitting.value,
                        onClick: askAdmit
                      }, {
                        default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                          createTextVNode(" 确认入场 ", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled", "loading"]))
                    : (openBlock(), createBlock(_component_el_button, {
                        key: 1,
                        type: "primary",
                        onClick: _cache[8] || (_cache[8] = $event => (goto(3)))
                      }, {
                        default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                          createTextVNode("下一步：进入答题", -1)
                        ]))]),
                        _: 1
                      }))
                ])
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_49, [
                _cache[39] || (_cache[39] = createElementVNode("div", { class: "ksgz-card-head" }, [
                  createElementVNode("h2", { class: "ksgz-card-title" }, "进入答题"),
                  createElementVNode("span", { class: "ksgz-card-sub" }, "入场记录已落库，答题页按 candidate_id 接续")
                ], -1)),
                createVNode(_component_el_descriptions, {
                  column: 2,
                  border: "",
                  size: "small"
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, { label: "入场时间" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.admitTime || '未入场'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "名单状态" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.statusName), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "场次名称" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.sessionName), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "场次起止" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(sessionRange.value), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "candidate_id" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(detail.candidateId), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "答题端" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(ANSWER_PAGE))
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }),
                _cache[40] || (_cache[40] = createElementVNode("div", { class: "ksgz-block-note" }, " 答题页（学生在线考试 · zx-dati）尚未发布；点「进入答题」按路由占位并带 candidate_id，发布后置常量即真跳转。 ", -1)),
                createElementVNode("div", _hoisted_50, [
                  createVNode(_component_el_button, {
                    onClick: _cache[9] || (_cache[9] = $event => (goto(2)))
                  }, {
                    default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                      createTextVNode("上一步", -1)
                    ]))]),
                    _: 1
                  }),
                  createVNode(_component_el_button, {
                    type: "primary",
                    disabled: !admitted.value,
                    onClick: enterAnswer
                  }, {
                    default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                      createTextVNode("进入答题", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"])
                ])
              ]))
    ]),
    createElementVNode("div", _hoisted_51, [
      _cache[41] || (_cache[41] = createElementVNode("div", { class: "ksgz-summary-head" }, "已确认摘要", -1)),
      createVNode(_component_el_descriptions, {
        column: 4,
        size: "small"
      }, {
        default: withCtx(() => [
          createVNode(_component_el_descriptions_item, { label: "学号" }, {
            default: withCtx(() => [
              createElementVNode("span", {
                class: normalizeClass(summaryClass(!!detail.studentNo))
              }, toDisplayString(detail.studentNo || '待确认'), 3)
            ]),
            _: 1
          }),
          createVNode(_component_el_descriptions_item, { label: "考试/场次" }, {
            default: withCtx(() => [
              createElementVNode("span", {
                class: normalizeClass(summaryClass(!!detail.sessionId))
              }, toDisplayString(detail.sessionName || '待确认'), 3)
            ]),
            _: 1
          }),
          createVNode(_component_el_descriptions_item, { label: "规则与须知" }, {
            default: withCtx(() => [
              createElementVNode("span", {
                class: normalizeClass(summaryClass(noticeChecked.value))
              }, toDisplayString(noticeChecked.value ? '已阅读' : '待确认'), 3)
            ]),
            _: 1
          }),
          createVNode(_component_el_descriptions_item, { label: "入场时间" }, {
            default: withCtx(() => [
              createElementVNode("span", {
                class: normalizeClass(summaryClass(admitted.value))
              }, toDisplayString(detail.admitTime || '待确认'), 3)
            ]),
            _: 1
          })
        ]),
        _: 1
      })
    ]),
    createElementVNode("div", _hoisted_52, [
      createElementVNode("span", _hoisted_53, "第 " + toDisplayString(step.value + 1) + "/4 步 · " + toDisplayString(STEPS[step.value].title), 1),
      (footMsg.value)
        ? (openBlock(), createElementBlock("span", {
            key: 0,
            class: normalizeClass(["ksgz-foot-msg", footTone.value])
          }, toDisplayString(footMsg.value), 3))
        : createCommentVNode("", true),
      createElementVNode("span", _hoisted_54, "数据截至 " + toDisplayString(detail.dataTime || who.dataTime || '--'), 1)
    ]),
    createVNode(_component_el_dialog, {
      modelValue: confirm.open,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((confirm.open) = $event)),
      title: "确认入场",
      width: "480px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[10] || (_cache[10] = $event => (confirm.open = false))
        }, {
          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: admitting.value,
          onClick: doAdmit
        }, {
          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
            createTextVNode("确认入场", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "考生" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.studentName) + " · " + toDisplayString(detail.studentNo), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "考试" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.examName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "场次" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.sessionName) + " · " + toDisplayString(sessionRange.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "迟到允许" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.lateMinutes) + " 分钟", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "确认后" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(confirm.now) + " 写入入场时间，状态改为作答中", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[44] || (_cache[44] = createElementVNode("p", { class: "ksgz-dialog-note" }, "写入后本次入场只记一次；重复确认不会重复写库。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: jump.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((jump.open) = $event)),
      title: "进入答题 · 路由占位",
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, { onClick: copyJump }, {
          default: withCtx(() => [...(_cache[45] || (_cache[45] = [
            createTextVNode("复制链接", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[12] || (_cache[12] = $event => (jump.open = false))
        }, {
          default: withCtx(() => [...(_cache[46] || (_cache[46] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        _cache[47] || (_cache[47] = createElementVNode("p", { class: "ksgz-dialog-note" }, " 答题页（学生在线考试 · zx-dati）尚未发布，已按路由占位并保留本次入场参数；该页发布后点「进入答题」将直接跳转，无需修改本页。 ", -1)),
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "目标路由" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(jump.path), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "candidate_id" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(jump.candidateId), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "exam_id" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(jump.examId), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "session_id" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(jump.sessionId), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "入场时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.admitTime || '未入场'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f4224e59"]]);

export { Page, Page as default };
