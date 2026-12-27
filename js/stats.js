// 成績の集計。分野ごとに直近20問の正解数を数え、得点と得意・苦手を出す。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const RECENT = 20; // 分野ごとに見る、直近の問題数
  const MIN = 5; // これより少ない分野は判定しない
  const ENOUGH = { A: 60, B: 20 }; // 全体の得点を合否の目安に使える問題数（本番と同じ数）

  // sure は、正解のうち「自信なし」の印がないもの。まぐれの正解で「得意」にならないようにする
  const judgeOf = (correct, sure, n) =>
    n < MIN ? "few" : correct * 10 < n * 6 ? "weak" : sure * 10 >= n * 8 ? "strong" : "normal";

  // 1000点満点に換算する。切り上げで600点に見えることがないよう、端数は切り捨てる
  const scoreOf = (correct, n) => (n === 0 ? null : Math.floor((correct * 1000) / n));

  // 分野の得点。1、2問だけで「1000点」や「0点」と出ないよう、判定と同じ問題数がたまるまでは出さない
  const fieldScore = (correct, n) => (n < MIN ? null : scoreOf(correct, n));
  const axisOf = ({ correct, n }) => ({ correct, n, score: fieldScore(correct, n), left: Math.max(0, MIN - n) });

  const sum = (list) => {
    const correct = list.reduce((s, x) => s + x.correct, 0);
    const n = list.reduce((s, x) => s + x.n, 0);
    return { correct, n, score: scoreOf(correct, n) };
  };

  // answers は [問題ID, 選んだ番号, 正解なら1, 日時] を古い順に並べたもの
  FE.stats = function (exam, answers) {
    const byNo = new Map(FE.CATEGORIES[exam].map((c) => [c.no, { ...c, recent: [], solved: new Set(), total: 0 }]));
    const categoryOf = new Map();
    for (const q of FE.questions) {
      if (q.exam !== exam) continue;
      categoryOf.set(q.id, byNo.get(q.category));
      byNo.get(q.category).total++;
    }
    for (const [id, , correct, , unsure] of answers) {
      const c = categoryOf.get(id);
      if (!c) continue;
      c.solved.add(id);
      c.recent.push({ correct, sure: correct && !unsure ? 1 : 0 });
      if (c.recent.length > RECENT) c.recent.shift();
    }

    const categories = [...byNo.values()].map((c) => {
      const correct = c.recent.reduce((s, x) => s + x.correct, 0);
      const sure = c.recent.reduce((s, x) => s + x.sure, 0);
      const n = c.recent.length;
      return {
        no: c.no, major: c.major, name: c.name, total: c.total, solved: c.solved.size,
        correct, n, score: fieldScore(correct, n), judge: judgeOf(correct, sure, n), left: Math.max(0, MIN - n),
      };
    });

    // レーダーチャートの軸。科目Aは大分類、科目Bは分野そのもの
    const axes = exam === "A"
      ? Object.entries(FE.MAJORS).map(([major, name]) => ({ name, ...axisOf(sum(categories.filter((c) => c.major === Number(major)))) }))
      : categories.map((c) => ({ name: c.name, ...axisOf(c) }));

    const all = sum(categories);
    return {
      categories,
      axes,
      weak: categories.filter((c) => c.judge === "weak"),
      total: { ...all, left: Math.max(0, ENOUGH[exam] - all.n) },
    };
  };

  FE.RECENT = RECENT;
  FE.judgeOf = judgeOf;
  FE.scoreOf = scoreOf;
  FE.PASS = 600;
  FE.JUDGE = { weak: "▲ 苦手", normal: "○ ふつう", strong: "◎ 得意", few: "－ データ不足" };

  const dayStart = (ms) => {
    const d = new Date(ms);
    return new Date(d.getFullYear(), d.getMonth(), d.getDate());
  };
  // from の日から to の日まで、日付が何回変わるか
  FE.daysBetween = (from, to) => Math.round((dayStart(to) - dayStart(from)) / 86400000);

  // 今日（まだ解いていなければ昨日）までの、続けて学習した日数
  FE.streak = function (answers, now) {
    const days = new Set(answers.map((a) => FE.daysBetween(a[3], now)));
    let day = days.has(0) ? 0 : 1;
    let count = 0;
    while (days.has(day)) {
      count++;
      day++;
    }
    return count;
  };
})(window.FE);
