// ごほうびの決まり。目標を達成した日（足あと）、チップの着せ替え、実績バッジ。
// 画面は prize.js、演出は calendar.js、記録への書き込みは app.js の earn と storage.js にある。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // ---------- 足あと（目標を達成した日） ----------

  // days は { "2026-12-27": "AB" } の形。"A" か "B" だけの日は、片方の科目だけ達成した日
  FE.metDays = (days = {}) => Object.values(days).filter((exams) => exams === "AB").length;

  // ---------- チップの着せ替え ----------

  // days は、もらえるまでの「両方の科目を達成した日」の合計。続けた日数ではないので、休んでも減らない
  // slot が同じものは、どれか1つだけ着けられる
  FE.WEARS = [
    { id: "blue", slot: "neck", days: 1, name: "青い首輪" },
    { id: "round", slot: "face", days: 3, name: "丸めがね" },
    { id: "beret", slot: "head", days: 5, name: "ベレー帽" },
    { id: "scarf", slot: "neck", days: 10, name: "スカーフ" },
    { id: "phones", slot: "head", days: 15, name: "ヘッドホン" },
    { id: "shades", slot: "face", days: 20, name: "サングラス" },
    { id: "scholar", slot: "head", days: 30, name: "博士の帽子" },
    { id: "crown", slot: "head", days: 45, name: "王冠" },
  ];
  FE.nextWear = (met) => FE.WEARS.find((w) => w.days > met) || null;

  // 着けているもの、ごほうびの画面を最後に見たとき、効果音を鳴らすか。学習の記録とは別のキーに入れる
  const LOOK = "fe-study-look";
  function loadLook() {
    try {
      const look = JSON.parse(localStorage.getItem(LOOK)) || {};
      return { wear: look.wear || {}, seenAt: Number(look.seenAt) || 0, seenDays: Number(look.seenDays) || 0, isQuiet: look.isQuiet === true };
    } catch (e) {
      return { wear: {}, seenAt: 0, seenDays: 0, isQuiet: false };
    }
  }
  const look = loadLook();
  function saveLook() {
    try {
      localStorage.setItem(LOOK, JSON.stringify(look));
    } catch (e) {
      // 残せなくても、今開いている間は着ていられる
    }
  }

  // 今着けているもの { neck: "blue", … }
  FE.wearing = () => look.wear;
  FE.putOn = function ({ id, slot }, isOn) {
    if (isOn) look.wear[slot] = id;
    else delete look.wear[slot];
    saveLook();
  };

  FE.isSoundOn = () => !look.isQuiet;
  FE.setSound = function (isOn) {
    look.isQuiet = !isOn;
    saveLook();
  };

  // カレンダーの画面をまだ開いていない間に届いた、バッジと着せ替えの数
  FE.freshCount = function ({ days, badges = {} }) {
    const met = FE.metDays(days);
    return Object.values(badges).filter((at) => at > look.seenAt).length +
      FE.WEARS.filter((w) => w.days <= met && w.days > look.seenDays).length;
  };
  FE.markSeen = function ({ days }) {
    look.seenAt = Date.now();
    look.seenDays = FE.metDays(days);
    saveLook();
  };

  // ---------- 実績バッジ ----------

  // face は、バッジの中に出す文字か、js/icons.js のアイコンの名前（"@" で始める）
  FE.BADGES = [
    { group: "成績", list: [
      { id: "lineA", face: "A", name: "科目A 合格ライン", note: "成績が600点以上" },
      { id: "lineB", face: "B", name: "科目B 合格ライン", note: "成績が600点以上" },
      { id: "mockA", face: "@clock", name: "模試A 突破", note: "科目Aの模試で600点以上" },
      { id: "mockB", face: "@trophy", name: "模試B 突破", note: "科目Bの模試で600点以上" },
    ] },
    { group: "得意と苦手", list: [
      { id: "strong1", face: "@star", name: "はじめての得意", note: "1つの分野が「得意」になる" },
      { id: "strong10", face: "10", name: "得意が10分野", note: "10の分野が「得意」になる" },
      { id: "overcome", face: "@up", name: "苦手を克服", note: "1つの苦手から抜け出す" },
      { id: "noweak", face: "@shield", name: "苦手ゼロ", note: "全分野が「ふつう」以上" },
    ] },
    { group: "正確さと復習", list: [
      { id: "run10", face: "10", name: "10問連続正解", note: "続けて10問正解する" },
      { id: "run20", face: "20", name: "20問連続正解", note: "続けて20問正解する" },
      { id: "fix30", face: "@repeat", name: "間違い直し 30問", note: "間違えた問題に正解する" },
      { id: "fix100", face: "@brain", name: "間違い直し 100問", note: "間違えた問題に正解する" },
    ] },
    { group: "進み具合", list: [
      { id: "solved100", face: "100", name: "100問に到達", note: "ちがう問題を100問解く" },
      { id: "lap1", face: "@flag", name: "1分野をひと回り", note: "1つの分野の問題を全部解く" },
      { id: "solved350", face: "@layers", name: "半分を突破", note: "ちがう問題を350問解く" },
      { id: "solvedAll", face: "@globe", name: "全問ひと回り", note: "すべての問題を解く" },
    ] },
  ];
  FE.badgeOf = (id) => FE.BADGES.flatMap((g) => g.list).find((b) => b.id === id);

  // 解答を古い順にたどって数えるもの: 連続正解のいちばん長い数、直した問題の数、苦手から抜け出した分野の数
  function follow(answers) {
    const categoryOf = new Map(FE.questions.map((q) => [q.id, q.exam + q.category]));
    const recent = new Map(); // 分野ごとの直近の正誤
    const wasWeak = new Set();
    const overcome = new Set();
    const missed = new Set();
    const fixed = new Set();
    let run = 0;
    let best = 0;
    for (const [id, , correct, , unsure] of answers) {
      const c = categoryOf.get(id);
      if (!c) continue;
      run = correct ? run + 1 : 0;
      best = Math.max(best, run);
      if (!correct) missed.add(id);
      else if (missed.has(id)) fixed.add(id);
      const list = recent.get(c) || [];
      recent.set(c, list);
      list.push([correct, correct && !unsure ? 1 : 0]);
      if (list.length > FE.RECENT) list.shift();
      const count = (k) => list.reduce((s, x) => s + x[k], 0);
      const judge = FE.judgeOf(count(0), count(1), list.length);
      if (judge === "weak") wasWeak.add(c);
      else if (judge !== "few" && wasWeak.has(c)) overcome.add(c);
    }
    return { best, fixed: fixed.size, overcome: overcome.size };
  }

  // バッジごとの { done, now }。now は、まだ取れていないときに出す「いまどこまで来たか」
  FE.badgeState = function ({ answers, mocks = [] }) {
    const stats = { A: FE.stats("A", answers), B: FE.stats("B", answers) };
    const fields = [...stats.A.categories, ...stats.B.categories];
    const solved = fields.reduce((s, c) => s + c.solved, 0);
    const strong = fields.filter((c) => c.judge === "strong").length;
    const safe = fields.filter((c) => c.judge === "strong" || c.judge === "normal").length;
    const { best, fixed, overcome } = follow(answers);
    const count = (n, goal, unit) => ({ done: n >= goal, now: `${n} / ${goal}${unit}` });
    const line = ({ total }) => ({
      done: total.left === 0 && total.score >= FE.PASS,
      now: total.left > 0 ? `あと${total.left}問で判定` : `いま ${total.score}点`,
    });
    const mock = (exam) => {
      const scores = mocks.filter((m) => m.exam === exam).map((m) => FE.scoreOf(m.correct, m.n));
      const top = Math.max(...scores, 0);
      return { done: top >= FE.PASS, now: scores.length === 0 ? "まだ受けていません" : `最高 ${top}点` };
    };
    const lapLeft = Math.min(...fields.map((c) => c.total - c.solved));
    return {
      lineA: line(stats.A),
      lineB: line(stats.B),
      mockA: mock("A"),
      mockB: mock("B"),
      strong1: count(strong, 1, "分野"),
      strong10: count(strong, 10, "分野"),
      overcome: count(overcome, 1, "分野"),
      noweak: count(safe, fields.length, "分野"),
      run10: { done: best >= 10, now: `最高 ${best}問` },
      run20: { done: best >= 20, now: `最高 ${best}問` },
      fix30: count(fixed, 30, "問"),
      fix100: count(fixed, 100, "問"),
      solved100: count(solved, 100, "問"),
      lap1: { done: lapLeft === 0, now: `あと${lapLeft}問` },
      solved350: count(solved, 350, "問"),
      solvedAll: count(solved, FE.questions.length, "問"),
    };
  };

  // まだ記録していない、取れたバッジの id
  FE.newBadges = (record) => Object.entries(FE.badgeState(record))
    .filter(([id, { done }]) => done && !(record.badges && record.badges[id])).map(([id]) => id);

  // ---------- チップのほめ言葉 ----------

  const PRAISES = [
    "今日の分、きっちりやり切りましたね。おみごとです！",
    "よくがんばりました！ この積み重ねが、本番の1点になります。",
    "今日も達成です。ゆっくり休んでくださいね。",
    "すごい集中力でした！ うれしくて、しっぽが光りました。",
    "自分で決めた目標を、守れましたね。胸を張ってください！",
    "また1つ、合格に近づきました。となりで見られて、うれしいです。",
    "間違えた問題も、今日の大事な収穫です。よくやり切りました！",
    "ばっちりです！ 今日も配線が、きれいにつながりました。",
    "コツコツ続けられるのは、りっぱな実力です。",
    "今日のあなたに、花丸を10個あげたいです！",
  ];

  const wearHint = (met) => {
    const next = FE.nextWear(met);
    return next ? `あと${next.days - met}日達成すると、「${next.name}」が届きます。` : "";
  };
  FE.wearHint = wearHint;

  // exams: 今日達成した科目、met: 達成した日の合計、item: 今回届いた着せ替え、rest: 残っている科目 { exam, rest }
  FE.praise = function ({ exams, met, item, rest }) {
    if (exams !== "AB") {
      return `科目${exams}は、今日の目標を達成しました！${rest ? ` 次は科目${rest.exam}を、あと${rest.rest}問解いてみませんか？` : ""}`;
    }
    const words = met === 1 ? "はじめての目標達成、おめでとうございます！ この1歩が、いちばん大きいです。" : PRAISES[met % PRAISES.length];
    return `${words}<br>${item ? `ごほうびに「${item.name}」が届きました！` : wearHint(met)}`;
  };
})(window.FE);
