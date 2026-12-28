// 初めて開いたときの、短いオープニング（約5秒）。「ようこそ」の前に、合格までの道のりを見せる。
// トップ画面の盤面と同じ点・配線・マスを使い、チップが「図で見て → 声で聞いて → くり返し解いて」とマスを進み、
// 合格ラインまで配線がつながると、点の光が画面じゅうに広がる。押すか、キーを押すと、いつでも飛ばせる。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const HOP = 460; // 1回跳ぶ時間
  const REST = 300; // 着いてから、次に跳ぶまで

  // 横長の画面と縦長の画面で、マスの並べ方を変える。size は [幅, 高さ]、stops は [x, y]、line は配線
  // label は、マスの文字を置く所（under: 下、right: 横）、end は最後の文字の位置
  const WIDE = {
    size: [1200, 600], r: 40, goalR: 56, chip: 122, end: [780, 542],
    stops: [[120, 460], [350, 400], [580, 340], [810, 280], [1060, 190]],
    line: ["M120 460H200L260 400H350", "M350 400H430L490 340H580", "M580 340H660L720 280H810", "M810 280H890L980 190H1060"],
    label: ["under", "under", "under"],
  };
  const TALL = {
    size: [360, 640], r: 31, goalR: 42, chip: 84, end: [180, 622],
    stops: [[60, 548], [130, 460], [60, 364], [130, 268], [250, 140]],
    line: ["M60 548V530L130 460", "M130 460V434L60 364", "M60 364V338L130 268", "M130 268V230L220 140H250"],
    label: ["right", "right", "right"],
  };

  const POINTS = [
    { icon: "photo", text: "図で見て", detail: "全問にイメージ図" },
    { icon: "speaker", text: "声で聞いて", detail: "授業のような解説" },
    { icon: "repeat", text: "くり返し解いて", detail: "過去問と予想問題" },
  ];

  function roadHtml(plan) {
    const [w, h] = plan.size;
    const { r, goalR } = plan;
    const labelAt = (side) => (side === "under" ? { x: 0, y: r + 34, anchor: "middle" } : { x: r + 14, y: -2, anchor: "start" });
    const icon = (name) => FE.icon(name).replace(/^<svg class="il-icon"/, `<svg class="icon" x="${-r * 0.52}" y="${-r * 0.52}" width="${r * 1.04}" height="${r * 1.04}"`);
    const pads = POINTS.map((p, i) => {
      const at = labelAt(plan.label[i]);
      const step = plan === WIDE ? 28 : 19;
      return `<g class="spot" transform="translate(${plan.stops[i + 1]})"><g class="disc"><circle class="rail" r="${r}"/>${icon(p.icon)}</g>
        <g class="label"><text x="${at.x}" y="${at.y}" text-anchor="${at.anchor}">${p.text}</text><text class="detail" x="${at.x}" y="${at.y + step}" text-anchor="${at.anchor}">${p.detail}</text></g></g>`;
    }).join("");
    const goal = plan.stops[4];
    return `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true">
        <g class="base">${plan.line.map((d) => `<path d="${d}"/>`).join("")}</g>
        <g class="lit">${plan.line.map((d) => `<path d="${d}"/>`).join("")}</g>
        <g class="spot first" transform="translate(${plan.stops[0]})"><g class="disc"><circle class="rail" r="${r * 0.62}"/></g></g>
        ${pads}
        <g class="spot gate" transform="translate(${goal})"><g class="disc"><circle class="rail" r="${goalR}"/><circle class="gone" r="${goalR}" pathLength="100" transform="rotate(-90)"/>
          <text class="score" y="${goalR * 0.14}" text-anchor="middle">0</text><text class="unit" y="${goalR * 0.52}" text-anchor="middle">合格ライン</text></g></g>
        <text class="finale" x="${plan.end[0]}" y="${plan.end[1]}" text-anchor="middle">${[..."合格ルート、開通！"].map((c) => `<tspan>${c}</tspan>`).join("")}</text>
      </svg>`;
  }

  // 点の上に広がる光の輪。チップが着地した所から広がる。動かない点は、css の模様（.dots）で出す
  // 画面いっぱいの canvas はスマホでは重いので、輪があるときだけ出し、細かさも下げる
  function glowOf(canvas) {
    const GAP = 22;
    const scale = FE.view.isPhone() ? 1 : Math.min(2, window.devicePixelRatio || 1);
    const w = window.innerWidth;
    const h = window.innerHeight;
    canvas.width = w * scale;
    canvas.height = h * scale;
    const c = canvas.getContext("2d");
    c.scale(scale, scale);
    c.fillStyle = "#0f9d63";
    let waves = [];
    let isRunning = false;

    function drawWave({ x: cx, y: cy, reach, band, size }, t) {
      const r = reach * (1 - (1 - t) ** 2);
      // 輪の近くにある点だけを描く
      const first = (at) => Math.max(GAP / 2, Math.ceil((at - r - band) / GAP) * GAP - GAP / 2);
      for (let y = first(cy); y < Math.min(h, cy + r + band); y += GAP) {
        for (let x = first(cx); x < Math.min(w, cx + r + band); x += GAP) {
          const near = 1 - Math.abs(Math.hypot(x - cx, y - cy) - r) / band;
          if (near <= 0) continue;
          c.globalAlpha = near * (1 - t * t);
          c.beginPath();
          c.arc(x, y, 1.4 + near * size, 0, 7);
          c.fill();
        }
      }
    }

    function draw(now) {
      waves = waves.filter((wave) => now - wave.at < wave.life);
      isRunning = waves.length > 0 && canvas.isConnected;
      canvas.hidden = !isRunning;
      if (!isRunning) return;
      requestAnimationFrame(draw);
      c.clearRect(0, 0, w, h);
      for (const wave of waves) if (now > wave.at) drawWave(wave, (now - wave.at) / wave.life); // 描く時刻は、始めた時刻より少し前になることがある
    }

    return {
      wave(x, y, isBig) {
        waves.push({ x, y, at: performance.now(), life: isBig ? 1500 : 800, reach: isBig ? Math.hypot(w, h) : 190, band: isBig ? 170 : 60, size: isBig ? 3 : 2.2 });
        if (!isRunning) requestAnimationFrame(draw);
        isRunning = true;
      },
      stop() { waves = []; },
    };
  }

  // root: 「ようこそ」の画面。終わるか飛ばすと、最後にチップがいた場所を onEnd に渡す
  FE.playOpening = function (root, onEnd) {
    const { arc, land, SPRING, SPREAD } = FE.motion;
    const plan = window.innerWidth > window.innerHeight * 1.05 ? WIDE : TALL;
    const [w, h] = plan.size;
    const cover = document.createElement("div");
    cover.className = `opening ${plan === TALL ? "tall" : window.innerHeight < 450 ? "wide short" : "wide"}`;
    cover.style.setProperty("--ratio", w / h);
    cover.innerHTML = `<i class="dots"></i><canvas aria-hidden="true" hidden></canvas><div class="road">${roadHtml(plan)}<div class="runner">${FE.chipSvg("normal")}</div></div>
      <button type="button">スキップ</button>`;
    root.append(cover);
    const $ = (selector) => cover.querySelector(selector);
    const $$ = (selector) => [...cover.querySelectorAll(selector)];
    const road = $(".road");
    const runner = $(".runner");
    const glow = glowOf($("canvas"));
    let isOver = false;

    const box = road.getBoundingClientRect();
    const k = box.width / w; // 図の1が、画面の何pxか
    const place = ([x, y]) => [box.left + x * k, box.top + y * k];
    // チップの足元が、マスの上のふちに来る所
    const foot = (i) => [plan.stops[i][0], plan.stops[i][1] - (i === 0 ? plan.r * 0.62 : i === 4 ? plan.goalR : plan.r) * 0.72];
    const stand = (i) => {
      const [x, y] = foot(i);
      Object.assign(runner.style, { left: `${(x / w) * 100}%`, top: `${(y / h) * 100}%`, width: `${(plan.chip / w) * 100}%` });
    };
    stand(0);

    function finish() {
      if (isOver) return;
      isOver = true;
      glow.stop();
      window.removeEventListener("keydown", onKey, true);
      const at = runner.firstElementChild.getBoundingClientRect();
      runner.style.visibility = "hidden";
      cover.classList.add("leaving"); // 下の画面を、すぐに押せるようにする
      onEnd(at);
      cover.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 320, fill: "forwards", easing: "ease-out" }).finished.catch(() => {}).then(() => cover.remove());
    }
    // 押すか、キーを押すと飛ばせる。飛ばしたキーで、下の「はじめる」まで押さないようにする
    function onKey(e) {
      if (e.ctrlKey || e.altKey || e.metaKey || /^(Tab|Shift|F\d+)$/.test(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      finish();
    }
    cover.addEventListener("click", finish);
    window.addEventListener("keydown", onKey, true);

    const discs = $$(".spot > .disc");
    const draw = (path, duration, delay = 0) => {
      const length = path.getTotalLength();
      return path.animate([{ strokeDasharray: length, strokeDashoffset: length }, { strokeDasharray: length, strokeDashoffset: 0 }], { duration, delay, fill: "both", easing: "ease-in-out" });
    };
    const show = (el, delay) => el.animate([{ opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1 }], { duration: 380, delay, fill: "backwards", easing: SPRING });

    // 合格ラインのマスに、道のりに合わせて点がたまっていく
    let points = 0;
    let isPassed = false;
    function count(to, duration) {
      const first = points;
      const started = performance.now();
      const text = $(".score");
      const gone = $(".gone");
      points = to;
      (function step(now) {
        if (isOver || isPassed || !cover.isConnected) return;
        const t = Math.min(1, Math.max(0, (now - started) / duration));
        const value = first + (to - first) * t;
        text.textContent = Math.round(value / 10) * 10;
        gone.style.strokeDasharray = `${value / 6} 100`;
        gone.style.opacity = value > 0 ? 1 : 0;
        if (t < 1) requestAnimationFrame(step);
      })(started);
    }

    // i 番目のマスへ、配線をのばしながら跳ぶ
    async function hopTo(i) {
      const a = foot(i - 1);
      const b = foot(i);
      draw($$(".lit path")[i - 1], HOP).effect.target.style.opacity = 1;
      stand(i);
      const frames = arc([a[0] - b[0], a[1] - b[1]], [0, 0], plan === WIDE ? 74 : 40).map(([x, y]) => ({ translate: `${x * k}px ${y * k}px` }));
      runner.animate(frames, { duration: HOP, easing: "cubic-bezier(0.35, 0.1, 0.5, 1)" });
      count(i * 150, HOP);
      await wait(HOP);
      if (isOver) return;
      land(runner.firstElementChild, 0);
      glow.wave(...place(plan.stops[i]), i === 4);
      const spot = $$(".spot")[i];
      spot.classList.add("on");
      discs[i].animate([{ scale: 1 }, { scale: 1.16, offset: 0.35 }, { scale: 1 }], { duration: 420, easing: "ease-out" });
      const label = spot.querySelector(".label");
      if (label) {
        label.classList.add("on");
        label.animate([{ opacity: 0, translate: "0 12px" }, { opacity: 1, translate: "0 0" }], { duration: 360, easing: SPREAD });
      }
    }

    (async () => {
      // 初めに、合格ラインまでの道が灰色で見える
      $(".dots").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" });
      $$(".base path").forEach((path, i) => draw(path, 260, 120 + i * 130));
      discs.forEach((disc, i) => show(disc, 80 + i * 130));
      runner.animate([{ opacity: 0, translate: `0 ${-110 * k}px` }, { opacity: 1, offset: 0.4 }, { opacity: 1, translate: "0 0" }], { duration: 380, delay: 260, fill: "backwards", easing: "cubic-bezier(0.5, 0, 0.9, 0.6)" });
      land(runner.firstElementChild, 640);
      await wait(640);
      if (isOver) return;
      glow.wave(...place(plan.stops[0]));
      $$(".spot")[0].classList.add("on");
      await wait(420);
      for (let i = 1; i <= 4 && !isOver; i++) {
        await hopTo(i);
        if (i < 4) await wait(REST);
      }
      if (isOver) return;
      // 合格ラインに着いた
      isPassed = true;
      $(".gate").classList.add("passed");
      $(".score").textContent = "合格";
      runner.innerHTML = FE.chipSvg("hello");
      runner.animate([{ translate: "0 0" }, { translate: `0 ${-26 * k}px`, offset: 0.45 }, { translate: "0 0" }], { duration: 460, delay: 60, easing: "ease-out" });
      FE.cheerAt(...place(plan.stops[4]), k);
      $(".finale").classList.add("on");
      $$(".finale tspan").forEach((c, i) => c.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 160, delay: 120 + i * 45, fill: "backwards" }));
      $(".finale").animate([{ scale: 0.7 }, { scale: 1.06, offset: 0.6 }, { scale: 1 }], { duration: 560, delay: 120, fill: "backwards", easing: "ease-out" });
      await wait(1750);
      finish();
    })();
  };
})(window.FE);
