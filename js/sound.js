// 演出の効果音。音のファイルは使わず、その場で波の形から作る（ネットがなくても鳴る）。
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const VOLUME = 0.5; // 解説の声より大きくならないようにする

  // 1つの音。f は [始めの高さ, 終わりの高さ]（Hz）。すぐ立ち上がり、time 秒で消える
  function tone(ctx, out, at, { type = "sine", f, time, level }) {
    const wave = ctx.createOscillator();
    const gain = ctx.createGain();
    wave.type = type;
    wave.frequency.setValueAtTime(f[0], at);
    if (f[1]) wave.frequency.exponentialRampToValueAtTime(f[1], at + time * 0.7);
    gain.gain.setValueAtTime(0.0001, at);
    gain.gain.exponentialRampToValueAtTime(level, at + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, at + time);
    wave.connect(gain).connect(out);
    wave.start(at);
    wave.stop(at + time + 0.02);
  }

  // ざらっとした短い音。filter は残す高さ
  function noise(ctx, out, at, { filter, f, time, level }) {
    const size = Math.ceil(ctx.sampleRate * time);
    const buffer = ctx.createBuffer(1, size, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < size; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / size) ** 2;
    const source = ctx.createBufferSource();
    const pass = ctx.createBiquadFilter();
    const gain = ctx.createGain();
    source.buffer = buffer;
    pass.type = filter;
    pass.frequency.value = f;
    gain.gain.value = level;
    source.connect(pass).connect(gain).connect(out);
    source.start(at);
  }

  // 鈴のような音。上の音を少し重ねて、澄んだ響きにする
  const bell = (ctx, out, at, f, time, level) => {
    tone(ctx, out, at, { f: [f], time, level });
    tone(ctx, out, at, { f: [f * 2], time: time * 0.6, level: level * 0.3 });
    tone(ctx, out, at, { f: [f * 3], time: time * 0.3, level: level * 0.12 });
  };

  const SOUNDS = {
    // 配線がともる。step が進むほど高くなる（ミ → ソ）
    wire(ctx, out, at, step) {
      const f = [659.3, 784][step] || 784;
      noise(ctx, out, at, { filter: "highpass", f: 4200, time: 0.05, level: 0.1 });
      tone(ctx, out, at, { type: "triangle", f: [f / 2, f], time: 0.16, level: 0.24 });
      bell(ctx, out, at + 0.06, f, 0.42, 0.4);
    },
    // 達成の端子がともる。ド・ミ・ソ・ドと駆け上がる
    goal(ctx, out, at) {
      [1046.5, 1318.5, 1568, 2093].forEach((f, i) => bell(ctx, out, at + i * 0.07, f, 0.9 - i * 0.08, 0.28));
      tone(ctx, out, at, { type: "triangle", f: [523.3], time: 0.7, level: 0.12 });
    },
    // スタンプを「ポン」と押す
    stamp(ctx, out, at) {
      tone(ctx, out, at, { f: [210, 72], time: 0.24, level: 0.85 });
      tone(ctx, out, at, { type: "triangle", f: [420, 150], time: 0.09, level: 0.3 });
      noise(ctx, out, at, { filter: "lowpass", f: 1500, time: 0.07, level: 0.5 });
    },
    // バッジが届く
    badge(ctx, out, at) {
      bell(ctx, out, at, 1318.5, 0.3, 0.26);
      bell(ctx, out, at + 0.09, 1760, 0.5, 0.3);
    },
  };

  // 端末の音の出口。ボタンを押した流れの中で用意しないと、鳴らしてもらえない（ブラウザの決まり）
  let live = null;
  FE.readySound = function () {
    if (!FE.isSoundOn()) return;
    try {
      live = live || new (window.AudioContext || window.webkitAudioContext)();
      if (live.state !== "running") live.resume().catch(() => {});
    } catch (e) {
      live = null; // 音を出せない端末。演出は音なしで続ける
    }
  };

  FE.playSound = function (name, step) {
    if (!live || live.state !== "running" || !FE.isSoundOn()) return;
    const out = live.createGain();
    out.gain.value = VOLUME;
    out.connect(live.destination);
    SOUNDS[name](live, out, live.currentTime + 0.01, step);
  };

  // 音の大きさや長さを確かめるための書き出し（tools やテストで使う）
  FE.renderSound = async function (name, step) {
    const ctx = new OfflineAudioContext(1, 44100 * 1.5, 44100);
    const out = ctx.createGain();
    out.gain.value = VOLUME;
    out.connect(ctx.destination);
    SOUNDS[name](ctx, out, 0.01, step);
    return (await ctx.startRendering()).getChannelData(0);
  };
})(window.FE);
