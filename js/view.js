// PC版とスマホ版の切り替え。画面を描く前に決めるため、<head> で読み込む。
// スマホ版のときは <html> に phone の印を付ける。見た目は css/phone.css がこの印を見て変える。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const KEY = "fe-study-view"; // "auto"（端末に合わせる）、"pc"、"phone"
  const root = document.documentElement;
  const viewport = document.querySelector("meta[name=viewport]");

  // 指で操作する、短いほうの辺が600px未満の端末をスマホとみなす（横向きにしても変わらない）
  const isPhoneDevice = () =>
    matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600;

  let choice = "auto";
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "pc" || saved === "phone") choice = saved;
  } catch (e) {
    // 設定を保存できないブラウザ。毎回、端末に合わせる
  }

  function apply() {
    const isPhone = choice === "phone" || (choice === "auto" && isPhoneDevice());
    root.classList.toggle("phone", isPhone);
    // スマホでPC版を選んだときは、PCと同じ幅の画面を縮めて見せる
    viewport.content = isPhone ? "width=device-width, initial-scale=1, viewport-fit=cover"
      : isPhoneDevice() ? "width=1280" : "width=device-width, initial-scale=1";
  }
  apply();

  FE.view = {
    isPhone: () => root.classList.contains("phone"),
    choice: () => choice,
    // 選んだ表示に変える。保存できなければ例外を出す（表示はそのまま変わる）
    choose(next) {
      choice = next;
      apply();
      localStorage.setItem(KEY, next);
    },
  };

  // ---------- スマホ版だけの手助け ----------

  // 幅に入りきらず横に動かせる表やプログラムには、そのことを書いておく（スマホではスクロールバーが見えないため）
  function markWide(app) {
    for (const box of app.querySelectorAll(".body table, .code, .past table")) {
      if (box.scrollWidth <= box.clientWidth + 1 || box.previousElementSibling?.matches(".swipe")) continue;
      box.insertAdjacentHTML("beforebegin", `<p class="swipe">← 横に動かせます →</p>`);
    }
  }

  // 縮んで文字が小さくなった図は、押すと元の大きさになる（もう一度押すと戻る）
  function markSmall(app) {
    for (const pic of app.querySelectorAll(".figure, .il-svg")) {
      const full = pic.naturalWidth || pic.viewBox?.baseVal.width || 0;
      const box = pic.parentElement;
      if (box.classList.contains("zoom") || full * 0.76 <= pic.clientWidth || pic.clientWidth === 0) continue;
      box.classList.add("zoom");
      pic.style.setProperty("--full", `${full}px`);
      box.insertAdjacentHTML("beforeend", `<button type="button" class="enlarge">図を大きくする</button>`);
    }
  }

  document.addEventListener("DOMContentLoaded", () => {
    const app = document.getElementById("app");
    const mark = () => {
      if (!FE.view.isPhone()) return;
      markWide(app);
      markSmall(app);
    };
    new MutationObserver(mark).observe(app, { childList: true, subtree: true });
    app.addEventListener("load", mark, true); // 図の画像は、読み込みが終わるまで大きさが分からない
    app.addEventListener("click", (e) => {
      const button = e.target.closest(".enlarge");
      if (!button) return;
      const isBig = button.parentElement.classList.toggle("big");
      button.textContent = isBig ? "元の大きさに戻す" : "図を大きくする";
    });
    mark();
  });
})(window.FE);
