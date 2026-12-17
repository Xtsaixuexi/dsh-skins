# Agent Note: 2026-12-14 皮肤收录与契约维护轮

Status: implemented

## Problem

本轮处理 `zhu1090093659/dsh-skins` 全部 3 个开放 PR（远端 `main` 基线 `3b976cd`，当前宿主基线 DSH `0.3.0-rc.1`）：`#116`（`DennSDV`，`docs(contracts): name the kind badge and the isolation mark of a card`，head `0d39552`）、`#119`（`zeusxx`，`feat(skins): add Ink & Celadon (墨瓷)`，head `2580ae2`）与 `#120`（`LiangTian-cs`，`feat(skins): add Pujing (普鲸)`，head `05e27e8`）。三者均无协作者正式 review；本轮 `Submission policy` 与 `Auto-assign PR reviewers` 在 `pull_request_target` 上出现 `startup_failure`，3 个 PR 的 `CI` 运行处于首次贡献者 `action_required` 状态，因此本轮在本地手工按 `scripts/submission-policy.mjs`、`scripts/verify-evidence.mjs`、`scripts/dsh-skin.cjs` 及多模态视觉评审流程完成全部闸门核验。

## Decision

- **`#116`、`#119`、`#120` 均提交 `REQUEST_CHANGES`，本轮无合入提交，也不提前放行这 3 个 PR 的 `action_required` CI。**
- **`#116`（契约文档）：因过早登记仓外私有包并改写官方契约行而退回。** `dsh-tasks-flow`（`@local/dsh-tasks-flow`）仅存在于作者个人仓库 `DennSDV/tasks-flow`，既不在 `dsh-web` 仓内也未发布到 npm 或收录进 `dsh-community-plugins`，皮肤中心无消费方；同时 diff 直接修改了官方 `task-board` 拥有的 `card` 行（`contracts/semantic-attrs-v1.md:97`），引入外部专有属性且新增 `card-type` 与既有 `card-kind` 语义重叠。
- **`#119`（`Ink & Celadon / 墨瓷`）：三项内容闸门与美学评审通过，因 DSH `0.3.0-rc.1` 原生 Tooltip 文本对比度缺陷退回。**
  - 已通过项：提交者与主题不触碰 `.github/submission-policy.json`；PR 描述两张截图与 `evidence/ink-celadon-{light,dark}.png` SHA-256 逐字节一致（且与 `zeusxx/dsh-ink-celadon@v1.0.0` 的 `skin.css`/`patches.css` 一致）；纯 CSS 主题的 MIT 与 OnePage `NOTICE` 归属完整；单批次视觉评审 4 图（`evidence/` + `preview/{light,dark}.jpg`）评定为「通过」；`dsh-skin.cjs validate` 与目录加载均无错误，零 hooks、零 emoji。
  - 阻塞项：`skins/ink-celadon/skin.css:108-109,253-254` 将 `--dsw-alias-tooltip-bg` 设为浅奶油色（`#f7f0dd` / `#f2ead4`），仅写了 `--dsw-alias-tooltip-fg` 而漏写了官方 `@deepseek-ai/dsh-client-ui-primitives/src/client/Tooltip.module.css:17-18` 实际消费的 `--dsw-alias-tooltip-label`（默认白色）；叠加 `patches.css:190-222` 依赖的 `_bubble_44yfq` / `_bubble_gm1ra` 哈希在 `0.3.0-rc.1` 已失效（现为 `.GmDIwq_bubble`），导致原生 Tooltip 白字浅底不可读。补齐 `--dsw-alias-tooltip-label`（并可选用 `[role="tooltip"]` 兜底）后即可合入。
- **`#120`（`Pujing / 普鲸`）：因 Gate 2 第三方改绘授权未落实、Gate 1 缺少对话态实机证据与 Gate 3 浅色按钮低对比度退回。**
  - 已通过项：SHA-256 证据链逐字节一致；视觉核验确认为蓝发女仆鲸鱼娘女性角色，不涉及违禁 DeepSeek 男性形象类别；`dsh-skin.cjs validate` 与目录加载通过且全程零 `[class*=...]` 哈希选择器。
  - 阻塞项：其一，PR 清单未勾选再分发授权项，`assets/pujing.webp` 由 AI 参考匿名 QQ 群投稿改绘《普鲸》重绘，叠加《明日方舟》15-16 普瑞赛斯构图与上善/ZipZipPipe 鲸鱼娘女仆设计，且作者在 `NOTICE`、`README` 与 `skin.json` 明确标注「改绘作者和再分发许可尚未核实」，不满足 `CONTRIBUTING.md` 版权与再分发授权闸门；其二，两张 `evidence/` 均为旧版 DSH `0.1.1-rc.2` 的空会话欢迎页，未验证描述宣称的对话态背景淡化、章节印记隐去与气泡/代码可读性；其三，视觉评审（5 图：`evidence/`、`preview/`、`assets/pujing.webp`）评定为「需修改」，`evidence/pujing-light.jpg` 中输入框上方「选择工作区」「标准模式」按钮直接压在偏暗发丝阴影上对比度偏低；另顺带指出 `patches.css:1-5` 需对 `[data-sidebar-collapsed]` 关闭 `backdrop-filter`，避免窄屏侧栏收起态残留 52px 模糊竖条。

## Alternatives considered

- **因 `#119` 视觉观感、证据链与版权均已通过，先合入上线再由作者另提 PR 修 Tooltip 对比度。** 否决：`--dsw-alias-tooltip-label` 缺失叠加 `_bubble_*` 哈希失效在当前 DSH `0.3.0-rc.1` 宿主上会让所有原生 Tooltip 呈约 1.13:1 的白字奶油底，与历史缺陷 `#1515` / `#72` 同类，属于用户立即可见的可用性退化；作者仅需在 `skin.css` 补两行变量即可一次性修净，不应带缺陷上架。
- **因 `#120` 作者诚实披露了参考来源并声明版权责任归贡献者，先予收录上架。** 否决：按 `CONTRIBUTING.md` 与皮肤收录闸门，贡献者责任声明不能替代可核验的素材出处与再分发授权；匿名改绘作者不明、PR 清单明确未勾选再分发许可时，维护者不得以「先上架再补许可」放行。
- **批量批准 `#116`、`#119`、`#120` 的 `action_required` CI 后再退回。** 否决：三者在本地静态与内容闸门核验阶段即已确认阻塞，待作者按意见更新新提交后再放行 CI 更合理。

## Consequences

- `dsh-skins` `main` 分支本轮除本 Note 外无 `skins/` 目录改动，因此主仓 `dsh-web` 本轮不移动 `satellites/dsh-skins` 钉版（另 `main` 上较 `dsh-web` 既有钉版 `53e2904` 仅领先一笔插件代码修复 `3b976cd`，同样不涉及 `skins/` 市场内容）。
- `#116`、`#119`、`#120` 均停留在 `CHANGES_REQUESTED` 等待作者更新；`#119` 仅余 Tooltip 文本色一项阻塞，修复后可快速复核并放行 CI 合入。
- 未验证边界：本轮未在带真实桌面窗口的 DSH `0.3.0-rc.1` GUI 中动态安装 `#119` / `#120` 截屏验证，技术与视觉结论基于 `dsh-skins` 安全管道、宿主 `Tooltip.module.css` 源码及 PR 提交的实机与预览图单批次实读得出。
