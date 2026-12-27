// トップ画面のいちばん上の紹介と、いちばん下の帯（フッター）。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // 名前の横の、配線のマーク
  FE.BRAND_MARK = `<svg viewBox="0 0 44 44" aria-hidden="true"><path d="M9 35V25L21 13H35"/><circle cx="9" cy="35" r="5"/><circle cx="35" cy="13" r="6.5"/></svg>`;

  const LINKS = [
    ["新しい試験制度の案内（IPA）", "https://www.ipa.go.jp/shiken/syllabus/henkou/2026/20261222.html"],
    ["公開されている過去問題（IPA）", "https://www.ipa.go.jp/shiken/mondai-kaiotu/index.html"],
  ];

  FE.introHtml = () => `<p class="intro">
      <b>過去問と予想問題の<span class="num">${FE.questions.length}</span>問を、図と音声で学べます。</b>
      <span>やさしい解説つき。無料で、登録もいりません。</span>
    </p>`;

  // 1項目は、スマホ版でも1行に収まる長さにする
  FE.footerHtml = function (now) {
    const end = FE.parseDate(FE.SYLLABUS_END);
    const next = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
    const count = (exam) => FE.questions.filter((q) => q.exam === exam).length;
    const isOver = FE.dateText(new Date(now)) > FE.SYLLABUS_END;
    const groups = [
      ["このツールについて", [
        "個人が作ったツールで、IPAとは関係ありません",
        "解説と予想問題は、専門家の監修を受けていません",
        "得点は目安で、本番の採点とは違います",
        "学習記録は、このブラウザの中だけに残ります",
      ]],
      ["対応している試験", [
        `${FE.formatDate(end)}までの試験制度`,
        `科目A ${count("A")}問・科目B ${count("B")}問`,
        `${next.getFullYear()}年${next.getMonth() + 1}月からの新しい制度${isOver ? "には未対応" : "への対応は未定"}`,
      ]],
      ["関連リンク", LINKS.map(([text, url]) => `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`)],
    ];
    // スマホ版は見出しだけを並べ、押すと中身が開く
    const isPhone = FE.view.isPhone();
    const groupHtml = ([title, items]) => {
      const list = `<ul>${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
      return isPhone ? `<details><summary>${title}</summary>${list}</details>` : `<section><h2>${title}</h2>${list}</section>`;
    };
    return `<footer class="foot">
        <div class="foot-main">
          <p class="foot-brand">${FE.BRAND_MARK}<span>合格ルート<small>基本情報技術者試験の学習ツール</small></span></p>
          ${groups.map(groupHtml).join("")}
        </div>
        <div class="foot-end">
          <p><span>過去問題の著作権は、IPA（情報処理推進機構）にあります。</span><span>音声：AivisSpeech: まお</span></p>
          <p>© 2026 合格ルート</p>
        </div>
      </footer>`;
  };
})(window.FE);
