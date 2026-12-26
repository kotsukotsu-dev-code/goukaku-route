// PCとスマホの学習記録を1つにまとめる。Firebase にログインし、ネットの記録とこの端末の記録を足し合わせる。
// ライブラリは使わず、公式の REST API を呼ぶ。1人の記録は Firestore の records/{利用者のID} の1件に入れる。
//   record:     学習記録（書き出しファイルと同じ JSON の文字列）
//   examDate:   受験日の文字列。examDateAt は選んだ日時(ms)で、新しいほうを使う
(function (FE) {
  "use strict";

  const LOGIN = "fe-study-login"; // { uid, refresh: 次の入場券をもらうための文字列, at: 最後にそろえた日時(ms) }。パスワードは残さない
  const { project, key } = FE.SYNC;
  const isReady = Boolean(project && key);
  const place = `https://firestore.googleapis.com/v1/projects/${project}/databases/(default)/documents/records/`;

  let pass = null; // { uid, token, until }。1時間で切れる入場券。画面を閉じると消える
  let running = null;
  let isAsked = false; // 動いている間に、もう一度頼まれた

  function readLogin() {
    try {
      return JSON.parse(localStorage.getItem(LOGIN));
    } catch (e) {
      return null; // 記録を保存できないブラウザ
    }
  }
  const saveLogin = (login) => localStorage.setItem(LOGIN, JSON.stringify(login));

  async function call(url, options) {
    try {
      const reply = await fetch(url, { ...options, signal: AbortSignal.timeout(20000) });
      return { status: reply.status, body: await reply.json() };
    } catch (e) {
      throw new Error("ネットにつながりませんでした。記録はこの端末に残っています。");
    }
  }

  function keepPass(uid, token, seconds) {
    pass = { uid, token, until: Date.now() + (Number(seconds) - 60) * 1000 };
  }

  async function login(email, password) {
    const { status, body } = await call(`https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${key}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, returnSecureToken: true }),
    });
    if (status !== 200) {
      const reason = (body.error && body.error.message) || "";
      if (reason.startsWith("TOO_MANY_ATTEMPTS")) throw new Error("続けてまちがえたため、しばらくログインできません。時間をおいて、もう一度試してください。");
      if (/^(INVALID_|EMAIL_NOT_FOUND|USER_DISABLED|MISSING_)/.test(reason)) throw new Error("メールアドレスかパスワードが違います。");
      throw new Error("ログインできませんでした。Firebase の設定を確認してください。");
    }
    saveLogin({ uid: body.localId, refresh: body.refreshToken, at: 0 });
    keepPass(body.localId, body.idToken, body.expiresIn);
    // 初めてログインした端末では、先にネットにある受験日を使う
    FE.storage.setExamDate(FE.storage.loadExamDate(), 0);
  }

  function logout() {
    pass = null;
    localStorage.removeItem(LOGIN);
  }

  async function getToken(who) {
    if (pass && pass.uid === who.uid && Date.now() < pass.until) return pass.token;
    const { status, body } = await call(`https://securetoken.googleapis.com/v1/token?key=${key}`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ grant_type: "refresh_token", refresh_token: who.refresh }).toString(),
    });
    if (status === 400) {
      logout();
      throw new Error("ログインが切れました。もう一度ログインしてください。記録はこの端末に残っています。");
    }
    if (status !== 200) throw new Error("今は記録をそろえられません。あとで自動でやり直します。");
    const now = readLogin();
    if (now && now.uid === who.uid) saveLogin({ ...now, refresh: body.refresh_token });
    keepPass(who.uid, body.id_token, body.expires_in);
    return pass.token;
  }

  function explain(status) {
    if (status === 403) return "記録の置き場所に入れませんでした。Firestore のルールを確認してください。";
    if (status === 404) return "記録の置き場所がまだありません。Firestore のデータベースを作ってください。";
    if (status === 429) return "今日の無料分を使い切りました。明日、自動でそろえます。";
    return "今は記録をそろえられません。あとで自動でやり直します。";
  }

  // 読む → 足し合わせる → 書く。読んだあとにほかの端末が書いていたら、サーバが断るので最初からやり直す
  async function mergeOnce(who) {
    const headers = { Authorization: `Bearer ${await getToken(who)}` };
    const got = await call(place + who.uid, { headers });
    if (got.status === 401) {
      pass = null;
      return null;
    }
    if (got.status !== 200 && got.status !== 404) throw new Error(explain(got.status));
    const fields = got.body.fields || {};
    const net = {
      record: fields.record && fields.record.stringValue,
      date: fields.examDate && fields.examDate.stringValue,
      dateAt: fields.examDateAt ? Number(fields.examDateAt.integerValue) : 0,
    };

    const before = FE.storage.exportText();
    if (net.record) {
      try {
        FE.storage.merge(net.record);
      } catch (e) {
        throw new Error("ネットの記録を取り込めませんでした。この端末の記録は変わっていません。");
      }
    }
    const record = FE.storage.exportText();

    let date = FE.storage.loadExamDate();
    let dateAt = FE.storage.examDateAt();
    const takesDate = Boolean(net.date) && net.dateAt >= dateAt;
    const isNewDate = takesDate && net.date !== date;
    if (takesDate) {
      [date, dateAt] = [net.date, net.dateAt];
      FE.storage.setExamDate(date, dateAt);
    }

    const changed = record !== before || isNewDate;
    if (record === net.record && (takesDate || !date)) return { changed };

    const values = { record: { stringValue: record } };
    if (date) Object.assign(values, { examDate: { stringValue: date }, examDateAt: { integerValue: String(dateAt) } });
    const condition = got.status === 200
      ? `currentDocument.updateTime=${encodeURIComponent(got.body.updateTime)}`
      : "currentDocument.exists=false";
    const sent = await call(`${place}${who.uid}?${condition}`, {
      method: "PATCH",
      headers: { ...headers, "Content-Type": "application/json" },
      body: JSON.stringify({ fields: values }),
    });
    if (sent.status === 200) return { changed };
    const reason = sent.body.error && sent.body.error.status;
    if (["FAILED_PRECONDITION", "ALREADY_EXISTS", "ABORTED"].includes(reason)) return { changed, again: true };
    throw new Error(explain(sent.status));
  }

  async function mergeAll() {
    const who = readLogin();
    let changed = false;
    for (let i = 0; i < 5; i++) {
      isAsked = false;
      const result = await mergeOnce(readLogin() || who);
      if (!result) continue;
      changed = changed || result.changed;
      if (result.again || (isAsked && i < 4)) continue;
      const now = readLogin();
      if (now && now.uid === who.uid) saveLogin({ ...now, at: Date.now() });
      return changed;
    }
    throw new Error("今は記録をそろえられません。あとで自動でやり直します。");
  }

  // 記録をそろえる。この端末の記録が変わったら true を返す。動いている間に呼ばれたら、続けてもう一度そろえる
  function run() {
    if (running) isAsked = true;
    else running = mergeAll().finally(() => { running = null; });
    return running;
  }

  FE.sync = {
    isReady,
    isOn: () => isReady && readLogin() !== null,
    isRunning: () => running !== null,
    lastAt: () => (readLogin() || { at: 0 }).at,
    login,
    logout,
    run,
  };
})(window.FE);
