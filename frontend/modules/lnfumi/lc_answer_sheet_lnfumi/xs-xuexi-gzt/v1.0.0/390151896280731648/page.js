const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createTextVNode, toDisplayString, createCommentVNode, createVNode, withKeys, withCtx, Fragment, renderList, normalizeClass, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "xxw-page",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "xxw-toolbar" };
const _hoisted_3 = { class: "xxw-ident" };
const _hoisted_4 = { class: "xxw-ident__body" };
const _hoisted_5 = { class: "xxw-ident__name" };
const _hoisted_6 = {
  key: 0,
  class: "xxw-preview"
};
const _hoisted_7 = { class: "xxw-ident__sub" };
const _hoisted_8 = { class: "xxw-toolbar__right" };
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "xxw-kpi" };
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "xxw-kpi__label" };
const _hoisted_13 = { class: "xxw-kpi__num" };
const _hoisted_14 = { class: "xxw-kpi__hint" };
const _hoisted_15 = { class: "xxw-batch" };
const _hoisted_16 = { class: "xxw-batch__info" };
const _hoisted_17 = { key: 0 };
const _hoisted_18 = { class: "xxw-batch__ops" };
const _hoisted_19 = ["disabled"];
const _hoisted_20 = ["disabled"];
const _hoisted_21 = ["disabled"];
const _hoisted_22 = {
  key: 0,
  class: "xxw-state xxw-loading"
};
const _hoisted_23 = {
  key: 1,
  class: "xxw-state xxw-state--error"
};
const _hoisted_24 = {
  key: 2,
  class: "xxw-state xxw-state--empty"
};
const _hoisted_25 = { class: "xxw-card__head" };
const _hoisted_26 = ["title"];
const _hoisted_27 = ["onClick"];
const _hoisted_28 = { class: "xxw-card__meta" };
const _hoisted_29 = { class: "xxw-meta__time" };
const _hoisted_30 = { class: "xxw-card__metrics" };
const _hoisted_31 = { class: "xxw-metric" };
const _hoisted_32 = { class: "xxw-metric__num" };
const _hoisted_33 = { class: "xxw-metric" };
const _hoisted_34 = { class: "xxw-metric__num" };
const _hoisted_35 = { class: "xxw-metric xxw-metric--total" };
const _hoisted_36 = { class: "xxw-metric__num" };
const _hoisted_37 = { class: "xxw-metric xxw-metric--soft" };
const _hoisted_38 = { class: "xxw-metric__num" };
const _hoisted_39 = { class: "xxw-countdown__cap" };
const _hoisted_40 = { class: "xxw-countdown__num" };
const _hoisted_41 = {
  key: 0,
  class: "xxw-countdown__sub"
};
const _hoisted_42 = { class: "xxw-card__actions" };
const _hoisted_43 = ["disabled", "onClick"];
const _hoisted_44 = ["onClick"];
const _hoisted_45 = ["onClick"];
const _hoisted_46 = {
  key: 3,
  class: "xxw-card__hint"
};
const _hoisted_47 = {
  key: 0,
  class: "xxw-anomaly"
};
const _hoisted_48 = {
  key: 0,
  class: "xxw-anomaly__state"
};
const _hoisted_49 = {
  key: 1,
  class: "xxw-anomaly__state xxw-anomaly__state--error"
};
const _hoisted_50 = ["onClick"];
const _hoisted_51 = {
  key: 2,
  class: "xxw-anomaly__state"
};
const _hoisted_52 = {
  key: 3,
  class: "xxw-anomaly__list"
};
const _hoisted_53 = { class: "xxw-anomaly__time" };
const _hoisted_54 = { class: "xxw-anomaly__type" };
const _hoisted_55 = { class: "xxw-anomaly__device" };
const _hoisted_56 = {
  key: 0,
  class: "xxw-anomaly__ip"
};
const _hoisted_57 = { class: "xxw-foot" };
const _hoisted_58 = { class: "xxw-foot__sum" };
const _hoisted_59 = { class: "xxw-dialog__tip" };
const TABLE = 'lc_answer_sheet_lnfumi';
const VIEW_KEY = 'xs-xuexi-gzt:view';
const PAGE_SIZE = 8;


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

const TABS = ['全部', '作答中', '已交卷', '已批阅'];
const STATUS_CLASS = { 作答中: 'doing', 已交卷: 'done', 已批阅: 'marked' };
const STATUS_ICON = {
  作答中: 'fa-solid fa-spinner',
  已交卷: 'fa-solid fa-circle-check',
  已批阅: 'fa-solid fa-file-circle-check'
};
const SVC = {
  scope: '/api/lc/data-service/xs_xx_scope',
  cards: '/api/lc/data-service/xs_xx_cards',
  behavior: '/api/lc/data-service/xs_xx_behavior',
  stats: '/api/lc/data-service/xs_xx_stats'
};
const ANSWER_ROUTE = '/dynamic/' + TABLE + '/zx-dati';
const SHEET_ROUTE = '/dynamic/' + TABLE + '/wd-dajuan';
// zx-dati / wd-dajuan 尚未发布（05 子系统页面未上线）；发布后置 true 即真跳转
const router = useRouter();
const gridRef = ref(null);
const keyword = ref('');
const activeStatus = ref('全部');
const nowTs = ref(Date.now());
const loading = ref(false);
const refreshing = ref(false);
const seq = ref(0);
const selectedIds = ref([]);
const expanded = reactive({});
const behaviors = reactive({});
let timer = null;

const scope = reactive({ loginName: '', userId: '', nickName: '', previewMode: 0, sheetTotal: 0, screenTotal: 0, dataTime: '', error: '' });
const cards = reactive({ rows: [], total: 0, page: 1, perPage: PAGE_SIZE, loading: false, error: '' });
const stats = reactive({ rows: [], loaded: false, error: '' });
const jump = reactive({ open: false, title: '', targetPage: '', route: '', sheetId: '', tip: '' });

const checkAll = computed({
  get: () => cards.rows.length > 0 && selectedIds.value.length === cards.rows.length,
  set: () => {}
});
const anyExpanded = computed(() => cards.rows.some((row) => expanded[row.sheetId]));
computed(() => scope.previewMode === 1);

const kpiCards = computed(() => {
  const countOfStatus = (name) => countOf(name);
  const screenTotal = stats.rows.reduce((sum, row) => sum + (Number(row.screenCnt) || 0), 0);
  return [
    { key: 'doing', label: '作答中', value: countOfStatus('作答中'), hint: '优先处理', cls: 'doing', tab: '作答中' },
    { key: 'done', label: '已交卷', value: countOfStatus('已交卷'), hint: '待回看', cls: 'done', tab: '已交卷' },
    { key: 'marked', label: '已批阅', value: countOfStatus('已批阅'), hint: '可看得分', cls: 'marked', tab: '已批阅' },
    { key: 'screen', label: '切屏留痕', value: screenTotal, hint: '本人异常合计', cls: 'warn', tab: '' }
  ];
});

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

function countOf(name) {
  if (name === '全部') return stats.loaded ? stats.rows.reduce((sum, row) => sum + (Number(row.cnt) || 0), 0) : 0;
  const hit = stats.rows.find((row) => row.statusName === name);
  return hit ? Number(hit.cnt) || 0 : 0;
}

function statusClass(name) {
  return STATUS_CLASS[name] || 'marked';
}

function statusIcon(name) {
  return STATUS_ICON[name] || 'fa-solid fa-circle-info';
}

function fmtScore(value) {
  if (value == null || value === '') return '待评';
  const num = Number(value);
  if (!Number.isFinite(num)) return '待评';
  return num % 1 === 0 ? String(num) : num.toFixed(1);
}

function parseTime(text) {
  if (!text) return 0;
  const ts = new Date(String(text).replace(/-/g, '/')).getTime();
  return Number.isFinite(ts) ? ts : 0;
}

function pad2(value) {
  return String(value).padStart(2, '0');
}

function spanText(ms) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const day = Math.floor(total / 86400);
  const hour = Math.floor((total % 86400) / 3600);
  const minute = Math.floor((total % 3600) / 60);
  const second = total % 60;
  if (day > 0) return day + ' 天 ' + pad2(hour) + ':' + pad2(minute) + ':' + pad2(second);
  return pad2(hour) + ':' + pad2(minute) + ':' + pad2(second);
}

function countdownOf(row) {
  const now = nowTs.value;
  if (row.statusName === '已交卷') {
    return { phase: 'closed', tone: 'done', caption: '已交卷', text: row.submitTime || '交卷时刻待补', sub: row.submitType || '' };
  }
  if (row.statusName === '已批阅') {
    return { phase: 'closed', tone: 'marked', caption: '已批阅', text: '总分 ' + fmtScore(row.totalScore), sub: row.submitTime ? '交卷 ' + row.submitTime : '' };
  }
  const start = parseTime(row.sessionStart || row.startTime);
  const end = parseTime(row.sessionEnd);
  if (!start) {
    return { phase: 'none', tone: 'none', caption: '时间待定', text: '场次时间待补', sub: '' };
  }
  if (now < start) {
    return { phase: 'before', tone: 'warn', caption: '距开考', text: spanText(start - now), sub: '到点后可开始作答' };
  }
  if (end && now > end) {
    return { phase: 'ended', tone: 'danger', caption: '已结束', text: '场次已结束', sub: '如已作答请等交卷结果' };
  }
  if (end) {
    return { phase: 'doing', tone: 'doing', caption: '作答中 · 剩余', text: spanText(end - now), sub: '已用时 ' + spanText(now - start) };
  }
  return { phase: 'doing', tone: 'doing', caption: '作答中', text: '已用时 ' + spanText(now - start), sub: '场次结束时间待补' };
}

function canResume(row) {
  if (row.statusName !== '作答中') return false;
  const phase = countdownOf(row).phase;
  return phase !== 'ended' && phase !== 'closed';
}

function resumeLabel(row) {
  const phase = countdownOf(row).phase;
  if (phase === 'before') return '未开始';
  if (phase === 'ended') return '已结束';
  return '继续作答';
}

function canReview(row) {
  return row.statusName === '已交卷' || row.statusName === '已批阅';
}

function behaviorOf(sheetId) {
  return behaviors[sheetId] || { loading: false, error: '', rows: [] };
}

async function loadScope() {
  scope.error = '';
  let loginName = '';
  try {
    const res = await request({ url: '/getInfo', method: 'get', headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
    const user = (res && (res.user || (res.data && res.data.user))) || {};
    loginName = user.userName || '';
  } catch (e) {
    loginName = '';
  }
  try {
    const data = toRows(await callService(SVC.scope, { loginName })).rows[0] || {};
    scope.loginName = data.loginName || loginName;
    scope.userId = data.userId || '';
    scope.nickName = data.nickName || '';
    scope.previewMode = Number(data.previewMode) || 0;
    scope.sheetTotal = Number(data.sheetTotal) || 0;
    scope.screenTotal = Number(data.screenTotal) || 0;
    scope.dataTime = data.dataTime || '';
  } catch (e) {
    scope.error = '本人身份取数失败：' + String(e.message || e);
  }
}

async function loadStats() {
  const myseq = seq.value;
  try {
    const data = toRows(await callService(SVC.stats, { userId: scope.userId }));
    if (myseq !== seq.value) return;
    stats.rows = data.rows;
    stats.loaded = true;
    stats.error = '';
  } catch (e) {
    if (myseq !== seq.value) return;
    stats.rows = [];
    stats.loaded = false;
    stats.error = String(e.message || e);
  }
}

async function loadCards(resetPage) {
  if (resetPage) cards.page = 1;
  loading.value = true;
  cards.loading = true;
  cards.error = '';
  const myseq = seq.value;
  try {
    const data = toRows(await callService(SVC.cards, {
      userId: scope.userId,
      statusName: activeStatus.value === '全部' ? '' : activeStatus.value,
      keyword: keyword.value.trim(),
      page: cards.page,
      perPage: cards.perPage
    }));
    if (myseq !== seq.value) return;
    cards.rows = data.rows;
    cards.total = data.total;
    const ids = new Set(data.rows.map((row) => row.sheetId));
    selectedIds.value = selectedIds.value.filter((id) => ids.has(id));
    Object.keys(expanded).forEach((key) => {
      if (!ids.has(key)) delete expanded[key];
    });
    await nextTick();
    restoreScroll();
  } catch (e) {
    if (myseq !== seq.value) return;
    cards.error = String(e.message || e);
  } finally {
    if (myseq === seq.value) {
      loading.value = false;
      cards.loading = false;
    }
  }
}

async function loadBehaviors(sheetId) {
  if (!behaviors[sheetId]) behaviors[sheetId] = { loading: false, error: '', rows: [] };
  const box = behaviors[sheetId];
  box.loading = true;
  box.error = '';
  try {
    const data = toRows(await callService(SVC.behavior, { sheetId: String(sheetId) }));
    box.rows = data.rows;
  } catch (e) {
    box.rows = [];
    box.error = String(e.message || e);
  } finally {
    box.loading = false;
  }
}

async function toggleAnomaly(row) {
  if (expanded[row.sheetId]) {
    delete expanded[row.sheetId];
    return;
  }
  expanded[row.sheetId] = true;
  const box = behaviors[row.sheetId];
  if (!box || (!box.rows.length && !box.error)) await loadBehaviors(row.sheetId);
}

function onKpiClick(item) {
  if (!item.tab) {
    expandSelected(true);
    return;
  }
  if (activeStatus.value !== item.tab) {
    activeStatus.value = item.tab;
    loadCards(true);
  }
}

function onStatusChange() {
  selectedIds.value = [];
  loadCards(true);
}

function applySearch() {
  loadCards(true);
}

function showAll() {
  keyword.value = '';
  activeStatus.value = '全部';
  loadCards(true);
}

function togglePick(sheetId, val) {
  if (val) {
    if (!selectedIds.value.includes(sheetId)) selectedIds.value = selectedIds.value.concat(sheetId);
  } else {
    selectedIds.value = selectedIds.value.filter((id) => id !== sheetId);
  }
}

function onCheckAll(val) {
  selectedIds.value = val ? cards.rows.map((row) => row.sheetId) : [];
}

function clearSelection() {
  selectedIds.value = [];
}

async function expandSelected(forceAll) {
  const targets = forceAll && !selectedIds.value.length
    ? cards.rows.filter((row) => row.screenCount > 0).map((row) => row.sheetId)
    : cards.rows.filter((row) => selectedIds.value.includes(row.sheetId) && row.screenCount > 0).map((row) => row.sheetId);
  if (!targets.length) {
    ElMessage.info('当前页没有可展开的异常答卷');
    return;
  }
  targets.forEach((id) => { expanded[id] = true; });
  await Promise.all(targets.map((id) => loadBehaviors(id)));
}

function collapseAll() {
  Object.keys(expanded).forEach((key) => delete expanded[key]);
}

function persistView() {
  const snapshot = {
    status: activeStatus.value,
    page: cards.page,
    keyword: keyword.value,
    scroll: gridRef.value ? gridRef.value.scrollTop : 0
  };
  try {
    window.sessionStorage.setItem(VIEW_KEY, JSON.stringify(snapshot));
  } catch (e) {
    /* 隐私模式下忽略，改由 query 兜底 */
  }
  try {
    router.replace({ path: router.currentRoute.value.path, query: { status: snapshot.status, page: String(snapshot.page) } });
  } catch (e) {
    /* 路由不可用时不影响跳转 */
  }
}

function restoreScroll() {
  try {
    const raw = window.sessionStorage.getItem(VIEW_KEY);
    if (!raw || !gridRef.value) return;
    const snapshot = JSON.parse(raw);
    if (snapshot && typeof snapshot.scroll === 'number') gridRef.value.scrollTop = snapshot.scroll;
  } catch (e) {
    /* 忽略损坏快照 */
  }
}

function openJump(row, title, targetPage, route) {
  persistView();
  jump.title = title;
  jump.targetPage = targetPage;
  jump.route = route;
  jump.sheetId = row.sheetId;
  jump.tip = '目标页面 ' + targetPage + ' 尚未发布（ANSWER_READY/SHEET_READY=false）。发布后此按钮直接带 sheet_id 跳转，当前可先复制链接联调。';
  jump.open = true;
}

function goAnswer(row) {
  if (countdownOf(row).phase === 'before' || countdownOf(row).phase === 'ended') return;
  openJump(row, '作答入口（占位）', 'zx-dati', ANSWER_ROUTE);
}

function goReview(row) {
  openJump(row, '答卷回看（占位）', 'wd-dajuan', SHEET_ROUTE);
}

async function copyJump() {
  const url = window.location.origin + jump.route + '?sheet_id=' + encodeURIComponent(jump.sheetId);
  try {
    await navigator.clipboard.writeText(url);
    ElMessage.success('链接已复制');
  } catch (e) {
    ElMessage.warning('复制不可用，可手动选中链接：' + url);
  }
}

async function refreshAll() {
  refreshing.value = true;
  seq.value += 1;
  try {
    await loadScope();
    await loadStats();
    await loadCards(true);
  } finally {
    refreshing.value = false;
  }
}

onMounted(async () => {
  const query = router.currentRoute.value.query || {};
  const saved = (() => {
    try {
      return JSON.parse(window.sessionStorage.getItem(VIEW_KEY) || 'null');
    } catch (e) {
      return null;
    }
  })();
  const statusFromQuery = typeof query.status === 'string' ? query.status : '';
  activeStatus.value = TABS.includes(statusFromQuery) ? statusFromQuery : (saved && TABS.includes(saved.status) ? saved.status : '全部');
  cards.page = Number(query.page) || (saved && saved.page) || 1;
  if (saved && saved.keyword) keyword.value = saved.keyword;
  await loadScope();
  await loadStats();
  await loadCards(false);
  timer = window.setInterval(() => { nowTs.value = Date.now(); }, 1000);
});

onBeforeUnmount(() => {
  if (timer) window.clearInterval(timer);
  try {
    const raw = window.sessionStorage.getItem(VIEW_KEY);
    const snapshot = raw ? JSON.parse(raw) : {};
    snapshot.scroll = gridRef.value ? gridRef.value.scrollTop : 0;
    window.sessionStorage.setItem(VIEW_KEY, JSON.stringify(snapshot));
  } catch (e) {
    /* 忽略 */
  }
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_checkbox = resolveComponent("el-checkbox");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[8] || (_cache[8] = createElementVNode("span", { class: "xxw-ident__avatar" }, [
          createElementVNode("i", { class: "fa-solid fa-user-graduate" })
        ], -1)),
        createElementVNode("div", _hoisted_4, [
          createElementVNode("div", _hoisted_5, [
            createTextVNode(toDisplayString(scope.nickName || '账号待识别') + " ", 1),
            (scope.previewMode === 1)
              ? (openBlock(), createElementBlock("span", _hoisted_6, "未绑定学号·预览模式"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_7, "本人答卷 " + toDisplayString(scope.sheetTotal) + " 份 · 数据截至 " + toDisplayString(scope.dataTime || '取数中'), 1)
        ])
      ]),
      createElementVNode("div", _hoisted_8, [
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
          class: "xxw-search",
          placeholder: "搜索答卷名称",
          clearable: "",
          onKeyup: withKeys(applySearch, ["enter"]),
          onClear: applySearch
        }, {
          prefix: withCtx(() => [...(_cache[9] || (_cache[9] = [
            createElementVNode("i", { class: "fa-solid fa-magnifying-glass" }, null, -1)
          ]))]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("button", {
          class: "xxw-btn xxw-btn--ghost",
          disabled: loading.value,
          onClick: refreshAll
        }, [...(_cache[10] || (_cache[10] = [
          createElementVNode("i", { class: "fa-solid fa-rotate" }, null, -1),
          createTextVNode(" 刷新 ", -1)
        ]))], 8, _hoisted_9)
      ])
    ]),
    createElementVNode("section", _hoisted_10, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpiCards.value, (item) => {
        return (openBlock(), createElementBlock("button", {
          key: item.key,
          type: "button",
          class: normalizeClass(["xxw-kpi__card", 'is-' + item.cls]),
          onClick: $event => (onKpiClick(item))
        }, [
          _cache[11] || (_cache[11] = createElementVNode("span", { class: "xxw-kpi__dot" }, null, -1)),
          createElementVNode("span", _hoisted_12, toDisplayString(item.label), 1),
          createElementVNode("span", _hoisted_13, toDisplayString(item.value), 1),
          createElementVNode("span", _hoisted_14, toDisplayString(item.hint), 1)
        ], 10, _hoisted_11))
      }), 128))
    ]),
    createVNode(_component_el_tabs, {
      modelValue: activeStatus.value,
      "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeStatus).value = $event)),
      class: "xxw-tabs",
      onTabChange: onStatusChange
    }, {
      default: withCtx(() => [
        (openBlock(), createElementBlock(Fragment, null, renderList(TABS, (tab) => {
          return createVNode(_component_el_tab_pane, {
            key: tab,
            label: tab + ' ' + countOf(tab),
            name: tab
          }, null, 8, ["label", "name"])
        }), 64))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createElementVNode("div", _hoisted_15, [
      createElementVNode("span", _hoisted_16, [
        createTextVNode(" 当前页 " + toDisplayString(cards.rows.length) + " 张 · 已选 " + toDisplayString(selectedIds.value.length) + " 张 ", 1),
        (cards.total > cards.rows.length)
          ? (openBlock(), createElementBlock("span", _hoisted_17, "· 共 " + toDisplayString(cards.total) + " 张", 1))
          : createCommentVNode("", true)
      ]),
      createElementVNode("div", _hoisted_18, [
        createVNode(_component_el_checkbox, {
          modelValue: checkAll.value,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((checkAll).value = $event)),
          disabled: !cards.rows.length,
          onChange: onCheckAll
        }, {
          default: withCtx(() => [...(_cache[12] || (_cache[12] = [
            createTextVNode("全选当前页", -1)
          ]))]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createElementVNode("button", {
          class: "xxw-btn xxw-btn--ghost",
          disabled: !cards.rows.length,
          onClick: expandSelected
        }, [...(_cache[13] || (_cache[13] = [
          createElementVNode("i", { class: "fa-solid fa-triangle-exclamation" }, null, -1),
          createTextVNode(" 批量展开异常 ", -1)
        ]))], 8, _hoisted_19),
        createElementVNode("button", {
          class: "xxw-btn xxw-btn--ghost",
          disabled: !anyExpanded.value,
          onClick: collapseAll
        }, "收起全部", 8, _hoisted_20),
        createElementVNode("button", {
          class: "xxw-btn xxw-btn--ghost",
          disabled: !selectedIds.value.length,
          onClick: clearSelection
        }, "清除选择", 8, _hoisted_21)
      ])
    ]),
    createElementVNode("div", {
      ref_key: "gridRef",
      ref: gridRef,
      class: "xxw-grid"
    }, [
      (loading.value && !cards.rows.length)
        ? (openBlock(), createElementBlock("div", _hoisted_22, [...(_cache[14] || (_cache[14] = [
            createElementVNode("i", { class: "fa-solid fa-spinner fa-spin" }, null, -1),
            createTextVNode(" 正在加载本人答卷… ", -1)
          ]))]))
        : (cards.error)
          ? (openBlock(), createElementBlock("div", _hoisted_23, [
              createTextVNode(" 取数失败：" + toDisplayString(cards.error) + " ", 1),
              createElementVNode("button", {
                class: "xxw-btn xxw-btn--link",
                onClick: _cache[3] || (_cache[3] = $event => (loadCards(true)))
              }, "重试")
            ]))
          : (!cards.rows.length)
            ? (openBlock(), createElementBlock("div", _hoisted_24, [
                createTextVNode(toDisplayString(keyword.value ? '该关键字下暂无答卷' : (activeStatus.value === '全部' ? '本人名下暂无答卷' : '该状态下暂无答卷')) + " ", 1),
                (keyword.value || activeStatus.value !== '全部')
                  ? (openBlock(), createElementBlock("button", {
                      key: 0,
                      class: "xxw-btn xxw-btn--link",
                      onClick: showAll
                    }, "看全部"))
                  : createCommentVNode("", true)
              ]))
            : createCommentVNode("", true),
      (openBlock(true), createElementBlock(Fragment, null, renderList(cards.rows, (row) => {
        return (openBlock(), createElementBlock("article", {
          key: row.sheetId,
          class: normalizeClass(["xxw-card", ['is-' + statusClass(row.statusName), selectedIds.value.includes(row.sheetId) ? 'is-picked' : '']])
        }, [
          createElementVNode("header", _hoisted_25, [
            createVNode(_component_el_checkbox, {
              "model-value": selectedIds.value.includes(row.sheetId),
              class: "xxw-card__check",
              onChange: (val) => togglePick(row.sheetId, val)
            }, null, 8, ["model-value", "onChange"]),
            createElementVNode("span", {
              class: normalizeClass(["xxw-tag", 'xxw-tag--' + statusClass(row.statusName)])
            }, [
              createElementVNode("i", {
                class: normalizeClass(statusIcon(row.statusName))
              }, null, 2),
              createTextVNode(toDisplayString(row.statusName), 1)
            ], 2),
            createElementVNode("h3", {
              class: "xxw-card__title",
              title: row.sheetName
            }, toDisplayString(row.sheetName), 9, _hoisted_26),
            (row.screenCount > 0)
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: normalizeClass(["xxw-badge", { 'is-open': expanded[row.sheetId] }]),
                  onClick: $event => (toggleAnomaly(row))
                }, [
                  _cache[15] || (_cache[15] = createElementVNode("i", { class: "fa-solid fa-triangle-exclamation" }, null, -1)),
                  createTextVNode(" " + toDisplayString(row.screenCount), 1)
                ], 10, _hoisted_27))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_28, [
            createElementVNode("span", null, [
              _cache[16] || (_cache[16] = createElementVNode("i", { class: "fa-solid fa-file-pen" }, null, -1)),
              createTextVNode(" " + toDisplayString(row.examName), 1)
            ]),
            createElementVNode("span", null, [
              _cache[17] || (_cache[17] = createElementVNode("i", { class: "fa-solid fa-clock" }, null, -1)),
              createTextVNode(" " + toDisplayString(row.sessionName || '场次待补'), 1)
            ]),
            createElementVNode("span", _hoisted_29, [
              createTextVNode(" 开始 " + toDisplayString(row.startTime || '时间待定') + " ", 1),
              (row.submitTime)
                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    createTextVNode(" · 交卷 " + toDisplayString(row.submitTime), 1)
                  ], 64))
                : createCommentVNode("", true)
            ])
          ]),
          createElementVNode("div", _hoisted_30, [
            createElementVNode("div", _hoisted_31, [
              _cache[18] || (_cache[18] = createElementVNode("span", { class: "xxw-metric__label" }, "客观分", -1)),
              createElementVNode("span", _hoisted_32, toDisplayString(fmtScore(row.objectiveScore)), 1)
            ]),
            createElementVNode("div", _hoisted_33, [
              _cache[19] || (_cache[19] = createElementVNode("span", { class: "xxw-metric__label" }, "主观分", -1)),
              createElementVNode("span", _hoisted_34, toDisplayString(fmtScore(row.subjectiveScore)), 1)
            ]),
            createElementVNode("div", _hoisted_35, [
              _cache[20] || (_cache[20] = createElementVNode("span", { class: "xxw-metric__label" }, "总分", -1)),
              createElementVNode("span", _hoisted_36, toDisplayString(fmtScore(row.totalScore)), 1)
            ]),
            createElementVNode("div", _hoisted_37, [
              _cache[21] || (_cache[21] = createElementVNode("span", { class: "xxw-metric__label" }, "明细", -1)),
              createElementVNode("span", _hoisted_38, toDisplayString(row.detailCount) + " 题", 1)
            ])
          ]),
          createElementVNode("div", {
            class: normalizeClass(["xxw-countdown", 'is-' + countdownOf(row).tone])
          }, [
            createElementVNode("span", _hoisted_39, toDisplayString(countdownOf(row).caption), 1),
            createElementVNode("span", _hoisted_40, toDisplayString(countdownOf(row).text), 1),
            (countdownOf(row).sub)
              ? (openBlock(), createElementBlock("span", _hoisted_41, toDisplayString(countdownOf(row).sub), 1))
              : createCommentVNode("", true)
          ], 2),
          createElementVNode("footer", _hoisted_42, [
            (canResume(row))
              ? (openBlock(), createElementBlock("button", {
                  key: 0,
                  type: "button",
                  class: "xxw-btn xxw-btn--primary",
                  disabled: countdownOf(row).phase === 'before' || countdownOf(row).phase === 'ended',
                  onClick: $event => (goAnswer(row))
                }, toDisplayString(resumeLabel(row)), 9, _hoisted_43))
              : createCommentVNode("", true),
            (canReview(row))
              ? (openBlock(), createElementBlock("button", {
                  key: 1,
                  type: "button",
                  class: "xxw-btn xxw-btn--primary",
                  onClick: $event => (goReview(row))
                }, [...(_cache[22] || (_cache[22] = [
                  createElementVNode("i", { class: "fa-solid fa-eye" }, null, -1),
                  createTextVNode(" 查看答卷 ", -1)
                ]))], 8, _hoisted_44))
              : createCommentVNode("", true),
            (row.screenCount > 0)
              ? (openBlock(), createElementBlock("button", {
                  key: 2,
                  type: "button",
                  class: "xxw-btn xxw-btn--ghost",
                  onClick: $event => (toggleAnomaly(row))
                }, toDisplayString(expanded[row.sheetId] ? '收起异常' : '展开异常'), 9, _hoisted_45))
              : createCommentVNode("", true),
            (row.submitType)
              ? (openBlock(), createElementBlock("span", _hoisted_46, "交卷方式：" + toDisplayString(row.submitType), 1))
              : createCommentVNode("", true)
          ]),
          (expanded[row.sheetId])
            ? (openBlock(), createElementBlock("div", _hoisted_47, [
                _cache[24] || (_cache[24] = createElementVNode("div", { class: "xxw-anomaly__head" }, "最近切屏留痕（最多 3 条，只读）", -1)),
                (behaviorOf(row.sheetId).loading)
                  ? (openBlock(), createElementBlock("div", _hoisted_48, "加载中…"))
                  : (behaviorOf(row.sheetId).error)
                    ? (openBlock(), createElementBlock("div", _hoisted_49, [
                        _cache[23] || (_cache[23] = createTextVNode(" 留痕取数失败 ", -1)),
                        createElementVNode("button", {
                          class: "xxw-btn xxw-btn--link",
                          onClick: $event => (loadBehaviors(row.sheetId))
                        }, "重试", 8, _hoisted_50)
                      ]))
                    : (!behaviorOf(row.sheetId).rows.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_51, "该答卷暂无切屏留痕"))
                      : (openBlock(), createElementBlock("ul", _hoisted_52, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(behaviorOf(row.sheetId).rows, (item) => {
                            return (openBlock(), createElementBlock("li", {
                              key: item.behaviorId
                            }, [
                              createElementVNode("span", _hoisted_53, toDisplayString(item.occurTime), 1),
                              createElementVNode("span", _hoisted_54, toDisplayString(item.behaviorTypeName), 1),
                              createElementVNode("span", _hoisted_55, toDisplayString(item.deviceInfo), 1),
                              (item.ipAddr)
                                ? (openBlock(), createElementBlock("span", _hoisted_56, toDisplayString(item.ipAddr), 1))
                                : createCommentVNode("", true)
                            ]))
                          }), 128))
                        ]))
              ]))
            : createCommentVNode("", true)
        ], 2))
      }), 128))
    ], 512),
    createElementVNode("div", _hoisted_57, [
      createElementVNode("span", _hoisted_58, "共 " + toDisplayString(cards.total) + " 张答卷 · 每页 " + toDisplayString(cards.perPage) + " 张", 1),
      createVNode(_component_el_pagination, {
        "current-page": cards.page,
        "onUpdate:currentPage": _cache[4] || (_cache[4] = $event => ((cards.page) = $event)),
        "page-size": cards.perPage,
        total: cards.total,
        layout: "prev, pager, next",
        background: "",
        onCurrentChange: _cache[5] || (_cache[5] = $event => (loadCards(false)))
      }, null, 8, ["current-page", "page-size", "total"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: jump.open,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((jump.open) = $event)),
      title: jump.title,
      width: "620px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "xxw-btn xxw-btn--ghost",
          onClick: _cache[6] || (_cache[6] = $event => (jump.open = false))
        }, "关闭"),
        createElementVNode("button", {
          class: "xxw-btn xxw-btn--primary",
          onClick: copyJump
        }, "复制链接")
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "目标页面" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(jump.targetPage), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "路由" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(jump.route), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "答卷标识" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(jump.sheetId), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "发布状态" }, {
              default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                createTextVNode("目标页尚未发布，先按路由占位", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }),
        createElementVNode("p", _hoisted_59, toDisplayString(jump.tip), 1)
      ]),
      _: 1
    }, 8, ["modelValue", "title"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d012e37e"]]);

export { Page, Page as default };
