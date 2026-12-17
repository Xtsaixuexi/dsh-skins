# Agent Note: 2026-12-16 皮肤收录维护轮

Status: implemented

## Problem

本轮处理 `zhu1090093659/dsh-skins` 全部 4 个开放 PR（起始远端 `main` 基线 `8602116`，当前本机宿主基线 DSH `0.3.0-rc.1`，仓内 devDependencies 为 `0.3.0-rc.2`）。4 个 PR 经核实均无协作者正式 review，无账号命中 `.github/submission-policy.json` 封禁名单：

- 2 个 PR 在上轮 2026-12-14 `CHANGES_REQUESTED` 后无新提交（`#116` `DennSDV` 契约文档 `0d39552`；`#120` `LiangTian-cs` `Pujing / 普鲸` `05e27e8`，作者已评论表示正在核实同人授权、调整对比度与补拍新版截图并希望先保留 PR），保持等待作者更新，不重复评论。
- 1 个反馈更新 PR（`#119` `zeusxx`，`Ink & Celadon / 墨瓷` `v1.0.1`，head `4581a9b`）。
- 1 个新皮肤收录 PR（`#122` `Xtsaixuexi`，`Whale Desk 1.1.3`，head `fd3f119`，对应历史 `#111` 修订重提）。

与上轮相同，本轮 `Submission policy` 与 `Auto-assign PR reviewers` 在 `pull_request_target` 上仍出现 `startup_failure`，首次贡献者 `CI` 处于 `action_required` 状态，因此本地按 `scripts/submission-policy.mjs`、`scripts/verify-evidence.mjs`、`scripts/dsh-skin.cjs`、宿主源码对照与单批次多模态图像实读完成全部闸门核验，仅在确认可合入后放行 `#119` 的 GitHub Actions CI。

## Decision

- **批准、放行 CI 并 squash 合入 `#119`（`6d5a0b8`，`Ink & Celadon / 墨瓷` `v1.0.1`），目录由 66 套增至 67 套：**
  - 上轮唯一阻塞项与全部三项非阻塞建议均在 `4581a9b` 落实到位：`skins/ink-celadon/skin.css:158-162,258-260` 已在明暗 `body` 层补齐 `--dsw-alias-tooltip-label`（实算对比度亮色 10.33:1、暗色 10.09:1，键帽 8.96:1 / 9.14:1）；`skins/ink-celadon/patches.css:174-180` 移除失效的 `_bubble_*` 与 `_card_*` 哈希并改用 `[role="tooltip"][data-side]` 及宿主 HoverCard 变量；合并重复的 `.cm-qstrip` / `[data-queue-dock]` / `[data-question-key]` 布局规则；`skin.css:2` 许可注释改指 `NOTICE`。
  - 核验通过：`submission-policy.mjs` 与 `verify-evidence.mjs` 全通过（两张证据图 SHA-256 逐字节一致，且 `skin.css`/`patches.css` 与上游 `zeusxx/dsh-ink-celadon@v1.0.1` 逐字节一致）；`validateSkinManifestV2`、`loadSkinCatalog`、`auditTokenContract` 与 `transformSkinCss` 零错误零违例；4 图单批次视觉复审评定为「通过」；放行 CI（run `49203829396`）全绿后合入。
- **对 `#122`（`Whale Desk 1.1.3`）提交 `REQUEST_CHANGES`，暂不合入、不提前放行 `action_required` CI：**
  - 已通过项：落实 `#111` 唯一版权阻塞（`NOTICE`、`LICENSE-ARTWORK`、`README.md`、`README.zh.md`、`ARTWORK.json` 与 PR 描述统一为非官方同人二创、个人非商业使用、贡献者承担责任口径，删除矛盾授权措辞）；4 张 `evidence/whale-desk/*.jpg` 与 PR 公开链接 SHA-256 逐字节匹配；`preview/{light,dark}.jpg` 版本号更新至 `1.1.3`；单批次实读 13 图（4 张实机证据 + 2 张预览 + 7 张核心/抽检素材）评定美学为「通过」且确认无违禁深蓝男性形象；`dsh-skin.cjs validate` 零错误、455 个 SVG 零脚本安全隐患。
  - 3 项 DSH `0.3.0-rc.1` 兼容性阻塞：
    1. 深色模式原生 Tooltip 不可读：`skins/whale-desk/skin.css:198-199` 在 `body[data-ds-dark-theme]` 将 `--dsw-alias-tooltip-bg` 设为 `#f1eaf1`，仅写 `--dsw-alias-tooltip-fg` 而漏设宿主 `Tooltip.module.css` 消费的 `--dsw-alias-tooltip-label`（默认 `#ffffff`），导致白字浅底对比度仅 1.18:1（与 `#119` 上轮退回口径一致）。
    2. 窄屏侧栏收起态残留 52px 不透明遮挡：`skins/whale-desk/patches.css:6676` 对 `:is([data-pane="sidebar"], [class*="sidebarCol"])` 写死 `background: var(--desk-paper) !important` 且未排除 `[data-sidebar-collapsed]`，作用域转换后优先级压过 `dsh-web-all` 收起态透明规则（与 `#108` 退回口径一致）。
    3. CSS Modules 哈希类名全面失效：`patches.css` 硬编码 575 个旧版 `0.2.1-rc.2` 哈希类名（其中第 6610-7037 行 Whale Desk 润色层占 89 个，含 1.1.3 新增的 `.xD_KDq_actions`），对照本机 DSH `0.3.0-rc.1` 产物命中数为 0/575，且 `evidence/` 截图滞后于 `0.2.1-rc.2`，当前宿主安装后润色层与 12 张设置页插画不会生效。
  - 同步给出的强建议：总目录 494 文件 / 98.69 MiB 无法打包单文件下载且 `assets/LXGWWenKai-Medium.ttf` 单文件 24.20 MiB 逼近市场 25 MiB 硬上限，建议转 `.woff2`（省 ~17 MiB）、将 13 张内嵌 PNG 的 SVG 改为 WebP（省 ~40 MiB）、清理 40 个未引用孤儿文件（2.58 MiB，含未记入 `ARTWORK.json` 的 `assets/diy-generated/cover.svg` 与 `assets/diy-title.svg`），顺手移除 `[data-gitgraph-chip]`、替换 4 处勾叉符号、提亮暗态 `signature.svg` 并同步最新 `main`。
- **`#116` 与 `#120` 无新提交，保持原样开放，不重复评论。**

## Alternatives considered

- **因 `#122` 已落实 `#111` 提出的版权口径且实机截图在 `0.2.1-rc.2` 观感通过，直接合入上架再让作者后续适配 `0.3.0`。** 否决：仓库与用户宿主已升级至 DSH `0.3.0-rc.1` / `0.3.0-rc.2`，`#122` 在当前宿主上存在白字浅底 Tooltip（1.18:1）、窄屏收起态 52px 遮挡与 575 个哈希类 0 命中的明确退化，与上一轮退回 `#119` 及历史退回 `#108` 的标准必须保持一致；同时 24.20 MiB 单文件字体极接近 25 MiB 资产上限，趁本轮一并收口风险更低。
- **提前放行 `#122` 的 `action_required` CI。** 否决：静态与源码审计已确认三项阻塞，待作者修订适配 `0.3.0` 并补拍新版实机截图后再放行对应 head 的 CI。

## Consequences

- `dsh-skins` 远端 `main` 收录 `skins/ink-celadon/`（`6d5a0b8`），目录增至 67 套，开放 PR 队列由 4 个降至 3 个（`#116`、`#120`、`#122`）。
- 本 Note 推送至 `origin/main` 后，主仓 `dsh-web` 需将 `satellites/dsh-skins` 钉版推进至最新远端 `main` tip 并重建 `market/dist` 推入 `origin/dev`，确认 `deploy-market.yml` 跑绿后即在 `dsh-market.com` 上架 `Ink & Celadon`。
- 未验证边界：本轮未另起真实桌面窗口对 `#119` 或 `#122` 进行动态 Tooltip/HoverCard 悬停与 390px 窄屏截屏，`#119` 结论基于 DSH `0.3.0-rc.1` 宿主样式源码、CSS 转换管线对比度实算、4 图单批次视觉复审及 GitHub Actions `0.3.0-rc.2` CI 全绿结果得出。
