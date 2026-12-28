// 最初に出す「ようこそ」画面と、受験日を選ぶカレンダー。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const toText = FE.dateText;
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

  // ---------- ようこそ ----------

  // 配線の先に書く、学べる内容。科目Aの9つの大分類に、科目Bの中心の「プログラミング」を足す（科目の名前は出さない）
  const fields = () => [...Object.values(FE.MAJORS), "プログラミング"];

  // チップが座る大きな端子から、分野の名前へのびる配線。左に5本、右に5本
  function traces() {
    const names = fields();
    return names.map((name, i) => {
      const isLeft = i < 5;
      const side = isLeft ? -1 : 1;
      const step = (i % 5) - 2;
      const y0 = 170 + step * 13;
      const y1 = 170 + step * 66;
      const x = (n) => 600 + side * n;
      return `<g><path d="M${x(80)} ${y0}H${x(112)}L${x(112 + Math.abs(y1 - y0))} ${y1}H${x(290)}"/>
        <circle cx="${x(298)}" cy="${y1}" r="8"/>
        <text x="${x(318)}" y="${y1 + 8}" text-anchor="${isLeft ? "end" : "start"}">${name}</text></g>`;
    }).join("") + `<circle class="hub" cx="600" cy="170" r="94"/>`;
  }

  // スマホ版。端子の左右から5本ずつ出て、まっすぐ上下に分かれ、分野の名前へつながる
  function phoneTraces() {
    const names = fields();
    const CX = 180;
    const CY = 130;
    return names.map((name, i) => {
      const side = i < 5 ? -1 : 1;
      const step = (i % 5) - 2;
      const x = (n) => CX + side * n;
      const y0 = CY + step * 8;
      const y1 = CY + step * 54;
      const down = Math.sign(step);
      const lane = Math.abs(step) === 2 ? 59 : 68; // 遠くへ行く線ほど、端子の近くで曲がる
      const cut = 6;
      const bend = step === 0 ? "" : `H${x(lane - cut)}L${x(lane)} ${y0 + down * cut}V${y1 - down * cut}L${x(lane + cut)} ${y1}`;
      const lines = name.length <= 6 ? [name] : FE.nameParts(name);
      const top = y1 + 4.5 - (lines.length - 1) * 8;
      return `<g><path d="M${x(40)} ${y0}${bend}H${x(76)}"/>
        <circle cx="${x(81)}" cy="${y1}" r="5"/>
        <text text-anchor="${side < 0 ? "end" : "start"}">${lines.map((t, k) => `<tspan x="${x(92)}" y="${top + k * 16}">${t}</tspan>`).join("")}</text></g>`;
    }).join("") + `<circle class="hub" cx="${CX}" cy="${CY}" r="50"/>`;
  }

  FE.showWelcome = function (app, onStart) {
    app.className = "welcome";
    app.innerHTML = `
      <div class="hero">
        <svg class="traces" viewBox="${FE.view.isPhone() ? "0 0 360 260" : "0 0 1200 340"}" aria-hidden="true">${FE.view.isPhone() ? phoneTraces() : traces()}</svg>
        ${FE.chipSvg("hello")}
      </div>
      <h1 aria-label="ようこそ">${[..."ようこそ"].map((c) => `<span aria-hidden="true">${c}</span>`).join("")}</h1>
      <p><span class="part">基本情報技術者試験の「合格ルート」へ。</span><span class="part">分野を順番につないで、合格を目指しましょう！</span></p>
      <button type="button" class="primary">はじめる <kbd>Enter</kbd></button>`;
    const button = app.querySelector("button");
    button.addEventListener("click", onStart);
    // オープニングを飛ばした Enter を押し続けても、そのまま次の画面へ進まないようにする
    button.addEventListener("keydown", (e) => e.repeat && e.preventDefault());
    const begin = (from) => {
      button.focus({ preventScroll: true });
      FE.shineWelcome(app, from);
    };
    if (FE.motion.calm.matches) begin();
    else FE.playOpening(app, begin);
  };

  // ---------- 受験日のカレンダー ----------

  // current: 今の受験日（Date か null）、unsolved: まだ解いていない問題数、isPast: 前の受験日が過ぎたか
  // goalsFor(残り日数) は、その日を選んだときの科目ごとの目標 [{ exam, goal }]
  // onPick には "2027-02-20" の形の文字列か、未定なら "undecided" を渡す。onCancel があれば「戻る」を出す
  FE.showDatePicker = function (app, { current, unsolved, goalsFor, isPast, onPick, onCancel }) {
    const today = addDays(new Date(), 0);
    let chosen = current && current >= today ? current : null;
    let month = new Date((chosen || today).getFullYear(), (chosen || today).getMonth(), 1);
    const isThisMonth = () => month <= today;

    const first = isPast
      ? "前の受験日が過ぎました。本当に、お疲れさまでした！ 次の受験日があれば、カレンダーから選んでくださいね。"
      : "受験日はいつですか？ ゴールの日を選んで、合格への道をつなぎましょう！ あとから変えられます。";

    const from = FE.leave(app);
    app.className = "welcome pick-date";
    app.innerHTML = `
      <h1>受験日を選ぶ</h1>
      <div class="picker">
        <div class="guide">
          <div class="chip-button">${FE.chipSvg("normal")}</div>
          <div class="bubble"><p role="status">${first}</p></div>
        </div>
        <section class="panel calendar">
          <header>
            <button type="button" data-move="-1" aria-label="前の月">${FE.uiIcon("prev")}</button>
            <h2 aria-live="polite"></h2>
            <button type="button" data-move="1" aria-label="次の月">${FE.uiIcon("next")}</button>
          </header>
          <div class="week" aria-hidden="true">${[..."日月火水木金土"].map((w) => `<span>${w}</span>`).join("")}</div>
          <div class="days"></div>
          <div class="way-key"></div>
        </section>
      </div>
      <div class="actions">
        <button type="button" class="primary" data-act="decide">この日に決める</button>
        <button type="button" data-act="undecided">まだ決めていない</button>
        ${onCancel ? `<button type="button" data-act="cancel">戻る</button>` : ""}
      </div>`;
    const $ = (selector) => app.querySelector(selector);

    // カレンダーの下に出す、今日から本番までの1本の道。月をまたいでも、全体が見えるようにする
    function keyHtml() {
      const day = (d) => `${d.getMonth() + 1}/${d.getDate()}`;
      const leg = (name, text, post, end) => `<div class="leg ${name}"><p>${text}</p><i></i><small>${post}</small>${end ? `<small class="end">${end}</small>` : ""}</div>`;
      if (chosen === null) return leg("dim", "日を選ぶと、合格への道がつながります", "今日", "本番");
      const left = FE.daysBetween(today, chosen);
      const span = FE.goalSpan(left);
      const goal = `<b class="num">${day(chosen)}</b> 本番`;
      if (left === 0) return leg("review", "いよいよ、今日が本番です！", "", goal);
      const solve = (end) => leg("solve", `問題を解く <b class="num">${span}</b>日`, "今日", end);
      return left === span ? solve(goal)
        : solve("") + leg("review", `復習と模試 <b class="num">${left - span}</b>日`, `<b class="num">${day(addDays(today, span))}</b> ひと回り`, goal);
    }

    // 今日から受験日までの帯に付ける名前。週や月の端では、帯の角を丸める（way-l、way-r）
    function wayNames(d, isLast) {
      if (chosen === null || d < today || d > chosen) return [];
      const isLeft = +d === +today || d.getDay() === 0 || d.getDate() === 1;
      const isFinal = FE.daysBetween(today, d) >= FE.goalSpan(FE.daysBetween(today, chosen)); // ひと回りしたあとの、復習と模試の日
      if (+d === +chosen) return isLeft ? [] : ["joined", isFinal && "final"];
      return ["way", isFinal && "final", isLeft && "way-l", (d.getDay() === 6 || isLast) && "way-r"];
    }

    function draw() {
      $("h2").textContent = `${month.getFullYear()}年${month.getMonth() + 1}月`;
      $("[data-move='-1']").disabled = isThisMonth();
      const last = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
      $(".days").innerHTML = Array.from({ length: last }, (_, i) => {
        const d = addDays(month, i);
        const isChosen = chosen !== null && +d === +chosen;
        const names = [+d === +today && "today", ...wayNames(d, i === last - 1)].filter(Boolean);
        return `<button type="button" data-day="${toText(d)}" aria-label="${FE.formatDate(d)}" aria-pressed="${isChosen}"
          ${d < today ? "disabled" : ""}${names.length ? ` class="${names.join(" ")}"` : ""}
          ${i === 0 ? `style="grid-column-start:${d.getDay() + 1}"` : ""}>${i + 1}</button>`;
      }).join("");
      $(".way-key").innerHTML = keyHtml();
      $("[data-act=decide]").disabled = chosen === null;
    }

    function move(to) {
      const side = Math.sign(to - month);
      month = to;
      draw();
      FE.turnMonth($(".days"), side);
    }

    function choose(d) {
      const before = chosen;
      chosen = d;
      move(new Date(d.getFullYear(), d.getMonth(), 1));
      if (before === null) {
        $(".guide .chip-button").innerHTML = FE.chipSvg("happy"); // 日が決まると、チップが喜ぶ
      }
      FE.lightWay(app, before && toText(before));
      const left = FE.daysBetween(today, d);
      let text = `<strong>${FE.formatDate(d)}</strong><br>`;
      text += left === 0 ? "今日が本番ですね。応援しています！" : `あと<b class="num days-left">${left}</b>日です。`;
      if (left > 0 && unsolved > 0) {
        const goals = goalsFor(left).map(({ exam, goal }) => `科目A ${goal}問`.replace("A", exam)).join("・");
        text += `今日の目標は${goals}です。毎日続けると、残りの${unsolved}問を${FE.goalEnd(left)}に解き終えられます！`;
      }
      if (toText(d) > FE.SYLLABUS_END) {
        text += `<br>この日は${FE.formatDate(FE.parseDate(FE.SYLLABUS_END))}より後なので、試験の制度が変わっています。このツールの分野の分け方は、変わる前のものです。`;
      }
      $(".bubble p").innerHTML = text;
      $("[data-act=decide]").textContent = `${d.getMonth() + 1}月${d.getDate()}日に決める`;
    }

    for (const b of app.querySelectorAll("[data-move]")) {
      b.addEventListener("click", () => {
        move(new Date(month.getFullYear(), month.getMonth() + Number(b.dataset.move), 1));
      });
    }
    $(".days").addEventListener("click", (e) => {
      const { day } = e.target.dataset;
      if (!day) return;
      choose(FE.parseDate(day));
      $(`[data-day="${day}"]`).focus();
    });
    // 矢印キーで日を動かす
    $(".days").addEventListener("keydown", (e) => {
      const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[e.key];
      if (!step || !e.target.dataset.day) return;
      e.preventDefault();
      const to = addDays(FE.parseDate(e.target.dataset.day), step);
      if (to < today) return;
      choose(to);
      $(`[data-day="${toText(to)}"]`).focus();
    });
    $("[data-act=decide]").addEventListener("click", () => {
      $("[aria-pressed=true]")?.classList.add("decided"); // この日が、トップ画面の「受験日まで」へ飛んでいく
      onPick(toText(chosen));
    });
    $("[data-act=undecided]").addEventListener("click", () => onPick("undecided"));
    if (onCancel) $("[data-act=cancel]").addEventListener("click", onCancel);

    draw();
    if (chosen) choose(chosen);
    ($("[aria-pressed=true]") || $(".days button:enabled")).focus({ preventScroll: true });
    window.scrollTo(0, 0);
    FE.shinePicker(app, from);
  };
})(window.FE);
