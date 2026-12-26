// 案内役の「チップ」。首に IC チップを下げた黒白のねこを SVG で描き、せりふを選ぶ。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // 左右対称の形は、x=53 を中心にしてある
  const HEAD = "M53 23.2C59.6 23.2 65.4 24.2 70 26.2C73 27.5 74.8 25.8 76.8 23.4C79 20.6 81.4 17.8 83.8 15.6C86.8 12.9 90.2 14.2 90.8 18C91.7 24 92.8 30.4 94.2 37.2C95.6 43.6 96.4 48.2 96.4 53.4C96.4 71.6 79 81.4 53 81.4C27 81.4 9.6 71.6 9.6 53.4C9.6 48.2 10.4 43.6 11.8 37.2C13.2 30.4 14.3 24 15.2 18C15.8 14.2 19.2 12.9 22.2 15.6C24.6 17.8 27 20.6 29.2 23.4C31.2 25.8 33 27.5 36 26.2C40.6 24.2 46.4 23.2 53 23.2Z";
  const FACE = "M53 34.6C55.2 34.6 55.9 36.8 56.3 40.2C57.2 48 59.8 53.8 65.4 57.2C71.8 61 75.4 63.8 75.4 68.2C75.4 74.8 66 78.2 53 78.2C40 78.2 30.6 74.8 30.6 68.2C30.6 63.8 34.2 61 40.6 57.2C46.2 53.8 48.8 48 49.7 40.2C50.1 36.8 50.8 34.6 53 34.6Z";
  const EARS = "M21 21C23.4 23.2 25.6 26 27.4 28.6Q28.2 29.8 26.8 30.4C23.8 31.8 21 33.6 18.6 35.6Q17.2 36.6 17.4 35C17.8 30.6 18.3 26.2 18.9 22Q19.3 19.5 21 21ZM85 21C82.6 23.2 80.4 26 78.6 28.6Q77.8 29.8 79.2 30.4C82.2 31.8 85 33.6 87.4 35.6Q88.8 36.6 88.6 35C88.2 30.6 87.7 26.2 87.1 22Q86.7 19.5 85 21Z";
  const BODY = "M53 72C59 72 64 73 67.5 76C74.6 83 79 93 79 102.5C79 110.4 74.6 114.5 67.6 114.5C62 114.5 58 114.5 53 114.5C48 114.5 44 114.5 38.4 114.5C31.4 114.5 27 110.4 27 102.5C27 93 31.4 83 38.5 76C42 73 47 72 53 72Z";
  const BIB = "M53 84C57 84 61.6 83.4 65 82C65 90 60.6 98.8 53 103C45.4 98.8 41 90 41 82C44.4 83.4 49 84 53 84Z";
  const ARM = "M37 99C24.5 97.5 14.5 89.5 11.8 75";

  // しっぽは、盤面と同じ「配線と端子」。ふだんは低く、端子は空いている。うれしいときは高く上げ、端子に電気が通る
  const TAILS = {
    low: { wire: "M70 109H88.5Q91 109 92.8 107.2L99.7 100.3Q101.5 98.5 101.5 96V88", x: 101.5, y: 80 },
    high: { wire: "M70 109H93.5Q96 109 97.8 107.2L106.2 98.8Q108 97 108 94.5V56", x: 108, y: 48 },
  };

  // 開いた目は、せりふのある右側を見る
  const openEye = (x) => `<ellipse class="iris" cx="${x}" cy="53" rx="9" ry="10"/><ellipse class="pupil" cx="${x + 0.6}" cy="52" rx="6.9" ry="8.2"/>
        <g class="white"><circle cx="${x + 3.2}" cy="48.6" r="2.9"/><circle cx="${x - 1.8}" cy="56.4" r="1.3"/></g>`;
  const shutEye = (x) => `<path class="shut" d="M${x - 7.6} 55.8Q${x} 45.4 ${x + 7.6} 55.8"/>`;
  // そろえた前足。先だけ白い靴下をはいている
  const frontPaw = (x) => `<path class="white" d="M${x - 7} 110.4C${x - 7} 106.6 ${x - 4} 104.6 ${x} 104.6S${x + 7} 106.6 ${x + 7} 110.4Q${x + 7} 114.5 ${x + 3} 114.5H${x - 3}Q${x - 7} 114.5 ${x - 7} 110.4Z"/><path class="toe" d="M${x - 2.2} 110.6v2.4M${x + 2.2} 110.6v2.4"/>`;

  // normal: ふだん、happy: うれしい、cheer: 応援（前足を上げる）、hello: あいさつ（笑って前足を上げる）
  FE.chipSvg = function (mood) {
    const isSmiling = mood === "happy" || mood === "hello";
    const isWaving = mood === "cheer" || mood === "hello";
    const isLit = mood !== "normal";
    const tail = TAILS[isLit ? "high" : "low"];
    const eye = isSmiling ? shutEye : openEye;
    const tilt = isWaving ? ` transform="rotate(4 53 80)"` : "";
    const terminal = `<circle cx="${tail.x}" cy="${tail.y}" r="6.6"/>`;
    // edge は、盤面の上でも形が見えるようにする白いふち。盤面のコマ（normal）にだけ出す
    return `<svg class="chip" viewBox="0 0 120 120" aria-hidden="true">
      <g class="edge"><path class="wire" d="${tail.wire}"/>${terminal}<path d="${BODY}"/><path d="${HEAD}"/></g>
      <g class="tail${isLit ? " lit" : ""}">${isLit ? `<circle class="glow" cx="${tail.x}" cy="${tail.y}" r="11"/>` : ""}<path class="wire" d="${tail.wire}"/>${terminal}</g>
      <path class="body" d="${BODY}"/>
      <path class="white" d="${BIB}"/>
      ${isWaving ? "" : frontPaw(45)}${frontPaw(61)}
      <path class="collar" d="M36 77.6Q53 90 70 77.6"/>
      <g class="charm"><path d="M45.8 90.4h14.4M45.8 94.6h14.4"/><rect x="47.8" y="87" width="10.4" height="11" rx="2.4"/><rect class="core" x="50.6" y="90" width="4.8" height="5" rx="1"/></g>
      <g${tilt}>
        <path class="fur" d="${HEAD}"/>
        <path class="ear" d="${EARS}"/>
        <path class="white" d="${FACE}"/>
        ${eye(32)}${eye(74)}
        <g class="blush"><ellipse cx="36.4" cy="68.6" rx="3" ry="1.9"/><ellipse cx="69.6" cy="68.6" rx="3" ry="1.9"/></g>
        <path class="nose" d="M50.9 61.6h4.2q1.5 0 .6 1.2l-1.7 2q-1 1.1-2 0l-1.7-2q-.9-1.2.6-1.2z"/>
        ${isLit ? `<path class="mouth open" d="M45.6 67.6Q49.8 69.8 53 67.4Q56.2 69.8 60.4 67.6C60.4 72.4 57.4 75.4 53 75.4S45.6 72.4 45.6 67.6Z"/><path class="tongue" d="M48.9 73.6Q53 69.9 57.1 73.6Q55.4 75.4 53 75.4T48.9 73.6Z"/>`
          : `<path class="mouth" d="M46.4 67.8Q49.8 71.6 53 68Q56.2 71.6 59.6 67.8"/>`}
      </g>
      ${isWaving ? `<path class="arm" d="${ARM}"/><circle class="mitten" cx="11.6" cy="68.4" r="9.4"/>
      <g class="bean"><ellipse cx="11.6" cy="71.4" rx="3.9" ry="3"/><circle cx="6.4" cy="66.8" r="1.7"/><circle cx="11.6" cy="64.2" r="1.7"/><circle cx="16.8" cy="66.8" r="1.7"/></g>` : ""}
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
    if (goals[0].goal === null) return { mood: "normal", text: "今日はどのマスに進みますか？ 迷ったら「すべての分野」がおすすめです。" };
    return { mood: "normal", text: `今日の目標は、${goals.map((g) => `科目${g.exam} ${g.goal}問`).join("と")}です。「学習を始める」を押すと、続けて出します。` };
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
