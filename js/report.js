// 成績の表示。今回の得点、レーダーチャート（SVG）、分野別の表の HTML を作る。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // 分野名を短く折り返して、グラフを大きく描く。スマホ版は幅に合わせて縦長にする
  const SIZE = {
    pc: { width: 512, height: 440, CX: 256, CY: 222, R: 160, top: -6, line: 18 },
    phone: { width: 350, height: 316, CX: 175, CY: 162, R: 100, top: -10, line: 14 },
  };
  const NAME_PARTS = /(コンピュータ|プロジェクト|サービス|プログラミング|処理の|データ構造と|諸分野への|情報|セキュリティ|アルゴリズムと|ソフトウェア|ユーザー|ビジネス|システム|戦略)(?=.)| /g;
  // 分野の名前を、改行してよい所で分ける
  FE.nameParts = (name) => name.replace(NAME_PARTS, "$1\n").split("\n");
  // 言葉の途中で改行しないまとまり（スマホ版だけ。css/phone.css の .part）
  const parts = (list) => list.map((t) => `<span class="part">${t}</span>`).join("");

  // グラフのまわりは、6文字くらいまでなら1行で入る
  function radarName(name) {
    return name.length <= 6 ? [name] : FE.nameParts(name);
  }

  function radar(axes) {
    const isPhone = FE.view.isPhone();
    const { width, height, CX, CY, R, top: up, line } = SIZE[isPhone ? "phone" : "pc"];
    const point = (i, score) => {
      const t = (Math.PI * 2 * i) / axes.length;
      const r = (R * score) / 1000;
      return [CX + r * Math.sin(t), CY - r * Math.cos(t)];
    };
    const path = (points) => points.map((p) => p.map((v) => v.toFixed(1)).join(",")).join(" ");
    const ring = (score, name) => `<polygon class="${name}" points="${path(axes.map((_, i) => point(i, score)))}"/>`;

    const spokes = axes.map((_, i) => {
      const [x, y] = point(i, 1000);
      return `<line class="grid" data-axis="${i}" x1="${CX}" y1="${CY}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}"/>`;
    }).join("");

    const labels = axes.map((a, i) => {
      // 科目Bの左上と右上は、名前が画面の外へ出ないよう図に近づける
      const isNear = axes.length === 5 && (i === 1 || i === 4);
      const [x, y] = point(i, isNear ? 1070 : 1150);
      const side = Math.abs(x - CX) < 5 ? "middle" : x > CX ? "start" : "end";
      const names = radarName(a.name);
      const isBottom = y > CY + R * 0.8; // 下の角の名前は、図の線に重ならないよう下げる
      const top = y + up - (y < CY ? (names.length - 1) * line : 0) + (isBottom ? 12 : 0);
      const value = a.score !== null ? a.score + "点" : a.n > 0 ? `あと${a.left}問` : "まだ";
      return `<text data-axis="${i}" x="${x.toFixed(1)}" y="${top.toFixed(1)}" text-anchor="${side}">${names[0]}${names.slice(1).map((t) => `<tspan x="${x.toFixed(1)}" dy="${line}">${t}</tspan>`).join("")}<tspan class="value" x="${x.toFixed(1)}" dy="${line}">${value}</tspan></text>`;
    }).join("");

    // 得点がまだ出ない分野は点を打たず、線も通さない（0点と見分けるため）
    const known = axes.map((a, i) => ({ ...a, i })).filter((a) => a.score !== null);
    const dots = known.map((a) => {
      const [x, y] = point(a.i, a.score);
      return `<g class="dot" data-axis="${a.i}"><circle class="hit" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="14"/><circle class="mark" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="5"/><title>${a.name}：${a.score}点（${a.n}問中${a.correct}問正解）</title></g>`;
    }).join("");

    return `<svg class="radar" viewBox="0 0 ${width} ${height}" role="img" aria-label="分野別の得点のレーダーチャート。数値は分野別の表と同じです">
      ${ring(1000, "zone")}${ring(FE.PASS, "below")}${[200, 400, 800, 1000].map((s) => ring(s, "grid")).join("")}${spokes}
      ${known.length > 0 ? `<polygon class="area" points="${path(known.map((a) => point(a.i, a.score)))}"/>` : ""}
      ${ring(FE.PASS, "pass")}
      ${dots}${labels}
    </svg>
    <p class="key"><span class="key-pass"></span><span class="part">合格ライン（600点）</span>　<span class="part">うすい緑が合格の範囲、外側の線が1000点です</span>${isPhone ? '　<span class="part">分野の名前を押すと、下の表へ移ります</span>' : ""}</p>`;
  }

  // now: 今回の結果 [{ category, correct }]。成績だけを見るときは null
  function table(exam, categories, now) {
    const majors = Object.keys(FE.MAJORS);
    const head = `${exam === "A" ? `<th class="major">大分類</th>` : ""}<th>分野</th>${now ? "<th>今回</th>" : ""}<th>直近20問</th><th>得点</th><th>判定</th>`;
    const rows = categories.map((c, i) => {
      const isFirst = i === 0 || categories[i - 1].major !== c.major;
      const major = exam === "A" && isFirst
        ? `<th class="major" scope="rowgroup" rowspan="${categories.filter((x) => x.major === c.major).length}">${FE.MAJORS[c.major]}</th>` : "";
      const mine = now ? now.filter((x) => x.category === c.no) : [];
      const cell = (correct, n) => (n === 0 ? "" : `${correct} / ${n}`);
      return `<tr class="${c.judge}" data-axis="${exam === "A" ? majors.indexOf(String(c.major)) : i}">${major}<td class="name">${FE.view.isPhone() ? parts(FE.nameParts(c.name)) : c.name}${exam === "B" && !now && !FE.view.isPhone() ? `<small class="covers">${COVERS[c.no]}</small>${meterHtml(c.score || 0)}` : ""}</td>
        ${now ? `<td class="num">${cell(mine.filter((x) => x.correct).length, mine.length)}</td>` : ""}
        <td class="num">${cell(c.correct, c.n)}</td>
        <td class="num">${c.score === null ? "" : c.score}</td>
        <td class="judge">${FE.JUDGE[c.judge]}${c.judge === "few" ? `<small>あと${c.left}問</small>` : ""}</td></tr>`;
    }).join("");
    return `<table class="fields${now ? " with-now" : ""}"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table>`;
  }

  // 問題数が少ない回は、1問の差で得点が大きく動く。実力を見誤らないよう、正解の数だけを出す
  const ENOUGH = 10;

  function scoreHtml({ title, correct, n }) {
    if (n < ENOUGH) {
      return `<div>
            <p>${title}</p>
            <p class="points few"><strong class="num">${n}</strong>問中 <strong class="num">${correct}</strong>問正解</p>
            <p class="note">得点と合格ラインの目安は、${ENOUGH}問以上解いた回に出ます。</p>
          </div>`;
    }
    const score = FE.scoreOf(correct, n);
    const passed = score >= FE.PASS;
    return `<div>
            <p>${title}</p>
            <p class="points"><strong class="num">${score}</strong>点
              <span class="${passed ? "right" : "yet"}">${passed ? "○ 合格ライン到達" : `合格ラインまで、あと${FE.PASS - score}点`}</span></p>
            ${meterHtml(score)}
            ${SCALE}
          </div>`;
  }

  // scores は得点の並び [{ title, correct, n }]。科目Aと科目Bを続けて解いたときは2つになる。facts は [項目名, 値] の並び
  FE.resultHtml = function (scores, facts) {
    const sum = (key) => scores.reduce((s, x) => s + x[key], 0);
    const chip = scores.some((x) => x.n >= ENOUGH)
      ? FE.chipResult(FE.scoreOf(sum("correct"), sum("n"))) : FE.chipFewResult(sum("correct"), sum("n"));
    return `<section class="panel result">
        ${FE.chipSvg(chip.mood)}
        <div class="score">
          <div class="scores${scores.length > 1 ? " two" : ""}">${scores.map(scoreHtml).join("")}</div>
          <p>${chip.text}</p>
        </div>
        <dl class="stats">${facts.map(([name, value]) => `<div><dt>${name}</dt><dd class="num">${value}</dd></div>`).join("")}</dl>
      </section>`;
  };

  // 問題ごとの○×。results は { correct, chosen, unsure } の並び。番号を押したときの動きは、呼ぶ側で付ける
  FE.eachHtml = function (results) {
    const stateOf = (r) => (r.chosen === null ? ["－", "empty", "答えなかった"] : !r.correct ? ["×", "wrong", "不正解"]
      : r.unsure ? ["△", "unsure", "正解（自信なし）"] : ["○", "right", "正解"]);
    const isUnsure = results.some((r) => r.unsure);
    const isEmpty = results.some((r) => r.chosen === null);
    return `<section class="panel each">
          <h2>問題ごとの結果</h2>
          <div class="numbers">${results.map((r, i) => {
            const [mark, state, name] = stateOf(r);
            return `<button type="button" data-index="${i}" class="${state}" aria-label="問${i + 1}　${name}">${i + 1}<b>${mark}</b></button>`;
          }).join("")}</div>
          <p class="note">番号を押すと、その問題の解説が開きます。${parts(["○ 正解　", "× 不正解　", isUnsure ? "△ 自信なしの正解　" : "", isEmpty ? "－ 答えなかった" : ""])}</p>
        </section>`;
  };

  // 見直す問題（間違えた・答えなかった・自信なし）と、ボタンの言葉。なければ全部を見る
  FE.toReview = function (results) {
    const list = results.filter((r) => !r.correct || r.unsure);
    const name = list.length === 0 ? "解説を見る" : list.some((r) => r.unsure) ? `${list.length}問を見直す` : `間違えた${list.length}問を見直す`;
    return { list: list.length > 0 ? list : results, name };
  };

  // 科目Bの分野の中身（試験要綱の例から）。分野が5つだけなので、表の空いた所に書く。PC版の成績の画面だけ
  const COVERS = {
    1: "プログラムの読み取り、処理の流れ、誤りの見つけ方",
    2: "変数、配列、条件による分岐、繰返し、関数",
    3: "再帰、スタック、木構造、連結リスト、整列",
    4: "数理・データサイエンス・AIなどを題材にした問題",
    5: "マルウェア対策、バックアップ、ログの監視、アクセス管理",
  };

  const meterHtml = (score) => `<div class="meter" aria-hidden="true"><i style="width:${score / 10}%"></i><b></b></div>`;
  const SCALE = `<p class="scale" aria-hidden="true"><span>0</span><span>合格ライン 600</span><span>1000</span></p>`;

  FE.reportHtml = function (exam, stats, now) {
    const { total } = stats;
    const verdict = total.n === 0 ? "まだ解いていません"
      : total.left > 0 ? `あと${total.left}問解くと、合格ラインに届いているかを判定します`
      : total.score >= FE.PASS ? "○ 合格ライン到達" : `合格ラインまで、あと${FE.PASS - total.score}点`;
    // 結果の画面には、上にチップがいるので出さない
    const chip = now ? "" : FE.chipSvg(total.left > 0 ? "normal" : total.score >= FE.PASS ? "happy" : "cheer");
    return `<div class="report report-${exam}">
      <section class="panel">
        ${chip}
        <h2>科目${exam}のこれまでの成績</h2>
        <p class="total"><strong class="num">${total.n < ENOUGH ? "－" : total.score}</strong>点 <span>${verdict}</span></p>
        ${now ? "" : `<div class="toline">${meterHtml(total.n < ENOUGH ? 0 : total.score)}${SCALE}</div>`}
        ${radar(stats.axes)}
        <p class="note">分野ごとに直近20問の正答率を1000点に換算した目安です。本番は問題ごとの配点がない別の採点方式なので、同じ点にはなりません。</p>
      </section>
      <section class="panel">
        <h2>分野別の成績</h2>
        ${table(exam, stats.categories, now)}
        <p class="note">▲ 苦手は60%未満、◎ 得意は80%以上です。得点と判定は、5問以上解いた分野に出ます。「自信なし」の正解は、得意の判定には数えません。</p>
      </section>
    </div>`;
  };
})(window.FE);
