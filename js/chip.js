// 案内役の「チップ」。首に IC チップを下げた黒白のねこを SVG で描き、せりふを選ぶ。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const HEAD = "M13 58C13 46 17.4 31 19.2 17.6C20 11.6 24.6 10.2 28.6 13.4L40.6 22.9Q43.2 24.9 46.4 24.3Q49.6 23.7 53 23.7T59.6 24.3Q62.8 24.9 65.4 22.9L77.4 13.4C81.4 10.2 86 11.6 86.8 17.6C88.6 31 93 46 93 58C93 77 76 86.5 53 86.5C30 86.5 13 77 13 58Z";
  const BLAZE = "M53 33.5C53.6 45 55.8 53.5 60.6 60C64.6 65.5 70.5 67.2 75.8 67.8C81.5 68.5 82 73.5 78.5 77C73.5 81.5 63.5 83.2 53 83.2C42.5 83.2 32.5 81.5 27.5 77C24 73.5 24.5 68.5 30.2 67.8C35.5 67.2 41.4 65.5 45.4 60C50.2 53.5 52.4 45 53 33.5Z";
  const BODY = "M38 76C29 85 23.5 97 23.5 106Q23.5 114.5 32.5 114.5H73.5Q82.5 114.5 82.5 106C82.5 97 77 85 68 76Z";
  const ARM = "M33 103C21 99 13.5 90 13 77";

  // しっぽは、盤面と同じ「配線と端子」。ふだんは低く、端子は空いている。うれしいときは高く上げ、端子に電気が通る
  const TAILS = {
    low: { wire: "M68 107.5H90L101.5 96V87", x: 101.5, y: 78 },
    high: { wire: "M68 107.5H94.5L108.5 93.5V52", x: 108.5, y: 43 },
  };

  // 開いた目は、せりふのある右側を見る
  const openEye = (x) => `<ellipse class="iris" cx="${x}" cy="56.5" rx="8.8" ry="10.2"/><ellipse class="fur" cx="${x + 0.6}" cy="57" rx="6" ry="8.2"/>
        <g class="white"><circle cx="${x + 2.8}" cy="53" r="2.8"/><circle cx="${x - 1.8}" cy="61.2" r="1.3"/></g>`;
  const shutEye = (x) => `<path class="shut" d="M${x - 7.6} 59.2q7.6-11.4 15.2 0"/>`;
  const frontPaw = (x) => `<ellipse cx="${x}" cy="107.6" rx="8.4" ry="5.5"/>`;

  // normal: ふだん、happy: うれしい、cheer: 応援（前足を上げる）、hello: あいさつ（笑って前足を上げる）
  FE.chipSvg = function (mood) {
    const isSmiling = mood === "happy" || mood === "hello";
    const isWaving = mood === "cheer" || mood === "hello";
    const tail = TAILS[mood === "normal" ? "low" : "high"];
    const eye = isSmiling ? shutEye : openEye;
    const tilt = isWaving ? ` transform="rotate(5 53 86)"` : "";
    const terminal = `<circle cx="${tail.x}" cy="${tail.y}" r="7.5"/>`;
    // edge は、盤面の上でも形が見えるようにする白いふち。盤面のコマ（normal）にだけ出す
    return `<svg class="chip" viewBox="0 0 120 120" aria-hidden="true">
      <g class="edge"><path class="wire" d="${tail.wire}"/>${terminal}<path d="${BODY}"/><path d="${HEAD}"/></g>
      <g class="tail${mood === "normal" ? "" : " lit"}"><path class="wire" d="${tail.wire}"/>${terminal}</g>
      <path class="fur" d="${BODY}"/>
      <g class="paw">${isWaving ? "" : frontPaw(43.8)}${frontPaw(62.2)}</g>
      <path class="collar" d="M37 78H69C67.5 88 62 95 53 95S38.5 88 37 78Z"/>
      <g class="charm"><rect x="47.5" y="91.5" width="11" height="10" rx="2.2"/><path d="M45.6 94.2h14.8M45.6 98.8h14.8"/><rect class="core" x="50.4" y="94" width="5.2" height="5" rx="1"/></g>
      <g${tilt}>
        <path class="fur" d="${HEAD}"/>
        <path class="ear" d="M23.8 21.5L22.2 34.5L33 28.3ZM82.2 21.5L83.8 34.5L73 28.3Z"/>
        <path class="white" d="${BLAZE}"/>
        ${eye(33.5)}${eye(72.5)}
        <g class="skin">${isWaving ? "" : `<ellipse cx="23.8" cy="71.5" rx="5" ry="3.3"/>`}<ellipse cx="82.2" cy="71.5" rx="5" ry="3.3"/></g>
        <path class="nose" d="M50.5 65.8h5l-2.5 2.9z"/>
        ${mood === "normal" ? `<path class="mouth" d="M44.6 72q4.3 4.4 8.4 0q4.1 4.4 8.4 0"/>`
          : `<path class="mouth open" d="M44.5 71.8q4.4 2.4 8.5 0q4.1 2.4 8.5 0q-0.6 8.9-8.5 8.9t-8.5-8.9z"/><path class="skin" d="M48.7 77.6q4.3-3.3 8.6 0q-1.6 2.1-4.3 2.1t-4.3-2.1z"/>`}
      </g>
      ${isWaving ? `<path class="arm" d="${ARM}"/><g class="paw"><circle cx="13" cy="69.5" r="9.8"/></g>
      <g class="skin"><ellipse cx="13" cy="72.5" rx="3.9" ry="3.1"/><circle cx="7.7" cy="67.5" r="1.8"/><circle cx="13" cy="65.1" r="1.8"/><circle cx="18.3" cy="67.5" r="1.8"/></g>` : ""}
    </svg>`;
  };

  // 開始画面のせりふ。上にあるものほど優先する
  FE.chipGreeting = function ({ goals, answers, weak, backupDue, isAtRisk, now, daysLeft, mock }) {
    if (mock) return { mood: "cheer", text: `科目${mock.exam}の模試が途中です。下の「模試の続き」を押すと、止めたところから始められます。` };
    if (answers.length === 0) {
      return { mood: "hello", text: `はじめまして、案内役のチップです。基板のマスが、1つずつ試験の分野になっています。まずは${goals[0].goal === null ? "10問、いっしょに解いて" : "今日の目標から、始めて"}みませんか？` };
    }
    if (daysLeft === 0) return { mood: "hello", text: "今日が本番ですね。ここまでの積み重ねが力になります。いってらっしゃい！" };
    if (daysLeft !== null && daysLeft <= 7) {
      return { mood: "cheer", text: `いよいよ本番まであと${daysLeft}日です。新しい問題より、間違えた問題の「復習」がおすすめです。` };
    }
    const away = FE.daysBetween(answers[answers.length - 1][3], now);
    if (away >= 3) {
      return { mood: "hello", text: `${away}日ぶりですね。おかえりなさい！ 今日は10問だけでも十分です。` };
    }
    if (backupDue) {
      return { mood: "cheer", text: "学習記録のバックアップがまだのようです。下の「ファイルに書き出す」を押しておくと安心です。" };
    }
    const today = answers.filter((a) => FE.daysBetween(a[3], now) === 0).length;
    const done = today > 0 ? `今日はもう${today}問解きましたね。` : "";
    if (today > 0 && goals[0].goal !== null) {
      const rest = goals.filter((g) => g.done < g.goal);
      if (rest.length === 0) return { mood: "happy", text: `${done}今日の目標は、科目Aも科目Bも達成です！` };
      if (rest.length === 1) return { mood: "cheer", text: `科目${rest[0].exam === "A" ? "B" : "A"}は、今日の目標を達成しました！ 次は科目${rest[0].exam}を、あと${rest[0].goal - rest[0].done}問解いてみませんか？` };
    }
    if (weak.length > 0) {
      const worst = weak.reduce((x, y) => (y.score < x.score ? y : x));
      return { mood: "cheer", text: `${done}いま伸びしろが大きいのは「${worst.name}」です。「苦手」を選ぶと、まとめて練習できます。` };
    }
    if (today > 0) return { mood: "happy", text: `${done}その調子です！` };
    if (isAtRisk) return { mood: "normal", text: "学習記録を消えにくくする方法があります。画面の下のほうの案内を見てくださいね。" };
    return { mood: "normal", text: "今日はどのマスに進みますか？ 迷ったら「すべての分野」がおすすめです。" };
  };

  // 結果画面のせりふ
  FE.chipResult = function (score) {
    if (score >= 800) return { mood: "happy", text: "すばらしい！ 合格ラインを大きく超えました。" };
    if (score >= FE.PASS) return { mood: "happy", text: "合格ラインに届きました！ この調子で続けましょう。" };
    if (score >= 400) return { mood: "cheer", text: "あと少しです。間違えた問題は、またあとで出しますね。" };
    return { mood: "cheer", text: "今間違えた分だけ、本番で取れる点が増えます。解説を読んだら、もう前に進んでいますよ。" };
  };

  // 問題数が少ない回のせりふ。合格ラインの話はしない
  FE.chipFewResult = function (correct, n) {
    if (correct === n) return { mood: "happy", text: "全問正解です！ この調子で続けましょう。" };
    return { mood: "cheer", text: "間違えた問題は、またあとで出しますね。解説を読んだら、もう前に進んでいますよ。" };
  };

  // 豆知識。問題データの「関連用語」から1つ選ぶ
  FE.chipTrivia = function () {
    const q = FE.questions[Math.floor(Math.random() * FE.questions.length)];
    const t = q.terms[Math.floor(Math.random() * q.terms.length)];
    return `<strong>${t.word}</strong><br>${t.meaning}`;
  };
})(window.FE);
