// 画面の背景。模試の入口・成績・カレンダー・ごほうび・結果の画面で、白い枠のまわりに、淡い色と基板の景色を敷く。
// 中身（#app）とは別の層に置くので、中身の位置や大きさには影響しない。トップ画面と、問題を解く画面には出さない。
// スマホ版は、まわりに空きがないので、淡い色だけにする。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // 画面ごとの、配線の先に付ける絵（js/icons.js の名前）。左と右を、上から順に並べる
  const PAGES = [
    [/^mock-top/, ["clock", "pen", "list"], ["target", "bulb", "star"]],
    [/calendar-page/, ["calendar", "sun", "book"], ["star", "cup", "flag"]],
    [/prize-page/, ["gift", "heart", "star"], ["shirt", "music", "trophy"]],
    [/^score-page/, ["chart", "search", "bulb"], ["up", "target", "trophy"]],
    [/^done/, ["check", "book", "bulb"], ["star", "chart", "trophy"]],
  ];
  const SIDES = [
    { tones: ["green", "gold", "blue"], spots: [[0.64, 0.16], [0.5, 0.4], [0.74, 0.62]] },
    { tones: ["blue", "red", "green"], spots: [[0.52, 0.23], [0.74, 0.46], [0.48, 0.67]] },
  ];
  const ROAD = [["book", "blue"], ["pen", "gold"], ["trophy", "green"]]; // 下の道で通る端子
  const ROAD_ROOM = 230; // 中身の下が、これより空いているときだけ道を描く

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const app = document.getElementById("app");
  const box = document.createElement("div");
  box.className = "backdrop";
  box.setAttribute("aria-hidden", "true");
  document.body.prepend(box);

  const n1 = (v) => v.toFixed(1);

  // ---------- 絵 ----------

  // 絵の付いた端子。影は、ぼかしの代わりに、ふちへ消える丸で描く（動かしても重くならない）
  function nodeHtml(x, y, r, icon, tone) {
    const s = r * 1.06;
    return `<g class="bd-node ${tone}"><circle class="bd-shade" cx="${n1(x)}" cy="${n1(y + 5)}" r="${n1(r * 1.4)}"/><circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}"/><svg x="${n1(x - s / 2)}" y="${n1(y - s / 2)}" width="${n1(s)}" height="${n1(s)}" viewBox="0 0 24 24"><path d="${FE.ICONS[icon]}"/></svg></g>`;
  }

  // 片側の配線。上から来た3本が、中身に近いほうから順に45度に折れて、端子に着く。先に折れた列はあくので、交わらない
  function sideHtml(room, W, H, icons, { tones, spots }, isRight) {
    const at = (x) => n1(isRight ? W - x : x);
    const r = Math.max(17, Math.min(36, room * 0.115));
    const gap = Math.max(9, Math.min(18, room * 0.06));
    return spots.map(([fx, fy], i) => {
      const x0 = room * 0.12 + gap * (2 - i);
      const x = Math.max(x0 + r + 12, room * fx);
      const y = H * fy;
      const end = r / Math.SQRT2;
      return `<g class="bd-line"><path class="bd-wire" d="M${at(x0)} -8V${n1(y - (x - x0))}L${at(x - end)} ${n1(y - end)}"/>${nodeHtml(Number(at(x)), y, r, icons[i], tones[i])}</g>`;
    }).join("");
  }

  // 地面からはえる、配線の木。枝の先に端子が付く
  function treeHtml(x, y, h) {
    const a = h * 0.22;
    const tips = [[x, y - h], [x - a, y - h * 0.66], [x + a, y - h * 0.8]];
    const stem = `M${n1(x)} ${n1(y + 30)}V${n1(y - h + 6)}M${n1(x)} ${n1(y - h * 0.24)}l${n1(-a)} ${n1(-a)}V${n1(y - h * 0.66 + 6)}M${n1(x)} ${n1(y - h * 0.4)}l${n1(a)} ${n1(-a)}V${n1(y - h * 0.8 + 6)}`;
    return `<g class="bd-tree"><path d="${stem}"/>${tips.map(([cx, cy]) => `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="6"/>`).join("")}</g>`;
  }

  // なだらかな丘。a・b・c は、左・中央・右の高さ（画面の上からの割合）
  const hillHtml = (name, W, H, a, b, c) => `<path class="bd-hill ${name}" d="M0 ${n1(H * a)}C${n1(W * 0.16)} ${n1(H * (a - 0.06))} ${n1(W * 0.3)} ${n1(H * (b + 0.03))} ${n1(W * 0.5)} ${n1(H * b)}S${n1(W * 0.84)} ${n1(H * (c - 0.05))} ${W} ${n1(H * c)}V${H}H0Z"/>`;

  // 中身の下が大きく空くときの道。右へ3段のぼって、トロフィーに着く。両端は、うすくして消す
  function roadHtml(left, right, top, H) {
    const low = H - Math.max(30, (H - top) * 0.18);
    const rise = (low - top - 64) / 3;
    const w = right - left;
    const run = (w - rise * 3) / 4;
    let d = `M${n1(left)} ${n1(low)}`;
    const nodes = [];
    ROAD.forEach(([icon, tone], i) => {
      const x = left + (run + rise) * (i + 1);
      const y = low - rise * (i + 1);
      const at = x + run * 0.5;
      d += `H${n1(x - rise)}L${n1(x)} ${n1(y)}${i === 2 ? `H${n1(at)}` : ""}`;
      nodes.push(nodeHtml(at, y, 32, icon, tone));
    });
    return `<defs><linearGradient id="bd-fade" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset="0.12" stop-color="#fff"/><stop offset="0.86" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient>
        <linearGradient id="bd-slope" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#8fdcb6" stop-opacity="0.6"/><stop offset="1" stop-color="#8fdcb6" stop-opacity="0.1"/></linearGradient>
        <mask id="bd-ends" maskUnits="userSpaceOnUse" x="0" y="0" width="${n1(right + 40)}" height="${H}"><rect x="${n1(left)}" y="0" width="${n1(w)}" height="${H}" fill="url(#bd-fade)"/></mask></defs>
      <g class="bd-road"><g mask="url(#bd-ends)"><path class="bd-step" d="${d}H${n1(right)}V${H}H${n1(left)}Z"/><path class="bd-wire" d="${d}"/></g>${nodes.join("")}</g>`;
  }

  // ---------- 動き ----------

  // 開いたとき: 配線がのびて、端子が順に現れ、木がのびる
  function bringIn() {
    const grow = (el, delay, from) => el.animate([{ opacity: 0, transform: from }, { opacity: 1, transform: "none" }], { duration: 480, delay, fill: "backwards", easing: "cubic-bezier(0.2, 1.4, 0.4, 1)" });
    box.querySelectorAll(".bd-wire").forEach((wire, i) => {
      const length = wire.getTotalLength();
      wire.animate([{ strokeDasharray: length, strokeDashoffset: length }, { strokeDasharray: length, strokeDashoffset: 0 }], { duration: 760, delay: 60 + (i % 3) * 110, fill: "backwards", easing: "ease-out" });
    });
    // 端子は、片側（または道）の3つを1組にして、順に出す
    box.querySelectorAll(".bd-node").forEach((node, i) => grow(node, 460 + (i % 3) * 120, "scale(0)"));
    box.querySelectorAll(".bd-tree").forEach((tree, i) => grow(tree, 200 + i * 60, "scaleY(0)"));
  }

  // 配線に電流を通す。端子に着くと、輪が広がる
  function pulse(g) {
    const wire = g.querySelector(".bd-wire");
    const length = wire.getTotalLength();
    const light = wire.cloneNode();
    light.setAttribute("class", "bd-spark");
    light.setAttribute("stroke-dasharray", `46 ${length + 46}`);
    wire.after(light);
    const duration = length * 2.4;
    light.animate([{ strokeDashoffset: 46 }, { strokeDashoffset: -length }], { duration, fill: "both" }).finished.catch(() => {}).then(() => light.remove());
    const nodes = g.querySelectorAll(".bd-node");
    nodes.forEach((node, i) => {
      const ring = node.children[1].cloneNode();
      ring.setAttribute("class", "bd-ring");
      node.prepend(ring);
      ring.animate([{ opacity: 0.55, transform: "scale(1)" }, { opacity: 0, transform: "scale(1.7)" }], { duration: 900, delay: duration * ((i + 1) / nodes.length) - 80, fill: "both", easing: "ease-out" }).finished.catch(() => {}).then(() => ring.remove());
    });
  }

  setInterval(() => {
    if (calm.matches || document.hidden || !box.matches(".on")) return;
    const all = box.querySelectorAll(".bd-line, .bd-road");
    if (all.length > 0) pulse(all[Math.floor(Math.random() * all.length)]);
  }, 2600);

  // ---------- 描き直し ----------

  // スクロールバー用に空けた幅（css の scrollbar-gutter）には、背景の絵が乗らない。
  // 縦に送らない画面では、その幅も背景で埋め、中身の位置は同じ幅の余白で保つ
  function fillEdge(isOn) {
    const html = document.documentElement;
    html.classList.remove("backdrop-wide"); // 空けた幅がある状態に戻して測る
    const bar = window.innerWidth - box.clientWidth;
    if (!isOn || bar <= 0 || html.scrollHeight > window.innerHeight) return;
    html.style.setProperty("--bar", `${bar}px`);
    html.classList.add("backdrop-wide");
  }

  let drawn = ""; // 今描いてある画面と大きさ。同じなら描き直さない
  let shown = ""; // 今出している画面
  function draw() {
    const page = PAGES.find(([name]) => name.test(app.className));
    box.classList.toggle("on", Boolean(page));
    if (!page) shown = "";
    const isOn = Boolean(page) && !FE.view.isPhone();
    fillEdge(isOn);
    if (!isOn) return;
    const W = box.clientWidth;
    const H = box.clientHeight;
    // 枠は開いたときに動くので、枠ではなく、外側の #app と余白から位置を出す
    const r = app.getBoundingClientRect();
    const zoom = app.currentCSSZoom || 1;
    const space = (side) => parseFloat(getComputedStyle(app)[`padding${side}`]) * zoom;
    const left = Math.round(r.left + space("Left"));
    const right = Math.round(r.right - space("Right"));
    const bottom = Math.round(r.bottom + window.scrollY - space("Bottom"));
    const isNew = app.className !== shown;
    shown = app.className;
    const key = [shown, W, H, left, right, bottom].join();
    if (key === drawn && !isNew) return;
    drawn = key;
    const room = Math.min(left, W - right) - 26;
    const parts = [hillHtml("far", W, H, 0.84, 0.93, 0.86)];
    if (H - bottom >= ROAD_ROOM) parts.push(roadHtml(left, right, bottom + 24, H));
    if (room >= 70) {
      SIDES.forEach((side, i) => parts.push(sideHtml(room, W, H, page[i + 1], side, i === 1)));
      const k = Math.min(1, room / 260);
      for (const [f, h] of room < 200 ? [[0.5, 66 / k]] : [[0.22, 74], [0.52, 112], [0.84, 62]]) {
        parts.push(treeHtml(room * f, H * 0.9, h * k), treeHtml(W - room * f, H * 0.9, h * k));
      }
    }
    parts.push(hillHtml("near", W, H, 0.91, 0.975, 0.93));
    box.innerHTML = `<svg width="${W}" height="${H}">
        <defs><radialGradient id="bd-dim"><stop offset="0.55" stop-color="#1c2630" stop-opacity="0.13"/><stop offset="1" stop-color="#1c2630" stop-opacity="0"/></radialGradient></defs>${parts.join("")}</svg>`;
    if (isNew && !calm.matches) bringIn();
  }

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
