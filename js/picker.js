// 出題する問題を選ぶ。
// 未出題 → 前回まちがえた問題 → 前回正解した問題 の順。解いたことがある問題どうしは、古いものを先にする。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // isWrongFirst が false なら、前回の正誤は見ない（模試で、まちがえた問題ばかりにならないようにする）
  FE.pick = function (pool, answers, count, isWrongFirst = true) {
    const last = new Map(); // 問題ID → 最後の解答（answers は古い順なので、後の解答で上書きされる）
    for (const a of answers) last.set(a[0], a);

    const items = pool.map((q) => {
      const a = last.get(q.id);
      return {
        q,
        rank: !a ? 0 : isWrongFirst && a[2] === 0 ? 1 : 2,
        time: a ? a[3] : 0,
        random: Math.random(),
      };
    });
    items.sort((x, y) => x.rank - y.rank || x.time - y.time || x.random - y.random);

    // 類題は1回の学習で1問だけ。問題が足りないときだけ、残りを最後に回して使う
    const groups = new Set();
    const first = [];
    const rest = [];
    for (const { q } of items) {
      if (q.similarGroup && groups.has(q.similarGroup)) {
        rest.push(q);
      } else {
        if (q.similarGroup) groups.add(q.similarGroup);
        first.push(q);
      }
    }
    return first.concat(rest).slice(0, count);
  };
})(window.FE);
