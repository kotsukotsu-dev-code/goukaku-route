// かみくだき解説。解説よりもっとやさしい説明を画面に出し、ブラウザの読み上げ機能で声にする。
// 文章は data/talk/ にあり、"問題ID": ["何を聞かれているか", "たとえ話", "だから答えは"] の形で書く。
// 画面の文字と読み方を変えたい所は {画面の文字|よみ}、1文字ずつ読ませたい所は {1010} と書く。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const talks = {};
  FE.addTalks = (more) => Object.assign(talks, more);

  const STEPS = ["何を聞かれている？", "たとえると", "だから答えは"];

  // ---------- 読み方 ----------

  // 声が読み間違える言葉の直し方は js/yomi.js にある
  const YOMI = FE.YOMI.map(([from, to]) => [new RegExp(from, "g"), to]);
  const DIGITS = { 0: "ゼロ", 1: "イチ", 2: "ニー", 3: "サン", 4: "ヨン", 5: "ゴー", 6: "ロク", 7: "ナナ", 8: "ハチ", 9: "キュー" };
  const MARKED = /\{([^{}|]+)(?:\|([^{}|]+))?\}/g;

  const spell = (text) => [...text].map((c) => DIGITS[c] || c).join(" ");
  const shown = (text) => text.replace(MARKED, "$1");
  FE.talkReading = (text) =>
    YOMI.reduce((t, [from, to]) => t.replace(from, to), text.replace(MARKED, (_, word, yomi) => yomi || spell(word)))
      .replace(/[「」『』]/g, " ");

  // 「。」「？」「！」のあとで文に分ける。閉じかっこが続くときは、かっこのあとで分ける
  FE.talkSentences = (text) => text.match(/[^。？！]+(?:[。？！]+[」』）]*|$)/g) || [];

  // ---------- 声 ----------

  const synth = window.speechSynthesis;
  const canSpeak = Boolean(synth && window.SpeechSynthesisUtterance);
  const RATES = [[0.8, "ゆっくり"], [1, "ふつう"], [1.3, "はやめ"], [1.6, "かなり速い"]];

  // 声と速さの好み。学習記録の形を変えないように、別のキーに入れる
  const KEY = "fe-study-voice";
  let taste = { rate: 1, voice: "" };
  try {
    taste = { ...taste, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch (e) {
    // 読めないときは、最初の設定のまま使う
  }

  // 端末の中にある声を先に並べる。ネットの声は、選んだときだけ使う
  const voices = () => (canSpeak ? synth.getVoices() : [])
    .filter((v) => /^ja\b/i.test(v.lang))
    .sort((a, b) => b.localService - a.localService);
  const currentVoice = () => voices().find((v) => v.name === taste.voice) || voices().find((v) => v.localService) || null;
  const voiceLabel = (v) =>
    v.name.replace(/^Microsoft /, "").replace(/ Online \(Natural\)/, "").replace(/ - .*$/, "") + (v.localService ? "" : "（ネット使用）");
  const voiceOptions = () => voices()
    .map((v) => `<option value="${v.name}"${v === currentVoice() ? " selected" : ""}>${voiceLabel(v)}</option>`).join("");

  FE.talkHtml = function (id) {
    const talk = talks[id];
    if (!talk) return "";
    const steps = talk.map((text, i) => `<dt>${STEPS[i]}</dt><dd>${
      FE.talkSentences(text).map((s) => `<span data-say="${FE.talkReading(s)}">${shown(s)}</span>`).join("")}</dd>`).join("");
    const controls = canSpeak
      ? `<div class="voice">
          <button type="button" data-talk="play"></button>
          <button type="button" data-talk="again">最初から</button>
          <label>速さ <select data-talk="rate">${RATES.map(([n, name]) => `<option value="${n}"${n === taste.rate ? " selected" : ""}>${name}</option>`).join("")}</select></label>
          <label${voices().length > 1 ? "" : " hidden"}>声 <select data-talk="voice">${voiceOptions()}</select></label>
          <p class="trouble" role="status" hidden></p>
        </div>`
      : `<p class="trouble">このブラウザでは、声を出せません。</p>`;
    return `<section class="talk" data-state="idle">${controls}<dl>${steps}</dl></section>`;
  };

  // ---------- 読み上げ ----------

  // 1文ずつ声にする。box: 読んでいる解説、at: 何文目か。止めたときは at を残し、その文の頭から続ける
  let box = null;
  let at = 0;
  let isPlaying = false;
  let turn = 0; // 止めたあとに届く、前の文の「終わり」の知らせを見分ける番号
  let speaking = null; // 話し終わる前に片づけられると「終わり」が届かないので、持っておく

  const PLAY = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>`;
  const STOP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13M15.5 5.5v13"/></svg>`;
  function setState(target, state) {
    target.dataset.state = state;
    const button = target.querySelector("[data-talk=play]");
    if (!button) return;
    const [icon, name] = { idle: [PLAY, "声で聞く"], playing: [STOP, "声を止める"], stopped: [PLAY, "続きを聞く"] }[state];
    button.innerHTML = `${icon}${name} <kbd>V</kbd>`;
  }

  function mark(sentence) {
    box.querySelector(".now")?.classList.remove("now");
    sentence?.classList.add("now");
  }

  function trouble(text) {
    const p = box.querySelector(".trouble");
    p.textContent = text;
    p.hidden = !text;
  }

  function speak() {
    const sentences = box.querySelectorAll("[data-say]");
    if (at >= sentences.length) {
      isPlaying = false;
      at = 0;
      mark(null);
      setState(box, "idle");
      return;
    }
    const mine = ++turn;
    const sentence = sentences[at];
    mark(sentence);
    speaking = new SpeechSynthesisUtterance(sentence.dataset.say);
    speaking.lang = "ja-JP";
    speaking.rate = taste.rate;
    const voice = currentVoice();
    if (voice) speaking.voice = voice;
    speaking.onend = () => {
      if (mine !== turn) return;
      at++;
      speak();
    };
    speaking.onerror = () => {
      if (mine !== turn) return;
      FE.stopTalk();
      trouble(voice && !voice.localService
        ? "声を出せませんでした。ネットにつながっているか確かめるか、別の声を選んでください。"
        : "声を出せませんでした。もう一度押すか、別の声を選んでください。");
    };
    synth.speak(speaking);
  }

  function play(target, from) {
    if (box && box !== target && box.isConnected) setState(box, "idle");
    box = target;
    at = from;
    isPlaying = true;
    turn++;
    synth.cancel();
    trouble("");
    setState(box, "playing");
    speak();
  }

  FE.stopTalk = function () {
    if (!isPlaying) return;
    isPlaying = false;
    turn++;
    synth.cancel();
    if (box.isConnected) setState(box, "stopped");
  };

  function toggle(target) {
    if (isPlaying && box === target) FE.stopTalk();
    else play(target, box === target ? at : 0);
  }

  if (!canSpeak) return;

  document.addEventListener("DOMContentLoaded", () => {
    const app = document.getElementById("app");

    app.addEventListener("click", (e) => {
      const button = e.target.closest("button[data-talk]");
      if (!button) return;
      const target = button.closest(".talk");
      if (button.dataset.talk === "play") toggle(target);
      else play(target, 0);
      if (e.detail > 0) button.blur(); // マウスで押したあとも、Enter で次の問題へ進めるようにする
    });

    // 声や速さを変えたら、今の文から読み直す
    app.addEventListener("change", (e) => {
      const { talk } = e.target.dataset;
      if (talk !== "rate" && talk !== "voice") return;
      taste[talk] = talk === "rate" ? Number(e.target.value) : e.target.value;
      try {
        localStorage.setItem(KEY, JSON.stringify(taste));
      } catch (err) {
        // 保存できなくても、この画面の間は使える
      }
      e.target.blur();
      if (isPlaying) play(box, at);
    });

    // 次の問題や別の画面へ移ったら、声を止める。新しく出た解説のボタンには名前を付ける
    new MutationObserver(() => {
      if (isPlaying && !box.isConnected) FE.stopTalk();
      for (const target of app.querySelectorAll("[data-talk=play]:empty")) setState(target.closest(".talk"), "idle");
    }).observe(app, { childList: true, subtree: true });

    // 声の一覧は、あとから届くことがある
    synth.addEventListener?.("voiceschanged", () => {
      for (const select of app.querySelectorAll("[data-talk=voice]")) {
        select.innerHTML = voiceOptions();
        select.parentElement.hidden = voices().length < 2;
      }
    });
    synth.getVoices();
  });

  document.addEventListener("keydown", (e) => {
    if (e.code !== "KeyV" || e.repeat || e.ctrlKey || e.altKey || e.metaKey) return;
    const target = document.querySelector(".talk");
    if (!target || target.closest("[inert]")) return;
    e.preventDefault();
    toggle(target);
  });

  window.addEventListener("pagehide", () => FE.stopTalk());
})(window.FE);
