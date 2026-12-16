# 墨瓷 · Ink & Celadon

[下载墨瓷 1.0.1](https://github.com/zeusxx/dsh-ink-celadon/releases/download/v1.0.1/ink-celadon-1.0.1.zip) · [English](README.md) · [更新记录](https://github.com/zeusxx/dsh-ink-celadon/blob/v1.0.1/CHANGELOG.md) · [设计来源](NOTICE)

墨瓷是 zeusxx 为 DeepSeek Harness 制作的独立皮肤。浅色用暖白纸面，深色用棕黑底。青瓷色标示链接、选中项和行内代码，反色气泡区分提问与回复。

| 浅色示例 | 深色示例 |
| --- | --- |
| ![暖白纸面与墨色气泡](preview/light.jpg) | ![暖棕底与浅色气泡](preview/dark.jpg) |

截图来自独立的 DSH Web 测试工作区，对话为手工编写的排版示例。点击图片可查看大图。控件布局随 DSH 版本和插件而异。

## 安装与切换

在 DSH 创意工坊搜索「墨瓷」。找到后安装，再前往皮肤中心应用。若目录尚未收录，可按以下步骤手动安装。

1. 确认已启用 [DSH 皮肤中心](https://github.com/zhu1090093659/dsh-skins)。适配基准为 DSH Web 0.2.2-rc.5、皮肤中心 0.4.22。
2. 从[发布页](https://github.com/zeusxx/dsh-ink-celadon/releases/latest)下载附件 `ink-celadon-1.0.1.zip`。解压后将整个 `ink-celadon` 文件夹放入当前 DSH 配置目录的 `skins` 文件夹。检查路径为 `skins/ink-celadon/skin.json`，中间只有一层主题目录。
3. 重新打开「设置 → Web 扩展 → 皮肤」或「皮肤中心」，选「墨瓷」并试穿，满意后点「应用」。目录没有更新时刷新页面。
4. 需要回退时，直接选择原来的皮肤并应用。若要卸载，切走后再移走 `ink-celadon` 文件夹。

明暗模式和字号沿用 DSH 设置。建议正文字号 18、代码字号 14。皮肤优先使用本机的 Anthropic Sans Web Text、HarmonyOS Sans SC 和 Maple Mono NF CN，缺少时自动选用替代字体。安装包不含字体。

## 适配范围

- 皮肤自带字体规则，不依赖 OnePage 或字体插件。旧版全局字体插件可能干扰其他主题。
- 用户消息 Markdown、原文识别、输入框实时预览和手机键盘避让仍由相应插件提供。没有这些插件也能使用皮肤。
- 目标条、聊天列及部分浮层依赖特定版本的界面结构。升级后请检查左缘、空白会话居中，以及明暗两种模式下的悬浮提示和卡片。模型图标等额外功能不在皮肤中。

## 致谢

基础调色板改编自一页清（ivaneye）的 [OnePage](https://github.com/ivaneye/OnePage)，感谢 OnePage 和上游 Cupertino。墨瓷由 zeusxx 独立维护。请随分发包保留 [MIT 许可](LICENSE)与[含 OnePage 原始许可的致谢文件](NOTICE)。
