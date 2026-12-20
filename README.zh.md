# 表情符号选择器 — 用中英文关键词找表情

零配置 · 零密钥 · 离线可用 · 零依赖

- 10 个分类共 150+ 表情：表情与脸、手势与人物、爱心与情感、动物与自然、食物与饮品、运动与活动、旅行与地点、物品与科技、办公与学习、符号与标记
- 支持**中英文**搜索：`smile`、`fire`、`握手`、`周报`、`ok`、`庆祝`……
- 按表情字符、英文名（`fire`）或中文名（`火`）一键插入，直接返回字符
- 最近使用最多 20 个、最新在前，存于 `<工作区>/.dsh/emoji-picker/recent.json`

DSH ≥ 0.2.0 · 任意模型 · 离线可用 · MIT

## 安装

```bash
dsh plugin --profile web add dsh-emoji-picker
```

然后说“找个庆祝用的表情”，或输入：

```text
/emoji 火
/emoji :fire
/emoji categories
/emoji recent
```

## 工具与命令

| 工具 | 作用 |
| --- | --- |
| `emoji_search` | 按关键词搜索，或按分类浏览（`limit` 最大 60） |
| `emoji_insert` | 按字符/英文名/中文名定位表情并记入最近使用 |
| `emoji_recent` | 列出最近使用；`clear: true` 清空 |
| `/emoji <关键词>` · `/emoji :<名字>` · `/emoji list` · `/emoji categories` · `/emoji recent` | 命令行入口 |

## 说明

- `dsh` >= 0.2.2-rc.5 < 0.3.0，Node >= 20，MIT；零依赖、不联网；内置精选数据集（150+，含中英文关键词）
- 数据集为精选而非全量 Unicode，冷门或很新的表情可能没有；`emoji_insert` 只返回字符，不会直接改动你的消息

---

如果它让你的笔记多了一点色彩，欢迎在 [github.com/liuhange789/dsh-emoji-picker](https://github.com/liuhange789/dsh-emoji-picker) 点一个 ⭐。

[English](./README.md)