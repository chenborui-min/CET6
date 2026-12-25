# GPT 任务包（T1–T5 输入）

此目录由 scripts/cet6_make_gpt_pack.py 生成，对应仓库根目录 `gpt_tasks.json` 里的 5 个任务。
所有题目的**答案已经双源核对**；GPT 只做讲解、词条、模块、手册、文案，**不得改动答案或题目**。

| 任务 | 输入文件 | 输出文件（回传给我们） |
|---|---|---|
| T1 真题解析 | `T1_input/<paper>.json`（共 35 套；含 listening/cloze/match/reading，4 套带 listening_transcript） | `explanations/<paper>.json`，结构见 gpt_tasks.json `T1_真题解析.字段`（top-level: `{"paper": "...", "items": [...]}`） |
| T2 词库内容 | `T2_input_words.json`（1579 词，含 tier / total_sets / recent_sets） | `words/<档位>.json`（数组，每个词对象字段见 gpt_tasks.json `T2_词库内容.字段`；一次可只回一批，但必须带 `"word"`） |
| T3 技巧教学 | `T3_input_tips.json`（6 个题型 + 现有短提示 + 批改标准） | `tips/<题型>.json`（`{"type": "听力", "modules":[{"name","purpose","steps":[],"demo","practice"}]}`） |
| T4 手册 | `T4_input_topics.json`（33 套作文题/翻译题原文） | `handbook/handbook.json`（`essay_templates` / `translation_patterns` / `cheatsheet`，字段见 gpt_tasks.json） |
| T5 回测文案 | `T5_input_template.json`（结构与 sample；真实数据从页面导出） | `{"kind": "strategy-text-v1", "text": "..."}` |

## 回传格式（我会直接导入网页）
- T1：每次回一份 `{"paper":"2024-06-set1","items":[{"qno":1,"answer":"B","location":"...","reason":"...","distractors":{"A":"...","C":"...","D":"..."},"synonyms":[["a","b"]]}]}`；题号必须覆盖 1-25（听力）或 26-35/36-45/46-55（阅读三块），`answer` 必须与输入里的 `ans` 一致。
- T2：数组或 `{"words":[...]}` 均可；`word` 用小写；同义/词组/词族请给 2-4 项。
- T3：`{"type":"仔细阅读","modules":[...]}`，modules 2-5 个。
- T4：一份 handbook 对象。
- T5：`{"kind":"strategy-text-v1","text":"..."}`。
- 导入入口：网页「资料」→「AI 内容导入（T1–T5）」粘贴或选文件；导出/落盘脚本会把它们转成 `gpt_data.js`。

## 字数/风格约束
- 中文，直白、不套话；每题 reason 1-2 句，distractors 只写错误原因关键词；不要重复题干。
- 严禁编造原文里没有的定位句；location 要引原文短语。
- 所有例句要短（<=15 词）并附中文。


## 落盘（可选，不只在浏览器里）
把回传 JSON 放进 `F:\英语\gpt_return\`（任意子目录/文件名），运行
`python3 E:\sagiri-lab\scripts\cet6_gpt_to_data.py`
脚本按结构识别 T1–T5 并合并写进 `F:\英语\gpt_data.js`（同时复制到 `E:\cet6_repo\`），git push 后手机/其它设备打开页面就带着内容。
`gpt_data.js` 是全局兜底数据；浏览器「资料」里导入的内容存在本机 `db.gpt`，同名时本机优先。
