# Agent Note: 2026-12-20 皮肤收录与契约维护轮

Status: implemented

## Problem

本轮处理 `zhu1090093659/dsh-skins` 全部 2 个开放 PR（远端 `main` 基线 `30ac7673`，宿主 DSH `0.3.0-rc.4`）：`#120`（`LiangTian-cs`，`feat(skins): add Pujing (普鲸)`，head `05e27e88`）与 `#116`（`DennSDV`，`docs(contracts): name the kind badge and the isolation mark of a card`，head `0d39552c`）。两者均无协作者正式 review，当前账号最后一次评审均为 `CHANGES_REQUESTED` 且正好落在当前 head 上（分别为 2026-12-14T00:22:54Z 与 2026-12-14T00:22:50Z）。`Submission policy` 与 `Auto-assign PR reviewers` 在 `pull_request_target` 上仍为 `startup_failure`，本轮在本地运行 `scripts/submission-policy.mjs` 核验账号政策（`LiangTian-cs` 与 `DennSDV` 均非封禁贡献者）。

`#120` 自上次评审后无新提交，作者于 2026-12-14T04:24:26Z 评论说明正在核实同人素材授权范围、调整背景图与浅色按钮对比度并补新版对话态明暗截图，请求先保留 PR；`#116` 自上次评审后既无新提交也无新评论。

## Decision

- **`#120` 与 `#116` 均保持原样开放，不合并、不关闭、不重复评论，也不提前放行 `action_required` 的 fork CI。**
- `#120`：PR head 未变，Gate 2（《普鲸》改绘素材来源作者与再分发许可仍未核实）与 Gate 1（缺少新版宿主对话态明暗实机证据、浅色模式控件对比度不足）仍是合并硬阻塞；作者已明确请求留足时间修订后更新，维持既有 `CHANGES_REQUESTED` 等待即可。
- `#116`：PR head 未变；复核 npm registry，`dsh-tasks-flow` 与 `@local/dsh-tasks-flow` 仍均返回 Not Found，`dsh-community-plugins` 当前 `community.json`（298 条）与 `dsh-web` 均无 `tasks-flow` 收录或消费方。上一轮指出的两项阻塞（外部插件未入生态即登记正式契约、改写官方 `task-board` 的 `card` 行且 `card-type` 与 `card-kind` 边界重叠）依然成立，按上轮约定待插件发布/收录后重新提交。

## Alternatives considered

- **因 `#120`、`#116` 多日未更新而直接关闭。** 否决：本仓内容闸门规则与历次收录轮惯例均为保留 `CHANGES_REQUESTED` 开放状态、由贡献者补齐证据后再评，不静默或不必要关闭；`#120` 作者更是明确要求保留 PR 继续修订。
- **在 head 未变的情况下重新提交 review 或追加催更评论。** 否决：反馈更新规则只在新增提交逐项回应既有反馈后继续评审，重复评论不改变闸门状态且增加贡献者噪音。
- **为走完流程提前批准两笔 fork CI。** 否决：两笔 PR 在内容/契约闸门阶段即已确定阻塞，运行完整 CI 不推进合并且消耗资源。

## Consequences

- `dsh-skins` `main` 本轮只新增本 Note，`skins/` 与任何市场输入内容均无改动，开放 PR 数维持 2 个；按市场输入映射（`dsh-skins` 对应 `skins/` 目录），主仓 `dsh-web` 本轮不移动 `satellites/dsh-skins` 的 gitlink。
- 未验证边界：`#120` 新素材的授权依据、作者修订后的浅色对比度与新版对话态实机表现均待作者推送后实测；`#116` 的 `dsh-tasks-flow` 后续发布与宿主落地时间未确定。
