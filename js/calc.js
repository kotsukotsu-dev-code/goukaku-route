// 計算問題の「計算のしかた」。手順と筆算を描く。台本は data/calc/ にある。
//
// 1問の形は ["使う式", ["手順の見出し", 部品, 部品…], …]。部品は文字列で、1文字目が種類を表す。
//   "%12*8|M ビット"   筆算つきの計算。演算子は + - * / と r（余りのある割り算）。割り切れないときは "%1400/15:1" で小数第1位まで
//   "~3+4+5|日"        小さい数を、左から順に足していく
//   "=40 ＋ 10 ＝ 50 人"  暗算でできる式
//   "!…"               間違えやすい所
//   "^…"               計算を楽にするこつ
//   そのほか            ふつうの文章
// 答えと筆算の途中の数は、ここで計算して出す（書き写しの間違いを防ぐため）。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const all = {};
  FE.addCalcs = (calcs) => Object.assign(all, calcs);
  FE.hasCalc = (id) => id in all;

  // ---------- 数。小数の誤差が出ないよう、整数 n と小数のけた数 e（n ÷ 10^e）で持つ ----------

  const pow = (k) => 10n ** BigInt(k);
  function parse(text) {
    const [int, dec = ""] = text.trim().split(".");
    return trim({ n: BigInt(int + dec), e: dec.length });
  }
  function trim({ n, e }) {
    while (e > 0 && n % 10n === 0n) { n /= 10n; e--; }
    return { n, e };
  }
  // 整数部と小数部の文字。小数部は digits けたにそろえる
  function split({ n, e }, digits = e) {
    const text = (n * pow(digits - e)).toString().padStart(digits + 1, "0");
    return [text.slice(0, text.length - digits), text.slice(text.length - digits)];
  }
  function show(x) {
    const [int, dec] = split(trim(x));
    return int.replace(/\B(?=(\d{3})+$)/g, ",") + (dec && `.${dec}`);
  }

  const comma = (n) => show({ n, e: 0 });

  // ---------- 筆算の絵。マス目に数字を置いて SVG にする ----------

  const W = 19; // 1けたの幅
  const H = 29; // 1行の高さ
  function sheet() {
    const parts = [];
    let [left, right, bottom] = [0, 0, 0];
    const see = (from, to, row) => {
      left = Math.min(left, from);
      right = Math.max(right, to);
      bottom = Math.max(bottom, row);
    };
    const x = (col) => (col + 0.5) * W;
    return {
      // text の最後の文字を col に置く。name は文字ごとの見た目
      put(text, col, row, name = "") {
        [...text].forEach((c, i) => {
          const at = col - text.length + 1 + i;
          parts.push(`<text x="${x(at)}" y="${row * H + 22}"${name ? ` class="${name}"` : ""}>${c}</text>`);
        });
        see(col - text.length + 1, col + 1, row + 1);
      },
      small(text, col, row) {
        parts.push(`<text x="${x(col)}" y="${row * H + 24}" class="small">${text}</text>`);
        see(col, col + 1, row + 1);
      },
      // col の右下に小数点を打つ
      point(col, row, name = "") {
        parts.push(`<circle cx="${(col + 1) * W}" cy="${row * H + 21}" r="2.2"${name ? ` class="${name}"` : ""}/>`);
      },
      line(from, to, row) {
        parts.push(`<path d="M${from * W} ${row * H}H${(to + 1) * W}"/>`);
        see(from, to + 1, row);
      },
      // 割り算の「かぎ」
      hook(from, to, row) {
        const y = row * H;
        parts.push(`<path d="M${from * W - 6} ${y + H - 1}q9 ${-H / 2} 0 ${1 - H}H${(to + 1) * W}"/>`);
        see(from, to + 1, row + 1);
      },
      svg(name) {
        const box = [left * W - 4, 0, (right - left) * W + 8, bottom * H + 4];
        return `<svg class="hs" viewBox="${box.join(" ")}" width="${box[2]}" height="${box[3]}" role="img" aria-label="筆算 ${name}">${parts.join("")}</svg>`;
      },
    };
  }

  // 足し算と引き算で使う、位をそろえた数字の並び。足した 0 は薄くする
  function putAligned(s, x, digits, width, row) {
    const [int, dec] = split(x, digits);
    s.put(int, width - digits - 1, row);
    if (digits > 0) {
      s.point(width - digits - 1, row);
      s.put(dec.slice(0, x.e), width - digits + x.e - 1, row);
      s.put(dec.slice(x.e), width - 1, row, "pad");
    }
  }
  function putResult(s, x, digits, width, row) {
    const [int, dec] = split(x, digits);
    s.put(int + dec, width - 1, row, "ans");
    if (digits > 0) s.point(width - digits - 1, row, "ans");
  }
  const digitsOf = (x, digits, width) => split(x, digits).join("").padStart(width, "0").split("").map(Number);

  function add(list) {
    const digits = Math.max(...list.map((x) => x.e));
    const sum = { n: list.reduce((n, x) => n + x.n * pow(digits - x.e), 0n), e: digits };
    const width = split(sum, digits).join("").length;
    const rows = list.map((x) => digitsOf(x, digits, width));
    const s = sheet();
    let carry = 0;
    let hasCarry = false;
    for (let i = width - 1; i > 0; i--) {
      carry = Math.floor((rows.reduce((n, r) => n + r[i], 0) + carry) / 10);
      if (carry > 0) {
        s.small(String(carry), i - 1, 0);
        hasCarry = true;
      }
    }
    const top = hasCarry ? 1 : 0;
    list.forEach((x, i) => putAligned(s, x, digits, width, top + i));
    s.put("＋", -1, top + list.length - 1);
    s.line(-1, width - 1, top + list.length);
    putResult(s, sum, digits, width, top + list.length);
    return {
      value: sum, sheet: s,
      how: [digits > 0 ? "小数点の位置をそろえて書き、右の位から順に足します。" : "一の位をそろえて書き、右の位から順に足します。",
        hasCarry ? "上の小さい数字は、くり上がりです。" : ""],
    };
  }

  function sub(a, b) {
    const digits = Math.max(a.e, b.e);
    const rest = { n: a.n * pow(digits - a.e) - b.n * pow(digits - b.e), e: digits };
    const width = split(a, digits).join("").length;
    const from = digitsOf(a, digits, width);
    const take = digitsOf(b, digits, width);
    const now = [...from];
    for (let i = width - 1; i >= 0; i--) {
      if (now[i] >= take[i]) continue;
      now[i] += 10;
      let j = i - 1;
      for (; now[j] === 0; j--) now[j] = 9;
      now[j]--;
    }
    const s = sheet();
    const hasBorrow = now.some((d, i) => d !== from[i]);
    now.forEach((d, i) => { if (d !== from[i]) s.small(String(d), i, 0); });
    const top = hasBorrow ? 1 : 0;
    putAligned(s, a, digits, width, top);
    putAligned(s, b, digits, width, top + 1);
    s.put("－", -1, top + 1);
    s.line(-1, width - 1, top + 2);
    putResult(s, rest, digits, width, top + 2);
    return {
      value: rest, sheet: s,
      how: [digits > a.e ? `${show(a)} を ${split(a, digits).join(".")} と書いて、けたをそろえます。` : "位をそろえて書き、右の位から順に引きます。",
        hasBorrow ? "上の小さい数字は、となりから借りたあと（くり下がり）の数です。" : ""],
    };
  }

  // 0 と小数点を外した数と、外した分。例 3,000 → 3 と 0が3つ、0.25 → 25 と 小数2けた
  function strip({ n, e }) {
    let zeros = 0;
    while (n > 0n && n % 10n === 0n) { n /= 10n; zeros++; }
    return { n, zeros, e };
  }
  // 1けたを掛けるときの、位ごとの九九。例 676 × 6 → 600×6、70×6、6×6
  function byPlace(top, d) {
    const parts = [...top].map((c, i) => BigInt(c) * pow(top.length - 1 - i)).filter((n) => n > 0n);
    if (parts.length < 2 || d === 1n) return "";
    return `<small>${parts.map((n) => `${comma(n)} × ${d} ＝ ${comma(n * d)}`).join("、")} を足す</small>`;
  }
  function mul(a, b) {
    let [p, q] = [strip(a), strip(b)];
    if (q.n.toString().length > p.n.toString().length) [p, q] = [q, p];
    const zeros = p.zeros + q.zeros;
    const e = p.e + q.e;
    const product = p.n * q.n;
    const value = trim({ n: a.n * b.n, e: a.e + b.e });
    const [top, low] = [p.n.toString(), q.n.toString()];
    const how = [];
    const isPlain = zeros === 0 && e === 0;
    if (!isPlain) how.push(`${zeros ? (e ? "うしろの 0 と小数点" : "うしろの 0 ") : "小数点"}を外して、${comma(p.n)} × ${comma(q.n)} を計算します。`);
    let s = null;
    if (q.n === 1n) {
      how.push(`${comma(p.n)} × 1 ＝ ${comma(p.n)}`);
    } else if (top.length > 1) {
      s = sheet();
      const last = product.toString().length - 1;
      s.put(top, last, 0);
      s.put(low, last, 1);
      const from = Math.min(last - top.length, last - low.length, -1);
      s.put("×", from, 1);
      s.line(from, last, 2);
      const partials = [...low].reverse().map((d, k) => ({ d: BigInt(d), k })).filter((x) => x.d > 0n);
      if (low.length > 1) {
        partials.forEach(({ d, k }, i) => {
          s.put((p.n * d).toString(), last - k, 2 + i);
          how.push(`${comma(p.n)} × ${d} ＝ ${comma(p.n * d)}${k > 0 ? `（${k}けた左にずらして書く）` : ""}${byPlace(top, d)}`);
        });
        s.line(from, last, 2 + partials.length);
        s.put(product.toString(), last, 2 + partials.length, "ans");
        how.push(`全部足して ${comma(product)}`);
      } else {
        s.put(product.toString(), last, 2, "ans");
        how.push(`${comma(p.n)} × ${low} ＝ ${comma(product)}${byPlace(top, q.n)}`);
      }
    } else {
      how.push(`九九で ${top} × ${low} ＝ ${product}`);
    }
    if (!isPlain && zeros === e) {
      how.push(`外した 0 の数と小数のけた数が同じなので、打ち消し合います。答えは <b>${show(value)}</b>`);
    } else if (!isPlain) {
      const back = [zeros ? `0 を${zeros}つ付ける` : "", e ? `小数点を左へ${e}つ動かす` : ""].filter(Boolean).join(" → ");
      how.push(`外した分を戻します。${back} → <b>${show(value)}</b>`);
    }
    return { value, sheet: s, how };
  }

  // digits は小数の最大けた数。isRest なら、整数で割って余りを出す
  function div(a, b, digits, isRest) {
    const how = [];
    let by = b.n;
    let from = a;
    if (!isRest) {
      const { n, zeros, e } = strip(b);
      by = n;
      const shift = e - zeros; // 両方に 10^shift を掛けると、割る数が 0 の付かない整数になる
      from = trim(shift >= 0 ? { n: a.n * pow(shift), e: a.e } : { n: a.n, e: a.e - shift });
      const next = `${show(from)} ÷ ${comma(by)}`;
      if (shift > 0) how.push(`割る数の小数点を消すため、両方の小数点を右へ${shift}つ動かします。${next}`);
      if (by === 1n) {
        how.push(shift < 0 ? (from.e > 0 ? `${show(b)} で割ると、小数点が左へ${-shift}つ動きます。` : `${show(b)} で割るときは、うしろの 0 を${-shift}つ消します。`) : "1 で割っても、数は変わりません。");
        return { value: from, sheet: null, how, rest: null, isCut: false };
      }
      if (shift < 0) how.push(from.e > a.e ? `数を小さくするため、両方を ${comma(pow(-shift))} で割っておきます。${next}` : `両方から、うしろの 0 を${-shift}つずつ消します。${next}`);
    }
    const [int, dec] = split(from);
    const step = [];
    const text = int + dec;
    let rest = 0n;
    let quotient = "";
    const max = isRest ? int.length : int.length + digits;
    for (let i = 0; i < max && (i < text.length || rest > 0n); i++) {
      const now = rest * 10n + BigInt(text[i] ?? 0);
      const d = now / by;
      rest = now - d * by;
      quotient += d;
      if (d > 0n) step.push({ i, now, d, rest });
    }
    const width = quotient.length;
    const used = (text + "0".repeat(width)).slice(0, Math.max(width, text.length));
    const value = { n: BigInt(quotient), e: Math.max(0, width - int.length) };
    const isCut = !isRest && (rest > 0n || width < text.length);

    // 絵
    const s = sheet();
    const last = int.length - 1;
    const first = Math.min(last, step[0]?.i ?? last);
    s.put(quotient.slice(first), width - 1, 0, "ans");
    if (width > int.length) s.point(last, 0, "ans");
    s.put(by.toString(), -2, 1);
    s.hook(0, used.length - 1, 1);
    s.put(used.slice(0, text.length), text.length - 1, 1);
    s.put(used.slice(text.length), used.length - 1, 1, "pad");
    if (used.length > int.length) s.point(last, 1);
    let row = 2;
    step.forEach(({ i, now, d }, k) => {
      if (k > 0) s.put(now.toString(), i, row++);
      s.put((by * d).toString(), i, row++);
      s.line(i - now.toString().length + 1, i, row);
    });
    s.put(rest.toString(), rest === 0n && step.length > 0 ? step[step.length - 1].i : width - 1, row, isRest ? "ans" : "pad");

    // 読み方
    if (!isRest && step[0]?.i > last) how.push(`${comma(BigInt(int))} は ${by} より小さいので、商は「0.」から始めます。`);
    if (step.length === 0) how.push(`${comma(rest)} の中に ${comma(by)} は入りません。商は 0 で、${comma(rest)} がそのまま余りです。`);
    step.forEach(({ now, d, rest: r }) => {
      const over = by > 9n && d < 9n ? `<small>${comma(by)} × ${d + 1n} ＝ ${comma(by * (d + 1n))} では、${comma(now)} を超えてしまう</small>` : "";
      how.push(`${comma(now)} の中に ${comma(by)} は ${d} 回。${comma(by)} × ${d} ＝ ${comma(by * d)}、残り ${comma(r)}${over}`);
    });
    const tail = width - 1 - (step[step.length - 1]?.i ?? width);
    if (tail > 0 && !isCut) how.push("割り切れたあとの位には、商に 0 を書きます。");
    if (isCut) how.push("この先も続くので、ここで止めます。");
    else if (used.length > text.length) how.push("薄い 0 は、続けて割るために付け足した 0 です。");
    return { value, sheet: s, how, rest: isRest ? rest : null, isCut };
  }

  const SIGN = { "+": "＋", "-": "－", "*": "×", "/": "÷", r: "÷" };
  // 式を計算する。text は "1400/15:1" の形
  FE.calculate = function (text) {
    const [body, digits] = text.split(":");
    const op = /[-+*/r]/.exec(body)[0];
    const list = body.split(op).map(parse);
    const [a, b] = list;
    const result = op === "+" ? add(list) : op === "-" ? sub(a, b) : op === "*" ? mul(a, b) : div(a, b, digits === undefined ? 6 : Number(digits), op === "r");
    return { ...result, name: list.map(show).join(` ${SIGN[op]} `), answer: show(result.value) + (result.isCut ? "…" : "") };
  };

  // 「残り 12」や「＝ 76 ナノ秒」の途中で行が折れないよう、切れ目ごとに包む。空白は外に出す
  const wrap = (html, cut) => html.split(cut).map((s) => `<span>${s.trimEnd()}</span>${s.endsWith(" ") ? " " : ""}`).join("");
  const wrapEq = (html) => wrap(html, /(?<=：)|(?=＝ )|(?<=[ぁ-んァ-ヶー一-龥])(?=（)/);
  const wrapHow = (html) => wrap(html, /(?<=[。、])(?=.)|(?=→ )|(?=（)/);
  const howHtml = (html) => {
    const [main, small] = html.split(/<\/?small>/);
    return `<li>${wrapHow(main)}${small ? `<small>${wrapHow(small)}</small>` : ""}</li>`;
  };

  function workHtml(text) {
    const [body, unit = ""] = text.split("|");
    const { name, answer, sheet: s, how, rest } = FE.calculate(body);
    const isRest = rest !== undefined && rest !== null;
    const lines = how.filter(Boolean).map(howHtml).join("");
    return `<div class="work"><p class="eq">${wrapEq(`${name} ＝ <b>${answer}</b>${isRest ? ` 余り <b>${comma(rest)}</b>` : ""}${unit ? ` ${unit}` : ""}`)}</p>
        <div class="hand">${s ? s.svg(`${name} ＝ ${answer}`) : ""}<ul>${lines}</ul></div></div>`;
  }

  // 左から順に足す
  function chainHtml(text) {
    const [body, unit = ""] = text.split("|");
    const list = body.split("+").map(parse);
    let sum = list[0];
    const steps = list.slice(1).map((x) => {
      sum = add([sum, x]).value;
      return `<span class="plus">＋${show(x)}</span><span class="sum">${show(sum)}</span>`;
    });
    return `<div class="work"><p class="eq">${wrapEq(`${list.map(show).join(" ＋ ")} ＝ <b>${show(sum)}</b>${unit ? ` ${unit}` : ""}`)}</p>
        <p class="chain"><span class="sum">${show(list[0])}</span>${steps.join("")}</p></div>`;
  }

  function partHtml(text) {
    const body = text.slice(1);
    switch (text[0]) {
      case "%": return workHtml(body);
      case "~": return chainHtml(body);
      case "=": return `<div class="work">${body.split("\n=").map((line) => `<p class="eq">${wrapEq(line.replace(/([＝→] )(－?[\d,.]+(?:／\d+)?％?)([^＝→×÷＋－]*)$/, "$1<b>$2</b>$3"))}</p>`).join("")}</div>`;
      case "!": return `<p class="care"><b>注意</b>${body}</p>`;
      case "^": return `<p class="care tip"><b>こつ</b>${body}</p>`;
      default: return `<p>${text}</p>`;
    }
  }

  // 続けて並ぶ「=」の式は、1つの枠にまとめる
  function partsHtml(parts) {
    const groups = [];
    for (const part of parts) {
      const last = groups.length - 1;
      if (part[0] === "=" && groups[last]?.[0] === "=") groups[last] += `\n${part}`;
      else groups.push(part);
    }
    return groups.map(partHtml).join("");
  }

  FE.calcHtml = function (id) {
    if (!all[id]) return "";
    const [rule, ...steps] = all[id];
    return `<section class="sheet-card calc"><h2>計算のしかた</h2>
        ${rule ? `<p class="rule"><b>使う式</b><span>${rule}</span></p>` : ""}
        <ol>${steps.map(([title, ...parts]) => `<li><h3>${title}</h3>${partsHtml(parts)}</li>`).join("")}</ol></section>`;
  };
})(window.FE);
