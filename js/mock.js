// 模試。本番と同じ時間・問題数で解き、終わってからまとめて採点する。
// 画面は 模試の最初 → 解答 → 結果 → 見直し。解いている途中の状態は保存するので、閉じても続きから始められる。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // plan は [分野の番号, 問題数]。IPA の令和4年度サンプル問題（科目A 60問、科目B 20問）を分野ごとに数えた配分。
  // サンプルにない「8 情報メディア」は、近い「7 ユーザーインタフェース」と合わせて1問にする
  FE.MOCK = {
    A: {
      minutes: 90,
      plan: [[[1], 3], [[2], 6], [[3], 3], [[4], 2], [[5], 4], [[6], 1], [[7, 8], 1], [[9], 4], [[10], 5], [[11], 8], [[12], 3], [[13], 1],
        [[14], 3], [[15], 2], [[16], 2], [[17], 2], [[18], 1], [[19], 1], [[20], 1], [[21], 3], [[22], 3], [[23], 1]],
    },
    B: { minutes: 100, plan: [[[1], 2], [[2], 5], [[3], 5], [[4], 4], [[5], 4]] },
  };
  const sizeOf = (exam) => FE.MOCK[exam].plan.reduce((sum, [, n]) => sum + n, 0);
  const limitOf = (exam) => FE.MOCK[exam].minutes * 60 * 1000;

  const HURRY = 5 * 60 * 1000; // 残りがこれを切ったら知らせる
  const SAVE_EVERY = 10 * 1000; // 残り時間を保存する間隔

  // 残り時間は切り上げる（00:00:00 になったら終わり、にするため）
  const formatLeft = (ms) => FE.formatTime(Math.ceil(Math.max(0, ms) / 1000) * 1000);

  // app.js から、画面の置き場所と共通の動きを受け取る
  FE.createMock = function ({ app, save, readRecord, showNotice, showHome, startWeak, syncNow, earn }) {
    const $ = (selector) => app.querySelector(selector);
    const byId = new Map(FE.questions.map((q) => [q.id, q]));

    let run = null; // 解いている途中の模試 { exam, start, ms, index, items, timer, savedAt }
    let review = null; // 見直し中 { items, index, start, timer, back }

    // ---------- 途中の模試の保存 ----------

    // items は { id, order: 選択肢の並び, chosen: 選んだ番号か null, flag: 「見直す」の印 }
    const isItem = (x) => {
      const q = x && byId.get(x.id);
      return Boolean(q) && Array.isArray(x.order) && x.order.length === q.choices.length &&
        q.choices.every((_, i) => x.order.includes(i)) &&
        (x.chosen === null || x.order.includes(x.chosen));
    };

    // 途中の模試。なければ null（形がおかしいものも、ないものとして扱う）
    function loadSaved() {
      try {
        const d = JSON.parse(FE.storage.loadMock());
        const ok = d !== null && FE.MOCK[d.exam] && d.start > 0 && d.ms >= 0 &&
          Array.isArray(d.items) && d.items.length > 0 && d.items.every(isItem) && d.items[d.index];
        return ok ? d : null;
      } catch (e) {
        return null;
      }
    }

    const elapsed = () => Math.min(run.ms + run.timer.elapsed(), limitOf(run.exam));

    function saveRun() {
      const { exam, start, index, items } = run;
      const ms = elapsed();
      run.savedAt = ms;
      return save(() => {
        FE.storage.saveMock(JSON.stringify({ exam, start, ms, index, items }));
        FE.storage.saveSession(start, ms);
      });
    }

    // ---------- 前に受けた模試 ----------

    // 模試の問題と答え [[問題ID, 選んだ番号か null], …]。
    // 問題を残していなかったころの模試は、採点した日時が同じ解答から探す（答えなかった問題は分からない）
    function itemsOf(m, answers) {
      const list = m.items || answers.filter((a) => a[3] === m.at).map((a) => [a[0], a[1]]);
      return list.filter(([id, chosen]) => {
        const q = byId.get(id);
        return q && q.exam === m.exam && (chosen === null || chosen < q.choices.length);
      });
    }

    function showPast(m) {
      const { answers } = readRecord();
      const unsure = new Set(answers.filter((a) => a[3] === m.at && a[4] === 1).map((a) => a[0]));
      const results = itemsOf(m, answers).map(([id, chosen]) => {
        const q = byId.get(id);
        return { id, chosen, order: FE.shuffledOrder(q.choices.length), category: q.category, correct: chosen === q.answer, at: m.at, unsure: unsure.has(id) };
      });
      showResult({ exam: m.exam, ms: m.ms, results, correct: m.correct, n: m.n, empty: m.n - results.filter((r) => r.chosen !== null).length, date: m.at });
    }

    // ---------- 模試の最初の画面 ----------

    function pastHtml(mocks) {
      if (mocks.length === 0) return `<p>受けた模試の得点が、ここに並びます。</p>`;
      const { answers } = readRecord();
      const rows = [...mocks].reverse().map((m) => {
        const score = FE.scoreOf(m.correct, m.n);
        const passed = score >= FE.PASS;
        return `<tr><td>${FE.formatDate(new Date(m.at))}</td><td>科目${m.exam}</td><td class="num">${score}</td>
          <td class="num">${m.correct} / ${m.n}</td><td class="num">${FE.formatTime(m.ms)}</td>
          <td class="${passed ? "right" : ""}">${passed ? "○ 合格ライン到達" : `あと${FE.PASS - score}点`}</td>
          <td>${itemsOf(m, answers).length > 0 ? `<button type="button" data-past="${m.start}" aria-label="${FE.formatDate(new Date(m.at))}の科目${m.exam}の模試を見直す">見直す</button>` : ""}</td></tr>`;
      }).join("");
      return `<table class="fields"><thead><tr><th>受けた日</th><th>科目</th><th>得点</th><th>正解</th><th>かかった時間</th><th>合格ライン（600点）</th><th></th></tr></thead><tbody>${rows}</tbody></table>`;
    }

    // 時計の絵。中に1問あたりの時間の目安を書く。目盛りは、どちらの科目も60本にして、同じ形にそろえる
    // 途中の模試（saved）では、解答ずみの割合だけ目盛りに色を付け、目安は残り時間と残りの問題数から出す
    const TICKS = 60;
    function dialSvg(exam, saved = null) {
      const n = sizeOf(exam);
      const solved = saved ? saved.items.filter((x) => x.chosen !== null).length : n;
      const ticks = Array.from({ length: TICKS }, (_, i) =>
        `<path class="tick${i < Math.round((solved * TICKS) / n) ? " on" : ""}" d="M60 4v9" transform="rotate(${((i + 0.5) * 360) / TICKS} 60 60)"/>`).join("");
      const seconds = saved && solved < n ? (limitOf(exam) - saved.ms) / 1000 / (n - solved) : limitOf(exam) / 1000 / n;
      const [time, unit] = seconds < 120 ? [Math.floor(seconds), "秒"] : [Math.floor(seconds / 60), "分"];
      return `<svg class="dial" viewBox="0 0 120 120" role="img" aria-label="1問にかけられる時間の目安は${time}${unit}">${ticks}
          <text x="60" y="47">1問</text><text class="big" x="60" y="72">${time}<tspan class="unit" dx="2">${unit}</tspan></text><text x="60" y="89">が目安</text>
          <g class="hand"><path d="M32 23.6A46 46 0 0 1 60 14"/><circle cx="60" cy="14" r="4"/></g></svg>`;
    }

    // 出題の内訳。棒の長さは、その科目の全問題に占める割合（科目Aと科目Bで同じ目盛り。いちばん多い分野が、ほぼ右端まで届く）
    function mixHtml(exam) {
      const rows = new Map();
      for (const [numbers, count] of FE.MOCK[exam].plan) {
        const c = FE.CATEGORIES[exam].find((x) => x.no === numbers[0]);
        const name = exam === "A" ? FE.MAJORS[c.major] : c.name;
        rows.set(name, (rows.get(name) || 0) + count);
      }
      return `<div class="mix"><h3>出題の内訳</h3><ul>${[...rows].map(([name, count]) =>
        `<li><span>${name}</span><i style="--share:${(count / sizeOf(exam)).toFixed(3)}"></i><b class="num">${count}</b>問</li>`).join("")}</ul></div>`;
    }

    // 途中の模試で、どこまで答えたか。正誤は採点まで見せないので、答えたか、★を付けたかだけを出す
    function slotsHtml(items) {
      const isFlagged = items.some((x) => x.flag);
      return `<div class="slots"><h3>解答の状況<span><i class="on">✓</i>解答ずみ　<i>－</i>まだ${isFlagged ? "　★ 見直す" : ""}</span></h3>
        <ul class="slots-${items.length}">${items.map((x, i) => `<li class="${x.chosen === null ? "" : "on"}">${i + 1}<b>${x.chosen === null ? "－" : "✓"}</b>${x.flag ? "<i>★</i>" : ""}</li>`).join("")}</ul></div>`;
    }

    // 枠の下が空いているときだけ、チップが座る（空きが足りないときは css が隠す）
    const perchHtml = ({ mood, text }) => `<div class="perch"><div><p>${text.split("|").map((part) => `<span class="part">${part}</span>`).join("").replaceAll("<br></span>", "</span><br>")}</p>${FE.chipSvg(mood)}</div></div>`;

    // 模試の入口で、チップが掛ける言葉。前の結果に合わせて、次も受けたくなるように誘う。| は、狭い画面で折り返してよい所
    function inviteOf(saved, mocks) {
      if (saved) return { mood: "cheer", text: "続きが|待っていますよ！<br>|最後まで、|いっしょに|走り切りましょう！" };
      if (mocks.length === 0) return { mood: "cheer", text: "初めての模試、|いっしょに|挑戦しましょう！<br>|何点でも、|そこが合格への|スタートです！" };
      const last = mocks[mocks.length - 1];
      const rest = FE.PASS - FE.scoreOf(last.correct, last.n);
      if (rest <= 0) {
        const other = last.exam === "A" ? "B" : "A";
        const isBoth = mocks.some((m) => m.exam === other && FE.scoreOf(m.correct, m.n) >= FE.PASS);
        return { mood: "happy", text: isBoth ? "科目Aも科目Bも、|合格ライン突破！<br>|この勢いで、|本番も走り切りましょう！" : `科目${last.exam}は、|合格ライン突破！<br>|次は、科目${other}にも|挑戦してみませんか？` };
      }
      if (rest <= 200) return { mood: "cheer", text: `合格ラインまで、|あと${rest}点！<br>|もうひと伸び、|いっしょに狙いましょう！` };
      return { mood: "cheer", text: "挑戦した分だけ、|力になっています！<br>|間違えた問題を見直して、|もう一度行きましょう！" };
    }

    function showTop() {
      showNotice("");
      const saved = loadSaved();
      const about = { A: "はば広い知識を問う、四肢択一の問題", B: "プログラム16問とセキュリティ4問" };
      const start = saved
        ? `<section class="panel resume">
            ${dialSvg(saved.exam, saved)}
            <h2>科目${saved.exam}の模試が途中です</h2>
            <p>残り <strong class="num">${formatLeft(limitOf(saved.exam) - saved.ms)}</strong>　<span>解答ずみ <strong class="num">${saved.items.filter((x) => x.chosen !== null).length}</strong> / ${saved.items.length}問</span></p>
            <div class="actions">
              <button type="button" class="primary" data-act="resume">続きから始める <kbd>Enter</kbd></button>
              <button type="button" data-act="grade">ここまでで採点する</button>
            </div>
            ${slotsHtml(saved.items)}
          </section>`
        : `<div class="exams">${["A", "B"].map((exam) => `<section class="panel">
            ${dialSvg(exam)}
            <h2>科目${exam}</h2>
            <p class="size"><strong>${FE.MOCK[exam].minutes}</strong>分　<strong>${sizeOf(exam)}</strong>問</p>
            <p class="about">${about[exam]}</p>
            ${mixHtml(exam)}
            <button type="button" class="primary" data-exam="${exam}">科目${exam}の模試を始める</button>
          </section>`).join("")}</div>`;

      app.className = "mock-top";
      app.innerHTML = `
        <header class="top">
          <h1>${FE.icon("timer")}模試</h1>
          <button type="button" data-act="home">${FE.uiIcon("home")}最初の画面へ</button>
        </header>
        ${start}
        <section class="panel">
          <h2>進め方</h2>
          <ul class="ways">
            <li>${FE.icon("clock")}本番と同じ時間と問題数です。時間になると、自動で採点します。</li>
            <li>${FE.icon("bulb")}正解と解説は、採点のあとにまとめて見られます。</li>
            <li>${FE.icon("pause")}「中断する」を押すと、残り時間も止まります。続きは、いつでも始められます。</li>
            <li>${FE.icon("list")}まだ解いていない問題から先に出します。分野の配分は、IPAのサンプル問題と同じくらいです。</li>
          </ul>
        </section>
        <section class="panel past">
          <h2>これまでの模試</h2>
          ${pastHtml(readRecord().mocks || [])}
          <p class="note">本番は、科目Aと科目Bの両方で600点以上を取ると合格です。得点は正答率を1000点に換算した目安で、本番の採点とは違います。</p>
          ${perchHtml(inviteOf(saved, readRecord().mocks || []))}
        </section>`;
      $("[data-act=home]").addEventListener("click", goHome);
      if (saved) {
        $("[data-act=resume]").addEventListener("click", () => showExam(saved));
        $("[data-act=grade]").addEventListener("click", () => {
          begin(saved);
          grade(false);
        });
      }
      const mocks = readRecord().mocks || [];
      for (const b of app.querySelectorAll("[data-past]")) {
        b.addEventListener("click", () => showPast(mocks.find((m) => m.start === Number(b.dataset.past))));
      }
      for (const b of app.querySelectorAll("[data-exam]")) b.addEventListener("click", () => startNew(b.dataset.exam));
      window.scrollTo(0, 0);
      $(".primary").focus({ preventScroll: true });
      FE.shineMock(app);
    }

    function goHome() {
      showNotice("");
      showHome();
      window.scrollTo(0, 0);
    }

    // ---------- 解答の画面 ----------

    function startNew(exam) {
      const { answers } = readRecord();
      const items = FE.MOCK[exam].plan.flatMap(([numbers, count]) => {
        const pool = FE.questions.filter((q) => q.exam === exam && numbers.includes(q.category));
        return FE.pick(pool, answers, count, false);
      }).map((q) => ({ id: q.id, order: FE.shuffledOrder(q.choices.length), chosen: null, flag: false }));
      showExam({ exam, start: Date.now(), ms: 0, index: 0, items });
    }

    function begin(saved) {
      run = { ...saved, savedAt: saved.ms };
      run.timer = FE.createTimer(tick);
    }

    function tick() {
      if (run === null || !run.timer) return;
      const ms = elapsed();
      const left = limitOf(run.exam) - ms;
      if (left <= 0) return grade(true);
      $("[data-time=left]").textContent = formatLeft(left);
      $(".left-time").classList.toggle("hurry", left <= HURRY);
      $(".left-time b").textContent = left <= HURRY ? "残りわずか" : "残り";
      if (ms - run.savedAt >= SAVE_EVERY) saveRun();
    }

    function showExam(saved) {
      showNotice("");
      begin(saved);
      app.className = FE.isSplit(byId.get(saved.items[0].id)) ? "quiz mock split" : "quiz mock";
      app.innerHTML = `
        <header class="bar">
          <p class="progress"></p>
          <p class="left-time"><b>残り</b> <span class="num" data-time="left"></span></p>
          <button type="button" data-act="suspend">${FE.uiIcon("pause")}中断する</button>
          <button type="button" data-act="submit">${FE.uiIcon("submit")}採点する</button>
        </header>
        <div class="columns">
          <section class="question" tabindex="-1" aria-label="問題"></section>
          <aside class="sheet" aria-label="解答の一覧">
            <div class="moves">
              <button type="button" data-act="prev"><kbd>←</kbd> 前へ</button>
              <button type="button" class="primary" data-act="next">次へ <kbd>→</kbd></button>
              <button type="button" data-act="flag">★ 見直す <kbd>F</kbd></button>
            </div>
            <div class="picks"></div>
            <div class="numbers"></div>
            <p class="hint">番号を押すと、その問題へ移ります。答えは、採点するまで何度でも変えられます。</p>
            <p class="hint"><kbd>1</kbd> <kbd>2</kbd> … で選び、<kbd>Enter</kbd> で次へ進めます。</p>
          </aside>
        </div>
        <div class="paused" role="dialog" aria-label="採点の確認" hidden>
          <p data-left-over></p>
          <div class="actions">
            <button type="button" class="primary" data-act="back">問題に戻る</button>
            <button type="button" data-act="grade">採点する</button>
          </div>
        </div>`;
      $("[data-act=suspend]").addEventListener("click", suspend);
      $("[data-act=submit]").addEventListener("click", () => ask(true));
      $("[data-act=back]").addEventListener("click", () => ask(false));
      $("[data-act=grade]").addEventListener("click", () => grade(false));
      $("[data-act=prev]").addEventListener("click", () => go(run.index - 1));
      $("[data-act=next]").addEventListener("click", () => go(run.index + 1));
      $("[data-act=flag]").addEventListener("click", toggleFlag);
      $(".numbers").addEventListener("click", (e) => {
        const b = e.target.closest("[data-index]");
        if (b) go(Number(b.dataset.index));
      });
      $(".columns").addEventListener("click", (e) => {
        const b = e.target.closest("[data-place]");
        if (b) choose(Number(b.dataset.place));
      });
      showQuestion();
      run.timer.start(); // 残り時間がもうなければ、ここで採点まで進む
      if (run) saveRun();
    }

    const item = () => run.items[run.index];

    function showQuestion() {
      const { id, order, chosen } = item();
      const box = $(".question");
      const q = byId.get(id);
      box.innerHTML = FE.questionHtml(q, order, chosen, false);
      $(".picks").innerHTML = FE.isSplit(q) ? FE.picksHtml(q, order, chosen) : "";
      $(".sheet").scrollTop = 0;
      box.scrollTop = 0;
      window.scrollTo(0, 0); // 縦に並べる画面では、ページ全体が動いている
      showSheet();
      box.focus({ preventScroll: true });
    }

    function showSheet() {
      const { items, index } = run;
      const done = items.filter((x) => x.chosen !== null).length;
      $(".progress").innerHTML = `科目${run.exam} 模試　<strong>${index + 1}</strong> / ${items.length}問目　解答ずみ <strong>${done}</strong>問`;
      $(".numbers").innerHTML = items.map((x, i) => {
        const label = x.chosen === null ? "" : FE.LABELS[x.order.indexOf(x.chosen)];
        const name = `問${i + 1}　${label ? `解答は${label}` : "まだ答えていません"}${x.flag ? "　あとで見直す" : ""}`;
        return `<button type="button" data-index="${i}" class="${label ? "filled" : ""}" aria-label="${name}"${i === index ? ' aria-current="true"' : ""}>${i + 1}<b>${label || "－"}</b>${x.flag ? "<i>★</i>" : ""}</button>`;
      }).join("");
      $("[data-act=prev]").disabled = index === 0;
      $("[data-act=flag]").setAttribute("aria-pressed", item().flag);
      $("[data-act=next]").innerHTML = index === items.length - 1 ? "採点へ <kbd>→</kbd>" : "次へ <kbd>→</kbd>";
    }

    function choose(place) {
      const x = item();
      if (place >= x.order.length) return;
      x.chosen = x.order[place];
      $(".choices").innerHTML = FE.choicesHtml(byId.get(x.id), x.order, x.chosen, false);
      showSheet();
      $(".question").focus({ preventScroll: true });
      saveRun();
    }

    function toggleFlag() {
      item().flag = !item().flag;
      showSheet();
      saveRun();
    }

    function go(index) {
      if (index < 0) return;
      if (index >= run.items.length) return ask(true);
      run.index = index;
      showQuestion();
      saveRun();
    }

    const isAsking = () => !$(".paused").hidden;

    // 採点してよいかを聞く。時間は進み続ける
    function ask(isOpen) {
      if (isOpen) {
        const empty = run.items.filter((x) => x.chosen === null).length;
        const flagged = run.items.filter((x) => x.flag).length;
        const notes = [empty ? `まだ答えていない問題が${empty}問` : "", flagged ? `★（見直す）の問題が${flagged}問` : ""].filter(Boolean);
        $("[data-left-over]").textContent = notes.length > 0
          ? `${notes.join("、")}あります。採点しますか？` : "全部の問題に答えました。採点しますか？";
      }
      $(".columns").inert = isOpen;
      $(".paused").hidden = !isOpen;
      // Enter を押し続けたときに採点まで進まないよう、「戻る」のほうに合わせる
      $(isOpen ? "[data-act=back]" : ".question").focus({ preventScroll: true });
    }

    function suspend() {
      run.timer.stop();
      const saved = saveRun();
      run = null;
      showHome();
      window.scrollTo(0, 0);
      if (saved) showNotice("模試を中断しました。残り時間は止まっています。「模試の続き」を押すと再開できます。");
    }

    // ---------- 採点と結果 ----------

    function grade(isTimeUp) {
      const ms = elapsed();
      const { exam, start, items, timer } = run;
      run = null; // ここから先は tick が動かないようにする
      timer.stop();
      showNotice(isTimeUp ? "時間になったので採点しました。" : "");

      const at = Date.now();
      const results = items.map((x) => {
        const q = byId.get(x.id);
        return { ...x, category: q.category, correct: x.chosen === q.answer, at, unsure: false };
      });
      const correct = results.filter((r) => r.correct).length;
      // 答えなかった問題は得点では不正解にするが、解いた記録には入れない（次に「まだ解いていない問題」として出す）
      const answers = results.filter((r) => r.chosen !== null).map((r) => [r.id, r.chosen, r.correct ? 1 : 0, at]);
      const isSaved = save(() => FE.storage.finishMock({ start, exam, at, ms, correct, n: items.length, items: items.map((x) => [x.id, x.chosen]) }, answers));
      syncNow();

      unsaved = isSaved ? [] : answers;
      showResult({ exam, ms, results, correct, n: items.length, empty: items.length - answers.length, party: earn() });
    }

    let unsaved = []; // 保存できなかった解答。成績の表示には足す

    // date は、前に受けた模試を開いたときの日時。今の成績とは時期が違うので、レーダーチャートと表は出さない
    function showResult(result) {
      const { exam, ms, results, correct, n, empty, date, party } = result;
      const stats = FE.stats(exam, readRecord().answers.concat(unsaved));
      const review = FE.toReview(results);
      const missing = n - results.length;
      const isPhone = FE.view.isPhone();
      const home = `<button type="button" data-act="home">${FE.uiIcon("home")}最初の画面へ</button>`;
      app.className = "done";
      app.innerHTML = `
        <header class="top">
          <h1>${date ? `${FE.formatDate(new Date(date))}の模試` : `科目${exam}の模試　お疲れさまでした`}</h1>
          ${isPhone ? "" : home}
        </header>
        ${FE.partyHtml(party)}
        ${FE.resultHtml([{ title: `科目${exam}の模試　得点`, correct, n }], [
          ["正解", `${correct}<small> / ${n}問</small>`],
          ["かかった時間", `${FE.formatTime(ms)}`],
          ["答えなかった問題", `${empty}<small> 問</small>`],
        ])}
        <nav class="actions">
          <button type="button" class="primary" data-act="review">${review.name} <kbd>Enter</kbd></button>
          <button type="button" data-act="top">模試の最初へ</button>
          ${date ? "" : `<button type="button" data-act="weak"${stats.weak.length === 0 ? " disabled" : ""}>${stats.weak.length === 0 ? "苦手な分野はまだありません" : `苦手な${stats.weak.length}分野だけ解く`}</button>`}
          ${isPhone ? home : ""}
        </nav>
        ${FE.eachHtml(results)}
        ${missing > 0 ? `<p class="note">答えなかった${missing}問は、記録がないため表示できません。</p>` : ""}
        ${date ? "" : FE.reportHtml(exam, stats, results)}`;
      FE.bindParty(app, party);
      const back = () => showResult(result);
      $("[data-act=review]").addEventListener("click", () => startReview(review.list, 0, back));
      $(".numbers").addEventListener("click", (e) => {
        const b = e.target.closest("[data-index]");
        if (b) startReview(results, Number(b.dataset.index), back);
      });
      $("[data-act=top]").addEventListener("click", showTop);
      $("[data-act=weak]")?.addEventListener("click", () => startWeak(exam));
      $("[data-act=home]").addEventListener("click", goHome);
      window.scrollTo(0, 0);
      $("[data-act=review]").focus({ preventScroll: true });
    }

    // ---------- 見直し ----------

    // 結果から解説を見直す。ふだんの学習の結果からも使う。見直しの時間も学習時間に数える
    function startReview(items, index, back) {
      showNotice("");
      review = { items, index, back, start: Date.now() };
      app.className = "quiz";
      app.innerHTML = `
        <header class="bar">
          <p class="progress"></p>
          <p>見直しの時間 <span class="num" data-time="now"></span></p>
          <button type="button" data-act="close">${FE.uiIcon("back")}結果に戻る</button>
        </header>
        <div class="columns">
          <section class="question" aria-label="問題"></section>
          <section class="answer" tabindex="-1" aria-label="解説"></section>
        </div>`;
      $("[data-act=close]").addEventListener("click", closeReview);
      review.timer = FE.createTimer((ms) => {
        $("[data-time=now]").textContent = FE.formatTime(ms);
      });
      review.timer.start();
      showReview();
    }

    const saveReviewTime = () => save(() => FE.storage.saveSession(review.start, review.timer.elapsed()));

    function showReview() {
      const { items, index } = review;
      const item = items[index];
      const { id, order, chosen } = item;
      const q = byId.get(id);
      $(".progress").innerHTML = `見直し　<strong>${index + 1}</strong> / ${items.length}問目`;
      $(".question").innerHTML = FE.questionHtml(q, order, chosen, true);
      $(".answer").innerHTML = `
        ${FE.judgedHtml(q, order, item, `<div class="moves">
            <button type="button" data-act="prev"${index === 0 ? " disabled" : ""}><kbd>←</kbd> 前へ</button>
            <button type="button" class="primary" data-act="next">${index === items.length - 1 ? "結果に戻る" : "次へ"} <kbd>Enter</kbd></button>
          </div>`)}
        ${FE.explanationHtml(q, order)}`;
      FE.bindUnsure($(".answer"), item, (isOn) => save(() => FE.storage.setUnsure(id, item.at, isOn)));
      $("[data-act=prev]").addEventListener("click", () => moveReview(-1));
      $("[data-act=next]").addEventListener("click", () => moveReview(1));
      for (const box of app.querySelectorAll(".question, .answer")) box.scrollTop = 0;
      window.scrollTo(0, 0);
      $(".answer").focus({ preventScroll: true });
    }

    function moveReview(step) {
      const to = review.index + step;
      if (to < 0) return;
      saveReviewTime();
      if (to >= review.items.length) return closeReview();
      review.index = to;
      showReview();
    }

    function closeReview() {
      review.timer.stop();
      saveReviewTime();
      const { back } = review;
      review = null;
      back();
    }

    // ---------- キー操作と終了時の保存 ----------

    document.addEventListener("keydown", (e) => {
      if ((!run && !review) || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
      const move = run ? (step) => go(run.index + step) : moveReview;
      if (run && isAsking()) {
        if (e.key === "Escape") ask(false);
        return;
      }
      const place = FE.placeOfKey(e);
      if (run && place !== null) choose(place);
      else if (run && e.code === "KeyF") toggleFlag();
      else if (e.key === "ArrowLeft") move(-1);
      else if (e.key === "ArrowRight") move(1);
      // ボタンの上でのEnterはブラウザがクリックとして扱うので、ここでは何もしない
      else if (e.key === "Enter" && !e.target.closest("button")) move(1);
      else return;
      e.preventDefault();
    });

    window.addEventListener("pagehide", () => {
      if (run) saveRun();
      if (review) saveReviewTime();
    });
    // スマホでは、ほかのアプリに移ったあと、知らせなしで閉じられることがある
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) return;
      if (run) saveRun();
      if (review) saveReviewTime();
    });

    return {
      showTop,
      // ブラウザの「戻る」。解いている途中なら中断し、見直し中なら結果へ戻る。まだ開始画面でなければ true を返す
      back() {
        if (review) {
          closeReview();
          return true;
        }
        if (run) suspend();
        return false;
      },
      startReview,
      // 途中の模試があれば { exam, left: 残り時間の文字 }
      saved() {
        const d = loadSaved();
        return d && { exam: d.exam, left: formatLeft(limitOf(d.exam) - d.ms) };
      },
    };
  };
})(window.FE);
