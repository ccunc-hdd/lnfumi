const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, Fragment, renderList, createBlock, toDisplayString, createCommentVNode, normalizeClass, createTextVNode, withModifiers, withKeys  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kmz-page",
  "data-page-archetype": "A7"
};
const _hoisted_2 = { class: "kmz-top" };
const _hoisted_3 = { class: "kmz-top__ctx" };
const _hoisted_4 = { class: "kmz-top__field" };
const _hoisted_5 = { class: "kmz-top__field" };
const _hoisted_6 = {
  key: 0,
  class: "kmz-top__chip"
};
const _hoisted_7 = { class: "kmz-top__meta" };
const _hoisted_8 = { class: "kmz-top__time" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "kmz-body" };
const _hoisted_11 = { class: "kmz-col kmz-col--need" };
const _hoisted_12 = { class: "kmz-col__head" };
const _hoisted_13 = { class: "kmz-col__line" };
const _hoisted_14 = { class: "kmz-col__num" };
const _hoisted_15 = { class: "kmz-col__sub" };
const _hoisted_16 = {
  key: 0,
  class: "kmz-col__hint"
};
const _hoisted_17 = { class: "kmz-col__tools" };
const _hoisted_18 = ["disabled"];
const _hoisted_19 = ["disabled"];
const _hoisted_20 = { class: "kmz-col__body" };
const _hoisted_21 = {
  key: 0,
  class: "kmz-skel"
};
const _hoisted_22 = {
  key: 1,
  class: "kmz-state"
};
const _hoisted_23 = {
  key: 2,
  class: "kmz-state"
};
const _hoisted_24 = {
  key: 3,
  class: "kmz-list"
};
const _hoisted_25 = ["onClick"];
const _hoisted_26 = { class: "kmz-card__main" };
const _hoisted_27 = { class: "kmz-card__t1" };
const _hoisted_28 = { class: "kmz-mono" };
const _hoisted_29 = { class: "kmz-card__t2" };
const _hoisted_30 = {
  key: 0,
  class: "kmz-tag kmz-tag--ok"
};
const _hoisted_31 = { class: "kmz-col__foot" };
const _hoisted_32 = { class: "kmz-col kmz-col--check" };
const _hoisted_33 = { class: "kmz-trio" };
const _hoisted_34 = { class: "kmz-trio__i" };
const _hoisted_35 = { class: "kmz-trio__i" };
const _hoisted_36 = { class: "kmz-trio__i kmz-trio__i--wide" };
const _hoisted_37 = { class: "kmz-chips" };
const _hoisted_38 = ["onClick"];
const _hoisted_39 = { class: "kmz-verdict" };
const _hoisted_40 = { class: "kmz-diff__body" };
const _hoisted_41 = {
  key: 0,
  class: "kmz-skel"
};
const _hoisted_42 = {
  key: 1,
  class: "kmz-state"
};
const _hoisted_43 = {
  key: 2,
  class: "kmz-state"
};
const _hoisted_44 = {
  key: 3,
  class: "kmz-drow-list"
};
const _hoisted_45 = ["onClick"];
const _hoisted_46 = { class: "kmz-mono" };
const _hoisted_47 = { class: "kmz-drow__meta" };
const _hoisted_48 = {
  key: 0,
  class: "kmz-skel"
};
const _hoisted_49 = {
  key: 1,
  class: "kmz-state"
};
const _hoisted_50 = {
  key: 2,
  class: "kmz-voucher"
};
const _hoisted_51 = { class: "kmz-voucher__head" };
const _hoisted_52 = { class: "kmz-voucher__no" };
const _hoisted_53 = { class: "kmz-voucher__grid" };
const _hoisted_54 = { class: "kmz-voucher__num" };
const _hoisted_55 = { class: "kmz-voucher__foot" };
const _hoisted_56 = ["disabled"];
const _hoisted_57 = {
  key: 3,
  class: "kmz-state"
};
const _hoisted_58 = { class: "kmz-col kmz-col--sent" };
const _hoisted_59 = { class: "kmz-col__head" };
const _hoisted_60 = { class: "kmz-col__line" };
const _hoisted_61 = { class: "kmz-col__num" };
const _hoisted_62 = { class: "kmz-col__sub" };
const _hoisted_63 = { class: "kmz-col__tools kmz-col__tools--tight" };
const _hoisted_64 = ["disabled"];
const _hoisted_65 = ["disabled"];
const _hoisted_66 = { class: "kmz-col__body" };
const _hoisted_67 = {
  key: 0,
  class: "kmz-skel"
};
const _hoisted_68 = {
  key: 1,
  class: "kmz-state"
};
const _hoisted_69 = {
  key: 2,
  class: "kmz-state"
};
const _hoisted_70 = {
  key: 3,
  class: "kmz-list"
};
const _hoisted_71 = ["onClick"];
const _hoisted_72 = { class: "kmz-card__main" };
const _hoisted_73 = { class: "kmz-card__t1" };
const _hoisted_74 = { class: "kmz-mono" };
const _hoisted_75 = { class: "kmz-card__t2" };
const _hoisted_76 = { class: "kmz-card__time" };
const _hoisted_77 = {
  key: 0,
  class: "kmz-tag kmz-tag--danger"
};
const _hoisted_78 = { class: "kmz-col__foot" };
const _hoisted_79 = { class: "kmz-dlg__lead" };
const _hoisted_80 = { class: "kmz-dlg__list" };
const _hoisted_81 = { class: "kmz-mono" };
const _hoisted_82 = { class: "kmz-dlg__tip" };
const _hoisted_83 = ["disabled"];
const _hoisted_84 = { class: "kmz-dlg__list" };
const _hoisted_85 = { class: "kmz-mono" };
const _hoisted_86 = ["disabled"];
const _hoisted_87 = { class: "kmz-check" };
const _hoisted_88 = {
  key: 0,
  class: "kmz-check__idle"
};
const _hoisted_89 = { class: "kmz-check__meta" };
const _hoisted_90 = ["disabled"];
const BIND_API = '/lowCode/data/relations/bind';
const UNBIND_API = '/lowCode/data/relations/unbind';
const TABLE_CANDIDATE = 'lc_exam_candidate_lnfumi';
const TABLE_SESSION = 'lc_exam_session_lnfumi';
const REL_FIELD = 'session_ref';
const perPage = 10;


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
  exams: '/api/lc/data-service/kw_md_exams',
  sessions: '/api/lc/data-service/kw_md_sessions',
  groups: '/api/lc/data-service/kw_md_groups',
  expected: '/api/lc/data-service/kw_md_expected',
  assigned: '/api/lc/data-service/kw_md_assigned',
  diff: '/api/lc/data-service/kw_md_diff',
  assign: '/api/lc/data-service/kw_md_assign',
  addOne: '/api/lc/data-service/kw_md_add_one',
  candidateIds: '/api/lc/data-service/kw_md_cand_ids',
  revoke: '/api/lc/data-service/kw_md_revoke',
  voucher: '/api/lc/data-service/kw_md_voucher',
  studentCheck: '/api/lc/data-service/kw_md_student_check'
};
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

function affectedOf(data) {
  if (data == null) return 0;
  if (typeof data === 'number') return data;
  if (typeof data === 'string') return Number(data) || 0;
  if (typeof data === 'object') {
    const n = data.affected != null ? data.affected : data.affectedRows;
    return Number(n) || 0;
  }
  return 0;
}

const exams = ref([]);
const examId = ref('');
const sessions = ref([]);
const sessionId = ref('');
const groups = ref([]);
const groupId = ref('');
const dataTime = ref('');
const refreshing = ref(false);
const writing = ref(false);
const operator = ref('当前登录人');
const operatorId = ref('1');
const activeTab = ref('diff');
const diffFilter = ref('all');
const flashKey = ref('');

const left = reactive({ rows: [], total: 0, page: 1, loading: false, error: '' });
const right = reactive({ rows: [], total: 0, page: 1, loading: false, error: '', activeId: '' });
const diff = reactive({ rows: [], loading: false, error: '' });
const voucher = reactive({ data: null, loading: false, error: '' });
const leftChecked = reactive({});
const rightChecked = reactive({});

const currentSession = computed(() => sessions.value.find((item) => item.sessionId === sessionId.value) || null);
const currentGroup = computed(() => groups.value.find((item) => item.groupId === groupId.value) || null);
const groupHint = computed(() => {
  if (!currentSession.value) return '';
  if (Number(currentSession.value.groupCnt) > 0) {
    return '核对分组取自场次容纳分组：' + currentSession.value.groupNames;
  }
  return '该场次未登记容纳分组，当前按所选分组核对';
});
const pendingCount = computed(() => diff.rows.filter((row) => row.diffType === '应到未下达').length);
const gap = computed(() => Number(left.total) - Number(right.total));
const leftPick = computed(() => left.rows.filter((row) => leftChecked[row.memberId] && Number(row.assignedCnt) === 0));
const rightPick = computed(() => right.rows.filter((row) => rightChecked[row.candidateId] && !row.admitTime));
const revocableCount = computed(() => right.rows.filter((row) => !row.admitTime).length);
const diffChips = computed(() => [
  { key: 'all', label: '全部差异', cnt: diff.rows.length },
  { key: 'L', label: '应到未下达', cnt: diff.rows.filter((row) => row.side === 'L').length },
  { key: 'R', label: '已下达不在应到', cnt: diff.rows.filter((row) => row.side === 'R').length }
]);
const visibleDiff = computed(() => (diffFilter.value === 'all' ? diff.rows : diff.rows.filter((row) => row.side === diffFilter.value)));
const verdictText = computed(() => {
  if (diff.loading) return '正在按学号双向核对…';
  if (gap.value === 0 && !diff.rows.length) return '勾对结论：左右人数一致且无差异，可生成下达凭证';
  return '勾对结论：左应到 ' + left.total + ' 人，右已下达 ' + right.total + ' 人，计数差 ' + gap.value + '；差异 ' + diff.rows.length + ' 条待处理';
});

function statusClass(name) {
  if (name === '已交卷') return 'kmz-tag--ok';
  if (name === '缺考') return 'kmz-tag--danger';
  if (name === '待入场') return 'kmz-tag--info';
  return 'kmz-tag--warn';
}

async function loadExams() {
  const data = toRows(await call(SVC.exams));
  exams.value = data.rows;
  if (data.rows.length) {
    dataTime.value = data.rows[0].dataTime || '';
    const running = data.rows.find((row) => row.statusName === '进行中');
    examId.value = (running || data.rows[0]).examId;
  }
}

async function loadSessions() {
  sessions.value = [];
  sessionId.value = '';
  if (!examId.value) return;
  const data = toRows(await call(SVC.sessions, { examId: examId.value }));
  sessions.value = data.rows;
  if (data.rows.length) sessionId.value = data.rows[0].sessionId;
}

async function loadGroups() {
  const data = toRows(await call(SVC.groups, { keyword: '' }));
  groups.value = data.rows;
}

async function loadExpected() {
  left.loading = true;
  left.error = '';
  try {
    const data = toRows(await call(SVC.expected, {
      sessionId: sessionId.value,
      groupId: groupId.value,
      page: left.page,
      perPage
    }));
    left.rows = data.rows;
    left.total = data.total;
  } catch (error) {
    left.error = error.message;
  } finally {
    left.loading = false;
  }
}

async function loadAssigned(keepPick) {
  right.loading = true;
  right.error = '';
  try {
    const data = toRows(await call(SVC.assigned, {
      sessionId: sessionId.value,
      groupId: groupId.value,
      page: right.page,
      perPage
    }));
    right.rows = data.rows;
    right.total = data.total;
    if (!keepPick) {
      Object.keys(rightChecked).forEach((key) => delete rightChecked[key]);
    }
    const first = data.rows[0];
    right.activeId = first ? first.candidateId : '';
  } catch (error) {
    right.error = error.message;
  } finally {
    right.loading = false;
  }
}

async function loadDiff() {
  diff.loading = true;
  diff.error = '';
  try {
    const data = toRows(await call(SVC.diff, { sessionId: sessionId.value, groupId: groupId.value }));
    diff.rows = data.rows;
  } catch (error) {
    diff.error = error.message;
  } finally {
    diff.loading = false;
  }
}

async function loadVoucher() {
  voucher.loading = true;
  voucher.error = '';
  try {
    const data = toRows(await call(SVC.voucher, { sessionId: sessionId.value }));
    voucher.data = data.rows[0] || null;
  } catch (error) {
    voucher.error = error.message;
  } finally {
    voucher.loading = false;
  }
}

function clearLeft() {
  Object.keys(leftChecked).forEach((key) => delete leftChecked[key]);
}

function clearRight() {
  Object.keys(rightChecked).forEach((key) => delete rightChecked[key]);
}

async function loadAll() {
  if (!sessionId.value || !groupId.value) return;
  await Promise.all([loadExpected(), loadAssigned(false), loadDiff(), loadVoucher()]);
}

async function loadOperator() {
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    operator.value = user.nickName || user.userName || '当前登录人';
    operatorId.value = user.userId ? String(user.userId) : '1';
  } catch (error) {
    operator.value = '当前登录人';
    operatorId.value = '1';
  }
}

function pickGroupForSession() {
  const target = currentSession.value;
  if (target && Number(target.groupCnt) > 0 && target.groupNames) {
    const names = String(target.groupNames).split('、');
    const hit = groups.value.find((item) => names.indexOf(item.groupName) >= 0);
    if (hit) return hit.groupId;
  }
  const enabled = groups.value.find((item) => item.groupStatus === '启用');
  return (enabled || groups.value[0] || {}).groupId || '';
}

async function loadContext(rebindGroup) {
  if (!examId.value || !groups.value.length) return;
  groupId.value = pickGroupForSession();
  clearLeft();
  clearRight();
  diffFilter.value = 'all';
  await loadAll();
  flashKey.value = '';
}

async function onExamChange() {
  await loadSessions();
  await loadContext();
}

async function onSessionChange() {
  activeTab.value = 'diff';
  await loadContext();
}

async function onGroupChange() {
  clearLeft();
  clearRight();
  diffFilter.value = 'all';
  await loadAll();
}

function onLeftPage(page) {
  left.page = page;
  clearLeft();
  loadExpected();
}

function onRightPage(page) {
  right.page = page;
  loadAssigned(false);
}

function toggleLeft(row) {
  if (row.assignedCnt > 0) {
    ElMessage.warning('该学生已在本场次名单，无需重复下达');
    return;
  }
  leftChecked[row.memberId] = !leftChecked[row.memberId];
}

function toggleRight(row) {
  if (row.admitTime) {
    ElMessage.warning('该学生已入场（' + row.admitTime + '），不可撤下');
    return;
  }
  rightChecked[row.candidateId] = !rightChecked[row.candidateId];
  right.activeId = row.candidateId;
}

function pickUnassigned() {
  left.rows.forEach((row) => {
    if (Number(row.assignedCnt) === 0) leftChecked[row.memberId] = true;
  });
}

function pickRevocable() {
  right.rows.forEach((row) => {
    if (!row.admitTime) rightChecked[row.candidateId] = true;
  });
}

function locate(row) {
  flashKey.value = (row.side === 'L' ? 'm-' : 'c-') + row.refId;
  if (row.side === 'R') right.activeId = row.refId;
  const found = row.side === 'L'
    ? left.rows.some((item) => item.memberId === row.refId)
    : right.rows.some((item) => item.candidateId === row.refId);
  if (!found) {
    ElMessage.info('对侧当前页无该学号，可翻页查看 ' + row.studentNo);
  }
  setTimeout(() => {
    if (flashKey.value === (row.side === 'L' ? 'm-' : 'c-') + row.refId) flashKey.value = '';
  }, 1400);
}

async function bindRelation(candidateId) {
  const res = await request({
    url: BIND_API,
    method: 'post',
    data: {
      mainTable: TABLE_CANDIDATE,
      mainId: String(candidateId),
      fieldName: REL_FIELD,
      relateTable: TABLE_SESSION,
      relateIds: [String(sessionId.value)]
    },
    headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
  });
  if (!res || res.code !== 200) {
    throw new Error((res && (res.msg || res.message)) || '场次关联写入失败');
  }
}

async function unbindRelation(candidateId) {
  const res = await request({
    url: UNBIND_API,
    method: 'post',
    data: {
      mainTable: TABLE_CANDIDATE,
      mainId: String(candidateId),
      fieldName: REL_FIELD,
      relateTable: TABLE_SESSION,
      relateIds: [String(sessionId.value)]
    },
    headers: APP_ID ? { 'X-App-Id': APP_ID } : {}
  });
  if (!res || res.code !== 200) {
    throw new Error((res && (res.msg || res.message)) || '场次关联解绑失败');
  }
}

async function attachRelations(studentNos) {
  const data = toRows(await call(SVC.candidateIds, {
    studentNos: studentNos.join(','),
    sessionId: sessionId.value
  }));
  for (const row of data.rows) {
    await bindRelation(row.candidateId);
  }
  return data.rows.length;
}

const assignDlg = reactive({ open: false, rows: [] });

function openAssign() {
  if (!sessionId.value || !groupId.value) {
    ElMessage.warning('请先选择考试、场次与核对分组');
    return;
  }
  if (!leftPick.value.length) {
    ElMessage.warning('请先勾选左栏未下达的学生');
    return;
  }
  assignDlg.rows = leftPick.value.slice();
  assignDlg.open = true;
}

async function confirmAssign() {
  const rows = assignDlg.rows.slice();
  const nos = rows.map((row) => row.studentNo);
  writing.value = true;
  try {
    const data = await call(SVC.assign, {
      sessionId: sessionId.value,
      groupId: groupId.value,
      studentNos: nos.join(','),
      operatorId: operatorId.value
    });
    const inserted = Number(affectedOf(data)) || 0;
    const bound = await attachRelations(nos);
    assignDlg.open = false;
    clearLeft();
    await loadAll();
    ElMessage.success('已下达 ' + bound + ' 人（新增 ' + inserted + ' 行），右栏 ' + right.total + ' 人');
  } catch (error) {
    ElMessage.error('下达失败：' + error.message);
    await loadAll();
  } finally {
    writing.value = false;
  }
}

const revokeDlg = reactive({ open: false, rows: [], reason: '' });

function openRevoke() {
  const rows = rightPick.value.slice();
  if (!rows.length) {
    const blocked = right.rows.filter((row) => rightChecked[row.candidateId] && row.admitTime);
    if (blocked.length) {
      ElMessage.warning('该学生已入场（' + blocked[0].admitTime + '），不可撤下');
    } else {
      ElMessage.warning('请先勾选右栏可撤下的名单行');
    }
    return;
  }
  const blocked = right.rows.filter((row) => rightChecked[row.candidateId] && row.admitTime);
  if (blocked.length) {
    ElMessage.warning('已跳过 ' + blocked.length + ' 条已入场记录：该学生已入场（' + blocked[0].admitTime + '），不可撤下');
  }
  revokeDlg.rows = rows;
  revokeDlg.reason = '';
  revokeDlg.open = true;
}

async function confirmRevoke() {
  const rows = revokeDlg.rows.slice();
  writing.value = true;
  let done = 0;
  try {
    for (const row of rows) {
      if (row.admitTime) continue;
      await call(SVC.revoke, { candidateId: row.candidateId, reason: revokeDlg.reason });
      try {
        await unbindRelation(row.candidateId);
      } catch (error) {
        ElMessage.warning('名单已撤下，但场次关联解绑失败：' + error.message);
      }
      done += 1;
    }
    revokeDlg.open = false;
    clearRight();
    await loadAll();
    ElMessage.success('已撤下 ' + done + ' 条，右栏 ' + right.total + ' 人');
  } catch (error) {
    ElMessage.error('撤下失败：' + error.message);
    await loadAll();
  } finally {
    writing.value = false;
  }
}

const addDlg = reactive({
  open: false,
  studentNo: '',
  checked: false,
  message: '',
  canSubmit: false,
  check: { rosterCnt: 0, rosterName: '', userCnt: 0, dupCnt: 0, inGroupCnt: 0 }
});

function openAddOne() {
  addDlg.open = true;
  addDlg.studentNo = '';
  addDlg.checked = false;
  addDlg.canSubmit = false;
  addDlg.message = '';
  addDlg.check = { rosterCnt: 0, rosterName: '', userCnt: 0, dupCnt: 0, inGroupCnt: 0 };
}

async function checkStudent() {
  const no = (addDlg.studentNo || '').trim();
  addDlg.checked = true;
  addDlg.canSubmit = false;
  if (!no) {
    addDlg.message = '学号不能为空';
    return;
  }
  try {
    const data = toRows(await call(SVC.studentCheck, {
      studentNo: no,
      groupId: groupId.value,
      sessionId: sessionId.value
    }));
    const row = data.rows[0] || {};
    addDlg.check = {
      rosterCnt: Number(row.rosterCnt) || 0,
      rosterName: row.rosterName || '',
      userCnt: Number(row.userCnt) || 0,
      dupCnt: Number(row.dupCnt) || 0,
      inGroupCnt: Number(row.inGroupCnt) || 0
    };
    if (addDlg.check.dupCnt > 0) {
      addDlg.message = '该学号已在本场次名单，请勿重复下达';
      return;
    }
    if (addDlg.check.rosterCnt === 0 && addDlg.check.userCnt === 0) {
      addDlg.message = '学号不存在：名册与平台账号均未命中';
      return;
    }
    if (addDlg.check.rosterCnt === 0) {
      addDlg.message = '平台账号存在但分组名册未收录，请先补名册';
      return;
    }
    addDlg.canSubmit = true;
    addDlg.message = '校验通过：名册「' + (addDlg.check.rosterName || no) + '」'
      + (addDlg.check.userCnt > 0 ? '，平台账号已开通' : '，平台账号未开通（按名册补录）');
  } catch (error) {
    addDlg.message = '校验失败：' + error.message;
  }
}

async function confirmAddOne() {
  const no = (addDlg.studentNo || '').trim();
  writing.value = true;
  try {
    await call(SVC.addOne, {
      sessionId: sessionId.value,
      studentNo: no,
      operatorId: operatorId.value,
      remark: currentGroup.value ? currentGroup.value.groupName : ''
    });
    await attachRelations([no]);
    addDlg.open = false;
    await loadAll();
    ElMessage.success('已补录 ' + no + '，右栏 ' + right.total + ' 人');
  } catch (error) {
    ElMessage.error('补录失败：' + error.message);
    await loadAll();
  } finally {
    writing.value = false;
  }
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"';
}

function exportVoucher() {
  const hostSave = typeof window.saveAs === 'function' ? window.saveAs : null;
  if (!hostSave) {
    ElMessage.warning('下载器未注入，暂不能导出');
    return;
  }
  const row = voucher.data || {};
  const lines = [
    ['凭证项', '内容'].map(csvCell).join(','),
    ['考试', row.examName || ''].map(csvCell).join(','),
    ['考试编码', row.examCode || ''].map(csvCell).join(','),
    ['场次', row.sessionName || ''].map(csvCell).join(','),
    ['场次起止', (row.sessionStart || '') + ' 至 ' + (row.sessionEnd || '')].map(csvCell).join(','),
    ['下达人数', String(right.total)].map(csvCell).join(','),
    ['其中已入场', String(row.admittedCnt || 0)].map(csvCell).join(','),
    ['其中待入场', String(row.pendingCnt || 0)].map(csvCell).join(','),
    ['操作人', operator.value].map(csvCell).join(','),
    ['签发时间', row.issuedAt || ''].map(csvCell).join(',')
  ];
  const csv = '\uFEFF' + lines.join('\r\n');
  const name = '名单下达凭证-' + (row.sessionName || 'session') + '.csv';
  hostSave(new Blob([csv], { type: 'text/csv;charset=utf-8' }), name);
  ElMessage.success('凭证已导出，人数 ' + right.total);
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await loadExams();
    await Promise.all([loadGroups(), loadSessions()]);
    await loadContext(true);
    ElMessage.success('已刷新：' + (currentSession.value ? currentSession.value.sessionName : ''));
  } catch (error) {
    ElMessage.error('刷新失败：' + error.message);
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  loadOperator();
  try {
    await loadExams();
    await Promise.all([loadGroups(), loadSessions()]);
    await loadContext(true);
  } catch (error) {
    ElMessage.error('初始化失败：' + error.message);
  }
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          _cache[14] || (_cache[14] = createElementVNode("span", { class: "kmz-top__cap" }, "考试", -1)),
          createVNode(_component_el_select, {
            modelValue: examId.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((examId).value = $event)),
            class: "kmz-sel kmz-sel--exam",
            size: "small",
            placeholder: "请选择考试",
            teleported: false,
            onChange: onExamChange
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
          }, 8, ["modelValue"])
        ]),
        createElementVNode("div", _hoisted_5, [
          _cache[15] || (_cache[15] = createElementVNode("span", { class: "kmz-top__cap" }, "场次", -1)),
          createVNode(_component_el_select, {
            modelValue: sessionId.value,
            "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((sessionId).value = $event)),
            class: "kmz-sel kmz-sel--sess",
            size: "small",
            placeholder: "请选择场次",
            teleported: false,
            onChange: onSessionChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(sessions.value, (item) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: item.sessionId,
                  label: item.sessionName + ' · ' + item.startShort + ' · 已下达 ' + item.assignedCnt,
                  value: item.sessionId
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"])
        ]),
        (currentSession.value)
          ? (openBlock(), createElementBlock("span", _hoisted_6, toDisplayString(currentSession.value.startShort) + " 开考 · " + toDisplayString(currentSession.value.sessionStatus), 1))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_7, [
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "kmz-top__cap" }, "数据截至", -1)),
        createElementVNode("b", _hoisted_8, toDisplayString(dataTime.value || '读取中'), 1)
      ]),
      createElementVNode("button", {
        class: "kmz-btn kmz-btn--ghost",
        disabled: refreshing.value,
        onClick: refreshAll
      }, [
        createElementVNode("span", {
          class: normalizeClass(["kmz-spin", { 'is-on': refreshing.value }])
        }, "↻", 2),
        createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
      ], 8, _hoisted_9)
    ]),
    createElementVNode("div", _hoisted_10, [
      createElementVNode("aside", _hoisted_11, [
        createElementVNode("div", _hoisted_12, [
          createElementVNode("div", _hoisted_13, [
            _cache[18] || (_cache[18] = createElementVNode("span", { class: "kmz-col__ttl" }, "应到清单", -1)),
            createElementVNode("b", _hoisted_14, toDisplayString(left.total), 1),
            createElementVNode("span", _hoisted_15, [
              _cache[17] || (_cache[17] = createTextVNode("待下达 ", -1)),
              createElementVNode("b", null, toDisplayString(pendingCount.value), 1)
            ])
          ]),
          createVNode(_component_el_select, {
            modelValue: groupId.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((groupId).value = $event)),
            class: "kmz-sel kmz-sel--group",
            size: "small",
            placeholder: "选择核对分组",
            teleported: false,
            onChange: onGroupChange
          }, {
            default: withCtx(() => [
              (openBlock(true), createElementBlock(Fragment, null, renderList(groups.value, (item) => {
                return (openBlock(), createBlock(_component_el_option, {
                  key: item.groupId,
                  label: item.groupName + ' · 在组 ' + item.memberCnt,
                  value: item.groupId
                }, null, 8, ["label", "value"]))
              }), 128))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          (groupHint.value)
            ? (openBlock(), createElementBlock("p", _hoisted_16, toDisplayString(groupHint.value), 1))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_17, [
          createElementVNode("button", {
            class: "kmz-btn kmz-btn--mini",
            onClick: pickUnassigned
          }, "全选本页未下达"),
          createElementVNode("button", {
            class: "kmz-btn kmz-btn--mini",
            disabled: !leftPick.value.length,
            onClick: clearLeft
          }, "清空", 8, _hoisted_18),
          createElementVNode("button", {
            class: "kmz-btn kmz-btn--primary kmz-btn--mini",
            disabled: !leftPick.value.length || writing.value,
            onClick: openAssign
          }, " 下达所选 " + toDisplayString(leftPick.value.length), 9, _hoisted_19)
        ]),
        createElementVNode("div", _hoisted_20, [
          (left.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_21, [...(_cache[19] || (_cache[19] = [
                createElementVNode("i", null, null, -1),
                createElementVNode("i", null, null, -1),
                createElementVNode("i", null, null, -1)
              ]))]))
            : (left.error)
              ? (openBlock(), createElementBlock("div", _hoisted_22, [
                  _cache[20] || (_cache[20] = createElementVNode("b", null, "应到清单加载失败", -1)),
                  createElementVNode("span", null, toDisplayString(left.error), 1),
                  createElementVNode("button", {
                    class: "kmz-btn kmz-btn--mini",
                    onClick: loadExpected
                  }, "重试")
                ]))
              : (!left.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_23, [...(_cache[21] || (_cache[21] = [
                    createElementVNode("b", null, "该分组暂无在组学生", -1),
                    createElementVNode("span", null, "换一个核对分组，或到分组名单维护成员", -1)
                  ]))]))
                : (openBlock(), createElementBlock("ul", _hoisted_24, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(left.rows, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.memberId,
                        class: normalizeClass(["kmz-card", { 'is-locked': row.assignedCnt > 0, 'is-flash': flashKey.value === 'm-' + row.memberId }]),
                        onClick: $event => (toggleLeft(row))
                      }, [
                        createVNode(_component_el_checkbox, {
                          "model-value": !!leftChecked[row.memberId],
                          disabled: row.assignedCnt > 0,
                          class: "kmz-card__box",
                          onChange: $event => (toggleLeft(row)),
                          onClick: _cache[3] || (_cache[3] = withModifiers(() => {}, ["stop"]))
                        }, null, 8, ["model-value", "disabled", "onChange"]),
                        createElementVNode("div", _hoisted_26, [
                          createElementVNode("div", _hoisted_27, [
                            createElementVNode("b", null, toDisplayString(row.studentName), 1),
                            createElementVNode("span", _hoisted_28, toDisplayString(row.studentNo), 1)
                          ]),
                          createElementVNode("div", _hoisted_29, "加入 " + toDisplayString(row.joinDate) + " · " + toDisplayString(row.memberStatus), 1)
                        ]),
                        (row.assignedCnt > 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_30, "已下达"))
                          : createCommentVNode("", true)
                      ], 10, _hoisted_25))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_31, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "page-size": perPage,
            total: left.total,
            "current-page": left.page,
            onCurrentChange: onLeftPage
          }, null, 8, ["total", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_32, [
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((activeTab).value = $event)),
          class: "kmz-tabs"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: "勾对结果",
              name: "diff"
            }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_33, [
                  createElementVNode("div", _hoisted_34, [
                    _cache[22] || (_cache[22] = createElementVNode("span", null, "左应到", -1)),
                    createElementVNode("b", null, toDisplayString(left.total), 1)
                  ]),
                  createElementVNode("div", _hoisted_35, [
                    _cache[23] || (_cache[23] = createElementVNode("span", null, "右已下达", -1)),
                    createElementVNode("b", null, toDisplayString(right.total), 1)
                  ]),
                  createElementVNode("div", {
                    class: normalizeClass(["kmz-trio__i", { 'is-neg': gap.value < 0 }])
                  }, [
                    _cache[24] || (_cache[24] = createElementVNode("span", null, "计数差", -1)),
                    createElementVNode("b", null, toDisplayString(gap.value), 1)
                  ], 2),
                  createElementVNode("div", _hoisted_36, [
                    _cache[25] || (_cache[25] = createElementVNode("span", null, "差异合计", -1)),
                    createElementVNode("b", null, toDisplayString(diff.rows.length), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_37, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(diffChips.value, (chip) => {
                    return (openBlock(), createElementBlock("button", {
                      key: chip.key,
                      class: normalizeClass(["kmz-chip", { 'is-on': diffFilter.value === chip.key }]),
                      onClick: $event => (diffFilter.value = chip.key)
                    }, [
                      createTextVNode(toDisplayString(chip.label) + " ", 1),
                      createElementVNode("b", null, toDisplayString(chip.cnt), 1)
                    ], 10, _hoisted_38))
                  }), 128))
                ]),
                createElementVNode("p", _hoisted_39, toDisplayString(verdictText.value), 1),
                createElementVNode("div", _hoisted_40, [
                  (diff.loading)
                    ? (openBlock(), createElementBlock("div", _hoisted_41, [...(_cache[26] || (_cache[26] = [
                        createElementVNode("i", null, null, -1),
                        createElementVNode("i", null, null, -1),
                        createElementVNode("i", null, null, -1)
                      ]))]))
                    : (diff.error)
                      ? (openBlock(), createElementBlock("div", _hoisted_42, [
                          _cache[27] || (_cache[27] = createElementVNode("b", null, "勾对结果加载失败", -1)),
                          createElementVNode("span", null, toDisplayString(diff.error), 1),
                          createElementVNode("button", {
                            class: "kmz-btn kmz-btn--mini",
                            onClick: loadDiff
                          }, "重试")
                        ]))
                      : (!visibleDiff.value.length)
                        ? (openBlock(), createElementBlock("div", _hoisted_43, [
                            createElementVNode("b", null, toDisplayString(diff.rows.length ? '该类型无差异' : '左右已对齐'), 1),
                            createElementVNode("span", null, "应到 " + toDisplayString(left.total) + " 人，已下达 " + toDisplayString(right.total) + " 人", 1)
                          ]))
                        : (openBlock(), createElementBlock("ul", _hoisted_44, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(visibleDiff.value, (row) => {
                              return (openBlock(), createElementBlock("li", {
                                key: row.side + '-' + row.refId,
                                class: normalizeClass(["kmz-drow", { 'is-flash': flashKey.value === 'd-' + row.refId }]),
                                onClick: $event => (locate(row))
                              }, [
                                createElementVNode("span", {
                                  class: normalizeClass(["kmz-tag", row.side === 'L' ? 'kmz-tag--warn' : 'kmz-tag--danger'])
                                }, toDisplayString(row.diffType), 3),
                                createElementVNode("b", null, toDisplayString(row.studentName), 1),
                                createElementVNode("span", _hoisted_46, toDisplayString(row.studentNo), 1),
                                createElementVNode("span", _hoisted_47, toDisplayString(row.side === 'L' ? '点此在左栏定位' : row.statusName), 1)
                              ], 10, _hoisted_45))
                            }), 128))
                          ]))
                ])
              ]),
              _: 1
            }),
            createVNode(_component_el_tab_pane, {
              label: "下达凭证",
              name: "voucher"
            }, {
              default: withCtx(() => [
                (voucher.loading)
                  ? (openBlock(), createElementBlock("div", _hoisted_48, [...(_cache[28] || (_cache[28] = [
                      createElementVNode("i", null, null, -1),
                      createElementVNode("i", null, null, -1),
                      createElementVNode("i", null, null, -1)
                    ]))]))
                  : (voucher.error)
                    ? (openBlock(), createElementBlock("div", _hoisted_49, [
                        _cache[29] || (_cache[29] = createElementVNode("b", null, "凭证加载失败", -1)),
                        createElementVNode("span", null, toDisplayString(voucher.error), 1),
                        createElementVNode("button", {
                          class: "kmz-btn kmz-btn--mini",
                          onClick: loadVoucher
                        }, "重试")
                      ]))
                    : (voucher.data)
                      ? (openBlock(), createElementBlock("div", _hoisted_50, [
                          createElementVNode("div", _hoisted_51, [
                            _cache[30] || (_cache[30] = createElementVNode("span", { class: "kmz-voucher__ttl" }, "名单下达凭证", -1)),
                            createElementVNode("span", _hoisted_52, "凭证号 " + toDisplayString(voucher.data.sessionId.slice(-8)) + "-" + toDisplayString(right.total), 1)
                          ]),
                          createElementVNode("dl", _hoisted_53, [
                            createElementVNode("div", null, [
                              _cache[31] || (_cache[31] = createElementVNode("dt", null, "考试", -1)),
                              createElementVNode("dd", null, toDisplayString(voucher.data.examName), 1)
                            ]),
                            createElementVNode("div", null, [
                              _cache[32] || (_cache[32] = createElementVNode("dt", null, "考试编码", -1)),
                              createElementVNode("dd", null, toDisplayString(voucher.data.examCode), 1)
                            ]),
                            createElementVNode("div", null, [
                              _cache[33] || (_cache[33] = createElementVNode("dt", null, "场次", -1)),
                              createElementVNode("dd", null, toDisplayString(voucher.data.sessionName), 1)
                            ]),
                            createElementVNode("div", null, [
                              _cache[34] || (_cache[34] = createElementVNode("dt", null, "场次起止", -1)),
                              createElementVNode("dd", null, toDisplayString(voucher.data.sessionStart) + " 至 " + toDisplayString(voucher.data.sessionEnd), 1)
                            ]),
                            createElementVNode("div", null, [
                              _cache[35] || (_cache[35] = createElementVNode("dt", null, "下达人数", -1)),
                              createElementVNode("dd", _hoisted_54, toDisplayString(right.total), 1)
                            ]),
                            createElementVNode("div", null, [
                              _cache[36] || (_cache[36] = createElementVNode("dt", null, "其中已入场", -1)),
                              createElementVNode("dd", null, toDisplayString(voucher.data.admittedCnt), 1)
                            ]),
                            createElementVNode("div", null, [
                              _cache[37] || (_cache[37] = createElementVNode("dt", null, "其中待入场", -1)),
                              createElementVNode("dd", null, toDisplayString(voucher.data.pendingCnt), 1)
                            ]),
                            createElementVNode("div", null, [
                              _cache[38] || (_cache[38] = createElementVNode("dt", null, "操作人", -1)),
                              createElementVNode("dd", null, toDisplayString(operator.value), 1)
                            ]),
                            createElementVNode("div", null, [
                              _cache[39] || (_cache[39] = createElementVNode("dt", null, "签发时间", -1)),
                              createElementVNode("dd", null, toDisplayString(voucher.data.issuedAt), 1)
                            ])
                          ]),
                          createElementVNode("div", _hoisted_55, [
                            createElementVNode("button", {
                              class: "kmz-btn kmz-btn--primary",
                              disabled: !right.total,
                              onClick: exportVoucher
                            }, "导出凭证", 8, _hoisted_56),
                            _cache[40] || (_cache[40] = createElementVNode("span", { class: "kmz-voucher__tip" }, "人数取右栏实时计数，不写第二张表", -1))
                          ])
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_57, [...(_cache[41] || (_cache[41] = [
                          createElementVNode("b", null, "先下达再生成凭证", -1),
                          createElementVNode("span", null, "切到左栏勾选学生并点「下达」", -1)
                        ]))]))
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["modelValue"])
      ]),
      createElementVNode("aside", _hoisted_58, [
        createElementVNode("div", _hoisted_59, [
          createElementVNode("div", _hoisted_60, [
            _cache[42] || (_cache[42] = createElementVNode("span", { class: "kmz-col__ttl" }, "已下达", -1)),
            createElementVNode("b", _hoisted_61, toDisplayString(right.total), 1),
            createElementVNode("span", _hoisted_62, "可撤 " + toDisplayString(revocableCount.value), 1)
          ]),
          createElementVNode("div", _hoisted_63, [
            createElementVNode("button", {
              class: "kmz-btn kmz-btn--mini",
              onClick: pickRevocable
            }, "全选本页可撤"),
            createElementVNode("button", {
              class: "kmz-btn kmz-btn--mini",
              disabled: !rightPick.value.length,
              onClick: clearRight
            }, "清空", 8, _hoisted_64),
            createElementVNode("button", {
              class: "kmz-btn kmz-btn--danger kmz-btn--mini",
              disabled: !rightPick.value.length || writing.value,
              onClick: openRevoke
            }, " 撤下所选 " + toDisplayString(rightPick.value.length), 9, _hoisted_65)
          ])
        ]),
        createElementVNode("div", _hoisted_66, [
          (right.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_67, [...(_cache[43] || (_cache[43] = [
                createElementVNode("i", null, null, -1),
                createElementVNode("i", null, null, -1),
                createElementVNode("i", null, null, -1)
              ]))]))
            : (right.error)
              ? (openBlock(), createElementBlock("div", _hoisted_68, [
                  _cache[44] || (_cache[44] = createElementVNode("b", null, "已下达名单加载失败", -1)),
                  createElementVNode("span", null, toDisplayString(right.error), 1),
                  createElementVNode("button", {
                    class: "kmz-btn kmz-btn--mini",
                    onClick: loadAssigned
                  }, "重试")
                ]))
              : (!right.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_69, [...(_cache[45] || (_cache[45] = [
                    createElementVNode("b", null, "该场次尚未下达", -1),
                    createElementVNode("span", null, "从左栏勾选应到学生后点「下达」", -1)
                  ]))]))
                : (openBlock(), createElementBlock("ul", _hoisted_70, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(right.rows, (row) => {
                      return (openBlock(), createElementBlock("li", {
                        key: row.candidateId,
                        class: normalizeClass(["kmz-card", { 'is-active': right.activeId === row.candidateId, 'is-flash': flashKey.value === 'c-' + row.candidateId }]),
                        onClick: $event => (toggleRight(row))
                      }, [
                        createVNode(_component_el_checkbox, {
                          "model-value": !!rightChecked[row.candidateId],
                          disabled: !!row.admitTime,
                          title: row.admitTime ? '已入场不可撤下' : '',
                          class: "kmz-card__box",
                          onChange: $event => (toggleRight(row)),
                          onClick: _cache[5] || (_cache[5] = withModifiers(() => {}, ["stop"]))
                        }, null, 8, ["model-value", "disabled", "title", "onChange"]),
                        createElementVNode("div", _hoisted_72, [
                          createElementVNode("div", _hoisted_73, [
                            createElementVNode("b", null, toDisplayString(row.studentName), 1),
                            createElementVNode("span", _hoisted_74, toDisplayString(row.studentNo), 1)
                          ]),
                          createElementVNode("div", _hoisted_75, [
                            createElementVNode("span", {
                              class: normalizeClass(["kmz-tag", statusClass(row.statusName)])
                            }, toDisplayString(row.statusName), 3),
                            createElementVNode("span", _hoisted_76, toDisplayString(row.admitTime ? '入场 ' + row.admitTime : '未入场'), 1)
                          ])
                        ]),
                        (Number(row.inRoster) === 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_77, "不在应到"))
                          : createCommentVNode("", true)
                      ], 10, _hoisted_71))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_78, [
          createElementVNode("button", {
            class: "kmz-btn kmz-btn--ghost kmz-btn--mini",
            onClick: openAddOne
          }, "按学号补录"),
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            "page-size": perPage,
            total: right.total,
            "current-page": right.page,
            onCurrentChange: onRightPage
          }, null, 8, ["total", "current-page"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: assignDlg.open,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((assignDlg.open) = $event)),
      title: "确认下达名单",
      width: "480px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kmz-btn kmz-btn--mini",
          onClick: _cache[6] || (_cache[6] = $event => (assignDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "kmz-btn kmz-btn--primary kmz-btn--mini",
          disabled: writing.value,
          onClick: confirmAssign
        }, toDisplayString(writing.value ? '写入中' : '确认下达'), 9, _hoisted_83)
      ]),
      default: withCtx(() => [
        createElementVNode("p", _hoisted_79, "场次：" + toDisplayString(currentSession.value ? currentSession.value.sessionName : ''), 1),
        createElementVNode("ul", _hoisted_80, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(assignDlg.rows, (row) => {
            return (openBlock(), createElementBlock("li", {
              key: row.memberId
            }, [
              createElementVNode("span", _hoisted_81, toDisplayString(row.studentNo), 1),
              createElementVNode("b", null, toDisplayString(row.studentName), 1)
            ]))
          }), 128))
        ]),
        createElementVNode("p", _hoisted_82, "下达后写入考生名单（状态＝待入场）并落场次关联，右栏人数增加 " + toDisplayString(assignDlg.rows.length) + "。", 1)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: revokeDlg.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((revokeDlg.open) = $event)),
      title: "确认撤下名单",
      width: "480px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kmz-btn kmz-btn--mini",
          onClick: _cache[9] || (_cache[9] = $event => (revokeDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "kmz-btn kmz-btn--danger kmz-btn--mini",
          disabled: writing.value,
          onClick: confirmRevoke
        }, toDisplayString(writing.value ? '处理中' : '确认撤下'), 9, _hoisted_86)
      ]),
      default: withCtx(() => [
        createElementVNode("ul", _hoisted_84, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(revokeDlg.rows, (row) => {
            return (openBlock(), createElementBlock("li", {
              key: row.candidateId
            }, [
              createElementVNode("span", _hoisted_85, toDisplayString(row.studentNo), 1),
              createElementVNode("b", null, toDisplayString(row.studentName), 1)
            ]))
          }), 128))
        ]),
        createVNode(_component_el_input, {
          modelValue: revokeDlg.reason,
          "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((revokeDlg.reason) = $event)),
          size: "small",
          placeholder: "撤下原因（可空）",
          maxlength: "80"
        }, null, 8, ["modelValue"]),
        _cache[46] || (_cache[46] = createElementVNode("p", { class: "kmz-dlg__tip" }, "撤下后该名单行逻辑删除并解绑场次关联，左栏该生恢复可下达。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: addDlg.open,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((addDlg.open) = $event)),
      title: "按学号补录",
      width: "520px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kmz-btn kmz-btn--mini",
          onClick: _cache[12] || (_cache[12] = $event => (addDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "kmz-btn kmz-btn--primary kmz-btn--mini",
          disabled: !addDlg.canSubmit || writing.value,
          onClick: confirmAddOne
        }, toDisplayString(writing.value ? '写入中' : '提 交'), 9, _hoisted_90)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "72px",
          class: "kmz-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "学号" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: addDlg.studentNo,
                  "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((addDlg.studentNo) = $event)),
                  modelModifiers: { trim: true },
                  size: "small",
                  placeholder: "输入学号后离开输入框校验",
                  maxlength: "20",
                  onBlur: checkStudent,
                  onKeyup: withKeys(checkStudent, ["enter"])
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "校验" }, {
              default: withCtx(() => [
                createElementVNode("div", _hoisted_87, [
                  (!addDlg.checked)
                    ? (openBlock(), createElementBlock("p", _hoisted_88, "尚未校验"))
                    : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        createElementVNode("p", {
                          class: normalizeClass(addDlg.canSubmit ? 'kmz-check__ok' : 'kmz-check__bad')
                        }, toDisplayString(addDlg.message), 3),
                        createElementVNode("p", _hoisted_89, " 名册命中 " + toDisplayString(addDlg.check.rosterCnt) + " 条 · 平台账号 " + toDisplayString(addDlg.check.userCnt) + " 个 · 本场次重复 " + toDisplayString(addDlg.check.dupCnt) + " 条 ", 1)
                      ], 64))
                ])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[47] || (_cache[47] = createElementVNode("p", { class: "kmz-dlg__tip" }, "补录行状态＝待入场，学号须在分组名册内且本场次不重复。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-6db56e6a"]]);

export { Page, Page as default };
