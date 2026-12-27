// カレンダーの画面（足あと・本番までの道のり・月の記録）と、目標を達成したときの演出。
// 着せ替えと実績バッジの画面は prize.js にある。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const WEEK = [..."日月火水木金土"];
  const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

  // ---------- 部品 ----------

  // 足あとのスタンプ。片方の科目だけの日は、うすい色で、達成した科目を書く
  function stampHtml(exams) {
    if (!exams) return "";
    return `<span class="stamp${exams === "AB" ? "" : " half"}"><svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 11.6c3.1 0 6 2.7 6 5.5 0 2.1-1.5 3.2-3.3 3.2-1.1 0-1.7-.5-2.7-.5s-1.6.5-2.7.5C7.5 20.3 6 19.2 6 17.1c0-2.8 2.9-5.5 6-5.5z"/>
        <ellipse cx="4.7" cy="11.3" rx="1.9" ry="2.5" transform="rotate(-24 4.7 11.3)"/><ellipse cx="9.1" cy="6.7" rx="2" ry="2.8" transform="rotate(-8 9.1 6.7)"/>
        <ellipse cx="14.9" cy="6.7" rx="2" ry="2.8" transform="rotate(8 14.9 6.7)"/><ellipse cx="19.3" cy="11.3" rx="1.9" ry="2.5" transform="rotate(24 19.3 11.3)"/></svg>${exams === "AB" ? "" : `<b>${exams}</b>`}</span>`;
  }

  const metName = (exams) => (exams === "AB" ? "目標を達成" : exams ? `科目${exams}だけ達成` : "");

  // 今日から本番までの道のり。左から進み、今いる所にチップが立つ。端子を押すと、その月のカレンダーになる
  const SPARE_DAYS = 14; // 受験日の前の、復習と模試にあてる日数（picker.js の目標の計算と同じ）
  function journeyHtml(start, today, examDate) {
    if (!examDate) {
      return `<section class="panel journey none">
          <p><b>受験日がまだ決まっていません。</b>選ぶと、毎日の目標が出て、足あとが付くようになります。</p>
          <button type="button" data-act="date">受験日を選ぶ</button>
        </section>`;
    }
    const left = FE.daysBetween(today, examDate);
    const total = Math.max(1, FE.daysBetween(start, examDate));
    const at = (d) => Math.max(0, Math.min(100, (FE.daysBetween(start, d) * 100) / total));
    const now = at(today);
    const half = addDays(examDate, -SPARE_DAYS);
    const isPhone = FE.view.isPhone();
    const isRoomy = at(half) - now >= 18 && 100 - at(half) >= (isPhone ? 17 : 12.5); // となりの文字と重ならないときだけ、言葉を付ける
    const isHalf = left >= 21; // これより近いと、ひと回りの目安が2週間前ではなくなる
    const day = (d) => `${d.getMonth() + 1}/${d.getDate()}`;
    const stop = (name, d, text, isNamed) => `<button type="button" class="stop ${name}" style="left:${at(d).toFixed(1)}%" data-go="${FE.dateText(d)}" aria-label="${day(d)} ${text}"><i></i>${isNamed ? `<span><b class="num">${day(d)}</b>${text}</span>` : ""}</button>`;
    return `<section class="panel journey">
        <p class="until">受験日まで<br><strong class="num">${left}</strong>日</p>
        <div class="track">
          <i class="done-part" style="width:${now.toFixed(1)}%"></i>
          ${+start === +today ? "" : stop("from", start, "はじめた日", now >= 24)}
          ${isHalf ? stop("half", half, "ひと回り", isRoomy) : ""}
          ${left > 0 ? stop("today", today, "今日", 100 - now >= 18) : ""}
          ${stop("exam", examDate, "本番", true)}
          <div class="walker" style="left:${now.toFixed(1)}%">${FE.chipSvg(left === 0 ? "cheer" : "normal")}</div>
        </div>
        <div class="when"><p>受験日<b>${FE.formatDate(examDate)}</b></p>
          <button type="button" data-act="date">受験日を変える</button></div>
      </section>`;
  }

  // ---------- カレンダーの画面 ----------

  // record: 学習の記録、examDate: 受験日（Date か null）、onDate: 受験日を選ぶ画面へ、onPrizes: ごほうびの画面へ、onHome: 最初の画面へ
  FE.showCalendar = function (app, { record, examDate, onDate, onPrizes, onHome }) {
    const { answers, days = {} } = record;
    const today = addDays(new Date(), 0);
    const met = FE.metDays(days);
    const counts = new Map(); // 日ごとの、解いた問題数
    for (const a of answers) {
      const text = FE.dateText(new Date(a[3]));
      counts.set(text, (counts.get(text) || 0) + 1);
    }
    const monthOf = (d) => new Date(d.getFullYear(), d.getMonth(), 1);
    const start = answers.length > 0 ? addDays(new Date(Math.min(answers[0][3], +today)), 0) : today;
    const first = monthOf(start);
    const last = monthOf(examDate && examDate > today ? examDate : today);
    let month = monthOf(today);

    // 日に重ねて出す札。その日に解いた科目ごとの数と、学習時間
    function dayHint(text) {
      const d = FE.parseDate(text);
      const ofDay = (at) => FE.dateText(new Date(at)) === text;
      const rows = ["A", "B"].map((exam) => {
        const list = answers.filter((a) => ofDay(a[3]) && a[0].startsWith(exam));
        return list.length === 0 ? "" : `<p class="floatcard-list">科目${exam}　<b class="num">${list.length}</b>問<small>正解 ${list.filter((a) => a[2] === 1).length}問</small></p>`;
      }).join("");
      const ms = record.sessions.filter((s) => ofDay(s.start)).reduce((s, x) => s + x.ms, 0);
      const toExam = examDate === null ? -1 : FE.daysBetween(d, examDate);
      const rest = [
        metName(days[text]),
        ms > 0 ? `学習時間 ${FE.formatTime(ms)}` : "",
        toExam === 0 ? "本番の日です" : toExam > 0 && d >= today ? `本番まで、あと${toExam}日` : "",
        rows === "" && d < today ? "学習の記録はありません" : "",
      ].filter(Boolean);
      return `<p class="floatcard-name">${FE.formatDate(d)}</p>${rows}${rest.map((t) => `<p class="floatcard-rest">${t}</p>`).join("")}`;
    }

    const from = FE.leave(app);
    app.className = "score-page calendar-page";
    app.innerHTML = `
      <header class="top">
        <h1>${FE.icon("calendar")}カレンダー</h1>
        <button type="button" data-act="home">${FE.uiIcon("home")}最初の画面へ</button>
      </header>
      ${journeyHtml(start, today, examDate)}
      <div class="cal-cols">
        <section class="panel calendar">
          <header>
            <button type="button" data-move="-1" aria-label="前の月">${FE.uiIcon("prev")}</button>
            <h2 aria-live="polite"></h2>
            <button type="button" data-move="1" aria-label="次の月">${FE.uiIcon("next")}</button>
          </header>
          <div class="week" aria-hidden="true">${WEEK.map((w) => `<span>${w}</span>`).join("")}</div>
          <ol class="month"></ol>
          <p class="key-marks"><span>${stampHtml("AB")}目標を達成</span><span>${stampHtml("A")}片方の科目だけ</span>${examDate ? '<span><i class="final"></i>復習と模試の2週間</span>' : ""}<span>日を押すと、その日の記録が出ます</span></p>
        </section>
        <div class="aside">
          <section class="panel record"><h2></h2><dl></dl></section>
          <section class="panel next">
            <h2>次のごほうび</h2>
            ${FE.chipSvg("happy")}
            <div>
              ${FE.gaugeHtml(met)}
              <button type="button" data-act="prizes">${FE.uiIcon("gift")}ごほうびを見る</button>
            </div>
          </section>
        </div>
      </div>`;
    const $ = (selector) => app.querySelector(selector);

    function draw() {
      $(".calendar h2").textContent = `${month.getFullYear()}年${month.getMonth() + 1}月`;
      $("[data-move='-1']").disabled = month <= first;
      $("[data-move='1']").disabled = month >= last;
      const size = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
      $(".month").style.setProperty("--rows", Math.ceil((month.getDay() + size) / 7));
      $(".month").innerHTML = Array.from({ length: size }, (_, i) => {
        const d = addDays(month, i);
        const text = FE.dateText(d);
        const isExam = examDate !== null && +d === +examDate;
        const n = counts.get(text) || 0;
        const toExam = examDate === null ? 0 : FE.daysBetween(d, examDate);
        const isFinal = toExam > 0 && toExam <= SPARE_DAYS;
        const name = [isExam ? "受験日" : "", metName(days[text]), n > 0 ? `${n}問` : ""].filter(Boolean).join("、");
        const kind = [+d === +today ? "today" : "", days[text] ? "met" : n > 0 ? "studied" : "", isExam ? "exam" : isFinal ? "final" : ""].filter(Boolean).join(" ");
        return `<li class="${kind}" data-day="${text}"${i === 0 ? ` style="grid-column-start:${d.getDay() + 1}"` : ""}><span class="date">${i + 1}</span>${n > 0 ? `<span class="count-of num" aria-hidden="true">${n}<small>問</small></span>` : ""}${isExam ? "<em>本番</em>" : stampHtml(days[text])}${name ? `<span class="sr">${name}</span>` : ""}</li>`;
      }).join("");
      const inMonth = (text) => text.startsWith(FE.dateText(month).slice(0, 7));
      const sum = (list) => list.reduce((s, n) => s + n, 0);
      const solved = [...counts].filter(([text]) => inMonth(text)).map(([, n]) => n);
      const ms = sum(record.sessions.filter((s) => inMonth(FE.dateText(new Date(s.start)))).map((s) => s.ms));
      $(".record h2").textContent = `${month.getMonth() + 1}月の記録`;
      $(".record dl").innerHTML = [
        ["target", "目標を達成", Object.keys(days).filter((text) => days[text] === "AB" && inMonth(text)).length, "日"],
        ["calendar", "学習した日", solved.length, "日"],
        ["pen", "解いた問題", sum(solved), "問"],
        ["clock", "学習時間", FE.formatTime(ms), ""],
      ].map(([icon, name, n, unit]) => `<div><dt>${FE.icon(icon)}${name}</dt><dd class="num"><b>${n}</b><small>${unit}</small></dd></div>`).join("");
    }

    function move(to) {
      const side = Math.sign(to - month);
      month = to;
      draw();
      FE.shineMonth(app, side);
    }
    for (const b of app.querySelectorAll("[data-move]")) {
      b.addEventListener("click", () => move(new Date(month.getFullYear(), month.getMonth() + Number(b.dataset.move), 1)));
    }
    for (const b of app.querySelectorAll("[data-go]")) {
      b.addEventListener("click", () => move(monthOf(FE.parseDate(b.dataset.go))));
    }
    $("[data-act=date]").addEventListener("click", onDate);
    $("[data-act=prizes]").addEventListener("click", onPrizes);
    $("[data-act=home]").addEventListener("click", onHome);
    draw();
    window.scrollTo(0, 0);
    $("[data-act=home]").focus({ preventScroll: true });
    FE.shineCalendar(app, from, dayHint);
  };

  // ---------- 目標を達成したときの演出 ----------

  // 配線の図。科目A → 科目B → 達成 の順に電気が通り、最後の端子から光が広がる
  function circuitSvg(goals, exams) {
    const ROUND = (2 * Math.PI * 24).toFixed(1);
    const isAll = exams === "AB";
    const pads = goals.map(({ exam, done, goal }, i) => {
      const x = 42 + i * 112;
      const isMet = done >= goal;
      const gone = Math.min(1, done / goal);
      return `<g class="pad-${exam}"><circle class="rail" cx="${x}" cy="46" r="24"/>
          <circle class="gone" cx="${x}" cy="46" r="24" transform="rotate(-90 ${x} 46)" stroke-dasharray="${(ROUND * gone).toFixed(1)} 200"/>
          <text class="big" x="${x}" y="54">${exam}</text><text x="${x}" y="96">${isMet ? `${goal}問 ○` : `あと${goal - done}問`}</text></g>`;
    }).join("");
    const wire = (x, isLit) => `<path class="rail" d="M${x} 46h64"/>${isLit ? `<path class="live" d="M${x} 46h64"/>` : ""}`;
    const sparks = Array.from({ length: 10 }, (_, i) => {
      const t = (Math.PI * 2 * (i + 0.5)) / 10;
      const at = (r) => `${(266 + r * Math.cos(t)).toFixed(1)} ${(46 + r * Math.sin(t)).toFixed(1)}`;
      const [cx, cy] = at(43).split(" ");
      return `<g class="spark"><path d="M${at(33)}L${at(40)}"/><circle cx="${cx}" cy="${cy}" r="2.2"/></g>`;
    }).join("");
    return `<svg class="circuit" viewBox="0 0 320 104" role="img" aria-label="${goals.map((g) => `科目${g.exam} ${Math.min(g.done, g.goal)} / ${g.goal}問`).join("、")}">
        ${wire(66, exams.includes("A"))}${wire(178, isAll)}${pads}
        <g class="end${isAll ? " on" : ""}"><circle cx="266" cy="46" r="28"/><text x="266" y="52">達成</text></g>${isAll ? sparks : ""}</svg>`;
  }

  // 今日までの7日間。右端の今日のマスにスタンプを押す
  function weekHtml(days, now) {
    const today = addDays(new Date(now), 0);
    return `<ol class="this-week">${WEEK.map((_, i) => {
      const d = addDays(today, i - 6);
      const isToday = +d === +today;
      return `<li${isToday ? ' class="today"' : ""}><span>${WEEK[d.getDay()]}</span><b class="num">${d.getDate()}</b>${stampHtml(days[FE.dateText(d)]) || '<i class="stamp none"></i>'}</li>`;
    }).join("")}</ol>`;
  }

  // party は app.js の earn が返すもの。目標もバッジも新しくなければ null
  FE.partyHtml = function (party) {
    if (!party) return "";
    const { goals, exams, isNew, days, met, item, badges, now } = party;
    const rest = goals.find((g) => g.goal !== null && g.done < g.goal);
    const stage = isNew ? `<div class="stage">
          ${circuitSvg(goals, exams)}
          ${weekHtml(days, now)}
          <div class="praise">${FE.chipSvg(exams === "AB" ? "hello" : "cheer")}
            <div class="bubble"><p role="status">${FE.praise({ exams, met, item, rest: rest && { exam: rest.exam, rest: rest.goal - rest.done } })}</p>
              ${item ? `<button type="button" class="link" data-act="try">着けてみる</button>` : ""}
              <button type="button" class="link" data-act="replay">もう一度見る</button></div>
          </div>
        </div>` : "";
    const won = badges.length > 0 ? `<div class="won"><h2>新しいバッジ</h2><ul>${badges.map((id) => {
      const b = FE.badgeOf(id);
      return `<li>${FE.badgeSvg(b, true)}<b>${b.name}</b></li>`;
    }).join("")}</ul></div>` : "";
    return `<section class="panel party">${stage}${won}</section>`;
  };

  // 画面に出したあとの動き。1回目だけ、配線 → スタンプ → チップの言葉 → バッジ の順に見せる
  FE.bindParty = function (app, party) {
    if (!party) return;
    const box = app.querySelector(".party");
    const { item } = party;
    const button = box.querySelector("[data-act=try]");
    if (button) {
      const show = () => {
        if (FE.wearing()[item.slot] !== item.id) return;
        button.textContent = "着けました";
        button.disabled = true;
      };
      button.addEventListener("click", () => {
        FE.putOn(item, true);
        box.querySelector(".praise > .chip").outerHTML = FE.chipSvg("hello");
        show();
      });
      show();
    }
    box.querySelector("[data-act=replay]")?.addEventListener("click", () => play(box, party));
    if (party.isPlayed) return;
    party.isPlayed = true;
    play(box, party);
  };

  let plays = 0; // 「もう一度見る」を続けて押したとき、前の回の音を止めるための番号

  function play(box, party) {
    const all = (selector) => [...box.querySelectorAll(selector)];
    const mine = ++plays;
    FE.readySound();
    // 演出の途中でほかの画面へ移ったら、残りの音は鳴らさない
    const sound = (name, delay, step) => setTimeout(() => {
      if (mine === plays && box.isConnected) FE.playSound(name, step);
    }, delay);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sound(party.isNew ? "stamp" : "badge", 150);
      return;
    }
    for (const a of box.getAnimations({ subtree: true })) a.cancel();

    const run = (el, frames, delay, duration, easing = "ease-out") => el.animate(frames, { delay, duration, easing, fill: "backwards" });
    const grow = (el, delay, duration) => {
      const length = el.getTotalLength();
      const [shown] = (el.getAttribute("stroke-dasharray") || String(length)).split(" ");
      run(el, [{ strokeDasharray: `0 ${length + 60}` }, { strokeDasharray: `${shown} ${length + 60}` }], delay, duration);
    };
    let at = 200;
    if (party.isNew) {
      const gones = all(".circuit .gone");
      const lives = all(".circuit .live");
      gones.forEach((el, i) => {
        grow(el, at, 420);
        if (party.exams.includes("AB"[i])) sound("wire", at, i);
        at += 380;
        if (lives[i]) grow(lives[i], at, 240);
        at += lives[i] ? 220 : 0;
      });
      const end = box.querySelector(".end.on");
      if (end) {
        sound("goal", at + 60);
        run(end, [{ opacity: 0.25, transform: "scale(0.7)" }, { opacity: 1, transform: "scale(1.16)", offset: 0.6 }, { opacity: 1, transform: "scale(1)" }], at, 360);
        for (const el of all(".spark")) run(el, [{ opacity: 0, transform: "scale(0.5)" }, { opacity: 1, transform: "scale(1.12)", offset: 0.6 }, { opacity: 1, transform: "scale(1)" }], at + 140, 460);
        at += 520;
      }
      const stamp = box.querySelector(".today .stamp");
      run(stamp, [{ opacity: 0, transform: "scale(2.6) rotate(-26deg)" }, { opacity: 1, transform: "scale(0.86) rotate(-10deg)", offset: 0.7 }, { opacity: 1, transform: "scale(1) rotate(-10deg)" }], at + 120, 380, "ease-in");
      sound("stamp", at + 380);
      run(box.querySelector(".today"), [{ transform: "none" }, { transform: "translateY(3px)", offset: 0.5 }, { transform: "none" }], at + 370, 200);
      at += 640;
      run(box.querySelector(".praise > .chip"), [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "translateY(-5px)", offset: 0.6 }, { opacity: 1, transform: "none" }], at, 420);
      run(box.querySelector(".praise .bubble"), [{ opacity: 0, transform: "translateX(-10px)" }, { opacity: 1, transform: "none" }], at + 220, 300);
      at += 560;
    }
    if (party.badges.length > 0) sound("badge", at + 60);
    all(".won li").forEach((el, i) => run(el, [{ opacity: 0, transform: "scale(0.6)" }, { opacity: 1, transform: "scale(1.08)", offset: 0.7 }, { opacity: 1, transform: "none" }], at + i * 110, 340));
  }
})(window.FE);
