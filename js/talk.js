// かみくだき解説の音声。解説よりもっとやさしい説明を、声で聞けるようにする。画面にはボタンだけを出す。
// 音声は data/voice/問題ID.mp3。台本 data/talk/ から tools/make_voice.py で作る。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  FE.talkHtml = (id) => `<div class="talk" data-id="${id}" data-state="idle">
        <button type="button" data-talk="play"></button>
        <button type="button" data-talk="again">最初から</button>
        <p class="trouble" role="status" hidden></p>
      </div>`;

  // 音声は1つだけ使い回す。iPhone では、押したときに鳴らした音声でないと、続けて鳴らせないため
  const audio = new Audio();
  audio.preload = "none";
  let box = null; // 読んでいる解説
  let isPlaying = false;

  const PLAY = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L13 19V5L7.5 9.5zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>`;
  const STOP = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 5.5v13M15.5 5.5v13"/></svg>`;
  function setState(target, state) {
    target.dataset.state = state;
    const [icon, name] = { idle: [PLAY, "声で聞く"], playing: [STOP, "声を止める"], stopped: [PLAY, "続きを聞く"] }[state];
    target.querySelector("[data-talk=play]").innerHTML = `${icon}${name} <kbd>V</kbd>`;
  }

  function trouble(text) {
    const p = box.querySelector(".trouble");
    p.textContent = text;
    p.hidden = !text;
  }

  function play(target, isFromStart) {
    FE.hushRun(); // 連続正解の音と重ねない
    if (box !== target) {
      box = target;
      audio.src = `data/voice/${target.dataset.id}.mp3`;
    } else if (audio.error) {
      audio.load(); // 読み込めなかったあとは、読み込みからやり直す
    } else if (isFromStart) {
      audio.currentTime = 0;
    }
    isPlaying = true;
    trouble("");
    setState(box, "playing");
    audio.play().catch((e) => {
      // すぐに止めたり、次の問題へ移ったりしたときの AbortError は、失敗ではない
      if (e.name !== "AbortError" && box === target) fail();
    });
  }

  function fail() {
    if (!isPlaying) return;
    FE.stopTalk();
    if (!box.isConnected) return;
    setState(box, "idle");
    trouble("声を出せませんでした。ネットにつながっているか確かめて、もう一度押してください。");
  }

  FE.stopTalk = function () {
    if (!isPlaying) return;
    isPlaying = false;
    audio.pause();
    if (box.isConnected) setState(box, "stopped");
  };

  function toggle(target) {
    if (isPlaying && box === target) FE.stopTalk();
    else play(target, false);
  }

  audio.addEventListener("ended", () => {
    isPlaying = false;
    audio.currentTime = 0;
    if (box.isConnected) setState(box, "idle");
  });

  audio.addEventListener("error", fail);

  // 電話がかかったときなど、端末のほうで声が止められたら、ボタンの表示も合わせる
  audio.addEventListener("pause", () => {
    if (!audio.ended) FE.stopTalk();
  });

  document.addEventListener("DOMContentLoaded", () => {
    const app = document.getElementById("app");

    app.addEventListener("click", (e) => {
      const button = e.target.closest("button[data-talk]");
      if (!button) return;
      const target = button.closest(".talk");
      if (button.dataset.talk === "play") toggle(target);
      else play(target, true);
      if (e.detail > 0) button.blur(); // マウスで押したあとも、Enter で次の問題へ進めるようにする
    });

    // 次の問題や別の画面へ移ったら、声を止める。新しく出た解説のボタンには名前を付ける
    new MutationObserver(() => {
      if (isPlaying && !box.isConnected) FE.stopTalk();
      for (const button of app.querySelectorAll("[data-talk=play]:empty")) setState(button.closest(".talk"), "idle");
    }).observe(app, { childList: true, subtree: true });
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
