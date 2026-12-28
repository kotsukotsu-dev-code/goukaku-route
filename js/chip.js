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
  // 上げた前足の先。ほかの前足と同じ、白い靴下。白い枠の上でも形が見えるよう、毛の色で細くふちを取る
  const MITTEN = "M1.8 68.4a9.8 9.8 0 0 1 19.6 0c0 3.8-1.7 5.8-1.9 8.8q-.1 2-2 2.6l-8 2.5q-2.2.6-3-1.6C5 77 1.8 73.6 1.8 68.4Z";

  // しっぽは、盤面と同じ「配線と端子」。ふだんは低く、端子は空いている。うれしいときは高く上げ、端子に電気が通る
  const TAILS = {
    low: { wire: "M70 109H88.5Q91 109 92.8 107.2L99.7 100.3Q101.5 98.5 101.5 96V88", x: 101.5, y: 80 },
    high: { wire: "M70 109H93.5Q96 109 97.8 107.2L106.2 98.8Q108 97 108 94.5V56", x: 108, y: 48 },
  };

  // 開いた目は、せりふのある右側を見る
  const openEye = (x) => `<g class="eye"><ellipse class="iris" cx="${x}" cy="53" rx="9" ry="10"/><g class="gaze"><ellipse class="pupil" cx="${x + 0.6}" cy="52" rx="6.9" ry="8.2"/>
        <g class="white"><circle cx="${x + 3.2}" cy="48.6" r="2.9"/><circle cx="${x - 1.8}" cy="56.4" r="1.3"/></g></g></g>`;
  const shutEye = (x) => `<path class="shut" d="M${x - 7.6} 55.8Q${x} 45.4 ${x + 7.6} 55.8"/>`;
  // そろえた前足。先だけ白い靴下をはいている
  const frontPaw = (x) => `<path class="white" d="M${x - 7} 110.4C${x - 7} 106.6 ${x - 4} 104.6 ${x} 104.6S${x + 7} 106.6 ${x + 7} 110.4Q${x + 7} 114.5 ${x + 3} 114.5H${x - 3}Q${x - 7} 114.5 ${x - 7} 110.4Z"/><path class="toe" d="M${x - 2.2} 110.6v2.4M${x + 2.2} 110.6v2.4"/>`;

  // 着せ替え（もらえる日数や名前は reward.js）。首のものは首輪と入れかえ、顔と頭のものは頭と一緒に傾く
  const WEAR_ART = {
    blue: `<path class="collar blue" d="M36 77.6Q53 90 70 77.6"/>`,
    scarf: `<path class="red" d="M33.6 75.4Q53 90.6 72.4 75.4Q74.4 80.6 70.6 84.6Q64.6 98 53 105.4Q41.4 98 35.4 84.6Q31.6 80.6 33.6 75.4Z"/><path class="fold" d="M35.6 83.4Q53 97 70.4 83.4"/>`,
    round: `<g class="round"><circle cx="32" cy="53" r="13.2"/><circle cx="74" cy="53" r="13.2"/><path d="M45.2 51.4Q53 47.4 60.8 51.4M18.8 51L12.4 48.4M87.2 51L93.6 48.4"/></g>`,
    shades: `<path class="bar" d="M12 47.4L18 48.6M94 47.4L88 48.6M46.4 49.6Q53 46.6 59.6 49.6"/><path class="lens" d="M20.4 43.6H43.6Q47.4 43.6 47.2 47.4C46.8 58.4 40.6 64.4 32.4 64.4S17.2 58.4 16.8 47.4Q16.6 43.6 20.4 43.6ZM62.4 43.6H85.6Q89.4 43.6 89.2 47.4C88.8 58.4 81.8 64.4 73.6 64.4S59.2 58.4 58.8 47.4Q58.6 43.6 62.4 43.6Z"/><path class="glare" d="M23 57L32 47.4M65 57L74 47.4"/>`,
    beret: `<path class="red" d="M28.6 26.4C23.6 15.4 37.4 6.6 54 7.4C71.6 8.2 81.6 17.4 77.4 26.4Q76.4 28.6 73.8 27.8C60 23.6 46 23.6 32.2 27.8Q29.6 28.6 28.6 26.4Z"/><path class="stalk" d="M56 8L58.4 3.2"/>`,
    phones: `<path class="band" d="M11.6 46C10.6 6.6 95.4 6.6 94.4 46"/><rect class="cup" x="3.4" y="41" width="13" height="24" rx="6"/><rect class="cup" x="89.6" y="41" width="13" height="24" rx="6"/>`,
    scholar: `<path class="cap" d="M36.6 17V29.4Q53 34.6 69.4 29.4V17Z"/><path class="board-top" d="M53 3.6L85.6 14.6L53 25.6L20.4 14.6Z"/><path class="tassel" d="M53 14.6L77.6 18.4V27"/><circle class="gold" cx="77.6" cy="28.6" r="2.8"/>`,
    crown: `<path class="gold" d="M35.4 28.4L31.4 9.4Q31 7 33 8.4L42.6 16L51.6 3.8Q53 2 54.4 3.8L63.4 16L73 8.4Q75 7 74.6 9.4L70.6 28.4Q53 33.6 35.4 28.4Z"/><g class="gem"><circle cx="41.6" cy="24.2" r="2.1"/><circle cx="53" cy="25.4" r="2.7"/><circle cx="64.4" cy="24.2" r="2.1"/></g>`,
  };

  // normal: ふだん、happy: うれしい、cheer: 応援（前足を上げる）、hello: あいさつ（笑って前足を上げる）
  // wear は着けているもの { neck, face, head }。渡さなければ、カレンダーの画面で選んだものになる
  FE.chipSvg = function (mood, wear = FE.wearing()) {
    const art = (slot) => WEAR_ART[wear[slot]] || "";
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
      ${art("neck") || `<path class="collar" d="M36 77.6Q53 90 70 77.6"/>`}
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
        ${art("face")}${art("head")}
      </g>
      ${isWaving ? `<g class="wave"><path class="arm" d="${ARM}"/><path class="mitten" d="${MITTEN}"/>
      <g class="bean"><ellipse cx="11.6" cy="71.2" rx="3.7" ry="2.8"/><circle cx="6.8" cy="66.8" r="1.6"/><circle cx="11.6" cy="64.4" r="1.6"/><circle cx="16.4" cy="66.8" r="1.6"/></g></g>` : ""}
    </svg>`;
  };

  // 開始画面のせりふ。上にあるものほど優先する
  FE.chipGreeting = function ({ goals, answers, weak, backupDue, isAtRisk, now, daysLeft, mock, fresh, met, reviews }) {
    if (mock) return { mood: "cheer", text: `科目${mock.exam}の模試が、続きを待っていますよ！ 下の「模試の続き」を押すと、止めたところから始められます。` };
    if (answers.length === 0) {
      return { mood: "hello", text: `はじめまして、案内役のチップです。基板のマスが、1つずつ試験の分野になっています。まずは${goals[0].goal === null ? "10問、いっしょに解いて" : "今日の目標から、始めて"}みませんか？` };
    }
    if (daysLeft === 0) return { mood: "hello", text: "いよいよ今日が本番ですね！ ここまでの積み重ねが力になります。いってらっしゃい！" };
    if (daysLeft !== null && daysLeft <= 7) {
      return { mood: "cheer", text: `いよいよ本番まで、あと${daysLeft}日です！ ${reviews > 0 ? "新しい問題より、間違えた問題の「復習」がおすすめです。" : "復習はすべて終わっています！ 「模試を受ける」で、時間の使い方も確かめておきましょう。"}` };
    }
    const away = FE.daysBetween(answers[answers.length - 1][3], now);
    if (away >= 3) {
      return { mood: "hello", text: `${away}日ぶりですね。おかえりなさい、待っていました！ 今日は「10問」を選んで、軽めに始めても大丈夫です。` };
    }
    if (backupDue) {
      return { mood: "cheer", text: "せっかくの学習記録、残しておきませんか？ 下の「ファイルに書き出す」を押しておくと安心です。" };
    }
    const today = answers.filter((a) => FE.daysBetween(a[3], now) === 0).length;
    const done = today > 0 ? `今日はもう${today}問解きましたね！ ` : "";
    if (today > 0 && goals[0].goal !== null) {
      const rest = goals.filter((g) => g.done < g.goal);
      if (rest.length === 0) return { mood: "happy", text: `${done}今日の目標は、科目Aも科目Bも達成です！ ${FE.wearHint(met)}` };
      if (rest.length === 1) return { mood: "cheer", text: `科目${rest[0].exam === "A" ? "B" : "A"}は、今日の目標を達成しました！ 次は科目${rest[0].exam}を、あと${rest[0].goal - rest[0].done}問解いてみませんか？` };
    }
    if (fresh > 0) {
      return { mood: "hello", text: `新しいごほうびが${fresh}個、届いています！ 「ごほうびを見る」を押すと見られます。` };
    }
    if (weak.length > 0) {
      const worst = weak.reduce((x, y) => (y.score < x.score ? y : x));
      return { mood: "cheer", text: `${done}今、伸びしろが一番大きいのは「${worst.name}」です！ 「苦手」を選ぶと、まとめて練習できます。` };
    }
    if (today > 0) return { mood: "happy", text: `${done}いい調子です、この勢いで行きましょう！` };
    if (isAtRisk) return { mood: "normal", text: "学習記録を消えにくくする方法があります。画面の下のほうの案内を見てくださいね。" };
    if (goals[0].goal === null) return { mood: "normal", text: "さあ、今日はどのマスに進みましょう？ 迷ったら「すべての分野」がおすすめです。" };
    return { mood: "normal", text: `今日の目標は、${goals.map((g) => `科目${g.exam} ${g.goal}問`).join("と")}です！ 「学習を始める」で、さっそく出発しましょう！` };
  };

  // 結果画面のせりふ
  FE.chipResult = function (score) {
    if (score >= 800) return { mood: "happy", text: "素晴らしい！ 合格ラインを大きく超えました。" };
    if (score >= FE.PASS) return { mood: "happy", text: "合格ラインに届きました！ この調子で行きましょう！" };
    if (score >= 400) return { mood: "cheer", text: "合格ラインまで、あと少しです！ 間違えた問題は、またあとで出しますね。" };
    return { mood: "cheer", text: "今間違えた分だけ、本番で取れる点が増えます。解説を読んだら、もう前に進んでいますよ。" };
  };

  // 問題数が少ない回のせりふ。合格ラインの話はしない
  FE.chipFewResult = function (correct, n) {
    if (correct === n) return { mood: "happy", text: "全問正解です！ お見事！ この調子で行きましょう！" };
    return { mood: "cheer", text: "間違えた問題は、またあとで出しますね。解説を読んだら、もう前に進んでいますよ。" };
  };

  // 豆知識。問題データの「関連用語」から1つ選ぶ
  FE.chipTrivia = function () {
    const q = FE.questions[Math.floor(Math.random() * FE.questions.length)];
    const t = q.terms[Math.floor(Math.random() * q.terms.length)];
    return `<strong>${t.word}</strong><br>${t.meaning}`;
  };
})(window.FE);
