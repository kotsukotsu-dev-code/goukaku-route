// 問題・選択肢・解説の HTML。ふだんの学習と模試で共通に使う。
//
// 選択肢は出すたびに並べ替える。order[画面での位置] = 問題データでの番号。
// 記録には問題データでの番号を残すので、並べ方が変わっても記録は変わらない。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  FE.LABELS = ["ア", "イ", "ウ", "エ", "オ", "カ", "キ", "ク", "ケ", "コ"];

  FE.shuffledOrder = function (n) {
    const order = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
  };

  // 解説の [[ア]] は「問題データで1番目の選択肢」のこと。画面での記号に直す
  const relabel = (html, order) =>
    html.replace(/\[\[(.)\]\]/g, (_, label) => FE.LABELS[order.indexOf(FE.LABELS.indexOf(label))]);

  // 正解の、画面での記号
  FE.answerLabel = (q, order) => FE.LABELS[order.indexOf(q.answer)];

  // chosen: 選んだ選択肢の、問題データでの番号（まだなら null）。isJudged: 正誤と誤答理由も出すか
  FE.choicesHtml = function (q, order, chosen, isJudged) {
    return order.map((id, place) => {
      const label = `<span class="label">${FE.LABELS[place]}</span>`;
      const text = q.choices[id];
      const isChosen = id === chosen;
      if (!isJudged) {
        return `<li><button type="button" class="choice" data-place="${place}" aria-pressed="${isChosen}">${label}<span class="text">${text}</span><kbd>${(place + 1) % 10}</kbd></button></li>`;
      }
      const isAnswer = id === q.answer;
      const state = isAnswer ? " right" : isChosen ? " wrong" : "";
      const mark = [isAnswer ? "○ 正解" : "", isChosen ? (isAnswer ? "あなたの答え" : "× あなたの答え") : ""].filter(Boolean).join("・");
      return `<li><div class="choice${state}">${label}<span class="text">${text}
        ${isAnswer ? "" : `<span class="reason">${relabel(q.wrongReasons[id], order)}</span>`}</span>
        ${mark ? `<span class="mark">${mark}</span>` : ""}</div></li>`;
    }).join("");
  };

  // 科目Bは、解く間だけ選択肢を問題から離して置く（プログラムと選択肢を一度に見られるようにするため）。
  // PC版は右側に並べ、スマホ版は画面の下から引き出す（開け閉めは js/view.js）
  FE.isSplit = (q) => q.exam === "B";
  // 全角12文字分までの短い選択肢なら、引き出しの中で2列に並べる
  const isShort = (html) => html.replace(/<[^>]+>/g, "").replace(/&\w+;/g, " ").replace(/[^\x20-\x7e]/g, "xx").length <= 14 && !html.includes("<img");
  FE.picksHtml = function (q, order, chosen) {
    const choices = FE.choicesHtml(q, order, chosen, false);
    if (!FE.view.isPhone()) return `<h2>答えを選ぶ</h2><ol class="choices">${choices}</ol>`;
    return `<div class="drawer">
        <div class="drawer-list" id="picks" hidden>
          <p class="swipe" hidden>↑ 上下に動かせます ↓</p>
          <ol class="choices${q.choices.every(isShort) ? " pair" : ""}">${choices}</ol>
        </div>
        <button type="button" data-act="drawer" aria-expanded="false" aria-controls="picks">答えを選ぶ</button>
      </div>`;
  };

  FE.questionHtml = (q, order, chosen, isJudged) => `
      <p class="category">科目${q.exam}　${FE.categoryName(q.exam, q.category)}</p>
      <div class="body">${q.question}</div>
      ${q.figure ? `<div><img class="figure" src="${q.figure}" alt="問題の図"></div>` : ""}
      ${FE.isSplit(q) && !isJudged ? "" : `<ol class="choices">${FE.choicesHtml(q, order, chosen, isJudged)}</ol>`}
      <p class="source">出典：${q.sources.join("、")}${q.modified ? "（一部改変）" : ""}　※選択肢の順番は毎回変わります</p>`;

  // 解説の1文目は答えの理由なので、「結論」として大きく見せる。
  // 1文目がタグや「」の途中で終わるときは、段落を丸ごと結論にする
  function withLead(html) {
    const whole = /^<p>([\s\S]*?)<\/p>/.exec(html);
    if (!whole) return html;
    const first = /^[^。]*。/.exec(whole[1])?.[0] ?? whole[1];
    const count = (pattern) => (first.match(pattern) || []).length;
    const isCut = count(/<\w/g) !== count(/<\//g) || count(/[「（]/g) !== count(/[」）]/g);
    const lead = isCut ? whole[1] : first;
    const rest = whole[1].slice(lead.length).trim();
    return `<p class="lead">${lead}</p>${rest ? `<p>${rest}</p>` : ""}${html.slice(whole[0].length)}`;
  }

  FE.explanationHtml = (q, order) => `
      <div class="explain-head"><h2>解説</h2>${FE.talkHtml(q.id)}</div>
      ${FE.illustHtml(q.id)}
      <div class="body sheet-card">${withLead(relabel(q.explanation, order))}</div>
      ${FE.calcHtml(q.id)}
      <section class="sheet-card"><h2>関連用語</h2>
        <dl class="terms">${q.terms.map((t) => `<div><dt>${t.word}</dt><dd>${t.meaning}</dd></div>`).join("")}</dl></section>`;

  // 正解したときに出す「自信なし」のボタン。押すと復習に回す
  const unsureLabel = (isOn) => (isOn ? "✓ 復習に回します" : "自信なし（復習に回す）");
  FE.unsureHtml = (isOn) => `<button type="button" class="unsure" data-act="unsure" aria-pressed="${isOn}"><span>${unsureLabel(isOn)}</span> <kbd>R</kbd></button>`;
  // item は { unsure }。押すたびに切り替え、change で記録する
  FE.bindUnsure = function (box, item, change) {
    box.querySelector("[data-act=unsure]")?.addEventListener("click", (e) => {
      const button = e.currentTarget;
      item.unsure = !item.unsure;
      change(item.unsure);
      button.setAttribute("aria-pressed", item.unsure);
      button.querySelector("span").textContent = unsureLabel(item.unsure);
      if (e.detail > 0) button.blur(); // マウスで押したあとも、Enter で次の問題へ進めるようにする
    });
  };
  document.addEventListener("keydown", (e) => {
    if (e.code !== "KeyR" || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    const button = document.querySelector("[data-act=unsure]");
    if (!button || button.closest("[inert]")) return;
    e.preventDefault();
    button.click();
  });

  // 判定と、次へ進むボタン。moves は進むボタンの HTML
  // スマホ版は画面の下に固定するので、解説へ移るボタンを足し、「自信なし」は解説の上に置く
  FE.judgedHtml = function (q, order, { chosen, correct, unsure }, moves) {
    const isPhone = FE.view.isPhone();
    const button = correct ? FE.unsureHtml(Boolean(unsure)) : "";
    return `<div class="judged">
        <p class="verdict ${correct ? "right" : "wrong"}">${correct ? "○ 正解" : chosen === null ? "－ 答えなかった問題" : "× 不正解"}
          <span>答えは「${FE.answerLabel(q, order)}」</span></p>
        ${isPhone ? `<button type="button" data-act="jump">解説へ</button>` : ""}
        ${moves}${isPhone ? "" : button}
      </div>${isPhone ? button : ""}`;
  };

  // 押された数字キーが、画面で何番目の選択肢か（1→0、…、9→8、0→9）。数字キーでなければ null
  FE.placeOfKey = function (e) {
    const digit = /^(?:Digit|Numpad)(\d)$/.exec(e.code);
    return digit ? (Number(digit[1]) + 9) % 10 : null;
  };
})(window.FE);
