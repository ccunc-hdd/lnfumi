const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, createVNode, withCtx, renderList, createBlock, toDisplayString, createTextVNode, normalizeClass, createCommentVNode, normalizeStyle, withDirectives, vShow  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "wdk-page",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "wdk-bar" };
const _hoisted_3 = { class: "wdk-who" };
const _hoisted_4 = { class: "wdk-who__no" };
const _hoisted_5 = { class: "wdk-who__name" };
const _hoisted_6 = { class: "wdk-bar__meta" };
const _hoisted_7 = { class: "wdk-bar__time" };
const _hoisted_8 = ["disabled"];
const _hoisted_9 = { class: "wdk-tabs" };
const _hoisted_10 = {
  key: 0,
  class: "wdk-state wdk-state--loading"
};
const _hoisted_11 = {
  key: 1,
  class: "wdk-state wdk-state--error"
};
const _hoisted_12 = { class: "wdk-state__sub" };
const _hoisted_13 = {
  key: 2,
  class: "wdk-state wdk-state--empty"
};
const _hoisted_14 = { class: "wdk-state__title" };
const _hoisted_15 = { class: "wdk-state__sub" };
const _hoisted_16 = { class: "wdk-cards" };
const _hoisted_17 = { class: "wdk-card__head" };
const _hoisted_18 = { class: "wdk-card__title" };
const _hoisted_19 = { class: "wdk-card__name" };
const _hoisted_20 = {
  key: 0,
  class: "wdk-card__code"
};
const _hoisted_21 = { class: "wdk-card__session" };
const _hoisted_22 = { class: "wdk-card__sname" };
const _hoisted_23 = { class: "wdk-card__time" };
const _hoisted_24 = { class: "wdk-card__st" };
const _hoisted_25 = {
  key: 0,
  class: "wdk-cd"
};
const _hoisted_26 = { class: "wdk-cd__main" };
const _hoisted_27 = { class: "wdk-cd__cap" };
const _hoisted_28 = { class: "wdk-cd__num" };
const _hoisted_29 = { class: "wdk-cd__tip" };
const _hoisted_30 = { class: "wdk-card__acts" };
const _hoisted_31 = ["onClick"];
const _hoisted_32 = ["onClick"];
const _hoisted_33 = ["disabled", "onClick"];
const _hoisted_34 = { class: "wdk-notice" };
const _hoisted_35 = {
  key: 0,
  class: "wdk-notice__loading"
};
const _hoisted_36 = {
  key: 1,
  class: "wdk-notice__error"
};
const _hoisted_37 = ["onClick"];
const _hoisted_38 = { class: "wdk-notice__row" };
const _hoisted_39 = ["onClick"];
const _hoisted_40 = {
  key: 1,
  class: "wdk-notice__none"
};
const _hoisted_41 = { class: "wdk-notice__row wdk-notice__row--block" };
const _hoisted_42 = { class: "wdk-notice__text" };
const _hoisted_43 = { class: "wdk-notice__foot" };
const _hoisted_44 = {
  key: 1,
  class: "wdk-concl"
};
const _hoisted_45 = { class: "wdk-concl__v" };
const _hoisted_46 = { class: "wdk-concl__v wdk-concl__v--bad" };
const _hoisted_47 = { class: "wdk-foot" };
const _hoisted_48 = { class: "wdk-foot__total" };
const _hoisted_49 = { class: "wdk-batch" };
const _hoisted_50 = ["disabled"];
const _hoisted_51 = ["disabled"];
const _hoisted_52 = { class: "wdk-jump" };
const WORKBENCH = '/dynamic/lc_exam_candidate_lnfumi/ks-shiyong-gzt';
const SHEET = '/dynamic/lc_exam_candidate_lnfumi/ks-shiyong-gaikuang';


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

const TABS = ['全部', '待入场', '作答中', '已交卷', '缺考'];
const STATUS_COLOR = {
  待入场: '#D98A1F',
  作答中: '#1B5FA8',
  已交卷: '#2E9E5B',
  缺考: '#C24B4B'
};
const STATUS_CLASS = {
  待入场: 'wait',
  作答中: 'doing',
  已交卷: 'done',
  缺考: 'absent'
};
// 四态字典节点 id（sys_category_tree，category_type=lc_exam_candidate_lnfumi_candidate_status）；固定映射保证 0 值页签也能收窄为空态
const STATUS_ID = {
  待入场: '390080394722152448',
  作答中: '390080394759901184',
  已交卷: '390080394789261312',
  缺考: '390080394822815744'
};
const SVC = {
  scope: '/api/lc/data-service/wd_ks_scope',
  students: '/api/lc/data-service/wd_ks_students',
  cards: '/api/lc/data-service/wd_ks_cards',
  notice: '/api/lc/data-service/wd_ks_notice'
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

function statusColor(name) {
  return STATUS_COLOR[name] || '#7FB6E8';
}

function statusStyle(name) {
  const color = statusColor(name);
  return {
    color,
    borderColor: color + '55',
    background: color + '14'
  };
}

function statusClass(name) {
  return STATUS_CLASS[name] || 'idle';
}

const bodyRef = ref(null);
const studentNo = ref('');
const activeTab = ref('全部');
const nowTs = ref(Date.now());
const refreshing = ref(false);
const seq = ref(0);
let timer = null;

const who = reactive({ loginName: '', matched: 0, matchedStudentNo: '', previewAllowed: 0, studentTotal: 0, dataTime: '', loaded: false, error: '' });
const students = reactive({ rows: [], loading: false, error: '' });
const cards = reactive({ rows: [], total: 0, page: 1, perPage: 8, loading: false, error: '' });
const counts = reactive({ rows: [], loaded: false });
const expanded = reactive({});
const notices = reactive({});
const jump = reactive({ open: false, path: WORKBENCH, examId: '', candidateId: '', sessionId: '' });

const isPreview = computed(() => who.matched === 0 && who.previewAllowed === 1);
const currentStudentName = computed(() => {
  const hit = students.rows.find((item) => item.studentNo === studentNo.value);
  if (hit) return hit.studentName;
  const row = cards.rows.find((item) => item.studentNo === studentNo.value);
  return row ? row.studentName : '';
});
const countTotal = computed(() => (counts.loaded ? counts.rows.length : 0));
const anyExpanded = computed(() => cards.rows.some((row) => expanded[row.candidateId]));

function countOf(name) {
  if (!counts.loaded) return 0;
  return counts.rows.filter((row) => row.statusName === name).length;
}

function statusIdForReq() {
  if (activeTab.value === '全部') return '';
  if (STATUS_ID[activeTab.value]) return STATUS_ID[activeTab.value];
  const hit = counts.rows.find((row) => row.statusName === activeTab.value);
  return hit ? hit.statusId : '';
}

function parseTime(text) {
  if (!text) return 0;
  const value = String(text).replace(/-/g, '/');
  const ts = new Date(value).getTime();
  return Number.isFinite(ts) ? ts : 0;
}

function countdownState(row) {
  const start = parseTime(row.sessionStart);
  const end = parseTime(row.sessionEnd);
  const now = nowTs.value;
  if (!start) return { phase: 'none', diff: 0 };
  if (now < start) return { phase: 'before', diff: start - now };
  if (end && now > end) return { phase: 'after', diff: 0 };
  return { phase: 'open', diff: 0 };
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function countdownText(row) {
  const state = countdownState(row);
  if (state.phase === 'none') return '时间待定';
  if (state.phase === 'before') {
    const total = Math.max(0, Math.floor(state.diff / 1000));
    const day = Math.floor(total / 86400);
    const hour = Math.floor((total % 86400) / 3600);
    const minute = Math.floor((total % 3600) / 60);
    const second = total % 60;
    return day + ' 天 ' + pad2(hour) + ':' + pad2(minute) + ':' + pad2(second);
  }
  return '已到开考时间';
}

function countdownCaption(row) {
  const state = countdownState(row);
  if (state.phase === 'before') return '距开考';
  if (state.phase === 'open') return '已到开考时间';
  if (state.phase === 'after') return '场次已结束';
  return '场次时间待定';
}

function enterTip(row) {
  const state = countdownState(row);
  if (state.phase === 'before') return '开考前按钮为「未开始」；到点自动点亮「进入考试」。';
  if (state.phase === 'open') return '已到开考时间，可进入考试使用工作台完成入场核验。';
  if (state.phase === 'after') return '本场已结束，不可再进入；结果以交卷时间或缺考原因为准。';
  return '场次时间未维护，暂不可进入。';
}

function canEnter(row) {
  if (!row.examId) return false;
  if (row.statusName !== '待入场' && row.statusName !== '作答中') return false;
  const state = countdownState(row);
  return state.phase === 'open';
}

function enterLabel(row) {
  if (row.statusName === '已交卷') return '查看答卷';
  if (row.statusName === '缺考') return '已缺考';
  if (!row.examId) return '未关联考试';
  const state = countdownState(row);
  if (state.phase === 'before') return '未开始';
  if (state.phase === 'open') return '进入考试';
  if (state.phase === 'after') return '已结束';
  return '不可进入';
}

function noticeOf(row) {
  return notices[row.candidateId] || { loading: false, error: '', data: null };
}

async function loadWhoAmI() {
  who.error = '';
  let loginName = '';
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    loginName = user.userName || '';
  } catch (e) {
    loginName = '';
  }
  who.loginName = loginName;
  try {
    const data = toRows(await callService(SVC.scope, { loginName })).rows[0] || {};
    who.matched = Number(data.matched) || 0;
    who.matchedStudentNo = data.matchedStudentNo || '';
    who.previewAllowed = Number(data.previewAllowed) || 0;
    who.studentTotal = Number(data.studentTotal) || 0;
    who.dataTime = data.dataTime || '';
    who.loaded = true;
    if (who.matched === 1 && who.matchedStudentNo) {
      studentNo.value = who.matchedStudentNo;
    } else if (who.previewAllowed === 1) {
      await loadStudents();
      if (!studentNo.value && students.rows.length) studentNo.value = students.rows[0].studentNo;
    }
  } catch (e) {
    who.error = '本人身份判定失败：' + String(e.message || e);
    who.loaded = true;
  }
}

async function loadStudents() {
  students.loading = true;
  students.error = '';
  try {
    const data = toRows(await callService(SVC.students, { keyword: '' }));
    students.rows = data.rows;
  } catch (e) {
    students.error = String(e.message || e);
  } finally {
    students.loading = false;
  }
}

async function loadCounts() {
  if (!studentNo.value) {
    counts.rows = [];
    counts.loaded = false;
    return;
  }
  const myseq = seq.value;
  try {
    const data = toRows(await callService(SVC.cards, { studentNo: studentNo.value, statusId: '', page: 1, perPage: 500 }));
    if (myseq !== seq.value) return;
    counts.rows = data.rows;
    counts.loaded = true;
  } catch (e) {
    if (myseq !== seq.value) return;
    counts.rows = [];
    counts.loaded = false;
  }
}

async function loadCards(resetPage) {
  if (!studentNo.value) {
    cards.rows = [];
    cards.total = 0;
    return;
  }
  if (resetPage) cards.page = 1;
  cards.loading = true;
  cards.error = '';
  const myseq = seq.value;
  try {
    const data = toRows(await callService(SVC.cards, {
      studentNo: studentNo.value,
      statusId: statusIdForReq(),
      page: cards.page,
      perPage: cards.perPage
    }));
    if (myseq !== seq.value) return;
    cards.rows = data.rows;
    cards.total = data.total;
    const ids = new Set(data.rows.map((row) => row.candidateId));
    Object.keys(expanded).forEach((key) => {
      if (!ids.has(key)) delete expanded[key];
    });
  } catch (e) {
    if (myseq !== seq.value) return;
    cards.error = String(e.message || e);
  } finally {
    if (myseq === seq.value) cards.loading = false;
  }
}

async function loadNotice(row, force) {
  const key = row.candidateId;
  if (!force && notices[key] && notices[key].data) return;
  notices[key] = { loading: true, error: '', data: null };
  try {
    const data = toRows(await callService(SVC.notice, { candidateId: key })).rows[0] || null;
    notices[key] = { loading: false, error: '', data };
  } catch (e) {
    notices[key] = { loading: false, error: '须知取数失败：' + String(e.message || e), data: null };
  }
}

async function refreshAll() {
  refreshing.value = true;
  seq.value += 1;
  try {
    await Promise.all([loadCounts(), loadCards(false), refreshDataTime()]);
    ElMessage.success('已刷新我的考试');
  } finally {
    refreshing.value = false;
  }
}

async function refreshDataTime() {
  try {
    const data = toRows(await callService(SVC.scope, { loginName: who.loginName })).rows[0] || {};
    if (data.dataTime) who.dataTime = data.dataTime;
  } catch (e) {
    /* 数据截至取不到时保留上次值，不打断刷新 */
  }
}

function onStudentChange() {
  seq.value += 1;
  activeTab.value = '全部';
  Object.keys(expanded).forEach((key) => delete expanded[key]);
  Object.keys(notices).forEach((key) => delete notices[key]);
  syncQuery();
  Promise.all([loadCounts(), loadCards(true)]);
}

function pickTab(name) {
  activeTab.value = name;
  onTabChange(name);
}

function onTabChange(name) {
  if (name && name !== activeTab.value) activeTab.value = name;
  syncQuery();
  loadCards(true);
}

function onPage(page) {
  const max = Math.max(1, Math.ceil(cards.total / cards.perPage));
  cards.page = Math.min(Math.max(1, Number(page) || 1), max);
  loadCards(false);
}

function toggleNotice(row) {
  const key = row.candidateId;
  const next = !expanded[key];
  expanded[key] = next;
  if (next) loadNotice(row, false);
}

function expandAll() {
  cards.rows.forEach((row) => {
    expanded[row.candidateId] = true;
    loadNotice(row, false);
  });
}

function collapseAll() {
  Object.keys(expanded).forEach((key) => {
    expanded[key] = false;
  });
}

function downloadNotice(row) {
  const data = noticeOf(row).data || {};
  const name = data.attachment || '考生须知';
  const url = String(name);
  if (typeof window.__HC_DOWNLOAD__ === 'function') {
    window.__HC_DOWNLOAD__(url, name);
    return;
  }
  window.open(url, '_blank');
}

function syncQuery() {
  try {
    const query = Object.assign({}, router.currentRoute.value.query, {
      student_no: studentNo.value,
      status: activeTab.value === '全部' ? '' : activeTab.value
    });
    if (!query.status) delete query.status;
    router.replace({ query }).catch(() => {});
  } catch (e) {
    /* 路由不可用时不影响卡片 */
  }
}

function enterExam(row) {
  if (!canEnter(row)) return;
  syncQuery();
  {
    jump.path = WORKBENCH;
    jump.examId = row.examId || '';
    jump.candidateId = row.candidateId || '';
    jump.sessionId = row.sessionId || '';
    jump.open = true;
    return;
  }
}

function openSheet(row) {
  syncQuery();
  router.push({
    path: SHEET,
    query: { candidate_id: row.candidateId, student_no: row.studentNo }
  }).catch(() => {
    ElMessage.warning('考试使用概况暂不可达，请稍后重试');
  });
}

async function copyJump() {
  const query = '?exam_id=' + encodeURIComponent(jump.examId) +
    '&candidate_id=' + encodeURIComponent(jump.candidateId) +
    '&session_id=' + encodeURIComponent(jump.sessionId);
  const link = window.location.origin + jump.path + query;
  try {
    await navigator.clipboard.writeText(link);
    ElMessage.success('入场链接已复制');
  } catch (e) {
    ElMessage.info('请手动复制：' + link);
  }
}

function readRouteState() {
  const query = (router.currentRoute.value && router.currentRoute.value.query) || {};
  if (typeof query.student_no === 'string' && query.student_no) studentNo.value = query.student_no;
  if (typeof query.status === 'string' && TABS.indexOf(query.status) >= 0) activeTab.value = query.status;
}

onMounted(async () => {
  timer = setInterval(() => {
    nowTs.value = Date.now();
  }, 1000);
  await loadWhoAmI();
  readRouteState();
  if (studentNo.value) {
    // 先取全量计数，页签筛选（含 query 恢复的状态）才能在首屏命中
    await loadCounts();
    await loadCards(true);
  }
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
  timer = null;
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[7] || (_cache[7] = createElementVNode("span", { class: "wdk-who__cap" }, "本人", -1)),
        (isPreview.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(_component_el_select, {
                modelValue: studentNo.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((studentNo).value = $event)),
                class: "wdk-who__select",
                size: "small",
                filterable: "",
                placeholder: "选择学号",
                loading: students.loading,
                onChange: onStudentChange
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(students.rows, (item) => {
                    return (openBlock(), createBlock(_component_el_option, {
                      key: item.studentNo,
                      label: item.studentNo + ' · ' + item.studentName,
                      value: item.studentNo
                    }, null, 8, ["label", "value"]))
                  }), 128))
                ]),
                _: 1
              }, 8, ["modelValue", "loading"]),
              _cache[6] || (_cache[6] = createElementVNode("span", { class: "wdk-badge wdk-badge--preview" }, "未绑定学号·预览模式", -1))
            ], 64))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("b", _hoisted_4, toDisplayString(who.matchedStudentNo || studentNo.value || '未绑定'), 1),
              createElementVNode("span", _hoisted_5, toDisplayString(currentStudentName.value), 1)
            ], 64))
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("span", _hoisted_7, [
          _cache[8] || (_cache[8] = createTextVNode("数据截至 ", -1)),
          createElementVNode("b", null, toDisplayString(who.dataTime || '待取数'), 1)
        ]),
        createElementVNode("button", {
          class: "wdk-btn wdk-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["wdk-btn__ico", { 'is-spin': refreshing.value }])
          }, "↻", 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_8)
      ])
    ]),
    createElementVNode("div", _hoisted_9, [
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          (openBlock(), createElementBlock(Fragment, null, renderList(TABS, (tab) => {
            return createVNode(_component_el_tab_pane, {
              key: tab,
              name: tab,
              label: tab === '全部' ? '全部 ' + countTotal.value : tab + ' ' + countOf(tab)
            }, null, 8, ["name", "label"])
          }), 64))
        ]),
        _: 1
      }, 8, ["modelValue"])
    ]),
    createElementVNode("div", {
      ref_key: "bodyRef",
      ref: bodyRef,
      class: "wdk-body"
    }, [
      (cards.loading && !cards.rows.length)
        ? (openBlock(), createElementBlock("div", _hoisted_10, [...(_cache[9] || (_cache[9] = [
            createElementVNode("div", { class: "wdk-skel" }, [
              createElementVNode("i"),
              createElementVNode("i"),
              createElementVNode("i")
            ], -1),
            createElementVNode("span", null, "正在取本人考试卡片…", -1)
          ]))]))
        : (cards.error)
          ? (openBlock(), createElementBlock("div", _hoisted_11, [
              _cache[10] || (_cache[10] = createElementVNode("div", { class: "wdk-state__title" }, "卡片取数失败", -1)),
              createElementVNode("div", _hoisted_12, toDisplayString(cards.error), 1),
              createElementVNode("button", {
                class: "wdk-btn wdk-btn--primary",
                onClick: _cache[2] || (_cache[2] = $event => (loadCards(false)))
              }, "重试")
            ]))
          : (!cards.rows.length)
            ? (openBlock(), createElementBlock("div", _hoisted_13, [
                createElementVNode("div", _hoisted_14, toDisplayString(activeTab.value === '全部' ? '本人暂无考试场次' : '该状态暂无考试'), 1),
                createElementVNode("div", _hoisted_15, toDisplayString(activeTab.value === '全部' ? '本人学号下还没有考试场次，如有疑问请联系教务核对名单。' : '当前只看「' + activeTab.value + '」，本人名单里没有该状态的场次。'), 1),
                (activeTab.value !== '全部')
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "wdk-btn wdk-btn--ghost",
                      onClick: _cache[3] || (_cache[3] = $event => (pickTab('全部')))
                    }, "看全部考试"))
                  : createCommentVNode("", true)
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                createElementVNode("div", _hoisted_16, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(cards.rows, (row) => {
                    return (openBlock(), createElementBlock("article", {
                      key: row.candidateId,
                      class: normalizeClass(["wdk-card", 'is-' + statusClass(row.statusName)])
                    }, [
                      createElementVNode("header", _hoisted_17, [
                        createElementVNode("div", _hoisted_18, [
                          createElementVNode("h3", _hoisted_19, toDisplayString(row.examName), 1),
                          (row.examCode)
                            ? (openBlock(), createElementBlock("span", _hoisted_20, toDisplayString(row.examCode), 1))
                            : createCommentVNode("", true)
                        ]),
                        createElementVNode("span", {
                          class: "wdk-tag",
                          style: normalizeStyle(statusStyle(row.statusName))
                        }, toDisplayString(row.statusName), 5)
                      ]),
                      createElementVNode("div", _hoisted_21, [
                        createElementVNode("span", _hoisted_22, toDisplayString(row.sessionName || '未关联场次'), 1),
                        createElementVNode("span", _hoisted_23, toDisplayString(row.sessionStart || '—') + " 至 " + toDisplayString(row.sessionEnd || '—'), 1),
                        createElementVNode("span", _hoisted_24, toDisplayString(row.sessionStatus || '未知'), 1)
                      ]),
                      (row.statusName === '待入场')
                        ? (openBlock(), createElementBlock("div", _hoisted_25, [
                            createElementVNode("div", _hoisted_26, [
                              createElementVNode("span", _hoisted_27, toDisplayString(countdownCaption(row)), 1),
                              createElementVNode("b", _hoisted_28, toDisplayString(countdownText(row)), 1)
                            ]),
                            createElementVNode("p", _hoisted_29, toDisplayString(enterTip(row)), 1)
                          ]))
                        : createCommentVNode("", true),
                      createElementVNode("div", _hoisted_30, [
                        createElementVNode("button", {
                          class: "wdk-btn wdk-btn--ghost",
                          onClick: $event => (toggleNotice(row))
                        }, toDisplayString(expanded[row.candidateId] ? '收起须知' : '展开须知'), 9, _hoisted_31),
                        (row.statusName === '已交卷')
                          ? (openBlock(), createElementBlock("button", {
                              key: 0,
                              class: "wdk-btn wdk-btn--ok",
                              onClick: $event => (openSheet(row))
                            }, "查看答卷", 8, _hoisted_32))
                          : (openBlock(), createElementBlock("button", {
                              key: 1,
                              class: normalizeClass(["wdk-btn wdk-btn--primary", { 'is-ready': canEnter(row) }]),
                              disabled: !canEnter(row),
                              onClick: $event => (enterExam(row))
                            }, toDisplayString(enterLabel(row)), 11, _hoisted_33))
                      ]),
                      withDirectives(createElementVNode("div", _hoisted_34, [
                        (noticeOf(row).loading)
                          ? (openBlock(), createElementBlock("div", _hoisted_35, "须知取数中…"))
                          : (noticeOf(row).error)
                            ? (openBlock(), createElementBlock("div", _hoisted_36, [
                                createElementVNode("span", null, toDisplayString(noticeOf(row).error), 1),
                                createElementVNode("button", {
                                  class: "wdk-btn wdk-btn--mini",
                                  onClick: $event => (loadNotice(row, true))
                                }, "重试", 8, _hoisted_37)
                              ]))
                            : (noticeOf(row).data)
                              ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                                  createElementVNode("div", _hoisted_38, [
                                    _cache[11] || (_cache[11] = createElementVNode("span", { class: "wdk-notice__k" }, "考生须知", -1)),
                                    (noticeOf(row).data.attachment)
                                      ? (openBlock(), createElementBlock("button", {
                                          key: 0,
                                          class: "wdk-link",
                                          onClick: $event => (downloadNotice(row))
                                        }, "下载 " + toDisplayString(noticeOf(row).data.attachment), 9, _hoisted_39))
                                      : (openBlock(), createElementBlock("span", _hoisted_40, "未上传须知"))
                                  ]),
                                  createElementVNode("div", _hoisted_41, [
                                    _cache[12] || (_cache[12] = createElementVNode("span", { class: "wdk-notice__k" }, "监考说明", -1)),
                                    createElementVNode("p", _hoisted_42, toDisplayString(noticeOf(row).data.examInvigilate || '未填写监考说明'), 1)
                                  ]),
                                  createElementVNode("div", _hoisted_43, [
                                    createTextVNode(toDisplayString(noticeOf(row).data.sessionName || row.sessionName) + " ", 1),
                                    _cache[13] || (_cache[13] = createElementVNode("span", { class: "wdk-notice__sep" }, "|", -1)),
                                    createTextVNode(" " + toDisplayString(noticeOf(row).data.sessionStart || row.sessionStart) + " 至 " + toDisplayString(noticeOf(row).data.sessionEnd || row.sessionEnd), 1)
                                  ])
                                ], 64))
                              : createCommentVNode("", true)
                      ], 512), [
                        [vShow, expanded[row.candidateId]]
                      ]),
                      (row.statusName === '已交卷' || row.statusName === '缺考')
                        ? (openBlock(), createElementBlock("div", _hoisted_44, [
                            (row.statusName === '已交卷')
                              ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                                  _cache[14] || (_cache[14] = createElementVNode("span", { class: "wdk-concl__k" }, "交卷时间", -1)),
                                  createElementVNode("b", _hoisted_45, toDisplayString(row.submitTime || '—'), 1),
                                  _cache[15] || (_cache[15] = createElementVNode("span", { class: "wdk-concl__sub" }, "答卷与用时见「查看答卷」", -1))
                                ], 64))
                              : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                                  _cache[16] || (_cache[16] = createElementVNode("span", { class: "wdk-concl__k" }, "缺考原因", -1)),
                                  createElementVNode("b", _hoisted_46, toDisplayString(row.absentReason || '—'), 1)
                                ], 64))
                          ]))
                        : createCommentVNode("", true)
                    ], 2))
                  }), 128))
                ]),
                createElementVNode("div", _hoisted_47, [
                  createElementVNode("span", _hoisted_48, "共 " + toDisplayString(cards.total) + " 场 · 第 " + toDisplayString(cards.page) + " 页", 1),
                  createElementVNode("div", _hoisted_49, [
                    createElementVNode("button", {
                      class: "wdk-btn wdk-btn--mini",
                      disabled: !cards.rows.length,
                      onClick: expandAll
                    }, "全部展开", 8, _hoisted_50),
                    createElementVNode("button", {
                      class: "wdk-btn wdk-btn--mini",
                      disabled: !anyExpanded.value,
                      onClick: collapseAll
                    }, "全部收起", 8, _hoisted_51)
                  ]),
                  createVNode(_component_el_pagination, {
                    class: "wdk-pager",
                    background: "",
                    layout: "total, prev, pager, next",
                    total: cards.total,
                    "page-size": cards.perPage,
                    "current-page": cards.page,
                    onCurrentChange: onPage
                  }, null, 8, ["total", "page-size", "current-page"])
                ])
              ], 64))
    ], 512),
    createVNode(_component_el_dialog, {
      modelValue: jump.open,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((jump.open) = $event)),
      title: "进入考试 · 路由占位",
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "wdk-btn wdk-btn--ghost",
          onClick: _cache[4] || (_cache[4] = $event => (jump.open = false))
        }, "关闭"),
        createElementVNode("button", {
          class: "wdk-btn wdk-btn--primary",
          onClick: copyJump
        }, "复制链接")
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_52, [
          _cache[17] || (_cache[17] = createElementVNode("p", { class: "wdk-jump__text" }, " 考试使用工作台（ks-shiyong-gzt）尚未发布，已按路由占位并保留本次入场参数；该页发布后点「进入考试」将直接跳转，无需修改本页。 ", -1)),
          createVNode(_component_el_descriptions, {
            column: 1,
            border: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "目标路由" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(jump.path), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "exam_id" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(jump.examId || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "candidate_id" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(jump.candidateId || '—'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "session_id" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(jump.sessionId || '—'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          })
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c98714cb"]]);

export { Page, Page as default };
