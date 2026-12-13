const types = ["听力", "仔细阅读", "段落匹配", "选词填空", "翻译", "作文"];
const tips = [
  "先划选项中彼此不同的动作和对象。听到原词后，继续听否定、转折和结果。",
  "从题干找对象和动作，先定位再核对因果、范围和否定。可以跨句取证。",
  "每次看两三条题干，先划有辨识度的词，再找词形变化和同义改写。段落可重复使用。",
  "先标词性，再看空格左右。情态动词后用动词原形，程度副词可以修饰形容词。",
  "把中文拆成几个信息点。写不出难词时，用自己会拼的词解释，最后检查主语、谓语和漏译。",
  "先确定题目要求和立场，再把模板中的理由、人物和例子具体化。",
];
const criteria = [
  "结合录音转写和实际记录分析听辨依据、否定转折与干扰项。不能从正确与否推断听懂。",
  "逐题核对我划出的原文证据是否充分、过宽或方向相反。引用最小充分证据，区分定位失误和选项误判。",
  "评估段落选择与证据定位。列出词形变化和同义对应。",
  "分别批改备选词词性、每空所需词性和最终填词，解释多词性、形态和搭配。",
  "逐信息点核对漏译与语义偏移，比较卡住的表达和替代译法。评估应变、拼写和语法，给最小修改及简单可复用译法。",
  "对照原题、所用模板和成文，核对立场、主题替换、例子具体性和套话，逐句最小修改，保留作者水平。",
];
const templates = [
  "I believe that [观点]. One reason is that [理由]. For example, [例子]. This shows that [联系主题].",
  "One problem facing [人群] is [问题]. To address it, [措施]. For instance, [具体行动]. As a result, [预期结果].",
];
const bank = [];
function question(type, title, prompt, options, answer, why, extra = {}) {
  bank.push({ type, title, prompt, options, answer, why, ...extra });
}
question(
  0,
  "图书馆的变化",
  "Why did the library extend its hours?",
  [
    "To attract more visitors",
    "To help evening students",
    "To reduce operating costs",
    "To hire more staff",
  ],
  1,
  "晚课结束才到的学生需要学习空间。attract visitors 出现在被否定的理由里。",
  {
    audio:
      "We did not extend our opening hours to attract more visitors. Many students finish classes at eight and need a quiet place to study afterwards.",
    keys: [
      "attract",
      "visitors",
      "evening",
      "students",
      "reduce",
      "costs",
      "hire",
      "staff",
    ],
  },
);
question(
  0,
  "通勤安排",
  "What did the company decide to do?",
  [
    "Buy new buses",
    "Offer free parking",
    "Allow flexible hours",
    "Move its office",
  ],
  2,
  "choose when to start 对应 flexible hours。",
  {
    audio:
      "Buying buses would be expensive, and parking space is limited. Instead, staff can now choose when to start work, as long as they arrive before ten.",
    keys: [
      "buy",
      "buses",
      "free",
      "parking",
      "flexible",
      "hours",
      "move",
      "office",
    ],
  },
);
const library = [
  "A college library opened a second study room in September. The original room had been crowded at noon.",
  "The new room attracted few readers at first. Most students did not even know it existed.",
  "After tutors mentioned the space in class, visits doubled within a week. The library spent nothing on advertising.",
  "The staff now plan to investigate whether longer opening hours would help commuters.",
];
question(
  1,
  "新自习室",
  "Why was the second room rarely used at first?",
  [
    "It was too expensive",
    "Students were unaware of it",
    "It was crowded",
    "It closed at noon",
  ],
  1,
  "did not even know it existed 对应 unaware。",
  { passage: library, evidence: [1] },
);
question(
  1,
  "到访人数",
  "What led to the rise in visits?",
  [
    "Paid advertising",
    "Longer hours",
    "Teachers telling students about the room",
    "Free meals",
  ],
  2,
  "tutors mentioned 与 teachers telling 是同一行动。",
  { passage: library, evidence: [2] },
);
const city = [
  "The council planted trees along three busy streets. Residents had complained about the lack of shade.",
  "Local volunteers recorded temperatures every afternoon for six weeks.",
  "Pavements under trees were cooler, but the air temperature changed very little.",
  "Maintaining young trees proved costly. Several shops agreed to pay for watering.",
];
[
  [
    "Residents wanted more protection from the sun.",
    0,
    ["residents", "protection", "sun"],
    "lack of shade 对应缺少遮阳。",
  ],
  [
    "Businesses helped cover the cost of tree care.",
    3,
    ["businesses", "cost", "care"],
    "shops 对应 businesses，pay for watering 对应 cover the cost。",
  ],
  [
    "The project had little effect on air temperature.",
    2,
    ["little", "air", "temperature"],
    "注意路面温度与气温的区别。",
  ],
].forEach(([prompt, answer, keys, why]) =>
  question(2, "城市绿化", prompt, ["A", "B", "C", "D"], answer, why, {
    passage: city,
    evidence: [answer],
    keys,
  }),
);
const pool = [
  "investment",
  "reduce",
  "significantly",
  "affordable",
  "employment",
];
[
  "The city hopes to ___ traffic near schools.",
  "The service has become ___ more reliable.",
  "New routes require substantial ___ in equipment.",
  "The tickets must remain ___ for students.",
].forEach((prompt, i) => {
  const answer = [1, 2, 0, 3][i];
  question(
    3,
    "公共交通",
    prompt,
    pool,
    answer,
    [
      "hope to 后用动词原形。",
      "修饰 more reliable 用副词。",
      "形容词 substantial 修饰名词，investment in 是常见搭配。",
      "remain 后接形容词作表语。",
    ][i],
    { pos: ["n", "v", "adv", "adj", "n"] },
  );
});
question(
  4,
  "出行方式",
  "随着公共交通的改善，越来越多的居民选择乘公交车上班，这有助于缓解交通拥堵。",
  [],
  null,
  "Public transport has improved. More and more residents now take the bus to work. This helps reduce traffic congestion.",
  {
    hints: [
      "交通改善 / 居民乘车 / 减少拥堵",
      "public transport · residents",
      "This helps ...",
      "缓解拥堵可以说 make the roads less crowded",
    ],
  },
);
question(
  4,
  "文化传承",
  "近年来，许多博物馆利用数字技术，让更多人有机会了解当地历史。",
  [],
  null,
  "In recent years, many museums have used digital technology to help more people learn about local history.",
  {
    hints: [
      "博物馆用技术 / 更多人了解历史",
      "museum · local history",
      "help people do ...",
      "有机会了解可简化为 can learn about",
    ],
  },
);
question(
  5,
  "自主学习",
  "Explain why independent learning matters to university students. Give one concrete example.",
  [],
  null,
  "检查是否说明自主学习的作用，并写出一名学生如何独立解决具体问题。",
);
question(
  5,
  "校园出行",
  "Suggest a way to reduce traffic around your campus. Explain how it would work.",
  [],
  null,
  "指出交通问题、措施和结果。举出具体时间、地点或人群。",
);
// Exact surface forms, counted once per paper. Recent window starts in Dec 2021.
// https://github.com/AndrewYuZhenYu/cet6_exam_questions_txt_collection
const wordCards = [
["reduce", "减少", "v", [["cut", "降低", 14, 5], ["lower", "降低", 19, 5], ["decrease", "减少", 7, 2]], [], [["reduction", "n. 减少", 6, 2]], "Better planning can reduce costs.", "更周密的计划可以降低成本。", 30, 14],
["expenses", "开支", "n", [["costs", "费用", 21, 4], ["spending", "支出", 16, 8]], [["the cost of", "……的成本", 11, 5]], [], "Travel expenses rose last year.", "去年出行费用增加了。", 13, 4],
["decline", "下降", "v/n", [["fall", "下降", 12, 4], ["drop", "下降", 8, 3]], [["decline in", "……的下降", 5, 2]], [], "We saw a decline in sales.", "我们注意到销量下降了。", 11, 4],
["address", "处理", "v", [["deal with", "处理", 6, 4]], [], [], "The report addresses this problem.", "报告探讨了这个问题。这里作动词。", 15, 7],
["account for", "占比", "v", [["make up", "构成", 6, 2]], [], [], "Buses account for half of all trips.", "公交出行占总出行次数的一半。", 10, 3],
["significant", "显著的", "adj", [["important", "重要的", 48, 20], ["major", "重大的", 27, 9]], [], [["significantly", "adv. 显著地", 5, 4]], "The change was significant.", "变化很显著。表重要性时可用 important。", 22, 13],
["investment", "投资", "n", [], [], [["invest", "v. 投资", 7, 2]], "Education requires long-term investment.", "教育需要长期投入。", 10, 3],
["contribute to", "促成", "v", [["lead to", "导致", 22, 10]], [], [], "Stress can contribute to poor sleep.", "压力可能是睡眠不佳的原因之一。lead to 因果更强。", 7, 3],
["improve", "改善", "v", [["enhance", "提升", 9, 6]], [], [["improvement", "n. 改善", 8, 2]], "Practice can improve your memory.", "练习能改善记忆力。", 31, 13],
["independent", "独立的", "adj", [], [], [["independence", "n. 独立", 7, 3]], "Students need to become independent.", "学生需要学会独立。", 9, 5],
["maintain", "维护", "v", [["keep", "保持", 43, 19]], [], [["maintenance", "n. 维护", 7, 3]], "It costs money to maintain roads.", "道路养护需要资金。表保持时可用 keep。", 11, 4],
["promote", "促进", "v", [["encourage", "鼓励", 20, 8]], [], [["promotion", "n. 推广、晋升", 11, 4]], "Schools can promote healthy habits.", "学校可以推动健康习惯的养成。", 17, 7],
["employment", "就业", "n", [["work", "工作", 52, 25]], [], [["employee", "n. 雇员", 6, 4]], "Many graduates seek employment abroad.", "许多毕业生在国外求职。", 14, 4],
["residents", "居民", "n", [], [], [], "Local residents welcomed the plan.", "当地居民欢迎这项计划。", 11, 5],
["increase", "增长", "v/n", [["rise", "上升", 19, 9], ["growth", "增长", 20, 9]], [["increase in", "……的增长", 10, 4]], [], "An increase in rent forced us to move.", "租金上涨迫使我们搬家。", 33, 12],
["reliable", "可靠的", "adj", [], [["rely on", "依靠", 14, 8]], [], "We need reliable data.", "我们需要可靠的数据。", 5, 3],
["protect", "保护", "v", [], [], [["protection", "n. 保护", 14, 4]], "Trees protect the soil.", "树木保护土壤。", 16, 6],
["frequently", "经常", "adv", [["often", "经常", 50, 26]], [], [["frequent", "adj. 频繁的", 5, 2]], "The rules change frequently.", "规则经常变动。", 7, 5],
["evidence", "证据", "n", [], [["evidence that", "有证据表明", 6, 4]], [], "There is evidence that sleep helps memory.", "有证据表明睡眠有助于记忆。evidence 通常不可数。", 20, 12],
["impact", "影响", "n", [["effect", "影响", 28, 12], ["influence", "影响", 20, 8]], [["impact on", "对……的影响", 18, 8], ["impact of", "……带来的影响", 18, 7]], [], "The policy had little impact on prices.", "这项政策对价格影响很小。", 40, 20],
["effect", "效果、影响", "n", [["impact", "影响", 40, 20], ["influence", "影响", 20, 8]], [["effect on", "对……的影响", 11, 4], ["effect of", "……的效果", 8, 6]], [["effective", "adj. 有效的", 34, 18], ["effectively", "adv. 有效地", 13, 3]], "Light has an effect on sleep.", "光照对睡眠有影响。注意与动词 affect 区分。", 28, 12],
["change", "变化", "n/v", [], [["change in", "……方面的变化", 11, 5]], [], "A change in diet can help.", "改变饮食可能有帮助。", 46, 22],
["development", "发展", "n", [], [["development of", "……的发展", 9, 6]], [["develop", "v. 发展", 39, 26]], "The development of cities takes time.", "城市发展需要时间。", 27, 14],
["research", "研究", "n/v", [["study", "研究", 50, 24]], [["research on", "对……的研究", 10, 4], ["research suggests", "研究表明", 9, 8]], [], "Research suggests that breaks help us focus.", "研究表明休息有助于集中注意力。", 46, 23],
["support", "支持", "n/v", [], [["support from", "来自……的支持", 7, 6]], [], "She received support from her family.", "她得到了家人的支持。", 23, 14],
["access", "使用机会、途径", "n", [], [["access to", "获得……的机会", 22, 9]], [], "Many children lack access to books.", "许多孩子缺少接触书籍的机会。to 后接名词。", 27, 12],
["provide", "提供", "v", [["offer", "提供", 20, 6]], [], [], "The school provides free meals.", "学校提供免费餐食。", 34, 16],
["suggest", "表明、暗示", "v", [["indicate", "表明", 9, 4]], [["suggest that", "表明……", 7, 2]], [], "The findings suggest that sleep matters.", "研究结果表明睡眠很重要。此处并非提建议。", 24, 13],
["encourage", "鼓励", "v", [["promote", "促进", 17, 7]], [], [], "We encourage students to ask questions.", "我们鼓励学生提问。", 20, 8],
["benefit", "受益、益处", "v/n", [["gain", "收获", 16, 8]], [["benefit from", "从……中受益", 7, 2], ["benefit of", "……的好处", 5, 3]], [], "Children benefit from daily reading.", "孩子从每天的阅读中受益。", 30, 13],
["demand", "需求", "n", [["need", "需要", 45, 19]], [["demand for", "对……的需求", 6, 3]], [], "Demand for housing has risen.", "住房需求上升了。", 18, 6],
["concern", "担忧", "n", [["worry", "担忧", 10, 4]], [], [], "Safety is a major concern.", "安全是人们主要担忧的问题。", 18, 9],
["growth", "增长", "n", [["increase", "增加", 33, 12], ["rise", "上升", 19, 9]], [["growth of", "……的增长", 6, 3]], [["grow", "v. 增长", 20, 6]], "The growth of cities creates jobs.", "城市发展创造了就业机会。", 20, 9],
["result", "结果", "n", [["outcome", "结果", 8, 5]], [["result in", "导致", 7, 2], ["as a result", "因此", 7, 5]], [], "The result surprised us.", "这个结果出乎我们的意料。result in 中 result 作动词。", 22, 10],
["lead to", "导致", "v", [["result in", "导致", 7, 2], ["contribute to", "促成", 7, 3]], [], [], "Poor sleep can lead to mistakes.", "睡眠不足可能引发失误。", 22, 10],
["due to", "由于", "prep", [["because of", "因为", 11, 4]], [], [], "The delay was due to heavy rain.", "延误是由暴雨造成的。", 17, 5],
["focus on", "专注于", "v", [], [], [], "Focus on the main idea.", "关注主旨。", 22, 12],
["rely on", "依赖", "v", [], [], [["reliable", "adj. 可靠的", 5, 3]], "Many people rely on buses.", "许多人依靠公交出行。", 14, 8],
["public", "公共的", "adj", [], [["public health", "公共卫生", 5, 2]], [], "Clean water is essential for public health.", "清洁的水对公共卫生至关重要。", 31, 14],
["cost", "成本", "n", [["expenses", "开支", 13, 4]], [["the cost of", "……的成本", 11, 5]], [], "The cost of food has risen.", "食品成本上涨了。", 28, 10]
];
const seedWords = wordCards.map(([word, meaning, part, synonyms]) => [
  word, meaning, part, synonyms.map(item => item[0]).join(" / "),
]);
