// 最初に出す「ようこそ」画面と、受験日を選ぶカレンダー。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const pad = (n) => String(n).padStart(2, "0");
  const toText = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

  // ---------- ようこそ ----------

  // チップが座る大きな端子から、分野の名前へのびる配線。左に5本、右に5本
  function traces() {
    const names = [...Object.values(FE.MAJORS), "科目B プログラム"];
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
    const names = [...Object.values(FE.MAJORS), "科目B プログラム"];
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

  // 配線を1本ずつのばす。動きを減らす設定のPCでは、最初から描き終えた形で出す
  function drawTraces(app) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    app.querySelectorAll(".traces g").forEach((g, i) => {
      const delay = 200 + i * 90;
      const path = g.querySelector("path");
      const length = path.getTotalLength();
      path.animate(
        [{ strokeDasharray: length, strokeDashoffset: length }, { strokeDasharray: length, strokeDashoffset: 0 }],
        { duration: 500, delay, fill: "backwards", easing: "ease-out" });
      for (const end of g.querySelectorAll("circle, text")) {
        end.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: delay + 400, fill: "backwards" });
      }
    });
  }

  FE.showWelcome = function (app, onStart) {
    app.className = "welcome";
    app.innerHTML = `
      <div class="hero">
        <svg class="traces" viewBox="${FE.view.isPhone() ? "0 0 360 260" : "0 0 1200 340"}" aria-hidden="true">${FE.view.isPhone() ? phoneTraces() : traces()}</svg>
        ${FE.chipSvg("hello")}
      </div>
      <h1>ようこそ</h1>
      <p><span class="part">基本情報技術者試験の「合格ルート」へ。</span><span class="part">分野を順番につないで、合格を目指しましょう。</span></p>
      <button type="button" class="primary">はじめる <kbd>Enter</kbd></button>`;
    app.querySelector("button").addEventListener("click", onStart);
    drawTraces(app);
    app.querySelector("button").focus({ preventScroll: true });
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
      ? "前の受験日が過ぎました。おつかれさまでした！ 次の受験日があれば、カレンダーから選んでください。"
      : "受験日はいつですか？ カレンダーから選んでください。あとから変えられます。";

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
        </section>
      </div>
      <div class="actions">
        <button type="button" class="primary" data-act="decide">この日に決める</button>
        <button type="button" data-act="undecided">まだ決めていない</button>
        ${onCancel ? `<button type="button" data-act="cancel">戻る</button>` : ""}
      </div>`;
    const $ = (selector) => app.querySelector(selector);

    function draw() {
      $("h2").textContent = `${month.getFullYear()}年${month.getMonth() + 1}月`;
      $("[data-move='-1']").disabled = isThisMonth();
      const last = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
      $(".days").innerHTML = Array.from({ length: last }, (_, i) => {
        const d = addDays(month, i);
        const isChosen = chosen !== null && +d === +chosen;
        return `<button type="button" data-day="${toText(d)}" aria-label="${FE.formatDate(d)}" aria-pressed="${isChosen}"
          ${d < today ? "disabled" : ""}${+d === +today ? ' class="today"' : ""}
          ${i === 0 ? `style="grid-column-start:${d.getDay() + 1}"` : ""}>${i + 1}</button>`;
      }).join("");
      $("[data-act=decide]").disabled = chosen === null;
    }

    function choose(d) {
      chosen = d;
      month = new Date(d.getFullYear(), d.getMonth(), 1);
      draw();
      const left = FE.daysBetween(today, d);
      let text = `<strong>${FE.formatDate(d)}</strong><br>`;
      text += left === 0 ? "今日が本番ですね。応援しています！" : `あと${left}日です。`;
      if (left > 0 && unsolved > 0) {
        const goals = goalsFor(left).map(({ exam, goal }) => `科目A ${goal}問`.replace("A", exam)).join("・");
        text += `今日の目標は${goals}です。毎日続けると、残りの${unsolved}問を${FE.goalEnd(left)}に解き終えられます。`;
      }
      if (toText(d) > FE.SYLLABUS_END) {
        text += `<br>この日は${FE.formatDate(FE.parseDate(FE.SYLLABUS_END))}より後なので、試験の制度が変わっています。このツールの分野の分け方は、変わる前のものです。`;
      }
      $(".bubble p").innerHTML = text;
      $("[data-act=decide]").textContent = `${d.getMonth() + 1}月${d.getDate()}日に決める`;
    }

    for (const b of app.querySelectorAll("[data-move]")) {
      b.addEventListener("click", () => {
        month = new Date(month.getFullYear(), month.getMonth() + Number(b.dataset.move), 1);
        draw();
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
    $("[data-act=decide]").addEventListener("click", () => onPick(toText(chosen)));
    $("[data-act=undecided]").addEventListener("click", () => onPick("undecided"));
    if (onCancel) $("[data-act=cancel]").addEventListener("click", onCancel);

    draw();
    if (chosen) choose(chosen);
    ($("[aria-pressed=true]") || $(".days button:enabled")).focus({ preventScroll: true });
    window.scrollTo(0, 0);
  };
})(window.FE);
