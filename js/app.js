// 画面の表示と操作。
// 画面は welcome（初回と受験日の選択）→ home（開始）→ quiz（学習）→ done（結果）と、いつでも見られる score-page（成績）。
// 模試の画面は mock.js、問題と選択肢の表示は question.js にある。
(function (FE) {
  "use strict";

  const COUNTS = [10, 20, 0]; // 0 は「全部」

  const app = document.getElementById("app");
  const notice = document.getElementById("notice");
  const $ = (selector) => app.querySelector(selector);

  // 開始画面で選んだ条件。終了後に開始画面へ戻っても残す
  // category は分野の番号。0 は「すべての分野」、"weak" は「苦手だけ」、"review" は「復習」（前回間違えたか、自信がなかった問題）
  const setting = { exam: "A", category: 0, count: 10, isGoal: true };
  // isGoal が true の間は「目標」。分野と問題数は使わず、科目Aと科目Bを、今日の目標の残りの数だけ続けて出す
  let session = null;

  function showNotice(text) {
    notice.textContent = text;
    notice.hidden = !text;
  }

  // 保存に失敗しても学習は続けられるようにし、失敗したことは必ず知らせる
  function save(action) {
    try {
      action();
      return true;
    } catch (e) {
      showNotice("学習記録を保存できませんでした。ブラウザの空き容量や、プライベートウィンドウで開いていないかを確認してください。");
      return false;
    }
  }

  function readRecord() {
    try {
      return FE.storage.load();
    } catch (e) {
      return { answers: [], sessions: [] };
    }
  }

  // ---------- 受験日 ----------

  // "2027-02-20" の形か "undecided"（未定）。まだ選んでいなければ null
  let examText = null;
  try {
    examText = FE.storage.loadExamDate();
  } catch (e) {
    // 記録を保存できないブラウザ。毎回選んでもらう
  }

  const examDate = () => (examText === null ? null : FE.parseDate(examText));

  // back は、選び終えたあとと「戻る」で開く画面
  function pickDate(canCancel, back = showHome) {
    const { answers } = readRecord();
    const solved = new Set(answers.map((a) => a[0]));
    const current = examDate();
    FE.showDatePicker(app, {
      current,
      unsolved: FE.questions.filter((q) => !solved.has(q.id)).length,
      // 選んだ日の目標。トップ画面の「今日の目標」と同じ数になる
      goalsFor: (left) => goalsOf(answers, left, Date.now()),
      isPast: current !== null && FE.daysBetween(Date.now(), current) < 0,
      onPick(text) {
        examText = text;
        save(() => FE.storage.saveExamDate(text));
        syncNow();
        back();
        window.scrollTo(0, 0);
      },
      onCancel: canCancel ? back : null,
    });
  }

  // 初めてのときは ようこそ → 受験日、受験日を過ぎたら 受験日、それ以外はすぐ開始画面
  function open() {
    const date = examDate();
    if (date === null && examText !== "undecided") FE.showWelcome(app, () => pickDate(false));
    else if (date !== null && FE.daysBetween(Date.now(), date) < 0) pickDate(false);
    else showHome();
  }

  // ---------- 開始画面 ----------

  function poolFor(exam, category, answers) {
    if (category === "review") {
      const last = FE.lastAnswers(answers);
      return FE.questions.filter((q) => q.exam === exam && last.has(q.id) && FE.needsReview(last.get(q.id)));
    }
    const weak = category === "weak" ? new Set(FE.stats(exam, answers).weak.map((c) => c.no)) : null;
    return FE.questions.filter((q) =>
      q.exam === exam && (category === 0 || (weak ? weak.has(q.category) : q.category === category)));
  }

  function targetName() {
    if (setting.category === "weak") return "苦手な分野";
    if (setting.category === "review") return "間違えた問題の復習";
    return setting.category === 0 ? "すべての分野" : FE.categoryName(setting.exam, setting.category);
  }

  const radio = (exam, category, disabled) =>
    `<input type="radio" name="target" value="${exam}:${category}"${disabled ? " disabled" : ""}>`;

  // マスの中で分野名を改行してよい場所（この言葉のあと）
  const WORD_END = /^(アルゴリズムと|コンピュータ|システム|ソフトウェア(?=開発)|ユーザー|プロジェクト|サービス|経営戦略|技術戦略|ビジネス|プログラミング|処理の|データ構造と|諸分野への|情報セキュリティ)/;

  // 1列に並べるマスの数。画面が狭いときは半分で、スマホ版ではもっと早く折り返す
  const WIDE = { A: 12, B: 6 };
  const NARROW = 6;
  const PHONE = { A: 4, B: 3 };

  // マスの位置。左から右、次の段は右から左へと折り返す
  function placeOf(i, columns) {
    const row = Math.floor(i / columns);
    const step = i % columns;
    return { row: row + 1, column: row % 2 === 1 ? columns - step : step + 1 };
  }

  const placeStyle = (exam, i) => {
    const isPhone = FE.view.isPhone();
    const wide = placeOf(i, (isPhone ? PHONE : WIDE)[exam]);
    const narrow = isPhone ? wide : placeOf(i, NARROW);
    return `--row:${wide.row};--column:${wide.column};--narrow-row:${narrow.row};--narrow-column:${narrow.column}`;
  };

  // 丸い端子。まわりの線の長さで、どこまで進んだか（0〜1）を示す
  function padHtml(progress, inside) {
    const LENGTH = 2 * Math.PI * 26;
    return `<span class="pad">
        <svg viewBox="0 0 56 56" aria-hidden="true"><circle class="rail" cx="28" cy="28" r="26"/>
          ${progress > 0 ? `<circle class="gone" cx="28" cy="28" r="26" stroke-dasharray="${(LENGTH * progress).toFixed(1)} 200"/>` : ""}</svg>
        ${inside}</span>`;
  }

  // 分野のマスを配線でつなぎ、最後に合格のマスを置く。配線は drawWires が描く
  function boardHtml(exam, title, stats, reviewCount) {
    const { categories, total, weak } = stats;
    const cells = categories.map((c, i) => {
      const mark = c.n === 0 ? "" : c.judge === "few" ? `あと${c.left}問` : FE.JUDGE[c.judge];
      return `<label class="cell${c.solved ? " lit" : ""} ${c.judge}" style="${placeStyle(exam, i)}">
        ${radio(exam, c.no)}
        ${padHtml(c.solved / c.total, `<span class="num"><b>${c.solved}</b><small>/${c.total}</small></span>`)}
        <span class="name">${c.name.replace(WORD_END, "$&<wbr>")}</span>
        <span class="tag">${mark}</span>
      </label>`;
    }).join("");
    const passed = total.left === 0 && total.score >= FE.PASS;
    const goal = `<div class="cell goal${passed ? " passed" : ""}" style="${placeStyle(exam, categories.length)}">
        ${padHtml(0, `<span class="num"><b>${passed ? "合格" : FE.PASS}</b></span>`)}
        <span class="name">${passed ? "合格ライン<wbr>到達" : "合格ライン"}</span>
        <span class="tag">${total.left > 0 ? `あと${total.left}問で判定` : `いま ${total.score}点`}</span>
      </div>`;
    return `<fieldset class="course course-${exam}">
        <legend>科目${exam}<small>${title}</small></legend>
        <div class="whole">
          <label class="pill">${radio(exam, 0)}すべての分野</label>
          <label class="pill">${radio(exam, "weak", weak.length === 0)}苦手（${weak.length === 0 ? "なし" : weak.length + "分野"}）</label>
          <label class="pill">${radio(exam, "review", reviewCount === 0)}復習（${reviewCount === 0 ? "なし" : reviewCount + "問"}）</label>
        </div>
        <div class="cells"><svg class="wires" aria-hidden="true"></svg>${cells}${goal}</div>
      </fieldset>`;
  }

  // となりどうしのマスを線でつなぐ。段が変わる所は、外側を回って角を斜めに落とす（基板の配線の形）
  function drawWires() {
    const isPhone = FE.view.isPhone();
    const cut = isPhone ? 10 : 12; // 角を落とす大きさ
    for (const box of app.querySelectorAll(".cells")) {
      // 外側へ出る長さ。スマホ版は、マスの名前と盤面のふちの間を通す
      const out = !isPhone ? 38 : box.closest(".course-A") ? 34 : 42;
      const base = box.getBoundingClientRect();
      const cells = [...box.querySelectorAll(".cell")];
      const points = cells.map((cell) => {
        const r = cell.querySelector(".pad").getBoundingClientRect();
        return { x: r.left + r.width / 2 - base.left, y: r.top + r.height / 2 - base.top };
      });
      const lines = points.slice(1).map((to, i) => {
        const from = points[i];
        let d = `M${from.x} ${from.y}H${to.x}`;
        if (Math.abs(from.y - to.y) > 1) {
          const side = from.x > base.width / 2 ? 1 : -1;
          d = `M${from.x} ${from.y}h${side * out}l${side * cut} ${cut}V${to.y - cut}l${side * -cut} ${cut}H${to.x}`;
        }
        return `<path d="${d}"${cells[i].classList.contains("lit") ? ' class="lit"' : ""}/>`;
      });
      box.querySelector(".wires").innerHTML = lines.join("");
    }
  }

  // 科目ごとの、今日解いた数と目標 [{ exam, done, goal }]。受験日が未定か当日なら、goal は null
  function goalsOf(answers, daysLeft, now) {
    const examOf = new Map(FE.questions.map((q) => [q.id, q.exam]));
    const today = answers.filter((a) => FE.daysBetween(a[3], now) === 0);
    return ["A", "B"].map((exam) => ({
      exam,
      done: today.filter((a) => examOf.get(a[0]) === exam).length,
      goal: daysLeft > 0 ? FE.dailyGoal(exam, answers, daysLeft, now) : null,
    }));
  }

  function quotaHtml(goals) {
    return `<div class="quota"><dt>${goals[0].goal === null ? "今日解いた問題" : "今日の目標"}</dt>
            ${goals.map(({ exam, done, goal }) => `<dd class="num per${goal !== null && done >= goal ? " met" : ""}"><span>科目</span><span>${exam}</span><b>${done}</b><small>${goal === null ? "問" : ` / ${goal}問${done >= goal ? " ○" : ""}`}</small>
              ${goal === null ? "" : `<i class="gauge" aria-hidden="true"><i style="width:${Math.min(100, (done * 100) / goal)}%"></i></i>`}</dd>`).join("")}</div>`;
  }

  // 今日の目標まで、あと何問か [{ exam, rest }]。目標がないときと、達成した科目は入れない
  const restsOf = (goals) => goals.filter((g) => g.goal !== null && g.done < g.goal).map(({ exam, done, goal }) => ({ exam, rest: goal - done }));

  function restsNow(answers) {
    const now = Date.now();
    return restsOf(goalsOf(answers, examDate() && FE.daysBetween(now, examDate()), now));
  }

  // ---------- ごほうび（決まりは reward.js、画面は prize.js、演出は calendar.js） ----------

  // 目標を達成した日とバッジを記録し、今回新しくなったものを返す。何もなければ null
  function earn() {
    const now = Date.now();
    const record = readRecord();
    const { answers } = record;
    if (answers.length === 0) return null;
    const date = examDate();
    const goalsAt = (at) => goalsOf(answers, date && FE.daysBetween(at, date), at);
    const metAt = (goals) => goals.filter((g) => g.goal !== null && g.done >= g.goal).map((g) => g.exam).join("");

    const add = {};
    if (!record.days && date) {
      // この機能を付ける前に解いた日は、その日の目標を計算し直して足あとを付ける
      const past = new Map(answers.map((a) => [FE.dateText(new Date(a[3])), a[3]]));
      for (const [day, at] of past) if (FE.daysBetween(at, now) > 0 && metAt(goalsAt(at))) add[day] = metAt(goalsAt(at));
    }
    const day = FE.dateText(new Date(now));
    const goals = goalsAt(now);
    const before = (record.days && record.days[day]) || "";
    const exams = ["A", "B"].filter((x) => (before + metAt(goals)).includes(x)).join("");
    if (exams) add[day] = exams;
    const badges = FE.newBadges(record);
    const isNew = exams !== before;
    const isStart = !record.days && Boolean(date);
    if (!isNew && !isStart && badges.length === 0) return null;
    save(() => FE.storage.addRewards(isNew || isStart ? add : null, Object.fromEntries(badges.map((id) => [id, now]))));

    const days = { ...record.days, ...add };
    const met = FE.metDays(days);
    const item = isNew && exams === "AB" ? FE.WEARS.find((w) => w.days === met) || null : null;
    return { goals, exams, isNew, days, met, item, badges, now };
  }

  function showCalendar() {
    enterPage();
    showNotice("");
    FE.showCalendar(app, {
      record: readRecord(),
      examDate: examDate(),
      onDate: () => pickDate(true, showCalendar),
      onPrizes: showPrizes,
      onHome: goHome,
    });
  }

  function showPrizes() {
    enterPage();
    showNotice("");
    FE.showPrizes(app, { record: readRecord(), onHome: goHome });
  }
  function goHome() {
    showNotice("");
    showHome();
    window.scrollTo(0, 0);
  }

  let shownAt = 0; // 開始画面を描いた日時

  // 開いたまま日付が変わったら、今日の日付や残り日数を新しくする
  function refreshDay() {
    if (document.hidden || app.className !== "home" || FE.daysBetween(shownAt, Date.now()) === 0) return;
    open();
  }

  function showHome() {
    const from = FE.leave(app); // 受験日の画面から来たときは、チップがそこから跳んでくる
    session = null;
    const now = Date.now();
    shownAt = now;
    earn(); // 学習の途中で戻ったときや、記録を読み込んだときの分
    const record = readRecord();
    const { answers } = record;
    const a = FE.stats("A", answers);
    const b = FE.stats("B", answers);
    const solvedCount = [...a.categories, ...b.categories].reduce((s, c) => s + c.solved, 0);
    const reviewCount = { A: poolFor("A", "review", answers).length, B: poolFor("B", "review", answers).length };
    if (poolFor(setting.exam, setting.category, answers).length === 0) setting.category = 0;

    const savedMock = mock.saved();
    const daysLeft = examDate() && FE.daysBetween(now, examDate());
    const goals = goalsOf(answers, daysLeft, now);
    const rests = restsOf(goals);
    const fresh = FE.freshCount(record);
    const greeting = FE.chipGreeting({ fresh, met: FE.metDays(record.days), reviews: reviewCount.A + reviewCount.B, goals, answers, weak: [...a.weak, ...b.weak], backupDue: isBackupDue(answers, now), isAtRisk: isAtRisk(), now, daysLeft, mock: savedMock });
    const streak = FE.streak(answers, now);

    app.className = "home";
    app.innerHTML = `
      ${FE.view.isPhone() ? "" : `<svg class="scenery" aria-hidden="true"></svg>`}
      <header class="top">
        <h1 class="brand">
          ${FE.BRAND_MARK}
          <span><small>基本情報技術者試験</small>合格ルート</span>
        </h1>
        ${FE.introHtml()}
      </header>
      <section class="hello">
        <div class="guide">
          <button type="button" class="chip-button" data-act="trivia" aria-label="チップに豆知識を聞く">${FE.chipSvg(greeting.mood)}</button>
          <div class="bubble">
            <p role="status">${greeting.text}</p>
            <button type="button" class="link" data-act="trivia">豆知識を聞く</button>
            <button type="button" class="link" data-act="prizes">ごほうびを見る${fresh > 0 ? `<i class="fresh num" aria-label="新しいごほうび${fresh}個">${fresh}</i>` : ""}</button>
          </div>
        </div>
        <dl class="stats">
          ${quotaHtml(goals)}
          <div><dt>学習時間の累計</dt><dd class="num">${FE.formatTime(FE.storage.totalMs(record))}</dd></div>
          <div><dt>解いた問題</dt><dd class="num">${solvedCount}<small> / ${FE.questions.length}問</small></dd></div>
          <div><dt>続けて学習</dt><dd class="num">${streak}<small> 日</small></dd></div>
          <div class="until"><dt>受験日まで</dt><dd class="num">${daysLeft === null ? "－" : daysLeft}<small> 日</small></dd></div>
        </dl>
        <div class="dates">
          <p><span>今日</span>　${FE.formatDate(new Date(now))}</p>
          <p><span>受験日</span>　${daysLeft === null ? "まだ決めていません" : FE.formatDate(examDate())}
            <button type="button" class="link" data-act="date">${daysLeft === null ? "選ぶ" : "変える"}</button></p>
        </div>
      </section>
      <form class="board">
        ${boardHtml("A", "知識", a, reviewCount.A)}
        ${boardHtml("B", "プログラムとセキュリティ", b, reviewCount.B)}
        <div class="start">
          <p class="target"></p>
          <fieldset class="count">
            <legend>問題数</legend>
            <div>${goals[0].goal === null ? "" : `<label><input type="radio" name="count" value="goal"${rests.length === 0 ? " disabled" : ""}>${rests.length === 0 ? "達成" : "目標"}</label>`}${COUNTS.map((n) => `<label><input type="radio" name="count" value="${n}">${n ? n + "問" : "全部"}</label>`).join("")}</div>
          </fieldset>
          <button class="primary" type="submit">学習を始める <kbd>Enter</kbd></button>
          <div class="more">
            <button type="button" data-act="mock"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2M9.5 3h5"/></svg>${savedMock ? "模試の続き" : "模試を受ける"}</button>
            <button type="button" data-act="score"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20h16M7 16v-4M12 16V5M17 16V9"/></svg>成績を見る</button>
            <button type="button" data-act="calendar"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${FE.ICONS.calendar}"/></svg>カレンダー</button>
          </div>
        </div>
        <p class="legend">マスを押すと分野を選べます。数字は「解いた数／全部の数」、「あと○問」は得意・苦手が決まるまで、「復習」は間違いと自信なし${goals[0].goal === null ? "" : `、「今日の目標」は${FE.goalEnd(daysLeft)}に解き終える数`}です。</p>
        <div class="piece">${FE.chipSvg("normal")}</div>
      </form>
      ${syncHtml()}
      ${backupHtml(answers, now)}
      ${FE.footerHtml(now)}
`;

    const form = $("form");
    const refresh = () => {
      const isGoal = setting.isGoal && rests.length > 0;
      const size = poolFor(setting.exam, setting.category, answers).length;
      form.elements.count.value = isGoal ? "goal" : String(setting.count);
      // 「目標」の間はどのマスも選ばず、出題する科目の「すべての分野」に色を付ける。マスを押すと、その分野だけの学習に変わる
      for (const input of form.elements.target) input.checked = !isGoal && input.value === `${setting.exam}:${setting.category}`;
      for (const exam of ["A", "B"]) $(`.course-${exam} .pill`).classList.toggle("on", isGoal && rests.some((r) => r.exam === exam));
      $(".target").textContent = isGoal
        ? `今日の目標まで・${rests.map(({ exam, rest }) => `科目${exam} ${rest}問`).join("＋")}`
        : `科目${setting.exam}・${targetName()}・${setting.count ? Math.min(setting.count, size) : size}問`;
      movePiece();
    };
    form.addEventListener("change", (e) => {
      const from = $(".piece").style.transform;
      if (e.target.name === "target") {
        const [exam, category] = e.target.value.split(":");
        setting.exam = exam;
        setting.category = category === "weak" || category === "review" ? category : Number(category);
        setting.isGoal = false;
      } else if (e.target.value === "goal") {
        setting.isGoal = true;
        setting.category = 0;
      } else {
        setting.count = Number(e.target.value);
        setting.isGoal = false;
      }
      refresh();
      FE.hop($(".piece"), from); // 選び直したときだけ、コマが跳んでいく
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      startSession();
    });
    let { mood } = greeting;
    for (const button of app.querySelectorAll("[data-act=trivia]")) {
      button.addEventListener("click", () => {
        mood = mood === "cheer" ? "happy" : "cheer"; // 押すたびに、チップの表情を変える
        $(".hello .chip-button").innerHTML = FE.chipSvg(mood);
        $(".bubble p").innerHTML = FE.chipTrivia();
        $(".bubble .link").textContent = "もう1つ聞く";
        FE.pop($(".hello .chip-button"));
      });
    }
    $("[data-act=score]").addEventListener("click", () => showScore(setting.exam));
    $("[data-act=calendar]").addEventListener("click", showCalendar);
    $("[data-act=prizes]").addEventListener("click", showPrizes);
    $("[data-act=mock]").addEventListener("click", () => {
      enterPage();
      mock.showTop();
    });
    $("[data-act=date]").addEventListener("click", () => {
      enterPage();
      pickDate(true);
    });

    const file = $("input[type=file]");
    $("[data-act=export]").addEventListener("click", exportRecord);
    $("[data-act=import]").addEventListener("click", () => file.click());
    file.addEventListener("change", () => importRecord(file.files[0]));
    bindSync();
    drawWires();
    refresh();
    $(".primary").focus({ preventScroll: true });
    // マスにマウスを重ねたときに出す、その分野のくわしい成績
    const hintHtml = (exam, no) => {
      const c = (exam === "A" ? a : b).categories.find((x) => x.no === no);
      const reviews = poolFor(exam, "review", answers).filter((q) => q.category === no).length;
      const score = c.score !== null
        ? `<p class="floatcard-score"><b class="num">${c.score}</b>点<small>直近${c.n}問中 ${c.correct}問正解</small></p><div class="meter"><i style="width:${c.score / 10}%"></i><b></b></div>`
        : `<p>${c.n === 0 ? "まだ解いていません" : `あと${c.left}問で得点が出ます`}</p>`;
      return `<p class="floatcard-name">${c.name}</p>${score}<p class="floatcard-rest">残り ${c.total - c.solved}問${reviews ? `・復習 ${reviews}問` : ""}</p>`;
    };
    FE.shine(app, solvedCount, hintHtml);
    FE.arrive(from);
  }

  // チップのコマを、選んでいるマスの右上（「すべての分野」などは、3つのボタンの左。スマホ版は左があかないので、ボタンの上に座らせる）に置く
  function movePiece() {
    const piece = $(".piece");
    const chosen = piece && ($("input[name=target]:checked") || $(".pill.on input"));
    if (!chosen) return;
    const board = $(".board").getBoundingClientRect();
    const pill = chosen.closest(".pill");
    const isPhone = FE.view.isPhone();
    const at = (pill || chosen.closest(".cell").querySelector(".pad")).getBoundingClientRect();
    const [x, y] = !pill ? [at.right - 18, at.top - 16]
      : isPhone ? [at.right - 52, at.top - 30]
      : [pill.parentElement.firstElementChild.getBoundingClientRect().left - 46, at.top - 5];
    piece.style.transform = `translate(${x - board.left}px, ${y - board.top}px)`;
  }
  window.addEventListener("resize", () => {
    drawWires();
    movePiece();
  });

  // ---------- PCとスマホの記録をまとめる（ログイン） ----------

  let syncError = "";

  function syncStatus() {
    if (FE.sync.isRunning()) return "記録をそろえています…";
    if (syncError) return syncError;
    const last = FE.sync.lastAt();
    if (!last) return "";
    const d = new Date(last);
    const days = FE.daysBetween(last, Date.now());
    const time = `${d.getHours()}:${String(d.getMinutes()).padStart(2, "0")}`;
    return `最後にそろえたのは、${days === 0 ? "今日の" + time : days + "日前"}です。`;
  }

  function showSyncStatus() {
    const status = $("[data-sync-status]");
    if (status) status.textContent = syncStatus();
  }

  function syncHtml() {
    if (!FE.sync.isReady) return "";
    const isOn = FE.sync.isOn();
    return `<section class="panel sync">
        <h2>PCとスマホの記録をまとめる</h2>
        ${isOn ? `<p>ログインしています。PCとスマホの記録は、自動で1つにまとまります。</p>
        <div class="row">
          <button type="button" data-act="sync"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11a7 7 0 0 1 12-4l2 2M19 4v5h-5M19 13a7 7 0 0 1-12 4l-2-2M5 20v-5h5"/></svg>今すぐそろえる</button>
          <button type="button" class="link" data-act="logout">ログアウト</button>
        </div>` : `<p>ログインすると、PCで解いた分もスマホで解いた分も、1つの成績になります。</p>
        <form class="login">
          <label>メールアドレス<input type="email" name="email" autocomplete="username" required></label>
          <label>パスワード<input type="password" name="password" autocomplete="current-password" required></label>
          <button type="submit">ログイン</button>
        </form>`}
        <p class="status" role="status" data-sync-status>${syncStatus()}</p>
      </section>`;
  }

  function bindSync() {
    if (!FE.sync.isReady) return;
    if (FE.sync.isOn()) {
      $("[data-act=sync]").addEventListener("click", syncNow);
      $("[data-act=logout]").addEventListener("click", () => {
        FE.sync.logout();
        syncError = "";
        showHome();
        showNotice("ログアウトしました。記録はこの端末に残っています。");
      });
      return;
    }
    const form = $(".login");
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const button = form.querySelector("button");
      button.disabled = true;
      $("[data-sync-status]").textContent = "ログインしています…";
      try {
        await FE.sync.login(form.elements.email.value.trim(), form.elements.password.value);
      } catch (error) {
        button.disabled = false;
        syncError = error.message;
        showSyncStatus();
        return;
      }
      syncError = "";
      if (app.className === "home") showHome();
      syncNow();
    });
  }

  // 失敗しても学習は続けられる。理由はトップ画面の欄にだけ出し、次の機会に自動でやり直す
  async function syncNow() {
    if (!FE.sync.isOn()) return;
    let changed = false;
    try {
      const done = FE.sync.run();
      showSyncStatus();
      changed = await done;
      syncError = "";
    } catch (e) {
      syncError = e.message;
    }
    if (changed) examText = FE.storage.loadExamDate();
    // 解いている途中や成績を見ている間は、画面を変えない
    if (app.className === "home" && (changed || !FE.sync.isOn())) showHome();
    else showSyncStatus();
  }

  // ---------- 学習記録のバックアップ ----------

  // 最後に書き出した日時。学習記録の形を変えないように、別のキーに入れる
  const EXPORTED = "fe-study-exported";

  function lastExport() {
    try {
      return Number(localStorage.getItem(EXPORTED)) || 0;
    } catch (e) {
      return 0;
    }
  }

  // 書き出していない解答が100問たまったか、7日たったらすすめる
  function isBackupDue(answers, now) {
    if (FE.sync.isOn() && FE.daysBetween(FE.sync.lastAt(), now) < 7) return false; // ネットにも同じ記録がある
    const last = lastExport();
    const fresh = answers.filter((a) => a[3] > last);
    return fresh.length >= 100 || (fresh.length > 0 && FE.daysBetween(last || fresh[0][3], now) >= 7);
  }

  function backupStatus(answers, now) {
    const last = lastExport();
    if (!last) return "まだ書き出していません";
    const days = FE.daysBetween(last, now);
    const fresh = answers.filter((a) => a[3] > last).length;
    return `前回の書き出し：${days === 0 ? "今日" : days + "日前"}${fresh > 0 ? `（そのあと${fresh}問）` : ""}`;
  }

  const fileName = (ms) => {
    const d = new Date(ms);
    const pad = (n) => String(n).padStart(2, "0");
    return `学習記録_${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}.json`;
  };

  const downloadPlace = () => (FE.view.isPhone() ? "「ファイル」アプリの「ダウンロード」" : "「ダウンロード」フォルダ");

  // iPhone のホーム画面から開くとダウンロードできないことがあるので、使えるなら共有の画面から保存してもらう
  function canShare(file) {
    try {
      return FE.view.isPhone() && navigator.canShare({ files: [file] });
    } catch (e) {
      return false; // 共有の機能がないブラウザ
    }
  }
  const recordFile = (text, now) => new File([text], fileName(now), { type: "application/json" });

  // iPhone の Safari で開いている（ホーム画面から開いていない）か。7日間使わないと、記録が消されることがある
  const isAtRisk = () => FE.view.isPhone() && navigator.standalone === false;

  const keepHtml = () => (isAtRisk() ? `<section class="panel keep">
        <h2>記録を消えにくくする</h2>
        <p>Safariは、7日間使わないサイトの記録を消すことがあります。ホーム画面に追加して、そこから開くと消えにくくなります。</p>
        <ol>
          <li>下の「ファイルに書き出す」で、今の記録を保存する</li>
          <li>Safariの共有ボタン（四角に上向きの矢印）から、「ホーム画面に追加」を選ぶ</li>
          <li>ホーム画面の「合格ルート」を開き、「ファイルから読み込む」で、1のファイルを選ぶ</li>
        </ol>
        <p class="note">Safariとホーム画面では、記録が別になります。追加したあとは、いつもホーム画面から開いてください。</p>
      </section>` : "");

  function backupHtml(answers, now) {
    // ボタンの中に、名前と短い説明をまとめて入れる
    const act = (name, path, label, note) => `<button type="button" data-act="${name}">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>
            <span><b>${label}</b><small>${note}</small></span>
          </button>`;
    const place = canShare(recordFile("{}", now)) ? "「“ファイル”に保存」を選ぶ" : "「ダウンロード」に保存";
    return `${keepHtml()}<section class="panel backup">
        <div class="about">
          <h2>学習記録のバックアップ</h2>
          <span class="last" data-status>${backupStatus(answers, now)}</span>
          <p>${FE.sync.isOn() ? "" : "記録はこのブラウザの中だけにあります。"}控えがあれば、消えても戻せます。</p>
        </div>
        <div class="acts">
          ${act("export", "M12 4v11M7 10.5l5 5 5-5M4 20h16", "ファイルに書き出す", `${place}・週に1回が目安`)}
          ${act("import", "M3 19V5h6l2 3h10v11zM12 17v-5M9.5 14l2.5-2.5 2.5 2.5", "ファイルから読み込む", "控えから元に戻す・今の記録は残る")}
        </div>
        <input type="file" accept=".json,application/json" hidden>
      </section>`;
  }

  async function exportRecord() {
    const now = Date.now();
    let text;
    try {
      text = FE.storage.exportText();
    } catch (e) {
      showNotice("学習記録を読み出せなかったため、書き出せませんでした。");
      return;
    }
    const file = recordFile(text, now);
    let message;
    if (canShare(file)) {
      try {
        await navigator.share({ files: [file] });
      } catch (e) {
        showNotice(e.name === "AbortError" ? "書き出しをやめました。" : "書き出せませんでした。もう一度押してください。");
        return;
      }
      message = `「${file.name}」を書き出しました。`;
    } else {
      const link = document.createElement("a");
      link.href = URL.createObjectURL(file);
      link.download = file.name;
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      message = `「${file.name}」を書き出しました。ふつうは${downloadPlace()}に入っています。`;
    }
    save(() => localStorage.setItem(EXPORTED, String(now)));
    const status = $("[data-status]"); // 共有の画面を待つ間に、ほかの画面へ移っていることがある
    if (status) status.textContent = backupStatus(readRecord().answers, now);
    showNotice(message);
  }

  async function importRecord(file) {
    if (!file) return;
    let message;
    try {
      const added = FE.storage.merge(await file.text());
      message = added > 0
        ? `読み込みました。今の記録に${added}件の解答を足しました。`
        : "読み込みました。ファイルの解答は、すべて今の記録に入っています。";
    } catch (e) {
      message = "読み込めませんでした。このツールで書き出したファイルか確認してください。今の記録は変わっていません。";
    }
    showHome();
    showNotice(message);
    syncNow();
  }

  // ---------- 学習画面 ----------

  function startSession() {
    enterPage();
    const record = readRecord();
    const rests = setting.isGoal ? restsNow(record.answers) : [];
    const pool = poolFor(setting.exam, setting.category, record.answers);
    const list = rests.length > 0
      ? rests.flatMap(({ exam, rest }) => FE.pick(poolFor(exam, 0, record.answers), record.answers, rest))
      : FE.pick(pool, record.answers, setting.count || pool.length);
    if (list.length === 0) {
      showHome();
      showNotice("その条件で解ける問題は、今はありません。別の分野を選んでください。");
      return;
    }

    showNotice("");
    const totalBefore = FE.storage.totalMs(record);
    session = { list, isGoal: rests.length > 0, index: 0, chosen: null, results: [], unsaved: [], start: Date.now(), paused: false, run: FE.runOf(record.answers), topRun: 0, last: FE.lastAnswers(record.answers) };
    FE.readySound(); // 連続正解の音を、答えたらすぐ鳴らせるようにしておく

    app.className = "quiz";
    app.innerHTML = `
      <header class="bar">
        <p class="progress"></p>
        ${FE.runHtml(session.run.now)}
        <p>今回 <span class="num" data-time="now"></span></p>
        <p>累計 <span class="num" data-time="total"></span></p>
        <button type="button" data-act="pause">${FE.uiIcon("pause")}一時停止 <kbd>P</kbd></button>
        <button type="button" data-act="finish">${FE.uiIcon("finish")}学習を終える</button>
      </header>
      <div class="columns">
        <section class="question" tabindex="-1" aria-label="問題"></section>
        <section class="answer" aria-label="解説" aria-live="polite"></section>
      </div>
      <div class="paused" hidden>
        <p>一時停止中</p>
        <button type="button" class="primary" data-act="resume">再開する <kbd>P</kbd></button>
      </div>`;

    const now = $("[data-time=now]");
    const total = $("[data-time=total]");
    session.timer = FE.createTimer((ms) => {
      now.textContent = FE.formatTime(ms);
      total.textContent = FE.formatTime(totalBefore + ms);
    });

    $("[data-act=pause]").addEventListener("click", togglePause);
    $("[data-act=resume]").addEventListener("click", togglePause);
    $("[data-act=finish]").addEventListener("click", finish);
    session.timer.start();
    showQuestion();
  }

  function saveTime() {
    const { start, timer } = session;
    save(() => FE.storage.saveSession(start, timer.elapsed()));
  }

  function togglePause() {
    session.paused = !session.paused;
    if (session.paused) {
      session.timer.stop();
      FE.stopTalk();
      FE.clearRun();
      saveTime();
    } else {
      session.timer.start();
    }
    $(".columns").inert = session.paused;
    $(".paused").hidden = !session.paused;
    $("[data-act=pause]").disabled = session.paused;
    if (session.paused) $("[data-act=resume]").focus();
    else focusMain();
  }

  // キー操作がすぐ効く場所にフォーカスを置く
  function focusMain() {
    const target = session.chosen === null ? $(".question") : $("[data-act=next]");
    target.focus({ preventScroll: true });
  }

  const correctCount = (results) => results.filter((r) => r.correct).length;

  function showProgress() {
    $(".progress").innerHTML =
      `<strong>${session.index + 1}</strong> / ${session.list.length}問目　正解 <strong>${correctCount(session.results)}</strong> / ${session.results.length}`;
  }

  function showQuestion() {
    const q = session.list[session.index];
    FE.clearRun();
    FE.showRun(app, session.run.now);
    session.chosen = null;
    session.order = FE.shuffledOrder(q.choices.length);
    showProgress();
    // PC版の科目Aは、答えるまで解説の欄を閉じ、問題を中央に出す（css/style.css の .solo）
    $(".columns").classList.toggle("solo", !FE.isSplit(q));
    $(".columns").scrollTop = 0;
    const box = $(".question");
    box.innerHTML = FE.questionHtml(q, session.order, null, false);
    box.scrollTop = 0;
    window.scrollTo(0, 0); // 縦に並べる画面では、ページ全体が動いている
    $(".answer").innerHTML = `
      ${FE.isSplit(q) ? FE.picksHtml(q, session.order, null) : ""}
      <p class="hint">答えを選ぶと、解説が出ます。</p>
      <p class="hint"><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> … で答えを選びます。答えたあとは、<kbd>Space</kbd> で解説を下へ送り、<kbd>Enter</kbd> で次の問題へ進めます。</p>`;
    $(".answer").scrollTop = 0;
    for (const b of app.querySelectorAll("[data-place]")) {
      b.addEventListener("click", () => choose(Number(b.dataset.place)));
    }
    focusMain();
  }

  // place は画面での位置。記録には問題データでの番号を残す
  function choose(place) {
    const q = session.list[session.index];
    const { order } = session;
    if (session.chosen !== null || place >= order.length) return;
    const chosen = order[place];
    const correct = chosen === q.answer;
    const at = Date.now();
    const result = { id: q.id, order, chosen, correct, category: q.category, at, unsure: false };
    session.chosen = chosen;
    session.results.push(result);
    const isPhone = FE.view.isPhone();
    const topOf = () => $(".choices").children[place].getBoundingClientRect().top;
    const from = isPhone ? topOf() : 0;
    const record = [q.id, chosen, correct ? 1 : 0, at];
    if (!save(() => FE.storage.addAnswer(record))) session.unsaved.push(record);
    saveTime();

    showProgress();
    $(".columns").classList.remove("solo");
    if (FE.isSplit(q)) {
      // 離して置いていた選択肢を、正誤と理由を付けて問題の下へ戻し、見える所まで動かす
      $(".question").innerHTML = FE.questionHtml(q, order, chosen, true);
    } else {
      $(".choices").innerHTML = FE.choicesHtml(q, order, chosen, true);
    }
    if (!FE.view.isPhone()) {
      $(".question .choices").scrollIntoView({ block: "nearest" });
      $(".choice.right").scrollIntoView({ block: "nearest" }); // 選択肢が画面より長いときも、正解は必ず見せる
    }

    const isLast = session.index === session.list.length - 1;
    const answer = $(".answer");
    answer.innerHTML = `
      ${FE.judgedHtml(q, order, result, `<button type="button" class="primary" data-act="next">${isLast ? "結果を見る" : "次の問題へ"} <kbd>Enter</kbd></button>`)}
      ${FE.explanationHtml(q, order)}`;
    FE.bindUnsure(answer, result, (isOn) => save(() => FE.storage.setUnsure(q.id, at, isOn)));
    answer.scrollTop = 0;
    if (isPhone) FE.view.showJudged(app, FE.isSplit(q) ? 0 : topOf() - from);
    $("[data-act=next]").addEventListener("click", next);
    focusMain();
    countRun(correct, q.id);
  }

  // 連続正解を数えて、演出を出す
  function countRun(correct, id) {
    const { run, last } = session;
    const before = run.now;
    run.now = correct ? before + 1 : 0;
    session.topRun = Math.max(session.topRun, run.now);
    FE.readySound();
    FE.playRun(app, { before, now: run.now, past: run.past, isRevenge: last.get(id)?.[2] === 0 });
    if (!correct) run.past = Math.max(run.past, before);
  }

  function next() {
    if (session.index === session.list.length - 1) return finish();
    session.index++;
    showQuestion();
  }

  // ---------- 結果画面・成績画面 ----------

  function finish() {
    session.timer.stop();
    saveTime();
    const { results, unsaved, isGoal, topRun } = session;
    const ms = session.timer.elapsed();
    session = null;
    if (results.length === 0) return showHome();
    syncNow();
    const done = { exam: isGoal ? examOf(results[0]) : setting.exam, isGoal, name: isGoal ? "今日の目標" : targetName(), setting: { ...setting }, results, ms, topRun };
    try {
      FE.storage.saveLast(JSON.stringify(done));
    } catch (e) {
      // 残せなくても、今の結果は見られる
    }
    const party = earn();
    enterFrom = Date.now() + (!party ? 600 : party.isNew ? 2800 : 1200); // 演出の途中で次へ進まないようにする
    showDone({ ...done, unsaved, party });
  }

  // 前回の結果。なければ null（形がおかしいものも、ないものとして扱う）
  function lastDone() {
    try {
      const done = JSON.parse(FE.storage.loadLast());
      const byId = new Map(FE.questions.map((q) => [q.id, q]));
      const marks = new Map(readRecord().answers.map((a) => [a[0] + "@" + a[3], a[4] === 1])); // 「自信なし」は、あとから付け外しできる
      const results = done.results.filter((r) => {
        const n = byId.get(r.id)?.choices.length;
        return n && r.order.length === n && r.order.includes(r.chosen);
      }).map((r) => ({ ...r, unsure: marks.get(r.id + "@" + r.at) ?? r.unsure }));
      if (results.length === 0 || !done.setting || !["A", "B"].includes(done.exam)) return null;
      return { ...done, name: done.isGoal ? "目標" : done.name, results, unsaved: [], isPast: true };
    } catch (e) {
      return null;
    }
  }

  const examOf = (result) => FE.questions.find((q) => q.id === result.id).exam;

  // exam は、下に出す「これまでの成績」の科目。「目標」では科目Aと科目Bが混ざるので、得点は科目ごとに出す
  function showDone(done) {
    const { exam, isGoal, name, isPast, results, unsaved, ms, topRun, party } = done;
    const record = readRecord();
    const answers = record.answers.concat(unsaved);
    const stats = FE.stats(exam, answers);
    const correct = correctCount(results);
    const byExam = ["A", "B"].map((x) => ({ exam: x, results: results.filter((r) => examOf(r) === x) })).filter((x) => x.results.length > 0);
    const isBoth = byExam.length > 1;
    const left = isGoal ? restsNow(answers).reduce((n, r) => n + r.rest, 0) : 0;
    // 苦手や復習の問題をすべて片付けたら、「同じ条件」の相手がいなくなる
    const canGoOn = isGoal ? left > 0 : poolFor(exam, done.setting.category, answers).length > 0;
    const review = FE.toReview(results);
    // 「最初の画面へ」は、PC版ではどの画面でも右上に置く。スマホ版の結果の画面では、ほかのボタンと並べる
    const isPhone = FE.view.isPhone();
    const home = `<button type="button"${canGoOn ? "" : ` class="primary"`} data-act="home">${FE.uiIcon("home")}最初の画面へ${canGoOn ? "" : " <kbd>Enter</kbd>"}</button>`;

    app.className = "done";
    app.innerHTML = `
      <header class="top">
        <h1>${isPast ? "前回の結果" : isGoal && left === 0 ? "今日の目標を達成しました！" : "おつかれさまでした"}</h1>
        ${isPhone ? "" : home}
      </header>
      ${FE.partyHtml(party)}
      ${FE.resultHtml(byExam.map((x) => ({ title: `科目${x.exam}・${name}　${isPast ? "" : "今回の"}得点`, correct: correctCount(x.results), n: x.results.length })), [
        ["正解", `${correct}<small> / ${results.length}問</small>`],
        [isPast ? "学習時間" : "今回の学習時間", FE.formatTime(ms)],
        ["学習時間の累計", FE.formatTime(FE.storage.totalMs(record))],
        ...(topRun === undefined ? [] : [["連続正解の最高", `${topRun}<small> 問</small>`]]), // この項目がない、前の版の結果もある
      ])}
      <nav class="actions">
        ${canGoOn ? `<button type="button" class="primary" data-act="again">${isGoal ? `目標の残り${left}問を続ける` : "同じ条件で続ける"} <kbd>Enter</kbd></button>` : isPhone ? home : ""}
        <button type="button" data-act="review">${review.name}</button>
        ${weakButton(stats, isBoth ? `科目${exam}の` : "")}
        ${canGoOn && isPhone ? home : ""}
      </nav>
      ${FE.eachHtml(results)}
      ${isBoth ? tabsHtml(exam) : ""}
      ${FE.reportHtml(exam, stats, byExam.find((x) => x.exam === exam).results)}`;
    FE.bindParty(app, party);
    const back = () => showDone(done);
    $("[data-act=review]").addEventListener("click", () => mock.startReview(review.list, 0, back));
    $(".numbers").addEventListener("click", (e) => {
      const b = e.target.closest("[data-index]");
      if (b) mock.startReview(results, Number(b.dataset.index), back);
    });
    if (canGoOn) $("[data-act=again]").addEventListener("click", () => {
      Object.assign(setting, done.setting);
      startSession();
    });
    for (const tab of app.querySelectorAll("[data-exam]")) {
      tab.addEventListener("click", () => {
        const y = window.scrollY; // 科目を変えても、見ている場所を動かさない
        showDone({ ...done, exam: tab.dataset.exam });
        window.scrollTo(0, y);
        $("[data-exam][aria-pressed=true]").focus({ preventScroll: true });
      });
    }
    bindActions(exam);
    window.scrollTo(0, 0);
    ($("[data-act=again]") || $("[data-act=home]")).focus({ preventScroll: true });
  }

  function showScore(exam) {
    enterPage();
    const stats = FE.stats(exam, readRecord().answers);
    const last = lastDone();
    showNotice("");
    app.className = "score-page";
    app.innerHTML = `
      <header class="top">
        <h1>これまでの成績</h1>
        ${tabsHtml(exam)}
        ${weakButton(stats)}
        ${last ? `<button type="button" data-act="last">前回の結果</button>` : ""}
        <button type="button" data-act="home">${FE.uiIcon("home")}最初の画面へ</button>
      </header>
      ${FE.reportHtml(exam, stats, null)}`;
    for (const tab of app.querySelectorAll("[data-exam]")) {
      tab.addEventListener("click", () => showScore(tab.dataset.exam));
    }
    $("[data-act=last]")?.addEventListener("click", () => showDone(last));
    bindActions(exam);
    window.scrollTo(0, 0);
    $("[aria-pressed=true]").focus({ preventScroll: true });
    FE.shineScore(app, exam);
  }

  const tabsHtml = (exam) =>
    `<div class="tabs">${["A", "B"].map((x) => `<button type="button" data-exam="${x}" aria-pressed="${x === exam}">科目${x}</button>`).join("")}</div>`;

  const weakButton = ({ weak }, name = "") => (weak.length === 0
    ? `<button type="button" data-act="weak" disabled>${name}苦手な分野はまだありません</button>`
    : `<button type="button" data-act="weak">${name}苦手な${weak.length}分野だけ解く</button>`);

  function bindActions(exam) {
    $("[data-act=home]").addEventListener("click", goHome);
    $("[data-act=weak]").addEventListener("click", () => startWeak(exam));
  }

  function startWeak(exam) {
    setting.exam = exam;
    setting.category = "weak";
    setting.isGoal = false;
    startSession();
  }

  const mock = FE.createMock({ app, save, readRecord, showNotice, showHome, startWeak, syncNow, earn });

  // ---------- ブラウザの「戻る」 ----------

  // 開始画面からほかの画面へ移るとき、履歴に1つ足しておく。「戻る」を押すとツールの外へ出ずに、開始画面へもどれる
  const isAway = () => Boolean(history.state && history.state.away);
  function enterPage() {
    if (!isAway()) history.pushState({ away: true }, "");
  }

  window.addEventListener("popstate", () => {
    if (isAway()) return; // 「進む」を押したとき。画面はそのままにする
    if (app.className === "home" || app.className.startsWith("welcome") && examText === null) {
      history.back(); // もう開始画面にいるので、そのまま前のページへ戻る
      return;
    }
    if (session) {
      const isSolved = session.results.length > 0;
      session.timer.stop();
      saveTime();
      syncNow();
      showHome();
      showNotice(isSolved ? "学習を終えて、最初の画面に戻りました。解いた分は記録しています。" : "");
    } else if (mock.back()) {
      enterPage(); // 見直しから結果の画面へ戻った。まだ開始画面ではない
      return;
    } else if (app.className !== "home") {
      showNotice("");
      showHome();
    }
    window.scrollTo(0, 0);
  });

  // ---------- キー操作と終了時の保存 ----------

  // 解説を画面の8割ずつ送る。画面を縦に並べているときは、ページ全体を送る
  function scrollAnswer(step) {
    const answer = $(".answer");
    const box = answer.scrollHeight > answer.clientHeight + 1 ? answer : document.scrollingElement;
    const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    box.scrollBy({ top: step * box.clientHeight * 0.8, behavior: isCalm ? "auto" : "smooth" });
  }

  // Enter を押し続けたときや、結果が出た直後に続けて押したときに、結果を見ないまま次の学習が始まるのを防ぐ
  let enterFrom = 0; // 結果の画面では、この日時まで Enter を受け付けない
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" || !(e.repeat || (app.className === "done" && Date.now() < enterFrom))) return;
    e.preventDefault();
    e.stopPropagation();
  }, true);

  document.addEventListener("keydown", (e) => {
    if (!session || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.code === "KeyP") {
      e.preventDefault();
      togglePause();
      return;
    }
    if (session.paused) return;
    const place = FE.placeOfKey(e);
    if (e.code === "Space" && session.chosen !== null && !e.target.closest("button:not([data-act=next])")) {
      // 「次の問題へ」が選ばれていても進まず、解説を下（Shift と一緒なら上）へ送る
      e.preventDefault();
      scrollAnswer(e.shiftKey ? -1 : 1);
    } else if (place !== null) {
      choose(place);
    } else if (e.key === "Enter" && session.chosen !== null && !e.target.closest("button")) {
      // ボタンの上でのEnterはブラウザがクリックとして扱うので、ここでは何もしない
      e.preventDefault();
      next();
    }
  });

  // タブを閉じたとき、最後の解答のあとの時間も残す
  window.addEventListener("pagehide", () => {
    if (session) saveTime();
  });
  // スマホでは、ほかのアプリに移ったあと、知らせなしで閉じられることがある
  document.addEventListener("visibilitychange", () => {
    if (session && document.hidden) saveTime();
  });

  // ほかの端末で解いた分を取り込み、この端末で解いた分を送る。画面を開いたとき、離れるとき、戻ったとき、ネットがつながったとき
  document.addEventListener("visibilitychange", syncNow);
  document.addEventListener("visibilitychange", refreshDay);
  window.addEventListener("focus", refreshDay);
  setInterval(refreshDay, 60 * 1000);
  window.addEventListener("online", syncNow);

  let state;
  try {
    state = FE.storage.check();
  } catch (e) {
    state = "unavailable";
  }
  open();
  if (state === "broken") {
    showNotice("前の学習記録が壊れていて読めませんでした。元のデータは消さずに残してあります。書き出したファイルがあれば読み込んでください。");
  } else if (state === "unavailable") {
    showNotice("このブラウザの設定では学習記録を保存できません。問題は解けますが、閉じると記録が消えます。");
  }
  syncNow();
  // スマホでは、記録をなるべく消さないようにブラウザへ頼んでおく。断られても、そのまま使える
  if (FE.view.isPhone()) navigator.storage?.persist?.().catch(() => {});
})(window.FE);
