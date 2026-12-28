// 連続正解のカウントと演出。答えた直後だけ出し、次の問題へ進んだらすぐ片づける。
// 数え方は実績バッジ（reward.js の follow）と同じ。学習をまたいで続き、間違えたら0に戻る。
// 流れ: 正解の選択肢から電流が走る → 札が出て、数字が着地する → 粒が飛ぶ → 札が上の帯のカウントへ入る
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)");

  // ---------- 数え方と段階 ----------

  // now は今の連続、past は今の連続が始まる前までの最高。
  // 分けておかないと、最高に並んだだけのときも「新記録」になってしまう
  FE.runOf = function (answers) {
    let now = 0;
    let past = 0;
    for (const a of answers) {
      if (a[2] === 1) now++;
      else {
        past = Math.max(past, now);
        now = 0;
      }
    }
    return { now, past };
  };

  // 節目の数。30問からは10問ごと
  const GOALS = [3, 5, 10, 15, 20, 30];
  const goalFrom = (n) => GOALS.find((g) => g >= n) || Math.ceil(n / 10) * 10; // n 以上で、いちばん近い節目
  const goalBefore = (n) => (n > 40 ? goalFrom(n) - 10 : GOALS.filter((g) => g < n).at(-1) || 0);
  const isGoalAt = (n) => n > 0 && n === goalFrom(n);

  // 演出の段階（1〜8）。from 問からその段階になる
  const LEVELS = [1, 2, 5, 10, 15, 20, 30, 50];
  const levelOf = (n) => LEVELS.filter((from) => from <= n).length;

  const any = (list) => list[Math.floor(Math.random() * list.length)];
  // 節目のひとこと。チップがとなりで喜んで、応援している言葉（です・ます）にする。
  // 命令に聞こえる言い方（「行け！」「その調子！」）や、言い切りのかけ声にはしない。
  // 12文字まで（幅375px のスマホで、チップの横に1行で入り、弾んでも札からはみ出さない長さ）
  const WORDS = {
    3: ["いい調子ですね！", "波に乗ってきましたね！", "いい流れが来ていますね！"],
    5: ["絶好調ですね！ すごい！", "わくわくしてきました！", "しっぽがピカピカです！"],
    10: ["お見事です！ 感動です！", "隣で見ていて幸せです！", "2桁達成、すごいです！"],
    15: ["強すぎて、びっくりです！", "思わず見とれちゃいます！", "努力が実っていますね！"],
    20: ["達人の仲間入りですね！", "拍手が止まりません！", "チップも大興奮です！"],
    30: ["合格ルート、独走中です！", "先生も驚く実力ですね！", "今日はもう、お祭りです！"],
    50: ["伝説を見ちゃいました！", "夢みたいです！ 最高！", "感動で、泣きそうです！"],
    more: ["まだまだ伸びますね！", "どこまでも応援します！", "ずっと見ていたいです！"], // 40問と、60問から先
    miss: ["大丈夫、ここからまた一緒に！", "ナイスチャレンジでした！", "間違えた分だけ、強くなれますよ！"],
  };
  // 同じ言葉が続かないように、順番に出す。どれから始めるかは、開くたびに変わる
  const turns = {};
  function wordFor(name) {
    const list = WORDS[name];
    turns[name] = (turns[name] ?? Math.floor(Math.random() * list.length)) + 1;
    return list[turns[name] % list.length];
  }
  const wordOf = (n) => (isGoalAt(n) ? wordFor(WORDS[n] ? n : "more") : `あと${goalFrom(n) - n}問で、${goalFrom(n)}問連続ですね！`);

  // 新記録の印は、早すぎてうるさくならないよう、5問から付ける
  const isRecord = (n, past) => n >= 5 && n > past;
  // 間違えて止まったときのひとこと。新記録を出していたか、あと少しだったか、それ以外かで変える
  function missWord(n, past) {
    if (isRecord(n, past)) return "でも、新記録です！ すごいです！";
    const rest = past + 1 - n;
    return past >= 5 && rest <= 3 ? `惜しかったです！ 新記録まで、あと${rest}問でした！` : wordFor("miss");
  }

  // ---------- 上の帯のカウントと、ふちの配線 ----------

  FE.runHtml = (n) => `<p class="combo-now">${FE.icon("bolt")}連続正解 <b class="num">${n}</b></p><span class="combo-line" aria-hidden="true"></span>`;

  // 帯の下のふちを、次の節目までの1本の配線にする。isNext は、次の問題を出すとき（節目に着いていたら、次の区間へ移る）
  function showCount(app, n, isNext) {
    const box = app.querySelector(".combo-now");
    const line = app.querySelector(".combo-line");
    const from = goalBefore(isNext ? n + 1 : n);
    const to = goalFrom(isNext ? n + 1 : n);
    const isFirst = line.childElementCount === 0;
    if (n > 0 || isFirst) {
      const name = `${from}-${to}`;
      if (line.dataset.range !== name) {
        line.dataset.range = name;
        line.innerHTML = `<b></b>${Array.from({ length: to - from }, (_, i) => `<i style="left:${((i + 1) / (to - from)) * 100}%"></i>`).join("")}`;
      }
    }
    const lit = n === 0 ? 0 : n - from; // 間違えたときは、同じ区間のまま明かりだけが消える
    const nodes = [...line.querySelectorAll("i")];
    nodes.forEach((x, i) => x.classList.toggle("on", i < lit));
    line.style.setProperty("--reach", n === 0 ? 0 : lit / nodes.length);
    for (const x of [box, line]) {
      x.dataset.level = levelOf(n);
      x.classList.toggle("off", n === 0); // 0のときは、場所だけ空けておく
      x.classList.toggle("near", Boolean(isNext) && n + 1 >= 5 && isGoalAt(n + 1)); // 次に正解すると節目に届く
    }
    box.querySelector("b").textContent = n;
    if (isFirst && n > 0 && !calm.matches) line.firstChild.animate([{ width: 0 }, {}], { duration: 700, easing: "ease-out" });
    return box;
  }
  FE.showRun = (app, n) => showCount(app, n, true);

  // ---------- 飛び散る部品 ----------

  const GREEN = ["#0f9d63", "#5fe0a8", "#0f9d63"];
  const GOLD = ["#ffc93c", "#0f9d63", "#ffdf85"];
  const FULL = ["#ffc93c", "#e2492f", "#0f9d63", "#2f7de1", "#5fe0a8"];
  const SHAPES = {
    dot(c, r) {
      c.beginPath();
      c.arc(0, 0, r * 0.7, 0, 7);
      c.fill();
    },
    // 火花。飛んでいく向きに、尾を引く
    spark(c, r, p) {
      const tail = Math.min(26, Math.hypot(p.vx, p.vy) * 0.045);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(-tail, 0);
      c.lineWidth = r * 0.6;
      c.stroke();
    },
    // 盤面と同じ、丸い端子
    ring(c, r) {
      c.beginPath();
      c.arc(0, 0, r, 0, 7);
      c.lineWidth = r * 0.75;
      c.stroke();
    },
    // 折れた配線
    wire(c, r) {
      c.beginPath();
      c.moveTo(-r * 1.8, r * 0.7);
      c.lineTo(-r * 0.3, r * 0.7);
      c.lineTo(r, -r * 0.7);
      c.lineTo(r * 1.9, -r * 0.7);
      c.lineWidth = r * 0.6;
      c.stroke();
    },
    // チップの首に付いている IC チップ
    ic(c, r) {
      c.fillStyle = "#ffc93c";
      c.fillRect(-r * 1.6, -r * 0.65, r * 3.2, r * 0.35);
      c.fillRect(-r * 1.6, r * 0.3, r * 3.2, r * 0.35);
      c.fillRect(-r, -r, r * 2, r * 2);
      c.fillStyle = "#1c2630";
      c.fillRect(-r * 0.45, -r * 0.45, r * 0.9, r * 0.9);
    },
    // 足あと
    paw(c, r) {
      c.beginPath();
      c.ellipse(0, r * 0.4, r * 0.85, r * 0.65, 0, 0, 7);
      c.fill();
      for (const [x, y] of [[-0.95, -0.35], [-0.35, -0.85], [0.35, -0.85], [0.95, -0.35]]) {
        c.beginPath();
        c.arc(x * r, y * r, r * 0.3, 0, 7);
        c.fill();
      }
    },
  };

  let sky = null; // { canvas, parts }

  function addParts(parts) {
    if (!sky) {
      const canvas = document.createElement("canvas");
      const scale = Math.min(2, window.devicePixelRatio || 1);
      canvas.className = "combo-sky";
      canvas.setAttribute("aria-hidden", "true");
      canvas.width = window.innerWidth * scale;
      canvas.height = window.innerHeight * scale;
      document.body.append(canvas);
      sky = { canvas, parts: [], scale, last: performance.now() };
      requestAnimationFrame(drawSky);
    }
    for (const p of parts) sky.parts.push({ vx: 0, vy: 0, fall: 0, drag: 1.7, age: 0, turn: 0, spin: 0, ...p });
  }
  // 1か所から飛ばす。angle は向き（上が -90度）、spread は広がり、wait は飛び出すまでの秒数
  function burst({ x, y, count, angle = -90, spread = 360, speed = 420, colors, shapes, wait = 0, fall = 760, drag = 1.7 }) {
    addParts(Array.from({ length: count }, () => {
      const a = ((angle + (Math.random() - 0.5) * spread) * Math.PI) / 180;
      const v = speed * (0.45 + Math.random() * 0.75);
      return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, fall, drag, wait, life: 0.9 + Math.random() * 0.8, r: 4 + Math.random() * 4.5, turn: Math.random() * 6, spin: (Math.random() - 0.5) * 9, color: any(colors), shape: any(shapes) };
    }));
  }
  // 下から打ち上がって、(x, y) で開く花火
  function rocket(x, y, count, wait) {
    const RISE = 0.42;
    const color = any(FULL);
    addParts([{ path: [x + (Math.random() - 0.5) * 120, window.innerHeight + 10, x, y], wait, life: RISE, r: 5, color, shape: "dot" }]);
    if (Math.random() < 0.4) burstPaw(x, y, color, wait + RISE); // ときどき、足あとの形に開く
    else burst({ x, y, count, colors: [color, "#ffdf85"], shapes: ["spark", "spark", "dot"], speed: 620, wait: wait + RISE, fall: 260, drag: 2.4 });
  }
  function burstPaw(x, y, color, wait) {
    const put = (cx, cy, rx, ry, count) => Array.from({ length: count }, (_, i) => {
      const a = (i / count) * Math.PI * 2;
      return { x, y, vx: (cx + Math.cos(a) * rx) * 330, vy: (cy + Math.sin(a) * ry) * 330, fall: 90, drag: 2.6, wait, life: 1.35, r: 5, color, shape: "dot" };
    });
    addParts([[0, 0.45, 0.72, 0.52, 16], [-0.95, -0.3, 0.2, 0.26, 6], [-0.35, -0.8, 0.2, 0.26, 6], [0.35, -0.8, 0.2, 0.26, 6], [0.95, -0.3, 0.2, 0.26, 6]].flatMap((x) => put(...x)));
  }
  // 札から飛ばす粒。節目では、3つの飛び方のどれかになる
  function fling(kind, { x, y, half, count, ...rest }) {
    if (kind === "fountain") {
      // 札の左右から噴き上がる
      for (const s of [-1, 1]) burst({ ...rest, x: x + s * half, y, count: Math.round(count / 2), angle: -90 + s * 14, spread: 50, speed: rest.speed * 1.5, fall: 1000 });
    } else if (kind === "swirl") {
      // うずを巻きながら広がる
      const turn = any([-1, 1]);
      addParts(Array.from({ length: count }, (_, i) => {
        const a = (i / count) * Math.PI * 6;
        const v = rest.speed * (0.55 + 0.6 * (i / count));
        return { x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, curl: turn * 3.4, fall: 120, drag: 1.5, wait: rest.wait + (i / count) * 0.22, life: 1.1 + Math.random() * 0.5, r: 4 + Math.random() * 4.5, spin: turn * 5, color: any(rest.colors), shape: any(rest.shapes) };
      }));
    } else burst({ ...rest, x, y, count });
  }
  // チップの足あとが、画面を左下から右上へ横切る
  function walk(wait) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const steps = Math.max(8, Math.min(18, Math.round(w / 90)));
    const at = (k) => ({ x: w * (0.03 + 0.94 * k), y: h * (0.94 - 0.5 * k) - Math.sin(k * Math.PI) * h * 0.1 });
    addParts(Array.from({ length: steps }, (_, i) => {
      const a = at(i / steps);
      const b = at((i + 1) / steps);
      const turn = Math.atan2(b.y - a.y, b.x - a.x);
      const side = i % 2 === 0 ? 13 : -13;
      return { x: a.x - Math.sin(turn) * side, y: a.y + Math.cos(turn) * side, wait: wait + i * 0.075, life: 1.3, r: 13, turn: turn + Math.PI / 2, isStamp: true, color: "#0f9d63", shape: "paw" };
    }));
  }
  function drawSky(now) {
    if (!sky) return;
    const { canvas, scale, parts } = sky;
    const dt = Math.min(0.04, (now - sky.last) / 1000);
    sky.last = now;
    const c = canvas.getContext("2d");
    c.setTransform(scale, 0, 0, scale, 0, 0);
    c.clearRect(0, 0, canvas.width, canvas.height);
    c.lineCap = c.lineJoin = "round";
    for (const p of parts) {
      if (p.wait > 0) {
        p.wait -= dt;
        continue;
      }
      p.age += dt;
      if (p.age >= p.life) continue;
      c.fillStyle = c.strokeStyle = p.color;
      c.globalAlpha = Math.min(1, (p.life - p.age) / 0.35);
      if (p.draw) {
        c.save();
        c.translate(p.x, p.y);
        p.draw(c, p.age / p.life, p.age);
        c.restore();
        continue;
      }
      if (p.path) {
        // 打ち上がる玉。通ったあとに、うすい線を残す
        const [x0, y0, x1, y1] = p.path;
        const ease = (t) => 1 - (1 - Math.max(0, t)) ** 2;
        const k = ease(p.age / p.life);
        const back = ease(p.age / p.life - 0.3);
        c.globalAlpha = 0.75;
        c.lineWidth = p.r * 0.7;
        c.beginPath();
        c.moveTo(x0 + (x1 - x0) * back, y0 + (y1 - y0) * back);
        c.lineTo(x0 + (x1 - x0) * k, y0 + (y1 - y0) * k);
        c.stroke();
        continue;
      }
      const slow = Math.exp(-p.drag * dt);
      p.vx *= slow;
      p.vy = p.vy * slow + p.fall * dt;
      if (p.curl) {
        const bend = p.curl * slow ** 3 * dt; // 向きを少しずつ変える
        [p.vx, p.vy] = [p.vx * Math.cos(bend) - p.vy * Math.sin(bend), p.vx * Math.sin(bend) + p.vy * Math.cos(bend)];
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.turn += p.spin * dt;
      c.save();
      c.translate(p.x, p.y);
      c.rotate(p.shape === "spark" ? Math.atan2(p.vy, p.vx) : p.turn);
      if (p.isStamp) {
        const size = 1 + 0.7 * Math.max(0, 1 - p.age / 0.12); // 上から「ぺた」と付く
        c.scale(size, size);
        c.globalAlpha *= 0.8;
      }
      SHAPES[p.shape](c, p.r, p);
      c.restore();
    }
    sky.parts = parts.filter((p) => p.age < p.life);
    if (sky.parts.length > 0) requestAnimationFrame(drawSky);
    else {
      canvas.remove();
      sky = null;
    }
  }

  // 着地のときに広がる輪。CSS で大きな輪を動かすと画面が引っかかるので、粒と一緒に描く
  function ripple(x, y, size, color, wait) {
    addParts([{ x, y, wait, life: 0.62, draw(c, k) {
      const open = 1 - (1 - k) ** 3;
      c.globalAlpha = 0.85 * (1 - k);
      c.strokeStyle = color;
      c.lineWidth = 2 + 9 * (1 - k);
      c.beginPath();
      c.arc(0, 0, size * (0.2 + 0.8 * open), 0, 7);
      c.stroke();
    } }]);
  }
  // 札のうしろに広がって、ゆっくり回る光
  function rays(x, y, size, wait, life) {
    addParts([{ x, y, wait, life, draw(c, k, age) {
      const open = 1 - (1 - Math.min(1, age / 0.42)) ** 3;
      const fade = c.createRadialGradient(0, 0, size * 0.15, 0, 0, size);
      fade.addColorStop(0, "rgb(255 201 60 / 0.55)");
      fade.addColorStop(1, "rgb(255 201 60 / 0)");
      c.globalAlpha = Math.min(1, ((1 - k) * life) / 0.3);
      c.fillStyle = fade;
      c.scale(open, open);
      c.rotate(age * 0.45);
      c.beginPath();
      for (let i = 0; i < 15; i++) {
        const a = (i / 15) * Math.PI * 2;
        c.moveTo(0, 0);
        c.arc(0, 0, size, a, a + 0.157);
        c.closePath();
      }
      c.fill();
    } }]);
  }

  // オープニングで、合格ラインに着いたときの光と粒。size は図の拡大率
  FE.cheerAt = function (x, y, size) {
    const n = window.innerWidth < 600 ? 0.6 : 1;
    ripple(x, y, 210 * size, "#0f9d63", 0);
    ripple(x, y, 150 * size, "#5fe0a8", 0.12);
    burst({ x, y, count: Math.round(46 * n), colors: FULL, shapes: ["dot", "ring", "wire", "ic", "paw"], speed: 620 * Math.max(0.7, size) });
    burst({ x, y, count: Math.round(20 * n), colors: GOLD, shapes: ["spark"], speed: 880 * Math.max(0.7, size), fall: 200, drag: 3 });
  };

  // 段階ごとの飛ばし方。(x, y) は札の真ん中、at は数字が着地する秒数、end は札が消える秒数。節目でない回は、控えめにする
  function throwParts(level, isGoal, { x, y, half }, at, end) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const much = (isGoal ? 1 : 0.45) * (w < 600 ? 0.7 : 1);
    const n = (count) => Math.round(count * much);
    const far = Math.min(1, 0.6 + w / 4000);
    const colors = level <= 3 ? GREEN : level === 4 ? GOLD : FULL;
    const shapes = level === 2 ? ["dot", "ring"] : level === 3 ? ["dot", "ring", "wire"] : ["dot", "ring", "wire", "ic"];
    if (isGoal) {
      const size = w < 600 ? 230 : w >= 2100 ? 400 : 310;
      if (level >= 4) rays(x, y, size, at - 0.05, end - at);
      for (let i = 0; i < (level >= 6 ? 3 : level >= 4 ? 2 : 1); i++) ripple(x, y, size, ["", "", "#0f9d63", "#0f9d63", "#ffc93c", "#e2492f", "#ffc93c", "#ffc93c", "#c04fd0"][level], at + i * 0.11);
    }
    fling(isGoal ? any(["around", "fountain", "swirl"]) : "around", { x, y, half, count: n([0, 0, 16, 34, 52, 46, 46, 50, 56][level]), colors, shapes, speed: [0, 0, 400, 520, 600, 620, 640, 660, 680][level], wait: at });
    if (isGoal && level >= 3) burst({ x, y, count: n(12 + level * 3), colors, shapes: ["spark"], speed: 900, wait: at, fall: 200, drag: 3 }); // 着地の火花
    if (level >= 5) {
      // 画面の下の左右から、ななめ上へ打ち上げる
      const side = { y: h + 10, count: n(level === 5 ? 34 : 46), spread: 34, speed: 1500 * far, colors: FULL, shapes: ["dot", "ring", "ic", "paw"], wait: at + 0.08, fall: 900 };
      burst({ ...side, x: 0, angle: -62 });
      burst({ ...side, x: w, angle: -118 });
    }
    if (level >= 5 && isGoal) walk(at + 0.25);
    if (level >= 6 && isGoal) {
      // 上から降らせる
      for (let i = 0; i < 9; i++) burst({ x: (w * (i + 0.5)) / 9, y: -14, count: n(5), angle: 90, spread: 60, speed: 260, colors: FULL, shapes: ["paw", "ic", "ring"], wait: at + 0.35 + Math.random() * 0.5, fall: 420 });
    }
    if (level >= 7) {
      const shots = isGoal ? (level === 8 ? 9 : 6) : 2;
      for (let i = 0; i < shots; i++) rocket(w * (0.12 + 0.76 * ((i * 0.37 + Math.random() * 0.2) % 1)), h * (0.14 + Math.random() * 0.36), n(34), at + 0.1 + i * 0.24);
    }
  }

  // ---------- 配線 ----------

  function putLines(name, inner) {
    const box = document.createElement("div");
    box.className = name;
    box.setAttribute("aria-hidden", "true");
    box.innerHTML = `<svg viewBox="0 0 ${window.innerWidth} ${window.innerHeight}">${inner}</svg>`;
    document.body.append(box);
    return box;
  }

  // 正解の選択肢から b（札か、上の帯のカウントの位置）まで、基板の配線の形で電流を走らせる。
  // 着く所は、札の端子（.combo-pins）の並びとそろえる
  function runSparks(app, b, level, count, time) {
    const a = app.querySelector(".choice.right").getBoundingClientRect();
    const isUp = b.top < a.top;
    const y0 = Math.max(0, Math.min(window.innerHeight, isUp ? a.top : a.bottom));
    const y1 = isUp ? b.bottom : b.top;
    const dy = y1 - y0;
    if (Math.abs(dy) < 16 || dy < 0 !== isUp) return; // 重なっていて、走らせる所がない
    const lines = Array.from({ length: count }, (_, i) => {
      const k = (i + 0.5) / count;
      const x0 = a.left + a.width * (0.12 + 0.76 * k);
      const x1 = b.left + b.width * (0.15 + 0.7 * k);
      const bend = Math.sign(dy) * Math.min(Math.abs(dy) * 0.6, Math.abs(x1 - x0)); // できるだけ45度で曲げる
      const y = y0 + (dy - bend) * (0.3 + 0.4 * Math.abs(k - 0.5));
      return `<path pathLength="100" d="M${x0} ${y0}V${y}L${x1} ${y + bend}V${y1}"/>`;
    });
    const box = putLines("combo-sparks", lines.map((x) => x + x).join(""));
    box.dataset.level = level;
    box.querySelectorAll("path").forEach((path, i) => {
      const delay = (i >> 1) * 18;
      // 2本ずつ重ねる。下はうすく残る跡、上は走る光
      if (i % 2 === 0) path.animate([{ strokeDasharray: "0 200", opacity: 0.35 }, { strokeDasharray: "100 200", opacity: 0.35, offset: 0.5 }, { strokeDasharray: "100 200", opacity: 0 }], { duration: time * 2, delay, fill: "both" });
      else path.animate([{ strokeDashoffset: 30 }, { strokeDashoffset: -101 }], { duration: time * 1.25, delay, fill: "both", easing: "ease-in" });
    });
    later(time * 2 + 200, () => box.remove());
  }

  // 20問からの節目では、画面のふちを配線がひと回りする
  function runFrame(level) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const half = (s) => `M${w / 2} 7H${w / 2 + s * (w / 2 - 31)}L${w / 2 + s * (w / 2 - 7)} 31V${h - 31}L${w / 2 + s * (w / 2 - 31)} ${h - 7}H${w / 2}`;
    const colors = ["#ffc93c", "#e2492f", "#c04fd0", "#2f7de1", "#0f9d63"];
    const box = putLines("combo-frame", `<defs><linearGradient id="combo-rainbow" gradientUnits="userSpaceOnUse" x2="${w}" y2="${h}">${colors.map((x, i) => `<stop offset="${i / 4}" stop-color="${x}"/>`).join("")}</linearGradient></defs>${[1, -1].map((s) => `<path pathLength="100" d="${half(s)}"/>`).join("")}`);
    box.dataset.level = level;
    for (const line of box.querySelectorAll("path")) {
      line.animate([{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { duration: 760, fill: "both", easing: "cubic-bezier(0.4, 0, 0.3, 1)" });
    }
    box.animate([{ opacity: 1 }, { opacity: 1, offset: 0.75 }, { opacity: 0 }], { duration: 2300, fill: "both" }).finished.catch(() => {}).then(() => box.remove());
  }

  // ---------- 音 ----------

  let rings = [];
  const ring = (name, step) => rings.push(FE.playSound(name, step));
  // 余韻をすっと消す。次の問題へ進んだときと、声の説明を聞き始めたときに使う
  FE.hushRun = function () {
    for (const out of rings) out?.gain.setTargetAtTime(0, out.context.currentTime, 0.04);
    rings = [];
  };

  // ---------- 札 ----------

  let turn = 0; // 次の問題へ進んだら、待っている演出をやめる
  const later = (ms, act) => {
    const mine = turn;
    setTimeout(() => mine === turn && act(), ms);
  };
  FE.clearRun = function () {
    turn++;
    FE.hushRun();
    for (const el of document.querySelectorAll("body > :is(.combo, .combo-frame, .combo-sparks, .combo-sky)")) el.remove();
    sky = null;
  };

  // 大きい画面では、CSS の zoom で拡大している。位置の数字は、その分を割り戻す
  const zoomOf = (el) => el.getBoundingClientRect().width / el.offsetWidth;

  // 節目までの端子。今いる区間だけを出す
  function wireHtml(n) {
    const from = goalBefore(n);
    return `<span class="combo-wire">${Array.from({ length: goalFrom(n) - from }, (_, i) => `<i${from + i < n ? ` class="on${from + i === n - 1 ? " new" : ""}"` : ""}></i>`).join("")}</span>`;
  }

  const pinsHtml = (count) => `<span class="combo-pins">${"<i></i>".repeat(count)}</span>`.repeat(2);

  // 問題の側に重ねる。解説（PC版は右の欄）と、下の帯のボタンにはかけない。
  // 正解と自分の答えが隠れない所を、上・答えの少し下・上の帯の上の順に探す。どこにもなければ、小さい札にして探し直す
  function putCard(app, name, html) {
    const card = document.createElement("div");
    card.className = `combo ${name}`;
    card.setAttribute("aria-hidden", "true");
    card.innerHTML = html;
    document.body.append(card);
    const boxOf = (s) => app.querySelector(s).getBoundingClientRect();
    const isPhone = FE.view.isPhone();
    const area = boxOf(".question");
    const bar = boxOf(".bar");
    const floor = isPhone ? boxOf(".judged").top : window.innerHeight;
    // 上の帯と下の帯の間で、見えている部分だけを数える
    const answers = [...app.querySelectorAll(".choice.right, .choice.wrong")].map((x) => x.getBoundingClientRect()).map((r) => ({ top: Math.max(r.top, bar.bottom), bottom: Math.min(r.bottom, floor) }));
    let best = null;
    for (const isSlim of [false, true]) {
      card.classList.toggle("slim", isSlim);
      const { width, height } = card.getBoundingClientRect();
      const gap = isSlim ? 8 : isPhone ? 14 : 26;
      const onBar = bar.top + (isSlim ? 3 : 6); // 札の上に付く印が、画面の外へ出ないようにする
      const top = bar.bottom + gap;
      const end = floor - gap - height;
      const places = [top, Math.min(end, answers.at(-1).bottom + gap * 3), onBar]; // 答えの下では、電流が走って見えるだけの間を空ける
      for (const y of places) {
        if (y !== onBar && (y < top || y > end)) continue;
        const hidden = answers.reduce((sum, r) => sum + Math.max(0, Math.min(r.bottom, y + height) - Math.max(r.top, y)), 0);
        if (!best || hidden < best.hidden - 1) best = { hidden, isSlim, y, x: area.left + (area.width - width) / 2 };
      }
      if (best && best.hidden <= 1) break;
    }
    card.classList.toggle("slim", best.isSlim);
    const zoom = zoomOf(card);
    card.style.left = `${best.x / zoom}px`;
    card.style.top = `${best.y / zoom}px`;
    return card;
  }

  // wait ミリ秒後に出て、hold ミリ秒までとどまり、goal（上の帯のカウント）へ吸い込まれる
  function playCard(card, wait, hold, goal) {
    if (calm.matches) return later(hold + 600, () => card.remove());
    const a = card.getBoundingClientRect();
    const zoom = zoomOf(card);
    card.animate([{ opacity: 0, scale: 0.5 }, { opacity: 1, scale: 1.08, offset: 0.6 }, { opacity: 1, scale: 1 }], { duration: 280, delay: wait, fill: "backwards", easing: "cubic-bezier(0.2, 0.8, 0.3, 1)" });
    later(hold, () => {
      const mine = turn;
      const b = goal?.getBoundingClientRect();
      const to = b ? { translate: `${(b.left + b.width / 2 - a.left - a.width / 2) / zoom}px ${(b.top + b.height / 2 - a.top - a.height / 2) / zoom}px`, scale: 0.12, opacity: 0.3 } : { translate: "0 -10px", opacity: 0 };
      card.animate([{}, to], { duration: b ? 340 : 260, fill: "both", easing: "cubic-bezier(0.5, 0, 0.8, 0.5)" }).finished.catch(() => {}).then(() => {
        card.remove();
        if (mine === turn && goal) goal.animate([{ scale: 1 }, { scale: 1.22, offset: 0.35 }, { scale: 1 }], { duration: 340 });
      });
    });
  }

  // 数字が着地した瞬間の、札のゆれと、数字のうしろを横切る光
  function land(card, level, at) {
    const shake = 2 + level * 0.7;
    const face = card.querySelector(".combo-card");
    card.animate([0, 1, -0.8, 0.5, -0.3, 0].map((k, i) => ({ translate: `${k * shake * (i % 2 ? 1 : 0.6)}px ${k * shake}px` })), { duration: 300, delay: at });
    face.animate([{ backgroundPosition: "100% 0" }, { backgroundPosition: "0% 0" }], { duration: 640, delay: at + 260, easing: "ease-in-out" });
  }
  // チップは札の下から飛び出して、段階が上がるほど大きく喜ぶ
  function cheer(chip, level, at) {
    const up = (px) => `0 ${chip.closest(".slim") ? px * 0.25 : px}px`; // 小さい札は画面の上ふちに置くので、低く跳ぶ
    chip.animate([{ translate: "0 46px", scale: 0.4, opacity: 0 }, { translate: up(-16), scale: 1.06, opacity: 1, offset: 0.65 }, { translate: "0 0", scale: 1, opacity: 1 }], { duration: 380, delay: at - 120, fill: "backwards", easing: "ease-out" });
    if (level >= 4) chip.animate([{ rotate: "0deg", translate: "0 0" }, { rotate: "200deg", translate: up(-26), offset: 0.5 }, { rotate: "360deg", translate: "0 0" }], { duration: 560, delay: at + 300, easing: "ease-in-out" });
    chip.animate([{ translate: "0 0" }, { translate: up(-12) }, { translate: "0 0" }], { duration: 340, delay: at + (level >= 4 ? 900 : 320), iterations: Math.min(5, level - 1), easing: "ease-in-out" });
  }

  const HIT = 400; // 節目で、数字が着地するまでのミリ秒。音（sound.js の rise）も、この時刻に合わせている

  // 1問答えるたびに呼ぶ。before は答える前の連続正解、past は今の連続が始まる前までの最高
  // isRevenge は、前に間違えた問題に正解したとき。続けるのが苦手でも、復習で必ずうれしくなるようにする
  FE.playRun = function (app, { before, now, past, isRevenge }) {
    FE.clearRun();
    const count = showCount(app, now);
    if (now === 0) {
      // 間違えたとき。3問以上続いていたら、止まったことと、前向きなひとことを出す。粒と音は出さない
      if (before >= 3) {
        playCard(putCard(app, `over${isRecord(before, past) ? " combo-new" : ""}`, `<div class="combo-card"><div><p class="combo-count">連続正解は<b class="num">${before}</b>問でストップ！</p><p class="combo-word">${missWord(before, past)}</p></div></div>`), 0, 2200, null);
      }
      return;
    }

    const level = levelOf(now);
    const isGoal = isGoalAt(now);
    ring("right", now);
    if (isGoal) ring("rise", level);
    else if (isRevenge) ring("revenge");
    const right = app.querySelector(".choice.right").getBoundingClientRect();
    if (!calm.matches) {
      app.querySelector(".choice.right")?.animate([{ boxShadow: "0 0 0 0 rgb(15 157 99 / 0.55)" }, { boxShadow: "0 0 0 14px rgb(15 157 99 / 0)" }], { duration: 620, easing: "ease-out" });
      app.querySelector(".verdict")?.animate([{ scale: 1 }, { scale: 1.14, offset: 0.35 }, { scale: 1 }], { duration: 380, easing: "ease-out" });
      count.animate([{ scale: 1 }, { scale: 1.18, offset: 0.35 }, { scale: 1 }], { duration: 340, delay: level === 1 ? 240 : 0 });
      [...app.querySelectorAll(".combo-line .on")].at(-1)?.animate([{ scale: 1 }, { scale: 1.7, offset: 0.4 }, { scale: 1 }], { duration: 520, delay: 260 });
    }
    if (level === 1) {
      if (!calm.matches) {
        if (!isRevenge) runSparks(app, count.getBoundingClientRect(), level, 1, 240);
        const y = Math.max(right.top, Math.min((right.top + right.bottom) / 2, window.innerHeight - 60));
        burst({ x: right.left + Math.min(right.width * 0.12, 60), y, count: 9, colors: GREEN, shapes: ["dot", "ring"], speed: 260, spread: 200 });
      }
      if (isRevenge) playRevenge(app, count);
      return;
    }

    const pins = isGoal ? Math.min(8, level + 3) : 4;
    const isTop = isRecord(now, past);
    const card = putCard(app, `level-${level}${isGoal ? " goal" : ""}`, `${pinsHtml(pins)}<div class="combo-card">
        ${level >= 3 && isGoal ? FE.chipSvg(any(["happy", "happy", "hello", "cheer"])) : ""}
        <div><p class="combo-count"><span class="combo-roll"><b class="num" data-from="${now - 1}">${now}</b></span>問連続正解！</p>
        ${isRevenge || isTop ? `<p class="combo-tags">${isRevenge ? '<span class="revenge">リベンジ成功</span>' : ""}${isTop ? "<span>新記録！</span>" : ""}</p>` : ""}
        <p class="combo-word">${wordOf(now)}</p>${wireHtml(now)}</div></div>`);
    const r = card.getBoundingClientRect(); // 動かし始める前に測る
    const wait = isGoal ? 200 : 130;
    const hit = isGoal ? HIT : 250;
    const hold = isGoal ? 1700 + level * 190 : 1150;
    playCard(card, wait, hold, count);
    if (calm.matches) return;
    runSparks(app, r, level, pins, wait + 40);
    // 電流が着いた端子から、順にともる
    card.querySelectorAll(".combo-pins i").forEach((x, i) => x.animate([{ opacity: 0.2 }, { opacity: 1, scale: "1.5 1.3", offset: 0.4 }, { opacity: 1 }], { duration: 300, delay: wait + 60 + (i % pins) * 18, fill: "backwards" }));
    const tags = card.querySelectorAll(".combo-tags span");
    tags.forEach((x, i) => x.animate([{ scale: 0 }, { scale: 1.2, offset: 0.6 }, { scale: 1 }], { duration: 320, delay: hit + 160 + i * 120, fill: "backwards" }));
    const number = card.querySelector("b");
    if (isGoal) {
      number.animate([{ scale: 2.8, opacity: 0 }, { scale: 1, opacity: 1 }], { duration: 180, delay: hit - 180, fill: "backwards", easing: "cubic-bezier(0.6, 0, 1, 0.7)" });
      land(card, level, hit);
      card.querySelector(".combo-word").animate([{ scale: 0.6, opacity: 0 }, { scale: 1.08, opacity: 1, offset: 0.55 }, { scale: 1, opacity: 1 }], { duration: 340, delay: hit + 130, fill: "backwards", easing: "ease-out" });
      const chip = card.querySelector(".chip");
      if (chip) cheer(chip, level, hit);
      if (level >= 6) later(hit, () => runFrame(level));
    } else {
      number.animate([{ translate: "0 100%" }, { translate: "0 0" }], { duration: 260, delay: hit, fill: "backwards", easing: "cubic-bezier(0.3, 1.3, 0.5, 1)" }); // 前の数が上へ抜けて、次の数が下から入る
    }
    card.querySelector(".combo-wire .new").animate([{ scale: 0.2 }, { scale: 1.7, offset: 0.6 }, { scale: 1 }], { duration: 380, delay: hit + 60, fill: "backwards" });
    throwParts(level, isGoal, { x: r.left + r.width / 2, y: r.top + r.height / 2, half: r.width / 2 }, hit / 1000, hold / 1000);
  };

  // 連続1問目のリベンジ成功。赤い×が消えて、緑の○が描かれる
  function playRevenge(app, count) {
    const card = putCard(app, "level-2 first", `${pinsHtml(4)}<div class="combo-card">
        <svg class="combo-flip" viewBox="0 0 40 40"><path d="M11 11 29 29M29 11 11 29"/><circle cx="20" cy="20" r="14" pathLength="100" transform="rotate(-90 20 20)"/></svg>
        <div><p class="combo-count">リベンジ成功！</p><p class="combo-word">前に間違えた問題、解けましたね！</p></div></div>`);
    const r = card.getBoundingClientRect();
    playCard(card, 130, 1700, count);
    if (calm.matches) return;
    runSparks(app, r, 2, 4, 170);
    card.querySelectorAll(".combo-pins i").forEach((x, i) => x.animate([{ opacity: 0.2 }, { opacity: 1, scale: "1.5 1.3", offset: 0.4 }, { opacity: 1 }], { duration: 300, delay: 190 + (i % 4) * 18, fill: "backwards" }));
    card.querySelector(".combo-flip path").animate([{ opacity: 1, scale: 1 }, { opacity: 1, scale: 1, offset: 0.6 }, { opacity: 0, scale: 0.4 }], { duration: 560, fill: "backwards" });
    card.querySelector(".combo-flip circle").animate([{ strokeDashoffset: 100 }, { strokeDashoffset: 0 }], { duration: 360, delay: 480, fill: "backwards", easing: "ease-out" });
    throwParts(2, false, { x: r.left + r.width / 2, y: r.top + r.height / 2, half: r.width / 2 }, 0.5, 1.7);
  }

  // ほかの画面へ移ったら、すぐ片づける
  document.addEventListener("DOMContentLoaded", () => {
    const app = document.getElementById("app");
    new MutationObserver(() => {
      if (app.className !== "quiz") FE.clearRun();
    }).observe(app, { attributes: true, attributeFilter: ["class"] });
  });
})(window.FE);
