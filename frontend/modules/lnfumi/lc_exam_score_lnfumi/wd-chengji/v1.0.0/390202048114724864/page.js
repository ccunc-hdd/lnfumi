const { reactive, ref, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withCtx, unref, createTextVNode, toDisplayString, Fragment, renderList, createBlock, normalizeClass, createCommentVNode, normalizeStyle  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "cj-root",
  "data-page-archetype": "A12"
};
const _hoisted_2 = { class: "cj-filter" };
const _hoisted_3 = { class: "cj-filter__left" };
const _hoisted_4 = {
  key: 0,
  class: "cj-preview"
};
const _hoisted_5 = {
  key: 1,
  class: "cj-self"
};
const _hoisted_6 = { class: "cj-filter__time" };
const _hoisted_7 = { class: "cj-filter__acts" };
const _hoisted_8 = ["disabled"];
const _hoisted_9 = ["disabled"];
const _hoisted_10 = { class: "cj-stream" };
const _hoisted_11 = {
  key: 0,
  class: "cj-skeleton"
};
const _hoisted_12 = {
  key: 1,
  class: "cj-state cj-state--error"
};
const _hoisted_13 = {
  key: 2,
  class: "cj-state"
};
const _hoisted_14 = { class: "cj-card__head" };
const _hoisted_15 = { class: "cj-card__title" };
const _hoisted_16 = { class: "cj-card__tags" };
const _hoisted_17 = { class: "cj-tag cj-tag--green" };
const _hoisted_18 = { class: "cj-card__score" };
const _hoisted_19 = { class: "cj-card__num" };
const _hoisted_20 = { class: "cj-card__meta" };
const _hoisted_21 = ["onClick"];
const _hoisted_22 = {
  key: 0,
  class: "cj-card__body"
};
const _hoisted_23 = { class: "cj-rank" };
const _hoisted_24 = { class: "cj-rank__cell" };
const _hoisted_25 = { key: 0 };
const _hoisted_26 = { class: "cj-rank__cell" };
const _hoisted_27 = { class: "cj-rank__cell" };
const _hoisted_28 = { class: "cj-rank__cell" };
const _hoisted_29 = { class: "cj-comp" };
const _hoisted_30 = { class: "cj-comp__head" };
const _hoisted_31 = { class: "cj-comp__bar" };
const _hoisted_32 = { class: "cj-detail" };
const _hoisted_33 = { class: "cj-detail__head" };
const _hoisted_34 = {
  key: 0,
  class: "cj-state cj-state--mini"
};
const _hoisted_35 = {
  key: 1,
  class: "cj-state cj-state--error cj-state--mini"
};
const _hoisted_36 = ["onClick"];
const _hoisted_37 = {
  key: 2,
  class: "cj-state cj-state--mini"
};
const _hoisted_38 = { class: "cj-detail__score" };
const _hoisted_39 = { class: "cj-pager" };
const _hoisted_40 = { class: "cj-pager__total" };
const _hoisted_41 = ["disabled"];
const PER_PAGE = 6;
const EXPORT_PER_PAGE = 500;
const ALL = 'ALL';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const { View, User, Refresh, Download, CircleCheck, CircleClose, Document, ArrowDown, ArrowUp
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
  const i = seg.indexOf('app');
  return i >= 0 && seg[i + 1] ? seg[i + 1] : '';
})();

const SVC = {
  scope: '/api/lc/data-service/yj_cj_scope',
  cards: '/api/lc/data-service/yj_cj_cards',
  detail: '/api/lc/data-service/yj_cj_detail',
  rank: '/api/lc/data-service/yj_cj_rank'
};

const scope = reactive({ studentNo: '', studentName: '', previewFlag: 0, cardCnt: 0, examCnt: 0, myAvg: null, dataTime: '' });
const filters = reactive({ examId: ALL, termName: ALL, passFlag: ALL });
const cards = reactive({ rows: [], total: 0, page: 1 });
const loading = ref(false);
const refreshing = ref(false);
const error = ref('');
const optionsLoading = ref(false);
const examOptions = ref([]);
const termOptions = ref([]);
const openId = ref('');
const detail = reactive({ rows: [], loading: false, error: '' });
const rank = reactive({ examLabel: '', examRank: 0, examCnt: 0, examAvg: null, classRank: 0, classCnt: 0, classAvg: null, gradeRank: 0, gradeCnt: 0, groupName: '', gradeName: '' });
const exportDlg = reactive({ open: false, rows: 0 });
const exporting = ref(false);

let cardCache = [];

function toRows(data) {
  if (Array.isArray(data)) return { rows: data, total: data.length };
  const rows = (data && Array.isArray(data.rows)) ? data.rows : [];
  const total = Number((data && data.total) != null ? data.total : rows.length) || 0;
  return { rows, total };
}

async function call(url, data) {
  const res = await request({ url, method: 'post', data: data || {}, headers: APP_ID ? { 'X-App-Id': APP_ID } : {} });
  if (!res || res.code !== 200) throw new Error((res && (res.msg || res.message)) || '服务调用失败');
  return res.data;
}

function num(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
}

function fmt(v) {
  if (v === null || v === undefined || v === '') return '0';
  const n = Number(v);
  return Number.isFinite(n) ? String(Math.round(n * 10) / 10) : String(v);
}

function courseOf(row) {
  const hit = /《(.+?)》/.exec((row && row.scoreName) || '');
  return hit ? '《' + hit[1] + '》' : ((row && row.examLabel) || '本人成绩');
}

function pct(part, whole) {
  if (!num(whole)) return '0%';
  return Math.min(100, Math.round((num(part) / num(whole)) * 1000) / 10) + '%';
}

function objWidth(row) {
  return pct(row.objectiveScore, num(row.objectiveScore) + num(row.subjectiveScore));
}

function subWidth(row) {
  return pct(row.subjectiveScore, num(row.objectiveScore) + num(row.subjectiveScore));
}

function rankText(rankValue, count) {
  if (!num(count)) return '样本不足';
  return num(rankValue) + '/' + num(count);
}

function tied(rankValue, count) {
  return num(count) > 1 && num(rankValue) === 1;
}

const groupReady = computed(() => num(rank.classCnt) > 0 && !!rank.groupName);
const gradeReady = computed(() => num(rank.gradeCnt) > 0 && !!rank.gradeName);

const filterSummary = computed(() => {
  const parts = [];
  parts.push(filters.examId === ALL ? '全部考试' : labelOf(examOptions.value, filters.examId));
  parts.push(filters.termName === ALL ? '全部学期' : filters.termName);
  parts.push(filters.passFlag === ALL ? '全部结果' : (filters.passFlag === '1' ? '及格' : '不及格'));
  return parts.join(' · ');
});

function labelOf(options, value) {
  const hit = options.find((item) => item.value === value);
  return hit ? hit.label : '全部考试';
}

async function loadScope() {
  const rows = toRows(await call(SVC.scope, {})).rows;
  const head = rows[0] || {};
  scope.studentNo = head.studentNo || '';
  scope.studentName = head.studentName || '';
  scope.previewFlag = num(head.previewFlag);
  scope.cardCnt = num(head.cardCnt);
  scope.examCnt = num(head.examCnt);
  scope.myAvg = head.myAvg;
  scope.dataTime = head.dataTime || '';
}

async function loadOptions() {
  optionsLoading.value = true;
  try {
    const data = toRows(await call(SVC.cards, {
      studentNo: scope.studentNo, examId: ALL, termName: ALL, passFlag: ALL, page: 1, perPage: EXPORT_PER_PAGE
    }));
    cardCache = data.rows;
    const exams = {};
    const terms = [];
    data.rows.forEach((row) => {
      if (row.examId) exams[row.examId] = row.examLabel || '未关联考试';
      if (row.termName && terms.indexOf(row.termName) < 0) terms.push(row.termName);
    });
    examOptions.value = Object.keys(exams).map((key) => ({ value: key, label: exams[key] }));
    termOptions.value = terms;
  } catch (e) {
    examOptions.value = [];
    termOptions.value = [];
  } finally {
    optionsLoading.value = false;
  }
}

async function loadCards(page) {
  loading.value = true;
  error.value = '';
  try {
    const data = toRows(await call(SVC.cards, {
      studentNo: scope.studentNo,
      examId: filters.examId,
      termName: filters.termName,
      passFlag: filters.passFlag,
      page: page || 1,
      perPage: PER_PAGE
    }));
    cards.rows = data.rows;
    cards.total = data.total;
    cards.page = page || 1;
    if (openId.value && !data.rows.some((row) => row.scoreId === openId.value)) collapse();
  } catch (e) {
    error.value = (e && e.message) || '成绩卡片暂时取不到数据，请重试';
    cards.rows = [];
    cards.total = 0;
  } finally {
    loading.value = false;
  }
}

function applyFilter() {
  collapse();
  loadCards(1);
}

async function refreshAll() {
  refreshing.value = true;
  try {
    await loadScope();
    await loadOptions();
    await loadCards(1);
    ElMessage.success('已刷新本人成绩');
  } catch (e) {
    ElMessage.error('刷新失败，请重试');
  } finally {
    refreshing.value = false;
  }
}

function scrollTopNow() {
  if (typeof window === 'undefined') return 0;
  return window.pageYOffset || document.documentElement.scrollTop || 0;
}

function restoreScroll(top) {
  if (typeof window === 'undefined') return;
  window.requestAnimationFrame(() => window.scrollTo(0, top));
}

function collapse() {
  openId.value = '';
  detail.rows = [];
  detail.error = '';
}

async function toggle(row) {
  if (openId.value === row.scoreId) {
    const top = scrollTopNow();
    collapse();
    restoreScroll(top);
    return;
  }
  const top = scrollTopNow();
  openId.value = row.scoreId;
  resetRank();
  await Promise.all([loadRank(row.scoreId), loadDetail(row.scoreId)]);
  restoreScroll(top);
}

function resetRank() {
  rank.examLabel = '';
  rank.examRank = 0;
  rank.examCnt = 0;
  rank.examAvg = null;
  rank.classRank = 0;
  rank.classCnt = 0;
  rank.classAvg = null;
  rank.gradeRank = 0;
  rank.gradeCnt = 0;
  rank.groupName = '';
  rank.gradeName = '';
}

async function loadRank(scoreId) {
  try {
    const rows = toRows(await call(SVC.rank, { scoreId })).rows;
    const head = rows[0] || {};
    rank.examLabel = head.examLabel || '';
    rank.examRank = num(head.examRank);
    rank.examCnt = num(head.examCnt);
    rank.examAvg = head.examAvg;
    rank.classRank = num(head.classRank);
    rank.classCnt = num(head.classCnt);
    rank.classAvg = head.classAvg;
    rank.gradeRank = num(head.gradeRank);
    rank.gradeCnt = num(head.gradeCnt);
    rank.groupName = head.groupName || '';
    rank.gradeName = head.gradeName || '';
  } catch (e) {
    resetRank();
  }
}

async function loadDetail(scoreId) {
  detail.loading = true;
  detail.error = '';
  detail.rows = [];
  try {
    const data = toRows(await call(SVC.detail, { scoreId, page: 1, perPage: 500 }));
    detail.rows = data.rows;
  } catch (e) {
    detail.error = (e && e.message) || '逐题明细暂时取不到数据，请重试';
  } finally {
    detail.loading = false;
  }
}

function openExport() {
  const count = exportCount();
  exportDlg.rows = count;
  exportDlg.open = true;
}

function exportCount() {
  if (filters.examId === ALL && filters.termName === ALL && filters.passFlag === ALL && cardCache.length) {
    return cardCache.length;
  }
  return cards.total;
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"';
}

async function doExport() {
  const hostDownload = typeof window.__HC_DOWNLOAD__ === 'function' ? window.__HC_DOWNLOAD__ : null;
  if (!hostDownload) {
    ElMessage.warning('下载器未注入，暂不能导出');
    return;
  }
  exporting.value = true;
  try {
    const data = toRows(await call(SVC.cards, {
      studentNo: scope.studentNo,
      examId: filters.examId,
      termName: filters.termName,
      passFlag: filters.passFlag,
      page: 1,
      perPage: EXPORT_PER_PAGE
    }));
    const head = ['学号', '姓名', '考试', '总分', '客观题', '主观题', '及格', '成绩状态', '发布时间'];
    const lines = [head.join(',')];
    data.rows.forEach((row) => {
      lines.push([
        csvCell(row.studentNo), csvCell(row.studentName), csvCell(row.examLabel),
        csvCell(row.totalScore), csvCell(row.objectiveScore), csvCell(row.subjectiveScore),
        csvCell(row.passFlag === '1' ? '及格' : '不及格'), csvCell(row.scoreStatus), csvCell(row.publishTime)
      ].join(','));
    });
    const csv = '\uFEFF' + lines.join('\r\n');
    const name = (scope.studentNo || 'student') + '_我的成绩_' + Date.now() + '.csv';
    hostDownload('data:text/csv;charset=utf-8,' + encodeURIComponent(csv), {}, name);
    exportDlg.rows = data.rows.length;
    ElMessage.success('已导出 ' + data.rows.length + ' 行（仅本人已发布成绩）');
    exportDlg.open = false;
  } catch (e) {
    ElMessage.error('导出失败，请重试');
  } finally {
    exporting.value = false;
  }
}

onMounted(async () => {
  try {
    await loadScope();
    await Promise.all([loadOptions(), loadCards(1)]);
  } catch (e) {
    error.value = (e && e.message) || '本人成绩暂时取不到数据，请重试';
  }
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (scope.previewFlag === 1)
          ? (openBlock(), createElementBlock("span", _hoisted_4, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(View))
                ]),
                _: 1
              }),
              createTextVNode(" 预览模式 · " + toDisplayString(scope.studentNo || '未绑定学号'), 1)
            ]))
          : (openBlock(), createElementBlock("span", _hoisted_5, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(User))
                ]),
                _: 1
              }),
              createTextVNode(" " + toDisplayString(scope.studentName || scope.studentNo), 1)
            ])),
        createVNode(_component_el_select, {
          modelValue: filters.examId,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((filters.examId) = $event)),
          class: "cj-select",
          size: "small",
          placeholder: "全部考试",
          disabled: optionsLoading.value,
          onChange: applyFilter
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部考试",
              value: "ALL"
            }),
            (openBlock(true), createElementBlock(Fragment, null, renderList(examOptions.value, (item) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: item.value,
                label: item.label,
                value: item.value
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createVNode(_component_el_select, {
          modelValue: filters.termName,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.termName) = $event)),
          class: "cj-select cj-select--wide",
          size: "small",
          placeholder: "全部学期",
          disabled: optionsLoading.value,
          onChange: applyFilter
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部学期",
              value: "ALL"
            }),
            (openBlock(true), createElementBlock(Fragment, null, renderList(termOptions.value, (item) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: item,
                label: item,
                value: item
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        createVNode(_component_el_select, {
          modelValue: filters.passFlag,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.passFlag) = $event)),
          class: "cj-select cj-select--narrow",
          size: "small",
          placeholder: "全部结果",
          onChange: applyFilter
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部结果",
              value: "ALL"
            }),
            createVNode(_component_el_option, {
              label: "及格",
              value: "1"
            }),
            createVNode(_component_el_option, {
              label: "不及格",
              value: "0"
            })
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("span", _hoisted_6, "数据截至 " + toDisplayString(scope.dataTime || '2026-12-13 00:00'), 1)
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("button", {
          class: "cj-btn cj-btn--ghost",
          disabled: refreshing.value,
          onClick: refreshAll
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Refresh))
            ]),
            _: 1
          }),
          createTextVNode(" " + toDisplayString(refreshing.value ? '刷新中' : '刷新'), 1)
        ], 8, _hoisted_8),
        createElementVNode("button", {
          class: "cj-btn cj-btn--primary",
          disabled: loading.value || !cards.total,
          onClick: openExport
        }, [
          createVNode(_component_el_icon, null, {
            default: withCtx(() => [
              createVNode(unref(Download))
            ]),
            _: 1
          }),
          _cache[6] || (_cache[6] = createTextVNode(" 导出成绩单 ", -1))
        ], 8, _hoisted_9)
      ])
    ]),
    createElementVNode("section", _hoisted_10, [
      (loading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_11, [
            (openBlock(), createElementBlock(Fragment, null, renderList(2, (n) => {
              return createElementVNode("div", {
                key: n,
                class: "cj-skeleton__card"
              }, [...(_cache[7] || (_cache[7] = [
                createElementVNode("span", { class: "cj-skeleton__line cj-skeleton__line--lg" }, null, -1),
                createElementVNode("span", { class: "cj-skeleton__line" }, null, -1),
                createElementVNode("span", { class: "cj-skeleton__line cj-skeleton__line--sm" }, null, -1)
              ]))])
            }), 64))
          ]))
        : (error.value)
          ? (openBlock(), createElementBlock("p", _hoisted_12, [
              createVNode(_component_el_icon, null, {
                default: withCtx(() => [
                  createVNode(unref(CircleClose))
                ]),
                _: 1
              }),
              createTextVNode(" " + toDisplayString(error.value) + " ", 1),
              createElementVNode("button", {
                class: "cj-btn cj-btn--mini",
                onClick: _cache[3] || (_cache[3] = $event => (loadCards(1)))
              }, "重试")
            ]))
          : (!cards.rows.length)
            ? (openBlock(), createElementBlock("p", _hoisted_13, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    createVNode(unref(Document))
                  ]),
                  _: 1
                }),
                _cache[8] || (_cache[8] = createTextVNode(" 当前筛选下没有成绩记录，请换考试或学期；待核定成绩发布后会出现在这里。 ", -1))
              ]))
            : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(cards.rows, (row) => {
                  return (openBlock(), createElementBlock("article", {
                    key: row.scoreId,
                    class: normalizeClass(["cj-card", { 'is-open': openId.value === row.scoreId }])
                  }, [
                    createElementVNode("span", {
                      class: normalizeClass(["cj-card__bar", row.passFlag === '1' ? 'is-pass' : 'is-fail'])
                    }, null, 2),
                    createElementVNode("header", _hoisted_14, [
                      createElementVNode("div", _hoisted_15, [
                        createElementVNode("h3", null, toDisplayString(courseOf(row)), 1),
                        createElementVNode("p", null, toDisplayString(row.scoreName), 1)
                      ]),
                      createElementVNode("div", _hoisted_16, [
                        createElementVNode("span", _hoisted_17, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              createVNode(unref(CircleCheck))
                            ]),
                            _: 1
                          }),
                          createTextVNode(" " + toDisplayString(row.scoreStatus), 1)
                        ]),
                        createElementVNode("span", {
                          class: normalizeClass(["cj-tag", row.passFlag === '1' ? 'cj-tag--green' : 'cj-tag--red'])
                        }, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              (row.passFlag === '1')
                                ? (openBlock(), createBlock(unref(CircleCheck), { key: 0 }))
                                : (openBlock(), createBlock(unref(CircleClose), { key: 1 }))
                            ]),
                            _: 2
                          }, 1024),
                          createTextVNode(" " + toDisplayString(row.passFlag === '1' ? '及格' : '不及格'), 1)
                        ], 2)
                      ])
                    ]),
                    createElementVNode("div", _hoisted_18, [
                      createElementVNode("div", _hoisted_19, [
                        createElementVNode("strong", null, toDisplayString(fmt(row.totalScore)), 1),
                        _cache[9] || (_cache[9] = createElementVNode("em", null, "分", -1))
                      ]),
                      createElementVNode("div", _hoisted_20, [
                        createElementVNode("span", null, "客观 " + toDisplayString(fmt(row.objectiveScore)), 1),
                        createElementVNode("span", null, "主观 " + toDisplayString(fmt(row.subjectiveScore)), 1),
                        createElementVNode("span", null, toDisplayString(row.termName), 1),
                        createElementVNode("span", null, "发布 " + toDisplayString(row.publishTime), 1)
                      ]),
                      createElementVNode("button", {
                        class: "cj-btn cj-btn--ghost",
                        onClick: $event => (toggle(row))
                      }, [
                        createVNode(_component_el_icon, null, {
                          default: withCtx(() => [
                            (openId.value !== row.scoreId)
                              ? (openBlock(), createBlock(unref(ArrowDown), { key: 0 }))
                              : (openBlock(), createBlock(unref(ArrowUp), { key: 1 }))
                          ]),
                          _: 2
                        }, 1024),
                        createTextVNode(" " + toDisplayString(openId.value === row.scoreId ? '收起' : '展开明细'), 1)
                      ], 8, _hoisted_21)
                    ]),
                    (openId.value === row.scoreId)
                      ? (openBlock(), createElementBlock("section", _hoisted_22, [
                          createElementVNode("div", _hoisted_23, [
                            createElementVNode("div", _hoisted_24, [
                              _cache[10] || (_cache[10] = createElementVNode("span", null, "同考试位次", -1)),
                              createElementVNode("b", null, [
                                createTextVNode(toDisplayString(rankText(rank.examRank, rank.examCnt)), 1),
                                (tied(rank.examRank, rank.examCnt))
                                  ? (openBlock(), createElementBlock("i", _hoisted_25, "并列"))
                                  : createCommentVNode("", true)
                              ]),
                              createElementVNode("em", null, toDisplayString(rank.examLabel || courseOf(row)), 1)
                            ]),
                            createElementVNode("div", _hoisted_26, [
                              _cache[11] || (_cache[11] = createElementVNode("span", null, "班级位次", -1)),
                              createElementVNode("b", null, toDisplayString(groupReady.value ? rankText(rank.classRank, rank.classCnt) : '未落分组'), 1),
                              createElementVNode("em", null, toDisplayString(groupReady.value ? rank.groupName : '名单未落分组，按同考试口径'), 1)
                            ]),
                            createElementVNode("div", _hoisted_27, [
                              _cache[12] || (_cache[12] = createElementVNode("span", null, "年级位次", -1)),
                              createElementVNode("b", null, toDisplayString(gradeReady.value ? rankText(rank.gradeRank, rank.gradeCnt) : '未落分组'), 1),
                              createElementVNode("em", null, toDisplayString(gradeReady.value ? rank.gradeName : '名单未落年级'), 1)
                            ]),
                            createElementVNode("div", _hoisted_28, [
                              _cache[14] || (_cache[14] = createElementVNode("span", null, "同考试均分", -1)),
                              createElementVNode("b", null, [
                                createTextVNode(toDisplayString(fmt(rank.examAvg)), 1),
                                _cache[13] || (_cache[13] = createElementVNode("i", null, "分", -1))
                              ]),
                              createElementVNode("em", null, toDisplayString(groupReady.value ? '班级均分 ' + fmt(rank.classAvg) : '样本 ' + (rank.examCnt || 0) + ' 人'), 1)
                            ])
                          ]),
                          createElementVNode("div", _hoisted_29, [
                            createElementVNode("div", _hoisted_30, [
                              _cache[15] || (_cache[15] = createElementVNode("span", null, "得分构成", -1)),
                              createElementVNode("em", null, "客观 " + toDisplayString(fmt(row.objectiveScore)) + " + 主观 " + toDisplayString(fmt(row.subjectiveScore)) + " = 总分 " + toDisplayString(fmt(row.totalScore)), 1)
                            ]),
                            createElementVNode("div", _hoisted_31, [
                              createElementVNode("i", {
                                class: "cj-comp__obj",
                                style: normalizeStyle({ width: objWidth(row) })
                              }, null, 4),
                              createElementVNode("i", {
                                class: "cj-comp__sub",
                                style: normalizeStyle({ width: subWidth(row) })
                              }, null, 4)
                            ])
                          ]),
                          createElementVNode("div", _hoisted_32, [
                            createElementVNode("div", _hoisted_33, [
                              _cache[16] || (_cache[16] = createElementVNode("span", null, "逐题得分", -1)),
                              createElementVNode("em", null, "本人答卷明细 · " + toDisplayString(detail.rows.length) + " 题 · 按题序升序", 1)
                            ]),
                            (detail.loading)
                              ? (openBlock(), createElementBlock("p", _hoisted_34, "逐题明细加载中"))
                              : (detail.error)
                                ? (openBlock(), createElementBlock("p", _hoisted_35, [
                                    createTextVNode(toDisplayString(detail.error) + " ", 1),
                                    createElementVNode("button", {
                                      class: "cj-btn cj-btn--mini",
                                      onClick: $event => (loadDetail(row.scoreId))
                                    }, "重试", 8, _hoisted_36)
                                  ]))
                                : (!detail.rows.length)
                                  ? (openBlock(), createElementBlock("p", _hoisted_37, " 本场考试暂无逐题明细（05 子系统未回写答卷）。 "))
                                  : (openBlock(), createBlock(_component_el_table, {
                                      key: 3,
                                      data: detail.rows,
                                      size: "small",
                                      "max-height": "320",
                                      class: "cj-table",
                                      "empty-text": "本场考试暂无逐题明细"
                                    }, {
                                      default: withCtx(() => [
                                        createVNode(_component_el_table_column, {
                                          prop: "questionNo",
                                          label: "题序",
                                          width: "76",
                                          align: "center"
                                        }),
                                        createVNode(_component_el_table_column, {
                                          prop: "questionType",
                                          label: "题型",
                                          width: "88"
                                        }),
                                        createVNode(_component_el_table_column, {
                                          prop: "sectionName",
                                          label: "题组",
                                          "min-width": "180"
                                        }),
                                        createVNode(_component_el_table_column, {
                                          prop: "answerScore",
                                          label: "得分",
                                          width: "88",
                                          align: "right"
                                        }, {
                                          default: withCtx((slot) => [
                                            createElementVNode("b", _hoisted_38, toDisplayString(fmt(slot.row.answerScore)), 1)
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createVNode(_component_el_table_column, {
                                          label: "对错",
                                          width: "86",
                                          align: "center"
                                        }, {
                                          default: withCtx((slot) => [
                                            createElementVNode("span", {
                                              class: normalizeClass(["cj-tag", slot.row.isCorrect === '1' ? 'cj-tag--green' : 'cj-tag--red'])
                                            }, toDisplayString(slot.row.isCorrect === '1' ? '正确' : '错误'), 3)
                                          ]),
                                          _: 2
                                        }, 1024),
                                        createVNode(_component_el_table_column, {
                                          prop: "markStatus",
                                          label: "阅卷状态",
                                          width: "96",
                                          align: "center"
                                        })
                                      ]),
                                      _: 2
                                    }, 1032, ["data"]))
                          ])
                        ]))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128)),
                createElementVNode("div", _hoisted_39, [
                  createElementVNode("span", _hoisted_40, "共 " + toDisplayString(cards.total) + " 门成绩", 1),
                  (cards.total > PER_PAGE)
                    ? (openBlock(), createBlock(_component_el_pagination, {
                        key: 0,
                        "current-page": cards.page,
                        "page-size": PER_PAGE,
                        total: cards.total,
                        layout: "prev, pager, next",
                        onCurrentChange: loadCards
                      }, null, 8, ["current-page", "total"]))
                    : createCommentVNode("", true)
                ])
              ], 64))
    ]),
    createVNode(_component_el_dialog, {
      modelValue: exportDlg.open,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((exportDlg.open) = $event)),
      title: "导出成绩单",
      width: "520px",
      "append-to-body": ""
    }, {
      footer: withCtx(() => [
        createElementVNode("button", {
          class: "cj-btn cj-btn--ghost",
          onClick: _cache[4] || (_cache[4] = $event => (exportDlg.open = false))
        }, "取消"),
        createElementVNode("button", {
          class: "cj-btn cj-btn--primary",
          disabled: !exportDlg.rows || exporting.value,
          onClick: doExport
        }, toDisplayString(exporting.value ? '导出中' : '确认导出'), 9, _hoisted_41)
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "学生" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(scope.studentName || '本人') + "（" + toDisplayString(scope.studentNo || '预览模式') + "）", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "筛选范围" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(filterSummary.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "导出行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportDlg.rows) + " 行（仅本人已发布成绩）", 1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-6bbd179c"]]);

export { Page, Page as default };
