// PC版とスマホ版を、端末に合わせて自動で選ぶ。画面を描く前に決めるため、<head> で読み込む。
// スマホ版のときは <html> に phone の印を付ける。見た目は css/phone.css がこの印を見て変える。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // 指で操作する、短いほうの辺が600px未満の端末をスマホとみなす（横向きにしても変わらない）
  const isPhone = matchMedia("(pointer: coarse)").matches && Math.min(screen.width, screen.height) < 600;
  if (isPhone) {
    document.documentElement.classList.add("phone");
    document.querySelector("meta[name=viewport]").content = "width=device-width, initial-scale=1, viewport-fit=cover";
  }

  FE.view = { isPhone: () => isPhone };

  // ---------- スマホ版だけの手助け ----------

  // 幅に入りきらず横に動かせる表やプログラムには、そのことを書いておく（スマホではスクロールバーが見えないため）
  function markWide(app) {
    for (const box of app.querySelectorAll(".body table, .code, .past table")) {
      const isOver = () => box.scrollWidth > box.clientWidth + 1;
      const note = box.previousElementSibling;
      if (note?.matches(".swipe")) {
        if (note.hidden === isOver()) note.hidden = !isOver(); // 横向きで選択肢を開け閉めすると、幅が変わる
        continue;
      }
      if (!isOver()) continue;
      // 表は、まず文字と余白を少し詰め、次に見出しの途中での改行を許す。それでも入らなければ横に動かす
      if (box.matches(".code")) {
        box.classList.add("tight"); // あと少しで入るプログラムは、字を少し小さくして収める
        if (!isOver()) continue;
        box.classList.remove("tight");
      }
      if (box.matches(".body table")) {
        box.classList.add("tight");
        if (isOver()) box.classList.add("split");
        if (!isOver()) continue;
      }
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

  // 図の短い言葉が「返し／て」のように途中で切れないよう、言葉の切れ目に <wbr> を入れる
  const words = isPhone && window.Intl?.Segmenter ? new Intl.Segmenter("ja", { granularity: "word" }) : null;
  function phrases(text) {
    const list = [];
    for (const { segment } of words.segment(text)) {
      const last = list.at(-1);
      // 助詞や送り仮名、閉じかっこは前の言葉に付ける。数字と単位、開きかっこの直後も離さない
      const isNew = last === undefined || /[、。：／]$/.test(last)
        || (/^[^ぁ-ゖー、。，．：／）」』】？！…\s]/.test(segment) && !/[\d（「『【〜]$/.test(last));
      if (isNew) list.push(segment);
      else list[list.length - 1] += segment;
    }
    return list;
  }
  function markPhrases(app) {
    if (!words) return;
    for (const illust of app.querySelectorAll(".illust:not(.phrased)")) {
      illust.classList.add("phrased");
      const walker = document.createTreeWalker(illust, NodeFilter.SHOW_TEXT);
      const texts = [];
      while (walker.nextNode()) if (!walker.currentNode.parentElement.closest("svg")) texts.push(walker.currentNode);
      for (const node of texts) {
        const box = node.parentElement;
        const parts = phrases(node.data).map((x) => document.createTextNode(x));
        node.replaceWith(...parts.flatMap((x, i) => (i ? [document.createElement("wbr"), x] : [x])));
        fit(box, parts);
      }
    }
  }
  // あと1文字が入らずに言葉の途中で折れるときは、その欄の字を少しだけ小さくする
  function fit(box, parts) {
    const isBroken = () => parts.some((part) => {
      const range = document.createRange();
      range.selectNodeContents(part);
      const rects = [...range.getClientRects()].filter((r) => r.width > 1);
      return rects.some((r) => r.top > rects[0].top + 6);
    });
    const style = getComputedStyle(box);
    if (style.writingMode !== "horizontal-tb" || !isBroken()) return;
    const size = parseFloat(style.fontSize);
    for (const rate of [0.95, 0.9, 0.85]) {
      box.style.fontSize = `${Math.max(size * rate, 11)}px`;
      if (!isBroken()) return;
    }
    box.style.fontSize = "";
  }

  // PC版で、幅の狭い画面のときに図の言葉が箱からはみ出すなら、その箱の字を少し縮める。
  // それでも入らなければ、言葉の途中での改行を許す
  function fitBoxes(app) {
    for (const box of app.querySelectorAll(".illust :is(.il-box, .il-nest, .il-num, .il-layer, .il-table, .il-arrow)")) {
      const texts = box.querySelectorAll("b, span, small, em, th, td");
      for (const t of texts) t.style.fontSize = "";
      box.style.overflowWrap = "";
      const isOver = () => box.scrollWidth > box.clientWidth + 1 || (box.matches(".il-table") && box.offsetWidth > box.parentElement.clientWidth + 1);
      if (!isOver()) continue;
      const sizes = [...texts].map((t) => parseFloat(getComputedStyle(t).fontSize));
      for (const rate of [0.95, 0.9, 0.85]) {
        texts.forEach((t, i) => { t.style.fontSize = `${Math.max(sizes[i] * rate, 11)}px`; });
        if (!isOver()) break;
      }
      if (isOver()) box.style.overflowWrap = "anywhere";
    }
  }

  // 答えたあと、画面の外にある解説へ移るボタン。解説を見ている間は、問題へ戻るボタンになる
  const barHeight = (app) => app.querySelector(".bar").getBoundingClientRect().height;
  const isAtAnswer = (app) => app.querySelector(".answer").getBoundingClientRect().top < window.innerHeight / 2;
  function jumpTo(app) {
    const top = isAtAnswer(app) ? 0 : app.querySelector(".answer").getBoundingClientRect().top + window.scrollY - barHeight(app);
    const isCalm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: isCalm ? "auto" : "smooth" });
  }
  // 答えると、選択肢に理由が付いて縦に伸びる。押した選択肢が指の下から動いた分（moved）だけ画面を送り、
  // そのうえで、自分の答えと正解の両方が見える所まで動かす
  FE.view.showJudged = function (app, moved) {
    const GAP = 10;
    const top = barHeight(app) + GAP;
    const bottom = app.querySelector(".judged").getBoundingClientRect().top - GAP;
    const boxes = [...app.querySelectorAll(".choice.right, .choice.wrong")].map((x) => x.getBoundingClientRect());
    const first = boxes[0].top - moved;
    const last = boxes.at(-1).bottom - moved;
    let step = 0;
    if (last - first > bottom - top || first < top) step = first - top; // 入りきらないときは、上にあるほうの頭からそろえる
    else if (last > bottom) step = last - bottom;
    window.scrollBy(0, moved + step);
    // 2つが離れすぎて下のほうがほとんど見えないなら、自分の答えを見せる（正解の記号は、下の帯に出ている）
    const mine = app.querySelector(".choice.wrong")?.getBoundingClientRect();
    if (mine && mine.top > bottom - 60) window.scrollBy(0, Math.min(mine.bottom - bottom, mine.top - top));
    nameJump(app);
  };
  function nameJump(app) {
    const button = app.querySelector("[data-act=jump]");
    const name = button && (isAtAnswer(app) ? "問題へ" : "解説へ");
    if (button && button.textContent !== name) button.textContent = name;
  }

  // 科目Bの選択肢の引き出し。閉じている間はプログラムを広く見せ、開いても上半分は見えるままにする
  function toggleDrawer(drawer) {
    const list = drawer.querySelector(".drawer-list");
    // 横向きでは、開け閉めで問題の幅が変わる。読んでいた所が動かないように、画面の位置を合わせ直す
    const top = barHeight(document);
    const topOf = (x) => x.getBoundingClientRect().top;
    const line = [...document.querySelectorAll(".question .body > *")].find((x) => x.getBoundingClientRect().bottom > top);
    const from = line ? topOf(line) : 0;
    list.hidden = !list.hidden;
    drawer.classList.toggle("open", !list.hidden);
    nameDrawer(drawer);
    if (line) window.scrollBy(0, topOf(line) - from);
    if (list.hidden) return;
    list.querySelector(".swipe").hidden = list.scrollHeight <= list.clientHeight + 1;
    list.scrollTop = 0;
  }
  function nameDrawer(drawer) {
    const button = drawer.querySelector("[data-act=drawer]");
    const isOpen = drawer.classList.contains("open");
    const chosen = drawer.querySelector('.choice[aria-pressed="true"] .label')?.textContent; // 模試では、選んだあとも開け閉めできる
    const name = isOpen ? "選択肢を閉じる" : chosen ? `答えは「${chosen}」（選び直す）` : `答えを選ぶ（${drawer.querySelectorAll(".choice").length}つ）`;
    if (button.textContent !== name) button.textContent = name;
    button.classList.toggle("primary", !isOpen && !chosen);
    button.setAttribute("aria-expanded", isOpen);
  }

  document.addEventListener("DOMContentLoaded", () => {
    const app = document.getElementById("app");
    const mark = () => {
      if (!FE.view.isPhone()) return fitBoxes(app);
      markPhrases(app);
      markWide(app);
      markSmall(app);
      const drawer = app.querySelector(".drawer");
      if (drawer) nameDrawer(drawer);
    };
    new MutationObserver(mark).observe(app, { childList: true, subtree: true });
    if (!isPhone) window.addEventListener("resize", () => fitBoxes(app));
    if (isPhone) window.addEventListener("scroll", () => nameJump(app), { passive: true });
    app.addEventListener("load", mark, true); // 図の画像は、読み込みが終わるまで大きさが分からない
    app.addEventListener("click", (e) => {
      const jump = e.target.closest("[data-act=jump]");
      if (jump) return jumpTo(app);
      const opener = e.target.closest("[data-act=drawer]");
      if (opener) return toggleDrawer(opener.parentElement);
      const button = e.target.closest(".enlarge");
      if (!button) return;
      const isBig = button.parentElement.classList.toggle("big");
      button.textContent = isBig ? "元の大きさに戻す" : "図を大きくする";
    });
    mark();
  });
})(window.FE);
