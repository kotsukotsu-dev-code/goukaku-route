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

  FE.questionHtml = (q, order, chosen, isJudged) => `
      <p class="category">科目${q.exam}　${FE.categoryName(q.exam, q.category)}</p>
      <div class="body">${q.question}</div>
      ${q.figure ? `<div><img class="figure" src="${q.figure}" alt="問題の図"></div>` : ""}
      <ol class="choices">${FE.choicesHtml(q, order, chosen, isJudged)}</ol>
      <p class="source">出典：${q.sources.join("、")}${q.modified ? "（一部改変）" : ""}　※選択肢の順番は毎回変わります</p>`;

  FE.explanationHtml = (q, order) => `
      <h2>かみくだき解説</h2>
      ${FE.illustHtml(q.id)}
      ${FE.talkHtml(q.id)}
      <h2>くわしい解説</h2>
      <div class="body">${relabel(q.explanation, order)}</div>
      <h2>関連用語</h2>
      <dl class="terms">${q.terms.map((t) => `<dt>${t.word}</dt><dd>${t.meaning}</dd>`).join("")}</dl>`;

  // 押された数字キーが、画面で何番目の選択肢か（1→0、…、9→8、0→9）。数字キーでなければ null
  FE.placeOfKey = function (e) {
    const digit = /^(?:Digit|Numpad)(\d)$/.exec(e.code);
    return digit ? (Number(digit[1]) + 9) % 10 : null;
  };
})(window.FE);
