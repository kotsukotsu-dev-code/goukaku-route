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
  // category は分野の番号。0 は「すべての分野」、"weak" は「苦手だけ」
  const setting = { exam: "A", category: 0, count: 10 };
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

  function pickDate(canCancel) {
    const { answers } = readRecord();
    const solved = new Set(answers.map((a) => a[0]));
    const current = examDate();
    FE.showDatePicker(app, {
      current,
      unsolved: FE.questions.filter((q) => !solved.has(q.id)).length,
      isPast: current !== null && FE.daysBetween(Date.now(), current) < 0,
      onPick(text) {
        examText = text;
        save(() => FE.storage.saveExamDate(text));
        showHome();
        window.scrollTo(0, 0);
      },
      onCancel: canCancel ? showHome : null,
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
    const weak = category === "weak" ? new Set(FE.stats(exam, answers).weak.map((c) => c.no)) : null;
    return FE.questions.filter((q) =>
      q.exam === exam && (category === 0 || (weak ? weak.has(q.category) : q.category === category)));
  }

  function targetName() {
    if (setting.category === "weak") return "苦手な分野";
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
  function boardHtml(exam, title, stats) {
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
          <label class="pill">${radio(exam, "weak", weak.length === 0)}苦手だけ（${weak.length === 0 ? "まだなし" : weak.length + "分野"}）</label>
        </div>
        <div class="cells"><svg class="wires" aria-hidden="true"></svg>${cells}${goal}</div>
      </fieldset>`;
  }

  // となりどうしのマスを線でつなぐ。段が変わる所は、外側を回って角を斜めに落とす（基板の配線の形）
  function drawWires() {
    const [out, cut] = FE.view.isPhone() ? [28, 10] : [38, 12]; // 外側へ出る長さと、角を落とす大きさ
    for (const box of app.querySelectorAll(".cells")) {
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

  function showHome() {
    session = null;
    const now = Date.now();
    const record = readRecord();
    const { answers } = record;
    const a = FE.stats("A", answers);
    const b = FE.stats("B", answers);
    const solvedCount = [...a.categories, ...b.categories].reduce((s, c) => s + c.solved, 0);
    if (setting.category === "weak" && (setting.exam === "A" ? a : b).weak.length === 0) setting.category = 0;

    const savedMock = mock.saved();
    const daysLeft = examDate() && FE.daysBetween(now, examDate());
    const greeting = FE.chipGreeting({ answers, weak: [...a.weak, ...b.weak], backupDue: isBackupDue(answers, now), now, daysLeft, mock: savedMock });
    const streak = FE.streak(answers, now);

    app.className = "home";
    app.innerHTML = `
      <header class="top">
        <h1 class="brand">
          <svg viewBox="0 0 44 44" aria-hidden="true"><path d="M9 35V25L21 13H35"/><circle cx="9" cy="35" r="5"/><circle cx="35" cy="13" r="6.5"/></svg>
          <span><small>基本情報技術者試験</small>合格ルート</span>
        </h1>
        <button type="button" class="mock-button" data-act="mock">${savedMock ? `模試の続き（科目${savedMock.exam}　残り ${savedMock.left}）` : "本番形式の模試を受ける"}</button>
        <button type="button" data-act="score">成績を見る</button>
      </header>
      <section class="hello">
        <div class="guide">
          <button type="button" class="chip-button" data-act="trivia" aria-label="チップに豆知識を聞く">${FE.chipSvg(greeting.mood)}</button>
          <div class="bubble">
            <p role="status">${greeting.text}</p>
            <button type="button" class="link" data-act="trivia">豆知識を聞く</button>
          </div>
        </div>
        <dl class="stats">
          <div><dt>学習時間の累計</dt><dd class="num">${FE.formatTime(FE.storage.totalMs(record))}</dd></div>
          <div><dt>解いた問題</dt><dd class="num">${solvedCount}<small> / ${FE.questions.length}問</small></dd></div>
          <div><dt>続けて学習</dt><dd class="num">${streak}<small> 日</small></dd></div>
          <div class="until"><dt>受験日まで</dt><dd class="num">${daysLeft === null ? "－" : daysLeft}<small> 日</small></dd></div>
        </dl>
        <div class="dates">
          <p>今日　${FE.formatDate(new Date(now))}</p>
          <p>受験日　${daysLeft === null ? "まだ決めていません" : FE.formatDate(examDate())}
            <button type="button" class="link" data-act="date">${daysLeft === null ? "選ぶ" : "変える"}</button></p>
        </div>
      </section>
      <form class="board">
        ${boardHtml("A", "知識", a)}
        ${boardHtml("B", "プログラムとセキュリティ", b)}
        <div class="start">
          <p class="target"></p>
          <fieldset class="count">
            <legend>問題数</legend>
            <div>${COUNTS.map((n) => `<label><input type="radio" name="count" value="${n}">${n ? n + "問" : "全部"}</label>`).join("")}</div>
          </fieldset>
          <button class="primary" type="submit">学習を始める <kbd>Enter</kbd></button>
        </div>
        <p class="legend">マスを押すと、その分野を選べます。数字は「解いた問題／全部の問題」、「あと○問」は得意・苦手が決まるまでの数です。</p>
        <div class="piece">${FE.chipSvg("normal")}</div>
      </form>
      ${backupHtml(answers, now)}
      ${viewHtml()}`;

    const form = $("form");
    form.elements.target.value = `${setting.exam}:${setting.category}`;
    form.elements.count.value = String(setting.count);

    const refresh = () => {
      const size = poolFor(setting.exam, setting.category, answers).length;
      const count = setting.count ? Math.min(setting.count, size) : size;
      $(".target").textContent = `科目${setting.exam}・${targetName()}・${count}問`;
      movePiece();
    };
    form.addEventListener("change", (e) => {
      $(".piece").classList.add("moves"); // 選び直したときだけ動かす
      if (e.target.name === "target") {
        const [exam, category] = e.target.value.split(":");
        setting.exam = exam;
        setting.category = category === "weak" ? category : Number(category);
      } else {
        setting.count = Number(e.target.value);
      }
      refresh();
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      startSession();
    });
    for (const button of app.querySelectorAll("[data-act=trivia]")) {
      button.addEventListener("click", () => {
        $(".bubble p").innerHTML = FE.chipTrivia();
        $(".bubble .link").textContent = "もう1つ聞く";
      });
    }
    $("[data-act=score]").addEventListener("click", () => showScore(setting.exam));
    $("[data-act=mock]").addEventListener("click", mock.showTop);
    $("[data-act=date]").addEventListener("click", () => pickDate(true));

    const file = $("input[type=file]");
    $("[data-act=export]").addEventListener("click", exportRecord);
    $("[data-act=import]").addEventListener("click", () => file.click());
    file.addEventListener("change", () => importRecord(file.files[0]));
    $(".view-switch").addEventListener("change", (e) => changeView(e.target.value));
    drawWires();
    refresh();
    $(".primary").focus({ preventScroll: true });
  }

  // ---------- PC版とスマホ版の切り替え ----------

  function viewHtml() {
    const names = { auto: "自動", pc: "PC版", phone: "スマホ版" };
    return `<fieldset class="view-switch">
        <legend>画面の表示</legend>
        <div>${Object.entries(names).map(([value, name]) =>
          `<label><input type="radio" name="view" value="${value}"${value === FE.view.choice() ? " checked" : ""}>${name}</label>`).join("")}</div>
      </fieldset>`;
  }

  function changeView(value) {
    save(() => FE.view.choose(value));
    showHome();
    // 続けて選び直せるよう、切り替えのボタンが見える所にとどまる
    $(".view-switch").scrollIntoView({ block: "center" });
    $(".view-switch :checked").focus({ preventScroll: true });
  }

  // チップのコマを、選んでいるマスの右上（「すべての分野」などは左どなり。スマホ版は左があかないので右上）に置く
  function movePiece() {
    const piece = $(".piece");
    const chosen = piece && $("input[name=target]:checked");
    if (!chosen) return;
    const board = $(".board").getBoundingClientRect();
    const pill = chosen.closest(".pill");
    const isBeside = pill && !FE.view.isPhone();
    const at = (pill || chosen.closest(".cell").querySelector(".pad")).getBoundingClientRect();
    const x = isBeside ? at.left - 46 : at.right - 18;
    const y = isBeside ? at.top - 5 : at.top - 24;
    piece.style.transform = `translate(${x - board.left}px, ${y - board.top}px)`;
  }
  window.addEventListener("resize", () => {
    drawWires();
    movePiece();
  });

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
    const last = lastExport();
    const fresh = answers.filter((a) => a[3] > last);
    return fresh.length >= 100 || (fresh.length > 0 && FE.daysBetween(last || fresh[0][3], now) >= 7);
  }

  function backupStatus(answers, now) {
    const last = lastExport();
    if (!last) return "まだ書き出していません。";
    const days = FE.daysBetween(last, now);
    const fresh = answers.filter((a) => a[3] > last).length;
    return `前回の書き出しは${days === 0 ? "今日" : days + "日前"}です${fresh > 0 ? `（そのあとに${fresh}問解答）` : ""}。`;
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

  function backupHtml(answers, now) {
    return `<section class="panel backup">
        <h2>学習記録のバックアップ</h2>
        <p>記録はこのブラウザの中だけにあります。控えのファイルがあれば、消えても元に戻せます。</p>
        <dl>
          <dt><button type="button" data-act="export"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10.5l5 5 5-5M4 20h16"/></svg>ファイルに書き出す</button></dt>
          <dd>${canShare(recordFile("{}", now)) ? "押したあと、「“ファイル”に保存」を選んでください。" : `控えを${downloadPlace()}に保存します。`}週に1回が目安です。<span data-status>${backupStatus(answers, now)}</span></dd>
          <dt><button type="button" data-act="import"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 19V5h6l2 3h10v11zM12 17v-5M9.5 14l2.5-2.5 2.5 2.5"/></svg>ファイルから読み込む</button></dt>
          <dd>控えを選ぶと、記録が元に戻ります。今の記録は消えません。</dd>
        </dl>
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
  }

  // ---------- 学習画面 ----------

  function startSession() {
    const record = readRecord();
    const pool = poolFor(setting.exam, setting.category, record.answers);
    const list = FE.pick(pool, record.answers, setting.count || pool.length);
    if (list.length === 0) {
      showHome();
      showNotice("苦手と判定された分野は、今はありません。別の分野を選んでください。");
      return;
    }

    showNotice("");
    const totalBefore = FE.storage.totalMs(record);
    session = { list, index: 0, chosen: null, results: [], unsaved: [], start: Date.now(), paused: false };

    app.className = "quiz";
    app.innerHTML = `
      <header class="bar">
        <p class="progress"></p>
        <p>今回 <span class="num" data-time="now"></span></p>
        <p>累計 <span class="num" data-time="total"></span></p>
        <button type="button" data-act="pause">一時停止 <kbd>P</kbd></button>
        <button type="button" data-act="finish">学習を終える</button>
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
    session.chosen = null;
    session.order = FE.shuffledOrder(q.choices.length);
    showProgress();
    const box = $(".question");
    box.innerHTML = FE.questionHtml(q, session.order, null, false);
    box.scrollTop = 0;
    window.scrollTo(0, 0); // 縦に並べる画面では、ページ全体が動いている
    for (const b of box.querySelectorAll("[data-place]")) {
      b.addEventListener("click", () => choose(Number(b.dataset.place)));
    }
    $(".answer").innerHTML = `
      <p class="hint">答えを選ぶと、ここに解説が出ます。</p>
      <p class="hint"><kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> … で答えを選び、<kbd>Enter</kbd> で次の問題へ進めます。</p>`;
    focusMain();
  }

  // place は画面での位置。記録には問題データでの番号を残す
  function choose(place) {
    const q = session.list[session.index];
    const { order } = session;
    if (session.chosen !== null || place >= order.length) return;
    const chosen = order[place];
    const correct = chosen === q.answer;
    session.chosen = chosen;
    session.results.push({ category: q.category, correct });
    if (!save(() => FE.storage.addAnswer(q.id, chosen, correct))) {
      session.unsaved.push([q.id, chosen, correct ? 1 : 0, Date.now()]);
    }
    saveTime();

    showProgress();
    $(".choices").innerHTML = FE.choicesHtml(q, order, chosen, true);

    const isLast = session.index === session.list.length - 1;
    const answer = $(".answer");
    answer.innerHTML = `
      <div class="judged">
        <p class="verdict ${correct ? "right" : "wrong"}">${correct ? "○ 正解" : "× 不正解"}
          <span>答えは「${FE.answerLabel(q, order)}」</span></p>
        <button type="button" class="primary" data-act="next">${isLast ? "結果を見る" : "次の問題へ"} <kbd>Enter</kbd></button>
      </div>
      ${FE.explanationHtml(q, order)}`;
    answer.scrollTop = 0;
    $("[data-act=next]").addEventListener("click", next);
    focusMain();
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
    const { results, unsaved } = session;
    const ms = session.timer.elapsed();
    session = null;
    if (results.length === 0) return showHome();

    const { exam } = setting;
    const record = readRecord();
    const stats = FE.stats(exam, record.answers.concat(unsaved));
    const correct = correctCount(results);

    app.className = "done";
    app.innerHTML = `
      <h1>おつかれさまでした</h1>
      ${FE.resultHtml(`科目${exam}・${targetName()}　今回の得点`, correct, results.length, [
        ["正解", `${correct}<small> / ${results.length}問</small>`],
        ["今回の学習時間", FE.formatTime(ms)],
        ["学習時間の累計", FE.formatTime(FE.storage.totalMs(record))],
      ])}
      <nav class="actions">
        <button type="button" class="primary" data-act="again">同じ条件で続ける <kbd>Enter</kbd></button>
        ${weakButton(stats)}
        <button type="button" data-act="home">最初の画面へ</button>
      </nav>
      ${FE.reportHtml(exam, stats, results)}`;
    // 苦手をすべて克服したら、「同じ条件」の相手がいなくなる
    if (setting.category === "weak" && stats.weak.length === 0) $("[data-act=again]").remove();
    else $("[data-act=again]").addEventListener("click", startSession);
    bindActions(exam);
    window.scrollTo(0, 0);
    ($("[data-act=again]") || $("[data-act=home]")).focus({ preventScroll: true });
  }

  function showScore(exam) {
    const stats = FE.stats(exam, readRecord().answers);
    showNotice("");
    app.className = "score-page";
    app.innerHTML = `
      <header class="top">
        <h1>これまでの成績</h1>
        <div class="tabs">${["A", "B"].map((x) => `<button type="button" data-exam="${x}" aria-pressed="${x === exam}">科目${x}</button>`).join("")}</div>
        ${weakButton(stats)}
        <button type="button" data-act="home">最初の画面へ</button>
      </header>
      ${FE.reportHtml(exam, stats, null)}`;
    for (const tab of app.querySelectorAll("[data-exam]")) {
      tab.addEventListener("click", () => showScore(tab.dataset.exam));
    }
    bindActions(exam);
    window.scrollTo(0, 0);
    $("[aria-pressed=true]").focus({ preventScroll: true });
  }

  const weakButton = ({ weak }) => (weak.length === 0
    ? `<button type="button" data-act="weak" disabled>苦手な分野はまだありません</button>`
    : `<button type="button" data-act="weak">苦手な${weak.length}分野だけ解く</button>`);

  function bindActions(exam) {
    $("[data-act=home]").addEventListener("click", () => {
      showNotice("");
      showHome();
      window.scrollTo(0, 0);
    });
    $("[data-act=weak]").addEventListener("click", () => startWeak(exam));
  }

  function startWeak(exam) {
    setting.exam = exam;
    setting.category = "weak";
    startSession();
  }

  const mock = FE.createMock({ app, save, readRecord, showNotice, showHome, startWeak });

  // ---------- キー操作と終了時の保存 ----------

  document.addEventListener("keydown", (e) => {
    if (!session || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    if (e.code === "KeyP") {
      e.preventDefault();
      togglePause();
      return;
    }
    if (session.paused) return;
    const place = FE.placeOfKey(e);
    if (place !== null) {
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
})(window.FE);
