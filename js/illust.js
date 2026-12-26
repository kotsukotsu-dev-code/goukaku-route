// 解説のイメージ図。data/illust/ の短い指定から、図の HTML と SVG を作る。
//
// 図の指定は ["ひとことの説明", 部品, 部品, …]。部品は ["種類", 中身…] の形で、種類は下の KINDS にある。
// 部品の中の文字は「印 + アイコン: + 見出し | 説明」。印は * が注目（緑）、! がだめな例（赤）、~ が控えめ（灰）。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const illusts = {};
  FE.addIllusts = (more) => Object.assign(illusts, more);

  const STATES = { "*": "on", "!": "ng", "~": "off" };

  function parse(text) {
    const m = /^([*!~]?)(?:([a-z]+):)?([^|]*)(?:\|([\s\S]*))?$/.exec(text);
    return { state: STATES[m[1]] || "", icon: m[2], title: m[3], sub: m[4] || "" };
  }

  // 箱の中の文字のうち、いちばん長い行の幅
  const textWidth = (text) => {
    const p = parse(text);
    return Math.max(widthOf(p.title, FONT), widthOf(p.sub, 13));
  };

  const icon = (name) => (name ? FE.icon(name) : "");
  const cls = (...names) => names.filter(Boolean).join(" ");
  // 箱や登場人物のアイコンは、色の付いた丸い台に載せる
  const badge = (name) => (name ? `<i class="il-badge">${FE.icon(name)}</i>` : "");
  const inner = (p) => `${badge(p.icon)}${p.title ? `<b>${p.title}</b>` : ""}${p.sub ? `<span>${p.sub}</span>` : ""}`;

  // ---------- 文字と箱（HTML） ----------

  // 間の矢印は ">説明"、両向きは "=説明"、左向きは "<説明"、止められた矢印は "#説明"、足し算の印は "+"
  function flow(...items) {
    const out = [];
    let isAfterBox = false;
    const arrow = (kind, label) =>
      out.push(kind === "+" ? `<i class="il-plus">＋</i>` : `<i class="${cls("il-arrow", { "<": "left", "=": "both", "#": "stop" }[kind])}">${label ? `<em>${label}</em>` : ""}</i>`);
    for (const t of items) {
      const m = /^([><=+#])(.*)$/.exec(t);
      if (m) {
        arrow(m[1], m[2]);
        isAfterBox = false;
        continue;
      }
      if (isAfterBox) arrow(">", "");
      const p = parse(t);
      out.push(`<div class="${cls("il-box", p.state)}">${inner(p)}</div>`);
      isAfterBox = true;
    }
    // スマホ版の幅（約340px）に、横では入らない流れ。箱2つなら、文字を折り返せば入る
    const boxes = items.filter((t) => !/^[><=+#]/.test(t));
    const labels = items.filter((t) => /^[><=+#]/.test(t)).map((t) => t.slice(1));
    const isLong = boxes.length > 2 && boxes.reduce((s, t) => s + textWidth(t) + 20, 0)
      + (boxes.length - 1) * 34 + labels.reduce((s, t) => s + Math.max(0, widthOf(t, 12) - 20), 0) > 340;
    // アイコン付きの箱が並ぶときは、アイコンの高さをそろえるため上から詰める
    const isTop = boxes.filter((t) => parse(t).icon).length > 1;
    return `<div class="${cls("il-flow", isLong && "long", isTop && "tops")}">${out.join("")}</div>`;
  }

  function cards(...items) {
    const mark = { on: `<i class="il-mark">○</i>`, ng: `<i class="il-mark">×</i>` };
    const columns = items.length > 4 ? 3 : items.length;
    return `<div class="${cls("il-cards", items.length === 3 && Math.max(...items.map(textWidth)) > 96 && "three")}" style="--n:${columns}">${items.map(parse).map((p) =>
      `<div class="${cls("il-box", p.state)}">${mark[p.state] || ""}${inner(p)}</div>`).join("")}</div>`;
  }

  // 計算式。"10|キャッシュ" のように、数の下に意味を書く。記号だけの文字は、そのまま間に置く
  function calc(...items) {
    return `<div class="il-calc">${items.map((t) => {
      if (/^[＋－×÷＝≒＜＞≦≧（）→／≠∧∨⊕,，]+$/.test(t)) return `<i>${t}</i>`;
      const p = parse(t);
      return `<div class="${cls("il-num", p.state)}">${icon(p.icon)}<b>${p.title}</b><span>${p.sub}</span></div>`;
    }).join("")}</div>`;
  }

  // 1行目は見出し
  function table(...rows) {
    const cell = (tag) => (t) => {
      const p = parse(t);
      return `<${tag} class="${p.state}">${icon(p.icon)}${p.title}${p.sub ? `<small>${p.sub}</small>` : ""}</${tag}>`;
    };
    return `<table class="il-table">${rows.map((r, i) => `<tr>${r.map(cell(i ? "td" : "th")).join("")}</tr>`).join("")}</table>`;
  }

  // 上から積み重なる層
  function stack(...items) {
    return `<div class="il-stack">${items.map(parse).map((p) => `<div class="${cls("il-layer", p.state)}">${inner(p)}</div>`).join("")}</div>`;
  }

  // 外側の箱の中に、内側の箱を並べる。["nest", "外側", 中身…]。中身は文字か、さらに ["外側", 中身…]
  function nest(title, ...children) {
    const p = parse(title);
    return `<div class="${cls("il-nest", p.state)}"><div>${inner(p)}</div>${children.length ? `<div class="il-inside">${children.map((c) =>
      Array.isArray(c) ? nest(...c) : nest(c)).join("")}</div>` : ""}</div>`;
  }

  // 並んだます（ビット、配列、スタックなど）。各行は ["行の名前", ます, …, "#右の説明"]。"_" は空き
  function cells(...rows) {
    const width = Math.max(...rows.map((r) => r.filter((t) => !t.startsWith("#")).length - 1));
    // スマホ版の幅（約340px）に入らない行は、行の名前を上に置く
    const lengths = rows.map(([name, ...rest]) => widthOf(name, FONT) + rest.filter((t) => !t.startsWith("#")).reduce((s, t) => s + Math.max(26, widthOf(parse(t).title, FONT) + 10), 0));
    return `<div class="${cls("il-cells", Math.max(...lengths) > 320 && "wide")}" style="--n:${width}">${rows.map(([name, ...rest]) => {
      const note = rest.find((t) => t.startsWith("#"));
      const boxes = rest.filter((t) => t !== note);
      return `<div class="il-name">${name}</div><div class="il-row">${boxes.map((t) => {
        if (t === "_") return `<div class="gap"></div>`;
        const p = parse(t);
        return `<div class="${p.state}">${icon(p.icon)}${p.title}${p.sub ? `<small>${p.sub}</small>` : ""}</div>`;
      }).join("")}</div><div class="il-side">${note ? note.slice(1) : ""}</div>`;
    }).join("")}</div>`;
  }

  // 横棒グラフ。"名前|値|見せる文字"
  function bars(...items) {
    const list = items.map((t) => {
      const [name, value, text] = t.replace(/^[*!~]/, "").split("|");
      return { state: STATES[t[0]] || "", name, value: Number(value), text: text === undefined ? value : text };
    });
    const max = Math.max(...list.map((b) => b.value));
    const isWide = list.some((b) => widthOf(b.name, FONT) > 100 || widthOf(String(b.text), FONT) > 62); // スマホ版では名前を上に置く
    return `<div class="${cls("il-bars", isWide && "wide")}">${list.map((b) =>
      `<span>${b.name}</span><div class="${b.state}"><i style="width:${(b.value / max) * 72}%"></i><b>${b.text}</b></div>`).join("")}</div>`;
  }

  // 1本の帯を割合で分ける。"名前|値|見せる文字"
  function ratio(...items) {
    return `<div class="il-ratio">${items.map((t) => {
      const [name, value, text] = t.replace(/^[*!~]/, "").split("|");
      return `<div class="${STATES[t[0]] || ""}" style="flex:${value} 1 0"><i></i><b>${text === undefined ? value : text}</b><span>${name}</span></div>`;
    }).join("")}</div>`;
  }

  // 同じ絵を並べて、そのうち何個かを塗る
  function count(name, total, on, label) {
    return `<div class="il-count"><div>${Array.from({ length: total }, (_, i) => `<i class="${i < on ? "on" : "off"}">${icon(name)}</i>`).join("")}</div>${label ? `<p>${label}</p>` : ""}</div>`;
  }

  // やり取りの図。["seq", ["pc:A", "server:B"], "0>1|言葉", "1|自分の中での作業"]
  function seq(actors, ...messages) {
    const n = actors.length;
    const at = (i) => ((i + 0.5) / n) * 100;
    return `<div class="il-seq" style="--n:${n}">
      <div class="il-actors">${actors.map(parse).map((p) => `<div class="${p.state}">${inner(p)}</div>`).join("")}</div>
      <div class="il-lines">${actors.map((_, i) => `<i style="left:${at(i)}%"></i>`).join("")}
      ${messages.map((t) => {
        const [, flag, from, stop, to, text] = /^([*!~]?)(\d)(?:([>x])(\d))?\|(.*)$/.exec(t);
        const state = STATES[flag] || "";
        if (to === undefined) return `<div class="${cls("il-self", state)}" style="margin-left:${at(+from) - 50 / n}%;width:${100 / n}%"><span>${text}</span></div>`;
        const a = Math.min(from, to), b = Math.max(from, to);
        return `<div class="${cls("il-msg", state, to < from && "left", stop === "x" && "stop")}" style="margin-left:${at(a)}%;width:${at(b) - at(a)}%"><span>${text}</span></div>`;
      }).join("")}</div></div>`;
  }

  // 時間の帯。各行は ["名前", "始まり,長さ,言葉", …]。units は目盛りの単位
  function gantt(unit, ...rows) {
    const bar = (t) => {
      const [start, length, ...text] = t.replace(/^[*!~]/, "").split(",");
      return { state: STATES[t[0]] || "", start: Number(start), length: Number(length), text: text.join(",") };
    };
    const list = rows.map(([name, ...segments]) => ({ name, segments: segments.map(bar) }));
    const ends = list.flatMap((r) => r.segments.flatMap((s) => [s.start, s.start + s.length]));
    const max = Math.max(...ends);
    const ticks = [...new Set([0, ...ends])].sort((a, b) => a - b);
    const kept = ticks.filter((t, i) => t === max || i === 0 || (max - t) / max > 0.055);
    return `<div class="il-gantt">${list.map((r) => `<span>${r.name}</span><div class="lane">${r.segments.map((s) =>
      `<i class="${s.state}" style="left:${(s.start / max) * 100}%;width:${(s.length / max) * 100}%">${s.text}</i>`).join("")}</div>`).join("")}
      ${unit === null ? "" : `<span></span><div class="axis">${kept.map((t) => `<b style="left:${(t / max) * 100}%">${t}${t === max ? unit : ""}</b>`).join("")}</div>`}</div>`;
  }

  // 縦と横の2軸で4つに分ける。軸は "左の言葉|右の言葉|軸の名前"（縦軸は 上|下|名前）。中身は 左上、右上、左下、右下
  function quad(x, y, items) {
    const [left, right, xName] = x.split("|");
    const [top, bottom, yName] = y.split("|");
    return `<div class="il-quad"><div class="y"><span>${top}</span><b>${yName}</b><span>${bottom}</span></div>
      <div class="area">${items.map(parse).map((p) => `<div class="${cls("il-box", p.state)}">${inner(p)}</div>`).join("")}</div>
      <div class="x"><span>${left}</span><b>${xName}</b><span>${right}</span></div></div>`;
  }

  const head = (text) => `<p class="il-head">${text}</p>`;
  const note = (text) => `<p class="il-note">${text}</p>`;

  // ---------- 線でつなぐ図（SVG） ----------

  const FONT = 14;
  const widthOf = (text, size) => [...text].reduce((w, c) => w + (c.charCodeAt(0) < 0x2000 || (c >= "｡" && c <= "ﾟ") ? 0.58 : 1), 0) * size;
  const round = (v) => Math.round(v * 10) / 10;
  const svg = (box, body) =>
    `<svg class="il-svg" viewBox="${box.map(round).join(" ")}" style="--w:${round(box[2])}px" aria-hidden="true">${body}</svg>`;

  // 丸い台の半径と、台の下から文字までの間
  const BADGE = 22, UNDER = 5;

  // up・down は、線が通る高さ y から上端・下端までの長さ。枠のないアイコンでは、y は丸い台の中心で、文字はその下に付く。
  // こうすると、文字の行数が違っても、同じ段のアイコンの高さがそろい、横の線が台の中心を通る
  // 点の形と大きさ。短い文字は丸、長い文字は角丸の箱、文字なしは小さな丸。先頭の "_" は枠なし、"<" はひし形、"[" は箱
  function makeNode([id, x, y, text]) {
    const m = /^([*!~]?)([_<[(]?)([\s\S]*)$/.exec(text);
    const p = parse(m[1] + m[3]);
    const lines = [p.title, ...(p.sub ? p.sub.split("|") : [])].filter((t) => t !== "");
    const widest = Math.max(0, ...lines.map((t, i) => widthOf(t, i || !p.title ? 12 : FONT)));
    let shape = { _: "none", "<": "diamond", "[": "rect", "(": "circle" }[m[2]];
    if (!shape) shape = p.icon ? "none" : widest <= 28 && lines.length === 1 ? "circle" : "rect";
    const tall = lines.length * 17 + (p.icon ? BADGE * 2 + UNDER : 0);
    let w = widest + 20, h = tall + 12;
    if (shape === "circle") w = h = Math.max(34, widest + 14);
    if (!lines.length && !p.icon) [w, h, shape] = [14, 14, "circle"];
    if (shape === "diamond") [w, h] = [widest * 1.45 + 24, tall * 1.7 + 18];
    if (shape === "none") [w, h] = [Math.max(widest + 6, p.icon ? BADGE * 2 : 0), tall + 4];
    const isBare = shape === "none" && !!p.icon;
    return { id, x, y, w, h, shape, state: p.state, icon: p.icon, lines, hasTitle: !!p.title, tall, isBare, up: isBare ? BADGE : h / 2, down: isBare ? tall - BADGE + 2 : h / 2 };
  }

  function drawNode(n) {
    const c = cls("il-node", n.state);
    const shape = {
      circle: `<circle cx="${n.x}" cy="${n.y}" r="${n.w / 2}"/>`,
      rect: `<rect x="${n.x - n.w / 2}" y="${n.y - n.h / 2}" width="${n.w}" height="${n.h}" rx="8"/>`,
      diamond: `<path d="M${n.x} ${n.y - n.h / 2}L${n.x + n.w / 2} ${n.y}L${n.x} ${n.y + n.h / 2}L${n.x - n.w / 2} ${n.y}z"/>`,
      none: "",
    }[n.shape];
    let y = n.isBare ? n.y - BADGE : n.y - n.tall / 2;
    let body = "";
    if (n.icon) {
      body += `<circle class="il-badge" cx="${n.x}" cy="${round(y + BADGE)}" r="${BADGE}"/><g transform="translate(${n.x - 13.2} ${round(y + BADGE - 13.2)}) scale(1.1)"><path class="il-icon" d="${FE.ICONS[n.icon]}"/></g>`;
      y += BADGE * 2 + UNDER;
    }
    n.lines.forEach((t, i) => {
      body += `<text class="${i || !n.hasTitle ? "small" : ""}" x="${n.x}" y="${round(y + 13.5)}">${t}</text>`;
      y += 17;
    });
    return `<g class="${c}">${shape}${body}</g>`;
  }

  // 点の中心から (dx, dy) の向きに出た線が、点のふちに当たる所
  function rim(n, dx, dy) {
    const d = Math.hypot(dx, dy) || 1;
    if (n.isBare) {
      // 台のふち。線が下の文字を通るなら、文字の範囲を出た所まで延ばす
      let t = (BADGE + 4) / d;
      const top = BADGE, bottom = n.down + 3, half = n.w / 2 + 3;
      if (n.lines.length && dy > 0) {
        const t0 = top / dy, t1 = Math.min(bottom / dy, dx ? half / Math.abs(dx) : Infinity);
        if (t1 > t0) t = Math.max(t, t1);
      }
      return [n.x + dx * t, n.y + dy * t];
    }
    const gap = n.shape === "none" ? 3 : 0;
    let t;
    if (n.shape === "circle") t = n.w / 2 / d;
    else if (n.shape === "diamond") t = 1 / (Math.abs(dx) / (n.w / 2) + Math.abs(dy) / (n.h / 2));
    else t = Math.min(dx ? (n.w / 2 + gap) / Math.abs(dx) : Infinity, dy ? (n.h / 2 + gap) / Math.abs(dy) : Infinity);
    return [n.x + dx * t, n.y + dy * t];
  }

  // 線は "a>b|言葉"。"-" は矢印なし、"<>" は両向き。前に付ける印は * 注目、! だめ、. 点線、~ 曲げる（2つで逆向き）
  // isTree なら a が親、b が子。枠のない項目では、親は真下、子は真上の中央に線を付ける
  function drawEdge(text, nodes, isTree) {
    const m = /^([*!.~]*)(\w+)(<>|>|-)(\w+)(?:\|(.*))?$/.exec(text);
    const a = nodes[m[2]], b = nodes[m[4]];
    const bend = (m[1].match(/~/g) || []).length;
    const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
    const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
    const k = bend ? (bend === 2 ? -1 : 1) * Math.min(46, d * 0.32) : 0;
    const cx = mx + (dy / d) * k * 2, cy = my - (dx / d) * k * 2;
    // 矢じりのある端は線を手前で止める（TIPS の矢じりは、線の端から 6 だけ先に出る）
    const back = (n, hasTip) => {
      const [x, y] = rim(n, cx - n.x, cy - n.y);
      const r = hasTip ? 6 / (Math.hypot(cx - x, cy - y) || 1) : 0;
      return [x + (cx - x) * r, y + (cy - y) * r];
    };
    let p = back(a, m[3] === "<>"), q = back(b, m[3] !== "-");
    if (isTree) {
      const foot = [a.x, a.y + a.down + 3], top = [b.x, b.y - b.up - 3];
      const isBareA = a.shape === "none", isBareB = b.shape === "none";
      const to = isBareB ? top : [b.x, b.y];
      p = isBareA ? foot : rim(a, to[0] - a.x, to[1] - a.y);
      q = isBareB ? top : rim(b, p[0] - b.x, p[1] - b.y);
    }
    const state = m[1].includes("*") ? "on" : m[1].includes("!") ? "ng" : "";
    const ends = `${m[3] !== "-" ? ` marker-end="url(#il-tip${state && "-" + state})"` : ""}${m[3] === "<>" ? ` marker-start="url(#il-tip${state && "-" + state})"` : ""}`;
    const line = `<path class="${cls("il-edge", state, m[1].includes(".") && "dash")}" d="M${p.map(round)}${bend ? `Q${round(cx)},${round(cy)} ` : "L"}${q.map(round)}"${ends}/>`;
    // 線の真ん中。曲げた線では、両端と曲げる点から求める（言葉をここに置く）
    const [lx, ly] = [cx, cy].map((c, i) => bend ? (p[i] + 2 * c + q[i]) / 4 : (p[i] + q[i]) / 2);
    const label = m[5] ? { x: lx, y: ly, w: widthOf(m[5], 12.5), html: `<text class="${cls("il-label", state)}" x="${round(lx)}" y="${round(ly + 4.5)}">${m[5]}</text>` } : null;
    return { line, label, middle: { x: lx, y: ly, w: 6, h: 6 } };
  }

  const TIPS = ["", "on", "ng"].map((s) =>
    `<marker id="il-tip${s && "-" + s}" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="12" markerHeight="12" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path class="${cls("il-tip", s)}" d="M0 0L10 5L0 10z"/></marker>`).join("");

  // 点は [名前, 横, 縦, "文字"]、線は drawEdge を見る
  function graph(points, edges = [], isTree = false) {
    // アイコンは台の分だけ背が高いので、縦の間隔を広げて、上下の段が重ならないようにする
    const isTall = !isTree && points.some((p) => makeNode(p).icon);
    const list = points.map(([id, x, y, text]) => makeNode([id, x, isTall ? y * 1.4 : y, text]));
    const nodes = Object.fromEntries(list.map((n) => [n.id, n]));
    const drawn = edges.map((e) => drawEdge(e, nodes, isTree));
    const labels = drawn.map((e) => e.label).filter(Boolean);
    const sides = [...list.map((n) => ({ x: n.x, w: n.w, y: n.y + (n.down - n.up) / 2, h: n.up + n.down })), ...drawn.map((e) => e.middle), ...labels.map((l) => ({ ...l, h: 18 }))];
    const x0 = Math.min(...sides.map((n) => n.x - n.w / 2)) - 4, x1 = Math.max(...sides.map((n) => n.x + n.w / 2)) + 4;
    const y0 = Math.min(...sides.map((n) => n.y - n.h / 2)) - 4, y1 = Math.max(...sides.map((n) => n.y + n.h / 2)) + 4;
    return svg([x0, y0, x1 - x0, y1 - y0], `<defs>${TIPS}</defs>${drawn.map((e) => e.line).join("")}${list.map(drawNode).join("")}${labels.map((l) => l.html).join("")}`);
  }

  // 木。["根", 子, 子…] を入れ子にする。子が1つの2分木では、空いた側に "" を置く。線の言葉は "線の言葉>中身"
  function tree(root) {
    const points = [], edges = [];
    let id = 0;
    const depths = []; // 段ごとの、いちばん大きい up と down
    (function measure(node, depth) {
      const text = Array.isArray(node) ? node[0] : node;
      const n = text && makeNode(["x", 0, 0, text.replace(/^[^|]*?>/, "")]);
      const now = depths[depth] || { up: 0, down: 0 };
      if (n) depths[depth] = { up: Math.max(now.up, n.up), down: Math.max(now.down, n.down) };
      if (Array.isArray(node)) node.slice(1).forEach((c) => measure(c, depth + 1));
    })(root, 0);
    const yOf = (depth) => depths.slice(0, depth).reduce((s, d) => s + d.up + d.down + 30, 0) + depths[depth].up;
    function place(node, depth, left) {
      const [raw, ...children] = Array.isArray(node) ? node : [node];
      if (raw === "") return { width: 40 };
      const m = /^([^|]*?)>(.*)$/.exec(raw);
      const [edge, text] = m ? [m[1], m[2]] : ["", raw];
      const own = makeNode(["x", 0, 0, text]).w + 14;
      const me = "n" + id++;
      let x = left;
      const kids = children.map((c) => {
        const k = place(c, depth + 1, x);
        x += k.width;
        return k;
      });
      const width = Math.max(own, x - left);
      const shift = (width - (x - left)) / 2;
      if (shift > 0 && kids.length) for (const k of kids) (function move(t) {
        if (!t.point) return;
        t.point[1] += shift;
        t.kids.forEach(move);
      })(k);
      const real = kids.filter((k) => k.point);
      const center = kids.length ? (kids.length === 2 && real.length === 1 ? left + (kids[0].point ? width - 20 : 20) : (real[0].point[1] + real[real.length - 1].point[1]) / 2) : left + width / 2;
      const point = [me, center, yOf(depth), text];
      points.push(point);
      for (const k of real) edges.push(`${k.flag}${me}-${k.point[0]}${k.edge ? "|" + k.edge : ""}`);
      return { width, point, kids: real, edge: edge.replace("*", ""), flag: edge.startsWith("*") ? "*" : "" };
    }
    place(root, 0, 0);
    return graph(points, edges, true);
  }

  // 輪になってくり返す流れ
  function cycle(...items) {
    const n = items.length;
    const rx = n > 4 ? 190 : 165, ry = n > 4 ? 100 : 78;
    const points = items.map((t, i) => {
      const a = -Math.PI / 2 + (2 * Math.PI * i) / n;
      return ["n" + i, round(rx * Math.cos(a)), round(ry * Math.sin(a)), t.replace(/^([*!~]?)/, "$1[")];
    });
    return graph(points, items.map((_, i) => `~n${i}>n${(i + 1) % n}`));
  }

  // 集合の重なり。["venn", ["A", "B"], {"11": "*言葉"}]。"10" は A だけ、"00" は外側。* か ! を付けた所を塗る
  let vennId = 0;
  function venn(names, regions) {
    const id = "il-v" + vennId++;
    const three = names.length === 3;
    const C = three ? [[170, 92], [250, 92], [210, 160]] : [[160, 95], [260, 95]];
    const R = three ? 68 : 76;
    const spots = three
      ? { 100: [138, 78], "010": [282, 78], "001": [210, 196], 110: [210, 68], 101: [172, 138], "011": [248, 138], 111: [210, 114], "000": [350, 208] }
      : { 10: [122, 95], "01": [298, 95], 11: [210, 95], "00": [350, 178] };
    const H = three ? 240 : 196;
    const circle = ([x, y], extra = "") => `<circle cx="${x}" cy="${y}" r="${R}"${extra}/>`;
    const defs = C.map((c, i) => `<clipPath id="${id}c${i}">${circle(c)}</clipPath><mask id="${id}m${i}"><rect width="420" height="${H}" fill="#fff"/>${circle(c, ' fill="#000"')}</mask>`).join("");
    let body = "";
    let texts = "";
    for (const [key, raw] of Object.entries(regions)) {
      const p = parse(raw);
      if (p.state) {
        let shape = `<rect class="il-fill ${p.state}" width="420" height="${H}"/>`;
        [...key].forEach((bit, i) => {
          shape = `<g ${bit === "1" ? `clip-path="url(#${id}c${i})"` : `mask="url(#${id}m${i})"`}>${shape}</g>`;
        });
        body += shape;
      }
      const lines = [p.title, p.sub].filter(Boolean);
      lines.forEach((t, i) => {
        texts += `<text class="${i ? "small" : ""}" x="${spots[key][0]}" y="${spots[key][1] + 5 + (i - (lines.length - 1) / 2) * 16}">${t}</text>`;
      });
    }
    const labels = names.map((t, i) => {
      const [x, y] = three ? [[96, 26], [324, 26], [118, 214]][i] : [[104, 16], [316, 16]][i];
      return `<text class="name" x="${x}" y="${y}">${t}</text>`;
    }).join("");
    return svg([0, 0, 420, H], `<defs>${defs}</defs><rect class="il-frame" x="1" y="1" width="418" height="${H - 2}" rx="8"/>${body}${C.map((c) => circle(c, ' class="il-ring"')).join("")}${labels}${texts}`);
  }

  // 折れ線・曲線のグラフ。{x, y: 軸の名前, lines: [["印+名前", [[横,縦],…]]], points: [[横,縦,"印+言葉"]], v: [[横,"言葉"]], h: [[縦,"言葉"]], fill: [[横,縦],…], w: 横幅}
  // 線の印は * 注目、! だめ、. 点線、~ なめらか
  function plot({ w: W = 380, x, y, lines = [], points = [], v = [], h = [], fill }) {
    const H = 190, L = 34, T = 22;
    const all = [...lines.flatMap((l) => l[1]), ...points, ...(fill || []), ...v.map((t) => [t[0], 0]), ...h.map((t) => [0, t[0]])];
    const xs = all.map((p) => p[0]), ys = all.map((p) => p[1]);
    const x0 = Math.min(0, ...xs), x1 = Math.max(...xs), y0 = Math.min(0, ...ys), y1 = Math.max(...ys) * 1.04;
    const X = (a) => round(L + ((a - x0) / (x1 - x0)) * W), Y = (b) => round(T + H - ((b - y0) / (y1 - y0)) * H);
    const smooth = (p) => p.map((c, i) => {
      if (!i) return `M${c}`;
      const a = p[Math.max(0, i - 2)], b = p[i - 1], d = p[Math.min(p.length - 1, i + 1)];
      return `C${round(b[0] + (c[0] - a[0]) / 6)},${round(b[1] + (c[1] - a[1]) / 6)} ${round(c[0] - (d[0] - b[0]) / 6)},${round(c[1] - (d[1] - b[1]) / 6)} ${c}`;
    }).join("");
    let body = `<defs>${TIPS}</defs>`;
    if (fill) body += `<path class="il-fill on" d="M${fill.map((p) => [X(p[0]), Y(p[1])]).join("L")}z"/>`;
    for (const [a, t] of v) body += `<path class="il-guide" d="M${X(a)} ${T}V${T + H}"/><text class="small" x="${X(a)}" y="${T + H + 17}">${t}</text>`;
    for (const [b, t] of h) body += `<path class="il-guide" d="M${L} ${Y(b)}H${L + W}"/><text class="small right" x="${L + W}" y="${Y(b) - 6}">${t}</text>`;
    body += `<path class="il-axis" d="M${L} ${T - 8}V${T + H}H${L + W + 12}"/><text class="small left" x="${L - 26}" y="${T - 12}">${y}</text><text class="small right" x="${L + W + 12}" y="${T + H + (v.length ? 34 : 18)}">${x}</text>`;
    let right = L + W + 14;
    for (const [name, p] of lines) {
      const [, flags, text] = /^([*!.~]*)(.*)$/.exec(name);
      const state = flags.includes("*") ? "on" : flags.includes("!") ? "ng" : "";
      const q = p.map((c) => [X(c[0]), Y(c[1])]);
      const end = q[q.length - 1];
      body += `<path class="${cls("il-line", state, flags.includes(".") && "dash")}" d="${flags.includes("~") ? smooth(q) : "M" + q.join("L")}"/>`;
      if (text) {
        body += `<text class="${cls("left", state)}" x="${end[0] + 6}" y="${end[1] + 5}">${text}</text>`;
        right = Math.max(right, end[0] + 10 + widthOf(text, FONT));
      }
    }
    for (const [a, b, t = ""] of points) {
      const p = parse(t);
      body += `<circle class="${cls("il-point", p.state)}" cx="${X(a)}" cy="${Y(b)}" r="5"/>${p.title ? `<text class="${cls("left", p.state)}" x="${X(a) + 9}" y="${Y(b) - 8}">${p.title}</text>` : ""}`;
      right = Math.max(right, X(a) + 12 + widthOf(p.title, FONT));
    }
    return svg([0, 0, right, T + H + (v.length ? 40 : 24)], body);
  }

  const KINDS = { flow, cards, calc, table, stack, nest, cells, bars, ratio, count, seq, gantt, quad, head, note, graph, tree, cycle, venn, plot };

  FE.illustHtml = function (id) {
    const spec = illusts[id];
    if (!spec) return "";
    const [caption, ...parts] = spec;
    return `<figure class="illust"><figcaption><b>ポイント</b><span>${caption}</span></figcaption>${parts.map(([kind, ...args]) => `<div class="il-part">${KINDS[kind](...args)}</div>`).join("")}</figure>`;
  };
  FE.illustIds = () => Object.keys(illusts);
})(window.FE);
