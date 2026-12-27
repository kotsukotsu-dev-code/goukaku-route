// 学習記録の保存。localStorage の1つのキーに JSON で入れる。
//   answers:  [問題ID, 選んだ番号(0始まり), 正解なら1, 日時(ms)] を古い順に並べる。「自信なし」の印を付けた解答だけ、最後に 1 が付く
//   sessions: { start: 開始日時(ms), ms: 学習時間 }。start が1回の学習の目印になる
//   mocks:    模試の結果 { start, exam, at: 採点日時(ms), ms: かかった時間, correct: 正解数, n: 問題数, items: [[問題ID, 選んだ番号か null], …] }。受けるまでは項目がない。
//             items は出した順。2026-12-26 より前の結果にはない
//   days:     目標を達成した日 { "2026-12-27": "AB" }。片方の科目だけなら "A" か "B"。受験日を選んで数え始めるまでは項目がない
//   badges:   取った実績バッジ { バッジの id: 取った日時(ms) }。取るまでは項目がない
window.FE = window.FE || {};
(function (FE) {
  "use strict";

  const KEY = "fe-study";
  const EXAM_DATE = "fe-study-exam-date";
  const EXAM_DATE_AT = "fe-study-exam-date-at"; // 受験日を選んだ日時(ms)。どの端末で選んだ日が新しいかを比べる
  const MOCK = "fe-study-mock"; // 途中の模試
  const LAST = "fe-study-last"; // ふだんの学習の、いちばん新しい結果。成績の画面から開き直すために残す
  const VERSION = 1;

  const isCount = (n) => Number.isFinite(n) && n >= 0;
  const isAnswer = (a) =>
    Array.isArray(a) && (a.length === 4 || (a.length === 5 && a[4] === 1)) && typeof a[0] === "string" &&
    isCount(a[1]) && (a[2] === 0 || a[2] === 1) && isCount(a[3]);
  const isSession = (s) => s !== null && typeof s === "object" && isCount(s.start) && isCount(s.ms);

  const isMock = (m) => isSession(m) && (m.exam === "A" || m.exam === "B") && isCount(m.at) &&
    isCount(m.correct) && m.n > 0 && m.correct <= m.n &&
    (m.items === undefined || (Array.isArray(m.items) &&
      m.items.every((x) => Array.isArray(x) && typeof x[0] === "string" && (x[1] === null || isCount(x[1])))));

  const isMap = (d, isKey, isValue) => d === undefined ||
    (d !== null && typeof d === "object" && !Array.isArray(d) && Object.entries(d).every(([k, v]) => isKey.test(k) && isValue(v)));
  const isDays = (d) => isMap(d, /^\d{4}-\d{2}-\d{2}$/, (v) => v === "A" || v === "B" || v === "AB");
  const isBadges = (d) => isMap(d, /^\w+$/, isCount);

  // 文字列を記録として読む。形が違えば例外を出す
  function parse(text) {
    const d = JSON.parse(text);
    if (
      d === null || typeof d !== "object" || d.version !== VERSION ||
      !Array.isArray(d.answers) || !d.answers.every(isAnswer) ||
      !Array.isArray(d.sessions) || !d.sessions.every(isSession) ||
      (d.mocks !== undefined && !(Array.isArray(d.mocks) && d.mocks.every(isMock))) ||
      !isDays(d.days) || !isBadges(d.badges)
    ) {
      throw new Error("学習記録の形が違います");
    }
    return d;
  }

  function load() {
    const raw = localStorage.getItem(KEY);
    return raw === null ? { version: VERSION, answers: [], sessions: [] } : parse(raw);
  }

  // 毎回読み直してから書く。タブを2つ開いていても、片方の記録で上書きしないため
  function update(change) {
    const d = load();
    change(d);
    localStorage.setItem(KEY, JSON.stringify(d));
    return d;
  }

  // 起動時の点検。壊れた記録は消さずに別名で残し、新しい記録で始める
  function check() {
    const raw = localStorage.getItem(KEY);
    if (raw === null) return "ok";
    try {
      parse(raw);
      return "ok";
    } catch (e) {
      localStorage.setItem(KEY + ":broken:" + Date.now(), raw);
      localStorage.removeItem(KEY);
      return "broken";
    }
  }

  const addAnswer = (answer) => update((d) => d.answers.push(answer));

  // 解答に「自信なし」の印を付ける、または外す
  function setUnsure(id, at, isUnsure) {
    update((d) => {
      const a = d.answers.findLast((x) => x[0] === id && x[3] === at);
      if (a) a.splice(4, 1, ...(isUnsure ? [1] : []));
    });
  }

  function putSession(d, start, ms) {
    const found = d.sessions.find((s) => s.start === start);
    if (found) found.ms = Math.max(found.ms, ms);
    else d.sessions.push({ start, ms });
  }

  const saveSession = (start, ms) => update((d) => putSession(d, start, ms));

  // 模試の結果と解答をまとめて記録し、途中の模試を片付ける
  function finishMock(mock, answers) {
    update((d) => {
      d.answers.push(...answers);
      d.mocks = [...(d.mocks || []), mock];
      putSession(d, mock.start, mock.ms);
    });
    localStorage.removeItem(MOCK);
  }

  // 達成した科目を足し合わせる。どちらかだけの日どうしなら "AB" になる
  const joinExams = (x = "", y = "") => ["A", "B"].filter((e) => (x + y).includes(e)).join("");

  // 目標を達成した日とバッジを足す。一度付いたものは消さず、バッジは早いほうの日時を残す
  function putRewards(d, days, badges) {
    if (days) {
      d.days = { ...d.days };
      for (const [day, exams] of Object.entries(days)) d.days[day] = joinExams(d.days[day], exams);
    }
    if (badges && Object.keys(badges).length > 0) {
      d.badges = { ...d.badges };
      for (const [id, at] of Object.entries(badges)) d.badges[id] = Math.min(at, d.badges[id] ?? at);
    }
  }
  const addRewards = (days, badges) => update((d) => putRewards(d, days, badges));

  const loadMock = () => localStorage.getItem(MOCK);
  const saveMock = (text) => localStorage.setItem(MOCK, text);

  const loadLast = () => localStorage.getItem(LAST);
  const saveLast = (text) => localStorage.setItem(LAST, text);

  const totalMs = (d) => d.sessions.reduce((sum, s) => sum + s.ms, 0);

  // 読み込んだ記録を今の記録に足す。同じ解答・同じ学習は二重に数えない
  function merge(text) {
    const incoming = parse(text);
    let added = 0;
    update((d) => {
      const seen = new Map(d.answers.map((a) => [a[0] + "@" + a[3], a]));
      for (const a of incoming.answers) {
        const key = a[0] + "@" + a[3];
        const mine = seen.get(key);
        if (mine) {
          if (a[4] === 1) mine[4] = 1;
          continue;
        }
        seen.set(key, a);
        d.answers.push(a);
        added++;
      }
      d.answers.sort((x, y) => x[3] - y[3]);
      const byStart = new Map(d.sessions.map((s) => [s.start, s]));
      for (const s of incoming.sessions) {
        const mine = byStart.get(s.start);
        if (mine) mine.ms = Math.max(mine.ms, s.ms);
        else byStart.set(s.start, { start: s.start, ms: s.ms });
      }
      d.sessions = [...byStart.values()].sort((x, y) => x.start - y.start);
      if (incoming.mocks) {
        const mine = d.mocks || [];
        const starts = new Set(mine.map((m) => m.start));
        d.mocks = mine.concat(incoming.mocks.filter((m) => !starts.has(m.start))).sort((x, y) => x.at - y.at);
      }
      putRewards(d, incoming.days, incoming.badges);
    });
    return added;
  }

  const exportText = () => JSON.stringify(load());

  // 受験日。解答の記録とは別のキーに入れる
  const loadExamDate = () => localStorage.getItem(EXAM_DATE);
  const examDateAt = () => Number(localStorage.getItem(EXAM_DATE_AT)) || 0;
  function setExamDate(text, at) {
    if (text !== null) localStorage.setItem(EXAM_DATE, text);
    localStorage.setItem(EXAM_DATE_AT, String(at));
  }
  const saveExamDate = (text) => setExamDate(text, Date.now());

  FE.storage = { loadExamDate, saveExamDate, setExamDate, examDateAt, loadMock, saveMock, finishMock, addRewards, loadLast, saveLast, check, load, addAnswer, setUnsure, saveSession, totalMs, merge, exportText };
})(window.FE);
