// トップ画面のいちばん上の紹介と、いちばん下の「このツールについて」。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const NEW_EXAM_URL = "https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html";

  FE.introHtml = () => `<p class="intro">
      <b>過去問と予想問題の<span class="num">${FE.questions.length}</span>問を、図と音声で学べます。</b>
      <span>やさしい解説つき。無料で、登録もいりません。</span>
    </p>`;

  FE.aboutHtml = function (now) {
    const end = FE.parseDate(FE.SYLLABUS_END);
    const count = (exam) => FE.questions.filter((q) => q.exam === exam).length;
    const isOver = FE.dateText(new Date(now)) > FE.SYLLABUS_END;
    const next = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
    const month = `${next.getFullYear()}年${next.getMonth() + 1}月`;
    return `<footer class="panel site">
        <section>
          <h2>このツールについて</h2>
          <ul>
            <li>個人が作った学習ツールです。試験を行うIPAとは関係ありません。</li>
            <li>過去問には出典を付けています。</li>
            <li>解説と予想問題は独自に作ったもので、専門家の監修は受けていません。</li>
            <li>得点は正答率から出した目安で、本番の採点とは違います。</li>
            <li>学習記録はこのブラウザの中だけに残り、作った人には届きません。</li>
            <li>解説の声は、合成音声「AivisSpeech: まお」です。</li>
          </ul>
        </section>
        <section>
          <h2>対応している試験</h2>
          <p><b class="part">${FE.formatDate(end)}まで</b>の試験の制度に合わせています。問題は<span class="part">科目A ${count("A")}問、</span><span class="part">科目B ${count("B")}問です。</span></p>
          <p>${month}から${isOver ? "制度が変わり、今の試験とは分野の分け方などが違います" : "は新しい制度になり、分野の分け方などが変わります"}。新しい制度への対応は、まだ決まっていません。</p>
          <p><a class="link" href="${NEW_EXAM_URL}" target="_blank" rel="noopener noreferrer">新しい制度の案内（IPA）</a></p>
        </section>
      </footer>`;
  };
})(window.FE);
