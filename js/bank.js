// 分野の一覧と問題の置き場。data/ のファイルが FE.addQuestions() で問題を登録する。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // 下の分野の分け方で出題される最後の日。制度が変わったら、分野の一覧といっしょに直す
  FE.SYLLABUS_END = "2027-03-31";

  // 科目Aの大分類（試験要綱 Ver.1.5.7）
  FE.MAJORS = {
    1: "基礎理論",
    2: "コンピュータシステム",
    3: "技術要素",
    4: "開発技術",
    5: "プロジェクトマネジメント",
    6: "サービスマネジメント",
    7: "システム戦略",
    8: "経営戦略",
    9: "企業と法務",
  };

  // 科目Aは中分類、科目Bは大項目
  FE.CATEGORIES = {
    A: [
      { no: 1, major: 1, name: "基礎理論" },
      { no: 2, major: 1, name: "アルゴリズムとプログラミング" },
      { no: 3, major: 2, name: "コンピュータ構成要素" },
      { no: 4, major: 2, name: "システム構成要素" },
      { no: 5, major: 2, name: "ソフトウェア" },
      { no: 6, major: 2, name: "ハードウェア" },
      { no: 7, major: 3, name: "ユーザーインタフェース" },
      { no: 8, major: 3, name: "情報メディア" },
      { no: 9, major: 3, name: "データベース" },
      { no: 10, major: 3, name: "ネットワーク" },
      { no: 11, major: 3, name: "セキュリティ" },
      { no: 12, major: 4, name: "システム開発技術" },
      { no: 13, major: 4, name: "ソフトウェア開発管理技術" },
      { no: 14, major: 5, name: "プロジェクトマネジメント" },
      { no: 15, major: 6, name: "サービスマネジメント" },
      { no: 16, major: 6, name: "システム監査" },
      { no: 17, major: 7, name: "システム戦略" },
      { no: 18, major: 7, name: "システム企画" },
      { no: 19, major: 8, name: "経営戦略マネジメント" },
      { no: 20, major: 8, name: "技術戦略マネジメント" },
      { no: 21, major: 8, name: "ビジネスインダストリ" },
      { no: 22, major: 9, name: "企業活動" },
      { no: 23, major: 9, name: "法務" },
    ],
    B: [
      { no: 1, name: "プログラミング全般" },
      { no: 2, name: "処理の基本要素" },
      { no: 3, name: "データ構造とアルゴリズム" },
      { no: 4, name: "諸分野への適用" },
      { no: 5, name: "情報セキュリティの確保" },
    ],
  };

  FE.questions = [];

  FE.addQuestions = function (list) {
    for (const q of list) FE.questions.push(q);
  };

  FE.categoryName = function (exam, no) {
    const found = FE.CATEGORIES[exam].find((c) => c.no === no);
    return found ? found.name : "";
  };
})(window.FE);
