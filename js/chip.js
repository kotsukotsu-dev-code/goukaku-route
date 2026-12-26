// 案内役の「チップ」。ICチップの形をしたキャラクターを SVG で描き、せりふを選ぶ。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const FACES = {
    normal: `<circle cx="47" cy="56" r="5"/><circle cx="73" cy="56" r="5"/>
      <path d="M52 70q8 7 16 0" class="line"/>`,
    happy: `<path d="M41 58q6-8 12 0M67 58q6-8 12 0" class="line"/>
      <path d="M50 67h20q-2 13-10 13t-10-13z"/>`,
    cheer: `<circle cx="47" cy="56" r="5"/><circle cx="73" cy="56" r="5"/>
      <path d="M41 45q6-5 12 0M67 45q6-5 12 0" class="line"/>
      <path d="M52 68h16q-1 10-8 10t-8-10z"/>`,
  };

  FE.chipSvg = function (mood) {
    const pins = [40, 56, 72].map((y) => `<rect x="12" y="${y}" width="14" height="8" rx="2"/><rect x="94" y="${y}" width="14" height="8" rx="2"/>`).join("");
    return `<svg class="chip" viewBox="0 0 120 120" aria-hidden="true">
      <g class="pins">${pins}
        <path d="M44 92v16h-10v6h18V92zM76 92v16h10v6H68V92z"/></g>
      <rect class="shell" x="22" y="24" width="76" height="72" rx="10"/>
      <path class="notch" d="M50 24a10 10 0 0 0 20 0z"/>
      <g class="cheek"><circle cx="37" cy="68" r="5"/><circle cx="83" cy="68" r="5"/></g>
      <g class="face">${FACES[mood]}</g>
    </svg>`;
  };

  // 開始画面のせりふ。上にあるものほど優先する
  FE.chipGreeting = function ({ goals, answers, weak, backupDue, now, daysLeft, mock }) {
    if (mock) return { mood: "cheer", text: `科目${mock.exam}の模試が途中です。下の「模試の続き」を押すと、止めたところから始められます。` };
    if (answers.length === 0) {
      return { mood: "happy", text: `はじめまして、案内役のチップです。基板のマスが、1つずつ試験の分野になっています。まずは${goals[0].goal === null ? "10問、いっしょに解いて" : "今日の目標から、始めて"}みませんか？` };
    }
    if (daysLeft === 0) return { mood: "happy", text: "今日が本番ですね。ここまでの積み重ねが力になります。いってらっしゃい！" };
    if (daysLeft !== null && daysLeft <= 7) {
      return { mood: "cheer", text: `いよいよ本番まであと${daysLeft}日です。新しい問題より、間違えた問題の「復習」がおすすめです。` };
    }
    const away = FE.daysBetween(answers[answers.length - 1][3], now);
    if (away >= 3) {
      return { mood: "happy", text: `${away}日ぶりですね。おかえりなさい！ 今日は10問だけでも十分です。` };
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
    return { mood: "normal", text: "今日はどのマスに進みますか？ 迷ったら「すべての分野」がおすすめです。" };
  };

  // 結果画面のせりふ
  FE.chipResult = function (score) {
    if (score >= 800) return { mood: "happy", text: "すばらしい！ 合格ラインを大きく超えました。" };
    if (score >= FE.PASS) return { mood: "happy", text: "合格ラインに届きました！ この調子で続けましょう。" };
    if (score >= 400) return { mood: "cheer", text: "あと少しです。間違えた問題は、またあとで出しますね。" };
    return { mood: "cheer", text: "今間違えた分だけ、本番で取れる点が増えます。解説を読んだら、もう前に進んでいますよ。" };
  };

  // 豆知識。問題データの「関連用語」から1つ選ぶ
  FE.chipTrivia = function () {
    const q = FE.questions[Math.floor(Math.random() * FE.questions.length)];
    const t = q.terms[Math.floor(Math.random() * q.terms.length)];
    return `<strong>${t.word}</strong><br>${t.meaning}`;
  };
})(window.FE);
