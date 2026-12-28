// 画面の背景。模試の入口・成績・カレンダー・ごほうび・結果の画面にも、トップ画面と同じ灰色の配線を敷く（PC版だけ）。
// 絵は js/shine.js の FE.sceneryHtml と共通。描くのは左右だけで、下の空きは、枠を画面の下までのばして埋める（css の --screen）。
// 中身（#app）とは別の層に置くので、中身の位置や大きさには影響しない。問題を解く画面には出さない。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const PAGES = /^(mock-top|score-page|done)|calendar-page|prize-page/;

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const app = document.getElementById("app");
  const box = document.createElement("div");
  box.className = "backdrop";
  box.setAttribute("aria-hidden", "true");
  document.body.prepend(box);

  // スクロールバー用に空けた幅（css の scrollbar-gutter）には、背景の絵が乗らない。
  // 縦に送らない画面では、その幅まで配線をのばし、中身の位置は同じ幅の余白で保つ
  function fillEdge(isOn) {
    const html = document.documentElement;
    html.classList.remove("backdrop-wide"); // 空けた幅がある状態に戻して測る
    const bar = window.innerWidth - box.clientWidth;
    if (!isOn || bar <= 0 || html.scrollHeight > window.innerHeight) return;
    html.style.setProperty("--bar", `${bar}px`);
    html.classList.add("backdrop-wide");
  }

  let drawn = ""; // 今描いてある画面と大きさ。同じなら描き直さない
  function draw() {
    const isOn = PAGES.test(app.className) && !FE.view.isPhone();
    fillEdge(isOn);
    if (!isOn) {
      box.innerHTML = drawn = "";
      return;
    }
    const W = box.clientWidth;
    const H = box.clientHeight;
    // 枠は開いたときに動くので、枠ではなく、外側の #app と余白から位置を出す
    const r = app.getBoundingClientRect();
    const zoom = app.currentCSSZoom || 1;
    const space = (side) => parseFloat(getComputedStyle(app)[`padding${side}`]) * zoom;
    const left = Math.round(r.left + space("Left"));
    const right = Math.round(r.right - space("Right"));
    const key = [app.className, W, H, left, right].join();
    if (key === drawn) return;
    const isNew = !drawn.startsWith(`${app.className},`);
    drawn = key;
    box.innerHTML = `<svg class="scenery">${FE.sceneryHtml(W, H, Math.min(left, W - right) - 30)}</svg>`;
    if (isNew && !calm.matches) FE.drawIn(box.querySelectorAll("g"));
  }

  // どれか1本に、ときどき電流が通って端子がともる（トップ画面と同じ）
  setInterval(() => {
    const all = box.querySelectorAll("g");
    if (calm.matches || document.hidden || all.length === 0) return;
    FE.pulse(all[Math.floor(Math.random() * all.length)], 3.2);
  }, 1100);

  let isWaiting = false;
  function redraw() {
    if (isWaiting) return;
    isWaiting = true;
    requestAnimationFrame(() => {
      isWaiting = false;
      draw();
    });
  }
  new MutationObserver(redraw).observe(app, { attributes: true, attributeFilter: ["class"] });
  new ResizeObserver(redraw).observe(app);
  window.addEventListener("resize", redraw);
})(window.FE);
