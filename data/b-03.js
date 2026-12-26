FE.addQuestions([
{
 "id": "B-03-0001",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 factorial は非負の整数 n を引数にとり，その階乗を返す関数である。非負の整数 n の階乗は n が 0 のときに 1 になり，それ以外の場合は 1 から n までの整数を全て掛け合わせた数となる。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: factorial(整数型: n)\n  if (n ＝ 0)\n    return 1\n  endif\n  return <span class=\"blank\"></span></pre>",
 "figure": null,
 "choices": [
  "(n － 1) × factorial(n)",
  "factorial(n － 1)",
  "n",
  "n × (n － 1)",
  "n × factorial(1)",
  "n × factorial(n － 1)"
 ],
 "answer": 5,
 "explanation": "<p>n の階乗は「n × (n － 1) の階乗」です。この言葉をそのまま式にしたものが答えです。</p><p>3 の階乗で考えます。3 × 2 × 1 の「2 × 1」の部分は、2 の階乗ですね。だから、3 の階乗 ＝ 3 × factorial(2) と書けます。</p><table><tr><th>呼び出し</th><th>計算</th><th>結果</th></tr><tr><td>factorial(0)</td><td>0 なのでそのまま</td><td>1</td></tr><tr><td>factorial(1)</td><td>1 × factorial(0)</td><td>1</td></tr><tr><td>factorial(2)</td><td>2 × factorial(1)</td><td>2</td></tr><tr><td>factorial(3)</td><td>3 × factorial(2)</td><td>6</td></tr></table><p>再帰では「1つ小さい問題に任せて、最後に自分の分を足す（掛ける）」と考えるのがコツです。</p>",
 "wrongReasons": [
  "自分と同じ n で自分を呼んでいます。小さくならないので、永遠に終わりません。",
  "1つ小さい階乗を返すだけで、自分の n を掛けていません。最後の 1 がそのまま戻るので、答えはいつも 1 です。",
  "n をそのまま返しています。3 なら 3 で、6 になりません。",
  "2つの数しか掛けていません。3 なら 6 で偶然合いますが、4 だと 12 になり、正しい 24 と違います。",
  "factorial(1) が、中でまた factorial(1) を呼ぶので終わりません。n － 1 と小さくしていくことが必要です。",
  null
 ],
 "terms": [
  {
   "word": "階乗",
   "meaning": "1 からその数までを全部掛けた値です。4 の階乗は 4×3×2×1 ＝ 24 です。"
  },
  {
   "word": "再帰呼出し",
   "meaning": "関数が自分自身を呼ぶことです。必ず小さくしていき、終わる条件を用意します。"
  },
  {
   "word": "スタック",
   "meaning": "最後に入れた物を最初に取り出す入れ物です。再帰の途中の値は、ここに積まれます。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問7"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0002",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>手続 delNode は，単方向リストから，引数 pos で指定された位置の要素を削除する手続である。引数 pos は，リストの要素数以下の正の整数とする。リストの先頭の位置を 1 とする。</p><p>クラス ListElement は，単方向リストの要素を表す。クラス ListElement のメンバ変数の説明を表に示す。ListElement 型の変数はクラス ListElement のインスタンスの参照を格納するものとする。大域変数 listHead には，リストの先頭要素の参照があらかじめ格納されている。</p><table><caption>表　クラス ListElement のメンバ変数の説明</caption><tr><th>メンバ変数</th><th>型</th><th>説明</th></tr><tr><td>val</td><td>文字型</td><td>要素の値</td></tr><tr><td>next</td><td>ListElement</td><td>次の要素の参照<br>次の要素がないときの状態は未定義</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">大域: ListElement: listHead  // リストの先頭要素が格納されている\n\n○delNode(整数型: pos)  /* posは，リストの要素数以下の正の整数 */\n  ListElement: prev\n  整数型: i\n  if (pos が 1 と等しい)\n    listHead ← listHead.next\n  else\n    prev ← listHead\n    /* posが2と等しいときは繰返し処理を実行しない */\n    for (i を 2 から pos － 1 まで 1 ずつ増やす)\n      prev ← prev.next\n    endfor\n    prev.next ← <span class=\"blank\"></span>\n  endif</pre>",
 "figure": null,
 "choices": [
  "listHead",
  "listHead.next",
  "listHead.next.next",
  "prev",
  "prev.next",
  "prev.next.next"
 ],
 "answer": 5,
 "explanation": "<p>消したい要素を飛ばして、「1つ前」と「1つ後ろ」を直接つなげばよいので、prev.next.next です。</p><p>手をつないで並んでいる3人を想像してください。A さん → B さん → C さん。B さんに抜けてもらうには、A さんの手を C さんにつなぎ替えます。</p><p>プログラムでは、prev が A さん（消す要素の1つ前）です。</p><table><tr><th>書き方</th><th>だれを指すか</th></tr><tr><td>prev</td><td>A さん（1つ前）</td></tr><tr><td>prev.next</td><td>B さん（消す要素）</td></tr><tr><td>prev.next.next</td><td>C さん（1つ後ろ）</td></tr></table><p>だから prev.next ← prev.next.next と書けば、A さんの次が C さんになり、B さんが抜けます。</p>",
 "wrongReasons": [
  "先頭に戻ってしまいます。リストが輪になり、最後までたどれなくなります。",
  "いつも2番目の要素を指します。pos が 2 なら消したい要素そのものなので、何も変わりません。",
  "いつも3番目の要素を指します。pos が 2 のときだけ偶然うまくいきますが、それ以外では間違った場所につながります。",
  "自分の次を自分にしてしまいます。そこから先へ進めなくなります。",
  "prev.next に prev.next を入れても、何も変わりません。消したい要素が残ります。",
  null
 ],
 "terms": [
  {
   "word": "単方向リスト",
   "meaning": "各要素が「次はどれか」だけを知っている並び方です。前には戻れません。"
  },
  {
   "word": "参照",
   "meaning": "データそのものではなく、データのある場所を示す情報です。"
  },
  {
   "word": "双方向リスト",
   "meaning": "次だけでなく、前の要素も知っているリストです。前後どちらにも進めます。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問10"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0003",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>優先度付きキューを操作するプログラムである。優先度付きキューとは扱う要素に優先度を付けたキューであり，要素を取り出す際には優先度の高いものから順番に取り出される。クラス PrioQueue は優先度付きキューを表すクラスである。クラス PrioQueue の説明を図に示す。ここで，優先度は整数型の値 1，2，3 のいずれかであり，小さい値ほど優先度が高いものとする。</p><p>手続 prioSched を呼び出したとき，出力は <span class=\"blank\"></span> の順となる。</p><table><caption>図　クラス PrioQueue の説明</caption><tr><th>コンストラクタ</th><th colspan=\"2\">説明</th></tr><tr><td>PrioQueue()</td><td colspan=\"2\">空の優先度付きキューを生成する。</td></tr><tr><th>メソッド</th><th>戻り値</th><th>説明</th></tr><tr><td>enqueue(文字列型: s, 整数型: prio)</td><td>なし</td><td>優先度付きキューに，文字列 s を要素として，優先度 prio で追加する。</td></tr><tr><td>dequeue()</td><td>文字列型</td><td>優先度付きキューからキュー内で最も優先度の高い要素を取り出して返す。最も優先度の高い要素が複数あるときは，そのうちの最初に追加された要素を一つ取り出して返す。</td></tr><tr><td>size()</td><td>整数型</td><td>優先度付きキューに格納されている要素の個数を返す。</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">○prioSched()\n  PrioQueue: prioQueue ← PrioQueue()\n  prioQueue.enqueue(\"A\", 1)\n  prioQueue.enqueue(\"B\", 2)\n  prioQueue.enqueue(\"C\", 2)\n  prioQueue.enqueue(\"D\", 3)\n  prioQueue.dequeue()  /* 戻り値は使用しない */\n  prioQueue.dequeue()  /* 戻り値は使用しない */\n  prioQueue.enqueue(\"D\", 3)\n  prioQueue.enqueue(\"B\", 2)\n  prioQueue.dequeue()  /* 戻り値は使用しない */\n  prioQueue.dequeue()  /* 戻り値は使用しない */\n  prioQueue.enqueue(\"C\", 2)\n  prioQueue.enqueue(\"A\", 1)\n  while (prioQueue.size() が 0 と等しくない)\n    prioQueue.dequeue() の戻り値を出力\n  endwhile</pre>",
 "figure": null,
 "choices": [
  "“A”，“B”，“C”，“D”",
  "“A”，“B”，“D”，“D”",
  "“A”，“C”，“C”，“D”",
  "“A”，“C”，“D”，“D”"
 ],
 "answer": 3,
 "explanation": "<p>病院の救急と同じで、来た順ではなく「急ぎの人」から先に呼ばれます。キューの中身を1行ずつ書き出すと、最後に残るのは A、C、D、D です。</p><p>数字は優先度で、1 がいちばん急ぎです。同じ数字どうしは、先に来たほうが先です。</p><table><tr><th>操作</th><th>取り出されるもの</th><th>残っているもの（取り出される順）</th></tr><tr><td>A1，B2，C2，D3 を入れる</td><td></td><td>A1，B2，C2，D3</td></tr><tr><td>2回取り出す</td><td>A，B</td><td>C2，D3</td></tr><tr><td>D3，B2 を入れる</td><td></td><td>C2，B2，D3，D3</td></tr><tr><td>2回取り出す</td><td>C，B</td><td>D3，D3</td></tr><tr><td>C2，A1 を入れる</td><td></td><td>A1，C2，D3，D3</td></tr><tr><td>空になるまで出力</td><td>A，C，D，D</td><td>なし</td></tr></table><p>途中の dequeue は「使わない」と書いてあっても、取り出した要素はちゃんと消えます。そこが間違えやすい所です。</p>",
 "wrongReasons": [
  "最初に入れた4つを、そのまま並べたものです。途中の取り出しと追加を反映していません。",
  "あとから入れた B は、2度目の取り出しで C と一緒に消えています。",
  "最初の C も残っていると考えた答えです。最初の C は、2度目の取り出しで消えています。D が2つ残る点も違います。",
  null
 ],
 "terms": [
  {
   "word": "優先度付きキュー",
   "meaning": "入れた順ではなく、優先度の高い順に取り出す待ち行列です。"
  },
  {
   "word": "キュー",
   "meaning": "先に入れた物を先に取り出す入れ物です。レジの行列と同じです。"
  },
  {
   "word": "クラス",
   "meaning": "データと、それを扱う操作（メソッド）をひとまとめにした設計図です。"
  },
  {
   "word": "コンストラクタ",
   "meaning": "クラスから実物（インスタンス）を作るときに動く処理です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問8"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0004",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>手続 order は，図の 2 分木の，引数で指定した節を根とする部分木をたどりながら，全ての節番号を出力する。大域の配列 tree が図の 2 分木を表している。配列 tree の要素は，対応する節の子の節番号を，左の子，右の子の順に格納した配列である。例えば，配列 tree の要素番号 1 の要素は，節番号 1 の子の節番号から成る配列であり，左の子の節番号 2，右の子の節番号 3 を配列 {2, 3} として格納する。</p><p>手続 order を order(1) として呼び出すと，<span class=\"blank\"></span> の順に出力される。</p><p>注記 1　図の ○ の中の値は節番号である。<br>注記 2　子の節が一つの場合は，左の子の節とする。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型配列の配列: tree ← {{2, 3}, {4, 5}, {6, 7}, {8, 9},\n                                {10, 11}, {12, 13}, {14}, {}, {}, {},\n                                {}, {}, {}, {}}  // {}は要素数0の配列\n\n○order(整数型: n)\n  if (tree[n]の要素数 が 2 と等しい)\n    order(tree[n][1])\n    nを出力\n    order(tree[n][2])\n  elseif (tree[n]の要素数 が 1 と等しい)\n    order(tree[n][1])\n    nを出力\n  else\n    nを出力\n  endif</pre>",
 "figure": "data/figures/tree14.svg",
 "choices": [
  "1，2，3，4，5，6，7，8，9，10，11，12，13，14",
  "1，2，4，8，9，5，10，11，3，6，12，13，7，14",
  "8，4，9，2，10，5，11，1，12，6，13，3，14，7",
  "8，9，4，10，11，5，2，12，13，6，14，7，3，1"
 ],
 "answer": 2,
 "explanation": "<p>プログラムは「左の子 → 自分 → 右の子」の順に出力します。だから、いちばん左下の 8 から始まり、8、4、9 と続くものが答えです。</p><p>まず小さい所だけ見ましょう。節 4 の子は 8 と 9 です。</p><table><tr><th>行</th><th>動き</th><th>出力</th></tr><tr><td>order(tree[4][1])</td><td>左の子 8 へ。8 は子がないので自分を出力</td><td>8</td></tr><tr><td>nを出力</td><td>自分を出力</td><td>4</td></tr><tr><td>order(tree[4][2])</td><td>右の子 9 へ。子がないので自分を出力</td><td>9</td></tr></table><p>この「8、4、9」がひとかたまりになり、節 2 から見た左側になります。次に 2、そのあと右側の「10、5、11」が続きます。根の 1 は、左半分が全部終わってから出てきます。</p><p>全部追わなくても大丈夫です。最初の3つを調べるだけで、答えを1つに絞れます。</p>",
 "wrongReasons": [
  "上の段から順に、左から右へ読んだものです（幅優先の順）。このプログラムは、まず左の下まで降りていきます。",
  "自分を先に出力する順番（先行順）です。このプログラムは、左の子を先に呼んでから自分を出力します。",
  null,
  "自分を最後に出力する順番（後行順）です。プログラムでは、自分の出力が左と右の間にあります。"
 ],
 "terms": [
  {
   "word": "2分木",
   "meaning": "1つの節から、最大2つに枝分かれしていくデータの形です。"
  },
  {
   "word": "中間順（通りがけ順）",
   "meaning": "左 → 自分 → 右 の順に調べる方法です。この問題がこれです。"
  },
  {
   "word": "先行順（行きがけ順）",
   "meaning": "自分 → 左 → 右 の順です。"
  },
  {
   "word": "後行順（帰りがけ順）",
   "meaning": "左 → 右 → 自分 の順です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問9"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-03-0005",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 binSort を binSort(<span class=\"blank\"></span>) として呼び出すと，戻り値の配列には未定義の要素は含まれておらず，値は昇順に並んでいる。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の配列: binSort(整数型の配列: data)\n  整数型: n ← dataの要素数\n  整数型の配列: bins ← {n個の未定義の値}\n  整数型: i\n\n  for (i を 1 から n まで 1 ずつ増やす)\n    bins[data[i]] ← data[i]\n  endfor\n\n  return bins</pre>",
 "figure": null,
 "choices": [
  "{2, 6, 3, 1, 4, 5}",
  "{3, 1, 4, 4, 5, 2}",
  "{4, 2, 1, 5, 6, 2}",
  "{5, 3, 4, 3, 2, 6}"
 ],
 "answer": 0,
 "explanation": "<p>値と同じ番号の箱に入れるので、空き箱を作らないためには 1〜6 が1つずつそろっている必要があります。そろっているのは[[ア]]だけです。</p><p>番号付きのげた箱を思い浮かべてください。「3」と書かれた靴は 3 番の箱に入れます。同じ番号の靴が2足あると、同じ箱に重なり、どこかの箱が空のまま残ります。</p><p>{2, 6, 3, 1, 4, 5} で追ってみましょう。</p><table><tr><th>i</th><th>data[i]</th><th>入れる箱</th><th>bins</th></tr><tr><td>1</td><td>2</td><td>2 番</td><td>{－, 2, －, －, －, －}</td></tr><tr><td>2</td><td>6</td><td>6 番</td><td>{－, 2, －, －, －, 6}</td></tr><tr><td>3</td><td>3</td><td>3 番</td><td>{－, 2, 3, －, －, 6}</td></tr><tr><td>4</td><td>1</td><td>1 番</td><td>{1, 2, 3, －, －, 6}</td></tr><tr><td>5</td><td>4</td><td>4 番</td><td>{1, 2, 3, 4, －, 6}</td></tr><tr><td>6</td><td>5</td><td>5 番</td><td>{1, 2, 3, 4, 5, 6}</td></tr></table><p>「－」は未定義、つまり空き箱です。選択肢を見て、同じ数が2回出てくるものを消せば答えが残ります。</p>",
 "wrongReasons": [
  null,
  "4 が2つあり、6 がありません。6 番の箱が空（未定義）のまま残ります。",
  "2 が2つあり、3 がありません。3 番の箱が空のまま残ります。",
  "3 が2つあり、1 がありません。1 番の箱が空のまま残ります。"
 ],
 "terms": [
  {
   "word": "ビンソート（バケットソート）",
   "meaning": "値ごとに箱を用意し、そこへ入れるだけで並べ替える方法です。比べる操作が要らないので速いです。"
  },
  {
   "word": "昇順",
   "meaning": "小さいものから大きいものへの順です。反対は降順です。"
  },
  {
   "word": "未定義",
   "meaning": "まだ値が入っていない状態です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問11"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0006",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>次の手続 sort は，大域の整数型の配列 data の，引数 first で与えられた要素番号から引数 last で与えられた要素番号までの要素を昇順に整列する。ここで，first ＜ last とする。手続 sort を sort(1, 5) として呼び出すと，/*** α ***/ の行を最初に実行したときの出力は“<span class=\"blank\"></span>”となる。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型の配列: data ← {2, 1, 3, 5, 4}\n\n○sort(整数型: first, 整数型: last)\n  整数型: pivot, i, j\n  pivot ← data[(first ＋ last) ÷ 2 の商]\n  i ← first\n  j ← last\n\n  while (true)\n    while (data[i] ＜ pivot)\n      i ← i ＋ 1\n    endwhile\n    while (pivot ＜ data[j])\n      j ← j － 1\n    endwhile\n    if (i ≧ j)\n      繰返し処理を終了する\n    endif\n    data[i]とdata[j]の値を入れ替える\n    i ← i ＋ 1\n    j ← j － 1\n  endwhile\n  dataの全要素の値を要素番号の順に空白区切りで出力する  /*** α ***/\n  if (first ＜ i － 1)\n    sort(first, i － 1)\n  endif\n  if (j ＋ 1 ＜ last)\n    sort(j ＋ 1, last)\n  endif</pre>",
 "figure": null,
 "choices": [
  "1 2 3 4 5",
  "1 2 3 5 4",
  "2 1 3 4 5",
  "2 1 3 5 4"
 ],
 "answer": 3,
 "explanation": "<p>α の行を最初に通るとき、値の入替えはまだ1回も起きていません。だから、元の並びのまま 2 1 3 5 4 が出力されます。</p><p>このプログラムはクイックソートです。真ん中の値を基準（pivot）にして、「基準より小さい組」と「大きい組」に分けます。</p><p>基準は data[(1 ＋ 5) ÷ 2 の商]、つまり data[3] の 3 です。</p><table><tr><th>動き</th><th>i</th><th>j</th></tr><tr><td>はじめ</td><td>1</td><td>5</td></tr><tr><td>data[1] の 2 は 3 より小さいので進む</td><td>2</td><td>5</td></tr><tr><td>data[2] の 1 も 3 より小さいので進む</td><td>3</td><td>5</td></tr><tr><td>data[3] の 3 は 3 より小さくないので止まる</td><td>3</td><td>5</td></tr><tr><td>data[5] の 4 は 3 より大きいので戻る</td><td>3</td><td>4</td></tr><tr><td>data[4] の 5 も 3 より大きいので戻る</td><td>3</td><td>3</td></tr><tr><td>i ≧ j になったので、入れ替えずに終了</td><td>3</td><td>3</td></tr></table><p>はじめから「3 より小さい 2、1」が左、「大きい 5、4」が右に分かれていました。直す必要がないので、入替えが起きないのです。</p><p>このあと左側と右側をそれぞれ sort し直して、全体がそろいます。</p>",
 "wrongReasons": [
  "全部の整列が終わったときの並びです。α を最初に通るのは、まだ分けただけの段階です。",
  "左側 {2, 1} を整列したあとの並びです。これは、α を2回目に通ったときの出力です。",
  "右側 {5, 4} を先に整列したと考えた並びです。1回目の α の時点では、右側もまだ手を付けていません。",
  null
 ],
 "terms": [
  {
   "word": "クイックソート",
   "meaning": "基準の値で2つの組に分けることを、組ごとに繰り返して整列する方法です。"
  },
  {
   "word": "pivot（基準値）",
   "meaning": "分けるときの境目になる値です。"
  },
  {
   "word": "再帰",
   "meaning": "手続が自分自身を呼ぶことです。ここでは、分けた左右に同じ処理をしています。"
  }
 ],
 "sources": [
  "令和5年度 基本情報技術者試験 科目B 公開問題 問3"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0007",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 add は，引数で指定された正の整数 value を大域の整数型の配列 hashArray に格納する。格納できた場合は true を返し，格納できなかった場合は false を返す。ここで，整数 value を hashArray のどの要素に格納すべきかを，関数 calcHash1 及び calcHash2 を利用して決める。</p><p>手続 test は，関数 add を呼び出して，hashArray に正の整数を格納する。手続 test の処理が終了した直後の hashArray の内容は，<span class=\"blank\"></span> である。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型の配列: hashArray\n\n○論理型: add(整数型: value)\n  整数型: i ← calcHash1(value)\n  if (hashArray[i] ＝ －1)\n    hashArray[i] ← value\n    return true\n  else\n    i ← calcHash2(value)\n    if (hashArray[i] ＝ －1)\n      hashArray[i] ← value\n      return true\n    endif\n  endif\n  return false\n\n○整数型: calcHash1(整数型: value)\n  return (value mod hashArrayの要素数) ＋ 1\n\n○整数型: calcHash2(整数型: value)\n  return ((value ＋ 3) mod hashArrayの要素数) ＋ 1\n\n○test()\n  hashArray ← {5個の －1}\n  add(3)\n  add(18)\n  add(11)</pre>",
 "figure": null,
 "choices": [
  "{－1, 3, －1, 18, 11}",
  "{－1, 11, －1, 3, －1}",
  "{－1, 11, －1, 18, －1}",
  "{－1, 18, －1, 3, 11}",
  "{－1, 18, 11, 3, －1}"
 ],
 "answer": 3,
 "explanation": "<p>計算で決めた席に座り、先客がいたら2つ目の計算で決めた席へ移ります。3 は4番、18 は2番、11 は5番に入ります。</p><p>－1 は「空席」の印です。要素数は 5 なので、5 で割った余りを使います。</p><table><tr><th>入れる値</th><th>1つ目の席</th><th>空き？</th><th>2つ目の席</th><th>結果</th></tr><tr><td>3</td><td>3 mod 5 ＋ 1 ＝ 4</td><td>空き</td><td>－</td><td>4番に 3</td></tr><tr><td>18</td><td>18 mod 5 ＋ 1 ＝ 4</td><td>3 がいる</td><td>(18 ＋ 3) mod 5 ＋ 1 ＝ 2</td><td>2番に 18</td></tr><tr><td>11</td><td>11 mod 5 ＋ 1 ＝ 2</td><td>18 がいる</td><td>(11 ＋ 3) mod 5 ＋ 1 ＝ 5</td><td>5番に 11</td></tr></table><p>できあがりは {－1, 18, －1, 3, 11} です。</p><p>先に座っている人は動きません。移るのは、いつもあとから来た人です。</p>",
 "wrongReasons": [
  "3 が先に入ったのに、18 に席をゆずって 2番へ動いた形です。先客は動きません。",
  "18 が入っていません。1つ目の席が埋まっていても、2つ目の席を試します。18 は 2番に入ります。",
  "3 が 18 に、上書きされた形です。空席（－1）でなければ、値は入れません。",
  null,
  "11 の2つ目の席の計算が違います。(11 ＋ 3) mod 5 は 4 で、1 を足して 5番です。"
 ],
 "terms": [
  {
   "word": "ハッシュ表",
   "meaning": "値から計算した場所に入れる表です。探すときも同じ計算をするので、すぐ見つかります。"
  },
  {
   "word": "衝突（シノニム）",
   "meaning": "違う値なのに、計算した場所が同じになることです。"
  },
  {
   "word": "オープンアドレス法",
   "meaning": "衝突したら、同じ表の中の別の場所を探して入れる方法です。この問題がこれです。"
  },
  {
   "word": "mod",
   "meaning": "割り算の余りです。18 mod 5 は 3 です。"
  }
 ],
 "sources": [
  "令和5年度 基本情報技術者試験 科目B 公開問題 問4"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0008",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>図 1 に示すグラフの頂点には，1 から順に整数で番号が付けられている。グラフは無向グラフであり，各頂点間には高々一つの辺がある。一つの辺は両端の頂点の番号を要素にもつ要素数 2 の整数型の配列で表現できる。例えば，{1, 3} は頂点 1 と頂点 3 を端点とする辺を表す。グラフ全体は，グラフに含まれる辺を表す要素数 2 の配列を全て格納した配列（以下，辺の配列という）で表現できる。辺の配列の要素数はグラフの辺の個数と等しい。図 1 のグラフは整数型配列の配列 {{1, 3}, {1, 4}, {3, 4}, {2, 4}, {4, 5}} と表現できる。</p><p>関数 edgesToMatrix は，辺の配列を隣接行列に変換する。隣接行列とは，グラフに含まれる頂点の個数と等しい行数及び列数の正方行列で，i 行 j 列の成分は頂点 i と頂点 j を結ぶ辺があるときに 1 となり，それ以外は 0 となる。行列の対角成分は全て 0 で，無向グラフの場合は対称行列になる。図 1 のグラフを表現する隣接行列を図 2 に示す。</p><table><caption>図 2　図 1 のグラフを表現する隣接行列</caption><tr><td>0</td><td>0</td><td>1</td><td>1</td><td>0</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>0</td><td>0</td><td>1</td><td>0</td></tr><tr><td>1</td><td>1</td><td>1</td><td>0</td><td>1</td></tr><tr><td>0</td><td>0</td><td>0</td><td>1</td><td>0</td></tr></table><p>関数 edgesToMatrix は，引数 edgeList で辺の配列を，引数 nodeNum でグラフの頂点の個数をそれぞれ受け取り，隣接行列を表す整数型の二次元配列を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の二次元配列: edgesToMatrix(整数型配列の配列: edgeList,\n                                  整数型: nodeNum)\n  整数型の二次元配列: adjMatrix ← {nodeNum行nodeNum列の 0}\n  整数型: i, u, v\n  for (i を 1 から edgeListの要素数 まで 1 ずつ増やす)\n    u ← edgeList[i][1]\n    v ← edgeList[i][2]\n    <span class=\"blank\"></span>\n  endfor\n  return adjMatrix</pre>",
 "figure": "data/figures/graph5.svg",
 "choices": [
  "adjMatrix[u, u] ← 1",
  "adjMatrix[u, u] ← 1<br>adjMatrix[v, v] ← 1",
  "adjMatrix[u, v] ← 1",
  "adjMatrix[u, v] ← 1<br>adjMatrix[v, u] ← 1",
  "adjMatrix[v, u] ← 1",
  "adjMatrix[v, v] ← 1"
 ],
 "answer": 3,
 "explanation": "<p>向きのない線は「1 から 3」も「3 から 1」も行けるので、u 行 v 列と v 行 u 列の両方に 1 を入れます。</p><p>友達関係の一覧表と同じです。A さんと B さんが友達なら、A さんの行の B さんの欄にも、B さんの行の A さんの欄にも○を付けますよね。</p><table><tr><th>i</th><th>辺</th><th>1 を入れる所</th></tr><tr><td>1</td><td>{1, 3}</td><td>1行3列 と 3行1列</td></tr><tr><td>2</td><td>{1, 4}</td><td>1行4列 と 4行1列</td></tr><tr><td>3</td><td>{3, 4}</td><td>3行4列 と 4行3列</td></tr><tr><td>4</td><td>{2, 4}</td><td>2行4列 と 4行2列</td></tr><tr><td>5</td><td>{4, 5}</td><td>4行5列 と 5行4列</td></tr></table><p>辺は5本なので、1 は全部で10個入ります。図 2 の 1 を数えると、確かに10個あります。</p>",
 "wrongReasons": [
  "u 行 u 列は、自分と自分を結ぶ線という意味です。図 2 では、斜めに並ぶこの部分は全部 0 です。",
  "2か所に入れている点は合っていますが、どちらも自分自身の欄です。つながりを表せません。",
  "片方の向きしか入りません。3行1列などが 0 のままになり、図 2 と合いません。向きのあるグラフならこれで正解です。",
  null,
  "こちらも片方の向きだけです。1行3列などが 0 のままになります。",
  "v 行 v 列は、自分自身の欄です。図 2 では 0 になっている所です。"
 ],
 "terms": [
  {
   "word": "グラフ",
   "meaning": "点（頂点）と、それを結ぶ線（辺）で関係を表す図です。路線図のようなものです。"
  },
  {
   "word": "無向グラフ",
   "meaning": "線に向きがないグラフです。向きがあるものは有向グラフと呼びます。"
  },
  {
   "word": "隣接行列",
   "meaning": "どの点とどの点がつながっているかを、0 と 1 の表で表したものです。"
  },
  {
   "word": "対称行列",
   "meaning": "斜めの線で折り返すと、同じ値が重なる表です。"
  }
 ],
 "sources": [
  "令和6年度 基本情報技術者試験 科目B 公開問題 問3"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-03-0009",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 merge は，昇順に整列された整数型の配列 data1 及び data2 を受け取り，これらを併合してできる昇順に整列された整数型の配列を返す。</p><p>関数 merge を merge({2, 3}, {1, 4}) として呼び出すと，/*** α ***/ の行は <span class=\"blank\"></span>。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の配列: merge(整数型の配列: data1, 整数型の配列: data2)\n  整数型: n1 ← data1の要素数\n  整数型: n2 ← data2の要素数\n  整数型の配列: work ← {(n1 ＋ n2)個の 未定義の値}\n  整数型: i ← 1\n  整数型: j ← 1\n  整数型: k ← 1\n\n  while ((i ≦ n1) and (j ≦ n2))\n    if (data1[i] ≦ data2[j])\n      work[k] ← data1[i]\n      i ← i ＋ 1\n    else\n      work[k] ← data2[j]\n      j ← j ＋ 1\n    endif\n    k ← k ＋ 1\n  endwhile\n\n  while (i ≦ n1)\n    work[k] ← data1[i]\n    i ← i ＋ 1\n    k ← k ＋ 1\n  endwhile\n\n  while (j ≦ n2)\n    work[k] ← data2[j]  /*** α ***/\n    j ← j ＋ 1\n    k ← k ＋ 1\n  endwhile\n\n  return work</pre>",
 "figure": null,
 "choices": [
  "実行されない",
  "1 回実行される",
  "2 回実行される",
  "3 回実行される"
 ],
 "answer": 1,
 "explanation": "<p>α の行は、data1 が先に空になったとき、data2 の残りを片づける所です。残るのは 4 だけなので、1回実行されます。</p><p>小さい順に並んだ2つの列を、1列にまとめる場面を考えてください。先頭どうしを比べて、小さいほうから出していきます。片方の列が空になったら、もう片方の残りをそのまま後ろに付けます。</p><table><tr><th>段階</th><th>比べる値</th><th>work に入る値</th><th>残り</th></tr><tr><td>最初の while</td><td>2 と 1</td><td>1（data2 から）</td><td>{2, 3} と {4}</td></tr><tr><td>最初の while</td><td>2 と 4</td><td>2（data1 から）</td><td>{3} と {4}</td></tr><tr><td>最初の while</td><td>3 と 4</td><td>3（data1 から）</td><td>{} と {4}</td></tr><tr><td>α のある while</td><td>比べない</td><td>4（data2 から）</td><td>{} と {}</td></tr></table><p>data1 は空なので、真ん中の while は1回も実行されません。</p>",
 "wrongReasons": [
  "data2 に 4 が残っていることを見落としています。片方が空になっても、残りを移す仕事が必要です。",
  null,
  "data2 の要素の数（2個）を数えています。1 は、最初の while の中でもう移し終わっています。",
  "α の行ではなく、最初の while の回数（3回）を数えています。"
 ],
 "terms": [
  {
   "word": "併合（マージ）",
   "meaning": "整列済みの2つの列を、順番を保ったまま1つにまとめることです。"
  },
  {
   "word": "マージソート",
   "meaning": "データを半分ずつに分け、併合しながら整列する方法です。この関数はその部品になります。"
  },
  {
   "word": "トレース",
   "meaning": "変数の動きを1つずつ書き出して追うことです。"
  }
 ],
 "sources": [
  "令和6年度 基本情報技術者試験 科目B 公開問題 問4"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0010",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 push は，引数で与えられた整数をスタックに格納する。格納できた場合は true を返し，格納できなかった場合は false を返す。</p><p>関数 pop は，スタックから値を取り出して返す。スタックが空のときは未定義の値を返す。</p><p>スタックを，要素数が 4 である大域の整数型の配列 stack，及び次に値を格納する位置を示す大域の変数 stackPos で表現する。スタックの初期状態を図に示す。</p><p>プログラムでは，配列の領域外を参照してはならないものとする。</p><table><caption>図　スタックの初期状態</caption><tr><th>要素番号</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>stack</th><td>4</td><td>3</td><td>（未定義）</td><td>（未定義）</td></tr><tr><th>stackPos</th><td></td><td></td><td>↑ ここ</td><td></td></tr></table><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型: stackPos ← 3\n大域: 整数型の配列: stack ← {4, 3, 未定義の値, 未定義の値}\n\n○論理型: push(整数型: inputData)\n  if (stackPos ≦ stackの要素数)\n    stack[<span class=\"blank\">a</span>] ← inputData\n    stackPos ← stackPos ＋ 1\n    return true\n  else\n    return false\n  endif\n\n○整数型: pop()\n  整数型: popData ← 未定義の値\n  if (stackPos ＞ 1)\n    stackPos ← <span class=\"blank\">b</span>\n    popData ← stack[stackPos]\n    stack[stackPos] ← 未定義の値\n  endif\n  return popData</pre>",
 "figure": null,
 "choices": [
  "a：stackPos，b：stackPos ＋ 1",
  "a：stackPos，b：stackPos － 1",
  "a：stackPos － 1，b：stackPos ＋ 1",
  "a：stackPos － 1，b：stackPos － 1"
 ],
 "answer": 1,
 "explanation": "<p>stackPos は「次に入れる、空いている場所」です。だから入れるときはそのまま stackPos に入れ、取り出すときは1つ戻ってから取ります。</p><p>積み上げたお皿を思い浮かべてください。stackPos は「次のお皿を置く高さ」です。いちばん上のお皿は、その1つ下にあります。</p><p>図の状態から、push(7)、pop() と動かしてみましょう。</p><table><tr><th>操作</th><th>動き</th><th>stack</th><th>stackPos</th></tr><tr><td>はじめ</td><td>－</td><td>{4, 3, －, －}</td><td>3</td></tr><tr><td>push(7)</td><td>3番に 7 を入れ、1つ進む</td><td>{4, 3, 7, －}</td><td>4</td></tr><tr><td>pop()</td><td>1つ戻って 3番の 7 を取り出す</td><td>{4, 3, －, －}</td><td>3</td></tr></table><p>最後に入れた 7 が最初に出てきました。これがスタックの動きです。</p>",
 "wrongReasons": [
  "b が違います。取り出すときに先へ進むと、まだ何も入っていない所を読んでしまいます。",
  null,
  "a も b も違います。a は、いちばん上の値を上書きして消してしまいます。",
  "b は合っています。a が stackPos － 1 だと、いま入っている 3 を 7 で上書きしてしまいます。"
 ],
 "terms": [
  {
   "word": "スタック",
   "meaning": "最後に入れた物を最初に取り出す入れ物です。後入れ先出し（LIFO）と言います。"
  },
  {
   "word": "push と pop",
   "meaning": "push は積むこと、pop は上から取り出すことです。"
  },
  {
   "word": "キュー",
   "meaning": "先に入れた物を先に取り出す入れ物です。先入れ先出し（FIFO）と言います。"
  }
 ],
 "sources": [
  "令和7年度 基本情報技術者試験 科目B 公開問題 問3"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-03-0011",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 search は，二つの文字型の配列を，それぞれ引数 data 及び key で受け取り，data から，key の要素の並びと同じ並びを全て探し，その先頭の要素番号を全て格納した配列を返す。見つからなければ，要素数 0 の配列を返す。</p><p>関数 search を search({\"a\", \"b\", \"a\", \"b\", \"c\", \"a\", \"b\", \"c\"}, {\"a\", \"b\", \"c\"}) として呼び出すと，/*** β ***/ の行の条件式が真となる回数は <span class=\"blank\"></span> 回である。</p><p>〔プログラム〕</p><pre class=\"code\">/* keyは，要素数1以上の配列である */\n○整数型の配列: search(文字型の配列: data, 文字型の配列: key)\n  整数型: i, j, lenData, lenKey\n  整数型の配列: result ← {}  // 要素数0の配列\n\n  lenData ← dataの要素数\n  lenKey ← keyの要素数\n\n  /* (lenData － lenKey ＋ 1) が0以下のときは繰返し処理を実行しない */\n  for (i を 1 から (lenData － lenKey ＋ 1) まで 1 ずつ増やす)\n    for (j を 1 から lenKey まで 1 ずつ増やす)  // α\n      if (data[i ＋ j － 1] が key[j] と等しい)  /*** β ***/\n        if (j が lenKey と等しい)\n          resultの末尾 に iの値 を追加する\n        endif\n      else\n        αの行から始まる繰返し処理を終了する\n      endif\n    endfor\n  endfor\n  return result</pre>",
 "figure": null,
 "choices": [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10"
 ],
 "answer": 7,
 "explanation": "<p>見つけたい “abc” を1文字ずつずらしながら重ね、合った文字の数を全部足すと 8 回です。</p><p>定規を当てるように、始める位置 i を 1 から 6 まで動かします（8 － 3 ＋ 1 ＝ 6）。違う文字に当たったら、そこで打ち切って次の位置へ移ります。</p><table><tr><th>i</th><th>重ねる所</th><th>β が真になる文字</th><th>真の回数</th></tr><tr><td>1</td><td>a b a</td><td>a，b（3文字目の a で不一致）</td><td>2</td></tr><tr><td>2</td><td>b a b</td><td>1文字目の b で不一致</td><td>0</td></tr><tr><td>3</td><td>a b c</td><td>a，b，c（見つかった）</td><td>3</td></tr><tr><td>4</td><td>b c a</td><td>1文字目の b で不一致</td><td>0</td></tr><tr><td>5</td><td>c a b</td><td>1文字目の c で不一致</td><td>0</td></tr><tr><td>6</td><td>a b c</td><td>a，b，c（見つかった）</td><td>3</td></tr></table><p>合計は 2 ＋ 0 ＋ 3 ＋ 0 ＋ 0 ＋ 3 ＝ 8 です。</p><p>見落としやすいのは i ＝ 1 です。最後まで合わなくても、途中の a と b の2回は「真」になっています。</p>",
 "wrongReasons": [
  "i ＝ 3 で最初に見つかった1回だけを数えています。数えるのは、文字が合った回数です。",
  "“abc” が見つかった回数を数えています。1文字合うごとに、真が1回増えます。",
  "“abc” の1か所分だけを数えています。見つかる所はもう1つあります。",
  "数え落としがあります。i ＝ 1 の 2 回と i ＝ 3 の 3 回だけで、もう 5 回になります。",
  "i ＝ 1 の 2 回と、i ＝ 3 の 3 回だけです。i ＝ 6 で見つかる 3 回が抜けています。",
  "見つかった2か所の 3 ＋ 3 回だけです。i ＝ 1 で、途中まで合った 2 回が抜けています。",
  "i ＝ 1 の途中までの一致を、1 回と数えた合計です。a と b の 2 回とも真になっています。",
  null,
  "i ＝ 1 も3文字とも合ったと数えた合計です。3文字目は a と c で違うので、真は 2 回だけです。",
  "真の回数を数えすぎています。違う文字に当たったら、その位置での比較はそこで終わります。"
 ],
 "terms": [
  {
   "word": "文字列探索",
   "meaning": "長い文字の並びから、目的の並びを探す処理です。"
  },
  {
   "word": "力まかせ法",
   "meaning": "1文字ずつずらしながら、全部の位置で比べる方法です。この問題がこれです。"
  },
  {
   "word": "ボイヤー・ムーア法",
   "meaning": "後ろの文字から比べて、合わないときは何文字も飛ばす、速い探し方です。"
  }
 ],
 "sources": [
  "令和7年度 基本情報技術者試験 科目B 公開問題 問4"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0012",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 func1 に与える引数と，関数 func2 に与える引数とが同じとき，二つの関数は同じ値を返す。プログラムでは，配列の領域外を参照してはならないものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: func1(整数型: n)\n  if (nが2以下)\n    return 1\n  endif\n  return 2 × func1(n － 2) ＋ func1(n － 1)\n\n○整数型: func2(整数型: n)\n  整数型の配列: data ← {1, 1, 1}\n  整数型: i\n  /* nが3より小さいときは繰返し処理を実行しない */\n  for (iを3からnまで1ずつ増やす)\n    data[1] ← data[2]\n    data[2] ← data[3]\n    data[3] ← <span class=\"blank\"></span>\n  endfor\n  return data[3]</pre>",
 "figure": null,
 "choices": [
  "2 × data[1] ＋ data[2]",
  "2 × data[2] ＋ data[1]",
  "2 × data[i － 1] ＋ data[i － 2]",
  "2 × data[i － 2] ＋ data[i － 1]",
  "data[3] ＋ 2 × data[1] ＋ data[2]",
  "data[3] ＋ 2 × data[2] ＋ data[1]",
  "data[3] ＋ 2 × data[i － 1] ＋ data[i － 2]",
  "data[3] ＋ 2 × data[i － 2] ＋ data[i － 1]"
 ],
 "answer": 0,
 "explanation": "<p>func1 の式は「2 × 2つ前 ＋ 1つ前」です。func2 では、2つ前が data[1]、1つ前が data[2] に入っているので、「2 × data[1] ＋ data[2]」になります。</p><p>func2 は、直近の3つだけを覚える小さなメモ帳です。毎回、古い値を左へずらしてから、新しい値を右端に書きます。</p><table><tr><th>i</th><th>data[1]（2つ前）</th><th>data[2]（1つ前）</th><th>data[3]（新しい値）</th></tr><tr><td>はじめ</td><td>1</td><td>1</td><td>1</td></tr><tr><td>3</td><td>1</td><td>1</td><td>2 × 1 ＋ 1 ＝ 3</td></tr><tr><td>4</td><td>1</td><td>3</td><td>2 × 1 ＋ 3 ＝ 5</td></tr><tr><td>5</td><td>3</td><td>5</td><td>2 × 3 ＋ 5 ＝ 11</td></tr></table><p>func1 でも確かめましょう。func1(3) ＝ 2 × 1 ＋ 1 ＝ 3、func1(4) ＝ 2 × 1 ＋ 3 ＝ 5、func1(5) ＝ 2 × 3 ＋ 5 ＝ 11 で、同じです。</p><p>n ＝ 3 だけでは、[[ア]]、[[イ]]、[[ウ]]、[[エ]] がどれも 3 になって区別できません。n ＝ 4 か 5 まで試すのがコツです。</p>",
 "wrongReasons": [
  null,
  "1つ前と2つ前が逆です。n ＝ 4 のとき 2 × 3 ＋ 1 ＝ 7 となり、正しい 5 と合いません。",
  "data は3個しかないのに、添字に i を使っています。i が 5 になると data[4] を見に行き、領域外になります。",
  "式の形は func1 に似ていますが、添字に i を使っています。i が 5 になると data[4] を見に行き、領域外になります。",
  "前の値を余分に足しています。n ＝ 3 のとき 1 ＋ 2 ＋ 1 ＝ 4 となり、正しい 3 と合いません。",
  "余分に data[3] を足し、1つ前と2つ前も逆です。n ＝ 3 で 4 になってしまいます。",
  "余分に data[3] を足しています。さらに i が 5 になると、領域外を見に行きます。",
  "こちらも余分に data[3] を足しています。i が 5 になると、領域外を見に行きます。"
 ],
 "terms": [
  {
   "word": "再帰",
   "meaning": "関数が自分自身を呼び出すことです。書き方は短くなりますが、同じ計算を何度も繰り返すことがあります。"
  },
  {
   "word": "動的計画法",
   "meaning": "小さい問題の答えを覚えておき、使い回して大きい問題を解く方法です。func2 がこの考え方です。"
  },
  {
   "word": "領域外参照",
   "meaning": "配列に用意されていない番号を見に行くことです。エラーや、おかしな値の原因になります。"
  }
 ],
 "sources": [
  "令和8年度 基本情報技術者試験 科目B 公開問題 問3"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0013",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>単方向リストを，配列 dataList と配列 pointerList の二つの配列で表現する。dataList にリストの要素の値を格納し，pointerList にリストの次の要素に対応する dataList の要素番号を格納する。単方向リストの先頭は，dataList[1] 及び pointerList[1] の組みである。単方向リストの末尾に対応する pointerList の要素は未定義である。dataList のうち単方向リストの要素の値を格納していない要素と，対応する pointerList の要素は未定義である。</p><p>プログラムが扱う dataList 及び pointerList の内容を図 1 に示す。先頭の次の要素の要素番号は，pointerList[1] に格納された 3 であり，値は dataList[3] に格納された 20 である。その次の要素の要素番号は pointerList[3] に格納された 2 であり，値は dataList[2] に格納された 30 である。</p><table><caption>図 1　dataList 及び pointerList の内容</caption><tr><th>要素番号</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><th>dataList</th><td>10</td><td>30</td><td>20</td><td>40</td><td>（未定義）</td></tr><tr><th>pointerList</th><td>3</td><td>4</td><td>2</td><td>（未定義）</td><td>（未定義）</td></tr></table><p>関数 orderList は，図 1 の dataList 及び pointerList で表現した単方向リストの値を，単方向リストの先頭からたどって順番に格納した配列を返す。関数 orderList が返す配列を図 2 に示す。</p><table><caption>図 2　関数 orderList が返す配列</caption><tr><th>要素番号</th><th>1</th><th>2</th><th>3</th><th>4</th></tr><tr><th>値</th><td>10</td><td>20</td><td>30</td><td>40</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型の配列: dataList ← {10, 30, 20, 40, 未定義の値}\n大域: 整数型の配列: pointerList ← {3, 4, 2, 未定義の値, 未定義の値}\n\n○整数型の配列: orderList()\n  整数型: i, p ← 1\n  整数型の配列: linearList ← {}  // 要素数0の配列\n  for (i を 1 から dataListの要素数 まで 1 ずつ増やす)\n    linearListの末尾 に dataList[p]の値 を追加する\n    if (<span class=\"blank\">a</span> が 未定義)\n      繰返し処理を終了する\n    endif\n    p ← <span class=\"blank\">b</span>\n  endfor\n  return linearList</pre>",
 "figure": null,
 "choices": [
  "a：dataList[p]，b：i",
  "a：dataList[p]，b：pointerList[p]",
  "a：pointerList[p]，b：i",
  "a：pointerList[p]，b：pointerList[p]"
 ],
 "answer": 3,
 "explanation": "<p>宝探しのメモと同じです。箱を開けると、品物（dataList）と「次は何番の箱」というメモ（pointerList）が入っています。メモが空なら終わり、書いてあれば次の箱へ進みます。</p><p>だから、終わりの判断に使うのも、次の場所を決めるのも pointerList[p] です。</p><table><tr><th>i</th><th>p</th><th>追加する値</th><th>pointerList[p]</th><th>動き</th></tr><tr><td>1</td><td>1</td><td>10</td><td>3</td><td>3番へ</td></tr><tr><td>2</td><td>3</td><td>20</td><td>2</td><td>2番へ</td></tr><tr><td>3</td><td>2</td><td>30</td><td>4</td><td>4番へ</td></tr><tr><td>4</td><td>4</td><td>40</td><td>未定義</td><td>ここで終わり</td></tr></table><p>結果は {10, 20, 30, 40} となり、図 2 と同じです。</p><p>i は「何回目か」を数えているだけで、場所を表してはいません。</p>",
 "wrongReasons": [
  "値の有無で終わりを判断し、次の場所に回数の i を使っています。10, 10, 30, 20, 40 と、おかしな並びになります。",
  "b は合っています。a が dataList[p] だと、40 には値があるので終わりません。次の p が未定義になり、値を取り出せなくなります。",
  "a は合っています。b に i を入れると、メモを無視して箱を番号順に開けるだけになります。",
  null
 ],
 "terms": [
  {
   "word": "単方向リスト",
   "meaning": "各要素が「次はどれか」を覚えていて、順にたどっていくデータの並べ方です。"
  },
  {
   "word": "ポインタ",
   "meaning": "次のデータの場所を示す情報です。ここでは要素番号がその役目をします。"
  },
  {
   "word": "リストと配列の違い",
   "meaning": "配列は番号ですぐ取り出せます。リストは先頭からたどる代わりに、途中への追加や削除が楽です。"
  }
 ],
 "sources": [
  "令和8年度 基本情報技術者試験 科目B 公開問題 問4"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-03-0014",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>次のプログラムは，整数型の配列 array の要素の並びを逆順にする。</p><p>〔プログラム〕</p><pre class=\"code\">整数型の配列: array ← {1, 2, 3, 4, 5}\n整数型: right, left\n整数型: tmp\n\nfor (left を 1 から (arrayの要素数 ÷ 2 の商) まで 1 ずつ増やす)\n  right ← <span class=\"blank\">a</span>\n  tmp ← array[right]\n  array[right] ← array[left]\n  <span class=\"blank\">b</span> ← tmp\nendfor</pre>",
 "figure": null,
 "choices": [
  "a：arrayの要素数 － left，b：array[left]",
  "a：arrayの要素数 － left，b：array[right]",
  "a：arrayの要素数 － left ＋ 1，b：array[left]",
  "a：arrayの要素数 － left ＋ 1，b：array[right]"
 ],
 "answer": 2,
 "explanation": "<p>両端から順に、左と右の値を入れ替えていけば逆順になります。left が 1 のとき、相手は 5番目なので「要素数 － left ＋ 1」です。</p><p>右の位置を確かめましょう。要素数は 5 です。</p><table><tr><th>left</th><th>5 － left ＋ 1 ＝ right</th><th>入れ替え後の array</th></tr><tr><td>1</td><td>5</td><td>{5, 2, 3, 4, 1}</td></tr><tr><td>2</td><td>4</td><td>{5, 4, 3, 2, 1}</td></tr></table><p>真ん中の 3 は動かなくてよいので、2回で終わりです。5 ÷ 2 の商が 2 なのはそのためです。</p><p>次に b です。コップの中身を交換するときは、空のコップ（tmp）が1つ要ります。</p><table><tr><th>行</th><th>意味</th></tr><tr><td>tmp ← array[right]</td><td>右の中身を、空のコップに移す</td></tr><tr><td>array[right] ← array[left]</td><td>左の中身を、右へ移す</td></tr><tr><td>array[left] ← tmp</td><td>空のコップに移した分を、左へ入れる</td></tr></table>",
 "wrongReasons": [
  "b は合っています。a だと left が 1 のとき right は 4 になり、いちばん後ろの 5 が動きません。結果は {4, 3, 2, 1, 5} です。",
  "a の位置が1つずれ、b も違います。避けておいた値を元の右へ戻すだけなので、何も変わりません。",
  null,
  "a は合っています。b が array[right] だと、右から避けた値を右へ戻すだけです。並びは {1, 2, 3, 4, 5} のままです。"
 ],
 "terms": [
  {
   "word": "値の入替え",
   "meaning": "2つの値を交換するには、片方を一時的に避けておく変数が必要です。"
  },
  {
   "word": "tmp",
   "meaning": "一時的（temporary）という意味で、値を避けておく変数によく使う名前です。"
  },
  {
   "word": "添字",
   "meaning": "配列の何番目かを示す番号です。1から始まるか0から始まるかで、計算が1つずれます。"
  }
 ],
 "sources": [
  "基本情報技術者試験 科目B サンプル問題（2022年4月公開） 問2"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0015",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>手続 append は，引数で与えられた文字を単方向リストに追加する手続である。単方向リストの各要素は，クラス ListElement を用いて表現する。クラス ListElement の説明を図に示す。ListElement 型の変数はクラス ListElement のインスタンスの参照を格納するものとする。大域変数 listHead は，単方向リストの先頭の要素の参照を格納する。リストが空のときは，listHead は未定義である。</p><table><caption>図　クラス ListElement の説明</caption><tr><th>メンバ変数</th><th>型</th><th>説明</th></tr><tr><td>val</td><td>文字型</td><td>リストに格納する文字。</td></tr><tr><td>next</td><td>ListElement</td><td>リストの次の文字を保持するインスタンスの参照。初期状態は未定義である。</td></tr><tr><th>コンストラクタ</th><th colspan=\"2\">説明</th></tr><tr><td>ListElement(文字型: qVal)</td><td colspan=\"2\">引数 qVal でメンバ変数 val を初期化する。</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">大域: ListElement: listHead ← 未定義の値\n\n○append(文字型: qVal)\n  ListElement: prev, curr\n  curr ← ListElement(qVal)\n  if (listHead が <span class=\"blank\">a</span>)\n    listHead ← curr\n  else\n    prev ← listHead\n    while (prev.next が 未定義でない)\n      prev ← prev.next\n    endwhile\n    prev.next ← <span class=\"blank\">b</span>\n  endif</pre>",
 "figure": null,
 "choices": [
  "a：未定義，b：curr",
  "a：未定義，b：curr.next",
  "a：未定義，b：listHead",
  "a：未定義でない，b：curr",
  "a：未定義でない，b：curr.next",
  "a：未定義でない，b：listHead"
 ],
 "answer": 0,
 "explanation": "<p>リストが空なら、新しい要素がそのまま先頭になります。空でなければ、最後尾の「次」に新しい要素 curr をつなぎます。</p><p>電車の連結を想像してください。まだ1両もなければ、新しい車両が先頭車です。すでに車両があれば、最後尾まで歩いていき、その後ろに新しい車両をつなぎます。</p><table><tr><th>呼び出し</th><th>listHead</th><th>動き</th><th>できるリスト</th></tr><tr><td>append(“a”)</td><td>未定義</td><td>a を先頭にする</td><td>a</td></tr><tr><td>append(“b”)</td><td>a</td><td>最後尾の a の次に b をつなぐ</td><td>a → b</td></tr><tr><td>append(“c”)</td><td>a</td><td>a → b とたどり、b の次に c をつなぐ</td><td>a → b → c</td></tr></table><p>while は「次の車両がある間、後ろへ歩く」という意味です。次が未定義になった所が最後尾です。</p>",
 "wrongReasons": [
  null,
  "a は合っています。curr.next は、作ったばかりの要素の「次」なので未定義です。何もつながらず、追加した文字が消えます。",
  "a は合っています。b に listHead をつなぐと、最後尾の次が先頭になり、リストが輪になります。次に追加するとき while が終わりません。",
  "a が逆です。空のときに else へ進み、まだない要素の next を見ようとしてエラーになります。",
  "a が逆です。b も、つなぐ相手がまだない（未定義）状態です。",
  "a が逆です。b も、先頭へ戻る輪を作ってしまいます。"
 ],
 "terms": [
  {
   "word": "インスタンス",
   "meaning": "クラスという設計図から作った、実物のことです。"
  },
  {
   "word": "参照",
   "meaning": "データそのものではなく、データのある場所を示す情報です。"
  },
  {
   "word": "計算量",
   "meaning": "この方法は、追加のたびに先頭から最後尾までたどります。最後尾も変数に覚えておくと、すぐ追加できます。"
  }
 ],
 "sources": [
  "基本情報技術者試験 科目B サンプル問題（2022年4月公開） 問3"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0016",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 search は，昇順に整列された整数型の配列 data から，値が target と等しい要素を 2 分探索で探し，その要素番号を返す。見つからなかったときは －1 を返す。data の要素数は 1 以上で，同じ値の要素はないものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: search(整数型の配列: data, 整数型: target)\n  整数型: low, high, middle\n  low ← 1\n  high ← dataの要素数\n  while (low ≦ high)\n    middle ← (low ＋ high) ÷ 2 の商\n    if (data[middle] が target と等しい)\n      return middle\n    elseif (data[middle] ＜ target)\n      <span class=\"blank\">a</span>\n    else\n      <span class=\"blank\">b</span>\n    endif\n  endwhile\n  return －1</pre>",
 "figure": null,
 "choices": [
  "a：low ← middle，b：high ← middle",
  "a：low ← middle，b：high ← middle － 1",
  "a：low ← middle ＋ 1，b：high ← middle",
  "a：low ← middle ＋ 1，b：high ← middle － 1",
  "a：high ← middle － 1，b：low ← middle ＋ 1",
  "a：high ← middle，b：low ← middle"
 ],
 "answer": 3,
 "explanation": "<p>真ん中が小さすぎたら、答えは右側にあります。真ん中自身はもう違うと分かったので、1つ右から探します。だから[[エ]]です。</p><p>数当てゲームと同じです。「50より大きい」と言われたら、次は51から上を考えますね。50はもう候補に入れません。</p><p>data ＝ {1, 3, 5, 7, 9} から 7 を探してみましょう。</p><table><tr><th>回</th><th>low</th><th>high</th><th>middle</th><th>data[middle]</th><th>次の動き</th></tr><tr><td>1</td><td>1</td><td>5</td><td>3</td><td>5</td><td>7 より小さいので low ← 4</td></tr><tr><td>2</td><td>4</td><td>5</td><td>4</td><td>7</td><td>見つかった。4 を返す</td></tr></table><p>「＋1」「－1」がないと、範囲が縮まなくなり、くり返しが終わらないことがあります。</p>",
 "wrongReasons": [
  "範囲が縮まらないことがあります。low と high が隣り合うと、middle は low と同じ値になり、low が動かなくなります。",
  "low の方に ＋1 がありません。low ＝ 1、high ＝ 2 のとき middle は 1 になり、low ← 1 のまま止まりません。",
  "high の方に －1 がありません。小さい値を探して low と high が同じになると、high が動かず、終わらなくなります。",
  null,
  "向きが逆です。真ん中が小さすぎるのに、左側を探しに行きます。",
  "向きが逆で、しかも範囲が縮まないことがあります。"
 ],
 "terms": [
  {
   "word": "2分探索",
   "meaning": "並んだデータの真ん中と比べ、範囲を半分ずつにする探し方です。"
  },
  {
   "word": "昇順",
   "meaning": "小さい方から大きい方へ並んだ順です。"
  },
  {
   "word": "無限ループ",
   "meaning": "条件が変わらず、くり返しが終わらなくなることです。範囲が毎回縮むかを確かめましょう。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0017",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>手続 insertionSort は，整数型の配列 data を昇順に整列する。insertionSort を，data を {5, 2, 4, 1, 3} として呼び出したとき，プログラム中の α の行は <span class=\"blank\"></span> 回実行される。ここで，and の左側の条件が false のとき，右側の条件は評価しないものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○insertionSort(整数型の配列: data)\n  整数型: i, j, temp\n  for (i を 2 から dataの要素数 まで 1 ずつ増やす)\n    temp ← data[i]\n    j ← i － 1\n    while ((j ≧ 1) and (data[j] ＞ temp))\n      data[j ＋ 1] ← data[j]    // α\n      j ← j － 1\n    endwhile\n    data[j ＋ 1] ← temp\n  endfor</pre>",
 "figure": null,
 "choices": [
  "4",
  "5",
  "6",
  "7",
  "8",
  "10"
 ],
 "answer": 3,
 "explanation": "<p>挿入ソートは、手札を1枚ずつ正しい場所に差し込む並べ方です。α は「大きい札を1つ右へずらす」行で、合計7回動きます。</p><table><tr><th>i</th><th>取り出す札</th><th>右へずらす札</th><th>回数</th><th>差し込んだあと</th></tr><tr><td>2</td><td>2</td><td>5</td><td>1</td><td>2 5 4 1 3</td></tr><tr><td>3</td><td>4</td><td>5</td><td>1</td><td>2 4 5 1 3</td></tr><tr><td>4</td><td>1</td><td>5、4、2</td><td>3</td><td>1 2 4 5 3</td></tr><tr><td>5</td><td>3</td><td>5、4</td><td>2</td><td>1 2 3 4 5</td></tr></table><p>1 ＋ 1 ＋ 3 ＋ 2 ＝ 7 回です。</p><p>検算の方法もあります。「左にある方が大きい」組の数と同じになります。5 は 2、4、1、3 より大きいので4組、2 は 1 より大きいので1組、4 は 1、3 より大きいので2組。合わせて7組です。</p>",
 "wrongReasons": [
  "外側の for が回る回数です。i は 2 から 5 までの4回ですが、α はその中で何度も実行されます。",
  "要素数をそのまま答えた場合です。",
  "i ＝ 4 のとき、ずらすのは 5 と 4 だけだと考えた場合です。2 も 1 より大きいので、ずらします。",
  null,
  "どこかで1回多く数えた場合です。temp より小さい札に当たったら、そこで止まります。",
  "いちばん回数が多い場合（大きい順に並んでいるとき）の値です。5つなら 4＋3＋2＋1 ＝ 10 回です。"
 ],
 "terms": [
  {
   "word": "挿入ソート",
   "meaning": "整列済みの部分に、次の要素を正しい位置へ差し込む並べ方です。"
  },
  {
   "word": "計算量",
   "meaning": "データが増えたときに、手間がどう増えるかの目安です。挿入ソートは最悪で個数の2乗に比例します。"
  },
  {
   "word": "整列済みに近いデータ",
   "meaning": "ずらす回数が少ないので、挿入ソートがとても速く終わります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0018",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 isBalanced は，“(”，“)”，“[”，“]” だけから成る文字型の配列 str を受け取り，括弧の対応が正しいとき true を，正しくないとき false を返す。例えば，{\"(\", \"[\", \"]\", \")\"} は正しく，{\"(\", \"[\", \")\", \"]\"} と {\"(\", \"(\"} は正しくない。</p><p>プログラムで使用する関数及び手続の説明を表に示す。スタックは，最初は空である。</p><table><caption>表　関数及び手続の説明</caption><tr><th>名前</th><th>説明</th></tr><tr><td>push(文字型: c)</td><td>スタックに c を積む。</td></tr><tr><td>pop()</td><td>スタックからいちばん上の文字を取り出して返す。</td></tr><tr><td>isEmpty()</td><td>スタックが空のとき true，空でないとき false を返す。</td></tr><tr><td>partner(文字型: c)</td><td>c が “)” のとき “(” を，“]” のとき “[” を返す。</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">○論理型: isBalanced(文字型の配列: str)\n  整数型: i\n  文字型: top\n  for (i を 1 から strの要素数 まで 1 ずつ増やす)\n    if ((str[i] が \"(\" と等しい) or (str[i] が \"[\" と等しい))\n      push(str[i])\n    else\n      if (isEmpty())\n        return false\n      endif\n      top ← pop()\n      if (<span class=\"blank\">a</span>)\n        return false\n      endif\n    endif\n  endfor\n  return <span class=\"blank\">b</span></pre>",
 "figure": null,
 "choices": [
  "a：top が partner(str[i]) と等しい，b：true",
  "a：top が partner(str[i]) と等しい，b：isEmpty()",
  "a：top が partner(str[i]) と等しい，b：not isEmpty()",
  "a：top が partner(str[i]) と等しくない，b：true",
  "a：top が partner(str[i]) と等しくない，b：isEmpty()",
  "a：top が partner(str[i]) と等しくない，b：not isEmpty()"
 ],
 "answer": 4,
 "explanation": "<p>閉じ括弧が来たら、最後に開いた括弧と組になるかを確かめます。最後にスタックが空なら、全部閉じています。だから[[オ]]です。</p><p>箱の中に箱を入れる場面を考えてください。最後に開けた箱から、先に閉めます。スタックの「後入れ先出し」がぴったり合います。</p><p>( [ ) ] を調べると、次のようになります。</p><table><tr><th>文字</th><th>動き</th><th>スタック</th></tr><tr><td>(</td><td>積む</td><td>(</td></tr><tr><td>[</td><td>積む</td><td>( [</td></tr><tr><td>)</td><td>取り出した [ は、( と違う → false</td><td>(</td></tr></table><p>( ( の場合は、for が終わってもスタックに2つ残ります。空ではないので false です。</p>",
 "wrongReasons": [
  "a が逆です。正しく対応したときに false を返してしまいます。",
  "a が逆です。{\"(\", \")\"} のような正しい並びが false になります。",
  "a も b も逆です。",
  "a は合っていますが、b が違います。{\"(\", \"(\"} のように閉じ忘れがあっても、true を返します。いちばん迷いやすい選択肢です。",
  null,
  "a は合っていますが、b が逆です。全部閉じたときに false を返してしまいます。"
 ],
 "terms": [
  {
   "word": "スタック",
   "meaning": "後から入れたものを先に取り出す入れ物です。括弧の対応や「元に戻す」機能で使われます。"
  },
  {
   "word": "プッシュ・ポップ",
   "meaning": "積むことと、取り出すことです。"
  },
  {
   "word": "構文解析",
   "meaning": "プログラムの文の形が正しいかを調べることです。括弧の確認もその一部です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0019",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 calcDistance は，頂点に 1 から順に番号を付けた無向グラフについて，頂点 start から各頂点までの距離（たどる辺の最小の本数）を格納した配列を返す。大域の配列 adj の要素 adj[v] は，頂点 v と辺で直接つながる頂点の番号の配列である。start からたどり着けない頂点の距離は －1 とする。</p><p>クラス Queue はキューを表す。メソッド enqueue は値を末尾に追加し，メソッド dequeue は先頭の値を取り出して返し，メソッド isEmpty は空のとき true を返す。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型配列の配列: adj\n\n○整数型の配列: calcDistance(整数型: start)\n  整数型の配列: dist ← {adjの要素数個の －1}\n  Queue: q ← Queue()   // 空のキュー\n  整数型: u, v\n  dist[start] ← 0\n  q.enqueue(start)\n  while (q.isEmpty() が false と等しい)\n    u ← q.dequeue()\n    for (v に adj[u] の要素を順に代入する)\n      if (<span class=\"blank\">a</span>)\n        dist[v] ← <span class=\"blank\">b</span>\n        q.enqueue(v)\n      endif\n    endfor\n  endwhile\n  return dist</pre>",
 "figure": null,
 "choices": [
  "a：dist[v] が －1 と等しい，b：dist[u] ＋ 1",
  "a：dist[v] が －1 と等しくない，b：dist[u] ＋ 1",
  "a：dist[v] が －1 と等しい，b：dist[v] ＋ 1",
  "a：dist[v] が －1 と等しい，b：dist[start] ＋ 1",
  "a：dist[u] が －1 と等しい，b：dist[u] ＋ 1"
 ],
 "answer": 0,
 "explanation": "<p>まだ訪れていない頂点（距離が －1）だけに進み、「今いる頂点の距離＋1」を書き込みます。</p><p>うわさ話の広まり方と同じです。1人が友達に話し、聞いた人が次の日にまた友達に話します。すでに知っている人には、もう話しません。何日目に聞いたかが、距離に当たります。</p><p>頂点が4つで、1－2、1－3、2－4 がつながっているとき、start ＝ 1 で追ってみましょう。</p><table><tr><th>取り出す u</th><th>新しく書き込む距離</th><th>キュー</th></tr><tr><td>1（距離0）</td><td>2 と 3 が 1</td><td>2, 3</td></tr><tr><td>2（距離1）</td><td>4 が 2</td><td>3, 4</td></tr><tr><td>3（距離1）</td><td>なし</td><td>4</td></tr><tr><td>4（距離2）</td><td>なし</td><td>空</td></tr></table><p>キューは先に入れたものから取り出すので、近い頂点から順に決まります。最初に書き込んだ距離が、そのまま最短になります。</p>",
 "wrongReasons": [
  null,
  "条件が逆です。まだ訪れていない頂点に、進めなくなります。start のほかは全部 －1 のままです。",
  "－1 ＋ 1 で、いつも 0 になります。1つ手前の頂点 u の距離をもとに計算します。",
  "どの頂点も距離が 1 になってしまいます。start からではなく、u から1歩進んだ距離です。",
  "u はキューから取り出した頂点なので、距離はもう決まっています。条件が成り立たず、先へ進めません。"
 ],
 "terms": [
  {
   "word": "幅優先探索",
   "meaning": "近い頂点から順に調べる方法です。キューを使います。"
  },
  {
   "word": "訪問済みの判定",
   "meaning": "同じ頂点を何度も調べないための確認です。ここでは、距離が －1 かどうかで見分けています。"
  },
  {
   "word": "無向グラフ",
   "meaning": "点を結ぶ線に向きがない図です。どちらの向きにも進めます。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0020",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>2 分探索木は，どの節についても，左の部分木の全ての値が節の値より小さく，右の部分木の全ての値が節の値より大きい 2 分木である。クラス Node は，2 分探索木の節を表し，メンバ変数 val は節の値を，left と right は左右の子への参照をもつ。子がないとき，その参照は未定義である。</p><p>関数 contains は，節 root を根とする 2 分探索木に，値 target が含まれるとき true を，含まれないとき false を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○論理型: contains(Node: root, 整数型: target)\n  Node: cur ← root\n  while (<span class=\"blank\">a</span>)\n    if (target が cur.val と等しい)\n      return true\n    elseif (target ＜ cur.val)\n      cur ← <span class=\"blank\">b</span>\n    else\n      cur ← （省略）\n    endif\n  endwhile\n  return false</pre>",
 "figure": null,
 "choices": [
  "a：cur が 未定義でない，b：cur.right",
  "a：cur が 未定義，b：cur.left",
  "a：cur.left が 未定義でない，b：cur.left",
  "a：cur が 未定義でない，b：cur.left",
  "a：cur.left が 未定義でない，b：cur.right"
 ],
 "answer": 3,
 "explanation": "<p>小さい値を探すなら左へ、大きい値なら右へ進みます。進む先がなくなる（未定義になる）まで続けます。</p><p>辞書で言葉を探すのと同じです。開いたページより前にある言葉なら左へ、後ろなら右へ進みます。</p><p>根が 5、その左が 3、右が 8、3 の右が 4 の木で、4 を探してみましょう。</p><table><tr><th>cur の値</th><th>4 と比べると</th><th>次に進む所</th></tr><tr><td>5</td><td>4 のほうが小さい</td><td>左（3）</td></tr><tr><td>3</td><td>4 のほうが大きい</td><td>右（4）</td></tr><tr><td>4</td><td>等しい</td><td>true を返す</td></tr></table><p>もし 6 を探すと、5 → 8 と進み、8 の左には何もありません。cur が未定義になり、くり返しを抜けて false を返します。</p><p>（省略）には cur.right が入ります。</p>",
 "wrongReasons": [
  "探す値のほうが小さいのに、大きい値の集まりに進んでいます。",
  "根があるときは条件が成り立たず、一度も調べずに false を返します。",
  "左の子がない節に着くと、その節の値を調べずに終わってしまいます。葉にある値が見つかりません。",
  null,
  "葉の値を調べられないうえ、進む向きも逆です。"
 ],
 "terms": [
  {
   "word": "2分探索木",
   "meaning": "左に小さい値、右に大きい値を置く木です。調べる範囲が、進むたびに絞られます。"
  },
  {
   "word": "葉",
   "meaning": "子をもたない、木の端の節です。"
  },
  {
   "word": "未定義",
   "meaning": "参照する相手がない状態です。ほかの言語の null に当たります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0021",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>手続 selectionSort は，大域の整数型の配列 data を，選択ソートで昇順に整列する。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型の配列: data\n\n○selectionSort()\n  整数型: i, j, minIndex, tmp\n  for (i を 1 から (dataの要素数 － 1) まで 1 ずつ増やす)\n    minIndex ← i\n    for (j を (i ＋ 1) から dataの要素数 まで 1 ずつ増やす)\n      if (<span class=\"blank\">a</span>)\n        minIndex ← j\n      endif\n    endfor\n    tmp ← data[i]\n    data[i] ← <span class=\"blank\">b</span>\n    data[minIndex] ← tmp\n  endfor</pre>",
 "figure": null,
 "choices": [
  "a：data[j] ＜ data[i]，b：data[minIndex]",
  "a：data[j] ＜ data[minIndex]，b：data[minIndex]",
  "a：data[j] ＞ data[minIndex]，b：data[minIndex]",
  "a：data[j] ＜ data[minIndex]，b：data[j]",
  "a：data[j] ＜ minIndex，b：minIndex"
 ],
 "answer": 1,
 "explanation": "<p>「残りの中でいちばん小さい値を探して、先頭と入れ替える」をくり返します。比べる相手は、いつも「今まででいちばん小さい値」です。</p><p>トランプの手札を並べるとき、いちばん小さいカードを探して左端に置き、次に小さいカードを探してその隣に置く、という並べ方です。</p><p>{3, 1, 2} で追ってみましょう。</p><table><tr><th>i</th><th>探す範囲</th><th>minIndex</th><th>入れ替えたあと</th></tr><tr><td>1</td><td>3, 1, 2</td><td>2（値は1）</td><td>{1, 3, 2}</td></tr><tr><td>2</td><td>3, 2</td><td>3（値は2）</td><td>{1, 2, 3}</td></tr></table><p>minIndex は「値」ではなく「場所」を覚えています。値を使うときは、data[minIndex] と書きます。</p>",
 "wrongReasons": [
  "始めの値とだけ比べているので、「i より小さい、最後に見つけた値」が選ばれます。{3, 1, 2} では 2 が先頭に来ます。",
  null,
  "最大の値を探しています。降順に並んでしまいます。",
  "内側のループが終わったあとの j の値を使っています。見つけた最小の値の場所ではありません。",
  "値と要素番号を比べたり、値の場所に要素番号を入れたりしています。2つは別のものです。"
 ],
 "terms": [
  {
   "word": "選択ソート",
   "meaning": "残りから最小の値を選び、前から順に確定していく整列法です。"
  },
  {
   "word": "入れ替え（交換）",
   "meaning": "2つの値を入れ替えるには、片方を一時的に置いておく変数が必要です。"
  },
  {
   "word": "要素番号と値",
   "meaning": "「何番目か」と「中身が何か」は別のものです。混同すると、間違いのもとになります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0022",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>ヒープは，どの節の値も，その子の値以下である 2 分木である。ヒープを配列 heap で表し，節 i の左の子を節 (2 × i)，右の子を節 (2 × i ＋ 1) とする。</p><p>手続 addHeap は，大域の配列 heap に値 value を追加し，ヒープの性質を保つように並べ直す。例えば，heap が {1, 5, 2} のときに addHeap(3) を実行すると，heap は {1, 3, 2, 5} になる。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型の配列: heap\n\n○addHeap(整数型: value)\n  整数型: i, parent, tmp\n  heapの末尾 に value を追加する\n  i ← heapの要素数\n  while (i ＞ 1)\n    parent ← <span class=\"blank\">a</span>\n    if (<span class=\"blank\">b</span>)\n      tmp ← heap[parent]\n      heap[parent] ← heap[i]\n      heap[i] ← tmp\n      i ← parent\n    else\n      繰返し処理を終了する\n    endif\n  endwhile</pre>",
 "figure": null,
 "choices": [
  "a：i ÷ 2 の商，b：heap[parent] ＜ heap[i]",
  "a：i － 1，b：heap[parent] ＞ heap[i]",
  "a：2 × i，b：heap[parent] ＞ heap[i]",
  "a：i － 1，b：heap[parent] ＜ heap[i]",
  "a：i ÷ 2 の商，b：heap[parent] ＞ heap[i]"
 ],
 "answer": 4,
 "explanation": "<p>子の番号は親の2倍（か、その＋1）です。逆に、親の番号は「2で割った商」になります。</p><p>新入社員が末席に座り、上司より実力（ここでは値の小ささ）があれば席を交換する、と考えてください。勝てなくなるまで、上へ進みます。</p><p>ヒープ {2, 5, 3, 9} に 1 を追加してみましょう。</p><table><tr><th>i</th><th>parent</th><th>比較</th><th>heap</th></tr><tr><td>5</td><td>5 ÷ 2 の商 ＝ 2</td><td>5 ＞ 1：交換</td><td>{2, 1, 3, 9, 5}</td></tr><tr><td>2</td><td>2 ÷ 2 の商 ＝ 1</td><td>2 ＞ 1：交換</td><td>{1, 2, 3, 9, 5}</td></tr><tr><td>1</td><td></td><td>根なので終わり</td><td>{1, 2, 3, 9, 5}</td></tr></table><p>根（先頭）には、いつもいちばん小さい値が来ます。だから、最小の値をすぐに取り出せます。</p>",
 "wrongReasons": [
  "正しく並んでいるときに入れ替えています。親のほうが大きいときに、入れ替える必要があります。",
  "1つ前の要素は、親とは限りません。{1, 5, 2} に 3 を追加すると、隣の 2 と比べて止まってしまい、5 の下に 3 が残ります。",
  "これは左の子の番号です。末尾に追加した節には子がないので、配列の外を見てしまいます。",
  "親の番号も、比べる向きも違います。",
  null
 ],
 "terms": [
  {
   "word": "ヒープ",
   "meaning": "親と子の大小の関係だけを守る2分木です。最小（または最大）の値が、いつも根にあります。"
  },
  {
   "word": "優先度付きキュー",
   "meaning": "優先度の高いものから取り出す入れ物です。ヒープで作ると速くなります。"
  },
  {
   "word": "ヒープソート",
   "meaning": "ヒープから最小（最大）の値を順に取り出して、並べ替える方法です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0023",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>要素数が SIZE の配列 buffer を使って，キューを環状に実現する。大域変数 head は次に取り出す値の要素番号を，count は格納されている値の個数を表す。</p><p>手続 enqueue は，値 value をキューの末尾に追加する。キューが満杯のときは，何もせずに終了する。関数 dequeue は，先頭の値を取り出して返す。関数 dequeue は，キューが空でないときだけ呼び出される。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型: SIZE ← 5\n大域: 整数型の配列: buffer ← {SIZE個の未定義の値}\n大域: 整数型: head ← 1\n大域: 整数型: count ← 0\n\n○enqueue(整数型: value)\n  整数型: tail\n  if (count が SIZE と等しい)\n    return\n  endif\n  tail ← <span class=\"blank\">a</span>\n  buffer[tail] ← value\n  count ← count ＋ 1\n\n○整数型: dequeue()\n  整数型: value ← buffer[head]\n  head ← <span class=\"blank\">b</span>\n  count ← count － 1\n  return value</pre>",
 "figure": null,
 "choices": [
  "a：head ＋ count，b：head ＋ 1",
  "a：((head ＋ count) mod SIZE) ＋ 1，b：(head mod SIZE) ＋ 1",
  "a：((head ＋ count － 1) mod SIZE) ＋ 1，b：(head mod SIZE) ＋ 1",
  "a：((head ＋ count － 1) mod SIZE) ＋ 1，b：(head ＋ 1) mod SIZE",
  "a：(head ＋ count) mod SIZE，b：(head ＋ 1) mod SIZE"
 ],
 "answer": 2,
 "explanation": "<p>端まで行ったら 1 に戻るように、余り（mod）を使います。番号が 1 から始まるので、余りを取ってから 1 を足します。</p><p>時計の文字盤と同じです。12時の次は13時ではなく、1時に戻ります。</p><p>head ＝ 4、count ＝ 3（4番、5番、1番に値がある）のときを考えましょう。次に空いているのは 2番です。</p><p>tail ＝ ((4 ＋ 3 － 1) mod 5) ＋ 1 ＝ (6 mod 5) ＋ 1 ＝ 2</p><p>先頭を進めるときも確かめます。</p><table><tr><th>head</th><th>head mod 5</th><th>＋ 1</th></tr><tr><td>1</td><td>1</td><td>2</td></tr><tr><td>4</td><td>4</td><td>5</td></tr><tr><td>5</td><td>0</td><td>1（先頭に戻る）</td></tr></table><p>「いったん 0 から数える形に直し、余りを取り、最後に 1 を足す」と覚えておくと、ほかの問題でも使えます。</p>",
 "wrongReasons": [
  "輪になっていません。何度か出し入れすると、要素番号が 5 を超えて、配列の外に出てしまいます。",
  "追加する場所が、1つ後ろにずれています。最初の値が buffer[2] に入り、head の 1 と合いません。",
  null,
  "head が 4 のとき、(4 ＋ 1) mod 5 で 0 になります。要素番号は 1 からなので、0 番はありません。",
  "どちらの式も、結果が 0 になることがあります。要素番号が 0 から始まる言語なら、使える形です。"
 ],
 "terms": [
  {
   "word": "リングバッファ",
   "meaning": "配列の端と端をつないで、輪のように使う入れ物です。取り出しても、値をずらさずに済みます。"
  },
  {
   "word": "キュー",
   "meaning": "先に入れたものを先に取り出す、行列のような入れ物です。"
  },
  {
   "word": "mod",
   "meaning": "割り算の余りを求める演算です。くり返す番号を作るのに役立ちます。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0024",
 "exam": "B",
 "category": 3,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>頂点に 1 から 6 の番号を付けた無向グラフがある。大域の配列 adj の要素 adj[v] は，頂点 v と辺で直接つながる頂点の番号を昇順に並べた配列である。手続 dfs を dfs(1) として呼び出すと，頂点の番号は <span class=\"blank\"></span> の順に出力される。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型配列の配列: adj ← {{2, 3}, {1, 4, 5}, {1, 5},\n                              {2}, {2, 3, 6}, {5}}\n大域: 論理型の配列: visited ← {false, false, false,\n                              false, false, false}\n\n○dfs(整数型: v)\n  整数型: w\n  visited[v] ← true\n  v を出力する\n  for (w に adj[v] の要素を順に代入する)\n    if (visited[w] が false と等しい)\n      dfs(w)\n    endif\n  endfor</pre>",
 "figure": null,
 "choices": [
  "1, 2, 4, 5, 3, 6",
  "1, 2, 3, 4, 5, 6",
  "1, 2, 4, 5, 6, 3",
  "1, 3, 5, 6, 2, 4",
  "4, 3, 6, 5, 2, 1"
 ],
 "answer": 0,
 "explanation": "<p>再帰で「行けるところまで進み、行き止まりなら戻る」ので、1, 2, 4, 5, 3, 6 の順になります。</p><p>迷路を歩くのと同じです。分かれ道では番号の小さいほうへ進み、行き止まりに着いたら、1つ前の分かれ道まで戻ります。足あと（visited）のある所には入りません。</p><table><tr><th>いる所</th><th>調べる相手</th><th>すること</th></tr><tr><td>1</td><td>2</td><td>2 へ進む</td></tr><tr><td>2</td><td>1（済）、4</td><td>4 へ進む</td></tr><tr><td>4</td><td>2（済）</td><td>行き止まり。2 へ戻る</td></tr><tr><td>2</td><td>5</td><td>5 へ進む</td></tr><tr><td>5</td><td>2（済）、3</td><td>3 へ進む</td></tr><tr><td>3</td><td>1（済）、5（済）</td><td>行き止まり。5 へ戻る</td></tr><tr><td>5</td><td>6</td><td>6 へ進む</td></tr></table><p>最後に 1 へ戻ったとき、3 はもう訪れているので、進みません。</p>",
 "wrongReasons": [
  null,
  "近い順に訪れる「幅優先探索」の順番です。このプログラムは、行けるところまで進みます。",
  "頂点 5 から 6 に先に進んでいます。adj[5] は {2, 3, 6} なので、3 が先です。",
  "頂点 1 から 3 に先に進んでいます。adj[1] は {2, 3} なので、2 が先です。",
  "出力が、くり返しの後にあった場合の順番です。このプログラムは、訪れたときにすぐ出力します。"
 ],
 "terms": [
  {
   "word": "深さ優先探索",
   "meaning": "行けるところまで進み、行き止まりになったら戻る方法です。"
  },
  {
   "word": "再帰",
   "meaning": "関数の中で、自分自身を呼び出すことです。戻る場所は、自動的に覚えられています。"
  },
  {
   "word": "訪問済みの印",
   "meaning": "同じ場所を何度も訪れて、終わらなくなるのを防ぐための記録です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0025",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>ハノイの塔は，大きさの異なる n 枚の円盤を，ある棒から別の棒へ移すパズルである。円盤は 1 回に 1 枚だけ動かすことができ，小さい円盤の上に大きい円盤を置くことはできない。</p><p>手続 hanoi は，棒 from に積まれた n 枚の円盤を，棒 via を利用して，棒 to へ移す手順を出力する。</p><p>〔プログラム〕</p><pre class=\"code\">○hanoi(整数型: n, 文字型: from, 文字型: to, 文字型: via)\n  if (n が 1 と等しい)\n    from, \"から\", to, \"へ移す\" をこの順に出力する\n  else\n    hanoi(<span class=\"blank\">a</span>)\n    from, \"から\", to, \"へ移す\" をこの順に出力する\n    hanoi(<span class=\"blank\">b</span>)\n  endif</pre>",
 "figure": null,
 "choices": [
  "a：n － 1, from, to, via，b：n － 1, via, to, from",
  "a：n － 1, via, to, from，b：n － 1, from, via, to",
  "a：n － 1, from, via, to，b：n － 1, from, to, via",
  "a：n － 1, from, via, to，b：n － 1, via, to, from",
  "a：n － 1, from, via, to，b：n － 1, to, via, from"
 ],
 "answer": 3,
 "explanation": "<p>「上の小さい円盤をよける → いちばん大きい円盤を動かす → よけた円盤を戻す」の3段階です。</p><p>本の山の、いちばん下の大きな辞典を隣の机に移す場面を考えましょう。</p><p>1. 辞典の上の本（n － 1 冊）を、仮の机（via）に移す。<br>→ from から via へ。使っていない to を経由する。<br>2. 辞典を、目的の机（to）に移す。<br>3. 仮の机の本を、辞典の上に移す。<br>→ via から to へ。空いた from を経由する。</p><p>引数の順番は (枚数, 出発, 到着, 経由) です。上の「どこから、どこへ」に当てはめると、答えが決まります。</p><p>n ＝ 2、A から C へ移すときの出力です。</p><p>A から B へ → A から C へ → B から C へ</p><p>動かす回数は、2<sup>n</sup> － 1 回です。3枚なら7回、10枚なら1,023回になります。</p>",
 "wrongReasons": [
  "上の n － 1 枚を、目的の棒に移してしまいます。そこにいちばん大きい円盤を置くと、小さい円盤の上に乗ってしまいます。",
  "2つの手順の順番が逆です。始めに棒 via には、動かす円盤がありません。",
  "2回目に、円盤のない棒 from から動かそうとしています。n － 1 枚は、棒 via にあります。",
  null,
  "目的の棒に置いた円盤を、また動かそうとしています。棒 via の円盤を、棒 to へ移します。"
 ],
 "terms": [
  {
   "word": "再帰",
   "meaning": "関数の中で、自分自身を呼び出すことです。大きな問題を、同じ形の小さな問題に分けます。"
  },
  {
   "word": "終了条件",
   "meaning": "再帰を止めるための条件です。ここでは「1枚なら、そのまま動かす」です。"
  },
  {
   "word": "分割統治法",
   "meaning": "問題を小さく分けて解き、結果を組み合わせる考え方です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0026",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>整数型の配列 data について，要素番号 left から right までの要素の合計を何度も求める。そこで，手続 prepare であらかじめ累積和の配列 cum を作成し，関数 rangeSum では cum だけを使って合計を求める。ここで，1 ≦ left ≦ right ≦ dataの要素数 とする。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型の配列: cum\n\n○prepare(整数型の配列: data)\n  整数型: i\n  cum ← {0}   // 要素数 1 の配列\n  for (i を 1 から dataの要素数 まで 1 ずつ増やす)\n    cumの末尾 に (<span class=\"blank\">a</span>) を追加する\n  endfor\n\n○整数型: rangeSum(整数型: left, 整数型: right)\n  return <span class=\"blank\">b</span></pre>",
 "figure": null,
 "choices": [
  "a：cum[i] ＋ data[i]，b：cum[right] － cum[left]",
  "a：cum[i] ＋ data[i]，b：cum[right ＋ 1] － cum[left]",
  "a：cum[i] ＋ data[i]，b：cum[right ＋ 1] － cum[left ＋ 1]",
  "a：data[i]，b：cum[right ＋ 1] － cum[left]",
  "a：cum[1] ＋ data[i]，b：cum[right] － cum[left]"
 ],
 "answer": 1,
 "explanation": "<p>累積和は「最初からここまでの合計」です。区間の合計は、引き算1回で求められます。</p><p>電車の距離で考えましょう。始発駅から、B駅まで10km、E駅まで25kmなら、B駅からE駅までは 25－10＝15km です。間の駅を1つずつ足す必要はありません。</p><p>data ＝ {3, 1, 4, 1, 5} のとき、cum は次のようになります。</p><table><tr><th>要素番号</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th></tr><tr><td>cum</td><td>0</td><td>3</td><td>4</td><td>8</td><td>9</td><td>14</td></tr></table><p>2番目から4番目までの合計は、1＋4＋1＝6 です。</p><p>cum[4 ＋ 1] － cum[2] ＝ 9 － 3 ＝ 6</p><p>先頭に 0 を置いたので、cum[k ＋ 1] が「k 番目までの合計」になります。この1つのずれが、答えを選ぶ決め手です。</p>",
 "wrongReasons": [
  "cum は先頭に 0 があるので、番号が1つずれています。これでは data[right] が合計に入りません。",
  null,
  "data[left] まで引いてしまいます。left より前の合計だけを引きます。",
  "積み重ねた合計ではなく、元の値を写しただけになります。引き算をしても、区間の合計になりません。",
  "cum[1] はいつも 0 なので、元の値を写しただけになります。"
 ],
 "terms": [
  {
   "word": "累積和",
   "meaning": "先頭からの合計を、順に並べたものです。"
  },
  {
   "word": "前処理",
   "meaning": "本番の計算を速くするために、先に準備しておく計算です。"
  },
  {
   "word": "計算量",
   "meaning": "毎回足すと O(n) ですが、累積和があれば、1回の合計は O(1) で求められます。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0027",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>手続 insertAfter は，単方向リストの要素 prev の直後に，値 value をもつ新しい要素を挿入する。クラス ListElement は，単方向リストの要素を表し，メンバ変数 val は値を，next は次の要素への参照をもつ。次の要素がないとき，next は未定義である。コンストラクタ ListElement(value) は，val が value，next が未定義の要素を生成する。</p><p>〔プログラム〕</p><pre class=\"code\">○insertAfter(ListElement: prev, 整数型: value)\n  ListElement: newElem ← ListElement(value)\n  <span class=\"blank\">a</span>\n  <span class=\"blank\">b</span></pre>",
 "figure": null,
 "choices": [
  "a：prev.next ← newElem，b：newElem.next ← prev.next",
  "a：newElem.next ← prev，b：prev.next ← newElem",
  "a：newElem ← prev.next，b：prev.next ← newElem",
  "a：prev.next ← newElem.next，b：newElem.next ← prev",
  "a：newElem.next ← prev.next，b：prev.next ← newElem"
 ],
 "answer": 4,
 "explanation": "<p>先に「新しい要素 → 後ろの要素」をつなぎ、それから「前の要素 → 新しい要素」をつなぎます。</p><p>手をつないで並んでいる列に、新しい人が入る場面を考えてください。前の人が先に手を離すと、後ろの人たちがどこかへ行ってしまいます。まず、新しい人が後ろの人の手を握ります。それから、前の人が手をつなぎ替えます。</p><p>10 → 30 の間に、20 を入れてみましょう。</p><table><tr><th>手順</th><th>つながり</th></tr><tr><td>始め</td><td>10 → 30、20 はどこにもつながっていない</td></tr><tr><td>newElem.next ← prev.next</td><td>10 → 30、20 → 30</td></tr><tr><td>prev.next ← newElem</td><td>10 → 20 → 30</td></tr></table><p>prev が最後の要素のときも、prev.next の「未定義」が新しい要素に写るだけなので、同じ手順で正しく動きます。</p>",
 "wrongReasons": [
  "順番が逆です。先に prev.next を書き換えると、後ろの要素の場所が分からなくなります。新しい要素が、自分自身を指してしまいます。",
  "新しい要素が、前の要素を指しています。prev と newElem の間をぐるぐる回って、終わらなくなります。",
  "せっかく作った新しい要素を、変数から手放しています。リストは何も変わりません。",
  "newElem.next は未定義なので、prev の後ろが切れてしまいます。",
  null
 ],
 "terms": [
  {
   "word": "単方向リスト",
   "meaning": "次の要素の場所をたどってつながる、データの並びです。"
  },
  {
   "word": "参照",
   "meaning": "データの置き場所を指し示すものです。"
  },
  {
   "word": "挿入の計算量",
   "meaning": "場所が分かっていれば、つなぎ替えるだけなので O(1) です。配列のように、後ろをずらす必要がありません。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-03-0028",
 "exam": "B",
 "category": 3,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 hasPair は，昇順に整列された，値に重複のない整数型の配列 data から，異なる二つの要素を選んで，その和が target と等しくなる組みがあるとき true を，ないとき false を返す。dataの要素数は 2 以上である。</p><p>〔プログラム〕</p><pre class=\"code\">○論理型: hasPair(整数型の配列: data, 整数型: target)\n  整数型: left ← 1\n  整数型: right ← dataの要素数\n  整数型: sum\n  while (left ＜ right)\n    sum ← data[left] ＋ data[right]\n    if (sum が target と等しい)\n      return true\n    elseif (sum ＜ target)\n      <span class=\"blank\">a</span>\n    else\n      <span class=\"blank\">b</span>\n    endif\n  endwhile\n  return false</pre>",
 "figure": null,
 "choices": [
  "a：right ← right － 1，b：left ← left ＋ 1",
  "a：left ← left ＋ 1，b：left ← left ＋ 1",
  "a：left ← left ＋ 1，b：right ← right － 1",
  "a：right ← right ＋ 1，b：left ← left － 1",
  "a：left ← (left ＋ right) ÷ 2 の商，b：right ← (left ＋ right) ÷ 2 の商"
 ],
 "answer": 2,
 "explanation": "<p>和が足りなければ左を進めて大きくし、大き過ぎれば右を戻して小さくします。昇順に並んでいるので、この動きだけで目標に近づけます。</p><p>2人でシャワーの温度を調整するのに似ています。ぬるければお湯を足し、熱ければ水を足します。</p><p>data ＝ {1, 3, 4, 6, 9}、target ＝ 10 で追ってみましょう。</p><table><tr><th>left</th><th>right</th><th>sum</th><th>10 と比べると</th></tr><tr><td>1（値1）</td><td>5（値9）</td><td>10</td><td>等しい → true</td></tr></table><p>target ＝ 7 なら、次のようになります。</p><table><tr><th>left</th><th>right</th><th>sum</th><th>すること</th></tr><tr><td>1（値1）</td><td>5（値9）</td><td>10</td><td>大きいので right を戻す</td></tr><tr><td>1（値1）</td><td>4（値6）</td><td>7</td><td>等しい → true</td></tr></table><p>全部の組合せを試すと、1,000件で約50万回かかります。この方法なら、多くても999回で済みます。</p>",
 "wrongReasons": [
  "逆です。和が足りないのに、大きいほうの値を小さくしています。ますます目標から離れます。",
  "和が大き過ぎるときも、左を進めて、さらに和を大きくしています。",
  null,
  "両端から外に向かって進んでいます。配列の外に出てしまいます。",
  "2分探索のまねをしています。半分を捨てると、正しい組みの片方まで捨てることがあります。"
 ],
 "terms": [
  {
   "word": "2ポインタ法",
   "meaning": "2つの位置を動かしながら、配列を1回だけ見て答えを探す方法です。"
  },
  {
   "word": "整列済みの利用",
   "meaning": "データが並んでいると、進む向きが決まり、むだな比較を減らせます。"
  },
  {
   "word": "全探索",
   "meaning": "考えられる組合せを全部試す方法です。確実ですが、時間がかかります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
}
]);
