// 学習時間の計測と、時間・日付の書き方。時刻の差を足していくので、画面の更新が遅れても時間はずれない。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // これより長く更新が途切れたら、PCのスリープなどとみなして数えない
  // （裏のタブでも更新は1分に1回ほど届くので、2分なら普通の学習は途切れない）
  const MAX_GAP = 2 * 60 * 1000;

  FE.createTimer = function (onTick) {
    let total = 0;
    let last = null; // 止まっている間は null
    let handle = null;

    function advance() {
      if (last === null) return;
      const now = Date.now();
      const gap = now - last;
      if (gap > 0 && gap <= MAX_GAP) total += gap;
      last = now;
    }

    return {
      start() {
        if (last !== null) return;
        last = Date.now();
        handle = setInterval(() => {
          advance();
          onTick(total);
        }, 500);
        onTick(total);
      },
      stop() {
        advance();
        last = null;
        clearInterval(handle);
        onTick(total);
      },
      elapsed() {
        advance();
        return total;
      },
      running: () => last !== null,
    };
  };

  FE.formatTime = function (ms) {
    const s = Math.floor(ms / 1000);
    const pad = (n) => String(n).padStart(2, "0");
    return pad(Math.floor(s / 3600)) + ":" + pad(Math.floor(s / 60) % 60) + ":" + pad(s % 60);
  };

  // 例: 2027年2月20日（土）
  FE.formatDate = (d) =>
    `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日（${"日月火水木金土"[d.getDay()]}）`;

  // 日付を "2027-02-20" の形にする
  FE.dateText = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

  // "2027-02-20" を日付にする。形が違うときや、ない日付のときは null
  FE.parseDate = function (text) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
    if (!m) return null;
    const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
    return d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]) ? d : null;
  };
})(window.FE);
