// 画面の動き。トップ画面では、配線に電流を流し、マウスに合わせて盤面を光らせ、チップを動かす。
// 「ようこそ」から受験日、トップ画面までは、チップが画面をまたいで跳び、ひと続きに見せる。
// 成績の画面では、グラフを中心から広げる。問題を解く画面では、何も動かさない。
// 文字や位置は変えない（マスの位置を測る drawWires・movePiece に影響しないよう、マス自体は拡大しない）。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const canHover = matchMedia("(hover: hover) and (pointer: fine)");
  const SPARK = 34; // 流れる光の長さ
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));

  let app = null;
  let turn = 0; // 画面を描き直すたびに増やし、前の画面の繰り返しを止める
  let lastSolved = null;

  let page = ""; // 動かしている画面のクラス名

  const isOn = (mine) => mine === turn && app.className === page;

  function begin(root) {
    app = root;
    page = root.className;
    return ++turn;
  }

  // ---------- 配線の電流 ----------

  // 1本ずつの配線をつないで、始めのマスから合格ラインまでの1本の線にする
  function routeOf(box) {
    const paths = [...box.querySelectorAll(".wires path:not(.spark)")];
    let length = 0;
    const stops = [0]; // 各マスまでの長さ
    for (const p of paths) stops.push(length += p.getTotalLength());
    const d = paths.map((p, i) => (i === 0 ? p.getAttribute("d") : p.getAttribute("d").replace(/^M[-\d.]+ [-\d.]+/, ""))).join("");
    return { d, length, stops };
  }

  // マスのまわりに広がる光。苦手な分野は赤くする
  function ring(pad, delay) {
    const color = pad.closest(".cell.weak") ? "192 39 26" : "15 157 99";
    return pad.animate([{ boxShadow: `0 0 0 0 rgb(${color} / 0.45)` }, { boxShadow: `0 0 0 11px rgb(${color} / 0)` }], { duration: 700, delay, easing: "ease-out" });
  }

  function flow(box, speed) {
    const { d, length, stops } = routeOf(box);
    if (!length) return Promise.resolve();
    const duration = (length / speed) * 1000;
    const wires = box.querySelector(".wires");
    const runs = ["spark halo", "spark"].map((name) => {
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", d);
      path.setAttribute("class", name);
      path.setAttribute("stroke-dasharray", `${SPARK} ${length + SPARK}`);
      wires.append(path);
      const run = path.animate([{ strokeDashoffset: SPARK }, { strokeDashoffset: -length }], { duration, fill: "both" });
      return run.finished.catch(() => {}).then(() => path.remove());
    });
    box.querySelectorAll(".pad").forEach((pad, i) => ring(pad, (stops[i] / length) * duration));
    return Promise.all(runs);
  }

  async function keepFlowing(mine) {
    const speed = FE.view.isPhone() ? 260 : 420;
    while (isOn(mine)) {
      if (!document.hidden) {
        for (const box of app.querySelectorAll(".cells")) {
          if (!isOn(mine)) return;
          if (!dark.has(box)) await flow(box, speed);
        }
      }
      await wait(4500);
    }
  }

  // ---------- 開いたときの点灯 ----------

  const dark = new WeakSet(); // まだ画面に入っていないので、点灯を待っている科目

  // 始めのマスから順に線がのび、マスがともる
  function lightUp(box, first) {
    const STEP = 45;
    const runs = [];
    box.querySelectorAll(".wires path").forEach((path, i) => {
      const length = path.getTotalLength();
      runs.push(path.animate([{ strokeDasharray: length, strokeDashoffset: length }, { strokeDasharray: length, strokeDashoffset: 0 }],
        { duration: 180, delay: (first + i) * STEP + 60, fill: "backwards", easing: "linear" }));
    });
    box.querySelectorAll(".pad").forEach((pad, i) => {
      const delay = (first + i) * STEP;
      for (const part of pad.children) {
        runs.push(part.animate([{ opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.12, offset: 0.7 }, { opacity: 1, scale: 1 }], { duration: 380, delay, fill: "backwards", easing: "ease-out" }));
      }
      const gone = pad.querySelector(".gone");
      if (gone) {
        runs.push(gone.animate([{ strokeDasharray: "0 200" }, { strokeDasharray: gone.getAttribute("stroke-dasharray") }], { duration: 700, delay: delay + 200, fill: "backwards", easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" }), ring(pad, delay + 160));
      }
    });
    return runs;
  }

  // 解いた数が変わったときだけ流す。スマホ版では盤面が画面の下にあるので、見える所に来てからともす
  function powerOn() {
    const bar = FE.view.isPhone() ? app.querySelector(".start").offsetHeight : 0; // 画面の下に固定した帯
    for (const box of app.querySelectorAll(".cells")) {
      const isSeen = box.getBoundingClientRect().top < window.innerHeight - bar;
      const runs = lightUp(box, isSeen && box.closest(".course-B") ? 6 : 0);
      if (isSeen) continue;
      dark.add(box);
      for (const run of runs) run.pause();
      const start = () => {
        if (!dark.delete(box)) return;
        watcher.disconnect();
        for (const run of runs) run.play();
      };
      const watcher = new IntersectionObserver((seen) => seen.some((s) => s.isIntersecting) && start(), { rootMargin: `0px 0px ${-bar - 40}px 0px` });
      watcher.observe(box);
      setTimeout(start, 8000); // 見えないままでも、いつまでも消えたままにしない
    }
    // 数字は、下からせり上がる
    app.querySelectorAll(".hello .stats dd").forEach((dd, i) => {
      dd.animate([{ opacity: 0, translate: "0 14px" }, { opacity: 1, translate: "0 0" }], { duration: 450, delay: 120 + i * 80, fill: "backwards", easing: "cubic-bezier(0.2, 0.8, 0.2, 1)" });
    });
    return wait(1500);
  }

  // 開始ボタンの上を、光が横切る
  function sheen(button = app.querySelector(".start .primary")) {
    if (button) button.animate([{ translate: "-120% 0" }, { translate: "120% 0" }], { duration: 900, easing: "ease-in-out", pseudoElement: "::after" });
  }

  // ---------- 画面の左右の配線（PC版で、横に空きがあるとき） ----------

  function drawScenery() {
    const svg = app.querySelector(".scenery");
    if (!svg) return;
    const board = app.querySelector(".board").getBoundingClientRect();
    const width = document.documentElement.clientWidth;
    const height = window.innerHeight;
    const room = board.left - 30; // 盤面に近づけすぎない
    svg.innerHTML = "";
    if (room < 60) return;
    const STEPS = [0.62, 0.94, 0.44, 0.8, 0.55, 1, 0.7, 0.36];
    const lines = [];
    for (let y = 60, i = 0; y < height - 40; y += 74, i++) {
      const end = room * STEPS[i % STEPS.length];
      const drop = Math.min(26, end * 0.3) * (i % 2 ? 1 : -1);
      const bend = end * 0.35;
      for (const side of [0, 1]) {
        const x = (n) => (side ? width - n : n).toFixed(1);
        const yy = y + side * 37;
        if (yy > height - 40) continue;
        lines.push(`<g><path d="M${x(-4)} ${yy}H${x(bend)}L${x(bend + Math.abs(drop))} ${yy + drop}H${x(end - 5)}"/><circle cx="${x(end)}" cy="${yy + drop}" r="5"/></g>`);
      }
    }
    svg.innerHTML = lines.join("");
  }

  function drawInScenery() {
    app.querySelectorAll(".scenery g").forEach((g, i) => {
      const path = g.querySelector("path");
      const length = path.getTotalLength();
      const delay = 200 + (i % 9) * 90;
      path.animate([{ strokeDasharray: length, strokeDashoffset: length }, { strokeDasharray: length, strokeDashoffset: 0 }], { duration: 800, delay, fill: "backwards", easing: "ease-out" });
      g.querySelector("circle").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 250, delay: delay + 700, fill: "backwards" });
    });
  }

  // 1本の配線に電流を通し、先の端子をともす。かかる時間を返す
  function pulse(g, pace) {
    const base = g.querySelector("path");
    const length = base.getTotalLength();
    const light = base.cloneNode();
    light.setAttribute("class", "spark");
    light.setAttribute("stroke-dasharray", `${SPARK} ${length + SPARK}`);
    base.after(light);
    const duration = length * pace;
    light.animate([{ strokeDashoffset: SPARK }, { strokeDashoffset: -length }], { duration, fill: "both" }).finished.catch(() => {}).then(() => light.remove());
    const lit = getComputedStyle(app).getPropertyValue("--lit");
    g.querySelector("circle").animate([{}, { fill: lit, stroke: lit, offset: 0.2 }, {}], { duration: 1600, delay: duration * 0.9 });
    g.querySelector("text")?.animate([{}, { fill: lit, offset: 0.2 }, {}], { duration: 1600, delay: duration * 0.9 });
    return duration;
  }

  // どれか1本に、ときどき電流が通って端子がともる
  async function twinkle(mine) {
    while (isOn(mine)) {
      await wait(1100);
      const all = app.querySelectorAll(".scenery g");
      if (!isOn(mine) || document.hidden || all.length === 0) continue;
      pulse(all[Math.floor(Math.random() * all.length)], 3.2);
    }
  }

  // ---------- チップと、マウスの動き ----------

  async function blink(mine) {
    while (isOn(mine)) {
      await wait(2600 + Math.random() * 3200);
      if (!isOn(mine) || document.hidden) continue;
      for (const eye of app.querySelectorAll(".chip .eye")) {
        eye.animate([{ transform: "scaleY(1)" }, { transform: "scaleY(0.08)", offset: 0.45 }, { transform: "scaleY(1)" }], { duration: 190 });
      }
    }
  }

  let pointer = null;
  function follow() {
    const at = pointer;
    pointer = null;
    if (!app || !/^(home|welcome)/.test(app.className)) return;
    // 光る点は、トップ画面では盤面の中に、ようこそと受験日の画面では画面全体に敷いてある
    const board = app.querySelector(".board");
    const r = board ? board.getBoundingClientRect() : { left: 0, top: 0 };
    (board || app).style.setProperty("--mx", `${at.x - r.left}px`);
    (board || app).style.setProperty("--my", `${at.y - r.top}px`);
    // 目は、マウスのほうを見る
    for (const chip of app.querySelectorAll(".chip:has(.gaze)")) {
      const c = chip.getBoundingClientRect();
      const dx = at.x - (c.left + c.width * 0.44);
      const dy = at.y - (c.top + c.height * 0.44);
      const far = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, far / 160);
      for (const gaze of chip.querySelectorAll(".gaze")) gaze.style.transform = `translate(${((dx / far) * 2.2 * pull).toFixed(2)}px, ${((dy / far) * 1.9 * pull).toFixed(2)}px)`;
    }
  }
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || !canHover.matches || calm.matches) return;
    if (!pointer) requestAnimationFrame(follow);
    pointer = { x: e.clientX, y: e.clientY };
  }, { passive: true });

  window.addEventListener("resize", () => {
    if (app && app.className === "home") drawScenery();
  });

  // 始めの点から終わりの点へ、弧を描く道すじ。[x, y, 進み具合] を並べる
  const STEPS = 14;
  const arc = ([x0, y0], [x1, y1], high) => Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS;
    return [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - high * 4 * t * (1 - t), t];
  });

  // 着地したときに、少しつぶれる
  const land = (chip, delay) => chip.animate([{ scale: "1 1" }, { scale: "1.1 0.86" }, { scale: "0.97 1.05" }, { scale: "1 1" }], { duration: 280, delay });

  // 上げた前足を振る
  function wave(chip, delay) {
    const turns = [0, 9, -12, 9, -12, 0];
    chip.querySelector(".wave")?.animate(turns.map((n) => ({ transform: `rotate(${n}deg)` })), { duration: 1100, delay, easing: "ease-in-out" });
  }

  // コマが、前の場所（from は transform の値）から今の場所へ、弧を描いて跳ぶ
  FE.hop = function (piece, from) {
    const to = piece.style.transform;
    if (calm.matches || !from || from === to) return;
    const read = (text) => text.match(/-?[\d.]+/g).map(Number);
    const a = read(from);
    const b = read(to);
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const duration = Math.min(560, 260 + far * 0.4);
    const frames = arc(a, b, Math.min(70, 18 + far * 0.16)).map(([x, y]) => ({ transform: `translate(${x}px, ${y}px)` }));
    for (const old of piece.getAnimations()) old.cancel();
    piece.animate(frames, { duration, easing: "cubic-bezier(0.35, 0.1, 0.5, 1)" });
    // 着地したときに、マスが光る
    land(piece.firstElementChild, duration - 30);
    const pad = app.querySelector(".cell:has(:checked) .pad");
    if (pad) ring(pad, duration - 40);
  };

  // チップを押したとき、ぴょんと跳ねて、まわりに端子が飛び散る
  const bounce = (chip) => chip.animate([{ translate: "0 0", scale: "1 1" }, { translate: "0 3px", scale: "1.06 0.92", offset: 0.18 }, { translate: "0 -13px", scale: "0.97 1.04", offset: 0.5 }, { translate: "0 0", scale: "1.05 0.94", offset: 0.82 }, { translate: "0 0", scale: "1 1" }], { duration: 480, easing: "ease-out" });

  FE.pop = function (button) {
    if (calm.matches) return;
    const chip = button.querySelector(".chip");
    bounce(chip);
    for (let i = 0; i < 8; i++) {
      const dot = document.createElement("i");
      dot.className = "burst";
      button.append(dot);
      const angle = (Math.PI * 2 * i) / 8 + 0.3;
      const r = chip.clientWidth * (i % 2 ? 0.62 : 0.5);
      dot.animate([{ transform: "scale(0)", opacity: 1 }, { transform: `translate(${Math.cos(angle) * r}px, ${Math.sin(angle) * r}px) scale(1)`, opacity: 1, offset: 0.6 }, { transform: `translate(${Math.cos(angle) * r * 1.12}px, ${Math.sin(angle) * r * 1.12}px) scale(0.2)`, opacity: 0 }],
        { duration: 620, delay: 90, fill: "both", easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" }).finished.catch(() => {}).then(() => dot.remove());
    }
  };

  // しばらく何もしないと、チップがうとうとする。マウスやキーを動かすと起きる
  const NAP = 45000;
  let napTimer = 0;
  function stayAwake() {
    if (!app) return;
    clearTimeout(napTimer);
    app.querySelector(".chip-button.nap")?.classList.remove("nap");
    if (app.className !== "home" || calm.matches) return;
    napTimer = setTimeout(() => {
      if (app.className === "home") app.querySelector(".hello .chip-button")?.classList.add("nap");
    }, NAP);
  }
  for (const type of ["pointermove", "pointerdown", "keydown", "scroll"]) window.addEventListener(type, stayAwake, { passive: true });

  // ---------- マスのくわしい成績（PC版で、マウスを重ねたとき） ----------

  function bindTips(tipHtml) {
    if (!canHover.matches || FE.view.isPhone()) return;
    const board = app.querySelector(".board");
    const tip = document.createElement("div");
    tip.className = "tip";
    tip.setAttribute("aria-hidden", "true"); // 同じ内容は「成績を見る」の表にある
    board.append(tip);
    let timer = 0;
    const show = (cell) => {
      const [exam, no] = cell.querySelector("input").value.split(":");
      tip.innerHTML = tipHtml(exam, Number(no));
      const b = board.getBoundingClientRect();
      const pad = cell.querySelector(".pad").getBoundingClientRect();
      const center = pad.left + pad.width / 2 - b.left;
      const left = Math.max(8, Math.min(center - tip.offsetWidth / 2, b.width - tip.offsetWidth - 8));
      tip.style.left = `${left}px`;
      tip.style.top = `${pad.top - b.top - tip.offsetHeight - 14}px`;
      tip.style.setProperty("--tail", `${center - left}px`);
      tip.classList.add("on");
    };
    const hide = () => {
      clearTimeout(timer);
      timer = setTimeout(() => tip.classList.remove("on"), 60);
    };
    for (const cell of board.querySelectorAll("label.cell")) {
      cell.addEventListener("mouseenter", () => {
        clearTimeout(timer);
        timer = setTimeout(show, tip.classList.contains("on") ? 0 : 260, cell);
      });
      cell.addEventListener("mouseleave", hide);
      cell.addEventListener("click", hide); // 跳んできたコマが札に隠れないように
    }
  }

  // ---------- 成績と結果の画面 ----------

  const SPREAD = "cubic-bezier(0.2, 0.9, 0.25, 1)";

  // レーダーチャートの面が中心から広がり、点が順に出る
  function drawRadar(svg) {
    const spoke = svg.querySelector("line.grid");
    const origin = `${spoke.getAttribute("x1")}px ${spoke.getAttribute("y1")}px`;
    const runs = [...svg.querySelectorAll(".area")].map((area) => {
      area.style.transformOrigin = origin;
      return area.animate([{ transform: "scale(0)", opacity: 0 }, { transform: "scale(1)", opacity: 1 }], { duration: 750, delay: 80, fill: "backwards", easing: SPREAD });
    });
    svg.querySelectorAll(".dot").forEach((dot, i) => runs.push(dot.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: 480 + i * 45, fill: "backwards" })));
    whenSeen(svg, runs);
  }

  // 得点の棒が左からのびる
  function drawBar(box) {
    const bar = box.querySelector("i");
    if (!bar) return;
    bar.style.transformOrigin = "left";
    whenSeen(box, [bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 800, delay: 120, fill: "backwards", easing: SPREAD })]);
  }

  // 画面の外にあるものは、見える所に来るまで待たせる
  function whenSeen(box, runs) {
    if (box.getBoundingClientRect().top < window.innerHeight) return;
    for (const run of runs) run.pause();
    const watcher = new IntersectionObserver((seen) => {
      if (!seen.some((s) => s.isIntersecting)) return;
      watcher.disconnect();
      for (const run of runs) run.play();
    }, { threshold: 0.25 });
    watcher.observe(box);
  }

  // 画面が変わったら、うっすらと現れるようにする。問題を解く画面は、すぐに読めるようそのまま出す
  const root = document.getElementById("app");
  let shown = "";
  let isCarried = false; // チップが跳んできた画面。全体ではなく、チップのほかだけをうっすら現す
  new MutationObserver(() => {
    const name = root.className;
    const isNew = name !== shown;
    const isFirst = shown === "";
    shown = name;
    if (calm.matches || /quiz/.test(name)) return;
    const isFlying = isCarried;
    isCarried = false;
    if (isNew && !isFirst && !isFlying) root.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: "ease-out" });
    if (/done|score-page/.test(name)) {
      for (const el of root.querySelectorAll(":is(.radar, .meter, .gauge):not([data-drawn])")) {
        el.dataset.drawn = "";
        if (el.matches(".radar")) drawRadar(el);
        else drawBar(el);
      }
    }
  }).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ["class"] });

  // ---------- ようこそ → 受験日 → トップ画面 ----------

  const SPRING = "cubic-bezier(0.2, 1.5, 0.4, 1)";

  // 下から少しせり上がりながら現れる
  function rise(items, delay, step = 0) {
    [...items].forEach((el, i) => el.animate([{ opacity: 0, translate: "0 16px" }, { opacity: 1, translate: "0 0" }], { duration: 420, delay: delay + i * step, fill: "backwards", easing: SPREAD }));
  }

  // チップが端子に飛び降りると、そこから配線がのび、分野の名前がともっていく
  FE.shineWelcome = function (root) {
    const mine = begin(root);
    if (calm.matches) return;
    const hero = root.querySelector(".hero");
    const chip = hero.querySelector(".chip");
    const hub = hero.querySelector(".hub");
    const LANDED = 520;
    hub.animate([{ opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1 }], { duration: 360, fill: "backwards", easing: SPRING });
    chip.animate([{ opacity: 0, translate: "0 -90px" }, { opacity: 1, offset: 0.4 }, { opacity: 1, translate: "0 0" }], { duration: LANDED - 160, delay: 160, fill: "backwards", easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" });
    land(chip, LANDED);
    wave(chip, LANDED + 420);
    // 着地した勢いが、輪になって広がる
    const ripple = hub.cloneNode();
    ripple.setAttribute("class", "ripple");
    hub.after(ripple);
    ripple.animate([{ opacity: 0.7, scale: 1 }, { opacity: 0, scale: 1.45 }], { duration: 700, delay: LANDED, easing: "ease-out" }).finished.catch(() => {}).then(() => ripple.remove());
    const wires = [...hero.querySelectorAll(".traces g")];
    wires.forEach((g, i) => {
      const delay = LANDED + 40 + Math.abs((i % 5) - 2) * 110; // 真ん中の線から、左右同時にのびる
      const path = g.querySelector("path");
      const length = path.getTotalLength();
      path.animate([{ strokeDasharray: length, strokeDashoffset: length }, { strokeDasharray: length, strokeDashoffset: 0 }], { duration: 480, delay, fill: "backwards", easing: "ease-out" });
      g.querySelector("circle").animate([{ opacity: 0, scale: 0 }, { opacity: 1, scale: 1 }], { duration: 320, delay: delay + 400, fill: "backwards", easing: SPRING });
      g.querySelector("text").animate([{ opacity: 0, translate: `${i < 5 ? 14 : -14}px 0` }, { opacity: 1, translate: "0 0" }], { duration: 320, delay: delay + 460, fill: "backwards", easing: "ease-out" });
    });
    root.querySelectorAll("h1 span").forEach((c, i) => c.animate([{ opacity: 0, translate: "0 26px" }, { opacity: 1, translate: "0 0" }], { duration: 480, delay: LANDED + 60 + i * 70, fill: "backwards", easing: SPRING }));
    rise(root.querySelectorAll(":scope > p, :scope > .primary"), LANDED + 360, 110);
    chip.addEventListener("click", () => FE.pop(hero));
    greet(mine, chip, wires);
  };

  // そのあとは、分野へ順に電流を送り、ときどき前足を振る
  async function greet(mine, chip, wires) {
    await wait(1900);
    if (!isOn(mine)) return;
    sheen(app.querySelector(".primary"));
    for (let i = 0; isOn(mine); i++) {
      if (!document.hidden) {
        pulse(wires[(i * 7) % wires.length], FE.view.isPhone() ? 5 : 2.4);
        if (i % 9 === 8) wave(chip, 0);
      }
      await wait(620);
    }
  }

  // 画面を変える前に、チップと選んだ日の場所を覚える
  FE.leave = function (root) {
    if (calm.matches || !/^(home|welcome)/.test(root.className)) return null;
    const chip = root.querySelector(".hero .chip, .guide .chip")?.getBoundingClientRect();
    if (!chip || chip.bottom < 0) return null;
    const day = root.querySelector(".days .decided");
    return { page: root.className, chip, day: day && { box: day.getBoundingClientRect(), text: day.textContent } };
  };

  // チップが、前の画面の場所から弧を描いて跳んでくる。通ったあとに端子が残って消える。着地までの時間を返す
  function carry(chip, from) {
    isCarried = true;
    const to = chip.getBoundingClientRect();
    const foot = (r) => [r.left + r.width / 2, r.top + r.height * 0.95];
    const a = foot(from);
    const b = foot(to);
    const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const duration = Math.min(700, 400 + far * 0.4);
    const points = arc(a, b, Math.min(90, 26 + far * 0.16));
    const grow = from.width / to.width;
    const holder = chip.parentElement;
    holder.style.zIndex = 5;
    chip.animate(points.map(([x, y, t]) => ({ translate: `${x - b[0]}px ${y - b[1]}px`, scale: 1 + (grow - 1) * (1 - t) })), { duration, easing: "cubic-bezier(0.35, 0.1, 0.5, 1)" })
      .finished.catch(() => {}).then(() => { holder.style.zIndex = ""; });
    land(chip, duration);
    wave(chip, duration + 250);
    if (far > 120) {
      for (const [x, y, t] of points.filter((_, i) => i % 2 === 1)) {
        const dot = leaveBehind("trail", x, y - to.height * 0.42);
        dot.animate([{ opacity: 0, scale: 0 }, { opacity: 0.9, scale: 1, offset: 0.3 }, { opacity: 0, scale: 0.3 }], { duration: 620, delay: duration * t, fill: "both" }).finished.catch(() => {}).then(() => dot.remove());
      }
    }
    return duration;
  }

  // 画面の上に、少しの間だけ置く部品
  function leaveBehind(name, x, y) {
    const el = document.createElement("i");
    el.className = name;
    el.setAttribute("aria-hidden", "true");
    el.style.left = `${x}px`;
    el.style.top = `${y}px`;
    app.append(el);
    return el;
  }

  // 受験日の画面。from は FE.leave が覚えた前の画面（なければ null）
  FE.shinePicker = function (root, from) {
    const mine = begin(root);
    if (calm.matches) return;
    const landed = from ? carry(root.querySelector(".guide .chip"), from.chip) : 0;
    rise(root.querySelectorAll("h1, .calendar, .actions"), 40, 90);
    root.querySelector(".bubble").animate([{ opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1 }], { duration: 340, delay: landed * 0.8, fill: "backwards", easing: SPRING });
    // 日が、左上からななめに現れる
    const days = root.querySelectorAll(".days button");
    const start = parseInt(days[0].style.gridColumnStart, 10) - 1;
    days.forEach((day, i) => {
      const at = start + i;
      day.animate([{ offset: 0, opacity: 0, scale: 0.6 }], { duration: 300, delay: 200 + (Math.floor(at / 7) + (at % 7)) * 26, fill: "backwards", easing: SPREAD });
    });
    blink(mine);
  };

  // 月を変えたとき、進む向きに合わせて少しすべる
  FE.turnMonth = function (days, side) {
    if (calm.matches || side === 0) return;
    days.animate([{ opacity: 0, translate: `${side * 14}px 0` }, { opacity: 1, translate: "0 0" }], { duration: 240, easing: SPREAD });
  };

  // 今日から選んだ日まで、配線がともっていく。before（前に選んでいた日）までの線は、もうともっている
  FE.lightWay = function (root, before) {
    if (calm.matches) return;
    const chosen = root.querySelector(".days [aria-pressed=true]");
    const way = [...root.querySelectorAll(".days .way")].filter((day) => !before || day.dataset.day >= before);
    const step = Math.min(34, 520 / (way.length || 1));
    way.forEach((day, i) => day.animate([{ scale: "0 1" }, { scale: "1 1" }], { duration: step, delay: i * step, fill: "backwards", pseudoElement: "::after" }));
    chosen.animate([{ scale: 0.8 }, { scale: 1.14, offset: 0.55 }, { scale: 1 }], { duration: 260, easing: "ease-out" });
    chosen.animate([{ boxShadow: "0 0 0 0 rgb(210 60 10 / 0.5)" }, { boxShadow: "0 0 0 12px rgb(210 60 10 / 0)" }], { duration: 620, delay: way.length * step, easing: "ease-out" });
    if (before) return;
    // 初めて選んだとき
    bounce(root.querySelector(".guide .chip"));
    sheen(root.querySelector("[data-act=decide]"));
  };

  // 受験日の画面から、トップ画面に着いたとき
  FE.arrive = function (from) {
    if (!from || from.page === app.className) return;
    window.scrollTo(0, 0);
    carry(app.querySelector(".hello .chip-button .chip"), from.chip);
    for (const el of app.querySelectorAll(":scope > :not(.hello, .trail), .hello :is(.bubble, .stats, .dates)")) {
      el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
    }
    if (from.day) flyDay(from.day);
  };

  // 選んだ日が飛んできて、「受験日まで」の数字になる
  function flyDay({ box, text }) {
    const goal = app.querySelector(".until dd");
    const to = goal.getBoundingClientRect();
    const a = [box.left + box.width / 2, box.top + box.height / 2];
    const b = [to.left + to.width / 2, to.top + to.height / 2];
    const duration = Math.min(820, 520 + Math.hypot(b[0] - a[0], b[1] - a[1]) * 0.4);
    const card = leaveBehind("day-card num", ...b);
    card.textContent = text;
    card.animate(arc(a, b, 60).map(([x, y, t]) => ({ translate: `${x - b[0]}px ${y - b[1]}px`, scale: 1.1 - 0.5 * t, opacity: t < 0.9 ? 1 : 0.2 })), { duration, fill: "both", easing: "cubic-bezier(0.35, 0.1, 0.5, 1)" })
      .finished.catch(() => {}).then(() => card.remove());
    goal.animate([{ scale: 1 }, { scale: 1.3, offset: 0.35 }, { scale: 1 }], { duration: 460, delay: duration - 60, easing: "ease-out" });
  }

  // トップ画面を描いたあとに呼ぶ。solved は解いた問題の数、tipHtml(科目, 分野) はマスに重ねて出す成績
  FE.shine = async function (home, solved, tipHtml) {
    const mine = begin(home);
    drawScenery();
    bindTips(tipHtml);
    stayAwake();
    const isNew = solved !== lastSolved;
    lastSolved = solved;
    if (calm.matches) return;
    blink(mine);
    if (isNew) {
      drawInScenery();
      await powerOn();
      if (!isOn(mine)) return;
      sheen();
    }
    twinkle(mine);
    keepFlowing(mine);
  };
})(window.FE);
