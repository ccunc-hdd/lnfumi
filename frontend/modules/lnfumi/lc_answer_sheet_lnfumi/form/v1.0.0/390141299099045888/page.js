const { computed, ref, reactive, onMounted, watch, resolveComponent, openBlock, createElementBlock, createVNode, createSlots, withCtx, createElementVNode, normalizeClass, createCommentVNode, withDirectives, toDisplayString, createBlock, Fragment, renderList, vShow, createTextVNode  } = window.__HC_VUE__ || {};
const { useRoute, useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "lc-form-wrapper" };
const _hoisted_2 = { class: "card-header" };
const _hoisted_3 = { class: "header-ops" };
const _hoisted_4 = { class: "lc-form-tab-layout is-horizontal" };
const _hoisted_5 = { class: "lc-form-tab-nav" };
const _hoisted_6 = { class: "lc-form-tab-content" };
const _hoisted_7 = { class: "lc-tab-pane" };
const _hoisted_8 = { key: 0 };
const _hoisted_9 = { key: 0 };
const _hoisted_10 = { key: 0 };
const _hoisted_11 = { key: 0 };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { key: 0 };
const _hoisted_14 = { key: 0 };
const _hoisted_15 = { key: 0 };
const _hoisted_16 = {
  key: 0,
  class: "lc-tab-pane"
};
const _hoisted_17 = {
  key: 0,
  class: "form-footer-actions"
};

const _sfc_main = {
  __name: 'Page',
  props: {
  id: { type: [String, Number], default: undefined },
  mode: { type: String, default: undefined } // add, edit, view, audit, copy
},
  emits: ['success', 'cancel', 'switch-mode'],
  setup(__props, { emit: __emit }) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
const useMetadataStore = () => (window.__HC_STORES__ && window.__HC_STORES__["metadata"]) || { 
                    actions: {}, 
                    state: () => ({}),
                    getCategoryTree: () => Promise.resolve([]),
                    getDictAsync: () => Promise.resolve([])
                };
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


useMetadataStore();

const props = __props;

const route = useRoute();
const router = useRouter();
const emit = __emit;

const normalizePageMode = (mode) => {
  const m = (mode ?? '').toString().toLowerCase().trim();
  if (['edit', 'update', 'modify'].includes(m)) return 'edit';
  if (['add', 'create', 'new'].includes(m)) return 'add';
  if (['copy', 'clone'].includes(m)) return 'copy';
  if (['view', 'detail', 'read'].includes(m)) return 'view';
  if (m === 'audit') return 'audit';
  return m || 'add';
};
const currentId = computed(() => {
  // 如果通过 Props 传入了模式，说明它是作为子表单操作，ID 必须来自 Props 或后续提交产生，绝不能读取全局路由
  if (props.mode) return props.id;
  return props.id || (route && route.path && route.path.includes('/dynamic/') ? route.query?.id : undefined);
});
const currentMode = computed(() => {
  const raw = props.mode || (route && route.path && route.path.includes('/dynamic/') ? route.query?.mode : undefined);
  if (raw != null && raw !== '') return normalizePageMode(raw);
  return currentId.value ? 'view' : 'add';
});

const formRef = ref();
const submitLoading = ref(false);
const modelId = ref('390141101320835072');
const tableName = ref('lc_answer_sheet_lnfumi');
ref(sessionStorage.getItem('App-Id'));
// 默认无权，权限接口返回后再显示保存和编辑按钮
const modelPerm = reactive({
  loaded: false,
  canView: 0,
  canAdd: 0,
  canEdit: 0
});
const loadModelPermission = async () => {
  try {
    const res = await request({
      url: '/lowCode/modelRole/currentUserInfo/' + modelId.value,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      modelPerm.canView = Number(res.data.canView) === 1 ? 1 : 0;
      modelPerm.canAdd = Number(res.data.canAdd) === 1 ? 1 : 0;
      modelPerm.canEdit = Number(res.data.canEdit) === 1 ? 1 : 0;
    }
  } catch (e) {
    console.error('加载模块权限失败:', e);
  } finally {
    modelPerm.loaded = true;
  }
};


// === 选项卡状态 ===
const activeTabName = ref("detail");

const sheet_statusOptions = ref([]);
const submit_typeOptions = ref([]);

const form = reactive({
  sheet_name: undefined,
  start_time: undefined,
  submit_time: undefined,
  objective_score: undefined,
  subjective_score: undefined,
  total_score: undefined,
  sheet_status: undefined,
  submit_type: undefined,
  exam_ref: undefined,
  session_ref: undefined,
  sheet_details: undefined,
});

const rules = computed(() => {
  const r = {};
  r.sheet_name = [{ required: true, message: '请输入答卷名称', trigger: 'blur' }];
  r.start_time = [{ required: true, message: '请输入开始时间', trigger: 'blur' }];
  r.sheet_status = [{ required: true, message: '请输入答卷状态', trigger: 'blur' }];
  if (!(['add','copy'].includes(currentMode.value) || ['edit','update'].includes(currentMode.value))) r.exam_ref = [{ required: true, message: '请输入所属考试', trigger: 'blur' }];
  if (!(['add','copy'].includes(currentMode.value) || ['edit','update'].includes(currentMode.value))) r.session_ref = [{ required: true, message: '请输入所属场次', trigger: 'blur' }];
  return r;
});

const isReadOnly = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const isHideButtons = computed(() => ['view', 'detail', 'audit'].includes(currentMode.value));
const canSubmit = computed(() => {
  if (!modelPerm.loaded || isHideButtons.value) return false;
  if (currentMode.value === 'edit') return modelPerm.canEdit === 1;
  return modelPerm.canAdd === 1;
});


const loadOptions = async () => {
  sheet_statusOptions.value = [{"id":"作答中","label":"作答中","name":"作答中"},{"id":"已交卷","label":"已交卷","name":"已交卷"},{"id":"已批阅","label":"已批阅","name":"已批阅"}];
  submit_typeOptions.value = [{"id":"主动交卷","label":"主动交卷","name":"主动交卷"},{"id":"超时自动交卷","label":"超时自动交卷","name":"超时自动交卷"}];
};

const loadDetail = async () => {
  try {
    const res = await request({
      url: `/lowCode/data/${tableName.value}/${currentId.value}`,
      method: 'get'
    });
    if (res.code === 200 && res.data) {
      const row = res.data;
      if (row.attachment && typeof row.attachment === 'string') {
        try { row.attachment = safeJsonParse(row.attachment); } catch (e) { row.attachment = []; }
      } else if (!row.attachment) {
        row.attachment = [];
      }
      Object.assign(form, row);
    }
  } catch (error) {
    // console.error('加载详情失败', error);
  }
};

onMounted(async () => {
  await loadModelPermission();
  loadOptions();
  if (currentId.value && !['add', 'relate'].includes(currentMode.value)) {
    await loadDetail();
  }
});

watch(() => [currentId.value, currentMode.value], async ([newId, newMode]) => {
  if (newId && !['add', 'relate'].includes(newMode)) {
    await loadDetail();
  }
}, { immediate: false });

const onSubmit = async () => {
  if (!formRef.value) return;
  const requiredPerm = currentMode.value === 'edit' ? modelPerm.canEdit : modelPerm.canAdd;
  if (!modelPerm.loaded || requiredPerm !== 1) {
    ElMessage.warning(currentMode.value === 'edit' ? '没有修改权限' : '没有新增权限');
    return;
  }
  await formRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true;
      try {
        const postData = reactive({ ...form });
        if (Array.isArray(postData.attachment)) {
          postData.attachment = JSON.stringify(postData.attachment);
        }
        const isEdit = currentMode.value === 'edit';
        if (currentMode.value === 'copy') {
          delete postData.id;
        }
        const url = isEdit ? `/lowCode/data/${tableName.value}/${currentId.value}` : `/lowCode/data/${tableName.value}`;
        const method = isEdit ? 'put' : 'post';
        const res = await request({
          url,
          method,
          data: postData
        });

        if (res.code === 200) {
          const successText = isEdit ? '修改' : (currentMode.value === 'copy' ? '复制' : '提交');
          ElMessage.success(`${successText}成功`);
          const entryId = isEdit ? currentId.value : (res.data?.id || res.data || res.id);
          emit('success', entryId);
          // 如果是作为组件子项（有 props.mode）或者是关联新增/复制，则在此终止，防止对主路由产生副作用
          if (props.mode || ['relate', 'copy'].includes(currentMode.value)) return;

          emit('switch-mode', 'view', entryId);

          if (router && route && route.path && route.path.includes('/dynamic/')) {
            router.push({ path: route.path, query: { ...route.query, mode: 'view', id: entryId } });
          }
        } else {
          ElMessage.error(res.msg || '提交失败');
        }
      } catch (error) {
        // console.error('提交失败', error);
      } finally {
        submitLoading.value = false;
      }
    }
  });
};

const onReset = () => {
  formRef.value.resetFields();
};

const handleEdit = () => {
  if (!modelPerm.loaded || modelPerm.canEdit !== 1) {
    ElMessage.warning('没有修改权限');
    return;
  }
  emit('switch-mode', 'edit');
  // 只有非组件形式（无 props.mode）且路由匹配时，才允许修改全局 url
  if (!props.mode && router && route && route.path && route.path.includes('/dynamic/')) {
    router.push({ path: route.path, query: { ...route.query, mode: 'edit', id: currentId.value } });
  }
};

const safeJsonParse = (str) => {
  if (!str) return [];
  try {
    const trimmed = str.trim();
    if (trimmed.startsWith('[') || trimmed.startsWith('{')) {
      const processedStr = trimmed
        .replace(/:\s*(-?\d{15,})(?=\s*[,}\]])/g, ': "$1"')
        .replace(/([\[,]\s*)(-?\d{15,})(?=\s*[,}\]])/g, '$1"$2"');
      return JSON.parse(processedStr);
    }
    return trimmed;
  } catch (e) {
    try {
      return JSON.parse(str);
    } catch (err) {
      return [];
    }
  }
};

const getLabel = (options, value) => {
  if (!options || options.length === 0 || value === undefined || value === null || value === '') return value;
  let valArr = value;
  if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
    try { valArr = safeJsonParse(value); } catch (e) { valArr = value; }
  }
  const getValueLabel = (val) => {
    const stack = [...options];
    while (stack.length > 0) {
      const node = stack.pop();
      if (String(node.id || node.value) === String(val)) return node.name || node.label;
      if (node.children && node.children.length > 0) stack.push(...node.children);
    }
    return val;
  };
  if (Array.isArray(valArr)) {
    return valArr.map(v => getValueLabel(v)).join(', ');
  }
  return getValueLabel(valArr);
};

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_col = resolveComponent("el-col");
  const _component_el_input_number = resolveComponent("el-input-number");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_RelatedField = resolveComponent("RelatedField");
  const _component_el_row = resolveComponent("el-row");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_card = resolveComponent("el-card");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_el_card, { shadow: "hover" }, createSlots({
      default: withCtx(() => [
        createVNode(_component_el_form, {
          model: form,
          rules: rules.value,
          ref_key: "formRef",
          ref: formRef,
          "label-width": "160px",
          class: "lc-table-form",
          disabled: isReadOnly.value
        }, {
          default: withCtx(() => [
            createElementVNode("div", _hoisted_4, [
              createElementVNode("div", _hoisted_5, [
                createElementVNode("div", {
                  class: normalizeClass(["lc-nav-item", { active: activeTabName.value === 'detail' }]),
                  onClick: _cache[0] || (_cache[0] = $event => (activeTabName.value = 'detail'))
                }, "内容详情", 2),
                (!(['add','copy'].includes(currentMode.value) || ['edit','update'].includes(currentMode.value)))
                  ? (openBlock(), createElementBlock("div", {
                      key: 0,
                      class: normalizeClass(["lc-nav-item", { active: activeTabName.value === 'sheet_details' }]),
                      onClick: _cache[1] || (_cache[1] = $event => (activeTabName.value = 'sheet_details'))
                    }, [...(_cache[14] || (_cache[14] = [
                      createElementVNode("span", null, "答卷明细", -1)
                    ]))], 2))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("div", _hoisted_6, [
                withDirectives(createElementVNode("div", _hoisted_7, [
                  createVNode(_component_el_row, { gutter: 0 }, {
                    default: withCtx(() => [
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "答卷名称",
                            prop: "sheet_name"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_8, toDisplayString(form.sheet_name), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    modelValue: form.sheet_name,
                                    "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((form.sheet_name) = $event)),
                                    placeholder: "请输入答卷名称"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "开始时间",
                            prop: "start_time"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_9, toDisplayString(form.start_time), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    modelValue: form.start_time,
                                    "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((form.start_time) = $event)),
                                    placeholder: "请输入开始时间"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "交卷时间",
                            prop: "submit_time"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_10, toDisplayString(form.submit_time), 1))
                                : (openBlock(), createBlock(_component_el_input, {
                                    key: 1,
                                    modelValue: form.submit_time,
                                    "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((form.submit_time) = $event)),
                                    placeholder: "请输入交卷时间"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "客观题得分",
                            prop: "objective_score"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_11, toDisplayString(form.objective_score), 1))
                                : (openBlock(), createBlock(_component_el_input_number, {
                                    key: 1,
                                    modelValue: form.objective_score,
                                    "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((form.objective_score) = $event)),
                                    placeholder: "请输入客观题得分"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "主观题得分",
                            prop: "subjective_score"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_12, toDisplayString(form.subjective_score), 1))
                                : (openBlock(), createBlock(_component_el_input_number, {
                                    key: 1,
                                    modelValue: form.subjective_score,
                                    "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((form.subjective_score) = $event)),
                                    placeholder: "请输入主观题得分"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "总分",
                            prop: "total_score"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_13, toDisplayString(form.total_score), 1))
                                : (openBlock(), createBlock(_component_el_input_number, {
                                    key: 1,
                                    modelValue: form.total_score,
                                    "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((form.total_score) = $event)),
                                    placeholder: "请输入总分"
                                  }, null, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "答卷状态",
                            prop: "sheet_status"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_14, toDisplayString(getLabel(sheet_statusOptions.value, form.sheet_status)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.sheet_status,
                                    "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((form.sheet_status) = $event)),
                                    placeholder: "请选择答卷状态",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(sheet_statusOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      createVNode(_component_el_col, { span: 12 }, {
                        default: withCtx(() => [
                          createVNode(_component_el_form_item, {
                            label: "交卷方式",
                            prop: "submit_type"
                          }, {
                            default: withCtx(() => [
                              (isReadOnly.value)
                                ? (openBlock(), createElementBlock("span", _hoisted_15, toDisplayString(getLabel(submit_typeOptions.value, form.submit_type)), 1))
                                : (openBlock(), createBlock(_component_el_select, {
                                    key: 1,
                                    modelValue: form.submit_type,
                                    "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((form.submit_type) = $event)),
                                    placeholder: "请选择交卷方式",
                                    style: {"width":"100%"}
                                  }, {
                                    default: withCtx(() => [
                                      (openBlock(true), createElementBlock(Fragment, null, renderList(submit_typeOptions.value, (item) => {
                                        return (openBlock(), createBlock(_component_el_option, {
                                          key: item.id,
                                          label: item.label,
                                          value: item.id
                                        }, null, 8, ["label", "value"]))
                                      }), 128))
                                    ]),
                                    _: 1
                                  }, 8, ["modelValue"]))
                            ]),
                            _: 1
                          })
                        ]),
                        _: 1
                      }),
                      (!(['add','copy'].includes(currentMode.value) || ['edit','update'].includes(currentMode.value)))
                        ? (openBlock(), createBlock(_component_el_col, {
                            key: 0,
                            span: 24
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "所属考试",
                                prop: "exam_ref"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_RelatedField, {
                                    modelValue: form.exam_ref,
                                    "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((form.exam_ref) = $event)),
                                    "table-name": "lc_answer_sheet_lnfumi",
                                    "column-name": "exam_ref",
                                    "dialog-type": "select",
                                    "show-type": "title",
                                    placeholder: "请选择所属考试",
                                    disabled: isReadOnly.value
                                  }, null, 8, ["modelValue", "disabled"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }))
                        : createCommentVNode("", true),
                      (!(['add','copy'].includes(currentMode.value) || ['edit','update'].includes(currentMode.value)))
                        ? (openBlock(), createBlock(_component_el_col, {
                            key: 1,
                            span: 24
                          }, {
                            default: withCtx(() => [
                              createVNode(_component_el_form_item, {
                                label: "所属场次",
                                prop: "session_ref"
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_RelatedField, {
                                    modelValue: form.session_ref,
                                    "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((form.session_ref) = $event)),
                                    "table-name": "lc_answer_sheet_lnfumi",
                                    "column-name": "session_ref",
                                    "dialog-type": "select",
                                    "show-type": "title",
                                    placeholder: "请选择所属场次",
                                    disabled: isReadOnly.value
                                  }, null, 8, ["modelValue", "disabled"])
                                ]),
                                _: 1
                              })
                            ]),
                            _: 1
                          }))
                        : createCommentVNode("", true)
                    ]),
                    _: 1
                  })
                ], 512), [
                  [vShow, activeTabName.value === 'detail']
                ]),
                (!(['add','copy'].includes(currentMode.value) || ['edit','update'].includes(currentMode.value)))
                  ? withDirectives((openBlock(), createElementBlock("div", _hoisted_16, [
                      createVNode(_component_el_row, { gutter: 0 }, {
                        default: withCtx(() => [
                          (!(['add','copy'].includes(currentMode.value) || ['edit','update'].includes(currentMode.value)))
                            ? (openBlock(), createBlock(_component_el_col, {
                                key: 0,
                                span: 24
                              }, {
                                default: withCtx(() => [
                                  createVNode(_component_el_form_item, {
                                    label: "答卷明细",
                                    prop: "sheet_details"
                                  }, {
                                    default: withCtx(() => [
                                      createVNode(_component_RelatedField, {
                                        modelValue: form.sheet_details,
                                        "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((form.sheet_details) = $event)),
                                        "table-name": "lc_answer_sheet_lnfumi",
                                        "column-name": "sheet_details",
                                        "dialog-type": "insert",
                                        "show-type": "table",
                                        placeholder: "请选择答卷明细",
                                        disabled: isReadOnly.value
                                      }, null, 8, ["modelValue", "disabled"])
                                    ]),
                                    _: 1
                                  })
                                ]),
                                _: 1
                              }))
                            : createCommentVNode("", true)
                        ]),
                        _: 1
                      })
                    ], 512)), [
                      [vShow, activeTabName.value === 'sheet_details']
                    ])
                  : createCommentVNode("", true)
              ])
            ])
          ]),
          _: 1
        }, 8, ["model", "rules", "disabled"]),
        (canSubmit.value)
          ? (openBlock(), createElementBlock("div", _hoisted_17, [
              createVNode(_component_el_button, {
                type: "primary",
                onClick: onSubmit,
                loading: submitLoading.value
              }, {
                default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                  createTextVNode("提交", -1)
                ]))]),
                _: 1
              }, 8, ["loading"]),
              createVNode(_component_el_button, { onClick: onReset }, {
                default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                  createTextVNode("重置", -1)
                ]))]),
                _: 1
              })
            ]))
          : createCommentVNode("", true)
      ]),
      _: 2
    }, [
      (modelPerm.canEdit === 1 && currentMode.value === 'view' && !['1', '2', 1, 2].includes(form?.audit_status))
        ? {
            name: "header",
            fn: withCtx(() => [
              createElementVNode("div", _hoisted_2, [
                createElementVNode("div", _hoisted_3, [
                  createVNode(_component_el_button, {
                    type: "primary",
                    onClick: handleEdit
                  }, {
                    default: withCtx(() => [...(_cache[13] || (_cache[13] = [
                      createTextVNode("编辑", -1)
                    ]))]),
                    _: 1
                  })
                ])
              ])
            ]),
            key: "0"
          }
        : undefined
    ]), 1024)
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-33e270ed"]]);

export { Page, Page as default };
