# Songfeng Retreat — 松风听海茶宿

A Wabi-Sabi seaside tea-retreat landing page for the fictional **Songfeng Retreat** (松风听海) on Shengsi Island: a poetic Chinese serif hero with an editable booking bar, three room cards with a detail dialog, four tidal tea-ritual tabs, an island walking loop and a locally saved guest note wall.

Static `html` + `css` + `javascript` + `webp` template in the `wabi-sabi` style (`templates/landing-page`), fully self-contained with no runtime dependency and no external requests.

## 定位与适用范围

面向精品民宿、茶宿、独立酒店与生活方式品牌的中文落地页模板。全站以暖纸色 (`#efeae0`)、墨褐 (`#22201c`) 与陶土红 (`#8e523a`) 构成克制的东方侘寂气质：宋体大标题、英文衬线斜体副题、细线分隔、极宽松留白与摄影大图。所有品牌、人物、地址、价格与留言均为虚构，演示价格为示意。

## 页面结构与关键交互

| 区块 | 内容 | 交互 |
| --- | --- | --- |
| 顶部导航 | 印章标识「隐」+ 松风听海、四个锚点导航、坐标与「预订茶宿」按钮 | 平滑锚点跳转；≤760px 折叠为汉堡菜单（`aria-expanded`）；当前区块高亮 |
| 首屏 Hero | 竖排诗句大标题「听海入室，坐看云起。」、英文斜体副题、品牌介绍、日期/人数预订条；右侧 1600×1107 装裱主图 + 三张缩略图条 | 日期切换自动校正离店最小日期并实时重算晚数、可订房间与起价；提交「查看空房」校验日期并滚动至房型区、脉冲高亮可订房型；主图支持左右箭头按钮、圆点指示器、键盘 ←/→ 切换三张主视觉 |
| 山海十二间理念 | 标题、两段文案、4 个数字统计（12 间 / 0 台电视 / 2 分钟到海 / 4 时辰茶席） | 静态 |
| 山海居所房型 | 海雾汤屋 ¥1,680、松风独栋 ¥2,280、竹影茶寮 ¥1,480 三张房型卡，显示实时「N 晚合计 ¥×」 | 「查看此间」打开 `<dialog>` 房型详情（大图、描述、面积/可住/晚价、设施标签、合计）；`Esc`/点击遮罩/关闭按钮关闭并把焦点还给触发按钮 |
| 四时茶席 | 卯时/午时/酉时/戌时四个时辰标签页，展示对应时辰、潮汐状态、茶名、短诗与茶点 | WAI-ARIA `tablist` + `tab`/`tabpanel`；鼠标点击与键盘 ←/→/Home/End 切换，roving tabindex |
| 岛屿风物 | 东崖徒步 3 个站点的编号列表（听涛台 / 礁石茶亭 / 无人小湾） | 静态 |
| 旅人手帖 | 4 张预置虚构手帖卡片 + 访客留言表单；数据只存 `localStorage` | 提交后把留言即时贴上手帖墙（最多保留本人 2 张）、90 字计数、`ARIA role=status` 提示；「撕下我的手帖」清空本人留言；可用「选这间 · 填写预订」进入预订弹窗 |
| 预订弹窗与回执 | 房型详情弹窗选择后打开预订 `<dialog>`：核对摘要、称呼与联系方式输入、生成入住回执（编号与明细） | 原生 `<dialog>` 焦点圈定，表单提交后本地生成 `SF-YYYYMMDD-XXXX` 回执，不发送任何网络请求 |
| 页脚 | 品牌、虚构地址与电话、演示声明 | 静态 |

## 本地运行

纯静态条目，无 `package.json` 与构建步骤（字体已预先子集化并提交在 `fonts/`）。

```bash
# 仓库根目录先构建画廊（首次）
npm run build -- --slug templates/songfeng-hai-retreat
npm run preview
# 打开 http://127.0.0.1:4173/templates/songfeng-hai-retreat/
```

也可直接用任意静态服务器托管本目录并打开 `index.html`。所有资源路径均为相对路径（`./styles.css`、`./app.js`、`./assets/*.webp`、`./fonts/*.woff2`），可运行在 `/templates/songfeng-hai-retreat/` 子路径下。

## 素材与字体来源

- **图片**：`assets/room-mist.webp`、`room-dusk.webp`、`tea-ritual.webp`、`island-path.webp` 为本条目原创、由内置文生图服务生成的 **AI 生成概念图**（1600×1107 WebP）；图像原本的「AI 生成」水印完整保留在装裱白卡边右端的白底块内，并在页面图注栏与图片说明中同步标注“AI 生成概念图”。无第三方图库、品牌或真实人物素材。
- **中文字体**：**Noto Serif SC**（思源宋体，SIL Open Font License 1.11，`fonts/OFL-NotoSerifSC.txt`），下载自 Google Fonts 官方仓库并仅按本页实际用字子集化为 `fonts/NotoSerifSC-subset.woff2`（可变字重 200–900）。
- **西文字体**：**Instrument Serif**（OFL，`fonts/OFL-InstrumentSerif.txt`）与 **IBM Plex Mono**（OFL，`fonts/OFL-IBMPlexMono.txt`），自托管 woff2。
- **代码、布局、文案与插画标识**：全部原创，`source.type: original`，MIT 许可。没有复制任何第三方模板的 prompt、DESIGN.md、截图或源码；无外部网络请求、统计脚本或追踪。

## 已知限制

- 所有价格、可订状态、地址、电话与预订回执均为前端演示逻辑与虚构内容，不连接后端、支付或库存系统；预订规则（4 位仅可选松风独栋、超过 7 晚海雾汤屋暂不可订）为示意规则。
- 手帖与本人留言保存在浏览器 `localStorage`，换设备或清除站点数据后不保留；存储不可用时自动退回仅内存状态。
- 图片中的「AI 生成」标注为图像生成服务自带水印，不得移除；正式上线时请根据当地法规替换为自身拍摄素材或保留标注。
- 字体只包含本页用字子集；若后续改写文案引入新汉字，需要重新子集化（未覆盖字符会回退到系统衬线字体）。

## 构建历史

- **2026-12-29 — 初版（粗指令选题模式，待维护者验收）**
  - 选题由 Agent 在粗指令选题模式中提案，经维护者在三张实景草稿图（方案 1「东方侘寂 · 山海隐宿」）中选定：`songfeng-hai-retreat` · `templates/landing-page` · `style wabi-sabi`。
  - `source.type: original`；未参考任何第三方站点、prompt 或截图。
  - 初版 `prompt.md` 与实现同步起草；按粗指令选题流程，验收通过后需按最终成品与验收标准重新校准 `prompt.md` 并在本节记录验收信息。
