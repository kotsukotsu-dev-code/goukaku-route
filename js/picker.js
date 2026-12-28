// 出題する問題を選ぶ。
// 未出題 → 復習する問題（前回間違えたか、自信がなかった問題）→ 前回正解した問題 の順。解いたことがある問題どうしは、古いものを先にする。
// 未出題の中では、2022年度からの過去問と自作問題を先に出し、それより古い過去問を後に回す（古い問題は本番に出にくいため）。
// ただし、解いてから2日以上たった復習は、未出題が残っていても3問に1問まで混ぜる（全部解き終わるまで戻ってこないのを防ぐため）。
// 2問以下の回でも、時期の来た復習があれば1問は入れる（1日の問題数が少ない科目Bで、復習が出なくなるのを防ぐため）。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const REVIEW_DAYS = 2;
  const REVIEW_RATE = 0.3;

  // 今の試験の形になった2022年度（令和4年度）からの過去問か、自作の問題か
  FE.isRecent = (q) => q.sources.some((s) => {
    const m = /令和(\d+)年度/.exec(s);
    return s === "自作" || s.includes("2022年4月公開") || (m !== null && Number(m[1]) >= 4);
  });

  // answers の1件が、復習する解答か（5つ目は「自信なし」の印）
  FE.needsReview = (a) => a[2] === 0 || a[4] === 1;
  // 復習の時期が来ているか
  FE.isDue = (a, now) => FE.needsReview(a) && FE.daysBetween(a[3], now) >= REVIEW_DAYS;
  // 問題ID → 最後の解答（answers は古い順なので、後の解答で上書きされる）
  FE.lastAnswers = (answers) => new Map(answers.map((a) => [a[0], a]));

  // isStudy が false なら、前回の正誤は見ない（模試で、間違えた問題ばかりにならないようにする）
  FE.pick = function (pool, answers, count, isStudy = true) {
    const last = FE.lastAnswers(answers);
    const now = Date.now();
    const isMixing = isStudy && pool.some((q) => !last.has(q.id)); // 混ぜる相手の未出題がなければ、ふつうの順に出す
    const items = pool.map((q) => {
      const a = last.get(q.id);
      return {
        q,
        isDue: isMixing && Boolean(a) && FE.isDue(a, now),
        rank: !a ? (FE.isRecent(q) ? 0 : 1) : isStudy && FE.needsReview(a) ? 2 : 3,
        time: a ? a[3] : 0,
        random: Math.random(),
      };
    });
    const byOrder = (x, y) => x.rank - y.rank || x.time - y.time || x.random - y.random;
    items.sort((x, y) => y.isDue - x.isDue || byOrder(x, y));

    // 類題は1回の学習で1問だけ。問題が足りないときだけ、残りを最後に回して使う
    const groups = new Set();
    const first = [];
    const rest = [];
    for (const item of items) {
      const group = item.q.similarGroup;
      if (group && groups.has(group)) {
        rest.push(item);
      } else {
        if (group) groups.add(group);
        first.push(item);
      }
    }

    const size = Math.min(count, pool.length);
    const due = first.filter((x) => x.isDue).slice(0, Math.max(1, Math.floor(size / 3)));
    const isMixed = new Set(due);
    const others = first.filter((x) => !isMixed.has(x)).sort(byOrder).concat(rest);
    // 3問目、6問目、…に復習を入れる。3問に足りない回は最後に入れる
    const list = [];
    while (list.length < size) {
      const isTurn = due.length > 0 && (list.length % 3 === 2 || size - list.length <= due.length);
      list.push((isTurn || others.length === 0 ? due : others).shift());
    }
    return list.map((x) => x.q);
  };

  // 今日の目標の問題数。questions は科目ごとに渡す。新しく解く分と、復習の分を足す。
  // 新しい問題は、受験日の2週間前にひと回りし、残りの日を復習と模試に使えるようにする。
  // 受験日が近いときは、急に増えないよう、残りの日数の3分の1をかけて終える数にする。
  // 解くたびに変わらないよう、今日の始まりの記録から計算する
  const SPARE_DAYS = 14;
  const LEAST = { A: 7, B: 3 };
  // 問題をひと回りするのにかける日数。残りの日は、復習と模試に使う
  FE.goalSpan = (daysLeft) => Math.max(daysLeft - SPARE_DAYS, Math.ceil(daysLeft / 3));
  // 目標どおりに解くと、いつまでにひと回りできるか
  FE.goalEnd = (daysLeft) => (daysLeft - FE.goalSpan(daysLeft) === SPARE_DAYS ? "受験の2週間前" : "受験日より前");
  FE.dailyGoal = function (exam, answers, daysLeft, now) {
    const questions = FE.questions.filter((q) => q.exam === exam);
    const before = FE.lastAnswers(answers.filter((a) => FE.daysBetween(a[3], now) > 0));
    const span = FE.goalSpan(daysLeft);
    const fresh = Math.ceil(questions.filter((q) => !before.has(q.id)).length / span);
    const due = questions.filter((q) => before.has(q.id) && FE.isDue(before.get(q.id), now)).length;
    // 復習は、混ぜて出す分か、たまった分を1週間で片付ける数の、多いほう
    // 小数の誤差（6 が 6.000…01 になる）で1問多くならないよう、少し引いてから切り上げる
    const mixed = Math.ceil((fresh * REVIEW_RATE) / (1 - REVIEW_RATE) - 1e-9);
    const review = Math.min(due, Math.max(mixed, Math.ceil(due / 7)));
    return Math.max(LEAST[exam], fresh + review);
  };
})(window.FE);
