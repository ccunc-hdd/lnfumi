const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, toDisplayString, normalizeClass, createTextVNode, Fragment, renderList, withKeys, withModifiers, createCommentVNode, createVNode, withCtx, createBlock, resolveDynamicComponent, unref, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "yjg-page",
  "data-page-archetype": "A4"
};
const _hoisted_2 = { class: "yjg-grid" };
const _hoisted_3 = { class: "yjg-col yjg-col--queue" };
const _hoisted_4 = { class: "yjg-col__head" };
const _hoisted_5 = { class: "yjg-headrow" };
const _hoisted_6 = { class: "yjg-headcount" };
const _hoisted_7 = ["disabled"];
const _hoisted_8 = {
  class: "yjg-tabs",
  role: "tablist",
  "aria-label": "任务状态分组"
};
const _hoisted_9 = ["aria-selected"];
const _hoisted_10 = ["aria-selected", "title", "onClick"];
const _hoisted_11 = { class: "yjg-datatime" };
const _hoisted_12 = {
  key: 0,
  class: "yjg-skel"
};
const _hoisted_13 = {
  key: 1,
  class: "yjg-state yjg-state--error"
};
const _hoisted_14 = {
  key: 2,
  class: "yjg-state yjg-state--empty"
};
const _hoisted_15 = ["data-task-id", "aria-selected", "title", "onClick"];
const _hoisted_16 = { class: "yjg-card__row" };
const _hoisted_17 = { class: "yjg-card__name" };
const _hoisted_18 = { class: "yjg-card__meta" };
const _hoisted_19 = { class: "yjg-card__exam" };
const _hoisted_20 = { class: "yjg-card__foot" };
const _hoisted_21 = { class: "yjg-card__time" };
const _hoisted_22 = { class: "yjg-card__claim" };
const _hoisted_23 = ["disabled", "onClick"];
const _hoisted_24 = {
  key: 1,
  class: "yjg-card__quiet"
};
const _hoisted_25 = { class: "yjg-col__foot" };
const _hoisted_26 = { class: "yjg-col yjg-col--detail" };
const _hoisted_27 = { class: "yjg-col__head" };
const _hoisted_28 = { class: "yjg-headrow" };
const _hoisted_29 = ["disabled"];
const _hoisted_30 = { class: "yjg-col__body" };
const _hoisted_31 = {
  key: 0,
  class: "yjg-state yjg-state--empty"
};
const _hoisted_32 = {
  key: 1,
  class: "yjg-state yjg-state--error"
};
const _hoisted_33 = {
  key: 0,
  class: "yjg-skel yjg-skel--flat"
};
const _hoisted_34 = { class: "yjg-kpis" };
const _hoisted_35 = { class: "yjg-kpi" };
const _hoisted_36 = { class: "yjg-kpi__icon" };
const _hoisted_37 = { class: "yjg-kpi__num" };
const _hoisted_38 = { class: "yjg-kpi yjg-kpi--blue" };
const _hoisted_39 = { class: "yjg-kpi__icon" };
const _hoisted_40 = { class: "yjg-kpi__num" };
const _hoisted_41 = { class: "yjg-kpi yjg-kpi--green" };
const _hoisted_42 = { class: "yjg-kpi__icon" };
const _hoisted_43 = { class: "yjg-kpi__num" };
const _hoisted_44 = { class: "yjg-progress" };
const _hoisted_45 = { class: "yjg-progress__row" };
const _hoisted_46 = { class: "yjg-progress__meta" };
const _hoisted_47 = {
  key: 0,
  class: "yjg-warn"
};
const _hoisted_48 = {
  key: 0,
  class: "yjg-sub"
};
const _hoisted_49 = { class: "yjg-actions" };
const _hoisted_50 = ["disabled"];
const _hoisted_51 = { class: "yjg-hint" };
const _hoisted_52 = { class: "yjg-col yjg-col--side" };
const _hoisted_53 = { class: "yjg-col__head" };
const _hoisted_54 = { class: "yjg-headrow" };
const _hoisted_55 = { class: "yjg-headcount" };
const _hoisted_56 = ["disabled"];
const _hoisted_57 = { class: "yjg-summary" };
const _hoisted_58 = { class: "yjg-summary__cell" };
const _hoisted_59 = { class: "yjg-summary__cell" };
const _hoisted_60 = {
  key: 0,
  class: "yjg-skel yjg-skel--nodes"
};
const _hoisted_61 = {
  key: 1,
  class: "yjg-state yjg-state--error"
};
const _hoisted_62 = {
  key: 2,
  class: "yjg-state yjg-state--empty"
};
const _hoisted_63 = {
  key: 3,
  class: "yjg-timeline"
};
const _hoisted_64 = ["title", "onClick"];
const _hoisted_65 = { class: "yjg-node__body" };
const _hoisted_66 = { class: "yjg-node__top" };
const _hoisted_67 = { class: "yjg-node__time" };
const _hoisted_68 = { class: "yjg-tag yjg-tag--round" };
const _hoisted_69 = {
  key: 0,
  class: "yjg-node__latest"
};
const _hoisted_70 = { class: "yjg-node__row" };
const _hoisted_71 = { class: "yjg-node__q" };
const _hoisted_72 = { class: "yjg-node__score" };
const _hoisted_73 = { class: "yjg-node__foot" };
const _hoisted_74 = { class: "yjg-col__foot yjg-col__foot--side" };
const _hoisted_75 = ["disabled"];
const _hoisted_76 = ["disabled"];
const _hoisted_77 = {
  key: 0,
  class: "yjg-dlg__tip"
};
const _hoisted_78 = {
  key: 1,
  class: "yjg-dlg__tip"
};
const _hoisted_79 = ["disabled"];

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { Clock,
  Loading,
  Warning,
  CircleCheck,
  CircleClose,
  Document,
  DataAnalysis
 } = window.ElementPlusIconsVue || {};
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

const router = useRouter();

const SVC = {
  stat: '/api/lc/data-service/yj_gzt_queue_stat',
  queue: '/api/lc/data-service/yj_gzt_task_queue',
  detail: '/api/lc/data-service/yj_gzt_task_detail',
  timeline: '/api/lc/data-service/yj_gzt_score_timeline',
  claim: '/api/lc/data-service/yj_gzt_claim_task',
  verify: '/api/lc/data-service/yj_gzt_verify_route'
};
const TASK_LIST = '/app/' + (APP_ID || 'lnfumi') + '/dynamic/lc_mark_task_lnfumi/list';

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
  if (typeof data === 'object') return Number(data.affected != null ? data.affected : data.affectedRows) || 0;
  return 0;
}

const scope = reactive({ userId: '', ready: false, tip: '' });
const refreshing = ref(false);

const statRows = ref([]);
const dataTime = ref('');
const activeStatus = ref('ALL');

const groups = computed(() => {
  if (!statRows.value.length) return [{ statusId: 'ALL', statusName: '全部', cnt: 0 }];
  return statRows.value;
});
const statAll = computed(() => {
  const all = statRows.value.find((g) => g.statusId === 'ALL');
  return all ? all.cnt : 0;
});
const statusGroups = computed(() => statRows.value.filter((g) => g.statusId !== 'ALL'));

const queue = reactive({ rows: [], total: 0, page: 1, perPage: 10, keyword: '', loading: false, error: '' });
const selectedId = ref('');
const flashTaskId = ref('');
const queueBody = ref(null);
let seqQueue = 0;

const detail = ref(null);
const detailState = reactive({ loading: false, error: '' });
let seqDetail = 0;

const timeline = reactive({ rows: [], total: 0, page: 1, perPage: 10, loading: false, error: '' });
const timelineBody = ref(null);
const activeScoreId = ref('');
const flashScoreId = ref('');
let seqTimeline = 0;

const claimDlg = reactive({ open: false, submitting: false, task: null });
const verifyDlg = reactive({ open: false, loading: false, publishedCount: 0, pageCode: '', routePath: '', params: '' });
const formDlg = reactive({ open: false, path: TASK_LIST, mode: 'view', id: null });

const progress = computed(() => {
  if (!detail.value) return 0;
  const total = Number(detail.value.taskCount) || 0;
  const done = Number(detail.value.scoredCnt) || 0;
  if (!total) return 0;
  return Math.min(100, Math.round((done / total) * 100));
});
const pendingCnt = computed(() => {
  if (!detail.value) return 0;
  return Math.max(0, (Number(detail.value.taskCount) || 0) - (Number(detail.value.scoredCnt) || 0));
});
const canClaim = computed(() => !!detail.value && detail.value.statusName === '待分配');
const claimHint = computed(() => {
  if (!detail.value) return '';
  if (detail.value.statusName === '待分配') return '该任务尚未领取，领取后进入「阅卷中」并记录分配时间。';
  if (detail.value.statusName === '退回重评') return '该任务已被退回重评，请联系教务重新分配后再领取。';
  if (detail.value.statusName === '已完成') return '该任务已完成，只可回看评分时间轴。';
  return '该任务已在阅卷中，可继续评分或回看时间轴。';
});

function tone(name) {
  if (name === '待分配') return 'is-todo';
  if (name === '阅卷中') return 'is-doing';
  if (name === '退回重评') return 'is-warn';
  if (name === '已完成') return 'is-done';
  return 'is-err';
}

function statusIcon(name) {
  if (name === '待分配') return Clock;
  if (name === '阅卷中') return Loading;
  if (name === '退回重评') return Warning;
  if (name === '已完成') return CircleCheck;
  return CircleClose;
}

async function loadScope() {
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const payload = (res && res.data) || res || {};
    const user = payload.user || res.user || {};
    const raw = user.id != null ? user.id : (user.userId != null ? user.userId : payload.userId);
    scope.userId = raw != null && raw !== '' ? String(raw) : '';
    if (!scope.userId) scope.tip = '未获取到当前用户，暂按验收账号数据展示';
  } catch (err) {
    scope.userId = '';
    scope.tip = '未获取到当前用户，暂按验收账号数据展示';
  }
  scope.ready = true;
}

async function loadStat() {
  const data = await call(SVC.stat, { userId: scope.userId });
  const { rows } = toRows(data);
  statRows.value = rows;
  dataTime.value = (rows[0] && rows[0].dataTime) || '';
}

async function loadQueue(keepSelected) {
  const seq = ++seqQueue;
  queue.loading = true;
  queue.error = '';
  try {
    const data = await call(SVC.queue, {
      userId: scope.userId,
      status: activeStatus.value === 'ALL' ? 'ALL' : activeStatus.value,
      keyword: queue.keyword,
      page: queue.page,
      perPage: queue.perPage
    });
    if (seq !== seqQueue) return;
    const { rows, total } = toRows(data);
    queue.rows = rows;
    queue.total = total;
    const stillThere = keepSelected && rows.some((r) => r.taskId === selectedId.value);
    if (rows.length) {
      if (!stillThere) selectedId.value = rows[0].taskId;
      await Promise.all([loadDetail(selectedId.value), loadTimeline(selectedId.value, 1)]);
    } else {
      selectedId.value = '';
      detail.value = null;
      timeline.rows = [];
      timeline.total = 0;
    }
  } catch (err) {
    if (seq !== seqQueue) return;
    queue.error = err.message || '任务队列加载失败';
  } finally {
    if (seq === seqQueue) queue.loading = false;
  }
}

async function loadDetail(taskId) {
  const seq = ++seqDetail;
  if (!taskId) {
    detail.value = null;
    return;
  }
  detailState.loading = true;
  detailState.error = '';
  try {
    const data = await call(SVC.detail, { userId: scope.userId, taskId });
    if (seq !== seqDetail) return;
    const { rows } = toRows(data);
    if (!rows.length) {
      detail.value = null;
      detailState.error = '任务不存在或无权查看';
      return;
    }
    detail.value = rows[0];
  } catch (err) {
    if (seq !== seqDetail) return;
    detail.value = null;
    detailState.error = err.message || '任务详情加载失败';
  } finally {
    if (seq === seqDetail) detailState.loading = false;
  }
}

async function loadTimeline(taskId, page) {
  const seq = ++seqTimeline;
  if (!taskId) {
    timeline.rows = [];
    timeline.total = 0;
    return;
  }
  timeline.loading = true;
  timeline.error = '';
  timeline.page = page || timeline.page || 1;
  try {
    const data = await call(SVC.timeline, {
      userId: scope.userId,
      taskId,
      page: timeline.page,
      perPage: timeline.perPage
    });
    if (seq !== seqTimeline) return;
    const { rows, total } = toRows(data);
    timeline.rows = rows;
    timeline.total = total;
    activeScoreId.value = rows.length ? rows[0].scoreId : '';
  } catch (err) {
    if (seq !== seqTimeline) return;
    timeline.rows = [];
    timeline.total = 0;
    timeline.error = err.message || '评分时间轴加载失败';
  } finally {
    if (seq === seqTimeline) timeline.loading = false;
  }
}

async function refreshAll() {
  if (refreshing.value) return;
  refreshing.value = true;
  try {
    await loadStat();
    await loadQueue(true);
  } catch (err) {
    ElMessage.error((err && err.message) || '刷新失败');
  } finally {
    refreshing.value = false;
  }
}

function selectTask(row) {
  if (!row || row.taskId === selectedId.value) return;
  selectedId.value = row.taskId;
  flashTaskId.value = row.taskId;
  window.setTimeout(() => {
    if (flashTaskId.value === row.taskId) flashTaskId.value = '';
  }, 600);
  loadDetail(row.taskId);
  loadTimeline(row.taskId, 1);
}

function changeGroup(group) {
  if (!group) return;
  activeStatus.value = group.statusId;
  queue.page = 1;
  selectedId.value = '';
  loadQueue(false);
}

function onQueuePage(page) {
  queue.page = page;
  loadQueue(false);
}

function onTimelinePage(page) {
  loadTimeline(selectedId.value, page);
}

function reloadDetail() {
  loadDetail(selectedId.value);
}

function reloadTimeline() {
  loadTimeline(selectedId.value, timeline.page);
}

function moveSel(step) {
  if (!queue.rows.length) return;
  const idx = queue.rows.findIndex((r) => r.taskId === selectedId.value);
  const next = Math.min(queue.rows.length - 1, Math.max(0, idx + step));
  if (next === idx) return;
  const row = queue.rows[next];
  selectTask(row);
  nextTick(() => {
    const node = queueBody.value && queueBody.value.querySelector('[data-task-id="' + row.taskId + '"]');
    if (node && node.scrollIntoView) node.scrollIntoView({ block: 'nearest' });
  });
}

function locateLatest() {
  if (timeline.page !== 1) {
    loadTimeline(selectedId.value, 1).then(() => {
      nextTick(() => flashLatestNode());
    });
    return;
  }
  nextTick(() => flashLatestNode());
}

function flashLatestNode() {
  const first = timeline.rows[0];
  if (!first) return;
  activeScoreId.value = first.scoreId;
  flashScoreId.value = first.scoreId;
  const body = timelineBody.value;
  const node = body && body.querySelector('.yjg-node');
  if (node && node.scrollIntoView) node.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  window.setTimeout(() => {
    if (flashScoreId.value === first.scoreId) flashScoreId.value = '';
  }, 700);
}

function openClaim(task) {
  if (!task) return;
  if (task.statusName !== '待分配') {
    ElMessage.warning('只有「待分配」任务可以领取');
    return;
  }
  claimDlg.task = task;
  claimDlg.open = true;
}

async function confirmClaim() {
  if (!claimDlg.task || claimDlg.submitting) return;
  claimDlg.submitting = true;
  try {
    const data = await call(SVC.claim, { taskId: claimDlg.task.taskId, userId: scope.userId });
    const affected = affectedOf(data);
    claimDlg.open = false;
    if (affected > 0) {
      ElMessage.success('领取成功，任务已进入「阅卷中」');
    } else {
      ElMessage.warning('该任务已被领取或状态已变化，已为你刷新');
    }
    await loadStat();
    await loadQueue(true);
    const target = claimDlg.task.taskId;
    if (selectedId.value === target && affected > 0) {
      nextTick(() => locateLatest());
    }
  } catch (err) {
    ElMessage.error((err && err.message) || '领取失败，请稍后重试');
  } finally {
    claimDlg.submitting = false;
  }
}

function openTaskList() {
  formDlg.path = TASK_LIST;
  formDlg.mode = 'view';
  formDlg.id = selectedId.value || null;
  formDlg.open = true;
}

function onTaskListSuccess() {
  formDlg.open = false;
  ElMessage.success('任务台账已更新，正在重取本页数据');
  refreshAll();
}

async function openVerify() {
  if (!selectedId.value) {
    ElMessage.warning('请先选择一条阅卷任务');
    return;
  }
  verifyDlg.loading = true;
  try {
    const data = await call(SVC.verify, {});
    const { rows } = toRows(data);
    const info = rows[0] || {};
    verifyDlg.pageCode = info.pageCode || 'cj-heding-taizhang';
    verifyDlg.routePath = info.routePath || '';
    verifyDlg.publishedCount = Number(info.publishedCnt) || 0;
    const examId = detail.value ? detail.value.examId : '';
    const params = [];
    if (examId) params.push('exam_id=' + examId);
    if (selectedId.value) params.push('task_id=' + selectedId.value);
    verifyDlg.params = params.join('&') || '无';
    if (verifyDlg.publishedCount > 0 && verifyDlg.routePath) {
      const query = {};
      if (examId) query.exam_id = examId;
      if (selectedId.value) query.task_id = selectedId.value;
      try {
        await router.push({ path: verifyDlg.routePath, query });
        return;
      } catch (err) {
        verifyDlg.publishedCount = 0;
      }
    }
    verifyDlg.open = true;
  } catch (err) {
    ElMessage.error((err && err.message) || '成绩核定入口检测失败');
  } finally {
    verifyDlg.loading = false;
  }
}

function recheckVerify() {
  openVerify();
}

onMounted(async () => {
  await loadScope();
  if (scope.tip) ElMessage.warning(scope.tip);
  try {
    await loadStat();
    await loadQueue(false);
  } catch (err) {
    ElMessage.error((err && err.message) || '工作台初始化失败');
  }
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_dynamic_renderer = resolveComponent("dynamic-renderer");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("aside", _hoisted_3, [
        createElementVNode("div", _hoisted_4, [
          createElementVNode("div", _hoisted_5, [
            _cache[11] || (_cache[11] = createElementVNode("span", { class: "yjg-headtitle" }, "本人阅卷任务", -1)),
            createElementVNode("span", _hoisted_6, toDisplayString(statAll.value) + " 条", 1),
            createElementVNode("button", {
              class: "yjg-iconbtn",
              disabled: refreshing.value,
              title: "刷新队列与统计",
              onClick: refreshAll
            }, [
              createElementVNode("span", {
                class: normalizeClass(["yjg-spin", { 'is-on': refreshing.value }])
              }, "↻", 2)
            ], 8, _hoisted_7)
          ]),
          createElementVNode("div", _hoisted_8, [
            createElementVNode("button", {
              class: normalizeClass(["yjg-tab", { 'is-on': activeStatus.value === 'ALL' }]),
              role: "tab",
              "aria-selected": activeStatus.value === 'ALL' ? 'true' : 'false',
              title: "全部任务",
              onClick: _cache[0] || (_cache[0] = $event => (changeGroup(groups.value[0])))
            }, [
              _cache[12] || (_cache[12] = createTextVNode(" 全部", -1)),
              createElementVNode("b", null, toDisplayString(statAll.value), 1)
            ], 10, _hoisted_9),
            (openBlock(true), createElementBlock(Fragment, null, renderList(statusGroups.value, (g) => {
              return (openBlock(), createElementBlock("button", {
                key: g.statusId,
                class: normalizeClass(["yjg-tab", { 'is-on': activeStatus.value === g.statusId }]),
                role: "tab",
                "aria-selected": activeStatus.value === g.statusId ? 'true' : 'false',
                title: '只看「' + g.statusName + '」',
                onClick: $event => (changeGroup(g))
              }, [
                createTextVNode(toDisplayString(g.statusName), 1),
                createElementVNode("b", null, toDisplayString(g.cnt), 1)
              ], 10, _hoisted_10))
            }), 128))
          ]),
          createElementVNode("div", _hoisted_11, "数据截至 " + toDisplayString(dataTime.value || '—'), 1)
        ]),
        createElementVNode("div", {
          ref_key: "queueBody",
          ref: queueBody,
          class: "yjg-col__body",
          tabindex: "0",
          onKeydown: [
            _cache[3] || (_cache[3] = withKeys(withModifiers($event => (moveSel(1)), ["prevent"]), ["down"])),
            _cache[4] || (_cache[4] = withKeys(withModifiers($event => (moveSel(-1)), ["prevent"]), ["up"]))
          ]
        }, [
          (queue.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_12, [
                (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "yjg-skel__card"
                  })
                }), 64))
              ]))
            : (queue.error)
              ? (openBlock(), createElementBlock("div", _hoisted_13, [
                  createElementVNode("span", null, toDisplayString(queue.error), 1),
                  createElementVNode("button", {
                    class: "yjg-btn yjg-btn--ghost",
                    onClick: _cache[1] || (_cache[1] = $event => (loadQueue(true)))
                  }, "重试")
                ]))
              : (!queue.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_14, [
                    _cache[13] || (_cache[13] = createElementVNode("span", null, "该分组暂无阅卷任务", -1)),
                    createElementVNode("button", {
                      class: "yjg-btn yjg-btn--ghost",
                      onClick: _cache[2] || (_cache[2] = $event => (changeGroup(groups.value[0])))
                    }, "切回全部")
                  ]))
                : createCommentVNode("", true),
          (openBlock(true), createElementBlock(Fragment, null, renderList(queue.rows, (row) => {
            return (openBlock(), createElementBlock("button", {
              key: row.taskId,
              "data-task-id": row.taskId,
              class: normalizeClass(["yjg-card", { 'is-active': row.taskId === selectedId.value, 'is-flash': row.taskId === flashTaskId.value }]),
              "aria-selected": row.taskId === selectedId.value ? 'true' : 'false',
              title: row.taskName,
              onClick: $event => (selectTask(row))
            }, [
              createElementVNode("div", _hoisted_16, [
                createElementVNode("span", _hoisted_17, toDisplayString(row.taskName), 1),
                createElementVNode("span", {
                  class: normalizeClass(["yjg-tag", tone(row.statusName)])
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(statusIcon(row.statusName))))
                    ]),
                    _: 2
                  }, 1024),
                  createTextVNode(toDisplayString(row.statusName), 1)
                ], 2)
              ]),
              createElementVNode("div", _hoisted_18, [
                createElementVNode("span", _hoisted_19, toDisplayString(row.examName), 1)
              ]),
              createElementVNode("div", _hoisted_20, [
                createElementVNode("span", null, [
                  _cache[14] || (_cache[14] = createTextVNode("任务量 ", -1)),
                  createElementVNode("b", null, toDisplayString(row.taskCount), 1)
                ]),
                createElementVNode("span", null, [
                  _cache[15] || (_cache[15] = createTextVNode("已评 ", -1)),
                  createElementVNode("b", null, toDisplayString(row.scoredCnt), 1)
                ]),
                createElementVNode("span", _hoisted_21, toDisplayString(row.assignTime || '未分配'), 1)
              ]),
              createElementVNode("div", _hoisted_22, [
                (row.statusName === '待分配')
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "yjg-minibtn",
                      disabled: claimDlg.submitting,
                      onClick: withModifiers($event => (openClaim(row)), ["stop"])
                    }, "领取", 8, _hoisted_23))
                  : (openBlock(), createElementBlock("span", _hoisted_24, "最近评分 " + toDisplayString(row.lastScoreTime || '—'), 1))
              ])
            ], 10, _hoisted_15))
          }), 128))
        ], 544),
        createElementVNode("div", _hoisted_25, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "total, prev, pager, next",
            total: queue.total,
            "page-size": queue.perPage,
            "current-page": queue.page,
            onCurrentChange: onQueuePage
          }, null, 8, ["total", "page-size", "current-page"])
        ])
      ]),
      createElementVNode("section", _hoisted_26, [
        createElementVNode("div", _hoisted_27, [
          createElementVNode("div", _hoisted_28, [
            _cache[16] || (_cache[16] = createElementVNode("span", { class: "yjg-headtitle" }, "任务详情", -1)),
            (detail.value)
              ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: normalizeClass(["yjg-tag", tone(detail.value.statusName)])
                }, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(statusIcon(detail.value.statusName))))
                    ]),
                    _: 1
                  }),
                  createTextVNode(toDisplayString(detail.value.statusName), 1)
                ], 2))
              : createCommentVNode("", true),
            createElementVNode("button", {
              class: "yjg-linkbtn",
              disabled: !selectedId.value || detailState.loading,
              onClick: reloadDetail
            }, "刷新", 8, _hoisted_29)
          ])
        ]),
        createElementVNode("div", _hoisted_30, [
          (!selectedId.value)
            ? (openBlock(), createElementBlock("div", _hoisted_31, [
                _cache[17] || (_cache[17] = createElementVNode("span", null, "从左侧队列选择一条阅卷任务", -1)),
                createElementVNode("button", {
                  class: "yjg-btn yjg-btn--ghost",
                  onClick: refreshAll
                }, "刷新队列")
              ]))
            : (detailState.error)
              ? (openBlock(), createElementBlock("div", _hoisted_32, [
                  createElementVNode("span", null, toDisplayString(detailState.error), 1),
                  createElementVNode("button", {
                    class: "yjg-btn yjg-btn--ghost",
                    onClick: reloadDetail
                  }, "重试")
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  (detailState.loading && !detail.value)
                    ? (openBlock(), createElementBlock("div", _hoisted_33, [
                        (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                          return createElementVNode("div", {
                            key: n,
                            class: "yjg-skel__line"
                          })
                        }), 64))
                      ]))
                    : (detail.value)
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          createElementVNode("div", _hoisted_34, [
                            createElementVNode("div", _hoisted_35, [
                              createElementVNode("div", _hoisted_36, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(Document))
                                  ]),
                                  _: 1
                                })
                              ]),
                              createElementVNode("div", _hoisted_37, toDisplayString(detail.value.taskCount || 0), 1),
                              _cache[18] || (_cache[18] = createElementVNode("div", { class: "yjg-kpi__label" }, "任务量（份）", -1))
                            ]),
                            createElementVNode("div", _hoisted_38, [
                              createElementVNode("div", _hoisted_39, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(CircleCheck))
                                  ]),
                                  _: 1
                                })
                              ]),
                              createElementVNode("div", _hoisted_40, toDisplayString(detail.value.scoredCnt || 0), 1),
                              _cache[19] || (_cache[19] = createElementVNode("div", { class: "yjg-kpi__label" }, "已评份数", -1))
                            ]),
                            createElementVNode("div", _hoisted_41, [
                              createElementVNode("div", _hoisted_42, [
                                createVNode(_component_el_icon, null, {
                                  default: withCtx(() => [
                                    createVNode(unref(DataAnalysis))
                                  ]),
                                  _: 1
                                })
                              ]),
                              createElementVNode("div", _hoisted_43, toDisplayString(detail.value.avgScore != null ? detail.value.avgScore : '—'), 1),
                              _cache[20] || (_cache[20] = createElementVNode("div", { class: "yjg-kpi__label" }, "平均得分", -1))
                            ])
                          ]),
                          createElementVNode("div", _hoisted_44, [
                            createElementVNode("div", _hoisted_45, [
                              _cache[21] || (_cache[21] = createElementVNode("span", null, "评分进度", -1)),
                              createElementVNode("b", null, toDisplayString(progress.value) + "%", 1)
                            ]),
                            createVNode(_component_el_progress, {
                              percentage: progress.value,
                              "stroke-width": 8,
                              "show-text": false
                            }, null, 8, ["percentage"]),
                            createElementVNode("div", _hoisted_46, [
                              createTextVNode(" 已评 " + toDisplayString(detail.value.scoredCnt || 0) + " / " + toDisplayString(detail.value.taskCount || 0) + " · 待评 " + toDisplayString(pendingCnt.value) + " ", 1),
                              (!detail.value.taskCount)
                                ? (openBlock(), createElementBlock("span", _hoisted_47, "任务量未设置"))
                                : createCommentVNode("", true)
                            ])
                          ]),
                          createVNode(_component_el_descriptions, {
                            column: 2,
                            border: "",
                            size: "small",
                            class: "yjg-desc"
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_descriptions_item, {
                                label: "考试",
                                span: 2
                              }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.examName), 1),
                                  (detail.value.examCode && detail.value.examCode !== '—')
                                    ? (openBlock(), createElementBlock("span", _hoisted_48, "（" + toDisplayString(detail.value.examCode) + "）", 1))
                                    : createCommentVNode("", true)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "题组" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.sectionName), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "阅卷人" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.markerName), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "任务量" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.taskCount) + " 份", 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "分配时间" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.assignTime || '—'), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "完成时间" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.finishTime || '—'), 1)
                                ]),
                                _: 1
                              }),
                              createVNode(_component_el_descriptions_item, { label: "最近评分" }, {
                                default: withCtx(() => [
                                  createTextVNode(toDisplayString(detail.value.lastScoreTime || '—'), 1)
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }),
                          createElementVNode("div", _hoisted_49, [
                            (canClaim.value)
                              ? (openBlock(), createElementBlock("button", {
                                  key: 0,
                                  class: "yjg-btn yjg-btn--primary",
                                  disabled: claimDlg.submitting,
                                  onClick: _cache[5] || (_cache[5] = $event => (openClaim(detail.value)))
                                }, " 领取任务 ", 8, _hoisted_50))
                              : createCommentVNode("", true),
                            createElementVNode("button", {
                              class: "yjg-btn yjg-btn--ghost",
                              onClick: openTaskList
                            }, "打开任务台账")
                          ]),
                          createElementVNode("p", _hoisted_51, toDisplayString(claimHint.value), 1)
                        ], 64))
                      : createCommentVNode("", true)
                ], 64))
        ])
      ]),
      createElementVNode("section", _hoisted_52, [
        createElementVNode("div", _hoisted_53, [
          createElementVNode("div", _hoisted_54, [
            _cache[22] || (_cache[22] = createElementVNode("span", { class: "yjg-headtitle" }, "评分时间轴", -1)),
            createElementVNode("span", _hoisted_55, toDisplayString(timeline.total) + " 条", 1),
            createElementVNode("button", {
              class: "yjg-linkbtn",
              disabled: !selectedId.value || timeline.loading || !timeline.rows.length,
              onClick: locateLatest
            }, " 定位最新 ", 8, _hoisted_56)
          ])
        ]),
        createElementVNode("div", {
          ref_key: "timelineBody",
          ref: timelineBody,
          class: "yjg-col__body"
        }, [
          createElementVNode("div", _hoisted_57, [
            createElementVNode("div", _hoisted_58, [
              createElementVNode("b", null, toDisplayString(detail.value ? detail.value.scoredCnt : '—'), 1),
              _cache[23] || (_cache[23] = createElementVNode("span", null, "已评份数", -1))
            ]),
            createElementVNode("div", _hoisted_59, [
              createElementVNode("b", null, toDisplayString(detail.value ? (detail.value.lastScoreTime || '—') : '—'), 1),
              _cache[24] || (_cache[24] = createElementVNode("span", null, "最近评分时间", -1))
            ])
          ]),
          (timeline.loading)
            ? (openBlock(), createElementBlock("div", _hoisted_60, [
                (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "yjg-skel__node"
                  })
                }), 64))
              ]))
            : (timeline.error)
              ? (openBlock(), createElementBlock("div", _hoisted_61, [
                  createElementVNode("span", null, toDisplayString(timeline.error), 1),
                  createElementVNode("button", {
                    class: "yjg-btn yjg-btn--ghost",
                    onClick: reloadTimeline
                  }, "重试")
                ]))
              : (!timeline.rows.length)
                ? (openBlock(), createElementBlock("div", _hoisted_62, [
                    _cache[25] || (_cache[25] = createElementVNode("span", null, "该任务还没有评分记录", -1)),
                    createElementVNode("button", {
                      class: "yjg-btn yjg-btn--ghost",
                      onClick: reloadTimeline
                    }, "刷新")
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_63, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(timeline.rows, (node, idx) => {
                      return (openBlock(), createElementBlock("div", {
                        key: node.scoreId,
                        class: normalizeClass(["yjg-node", { 'is-latest': idx === 0 && timeline.page === 1, 'is-active': node.scoreId === activeScoreId.value, 'is-flash': node.scoreId === flashScoreId.value }]),
                        title: '评分 ' + node.scoreValue + ' 分 · ' + node.scoreTime,
                        onClick: $event => (activeScoreId.value = node.scoreId)
                      }, [
                        _cache[26] || (_cache[26] = createElementVNode("span", { class: "yjg-node__dot" }, null, -1)),
                        createElementVNode("div", _hoisted_65, [
                          createElementVNode("div", _hoisted_66, [
                            createElementVNode("span", _hoisted_67, toDisplayString(node.scoreTime), 1),
                            createElementVNode("span", _hoisted_68, "第 " + toDisplayString(node.scoreRound || 1) + " 轮", 1),
                            (idx === 0 && timeline.page === 1)
                              ? (openBlock(), createElementBlock("span", _hoisted_69, "最新"))
                              : createCommentVNode("", true)
                          ]),
                          createElementVNode("div", _hoisted_70, [
                            createElementVNode("span", _hoisted_71, "第 " + toDisplayString(node.questionNo || '—') + " 题", 1),
                            createElementVNode("span", _hoisted_72, toDisplayString(node.scoreValue) + " 分", 1)
                          ]),
                          createElementVNode("div", _hoisted_73, "评分人 " + toDisplayString(node.markerName) + " · 明细 " + toDisplayString(node.detailId), 1)
                        ])
                      ], 10, _hoisted_64))
                    }), 128))
                  ]))
        ], 512),
        createElementVNode("div", _hoisted_74, [
          createVNode(_component_el_pagination, {
            small: "",
            layout: "prev, pager, next",
            total: timeline.total,
            "page-size": timeline.perPage,
            "current-page": timeline.page,
            onCurrentChange: onTimelinePage
          }, null, 8, ["total", "page-size", "current-page"]),
          createElementVNode("button", {
            class: "yjg-btn yjg-btn--cta",
            disabled: !selectedId.value,
            title: "成绩核定台账（跨页入口）",
            onClick: openVerify
          }, " 成绩核定 ", 8, _hoisted_75)
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: claimDlg.open,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((claimDlg.open) = $event)),
      title: "确认领取阅卷任务",
      width: "480px",
      "align-center": "",
      "append-to-body": "",
      class: "yjg-dlg",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--ghost",
          onClick: _cache[6] || (_cache[6] = $event => (claimDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--primary",
          disabled: claimDlg.submitting,
          onClick: confirmClaim
        }, toDisplayString(claimDlg.submitting ? '领取中…' : '确认领取'), 9, _hoisted_76)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "任务" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(claimDlg.task ? claimDlg.task.taskName : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "任务量" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(claimDlg.task ? claimDlg.task.taskCount : 0) + " 份", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "当前状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(claimDlg.task ? claimDlg.task.statusName : '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[27] || (_cache[27] = createElementVNode("p", { class: "yjg-dlg__tip" }, "领取后任务状态变为「阅卷中」并记录本次分配时间；不会新增任务，重复点击不再改动。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: verifyDlg.open,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((verifyDlg.open) = $event)),
      title: "成绩核定",
      width: "520px",
      "align-center": "",
      "append-to-body": "",
      class: "yjg-dlg"
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--ghost",
          disabled: verifyDlg.loading,
          onClick: recheckVerify
        }, toDisplayString(verifyDlg.loading ? '检测中…' : '重新检测'), 9, _hoisted_79),
        createElementVNode("button", {
          class: "yjg-btn yjg-btn--primary",
          onClick: _cache[8] || (_cache[8] = $event => (verifyDlg.open = false))
        }, "关闭")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "当前考试" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.value ? detail.value.examName : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "目标页面" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(verifyDlg.pageCode), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "目标路由" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(verifyDlg.routePath), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "发布状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(verifyDlg.publishedCount > 0 ? '已发布' : '未发布'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "携带参数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(verifyDlg.params), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        (verifyDlg.publishedCount <= 0)
          ? (openBlock(), createElementBlock("p", _hoisted_77, " 成绩核定台账尚未发布，已按占位模态兜底：目标页发布后本按钮将带当前考试参数直接打开该页，不再出现本提示。 "))
          : (openBlock(), createElementBlock("p", _hoisted_78, "目标页已发布，正在按当前考试参数打开成绩核定台账。"))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: formDlg.open,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((formDlg.open) = $event)),
      title: "阅卷任务台账",
      width: "80%",
      "align-center": "",
      "append-to-body": "",
      "destroy-on-close": "",
      class: "yjg-dlg"
    }, {
      default: withCtx(() => [
        _cache[28] || (_cache[28] = createElementVNode("p", { class: "yjg-dlg__tip" }, "任务台账以平台生成的列表页只读渲染；新增/修改/删除仍在台账完成，本页不手写 CRUD。", -1)),
        (formDlg.open)
          ? (openBlock(), createBlock(_component_dynamic_renderer, {
              key: 0,
              path: formDlg.path,
              mode: formDlg.mode,
              id: formDlg.id,
              onSuccess: onTaskListSuccess
            }, null, 8, ["path", "mode", "id"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-1267f71b"]]);

export { Page, Page as default };
