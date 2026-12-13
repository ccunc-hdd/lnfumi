const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, createVNode, withCtx, renderList, createBlock, toDisplayString, normalizeStyle, normalizeClass, createTextVNode, createCommentVNode  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "kss-page",
  "data-page-archetype": "A9"
};
const _hoisted_2 = { class: "kss-bar" };
const _hoisted_3 = { class: "kss-bar__who" };
const _hoisted_4 = { class: "kss-bar__no" };
const _hoisted_5 = { class: "kss-bar__name" };
const _hoisted_6 = { class: "kss-chips" };
const _hoisted_7 = ["title", "onClick"];
const _hoisted_8 = { class: "kss-chip__num" };
const _hoisted_9 = { class: "kss-chip__num" };
const _hoisted_10 = { class: "kss-bar__meta" };
const _hoisted_11 = { class: "kss-bar__time" };
const _hoisted_12 = ["disabled"];
const _hoisted_13 = ["disabled"];
const _hoisted_14 = { class: "kss-main" };
const _hoisted_15 = { class: "kss-current" };
const _hoisted_16 = { class: "kss-current__head" };
const _hoisted_17 = {
  key: 1,
  class: "kss-tag kss-tag--idle"
};
const _hoisted_18 = { class: "kss-current__tip" };
const _hoisted_19 = {
  key: 0,
  class: "kss-current__body"
};
const _hoisted_20 = { class: "kss-current__main" };
const _hoisted_21 = { class: "kss-current__session" };
const _hoisted_22 = { class: "kss-current__line" };
const _hoisted_23 = { class: "kss-current__side" };
const _hoisted_24 = { class: "kss-current__cd" };
const _hoisted_25 = { class: "kss-current__reason" };
const _hoisted_26 = { class: "kss-current__cdcap" };
const _hoisted_27 = { class: "kss-current__cd kss-current__cd--sm" };
const _hoisted_28 = {
  key: 1,
  class: "kss-current__skel"
};
const _hoisted_29 = {
  key: 2,
  class: "kss-current__empty"
};
const _hoisted_30 = { class: "kss-wall" };
const _hoisted_31 = { class: "kss-wall__head" };
const _hoisted_32 = { class: "kss-wall__sub" };
const _hoisted_33 = { class: "kss-wall__total" };
const _hoisted_34 = { class: "kss-wall__body" };
const _hoisted_35 = {
  key: 0,
  class: "kss-mask"
};
const _hoisted_36 = {
  key: 1,
  class: "kss-mask kss-state kss-state--error"
};
const _hoisted_37 = {
  key: 2,
  class: "kss-state kss-state--empty"
};
const _hoisted_38 = { class: "kss-state__title" };
const _hoisted_39 = { class: "kss-state__sub" };
const _hoisted_40 = ["onClick"];
const _hoisted_41 = { class: "kss-node__head" };
const _hoisted_42 = { class: "kss-node__exam" };
const _hoisted_43 = { class: "kss-node__code" };
const _hoisted_44 = { class: "kss-node__session" };
const _hoisted_45 = { class: "kss-node__meta" };
const _hoisted_46 = { class: "kss-events" };
const _hoisted_47 = { class: "kss-event__time" };
const _hoisted_48 = { class: "kss-event__time" };
const _hoisted_49 = {
  key: 0,
  class: "kss-event__used"
};
const _hoisted_50 = {
  key: 0,
  class: "kss-node__absent"
};
const _hoisted_51 = { class: "kss-node__more" };
const _hoisted_52 = { class: "kss-pager" };
const _hoisted_53 = { class: "kss-side" };
const _hoisted_54 = { class: "kss-detail" };
const _hoisted_55 = { class: "kss-detail__head" };
const _hoisted_56 = { class: "kss-detail__sub" };
const _hoisted_57 = {
  key: 0,
  class: "kss-detail__body"
};
const _hoisted_58 = { class: "kss-detail__foot" };
const _hoisted_59 = { class: "kss-detail__who" };
const _hoisted_60 = {
  key: 1,
  class: "kss-detail__empty"
};
const _hoisted_61 = {
  key: 2,
  class: "kss-state kss-state--error kss-state--inline"
};
const _hoisted_62 = { class: "kss-counts" };
const _hoisted_63 = { class: "kss-counts__head" };
const _hoisted_64 = { class: "kss-counts__sum" };
const _hoisted_65 = { class: "kss-counts__body" };
const _hoisted_66 = {
  key: 0,
  class: "kss-state kss-state--error kss-state--inline"
};
const _hoisted_67 = ["onClick"];
const _hoisted_68 = { class: "kss-count__name" };
const _hoisted_69 = { class: "kss-count__num" };
const _hoisted_70 = { class: "kss-count__bar" };
const _hoisted_71 = { class: "kss-export" };
const _hoisted_72 = { class: "kss-export__cols" };
const _hoisted_73 = ["disabled"];
const _hoisted_74 = ["disabled"];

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
  scope: '/api/lc/data-service/ks_sy_scope',
  students: '/api/lc/data-service/ks_sy_students',
  counts: '/api/lc/data-service/ks_sy_counts',
  timeline: '/api/lc/data-service/ks_sy_timeline'
};

const STATUS_COLOR = {
  待入场: '#D98A1F',
  作答中: '#1B5FA8',
  已交卷: '#2E9E5B',
  缺考: '#C24B4B'
};
const EXPORT_COLUMNS = ['学号', '姓名', '考试', '场次', '状态', '入场', '交卷', '缺考原因'];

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

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
}

function statusColor(name) {
  return STATUS_COLOR[name] || '#7FB6E8';
}

function statusStyle(name) {
  const color = statusColor(name);
  return { color: color, borderColor: color + '55', background: color + '14' };
}

const bodyRef = ref(null);
const studentNo = ref('');
const statusId = ref('');
const selectedId = ref('');
const nowTs = ref(Date.now());
const refreshing = ref(false);
const exporting = ref(false);
const detailError = ref('');
const seq = ref(0);

const who = reactive({ loginName: '', matched: 0, matchedStudentNo: '', previewAllowed: 0, studentTotal: 0, dataTime: '', loaded: false, error: '' });
const students = reactive({ rows: [], loading: false, error: '' });
const counts = reactive({ rows: [], loading: false, error: '' });
const tl = reactive({ rows: [], total: 0, page: 1, perPage: 10, loading: false, error: '' });
const exportDlg = reactive({ open: false, rows: 0 });
const currentRow = ref(null);

let timer = null;

const isPreview = computed(() => who.matched === 0 && who.previewAllowed === 1);
const currentStudentName = computed(() => {
  const hit = students.rows.find((item) => item.studentNo === studentNo.value);
  if (hit) return hit.studentName;
  const row = tl.rows.find((item) => item.studentNo === studentNo.value);
  return row ? row.studentName : '';
});
const countTotal = computed(() => counts.rows.reduce((sum, row) => sum + num(row.cnt), 0));
const activeStatusName = computed(() => {
  const hit = counts.rows.find((item) => item.statusId === statusId.value);
  return hit ? hit.statusName : '';
});
const chips = computed(() =>
  counts.rows.map((row) => ({
    statusId: row.statusId,
    statusName: row.statusName,
    cnt: num(row.cnt),
    style: {
      color: statusColor(row.statusName),
      borderColor: statusColor(row.statusName) + '55',
      background: statusColor(row.statusName) + '12'
    }
  }))
);
const countBlocks = computed(() => {
  const total = countTotal.value || 1;
  return counts.rows.map((row) => ({
    statusId: row.statusId,
    statusName: row.statusName,
    cnt: num(row.cnt),
    color: statusColor(row.statusName),
    share: Math.round((num(row.cnt) / total) * 100)
  }));
});
const currentNode = computed(() => {
  if (currentRow.value) return currentRow.value;
  return tl.rows.length ? tl.rows[0] : null;
});
const countdown = computed(() => {
  const row = currentNode.value;
  if (!row) return { active: false, caption: '', text: '本页只读回放' };
  if (row.statusName !== '待入场') {
    if (row.statusName === '作答中') return { active: false, caption: '进行中', text: '作答中，交卷后回填时间' };
    if (row.statusName === '已交卷') return { active: false, caption: '已完成', text: row.minutesUsed != null && row.minutesUsed >= 0 ? '用时 ' + row.minutesUsed + ' 分钟' : '已交卷' };
    return { active: false, caption: '缺考', text: '未入场' };
  }
  const start = parseTime(row.sessionStart);
  if (!start) return { active: false, caption: '开考', text: '开考时间待定' };
  const diff = start - nowTs.value;
  if (diff <= 0) return { active: false, caption: '开考', text: '已到开考时间' };
  return { active: true, caption: '距开考', text: formatCountdown(diff) };
});
const currentTip = computed(() => {
  if (who.loaded && !studentNo.value) return '未取到本人学号，请联系教务绑定后再看';
  if (tl.loading) return '取数中';
  if (tl.error) return '取数失败，可点刷新重试';
  if (!currentNode.value) return '本人暂无考试记录';
  return '按场次时间排序的最后一条';
});
const wallSub = computed(() => (statusId.value ? '当前只看「' + activeStatusName.value + '」' : '按入场、交卷、场次开始时间升序'));
const selectedRow = computed(() => tl.rows.find((row) => row.candidateId === selectedId.value) || null);
const usedText = computed(() => {
  const row = selectedRow.value;
  if (!row) return '无';
  if (row.minutesUsed == null || row.minutesUsed < 0) return row.admitTime ? '未交卷' : '未入场';
  const minute = num(row.minutesUsed);
  return minute >= 60 ? Math.floor(minute / 60) + ' 小时 ' + (minute % 60) + ' 分钟' : minute + ' 分钟';
});
const exportColumns = computed(() => EXPORT_COLUMNS);

function parseTime(text) {
  if (!text) return 0;
  const value = String(text).replace(/-/g, '/');
  const ts = new Date(value).getTime();
  return Number.isFinite(ts) ? ts : 0;
}

function formatCountdown(diff) {
  const total = Math.max(0, Math.floor(diff / 1000));
  const day = Math.floor(total / 86400);
  const hour = Math.floor((total % 86400) / 3600);
  const minute = Math.floor((total % 3600) / 60);
  const second = total % 60;
  const pad = (v) => String(v).padStart(2, '0');
  return pad(day) + ' 天 ' + pad(hour) + ':' + pad(minute) + ':' + pad(second);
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
    const data = toRows(await callService(SVC.scope, { loginName: loginName })).rows[0] || {};
    who.matched = num(data.matched);
    who.matchedStudentNo = data.matchedStudentNo || '';
    who.previewAllowed = num(data.previewAllowed);
    who.studentTotal = num(data.studentTotal);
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
  counts.loading = true;
  counts.error = '';
  const myseq = seq.value;
  try {
    const data = toRows(await callService(SVC.counts, { studentNo: studentNo.value }));
    if (myseq !== seq.value) return;
    counts.rows = data.rows;
  } catch (e) {
    if (myseq !== seq.value) return;
    counts.error = '四态计数取数失败：' + String(e.message || e);
  } finally {
    counts.loading = false;
  }
}

async function loadTimeline(resetPage) {
  if (!studentNo.value) {
    tl.rows = [];
    tl.total = 0;
    return;
  }
  if (resetPage) tl.page = 1;
  tl.loading = true;
  tl.error = '';
  const myseq = seq.value;
  try {
    const data = toRows(await callService(SVC.timeline, {
      studentNo: studentNo.value,
      statusId: statusId.value,
      page: tl.page,
      perPage: tl.perPage
    }));
    if (myseq !== seq.value) return;
    tl.rows = data.rows;
    tl.total = data.total;
    if (!statusId.value && tl.rows.length) currentRow.value = tl.rows[0];
    if (selectedId.value && !tl.rows.some((row) => row.candidateId === selectedId.value)) {
      selectedId.value = '';
      detailError.value = '已翻页或已筛选，请重新选择节点';
    } else {
      detailError.value = '';
    }
  } catch (e) {
    if (myseq !== seq.value) return;
    tl.error = '时间轴取数失败：' + String(e.message || e);
  } finally {
    if (myseq === seq.value) tl.loading = false;
  }
}

async function loadDataTime() {
  try {
    const data = toRows(await callService(SVC.scope, { loginName: who.loginName })).rows[0] || {};
    if (data.dataTime) who.dataTime = data.dataTime;
  } catch (e) {
    /* 数据截至取不到时保留上次值，不打断刷新 */
  }
}

async function refreshAll() {
  refreshing.value = true;
  seq.value += 1;
  try {
    await Promise.all([loadCounts(), loadTimeline(false), loadDataTime()]);
    ElMessage.success('已刷新本人使用概况');
  } finally {
    refreshing.value = false;
  }
}

function onStudentChange() {
  seq.value += 1;
  selectedId.value = '';
  currentRow.value = null;
  loadCounts();
  loadTimeline(true);
}

function pickStatus(id) {
  statusId.value = statusId.value === id && id !== '' ? '' : id;
  seq.value += 1;
  loadTimeline(true);
}

function selectNode(row) {
  if (selectedId.value === row.candidateId) {
    selectedId.value = '';
    detailError.value = '';
    return;
  }
  selectedId.value = row.candidateId;
  detailError.value = '';
}

function locateNode(row) {
  selectedId.value = row.candidateId;
  detailError.value = '';
  if (!tl.rows.some((item) => item.candidateId === row.candidateId)) {
    statusId.value = '';
    loadTimeline(true);
  }
}

function onPage(page) {
  tl.page = page;
  loadTimeline(false);
}

function openExport() {
  exportDlg.rows = countTotal.value || tl.total;
  exportDlg.open = true;
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"';
}

async function doExport() {
  const hostSave = typeof window.saveAs === 'function' ? window.saveAs : null;
  const hostDownload = typeof window.__HC_DOWNLOAD__ === 'function' ? window.__HC_DOWNLOAD__ : null;
  if (!hostSave && !hostDownload) {
    ElMessage.warning('下载器未注入，暂不能导出');
    return;
  }
  exporting.value = true;
  try {
    const data = toRows(await callService(SVC.timeline, {
      studentNo: studentNo.value,
      statusId: '',
      page: 1,
      perPage: 500
    }));
    const rows = data.rows;
    const lines = [EXPORT_COLUMNS.join(',')];
    rows.forEach((row) => {
      lines.push([
        csvCell(row.studentNo),
        csvCell(row.studentName),
        csvCell(row.examName),
        csvCell(row.sessionName),
        csvCell(row.statusName),
        csvCell(row.admitTime || '未入场'),
        csvCell(row.submitTime || '未交卷'),
        csvCell(row.statusName === '缺考' ? (row.absentReason || '未填写原因') : '')
      ].join(','));
    });
    const csv = '\uFEFF' + lines.join('\r\n');
    const name = (studentNo.value || 'student') + '_考试使用概况.csv';
    if (hostSave) {
      hostSave(new Blob([csv], { type: 'text/csv;charset=utf-8' }), name);
    } else {
      hostDownload('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), {}, name);
    }
    ElMessage.success('已导出 ' + rows.length + ' 行（本人名单行数）');
    exportDlg.open = false;
  } catch (e) {
    ElMessage.error('导出失败，请重试');
  } finally {
    exporting.value = false;
  }
}

function copySession(row) {
  const text = String(row.sessionName || '');
  if (!text) return;
  try {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text);
      ElMessage.success('已复制场次名');
      return;
    }
  } catch (e) {
    /* 剪贴板不可用时退回提示，不报错 */
  }
  ElMessage.info(text);
}

onMounted(async () => {
  timer = setInterval(() => {
    nowTs.value = Date.now();
  }, 1000);
  await loadWhoAmI();
  if (studentNo.value) {
    await Promise.all([loadCounts(), loadTimeline(true)]);
  }
});

onBeforeUnmount(() => {
  if (timer) clearInterval(timer);
  timer = null;
});

return (_ctx, _cache) => {
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_timeline_item = resolveComponent("el-timeline-item");
  const _component_el_timeline = resolveComponent("el-timeline");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[9] || (_cache[9] = createElementVNode("span", { class: "kss-bar__cap" }, "本人", -1)),
        (isPreview.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createVNode(_component_el_select, {
                modelValue: studentNo.value,
                "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((studentNo).value = $event)),
                class: "kss-bar__select",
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
              _cache[8] || (_cache[8] = createElementVNode("span", { class: "kss-badge kss-badge--preview" }, "未绑定学号·预览模式", -1))
            ], 64))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              createElementVNode("b", _hoisted_4, toDisplayString(who.matchedStudentNo || studentNo.value || '未绑定'), 1),
              createElementVNode("span", _hoisted_5, toDisplayString(currentStudentName.value), 1)
            ], 64))
      ]),
      createElementVNode("div", _hoisted_6, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(chips.value, (chip) => {
          return (openBlock(), createElementBlock("button", {
            key: chip.statusId,
            class: normalizeClass(["kss-chip", { 'is-on': statusId.value === chip.statusId }]),
            style: normalizeStyle(chip.style),
            title: '只看 ' + chip.statusName,
            onClick: $event => (pickStatus(chip.statusId))
          }, [
            _cache[10] || (_cache[10] = createElementVNode("i", { class: "kss-chip__dot" }, null, -1)),
            createTextVNode(" " + toDisplayString(chip.statusName) + " ", 1),
            createElementVNode("b", _hoisted_8, toDisplayString(chip.cnt), 1)
          ], 14, _hoisted_7))
        }), 128)),
        createElementVNode("button", {
          class: normalizeClass(["kss-chip kss-chip--all", { 'is-on': !statusId.value }]),
          onClick: _cache[1] || (_cache[1] = $event => (pickStatus('')))
        }, [
          _cache[11] || (_cache[11] = createTextVNode(" 全部 ", -1)),
          createElementVNode("b", _hoisted_9, toDisplayString(countTotal.value), 1)
        ], 2)
      ]),
      createElementVNode("div", _hoisted_10, [
        createElementVNode("span", _hoisted_11, [
          _cache[12] || (_cache[12] = createTextVNode("数据截至 ", -1)),
          createElementVNode("b", null, toDisplayString(who.dataTime || '待取数'), 1)
        ]),
        createElementVNode("button", {
          class: "kss-btn kss-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createElementVNode("span", {
            class: normalizeClass(["kss-btn__ico", { 'is-spin': refreshing.value }])
          }, "↻", 2),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_12),
        createElementVNode("button", {
          class: "kss-btn kss-btn--primary",
          disabled: !studentNo.value || tl.total === 0,
          onClick: openExport
        }, " 导出 ", 8, _hoisted_13)
      ])
    ]),
    createElementVNode("div", {
      ref_key: "bodyRef",
      ref: bodyRef,
      class: "kss-body"
    }, [
      createElementVNode("main", _hoisted_14, [
        createElementVNode("section", _hoisted_15, [
          createElementVNode("div", _hoisted_16, [
            _cache[13] || (_cache[13] = createElementVNode("span", { class: "kss-current__label" }, "当前状态", -1)),
            (currentNode.value)
              ? (openBlock(), createElementBlock("span", {
                  key: 0,
                  class: "kss-tag",
                  style: normalizeStyle(statusStyle(currentNode.value.statusName))
                }, toDisplayString(currentNode.value.statusName), 5))
              : (openBlock(), createElementBlock("span", _hoisted_17, "待取数")),
            createElementVNode("span", _hoisted_18, toDisplayString(currentTip.value), 1)
          ]),
          (currentNode.value)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [
                createElementVNode("div", _hoisted_20, [
                  createElementVNode("div", {
                    class: "kss-current__status",
                    style: normalizeStyle({ color: statusColor(currentNode.value.statusName) })
                  }, toDisplayString(currentNode.value.statusName), 5),
                  createElementVNode("div", _hoisted_21, toDisplayString(currentNode.value.examName) + " · " + toDisplayString(currentNode.value.sessionName), 1),
                  createElementVNode("div", _hoisted_22, [
                    createTextVNode(" 场次 " + toDisplayString(currentNode.value.sessionStart) + " 至 " + toDisplayString(currentNode.value.sessionEnd) + " ", 1),
                    _cache[14] || (_cache[14] = createElementVNode("span", { class: "kss-current__sep" }, "|", -1)),
                    createTextVNode(" 场次状态 " + toDisplayString(currentNode.value.sessionStatus || '未知'), 1)
                  ])
                ]),
                createElementVNode("div", _hoisted_23, [
                  (countdown.value.active)
                    ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        _cache[15] || (_cache[15] = createElementVNode("div", { class: "kss-current__cdcap" }, "距开考", -1)),
                        createElementVNode("div", _hoisted_24, toDisplayString(countdown.value.text), 1)
                      ], 64))
                    : (currentNode.value.statusName === '缺考')
                      ? (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                          _cache[16] || (_cache[16] = createElementVNode("div", { class: "kss-current__cdcap" }, "缺考原因", -1)),
                          createElementVNode("div", _hoisted_25, toDisplayString(currentNode.value.absentReason || '未填写原因'), 1)
                        ], 64))
                      : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                          createElementVNode("div", _hoisted_26, toDisplayString(countdown.value.caption), 1),
                          createElementVNode("div", _hoisted_27, toDisplayString(countdown.value.text), 1)
                        ], 64)),
                  createElementVNode("button", {
                    class: "kss-btn kss-btn--mini",
                    onClick: _cache[2] || (_cache[2] = $event => (locateNode(currentNode.value)))
                  }, "看场次详情")
                ])
              ]))
            : (tl.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_28, [...(_cache[17] || (_cache[17] = [
                  createElementVNode("i", null, null, -1),
                  createElementVNode("i", null, null, -1),
                  createElementVNode("i", null, null, -1)
                ]))]))
              : (openBlock(), createElementBlock("div", _hoisted_29, toDisplayString(currentTip.value), 1))
        ]),
        createElementVNode("section", _hoisted_30, [
          createElementVNode("div", _hoisted_31, [
            _cache[18] || (_cache[18] = createElementVNode("h3", { class: "kss-wall__title" }, "我的考试时间轴", -1)),
            createElementVNode("span", _hoisted_32, toDisplayString(wallSub.value), 1),
            createElementVNode("span", _hoisted_33, "共 " + toDisplayString(tl.total) + " 场", 1)
          ]),
          createElementVNode("div", _hoisted_34, [
            (tl.loading)
              ? (openBlock(), createElementBlock("div", _hoisted_35, [...(_cache[19] || (_cache[19] = [
                  createElementVNode("div", { class: "kss-skel" }, [
                    createElementVNode("i"),
                    createElementVNode("i"),
                    createElementVNode("i"),
                    createElementVNode("i")
                  ], -1)
                ]))]))
              : (tl.error)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    createElementVNode("span", null, toDisplayString(tl.error), 1),
                    createElementVNode("button", {
                      class: "kss-btn kss-btn--mini",
                      onClick: _cache[3] || (_cache[3] = $event => (loadTimeline()))
                    }, "重试")
                  ]))
                : (!tl.rows.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_37, [
                      createElementVNode("div", _hoisted_38, toDisplayString(statusId.value ? '无该状态记录' : '本人暂无考试记录'), 1),
                      createElementVNode("div", _hoisted_39, toDisplayString(statusId.value ? '当前只看「' + activeStatusName.value + '」，本人名单里没有该状态的场次。' : '本人学号下还没有考试场次，如有疑问请联系教务核对名单。'), 1),
                      (statusId.value)
                        ? (openBlock(), createElementBlock("button", {
                            key: 0,
                            class: "kss-btn kss-btn--mini",
                            onClick: _cache[4] || (_cache[4] = $event => (pickStatus('')))
                          }, "清除状态筛选"))
                        : createCommentVNode("", true)
                    ]))
                  : (openBlock(), createBlock(_component_el_timeline, {
                      key: 3,
                      class: "kss-tl"
                    }, {
                      default: withCtx(() => [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(tl.rows, (row) => {
                          return (openBlock(), createBlock(_component_el_timeline_item, {
                            key: row.candidateId,
                            color: statusColor(row.statusName),
                            hollow: row.statusName === '待入场',
                            placement: "top",
                            class: normalizeClass(["kss-tl__item", { 'is-on': row.candidateId === selectedId.value }])
                          }, {
                            default: withCtx(() => [
                              createElementVNode("article", {
                                class: "kss-node",
                                onClick: $event => (selectNode(row))
                              }, [
                                createElementVNode("header", _hoisted_41, [
                                  createElementVNode("span", {
                                    class: "kss-tag",
                                    style: normalizeStyle(statusStyle(row.statusName))
                                  }, toDisplayString(row.statusName), 5),
                                  createElementVNode("span", _hoisted_42, toDisplayString(row.examName), 1),
                                  createElementVNode("span", _hoisted_43, toDisplayString(row.examCode || '无考试编码'), 1)
                                ]),
                                createElementVNode("div", _hoisted_44, toDisplayString(row.sessionName), 1),
                                createElementVNode("div", _hoisted_45, [
                                  createElementVNode("span", null, "场次 " + toDisplayString(row.sessionStart) + " 至 " + toDisplayString(row.sessionEnd), 1),
                                  _cache[20] || (_cache[20] = createElementVNode("span", { class: "kss-node__dot" }, "·", -1)),
                                  createElementVNode("span", null, toDisplayString(row.sessionStatus || '未知状态'), 1)
                                ]),
                                createElementVNode("ul", _hoisted_46, [
                                  createElementVNode("li", {
                                    class: normalizeClass(["kss-event", { 'is-idle': !row.admitTime }])
                                  }, [
                                    _cache[21] || (_cache[21] = createElementVNode("i", { class: "kss-event__dot" }, null, -1)),
                                    _cache[22] || (_cache[22] = createElementVNode("span", { class: "kss-event__cap" }, "入场", -1)),
                                    createElementVNode("b", _hoisted_47, toDisplayString(row.admitTime || '未入场'), 1)
                                  ], 2),
                                  createElementVNode("li", {
                                    class: normalizeClass(["kss-event", { 'is-idle': !row.submitTime }])
                                  }, [
                                    _cache[23] || (_cache[23] = createElementVNode("i", { class: "kss-event__dot" }, null, -1)),
                                    _cache[24] || (_cache[24] = createElementVNode("span", { class: "kss-event__cap" }, "交卷", -1)),
                                    createElementVNode("b", _hoisted_48, toDisplayString(row.submitTime || '未交卷'), 1),
                                    (row.minutesUsed != null && row.minutesUsed >= 0)
                                      ? (openBlock(), createElementBlock("span", _hoisted_49, " 用时 " + toDisplayString(row.minutesUsed) + " 分钟 ", 1))
                                      : createCommentVNode("", true)
                                  ], 2)
                                ]),
                                (row.statusName === '缺考')
                                  ? (openBlock(), createElementBlock("div", _hoisted_50, " 缺考原因：" + toDisplayString(row.absentReason || '未填写原因'), 1))
                                  : createCommentVNode("", true),
                                createElementVNode("div", _hoisted_51, toDisplayString(row.candidateId === selectedId.value ? '已展开右侧详情' : '点节点看场次详情'), 1)
                              ], 8, _hoisted_40)
                            ]),
                            _: 2
                          }, 1032, ["color", "hollow", "class"]))
                        }), 128))
                      ]),
                      _: 1
                    }))
          ]),
          createElementVNode("div", _hoisted_52, [
            createVNode(_component_el_pagination, {
              background: "",
              layout: "total, prev, pager, next",
              total: tl.total,
              "page-size": tl.perPage,
              "current-page": tl.page,
              onCurrentChange: onPage
            }, null, 8, ["total", "page-size", "current-page"])
          ])
        ])
      ]),
      createElementVNode("aside", _hoisted_53, [
        createElementVNode("section", _hoisted_54, [
          createElementVNode("div", _hoisted_55, [
            _cache[25] || (_cache[25] = createElementVNode("h3", { class: "kss-detail__title" }, "场次详情", -1)),
            createElementVNode("span", _hoisted_56, toDisplayString(selectedRow.value ? '只读回放，不写库' : '点左侧节点展开'), 1)
          ]),
          (selectedRow.value)
            ? (openBlock(), createElementBlock("div", _hoisted_57, [
                createVNode(_component_el_descriptions, {
                  column: 1,
                  size: "small",
                  border: ""
                }, {
                  default: withCtx(() => [
                    createVNode(_component_el_descriptions_item, { label: "考试" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(selectedRow.value.examName), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "考试编码" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(selectedRow.value.examCode || '无'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "场次" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(selectedRow.value.sessionName), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "场次状态" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(selectedRow.value.sessionStatus || '未知'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "场次起止" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(selectedRow.value.sessionStart) + " 至 " + toDisplayString(selectedRow.value.sessionEnd), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "入场时刻" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(selectedRow.value.admitTime || '—'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "交卷时刻" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(selectedRow.value.submitTime || '—'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "用时" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(usedText.value), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_descriptions_item, { label: "考生状态" }, {
                      default: withCtx(() => [
                        createTextVNode(toDisplayString(selectedRow.value.statusName), 1)
                      ]),
                      _: 1
                    }),
                    (selectedRow.value.statusName === '缺考')
                      ? (openBlock(), createBlock(_component_el_descriptions_item, {
                          key: 0,
                          label: "缺考原因"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(selectedRow.value.absentReason || '未填写原因'), 1)
                          ]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    (selectedRow.value.candidateRemark)
                      ? (openBlock(), createBlock(_component_el_descriptions_item, {
                          key: 1,
                          label: "名单备注"
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(selectedRow.value.candidateRemark), 1)
                          ]),
                          _: 1
                        }))
                      : createCommentVNode("", true)
                  ]),
                  _: 1
                }),
                createElementVNode("div", _hoisted_58, [
                  createElementVNode("span", _hoisted_59, toDisplayString(selectedRow.value.studentNo) + " · " + toDisplayString(selectedRow.value.studentName), 1),
                  createElementVNode("button", {
                    class: "kss-btn kss-btn--mini",
                    onClick: _cache[5] || (_cache[5] = $event => (copySession(selectedRow.value)))
                  }, "复制场次名")
                ])
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_60, [...(_cache[26] || (_cache[26] = [
                createElementVNode("div", { class: "kss-detail__empty-ico" }, "▤", -1),
                createElementVNode("p", null, "选中时间轴上任一场次，这里显示考试、场次起止与入场/交卷时刻。", -1)
              ]))])),
          (detailError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_61, [
                createElementVNode("span", null, toDisplayString(detailError.value), 1)
              ]))
            : createCommentVNode("", true)
        ]),
        createElementVNode("section", _hoisted_62, [
          createElementVNode("div", _hoisted_63, [
            _cache[27] || (_cache[27] = createElementVNode("h3", { class: "kss-counts__title" }, "本人四态", -1)),
            createElementVNode("span", _hoisted_64, "合计 " + toDisplayString(countTotal.value) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_65, [
            (counts.error)
              ? (openBlock(), createElementBlock("div", _hoisted_66, [
                  createElementVNode("span", null, toDisplayString(counts.error), 1),
                  createElementVNode("button", {
                    class: "kss-btn kss-btn--mini",
                    onClick: loadCounts
                  }, "重试")
                ]))
              : createCommentVNode("", true),
            (openBlock(true), createElementBlock(Fragment, null, renderList(countBlocks.value, (block) => {
              return (openBlock(), createElementBlock("button", {
                key: block.statusId,
                class: normalizeClass(["kss-count", { 'is-on': statusId.value === block.statusId, 'is-zero': block.cnt === 0 }]),
                onClick: $event => (pickStatus(block.statusId))
              }, [
                createElementVNode("span", {
                  class: "kss-count__dot",
                  style: normalizeStyle({ background: block.color })
                }, null, 4),
                createElementVNode("span", _hoisted_68, toDisplayString(block.statusName), 1),
                createElementVNode("span", _hoisted_69, toDisplayString(block.cnt), 1),
                createElementVNode("span", _hoisted_70, [
                  createElementVNode("i", {
                    style: normalizeStyle({ width: block.share + '%', background: block.color })
                  }, null, 4)
                ])
              ], 10, _hoisted_67))
            }), 128))
          ]),
          _cache[28] || (_cache[28] = createElementVNode("div", { class: "kss-counts__foot" }, "四态合计应等于本人名单行数；不相等时保留数据并提示核对。", -1))
        ])
      ])
    ], 512),
    createVNode(_component_el_dialog, {
      modelValue: exportDlg.open,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((exportDlg.open) = $event)),
      title: "导出本人使用概况",
      width: "640px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "kss-btn kss-btn--ghost",
          disabled: exporting.value,
          onClick: _cache[6] || (_cache[6] = $event => (exportDlg.open = false))
        }, "取消", 8, _hoisted_73),
        createElementVNode("button", {
          class: "kss-btn kss-btn--primary",
          disabled: exporting.value,
          onClick: doExport
        }, toDisplayString(exporting.value ? '导出中' : '导出 CSV'), 9, _hoisted_74)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_71, [
          createVNode(_component_el_descriptions, {
            column: 2,
            size: "small",
            border: ""
          }, {
            default: withCtx(() => [
              createVNode(_component_el_descriptions_item, { label: "学号" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(studentNo.value || '未绑定'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "姓名" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(currentStudentName.value || '未取到'), 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "导出行数" }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(exportDlg.rows) + " 条", 1)
                ]),
                _: 1
              }),
              createVNode(_component_el_descriptions_item, { label: "口径" }, {
                default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                  createTextVNode("本人名单全量，不受状态筛选影响", -1)
                ]))]),
                _: 1
              })
            ]),
            _: 1
          }),
          createElementVNode("div", _hoisted_72, [
            _cache[30] || (_cache[30] = createElementVNode("span", { class: "kss-export__cap" }, "列清单", -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(exportColumns.value, (col) => {
              return (openBlock(), createElementBlock("span", {
                key: col,
                class: "kss-export__col"
              }, toDisplayString(col), 1))
            }), 128))
          ]),
          _cache[31] || (_cache[31] = createElementVNode("p", { class: "kss-export__hint" }, "导出只读本人数据，不写库、不含他人行；行数应与「本人四态」合计一致。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e511af51"]]);

export { Page, Page as default };
