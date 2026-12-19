# Agent Note: 2026-12-19 皮肤收录维护轮

Status: implemented

## Problem

本轮处理 `zhu1090093659/dsh-skins` 全部 3 个开放 PR（起始远端 `main` 基线 `438f7a3`，本机宿主 DSH 0.3.0-rc.4）。3 个 PR 经核实均无协作者正式 review：

- `#122`（`Xtsaixuexi`，`Whale Desk 1.1.3`，head `e507a1228d`）是上一轮 2026-12-16 `CHANGES_REQUESTED` 后的反馈更新，新增 3 个提交（`88cfb05d6a` 同步 main、`0b133760f5` 适配 0.3 并重拍截图、`e507a1228d` 清理旧截图）。
- `#120`（`LiangTian-cs`，`Pujing / 普鲸`，head `05e27e88ec`）与 `#116`（`DennSDV`，契约文档，head `0d39552c6f`）无新提交、无新评论，保持等待。

`Submission policy` 与 `Auto-assign PR reviewers` 工作流在 `pull_request_target` 上仍 `startup_failure`，首次贡献者 `CI` 为 `action_required`；本地按 `scripts/submission-policy.mjs`、`scripts/verify-evidence.mjs`、`scripts/dsh-skin.cjs`、宿主 0.3.0-rc.4 产物对照与单批次多模态图像实读完成全部闸门核验，确认可合入后放行 `#122` 的 GitHub Actions CI。

## Decision

- **批准、放行 CI 并 squash 合入 `#122`（`ddd103c`，`Whale Desk 1.1.3`），目录由 67 套增至 68 套：**
  - 上一轮三项阻塞均已修复：`skin.css:100-102,199-201` 明暗两态补齐 `--dsw-alias-tooltip-label`（实算对比度浅色 10.52:1、深色 10.15:1，与宿主 `Tooltip.module.css` 消费一致）；`patches.css:66` 与润色层对应规则加 `:not([data-sidebar-collapsed])`，全文件侧栏规则扫描无遗漏；旧 0.2.1-rc.2 六位哈希类清零，润色层后缀选择器对宿主 0.3.0-rc.4 产物抽样命中 100%，全文件后缀选择器命中 95.0%，`dsh-skin.cjs validate` PASS（1367 条 `[class*=...]` advisory warning 属契约允许的兜底）。
  - 建议项落实：302 文件 / 24.07 MiB、无压缩 ZIP 25,286,400 字节（24.12 MiB），最大单文件 9.13 MiB；两款字体转 WOFF2，13 张沿用插画改内嵌 WebP 且 `ARTWORK.json` 哈希全匹配；孤儿文件、`[data-gitgraph-chip]`、勾叉符号已清理，暗态品牌与签名用 CSS filter 提亮。
  - 核验通过：`pnpm build`、`pnpm skin-hooks:check`、`pnpm skin-center:check`（68 套）、`node --test scripts/*.test.mjs` 51/51、`pnpm typecheck`、`scripts/verify-evidence.mjs --pr 122`（4 张 evidence 图与提交文件 sha256 一致）、`submission-policy.mjs` 账号与禁止题材检查；`NOTICE`、`LICENSE-ARTWORK`、`README.md`、`README.zh.md`、`ARTWORK.json` 同人二创署名与责任口径一致；4 张实机图与 2 张预览图实读评定美学「通过」；放行 CI（run `50057587284`，attempt 2）全绿后合入。
- **`#120` 与 `#116` 无新提交，保持原样开放，不重复评论。**
- 非阻塞遗留（已写入 PR 评论）：继承基线层仍有 389 对 `[class^="_icon_"]` / `[class*=" _icon_"]` 旧式前缀选择器在 0.3.0-rc.4 命中为 0；`[data-dsh-skin-layer="sidebar"]` 装饰层无 collapsed 排除；`data-cg-active` / `data-cg-spin` 已无宿主来源。

## Alternatives considered

- **对 `#122` 因继承层前缀选择器 0 命中与后缀选择器脆弱性继续退回。** 否决：上一轮点名的三项阻塞均已修复，润色层选择器在当前宿主命中 100%；继承层前缀选择器来自上游 DIY Journal 1.14.1 基线、非本轮引入，已记作后续清理建议，不阻塞收录。
- **等待作者再同步最新 main（`438f7a3`，SDK 0.3.0-rc.4）后再合入。** 否决：`mergeable=true` 无冲突，差异只在依赖升级与版本号提交，未触及 `skins/whale-desk` 与 `evidence`；CI 绿即可合入。
- **跳过本地闸门直接等 GitHub CI。** 否决：首次贡献者 CI 为 `action_required`，`Submission policy` 工作流 `startup_failure`，必须本地跑完政策、证据哈希与皮肤目录校验才能放行 CI 与合并。

## Consequences

- `dsh-skins` 远端 `main` 收录 `skins/whale-desk/`（`ddd103c`），目录增至 68 套，开放 PR 队列由 3 个降至 2 个（`#120`、`#116`）。
- 本 Note 推送至 `origin/main` 后，主仓 `dsh-web` 需将 `satellites/dsh-skins` 钉版推进至最新远端 `main` tip 并重建 `market/dist` 推入 `origin/dev`，确认 `deploy-market.yml` 跑绿后即在 `dsh-market.com` 上架 `Whale Desk`。
- 未验证边界：截图来自 Windows DSH 0.3.0-rc.3 + Skin Center 0.4.28，本轮未在 0.3.0-rc.4 真机或 Chromium 重跑交互与截图；美学结论基于 4 张实机证据图与 2 张预览图的单批次实读；WOFF2 字符集未逐字形解码验证。
