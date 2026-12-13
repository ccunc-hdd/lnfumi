# 高校在线考试管理系统

> 系统标识：`lnfumi`　版本：`V1.0.0`　默认分支：`master`
> 项目地址：https://gitee.com/ccunc-hdd/lnfumi
> 一句话价值：把课程、题库、试卷、排考、作答、阅卷与成绩分析收在一条考务数据链上，让每一分都能追到人、追到题、追到确认记录。

## 一、项目是什么

本项目是「高校在线考试管理系统」的**应用包**：包含本应用的前端发布产物、数据库结构与演示数据、系统使用手册、项目信息与部署说明。它不是平台源码——平台源码在开源项目 [ccunc-hdd/AIcode](https://gitee.com/ccunc-hdd/AIcode) 的 `dev` 分支，两者是「平台底座 + 应用增量」的关系，**合并后才是完整可运行的系统**。

## 二、产品定位

面向本科院校、职业院校与继续教育学院的教务处与二级学院，解决"一学期几十场考试、几千名考生、几百份试卷"集中考期里的口径与留痕问题。

核心场景：考试基础数据维护、题库录入与标注、组卷与卷面编排、考试发布与考生名单下达、学生在线作答、教师阅卷与成绩核定、成绩与试题分析。

本期范围：7 个业务子系统、25 个模块、81 个页面（51 个配置生成的表单页 + 30 个在线重点页面）、24 个智能体、5 类角色（学生 / 教师 / 教务管理员 / 院系教学负责人 / 系统管理员）。

本期不做：跨校联合考试、与社会化考试机构对接、纸质答题卡扫描识别、以及与第三方教务系统的实时双向同步（当前以批量导入导出为主）。

## 三、业务痛点

1. **基础数据各记一套**：课程在教务系统、知识点在题库表、分组名单在 Excel，组卷时课程范围与知识点挂标对不上，只能靠口头确认。不解决的代价是每年考期前 2~3 周反复核对。
2. **组卷靠手工拼**：大题分值、题量、总分靠表格加减，卷面提交前无法一次校验总分差额与越界题序，错卷要重印。
3. **排考与名单错峰无依据**：场次、考场、考生名单三张表靠人工比对，一人多场、名单未下达要到考场点名才暴露。
4. **阅卷分工不落账**：题组分给谁、评到第几轮、两轮差异多少没有台账，成绩核定只能看总分看不出构成。
5. **分析口径每次重算**：均分、及格率、分数段、试题难度各自一套算法，同一学期两次出的数对不上。

## 四、产品能力

| 子系统 | 模块 | 重点能力 |
|---|---|---|
| 考试基础数据 | 课程 / 学生分组 / 知识点 / 分组名单 | 底册一次建准，四级台账与分组名单一人一组可查 |
| 题库管理 | 试题 / 试题选项 / 试题知识点 | 五类题型入库、按知识点挂标、录入质检与批量标注 |
| 试卷管理 | 试卷 / 抽题规则 / 试卷大题 / 大题试题 | 卷面三层结构求和校验，总分差额与越界题序先给 |
| 考试组织 | 考试 / 考试规则 / 考试场次 / 考生名单 | 场次错峰、名单按分组展开、差异勾对后下达 |
| 学生在线考试 | 答卷 / 作答行为记录 / 答卷明细 | 四态题号与暂存续答，作答行为全程留痕 |
| 教师阅卷工作端 | 阅卷任务 / 成绩 / 阅卷评分 | 按题组分任务、两轮评分差异标出、成绩核定留签名 |
| 考试数据分析 | 成绩分析 / 试题分析 / 考试结果汇总 / 分析指标口径 | 四类口径一处定义，三张分析同源可复算 |

24 个智能体分布在组卷、排考、阅卷与核定环节：按《智能体需求分析》与《智能体设计》开发完成，既具备只读的查询、比对与解读能力，也具备调用 MCP 工具、Skill 技能与连接器工具完成数据写入、数据修改、业务办理、业务托管与文件生成的能力，并具备连接外部平台完成数据查询、数据分析、报告生成、内容发布与智能客服的能力；类型分四类（口径问答 / 结构核对 / 质检拦截 / 生成与办理），能力边界与人工确认点写在使用手册与白皮书里。

## 五、产品优势

1. **一套底册贯通七个环节**：课程、知识点、试题只维护一次，组卷、排考、阅卷、分析都引用同一份，依据是 25 个模块共用 4 类基础台账。
2. **卷面提交前可核**：三层结构一次求和，总分差额与越界题序定位到题，依据是试卷管理子系统的求和校验规则。
3. **分数问到人**：评分按题组与轮次落账，成绩按名单合成，核定留签名，依据是阅卷评分与成绩核定两张台账。
4. **口径一处定义**：均值、比率、分布与排名四类口径写在「分析指标口径」里，三张分析页同源出数。
5. **一屏办完一件事**：30 张在线页面把看、选、办、回写收在同一屏，减少跨页来回。
6. **换院校只改配置**：院系、题型字典、及格线、场次规则改配置后重新生成页面，已入库数据不动。

## 六、技术架构

- **平台底座（慧点点智能开发平台）**：表单、页面、流程、规则、消息、报表、大屏与集成能力由配置驱动；本应用的 25 个模型、81 个页面与菜单权限全部由底座生成与托管。
- **业务功能层**：7 个子系统按「基础数据 → 题库 → 试卷 → 考试组织 → 在线作答 → 阅卷 → 分析」组织，模块之间以课程、试题、试卷、考试、答卷、成绩六类主记录关联。
- **AI工作台（智能开发编排）**：需求分析、详细设计、零代码/低代码开发、重点页面开发与文档产出按 SOP 编排执行，本项目的白皮书、落地页与使用手册即由该链路产出。
- **AI中台（智能体运行时）**：24 个智能体在页面伴随式入口挂载，配合提示词、Skill 技能、MCP 工具与知识库运行；关键动作保留人工确认点。

## 七、典型使用场景

1. **考期前两周**：教务管理员在基础数据里核对课程与知识点，题库管理里做录入质检，试卷管理里组卷并校验总分，考试组织里排场次、下达名单。
2. **考试当天**：学生在「我的考试」入场作答，作答行为记录留痕；教务在考务总览看板盯场次进度与异常。
3. **阅卷期**：教师在自己的阅卷工作台按题组分任务、两轮评分，差异项先标出再复核。
4. **出分后**：教务核定成绩并发布，院系教学负责人在院系分析工作台看本院系分布，试题分析指出高错题与知识点薄弱处。

## 八、与 AIcode 开源项目的关系

- [ccunc-hdd/AIcode](https://gitee.com/ccunc-hdd/AIcode) 的 `dev` 分支是平台全部源码（后端、前端、低代码构建服务、部署脚本），**不含应用数据**。
- 本项目根目录即应用包，只放前端发布产物、数据库、README、LICENSE、项目信息与部署说明。
- 两者合并后才是完整可运行系统。

推荐用 `git read-tree` 合并（保留 Git 关系）：

```bash
git clone https://gitee.com/ccunc-hdd/AIcode.git
cd AIcode
git checkout dev
git remote add app https://gitee.com/ccunc-hdd/lnfumi.git
git fetch app
git read-tree --prefix=lnfumi/ -u app/master
git commit -m "合并高校在线考试管理系统应用包"
```

也可以分别克隆后手工复制（复制前删除应用项目的 `.git`）：

```bash
git clone https://gitee.com/ccunc-hdd/lnfumi.git lnfumi-app
mkdir -p lnfumi
cp -r lnfumi-app/. lnfumi/
```

平台升级拉 `dev`，应用更新拉本项目，两者互不覆盖。

## 九、目录结构

```
.
├── README.md                 本文件
├── LICENSE                   MIT 开源许可证
├── database/
│   └── lnfumi.sql            数据库结构与演示数据（凭证已占位化）
├── frontend/
│   ├── modules/lnfumi/       前端发布产物（低代码模块，含 remoteEntry.js）
│   └── landing/lnfumi/       系统级 PC / 手机版落地页
├── package/
│   └── lnfumi-app.zip        平台「应用导入」一键包
├── 项目信息.json              项目名称、路径、版本、链接、合并命令
├── 部署说明.md                部署步骤与凭证说明
├── 凭证清理报告.json           凭证占位化数量与占位符映射
├── app_manifest.json          平台应用清单
└── 发布清单.json              各文件 SHA256 与目录指纹
```

## 十、快速部署

1. 克隆平台源码并切到 `dev` 分支；
2. 按第八节把本项目合并到 `lnfumi/` 目录（或手工复制）；
3. 建库（MySQL 8，字符集 `utf8mb4`），导入 `database/lnfumi.sql`；
4. 按 `部署说明.md` 配置数据库连接、模型 API Key、短信与文件存储；
5. 启动平台后端与前端；
6. 用初始账号 `admin`、初始口令 `admin123` 登录，**首次登录后立即修改口令**，再按需重置其它账号。

## 十一、相关链接

| 入口 | 地址 |
|---|---|
| 公司官网 | http://www.ccunc.com/ |
| PC 落地页 | http://sopia.cc/libs/lnfumi/index.html |
| 手机版落地页 | http://sopia.cc/libs/lnfumi/index_m.html |
| 应用市场 | http://sopia.cc/app/kxltki/portal/dynamic/lc_yysc/visitor-yysc |
| 套件市场 | http://sopia.cc/app/kxltki/portal/dynamic/lc_tjsc/visitor-tjsc |

## 十二、重点页面截图

> 每个子系统选 2 个功能较复杂、界面较完整的重点页面，按子系统折叠展示，初始化全部展开，点击标题可收起。

<details open>
<summary><b>01 考试基础数据</b> · 基础数据总览看板 / 知识点树编排工作台</summary>

<img src="screenshots/01-jc-gaikuang.jpg" alt="基础数据总览看板" width="49%"> <img src="screenshots/01-jc-zhishishu.jpg" alt="知识点树编排工作台" width="49%">

<sub>左：基础数据总览看板（jc-gaikuang）｜右：知识点树编排工作台（jc-zhishishu）</sub>

</details>

<details open>
<summary><b>02 题库管理</b> · 试题批量标注工作台 / 题库结构看板</summary>

<img src="screenshots/02-tk-biaozhu.jpg" alt="试题批量标注工作台" width="49%"> <img src="screenshots/02-tk-jiegou.jpg" alt="题库结构看板" width="49%">

<sub>左：试题批量标注工作台（tk-biaozhu）｜右：题库结构看板（tk-jiegou）</sub>

</details>

<details open>
<summary><b>03 试卷管理</b> · 卷面编排工作台 / 组卷工作台</summary>

<img src="screenshots/03-sj-juanmian.jpg" alt="卷面编排工作台" width="49%"> <img src="screenshots/03-sj-zujuan.jpg" alt="组卷工作台" width="49%">

<sub>左：卷面编排工作台（sj-juanmian）｜右：组卷工作台（sj-zujuan）</sub>

</details>

<details open>
<summary><b>04 考试组织</b> · 教务考务工作台 / 考务总览看板</summary>

<img src="screenshots/04-jw-kaowu-gzt.jpg" alt="教务考务工作台" width="49%"> <img src="screenshots/04-kw-gaikuang.jpg" alt="考务总览看板" width="49%">

<sub>左：教务考务工作台（jw-kaowu-gzt）｜右：考务总览看板（kw-gaikuang）</sub>

</details>

<details open>
<summary><b>05 学生在线考试</b> · 学生学习工作台 / 作答行为核查工作台</summary>

<img src="screenshots/05-xs-xuexi-gzt.jpg" alt="学生学习工作台" width="49%"> <img src="screenshots/05-dt-xingwei-hecha.jpg" alt="作答行为核查工作台" width="49%">

<sub>左：学生学习工作台（xs-xuexi-gzt）｜右：作答行为核查工作台（dt-xingwei-hecha）</sub>

</details>

<details open>
<summary><b>06 教师阅卷工作端</b> · 教师阅卷工作台 / 成绩核定台账</summary>

<img src="screenshots/06-js-yuejuan-gzt.jpg" alt="教师阅卷工作台" width="49%"> <img src="screenshots/06-cj-heding-taizhang.jpg" alt="成绩核定台账" width="49%">

<sub>左：教师阅卷工作台（js-yuejuan-gzt）｜右：成绩核定台账（cj-heding-taizhang）</sub>

</details>

<details open>
<summary><b>07 考试数据分析</b> · 考试成绩分析 / 考试结果汇总看板</summary>

<img src="screenshots/07-cj-fenxi.jpg" alt="考试成绩分析" width="49%"> <img src="screenshots/07-jg-huizong.jpg" alt="考试结果汇总看板" width="49%">

<sub>左：考试成绩分析（cj-fenxi）｜右：考试结果汇总看板（jg-huizong）</sub>

</details>

## 十三、系统使用手册

[《高校在线考试管理系统使用手册》V6.7](manual/高校在线考试管理系统使用手册.docx)

Word 格式，覆盖第一章系统概述、第二章产品整体设计（含功能架构图）、第三章逐子系统逐菜单的操作说明与界面截图（84 个菜单、93 张截图）。

## 十四、开源许可证

本项目采用 **MIT** 许可证，许可证全文见 [LICENSE](LICENSE)。

- 允许：商业使用、修改、合并、发布、分发、再许可与私有化；
- 义务：保留版权声明与许可声明；
- 版权行：`Copyright (c) 2026 北京苏柏亚科技有限公司`。

## 十五、版本、范围与安全提示

- 版本：`V1.0.0`；发布单位：北京苏柏亚科技有限公司；咨询电话：010-60935298 / 4006630810。
- 未包含项：平台源码（见 AIcode `dev` 分支）、平台级模块（流程管理、系统监控、AI 辅助、低代码设计器）的源码说明、以及生产环境的对象存储与短信通道配置。
- **凭证安全**：本包中的 `MOCK_*`（含 `MOCK_API_KEY_PLACEHOLDER`、`MOCK_DB_PASSWORD_PLACEHOLDER`、`MOCK_SHARE_TOKEN_PLACEHOLDER`、`MOCK_SMS_ACCOUNT`、`MOCK_SMS_PASSWORD`、`MOCK_CREDENTIAL_PLACEHOLDER`、`MOCK_USER_PASSWORD_PLACEHOLDER`）**均为模拟占位符，不是真实可用凭证**，部署时必须替换为真实配置。
- 内置管理员 `admin` 的初始口令为 `admin123`（SQL 中保存其 BCrypt 哈希），部署后可直接登录，**首次登录后立即修改**；其余账号的 `sys_user.password` 为 `MOCK_USER_PASSWORD_PLACEHOLDER`，不能登录，需先通过平台口令重置功能设置真实口令。
- 数据库仍含演示业务数据，导入后请按需清理；不要公开分发含真实业务数据的应用包。
- 备案信息：京公网安备 11011502006198号 ｜ 京ICP备14033798号。
