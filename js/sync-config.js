// 記録の置き場所（Firebase）。どちらも空の間は、ログインの欄を画面に出さない。
// この2つは「どこにつなぐか」の印で、パスワードではない。記録を守るのは、ログインと Firestore のルール
window.FE = window.FE || {};
FE.SYNC = {
  project: "", // プロジェクト ID
  key: "",     // ウェブ API キー
};
