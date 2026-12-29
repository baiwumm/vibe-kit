# Agent 工作流

本文件给要把一个条目（模板 / 组件 / 动效 / 风格）交给编码 Agent 的人使用。核心原则：**一次只做一个条目、一条分支、一个 PR**。不要让 Agent 在一次任务里批量生成多个条目。

条目有两种起点：你给出完整 brief（下面的任务提示词与三个阶段），或者只给一条粗指令、由 Agent 提案选题、你选定后再构建（「粗指令选题模式」）。两种起点共用同一套实现、自检与合并规则。

## 开始前

Agent 必须阅读：

- `AGENTS.md`
- `docs/template-spec.md`
- `docs/licensing.md`
- `docs/workflow.md`
- 对应的 issue / brief
- 如果任务包含提 PR：`.github/PULL_REQUEST_TEMPLATE.md`

人需要先确认：

- `type`、`slug`、`category`（`styles` 可省）和 `style` 已确定，`slug` 全站唯一（完整 brief 由你直接给出；粗指令选题模式下由你选定候选卡即视为确认）
- 如果 brief / 提示词没有写明分类：先按 `docs/workflow.md` 第 1 节的分类判定规则确定 `type`、`category`、`style`；仍不明确时向提出者确认，不要把 `npm run add` 的默认值当成分类结论
- 只有方向、没有现成 brief：走「粗指令选题模式」，由 Agent 提出候选卡、你来完成这次确认
- 条目范围清晰，第一版不会无限膨胀
- 参考来源合法，没有要求复制付费 prompt、DESIGN.md 或源码
- 素材来源可用，或允许 Agent 生成原创素材

## 可直接复制的任务提示词

把尖括号中的内容替换成实际信息：

```text
You are implementing ONE original item for the `vibe-kit` repository.

Repository root: <PATH>
Item type: <templates | components | motion | styles>
Item slug: <slug>
Category: <category for that type; omit for styles>
Primary style: <style-slug>
Working title: <title>

Brief (written in your own words):
<concept, audience, structure, interactions, visual direction, and scope>

Constraints:
- Read AGENTS.md, docs/template-spec.md, docs/licensing.md, and docs/workflow.md first.
- Keep all item files inside collections/<type>/<slug>/ and nowhere else for item code.
- Do not edit shared files (site/, scripts/, schema/, .github/) unless required; if required, explain why.
- Build an original implementation. Never copy paid template prompts, source, DESIGN.md specs, build kits, screenshots, or brand assets.
- Include meta.json (with type, slug, category [if not styles], style, and "$schema": "../../../schema/template.schema.json"), README.md, prompt.md, source files, and preview.<ext>. For `styles` also write an original substantive DESIGN.md and a JSON-object tokens.json.
- The demo is served at /<type>/<slug>/ (https://vibe.baiwumm.com/<type>/<slug>/). Use relative asset paths only (Vite base: './').
- Use npm and commit package-lock.json if the item has a build step; otherwise prefer static HTML/CSS/JS.
- Generate preview.<ext> with `npm run screenshot -- --slug <type>/<slug>` after building; it must be 1440×900 and under 1 MB. Do not crop or hand-capture it.
- After the item passes acceptance, regenerate prompt.md from the final accepted implementation and acceptance criteria (especially after UI or interaction tweaks). Follow docs/licensing.md section 4 for prompt sources.
- Run `npm run sync` FIRST so README showcase counts and .github/dependabot.yml reflect the current collections/<type>/<slug>/ directories.
- Run `npm run build -- --slug <type>/<slug>` and then `npm run screenshot -- --slug <type>/<slug>` (the screenshot script also updates _site/previews).
- Run `npm run validate`, `npm test`, `npm run screenshot -- --slug <type>/<slug> --check --verify-preview`, and `npm run check:gallery` and fix every failure. Run a full `npm run build` before finishing.
- The validator rejects secrets, local absolute paths, `.env` files, unfilled scaffold TODO placeholders, missing styles specs, invalid tokens.json structures or token colors missing from DESIGN.md, and non-MIT items without a substantive LICENSE file. Render checks reject external network requests (no external fonts/scripts/images).
- Do not commit node_modules, dist, _site, .env, or secrets.
- Do not add analytics, tracking, external fonts, third-party requests, API keys, or personal data.
- Do not create releases or tags, and do not change LICENSE, CODE_OF_CONDUCT.md, or SECURITY.md (except maintainer-only repository URL/contact updates after a rename).

Final report (match the pull request template):
- Files added or changed
- Commands run and their actual results
- Preview image path
- Prompt source and whether prompt.md was regenerated after acceptance
- Source and license notes (especially inspired-by or adapted)
- Known limitations or follow-up work
```

粗指令选题模式下，把选中的候选卡原文填入 `Brief` 一栏，作为冻结后的需求。

## 粗指令选题模式（Agent 提案，你选定）

只有方向而没有现成 brief 时（「做一个 templates 模板」），不必先写完整提示词：Agent 盘点现有目录后给出 3 张候选卡，你选定一张再开始构建。出卡发生在写任何文件之前，所以换一批或全部否决都没有清理成本；选中的卡就是冻结后的需求，也是验收时的对照物。

**什么时候走这个模式**

- 指令点名了 `type`，可附带 `category`、`style` 或一句方向，但没有给出具体概念。
- 指令已经写出具体概念（「做一个虚构陶艺工作室的店铺页」）时按完整 brief 处理，不出卡。
- 只说「做一个条目」而没点名 `type` 时，候选卡可以跨类型，但每张卡必须写明 `type` 与 `category`。

**流程**

1. **盘点（只读）。** 读取 `collections/` 下全部 `meta.json`，列出：该类型已填与空闲的 `category`、每个子类已用过的 `style`、每个现有条目的核心用途与交互。不联网找参考，不把任何第三方模板站、prompt、截图当作输入。
2. **提案并停下。** 把 3 张候选卡的完整内容贴在回复正文里，第 1 张是你最推荐的一张，并写明推荐理由；然后按下文「交互方式：弹窗优先，文本兜底」发起选择并等待。此时不创建目录、分支或文件。
3. **选定。** 选中一张卡即确认它的 `type`、`slug`、`category`、`style`。其他选择：
   - 「换一批」：换 3 张新的；连续两批都不合适时，建议改用完整 brief，或换一个模型出题。
   - 「1，但风格换成 X」：Agent 用一段话复述调整后的卡，然后直接构建。
   - 「你定」：直接采纳第 1 张（推荐卡）并构建。
   - 「都不对，我想要的是……」：转为完整 brief 模式。
4. **构建。** 在干净的 `main` 上写全 `meta.json`（`source.type` 为 `original`，`models` 填本次会话的 `host:model`，model 用规范展示名），运行 `npm run add -- <type>/<slug> --scaffold-only` 生成骨架并切到条目分支，然后按阶段二实现源码与文档。
5. **Draft PR。** 按阶段三自检，再按下面的「提交与 Draft PR」提交并打开 **Draft PR**。条目此时尚未验收，PR 正文里的人工审查项保持未勾选。
6. **验收与定稿。** 你对照选中的卡验收演示；需要修改时在同一分支返工。验收通过后，Agent 按最终成品和验收标准重写 `prompt.md`，视觉有变化就重新截图，在条目 `README.md` 的 `Build history` 记录「选题由 Agent 提案、维护者选定；验收后按成品校准 `prompt.md`」，推送并把 Draft 转为正式 PR。合并始终由维护者完成；否决时关闭 PR 并删除分支。

**交互方式：弹窗优先，文本兜底**

- **宿主提供交互式提问工具时用它。** 单选题、选项列表一类（例如 `AskUserQuestion`）都算。出卡后发起一次单选：选项是 3 张卡加「换一批」，顺序和编号与正文里的卡一致；每个选项的标题用卡的 `slug`，描述用「概念」那一句话，推荐卡标「推荐」。
- **完整卡片仍然留在正文里。** 选项文字放不下四行内容，弹窗只负责选，不负责读。工具支持给选项附长文本预览时，可以把整张卡放进预览，但正文里仍要有一份。
- **留出自由输入。** 工具自带「其他」输入就够；没有的话加一个「我来给 brief」选项。它们对应「1，但风格换成 X」「都不对，我想要的是……」这类回复。
- **只问这一个问题。** 不要把风格、范围拆成第二、第三个问题。
- **没有这类工具时静默退回纯文本。** 正文出卡后直接等待回复编号；工具调用失败也按这种方式处理。不解释、不声明宿主不支持弹窗。

**候选卡格式**

每张卡四行，放在一个代码块里。第 1 张是推荐卡，多一行 `推荐理由`：

```text
1. <slug> · <type>/<category> · style <style>
   概念：<一句话，写明虚构主体与受众>
   最接近：<全库中最接近的现有条目 slug>；差异：<一句话>
   范围：<区块 / 交互 / 机制清单，不超过该类型的范围上限>
   推荐理由：<一句话，说明为什么它排第一>
2. <slug> · …（四行，同上，不含推荐理由）
3. <slug> · …（四行，同上，不含推荐理由）
```

示例（对应指令「做一个 templates 模板」，内容为示意）：

```text
1. clay-studio-shopfront · templates/ecommerce · style warm-paper
   概念：虚构独立陶艺工作室的店铺页，面向直接售卖手作器物的小工作室
   最接近：无（ecommerce 子类为空）
   范围：商品网格、详情抽屉、购物车侧栏
   推荐理由：补上唯一还空着的 ecommerce 子类，warm-paper 在 templates 里也还没用过
2. water-plant-qa-dashboard · templates/dashboard · style blueprint
   概念：虚构小型水厂的日检看板，面向值班工程师
   最接近：kanban-project-board-app；差异：只读指标与异常时间线，没有拖拽看板
   范围：指标总览、异常时间线、班次交接备注
3. offline-notes-launch · templates/landing-page · style editorial
   概念：虚构离线笔记应用的发布页，面向注重隐私的写作者
   最接近：aurora-coming-soon；差异：完整功能叙事，不是倒计时预告页
   范围：首屏、三个功能区块、定价、页脚
```

**提案约束**

- **填空优先。** 指令没点名 `category` 时优先选空闲子类，并让填空的这张成为推荐卡；3 张卡不必挤在同一个子类，其余取条目最少的子类。没有空闲子类时全部取条目最少的子类。
- **不撞车。** 概念必须在用途和核心交互上区别于同子类的每个现有条目，并写出全库中最接近的条目与差异；已有相同核心概念的题目不再提案。`slug` 全站唯一。
- **风格只用现有标签。** 优先该子类还没用过的风格，且只用 `site/locales/zh.mjs` 与 `en.mjs` 的 `styleLabels` 里已有的标签。新标签要补双语展示名（共享文件），只有你在选卡时明确同意才可以用。
- **范围取下限起步。** 模板 3～5 个核心 section；组件 1 个核心交互与状态；动效 1 个 60fps 视觉机制。
- **默认不出的题。** `styles` 条目、3D / WebGL / 着色器、物理弹簧类交互最依赖审美判断与视觉自评，默认不进候选卡；需要时由你点名，或改用完整 brief。
- **技术栈沿用现状。** 优先静态 HTML/CSS/JS；确需工程构建时只用现有条目已有的依赖，新依赖必须先征得同意。
- **内容全部虚构。** 主体、人物、品牌、包名、链接均为虚构，外链只用 IANA 保留域名（如 `example.com`）；`source.type` 只能是 `original`。

**免确认变体**

只有指令明确写了「不用确认」「你定」，或任务本身无人值守时，Agent 才可以自己选定并直接构建，并且收紧为：只在空闲子类里选、范围取下限、只用现有风格标签、不引入新依赖。选中的卡原样写进 commit 正文与 PR 正文，并注明「选题未经确认」。其余步骤（Draft PR、验收后定稿、人工合并）不变。

**你常用的指令**

| 你想做的事 | 指令 |
| --- | --- |
| 日常：出卡后选一个 | `做一个 templates 模板` |
| 收紧范围（换新模型或不确定能力时先这样写） | `做一个 components/forms 组件，风格 swiss` |
| 给方向、不定概念 | `做一个暖色纸质的电商模板，产品是虚构的` |
| 不被打扰 | `做一个 motion 动效，不用确认，你定` |
| 只要选题、不要构建 | `给我 3 个 templates 的选题候选，先不构建` |
| 换模型施工 | `按 issue #<n> 的选题卡实现` |

出题与施工可以分开：把选中的卡用 Item idea 表单存成 issue，之后任何模型、任何会话都能按卡实现。

**按模型放宽口径**

指令越粗，Agent 需要自己补的越多。面对新模型或不确定能力的模型，先用点名子类与风格的窄口径；它在你的验收中连续几个条目首轮通过，再放开到只点名类型。首轮通过率与返工轮数不必另外记录：`meta.models` 标明了每个条目的模型，PR 中首次验收意见之后的提交数就是返工轮数。你是否经常直接采纳推荐卡，也是同一个信号：推荐卡屡屡被你换掉，说明这个模型的选题判断还不值得放手。

**提交与 Draft PR**

`npm run add` 不带 `--no-pr` 时的三个确认只能由人来回答，而本模式的验收发生在 PR 之后，所以不要让 Agent 代答，改为手工完成：

```bash
npm run add -- <type>/<slug> --no-pr                                 # sync、build、screenshot、validate、test、渲染检查
npm run screenshot -- --slug <type>/<slug> --check --verify-preview  # 已提交预览与当前构建一致
npm run check:gallery                                                # 画廊页面与浏览器交互
npm run build                                                        # 提交前的完整构建
```

1. 提交信息按 `AGENTS.md` 的规则写：`feat(<type>): add <slug>`，正文附上选中的卡原文与一行 `- Prompt source: agent-proposed topic, selected by the maintainer`，末尾带规范的 `Co-authored-by` 与 `Assisted-by`（模型名取自当前会话，model 用规范展示名；拿不到就停下来问，不要猜）。
2. 只暂存 `collections/<type>/<slug>/`、`README.md`、`README.en.md`、`.github/dependabot.yml`，通过 `normalize.mjs check --require-assisted-by` 后提交并推送。
3. 用 `gh pr create --draft --base main` 打开 Draft PR，正文套用 PR 模板：Prompt source 选 agent-proposed topic，人工审查项保持未勾选，顶部注明「Awaiting maintainer acceptance」。
4. 验收通过并定稿后执行 `gh pr ready`，合并交给维护者。

## 阶段一：冻结需求

- 确认 `type`、`slug`、`category`、`style`、目标受众和核心体验；提示词未指定分类时先按 `docs/workflow.md` 第 1 节判定，仍不明确就问提出者。
- 把参考网站当成灵感：记录 URL，但不要复制它的文案、DESIGN.md、布局或素材。
- 控制第一版范围：模板写 3～5 个核心 section；组件聚焦 1 个核心交互与状态；动效聚焦 1 个 60fps 视觉机制；风格写清色板/字体/间距/圆角/动效体系。
- 粗指令选题模式下，选中的候选卡就是冻结后的需求：实现与验收都以它为准；需要超出卡片范围时先说明，得到同意后再改。

## 安全边界

条目代码会在访客浏览器里运行，项目型条目的构建会在 CI 里执行 `npm ci` 与 `npm run build`。

- 不引入统计、追踪、第三方请求、外链字体或远程脚本。
- 不写入密钥、令牌、`.env`、内网地址或他人隐私信息，示例一律用假值。
- 不执行来源不明的安装脚本；新增依赖前确认包名、来源和许可证。
- 不改动 `LICENSE`、`CODE_OF_CONDUCT.md` 或 `SECURITY.md` 政策正文（`SECURITY.md` 的仓库链接与联系方式仅由维护者更新），也不创建 release 或 tag。
- 发现安全问题不要在 issue 里描述细节，按 `SECURITY.md` 走私密渠道。

## 阶段二：实现

- 先搭结构，再补样式和交互；优先静态实现，确实需要框架时才使用。
- 使用语义化 HTML、清晰的标题层级、图片 `alt`、表单 `label` 和可见的键盘焦点。
- 至少检查 1440、768、390 三个宽度；避免横向滚动；尊重 `prefers-reduced-motion`。
- 资源使用相对路径（Vite 设置 `base: './'`）。
- `meta.json` 写全 `type`、`slug`、`style`、`category`（非 styles），如实填写初版 `models`（无法确认则省略；model 用规范展示名，见 `docs/template-spec.md`）。先构建，再用 `npm run screenshot -- --slug <type>/<slug>` 生成预览图。UI 或交互微调后，验收完成时按最终成品重新生成 `prompt.md` 与预览图。

## 阶段三：自检

```bash
npm install                                   # 首次，安装截图工具
npm run setup:hooks                           # 首次安装 pre-commit 与 commit-msg 钩子（提交时校验 trailer 与规范模型名）
npm run sync                                  # 先同步 README showcase 与 dependabot（新条目缺预览时可加 -- --slug <type>/<slug>）
npm run build -- --slug <type>/<slug>
npm run screenshot -- --slug <type>/<slug>
npm run validate
npm test
npm run screenshot -- --slug <type>/<slug> --check --verify-preview
npm run check:gallery
npm run build                                 # 提交前再跑一次完整全量构建
npm run preview
```

（若新条目刚写完骨架还没有预览图，`npm run validate` 会提示缺预览；因此顺序必须是**先 build + screenshot 生成预览，再 validate**。）

粗指令选题模式用 `npm run add -- <type>/<slug> --no-pr` 一次跑完 sync、build、screenshot、validate、test 与渲染检查，再补跑 `--check --verify-preview`、`check:gallery` 与完整 `npm run build`，然后按「提交与 Draft PR」手工提交。

打开 `http://127.0.0.1:4173/<type>/<slug>/` 与对应分类列表页 `http://127.0.0.1:4173/<type>/` 检查：

- 控制台无报错、网络面板无 404、三档宽度无横向滚动
- 键盘可操作主要交互，焦点样式可见，动效尊重减少动态偏好
- 预览图来自当前构建；`prompt.md` 与 `DESIGN.md`（如有）描述的是最终版本
- 运行 `npm run sync` 后，提交前再跑一次完整 `npm run build` 与 `npm test`

## 常见失败

| 症状 | 处理 |
| --- | --- |
| 本地正常，发布后资源 404 | 演示在 `/<type>/<slug>/` 下，检查是否用了 `/assets/...` 根绝对路径；改为相对路径 |
| `type` 校验失败 | `meta.type` 必须等于所在目录 `collections/<type>/` 的 `<type>` |
| `category` 校验失败 | 子分类词表按 type 分开，查看 `docs/template-spec.md` 对应表格 |
| 提示词没写分类，或 `npm run add` 默认值不符合预期 | 按 `docs/workflow.md` 第 1 节分类判定规则确定；仍不明确先问提出者，不依赖 CLI 默认值（`type` 默认 `templates`、`category` 默认词表第一项、`style` 默认 `minimal`） |
| 缺少 `DESIGN.md` / `tokens.json` | `styles` 类型必须提供原创 DESIGN.md（≥200 字符）与 JSON 对象 tokens.json |
| README 或 dependabot 过期报错 | 运行 `npm run sync` 自动重写（新条目手工内循环顺序：sync → build → screenshot → validate） |
| 预览图缺失、过期或尺寸不符 | 先 `npm run build -- --slug <type>/<slug>`，再 `npm run screenshot -- --slug <type>/<slug>`，用 `--check --verify-preview` 复核；不要手裁 |
| 校验提示可疑密钥、本机路径或 `.env` | 删除并改用假值，密钥需轮换 |
| 非 MIT 条目缺 LICENSE | 在条目目录放完整许可证正文文件 |
| Agent 改了共享文件 | 说明原因，或拆成独立共享改动 PR |
| `prompt.md` 仍是初稿 | 验收后按最终成品和验收标准重新生成 |
| Agent 没出卡就建了目录或分支 | 停止并丢弃未提交的脚手架，按「粗指令选题模式」先出卡再动手 |
| 候选卡与现有条目撞车 | 「换一批」，或改为完整 brief |
| Draft PR 里的人工审查项被 Agent 勾选 | 取消勾选；验收之前这些项只能由维护者确认 |
| 免确认模式的选题没有留痕 | 选中的卡必须原样写进 commit 正文与 PR 正文，并注明未经确认 |

## 批量构建原则

不要告诉 Agent “一次生成 10 个条目”。批量推进时每个条目单独 issue、单独分支、单独 PR、独立通过校验与审查。粗指令选题模式同样是「一次一个条目」：需要连续产出时，完成一个条目的 Draft PR 后再为下一个出卡。
