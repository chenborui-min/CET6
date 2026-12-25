# 给 GPT 的任务书（可直接复制发给 GPT）

> 背景：我们在做一个六级冲刺网页。题库、答案、听力原文、阅读原文都已经核对好并上线，**你只负责生产讲解型内容**。
> 所有输入都在本目录 `gpt_pack/`（GitHub 仓库 `chenborui-min/CET6` 的 `gpt_pack/` 也能下载）。
> 规则：**不得改题目、不得改答案**；中文；直白不套话；`location` 必须引用原文/听力里的原词短语，不许编造。

## 你要做的 5 件事（优先级从高到低）

### T1 逐题解析（最重要，P0）
- 输入：`T1_input/<paper>.json`，共 36 套。字段：`listening`（25 题，options+ans；4 套带 `listening_transcript`）、`cloze`（passage/bank/answers 26–35）、`match`（title/paragraphs/questions 36–45）、`reading`（2 篇 Passage，各 5 题 46–55）。
- 输出：每套一份 JSON：
```json
{"paper":"2024-06-set1","items":[
  {"qno":46,"answer":"B","location":"第二段 differences in exam performance … mirror the genetic differences",
   "reason":"一句话说明为什么选 B（中文，1-2 句）",
   "distractors":{"A":"错因关键词","C":"错因关键词","D":"错因关键词"},
   "synonyms":[["原文词/短语","选项改写词"]]}
]}
```
- 要求：`qno` 覆盖该卷所有要解析的题（1–25 听力 / 26–35 选词 / 36–45 匹配 / 46–55 阅读，可以只回其中一个部分，但要说明）；`answer` 必须与输入里的 `ans` 完全一致；`distractors` 只写没选的那 3 个选项错在哪；`synonyms` 最多 2 对。
- 建议顺序：先挑 5–8 套（越新的越优先）做成样板让我校对，再批量回其余。

### T2 词库词条（P0）
- 输入：`T2_input_words.json`（1579 词，含 word/meaning/part/tier/total_sets/recent_sets；高频 260 / 中高频 455 / 中频 864）。
- 输出：JSON 数组或 `{"words":[...]}`，每个词：
```json
{"word":"decline","meaning":"下降；拒绝","part":"v/n","synonyms":["fall","drop","decrease"],
 "phrases":["decline by","in decline"],"family":["declining","declined"],
 "example":"Sales declined by 5% last year.","example_zh":"去年销售额下降了5%。"}
```
- 要求：`word` 小写；同义/词组/词族各 2–4 个；例句 ≤15 词且附中文；一次回 50–100 词即可，分批回。

### T3 技巧教学模块（P0）
- 输入：`T3_input_tips.json`（6 个题型 + 现有短提示 + 批改标准）。
- 输出：每个题型一份：`{"type":"仔细阅读","modules":[{"name":"…","purpose":"…","steps":["…","…"],"demo":"…","practice":"…"}]}`；每个题型 2–5 个模块（题型名必须是：听力/仔细阅读/段落匹配/选词填空/翻译/作文）。

### T4 速记手册（P1）
- 输入：`T4_input_topics.json`（33 套翻译中文原文 + 作文 Directions，用来提炼常考主题）。
- 输出：一份 `{"essay_templates":[{"name":"现象分析","template":"…","arguments":["…"],"themes":["…"]}],"translation_patterns":[{"name":"传统文化","patterns":["…"],"words":["…"]}],"cheatsheet":["听力策略…","阅读策略…","作文策略…"]}`；作文模板 5–8 个，翻译句式 4–6 类，考前清单 8–12 条。

### T5 策略回测文案（P1）
- 输入：`T5_input_template.json`（结构）；真实数据由学生从网页「学习报告 → 导出回测统计给 GPT（T5）」导出（`strategy-stats-v1`）。
- 输出：`{"kind":"strategy-text-v1","text":"一段中文结论 + 下一步建议（2–3 条要点，≤200 字）"}`。

## 回传
- 直接把 JSON 发给我/贴回对话即可；我会在网页「资料 → AI 内容导入（T1–T5）」导入（自动识别 5 类结构），T1 解析会显示在各模考判分页的错题下面，T2 进背词卡片，T3/T4 进「手册」页，T5 进「学习报告」。
- 细节字段定义见仓库根目录 `gpt_tasks.json`；总览见 `gpt_pack/README.md`。
