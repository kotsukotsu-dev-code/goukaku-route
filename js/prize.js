// ごほうびの画面（チップの着せ替えと実績バッジ）。決まりは reward.js、目標を達成したときの演出は calendar.js にある。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  // 着せ替えの見本。耳の先から足元まで入る枠にする（一部だけを大きく見せると、切れて見えるため）
  const bust = (w) => FE.chipSvg("normal", { [w.slot]: w.id }).replace('viewBox="0 0 120 120"', 'viewBox="-9 0 124 117"');

  // バッジは IC チップの形。取ると端子に電気が通る
  FE.badgeSvg = function ({ face }, isOn) {
    const pins = [17, 28, 39].map((n) => `M${n} 4v7M${n} 45v7M4 ${n}h7M45 ${n}h7`).join("");
    const inside = face.startsWith("@")
      ? `<g transform="translate(16.5 16.5) scale(0.958)"><path class="face" d="${FE.ICONS[face.slice(1)]}"/></g>`
      : `<text x="28" y="${face.length > 2 ? 33 : 34.5}" class="${face.length > 2 ? "long" : ""}">${face}</text>`;
    return `<svg class="badge${isOn ? " on" : ""}" viewBox="0 0 56 56" aria-hidden="true"><path class="pins" d="${pins}"/><rect x="10" y="10" width="36" height="36" rx="9"/>${inside}</svg>`;
  };

  // 達成した日の合計と、次のごほうびまでの棒
  FE.gaugeHtml = function (met) {
    const next = FE.nextWear(met);
    const before = Math.max(0, ...FE.WEARS.filter((w) => w.days <= met).map((w) => w.days)); // 1つ前のごほうびの日数
    const hint = (FE.wearHint(met) || "全部そろいました！ おめでとうございます。").replace(/「.+?」/, '<span class="part">$&</span>');
    return `<p class="met">達成した日　<strong class="num">${met}</strong>日</p>
              ${next ? `<div class="gauge" aria-hidden="true"><i style="width:${((met - before) * 100) / (next.days - before)}%"></i></div>` : ""}
              <p>${hint}</p>`;
  };

  const soundName = () => `${FE.uiIcon(FE.isSoundOn() ? "soundOn" : "soundOff")}<span><span class="long-name">効果音 </span>${FE.isSoundOn() ? "オン" : "オフ"}</span>`;

  const shortDate = (ms) => {
    const d = new Date(ms);
    return `${d.getMonth() + 1}月${d.getDate()}日`;
  };

  // record: 学習の記録、onHome: 最初の画面へ
  FE.showPrizes = function (app, { record, onHome }) {
    const { days = {}, badges = {} } = record;
    const met = FE.metDays(days);

    app.className = "score-page prize-page";
    app.innerHTML = `
      <header class="top">
        <h1>${FE.icon("gift")}ごほうび</h1>
        <button type="button" data-act="sound" aria-label="効果音">${soundName()}</button>
        <button type="button" data-act="home">${FE.uiIcon("home")}最初の画面へ</button>
      </header>
      <div class="prize-cols">
        <section class="panel closet">
          <h2>チップの着せ替え</h2>
          <div class="mirror">
            <div class="model"></div>
            <div>
              ${FE.gaugeHtml(met)}
              <p class="note">科目Aと科目Bの両方で今日の目標を達成すると、1日と数えます。休んでも減りません。</p>
            </div>
          </div>
          <div class="wears">${FE.WEARS.map((w) => {
            const isOpen = w.days <= met;
            return `<button type="button" data-wear="${w.id}"${isOpen ? "" : " disabled"}>${bust(w)}<b>${w.name}</b><small>${isOpen ? "" : `あと${w.days - met}日`}</small></button>`;
          }).join("")}</div>
        </section>
        <section class="panel badges">
          <h2>実績バッジ<small><b class="num">${Object.keys(badges).filter(FE.badgeOf).length}</b> / ${FE.BADGES.flatMap((g) => g.list).length}個</small></h2>
          <div class="groups">${(() => {
            const state = FE.badgeState(record);
            return FE.BADGES.map((g) => `<div><h3>${g.group}</h3><ul>${g.list.map((b) => {
              const at = badges[b.id];
              return `<li${at ? ' class="on"' : ""}>${FE.badgeSvg(b, Boolean(at))}<div><b>${b.name}</b><p>${b.note}</p><small>${at ? `○ ${shortDate(at)}に獲得` : state[b.id].now}</small></div></li>`;
            }).join("")}</ul></div>`).join("");
          })()}</div>
        </section>
      </div>`;
    const $ = (selector) => app.querySelector(selector);

    function dress() {
      const wear = FE.wearing();
      $(".model").innerHTML = FE.chipSvg("happy");
      for (const b of app.querySelectorAll("[data-wear]:enabled")) {
        const isOn = Object.values(wear).includes(b.dataset.wear);
        b.setAttribute("aria-pressed", isOn);
        b.querySelector("small").textContent = isOn ? "○ 着用中" : "押すと着ける";
      }
    }

    $(".wears").addEventListener("click", (e) => {
      const b = e.target.closest("[data-wear]");
      if (!b) return;
      FE.putOn(FE.WEARS.find((w) => w.id === b.dataset.wear), b.getAttribute("aria-pressed") !== "true");
      dress();
    });
    $("[data-act=sound]").addEventListener("click", () => {
      FE.setSound(!FE.isSoundOn());
      $("[data-act=sound]").innerHTML = soundName();
      FE.readySound();
      setTimeout(() => FE.playSound("stamp"), 120); // オンにしたときは、どんな音かを1つ鳴らす
    });
    $("[data-act=home]").addEventListener("click", onHome);
    dress();
    FE.markSeen(record);
    window.scrollTo(0, 0);
    $("[data-act=home]").focus({ preventScroll: true });
  };
})(window.FE);
