FE.addQuestions([
{
 "id": "B-02-0001",
 "exam": "B",
 "category": 2,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>プログラムを実行すると，“<span class=\"blank\"></span>”と出力される。</p><p>〔プログラム〕</p><pre class=\"code\">整数型: x ← 1\n整数型: y ← 2\n整数型: z ← 3\nx ← y\ny ← z\nz ← x\nyの値 と zの値 をこの順にコンマ区切りで出力する</pre>",
 "figure": null,
 "choices": [
  "1，2",
  "1，3",
  "2，1",
  "2，3",
  "3，1",
  "3，2"
 ],
 "answer": 5,
 "explanation": "<p>代入は上から順に行われ、前の値は上書きされて消えます。1行ずつ追うと、y は 3、z は 2 になります。</p><table><tr><th>実行した行</th><th>x</th><th>y</th><th>z</th></tr><tr><td>はじめ</td><td>1</td><td>2</td><td>3</td></tr><tr><td>x ← y</td><td>2</td><td>2</td><td>3</td></tr><tr><td>y ← z</td><td>2</td><td>3</td><td>3</td></tr><tr><td>z ← x</td><td>2</td><td>3</td><td>2</td></tr></table><p>最後の z ← x に注意してください。x はもう 1 ではなく、最初の行で 2 に変わっています。</p><p>矢印の右側の値を、左側の箱にコピーする、と読むと間違えにくいです。</p>",
 "wrongReasons": [
  "x と y の最初の値を並べたものです。出力するのは、最後の y と z です。",
  "x と z の最初の値を並べたものです。出力するのは y と z です。",
  "y が最初の 2 のままで、z に最初の x の 1 が入ると考えた答えです。どちらも途中で値が変わっています。",
  "y と z の最初の値です。代入で変わったあとの値を出力します。",
  "y は合っています。z には「最初の x の 1」が入ると考えやすいのですが、x は1行目の代入で 2 に変わっています。",
  null
 ],
 "terms": [
  {
   "word": "代入",
   "meaning": "変数に値を入れることです。前に入っていた値は消えます。"
  },
  {
   "word": "変数",
   "meaning": "値を入れておく、名前の付いた箱です。"
  },
  {
   "word": "値の入替え",
   "meaning": "2つの変数の中身を交換するには、一時的に値を避けておく3つ目の変数が必要です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問1"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0002",
 "exam": "B",
 "category": 2,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 makeNewArray は，要素数 2 以上の整数型の配列を引数にとり，整数型の配列を返す関数である。関数 makeNewArray を makeNewArray({3, 2, 1, 6, 5, 4}) として呼び出したとき，戻り値の配列の要素番号 5 の値は <span class=\"blank\"></span> となる。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の配列: makeNewArray(整数型の配列: in)\n  整数型の配列: out ← {}  // 要素数0の配列\n  整数型: i, tail\n  outの末尾 に in[1]の値 を追加する\n  for (i を 2 から inの要素数 まで 1 ずつ増やす)\n    tail ← out[outの要素数]\n    outの末尾 に (tail ＋ in[i]) の結果を追加する\n  endfor\n  return out</pre>",
 "figure": null,
 "choices": [
  "5",
  "6",
  "9",
  "11",
  "12",
  "17",
  "21"
 ],
 "answer": 5,
 "explanation": "<p>このプログラムは「ここまでの合計」を順に並べていきます。5番目は 3＋2＋1＋6＋5 ＝ 17 です。</p><table><tr><th>i</th><th>tail（直前の合計）</th><th>in[i]</th><th>追加する値</th><th>out</th></tr><tr><td>－</td><td>－</td><td>3</td><td>3</td><td>{3}</td></tr><tr><td>2</td><td>3</td><td>2</td><td>5</td><td>{3, 5}</td></tr><tr><td>3</td><td>5</td><td>1</td><td>6</td><td>{3, 5, 6}</td></tr><tr><td>4</td><td>6</td><td>6</td><td>12</td><td>{3, 5, 6, 12}</td></tr><tr><td>5</td><td>12</td><td>5</td><td>17</td><td>{3, 5, 6, 12, 17}</td></tr><tr><td>6</td><td>17</td><td>4</td><td>21</td><td>{3, 5, 6, 12, 17, 21}</td></tr></table><p>tail は「しっぽ」、つまり out のいちばん後ろの値です。貯金の残高に、今日の分を足して書いていく通帳と同じです。</p>",
 "wrongReasons": [
  "元の配列 in の5番目の値です。聞かれているのは、作った out の5番目です。",
  "out の3番目の値です。",
  "元の配列の5番目と6番目を足した値です。後ろの値ではなく、前からの合計を足します。",
  "元の配列の4番目と5番目だけを足した値です。tail は in ではなく out の末尾なので、最初からの合計が入っています。",
  "out の4番目の値です。1つ手前を答えています。",
  null,
  "全部を足した値で、out の6番目です。1つ先を答えています。"
 ],
 "terms": [
  {
   "word": "累積和",
   "meaning": "先頭からそこまでの合計を並べたものです。区間の合計をすばやく求めるときに使います。"
  },
  {
   "word": "配列の要素数",
   "meaning": "配列に入っている値の個数です。番号が1から始まるなら、最後の要素の番号と同じです。"
  },
  {
   "word": "for 文",
   "meaning": "決まった回数だけ処理を繰り返す書き方です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問3"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0003",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> ～ <span class=\"blank\">c</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>関数 gcd は，引数で与えられた二つの正の整数 num1 と num2 の最大公約数を，次の (1) ～ (3) の性質を利用して求める。</p><p>(1) num1 と num2 が等しいとき，num1 と num2 の最大公約数は num1 である。<br>(2) num1 が num2 より大きいとき，num1 と num2 の最大公約数は，(num1 － num2) と num2 の最大公約数と等しい。<br>(3) num2 が num1 より大きいとき，num1 と num2 の最大公約数は，(num2 － num1) と num1 の最大公約数と等しい。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: gcd(整数型: num1, 整数型: num2)\n  整数型: x ← num1\n  整数型: y ← num2\n  <span class=\"blank\">a</span>\n    if (<span class=\"blank\">b</span>)\n      x ← x － y\n    else\n      y ← y － x\n    endif\n  <span class=\"blank\">c</span>\n  return x</pre>",
 "figure": null,
 "choices": [
  "a：if (x ≠ y)，b：x ＜ y，c：endif",
  "a：if (x ≠ y)，b：x ＞ y，c：endif",
  "a：while (x ≠ y)，b：x ＜ y，c：endwhile",
  "a：while (x ≠ y)，b：x ＞ y，c：endwhile"
 ],
 "answer": 3,
 "explanation": "<p>2つの数が同じになるまで、大きいほうから小さいほうを何度も引くので、while と「x ＞ y」の組合せです。</p><p>最大公約数とは、2つの数をどちらも割り切れる、いちばん大きな数です。12 と 18 なら 6 です。</p><table><tr><th>回</th><th>x</th><th>y</th><th>動き</th></tr><tr><td>はじめ</td><td>12</td><td>18</td><td>y のほうが大きい</td></tr><tr><td>1</td><td>12</td><td>6</td><td>y ← 18 － 12 ＝ 6</td></tr><tr><td>2</td><td>6</td><td>6</td><td>x ← 12 － 6 ＝ 6</td></tr><tr><td>終わり</td><td>6</td><td>6</td><td>同じになったので x の 6 を返す</td></tr></table><p>12cm × 18cm の紙から、できるだけ大きい正方形を切り取っていく様子と同じです。最後に残った正方形の一辺が最大公約数です。</p><p>何回引けばよいかは数によって変わるので、1回だけの if では足りません。</p>",
 "wrongReasons": [
  "if では1回しか引けません。そのうえ、小さいほうから大きいほうを引くので、12 と 18 なら x が －6 になります。",
  "引き算が1回で終わります。12 と 18 なら y が 6 になった所で終わり、x の 12 を返してしまいます。",
  "繰返しは合っていますが、x ＜ y のときに x から y を引くと負の数になります。x と y が同じにならず、終わりません。",
  null
 ],
 "terms": [
  {
   "word": "最大公約数",
   "meaning": "2つの数をどちらも割り切れる数のうち、いちばん大きいものです。英語の頭文字で GCD と書きます。"
  },
  {
   "word": "ユークリッドの互除法",
   "meaning": "割り算の余りを使って最大公約数を求める方法です。この問題は、引き算で同じことをしています。"
  },
  {
   "word": "while と if",
   "meaning": "while は条件が成り立つ間ずっと繰り返します。if は1回だけ判断します。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問4"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0004",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 calc は，正の実数 x と y を受け取り，√(x<sup>2</sup> ＋ y<sup>2</sup>) の計算結果を返す。関数 calc が使う関数 pow は，第 1 引数として正の実数 a を，第 2 引数として実数 b を受け取り，a の b 乗の値を実数型で返す。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型: calc(実数型: x, 実数型: y)\n  return <span class=\"blank\"></span></pre>",
 "figure": null,
 "choices": [
  "(pow(x, 2) ＋ pow(y, 2)) ÷ pow(2, 0.5)",
  "(pow(x, 2) ＋ pow(y, 2)) ÷ pow(x, y)",
  "pow(2, pow(x, 0.5)) ＋ pow(2, pow(y, 0.5))",
  "pow(pow(pow(2, x), y), 0.5)",
  "pow(pow(x, 2) ＋ pow(y, 2), 0.5)",
  "pow(x, 2) × pow(y, 2) ÷ pow(x, y)",
  "pow(x, y) ÷ pow(2, 0.5)"
 ],
 "answer": 4,
 "explanation": "<p>「ルート」は「0.5 乗」と同じです。だから、2乗どうしの和を pow(…, 0.5) で包んだ式が答えです。</p><p>なぜ 0.5 乗がルートなのでしょうか。9 の 0.5 乗を2回掛けると、0.5 ＋ 0.5 ＝ 1 で 9 の1乗、つまり 9 に戻ります。2回掛けて 9 になる数は 3、すなわちルート 9 です。</p><p>x ＝ 3、y ＝ 4 で、内側から順に計算してみます。</p><table><tr><th>式</th><th>値</th></tr><tr><td>pow(3, 2)</td><td>9</td></tr><tr><td>pow(4, 2)</td><td>16</td></tr><tr><td>9 ＋ 16</td><td>25</td></tr><tr><td>pow(25, 0.5)</td><td>5</td></tr></table><p>3 と 4 なら答えは 5 です（直角三角形の斜めの長さ）。選択肢に数を入れて 5 になるものを探す、という解き方もできます。</p>",
 "wrongReasons": [
  "和をルート 2 で割っています。3 と 4 なら約 17.68 で、5 になりません。「ルートを取る」と「ルート 2 で割る」は別の計算です。",
  "和を x の y 乗で割っています。3 と 4 なら約 0.31 です。",
  "pow の中の順番が逆です。「x の 2 乗」ではなく「2 の何乗」を計算しています。3 と 4 なら約 7.32 です。",
  "2 の x 乗を、さらに y 乗しています。足し算がどこにもありません。3 と 4 なら 64 です。",
  null,
  "2乗どうしを掛けて割っているだけで、足し算もルートもありません。3 と 4 なら約 1.78 です。",
  "x の y 乗をルート 2 で割っています。3 と 4 なら約 57.28 です。"
 ],
 "terms": [
  {
   "word": "平方根（ルート）",
   "meaning": "2乗するとその数になる数です。ルート 25 は 5 です。"
  },
  {
   "word": "べき乗",
   "meaning": "同じ数を何回も掛けることです。3 の 2 乗は 3 × 3 ＝ 9 です。"
  },
  {
   "word": "引数",
   "meaning": "関数に渡す値です。pow(3, 2) の 3 が第 1 引数、2 が第 2 引数です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問5"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-02-0005",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 rev は 8 ビット型の引数 byte を受け取り，ビットの並びを逆にした値を返す。例えば，関数 rev を rev(01001011) として呼び出すと，戻り値は 11010010 となる。</p><p>なお，演算子 ∧ はビット単位の論理積，演算子 ∨ はビット単位の論理和，演算子 &gt;&gt; は論理右シフト，演算子 &lt;&lt; は論理左シフトを表す。例えば，value &gt;&gt; n は value の値を n ビットだけ右に論理シフトし，value &lt;&lt; n は value の値を n ビットだけ左に論理シフトする。</p><p>〔プログラム〕</p><pre class=\"code\">○8ビット型: rev(8ビット型: byte)\n  8ビット型: rbyte ← byte\n  8ビット型: r ← 00000000\n  整数型: i\n  for (i を 1 から 8 まで 1 ずつ増やす)\n    <span class=\"blank\"></span>\n  endfor\n  return r</pre>",
 "figure": null,
 "choices": [
  "r ← (r &lt;&lt; 1) ∨ (rbyte ∧ 00000001)<br>rbyte ← rbyte &gt;&gt; 1",
  "r ← (r &lt;&lt; 7) ∨ (rbyte ∧ 00000001)<br>rbyte ← rbyte &gt;&gt; 7",
  "r ← (rbyte &lt;&lt; 1) ∨ (rbyte &gt;&gt; 7)<br>rbyte ← r",
  "r ← (rbyte &gt;&gt; 1) ∨ (rbyte &lt;&lt; 7)<br>rbyte ← r"
 ],
 "answer": 0,
 "explanation": "<p>元の値の右端から1ビットずつ取り出し、r の右端に押し込んでいけば、並びが逆になります。</p><p>積んであるお皿を、上から1枚ずつ別の場所へ積み直すと、順番が逆になりますよね。それと同じです。</p><p>1回の動きは3つに分かれます。</p><table><tr><th>部分</th><th>すること</th></tr><tr><td>rbyte ∧ 00000001</td><td>rbyte の右端の1ビットだけを取り出す</td></tr><tr><td>(r &lt;&lt; 1) ∨ …</td><td>r を左に1つずらし、空いた右端に入れる</td></tr><tr><td>rbyte ← rbyte &gt;&gt; 1</td><td>rbyte を右に1つずらし、次のビットを右端に出す</td></tr></table><p>01001011 で追います。</p><table><tr><th>回</th><th>取り出すビット</th><th>r</th><th>rbyte（ずらしたあと）</th></tr><tr><td>1</td><td>1</td><td>00000001</td><td>00100101</td></tr><tr><td>2</td><td>1</td><td>00000011</td><td>00010010</td></tr><tr><td>3</td><td>0</td><td>00000110</td><td>00001001</td></tr><tr><td>4</td><td>1</td><td>00001101</td><td>00000100</td></tr><tr><td>5</td><td>0</td><td>00011010</td><td>00000010</td></tr><tr><td>6</td><td>0</td><td>00110100</td><td>00000001</td></tr><tr><td>7</td><td>1</td><td>01101001</td><td>00000000</td></tr><tr><td>8</td><td>0</td><td>11010010</td><td>00000000</td></tr></table>",
 "wrongReasons": [
  null,
  "1回で 7 ビットもずらすので、途中のビットが捨てられます。01001011 を渡すと、最後は 00000000 になります。",
  "左へ1ビットずつ回しているだけです。8回まわすと元の並びに戻り、01001011 のままです。",
  "右へ1ビットずつ回しているだけです。こちらも8回で元に戻ります。"
 ],
 "terms": [
  {
   "word": "論理シフト",
   "meaning": "ビットの並びをずらし、空いた所に 0 を入れる操作です。はみ出したビットは捨てます。"
  },
  {
   "word": "論理積（∧）",
   "meaning": "両方とも 1 のときだけ 1 になります。00000001 との論理積は「右端だけ取り出す」ために使います。"
  },
  {
   "word": "論理和（∨）",
   "meaning": "どちらかが 1 なら 1 になります。空いている所に値を合わせるときに使います。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問6"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0006",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 maximum は，異なる三つの整数を引数で受け取り，そのうちの最大値を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: maximum(整数型: x, 整数型: y, 整数型: z)\n  if (<span class=\"blank\"></span>)\n    return x\n  elseif (y ＞ z)\n    return y\n  else\n    return z\n  endif</pre>",
 "figure": null,
 "choices": [
  "x ＞ y",
  "x ＞ y and x ＞ z",
  "x ＞ y and y ＞ z",
  "x ＞ z",
  "x ＞ z and z ＞ y",
  "z ＞ y"
 ],
 "answer": 1,
 "explanation": "<p>x がいちばん大きいと言えるのは、y にも z にも勝っているときです。だから「x ＞ y and x ＞ z」です。</p><p>かけっこの1位と同じです。1人に勝っただけでは1位とは言えません。残りの2人の両方に勝って、はじめて1位です。</p><table><tr><th>(x, y, z)</th><th>x ＞ y</th><th>x ＞ z</th><th>返す値</th></tr><tr><td>(3, 1, 2)</td><td>○</td><td>○</td><td>x の 3</td></tr><tr><td>(2, 1, 3)</td><td>○</td><td>×</td><td>次へ進み、y ＞ z も × なので z の 3</td></tr><tr><td>(2, 3, 1)</td><td>×</td><td>○</td><td>次へ進み、y ＞ z が ○ なので y の 3</td></tr></table><p>x が最大でないと分かれば、残りは y と z の比べっこだけです。2つ目の条件が「y ＞ z」だけで済むのはそのためです。</p>",
 "wrongReasons": [
  "z と比べていません。(2, 1, 3) のとき、最大は z の 3 なのに x の 2 を返します。",
  null,
  "「x ＞ y ＞ z」の順のときしか当てはまりません。(3, 1, 2) は x が最大なのに外れてしまい、z の 2 を返します。",
  "y と比べていません。(2, 3, 1) のとき、最大は y の 3 なのに x の 2 を返します。",
  "「x ＞ z ＞ y」の順のときしか当てはまりません。(3, 2, 1) は外れてしまい、y の 2 を返します。",
  "x を1度も比べていません。(1, 2, 3) のとき、いちばん小さい x の 1 を返します。"
 ],
 "terms": [
  {
   "word": "and",
   "meaning": "両方の条件が成り立つときだけ、真になります。"
  },
  {
   "word": "or",
   "meaning": "どちらか片方でも成り立てば、真になります。"
  },
  {
   "word": "テストの入力",
   "meaning": "3つの数の大小の並びは6通りです。全部試せば、間違いを見落としません。"
  }
 ],
 "sources": [
  "令和6年度 基本情報技術者試験 科目B 公開問題 問1"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0007",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 convDecimal は，引数として与えられた，“0”と“1”だけから成る，1 文字以上の文字列を，符号なしの 2 進数と解釈したときの整数値を返す。例えば，引数として“10010”を与えると 18 が返る。</p><p>関数 convDecimal が利用する関数 int は，引数で与えられた文字が“0”なら整数値 0 を返し，“1”なら整数値 1 を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: convDecimal(文字列型: binary)\n  整数型: i, length, result ← 0\n  length ← binaryの文字数\n  for (i を 1 から length まで 1 ずつ増やす)\n    result ← <span class=\"blank\"></span>\n  endfor\n  return result</pre>",
 "figure": null,
 "choices": [
  "result ＋ int(binary の (length － i ＋ 1)文字目の文字)",
  "result ＋ int(binary の i文字目の文字)",
  "result × 2 ＋ int(binary の (length － i ＋ 1)文字目の文字)",
  "result × 2 ＋ int(binary の i文字目の文字)"
 ],
 "answer": 3,
 "explanation": "<p>左から1文字ずつ読み、「今までの値を2倍して、新しい1文字を足す」を繰り返せば、2進数が普通の数になります。</p><p>10進数で考えると分かりやすいです。「1、2、3」と読み上げられたら、1 → 1×10＋2 ＝ 12 → 12×10＋3 ＝ 123 と直しますよね。2進数では 10 倍の代わりに 2 倍します。</p><p>“10010” を追ってみましょう。</p><table><tr><th>i</th><th>読む文字</th><th>計算</th><th>result</th></tr><tr><td>1</td><td>1</td><td>0 × 2 ＋ 1</td><td>1</td></tr><tr><td>2</td><td>0</td><td>1 × 2 ＋ 0</td><td>2</td></tr><tr><td>3</td><td>0</td><td>2 × 2 ＋ 0</td><td>4</td></tr><tr><td>4</td><td>1</td><td>4 × 2 ＋ 1</td><td>9</td></tr><tr><td>5</td><td>0</td><td>9 × 2 ＋ 0</td><td>18</td></tr></table><p>問題文の例と同じ 18 になりました。</p>",
 "wrongReasons": [
  "2倍していないので、1 の個数を数えるだけになります。“10010” なら 2 です。",
  "こちらも 1 の個数を数えるだけです。“10010” なら 2 です。",
  "2倍は合っていますが、右から読んでいます。並びを逆にした “01001” の値、9 になります。",
  null
 ],
 "terms": [
  {
   "word": "2進数",
   "meaning": "0 と 1 だけで表す数です。右から順に 1、2、4、8、16 の重みがあります。10010 は 16 ＋ 2 ＝ 18 です。"
  },
  {
   "word": "重み",
   "meaning": "その桁の 1 が表す大きさです。左へ1つ進むごとに2倍になります。"
  },
  {
   "word": "基数変換",
   "meaning": "2進数を10進数にするなど、数の表し方を変えることです。"
  }
 ],
 "sources": [
  "令和6年度 基本情報技術者試験 科目B 公開問題 問2"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0008",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 complement は，引数として渡された 8 ビット型の値 x について，x に加算すると 00000000 になる値を返す。8 ビット型の加算は，値を符号なし 2 進数とみなしたときの加算とし，桁あふれが発生したときのあふれた桁は無視する。演算子∧，∨，▽は，それぞれビット単位の論理積，論理和，排他的論理和を表す。</p><p>〔プログラム〕</p><pre class=\"code\">○8ビット型: complement(8ビット型: x)\n  8ビット型: y\n  y ← <span class=\"blank\"></span>\n  y ← y ＋ 00000001\n  return y</pre>",
 "figure": null,
 "choices": [
  "x ∧ 01111111",
  "x ∧ 11111111",
  "x ∨ 01111111",
  "x ∨ 11111111",
  "x ▽ 01111111",
  "x ▽ 11111111"
 ],
 "answer": 5,
 "explanation": "<p>全部のビットをひっくり返して 1 を足すと、「足すと 0 になる値」が作れます。ひっくり返すには、11111111 との排他的論理和（▽）を使います。</p><p>排他的論理和は、2つが違えば 1、同じなら 0 です。相手が 1 だと、0 は 1 に、1 は 0 に変わります。つまり反転です。</p><p>x ＝ 00000101（10進数で 5）で追ってみましょう。</p><table><tr><th>計算</th><th>結果</th></tr><tr><td>x ▽ 11111111</td><td>11111010（全部反転）</td></tr><tr><td>＋ 00000001</td><td>11111011</td></tr><tr><td>x と足すと</td><td>1 00000000 → あふれた 1 は無視して 00000000</td></tr></table><p>反転した値を元の値に足すと、必ず 11111111 になります。そこへ 1 を足すと、全部の桁が繰り上がって 00000000 になるのです。</p><p>昔の車の走行距離計が、99999 の次に 00000 に戻るのと同じ仕組みです。</p>",
 "wrongReasons": [
  "左端以外をそのまま残すだけで、反転しません。5 なら 00000110（6）になり、5 と足しても 0 になりません。",
  "11111111 との論理積は、元の値のままです。5 なら 6 になってしまいます。",
  "左端以外が全部 1 になります。5 なら 10000000 で、5 と足しても 0 になりません。",
  "何を入れても 11111111 になります。1 を足すと 00000000 なので、x に足しても x のままです。",
  "左端のビットだけ反転されません。5 なら 01111011 で、5 と足すと 10000000 になります。惜しい選択肢です。",
  null
 ],
 "terms": [
  {
   "word": "2の補数",
   "meaning": "全ビットを反転して 1 を足した値です。コンピュータでは、これを負の数として使います。"
  },
  {
   "word": "排他的論理和（▽）",
   "meaning": "2つが違うときだけ 1 になる演算です。1 と組み合わせると反転、0 と組み合わせるとそのままです。"
  },
  {
   "word": "桁あふれ",
   "meaning": "計算結果が、決められた桁数に入りきらないことです。"
  }
 ],
 "sources": [
  "令和8年度 基本情報技術者試験 科目B 公開問題 問2"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0009",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>ある施設の入場料は，0 歳から 3 歳までは 100 円，4 歳から 9 歳までは 300 円，10 歳以上は 500 円である。関数 fee は，年齢を表す 0 以上の整数を引数として受け取り，入場料を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: fee(整数型: age)\n  整数型: ret\n  if (age が 3 以下)\n    ret ← 100\n  elseif (<span class=\"blank\"></span>)\n    ret ← 300\n  else\n    ret ← 500\n  endif\n  return ret</pre>",
 "figure": null,
 "choices": [
  "(age が 4 以上) and (age が 9 より小さい)",
  "(age が 4 と等しい) or (age が 9 と等しい)",
  "(age が 4 より大きい) and (age が 9 以下)",
  "age が 4 以上",
  "age が 4 より大きい",
  "age が 9 以下",
  "age が 9 より小さい"
 ],
 "answer": 5,
 "explanation": "<p>elseif まで来た人は、もう「3 以下ではない」と分かっています。だから、残りの条件「9 以下」だけを書けば足ります。</p><p>受付が2つ並んでいると考えてください。1つ目の受付で3歳以下の人が抜けます。2つ目の受付に来るのは4歳以上の人だけなので、「9 歳以下ですか」とだけ聞けばよいのです。</p><table><tr><th>age</th><th>1つ目（3 以下）</th><th>2つ目（9 以下）</th><th>入場料</th></tr><tr><td>3</td><td>○</td><td>調べない</td><td>100</td></tr><tr><td>4</td><td>×</td><td>○</td><td>300</td></tr><tr><td>9</td><td>×</td><td>○</td><td>300</td></tr><tr><td>10</td><td>×</td><td>×</td><td>500</td></tr></table><p>境目の 3、4、9、10 で確かめるのが、間違いを見つけるコツです。</p>",
 "wrongReasons": [
  "9 歳が外れます。「より小さい」は、その数を含みません。9 歳が 500 円になってしまいます。",
  "4 歳と 9 歳だけが 300 円になります。5〜8 歳が 500 円になってしまいます。",
  "4 歳が外れます。「より大きい」は、その数を含みません。4 歳が 500 円になってしまいます。",
  "10 歳以上も当てはまります。大人も 300 円になり、500 円の人がいなくなります。",
  "4 歳が外れ、10 歳以上が当てはまります。両方の境目が違っています。",
  null,
  "9 歳が外れます。「より小さい」は 9 を含まないので、9 歳が 500 円になってしまいます。"
 ],
 "terms": [
  {
   "word": "以下・未満",
   "meaning": "「9 以下」は 9 を含みます。「9 未満」「9 より小さい」は 9 を含みません。"
  },
  {
   "word": "elseif",
   "meaning": "上の条件に当てはまらなかったときだけ調べる、次の条件です。"
  },
  {
   "word": "境界値分析",
   "meaning": "条件の境目の値を選んで試すテストの方法です。間違いは境目に集まりやすいからです。"
  }
 ],
 "sources": [
  "基本情報技術者試験 科目B サンプル問題（2022年4月公開） 問1"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0010",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 isLeapYear は，引数 year で受け取った西暦年がうるう年のとき true を，そうでないとき false を返す。うるう年の規則は次のとおりである。</p><p>(1)　4 で割り切れる年は，うるう年とする。<br>(2)　(1) のうち，100 で割り切れる年は，うるう年としない。<br>(3)　(2) のうち，400 で割り切れる年は，うるう年とする。</p><p>〔プログラム〕</p><pre class=\"code\">○論理型: isLeapYear(整数型: year)\n  if (<span class=\"blank\"></span>)\n    return true\n  else\n    return false\n  endif</pre>",
 "figure": null,
 "choices": [
  "((year mod 4) が 0 と等しい) and ((year mod 100) が 0 と等しくない)",
  "((year mod 4) が 0 と等しい) or ((year mod 400) が 0 と等しい)",
  "((year mod 4) が 0 と等しい) and ((year mod 100) が 0 と等しくない) and ((year mod 400) が 0 と等しい)",
  "(((year mod 4) が 0 と等しい) and ((year mod 100) が 0 と等しくない)) or ((year mod 400) が 0 と等しい)",
  "(((year mod 4) が 0 と等しい) or ((year mod 100) が 0 と等しくない)) and ((year mod 400) が 0 と等しい)"
 ],
 "answer": 3,
 "explanation": "<p>うるう年になる道は2つあります。「4で割れて100で割れない」か「400で割れる」か。どちらかでよいので、or でつなぐ[[エ]]です。</p><p>代表的な年で確かめましょう。</p><table><tr><th>年</th><th>4で割れて100で割れない</th><th>400で割れる</th><th>うるう年</th></tr><tr><td>2023</td><td>いいえ</td><td>いいえ</td><td>いいえ</td></tr><tr><td>2024</td><td>はい</td><td>いいえ</td><td>はい</td></tr><tr><td>1900</td><td>いいえ</td><td>いいえ</td><td>いいえ</td></tr><tr><td>2000</td><td>いいえ</td><td>はい</td><td>はい</td></tr></table><p>2024、1900、2000 の3つを試せば、間違った選択肢はすべて見つけられます。例外のある規則では、例外に当たる値を試すのが近道です。</p>",
 "wrongReasons": [
  "規則の (3) がありません。2000年を「うるう年ではない」としてしまいます。",
  "規則の (2) がありません。1900年を「うるう年」としてしまいます。",
  "「100で割れない」と「400で割れる」は、同時には成り立ちません。どの年も false になります。",
  null,
  "400で割れることが必ず必要になってしまいます。2024年が false になります。"
 ],
 "terms": [
  {
   "word": "and・or",
   "meaning": "and は両方が正しいとき、or は少なくとも片方が正しいときに true です。"
  },
  {
   "word": "条件の優先順位",
   "meaning": "かっこを付けると、どこから判定するかがはっきりします。"
  },
  {
   "word": "テストデータ",
   "meaning": "動きを確かめるための入力です。例外に当たる値を必ず入れましょう。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0011",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>関数 toHms は，0 以上の秒数 seconds を受け取り，時，分，秒に直した配列 {時, 分, 秒} を返す。例えば，toHms(3725) の戻り値は {1, 2, 5} である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の配列: toHms(整数型: seconds)\n  整数型: hour, minute, second\n  hour ← seconds ÷ 3600 の商\n  minute ← <span class=\"blank\">a</span>\n  second ← <span class=\"blank\">b</span>\n  return {hour, minute, second}</pre>",
 "figure": null,
 "choices": [
  "a：seconds ÷ 60 の商，b：seconds mod 60",
  "a：(seconds mod 3600) ÷ 60 の商，b：seconds mod 60",
  "a：(seconds mod 3600) ÷ 60 の商，b：seconds mod 3600",
  "a：seconds mod 3600，b：seconds mod 60",
  "a：(seconds ÷ 3600 の商) mod 60，b：seconds mod 60"
 ],
 "answer": 1,
 "explanation": "<p>1時間に満たない「余り」を先に出し、それを60で割ると分になります。だから[[イ]]です。</p><p>3725秒で追ってみましょう。お金の両替で、大きいお札から順に分けていくのと同じです。</p><table><tr><th>求めるもの</th><th>計算</th><th>結果</th></tr><tr><td>時</td><td>3725 ÷ 3600 の商</td><td>1</td></tr><tr><td>時間を除いた残り</td><td>3725 mod 3600</td><td>125</td></tr><tr><td>分</td><td>125 ÷ 60 の商</td><td>2</td></tr><tr><td>秒</td><td>3725 mod 60</td><td>5</td></tr></table><p>この学習ツールの「00:00:00」の表示も、同じ計算で作っています。</p>",
 "wrongReasons": [
  "分が 60 を超えてしまいます。3725 ÷ 60 の商は 62 です。時間の分を除いていません。",
  null,
  "秒が 60 を超えてしまいます。3725 mod 3600 は 125 です。分の分を除いていません。",
  "分のところに、残りの秒数 125 がそのまま入ります。60 で割るのを忘れています。",
  "時間の数を 60 で割った余りなので、1 になります。分とは関係のない値です。"
 ],
 "terms": [
  {
   "word": "商と余り",
   "meaning": "割り算の答えの整数部分が商、残りが余りです。単位の変換では、この2つを組で使います。"
  },
  {
   "word": "整数除算",
   "meaning": "小数を捨てて、商だけを求める割り算です。"
  },
  {
   "word": "mod",
   "meaning": "余りを求める演算です。「決まった数で1周する」計算に向いています。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0012",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 isPrime は，2 以上の整数 n を受け取り，n が素数のとき true を，素数でないとき false を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○論理型: isPrime(整数型: n)\n  整数型: i ← 2\n  while (<span class=\"blank\"></span>)\n    if ((n mod i) が 0 と等しい)\n      return false\n    endif\n    i ← i ＋ 1\n  endwhile\n  return true</pre>",
 "figure": null,
 "choices": [
  "(i × i) ＜ n",
  "i ≦ n",
  "(i × i) ＞ n",
  "i ＜ (n ÷ 2 の商)",
  "(i × i) ≦ n"
 ],
 "answer": 4,
 "explanation": "<p>割り切れる数を探すのは、「i × i が n 以下」の間だけで足ります。</p><p>36 の約数を、掛け算の組で並べてみましょう。</p><p>2×18、3×12、4×9、6×6、9×4、12×3、18×2</p><p>6×6 を境に、同じ組がひっくり返って出てくるだけです。小さいほうの相手は、必ず6以下にいます。だから、6まで調べて見つからなければ、その先にもありません。</p><p>n ＝ 25 で確かめます。</p><table><tr><th>i</th><th>i × i ≦ 25？</th><th>25 mod i</th><th>結果</th></tr><tr><td>2</td><td>4：はい</td><td>1</td><td>次へ</td></tr><tr><td>3</td><td>9：はい</td><td>1</td><td>次へ</td></tr><tr><td>4</td><td>16：はい</td><td>1</td><td>次へ</td></tr><tr><td>5</td><td>25：はい</td><td>0</td><td>false を返す</td></tr></table><p>「＜」にすると、i ＝ 5 を調べずに終わってしまいます。境目の値で確かめることが大切です。</p>",
 "wrongReasons": [
  "4 や 9 や 25 のように、同じ数を2回掛けた数を素数だと答えてしまいます。4 では、2×2＜4 が成り立たず、一度も調べません。",
  "最後に n を n 自身で割るので、必ず割り切れます。どの素数でも false になってしまいます。",
  "2×2 が n より大きい、という条件です。4 以上では一度も調べずに true を返します。",
  "4 のとき、2＜2 が成り立たないので一度も調べません。4 を素数だと答えてしまいます。",
  null
 ],
 "terms": [
  {
   "word": "素数",
   "meaning": "1 と自分自身でしか割り切れない、2以上の整数です。"
  },
  {
   "word": "計算量",
   "meaning": "n が100万でも、1,000回ほどで調べ終わります。n まで調べるより、ずっと速くなります。"
  },
  {
   "word": "素因数分解",
   "meaning": "数を素数の掛け算に分けることです。大きな数では難しく、RSA 暗号の安全性の土台になっています。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0013",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>関数 countOnes は，8 ビット型の引数 x を受け取り，値が 1 であるビットの個数を返す。例えば，x が 01001011 のとき，4 を返す。ここで，演算子 ∧ はビット単位の論理積を，演算子 ≫ は論理右シフトを表す。例えば，値 ≫ 1 は，値を 1 ビット右に論理シフトした値である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: countOnes(8ビット型: x)\n  整数型: count ← 0\n  while (x が 00000000 と等しくない)\n    if (<span class=\"blank\">a</span>)\n      count ← count ＋ 1\n    endif\n    <span class=\"blank\">b</span>\n  endwhile\n  return count</pre>",
 "figure": null,
 "choices": [
  "a：(x ∧ 00000001) が 00000000 と等しい，b：x ← x ≫ 1",
  "a：(x ∧ 10000000) が 10000000 と等しい，b：x ← x ≫ 1",
  "a：(x ∧ 00000001) が 00000001 と等しい，b：x ← x ≫ 1",
  "a：(x ∧ 11111111) が 11111111 と等しい，b：x ← x ≫ 1",
  "a：(x ∧ 00000001) が 00000001 と等しい，b：x ← x ∧ 11111110"
 ],
 "answer": 2,
 "explanation": "<p>「右端が 1 かどうかを調べて、右に1つずらす」をくり返します。</p><p>カードの束を、下から1枚ずつめくって数えるのと同じです。x ∧ 00000001 は、右端の1枚だけをのぞく窓です。調べ終わったカードは、右シフトで捨てます。</p><p>01001011 で追ってみましょう。</p><table><tr><th>x</th><th>右端</th><th>count</th></tr><tr><td>01001011</td><td>1</td><td>1</td></tr><tr><td>00100101</td><td>1</td><td>2</td></tr><tr><td>00010010</td><td>0</td><td>2</td></tr><tr><td>00001001</td><td>1</td><td>3</td></tr><tr><td>00000100</td><td>0</td><td>3</td></tr><tr><td>00000010</td><td>0</td><td>3</td></tr><tr><td>00000001</td><td>1</td><td>4</td></tr><tr><td>00000000</td><td>終わり</td><td>4</td></tr></table><p>全部 0 になれば、残りに 1 はありません。だから、8回くり返さずに終わることもあります。</p>",
 "wrongReasons": [
  "0 のビットを数えています。01001011 では、左端の 1 が出ていくまでの 0 の数である 3 を返します。",
  "左端のビットを調べながら、右にずらしています。2回目からは左端に 0 が入るので、多くても1個しか数えません。",
  null,
  "全部のビットが 1 のときだけ成り立つ条件です。01001011 では 0 を返します。",
  "右端のビットを消すだけで、ずらしていません。x の右端が 0 になったあと、x が変わらず、くり返しが終わらなくなります。"
 ],
 "terms": [
  {
   "word": "マスク",
   "meaning": "見たいビットだけを 1 にした値です。論理積をとると、そのビットだけを取り出せます。"
  },
  {
   "word": "論理右シフト",
   "meaning": "全体を右にずらし、空いた左端に 0 を入れる操作です。"
  },
  {
   "word": "パリティ",
   "meaning": "1 の個数が偶数か奇数かで、誤りを見つける仕組みです。1 の個数を数える処理が使われます。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0014",
 "exam": "B",
 "category": 2,
 "question": "<p>ある通販サイトの送料は，購入金額が 5,000 円未満のとき 600 円，5,000 円以上 10,000 円未満のとき 300 円，10,000 円以上のとき 0 円である。</p><p>次の関数 shipping は，購入金額 amount から送料を求めるために作成したが，誤りがある。誤りを検出できるテストデータを，解答群の中から選べ。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: shipping(整数型: amount)\n  if (amount ≧ 5000)\n    return 300\n  elseif (amount ≧ 10000)\n    return 0\n  else\n    return 600\n  endif</pre>",
 "figure": null,
 "choices": [
  "10000",
  "0",
  "4999",
  "5000",
  "9999"
 ],
 "answer": 0,
 "explanation": "<p>10,000円は「5,000円以上」にも当てはまるので、最初の条件に引っかかってしまいます。0円のはずが、300円になります。</p><p>if と elseif は、上から順に調べて、最初に合った所だけを実行します。門番が2人いて、1人目の「5,000円以上の方はこちら」に、10,000円の人も入ってしまうのです。</p><table><tr><th>amount</th><th>正しい送料</th><th>プログラムの結果</th></tr><tr><td>4999</td><td>600</td><td>600</td></tr><tr><td>5000</td><td>300</td><td>300</td></tr><tr><td>9999</td><td>300</td><td>300</td></tr><tr><td>10000</td><td>0</td><td>300（誤り）</td></tr></table><p>直すには、厳しい条件（10,000円以上）を先に書きます。「amount ≧ 10000」→「amount ≧ 5000」→「それ以外」の順です。</p><p>このプログラムでは、return 0 の行は一度も実行されません。</p>",
 "wrongReasons": [
  null,
  "正しい送料は 600 円で、プログラムも 600 を返します。誤りに気付けません。",
  "正しい送料は 600 円で、プログラムも 600 を返します。境目の値ですが、この誤りは見つかりません。",
  "正しい送料は 300 円で、プログラムも 300 を返します。5,000円の境目は正しくできています。",
  "正しい送料は 300 円で、プログラムも 300 を返します。境目の1つ手前なので、まだ正しい結果が出ます。"
 ],
 "terms": [
  {
   "word": "条件の順番",
   "meaning": "範囲が重なる条件は、狭いほう（厳しいほう）から先に調べます。"
  },
  {
   "word": "限界値分析法",
   "meaning": "有効と無効など、結果が変わる境目の値でテストする方法です。"
  },
  {
   "word": "到達不能コード",
   "meaning": "どんな入力でも実行されない部分です。条件の誤りの手がかりになります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0015",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 toBase は，正の整数 n と，2 以上 9 以下の整数 base を受け取り，n を base 進数で表したときの各桁の数字を，上位の桁から順に格納した配列を返す。例えば，toBase(11, 2) の戻り値は {1, 0, 1, 1} である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の配列: toBase(整数型: n, 整数型: base)\n  整数型の配列: digits ← {}   // 要素数 0 の配列\n  while (n ＞ 0)\n    digitsの <span class=\"blank\">a</span> を追加する\n    n ← <span class=\"blank\">b</span>\n  endwhile\n  return digits</pre>",
 "figure": null,
 "choices": [
  "a：末尾 に (n mod base)，b：n ÷ base の商",
  "a：先頭 に (n ÷ base の商)，b：n mod base",
  "a：末尾 に (n ÷ base の商)，b：n mod base",
  "a：先頭 に (n mod base)，b：n ÷ base の商",
  "a：先頭 に (n mod base)，b：n － base"
 ],
 "answer": 3,
 "explanation": "<p>「割った余り」を、下の桁から順に取り出します。後から出るほうが上の桁なので、先頭に足していきます。</p><p>10進数で考えると分かりやすくなります。345 を10で割ると、余りは 5（一の位）、商は 34 です。34 を割ると、余りは 4（十の位）です。いつも右の桁から出てきますね。2進数でも同じです。</p><p>toBase(11, 2) を追ってみましょう。</p><table><tr><th>n</th><th>n mod 2</th><th>n ÷ 2 の商</th><th>digits</th></tr><tr><td>11</td><td>1</td><td>5</td><td>{1}</td></tr><tr><td>5</td><td>1</td><td>2</td><td>{1, 1}</td></tr><tr><td>2</td><td>0</td><td>1</td><td>{0, 1, 1}</td></tr><tr><td>1</td><td>1</td><td>0</td><td>{1, 0, 1, 1}</td></tr></table><p>1011 は 8＋2＋1＝11 なので、合っています。</p>",
 "wrongReasons": [
  "余りは下の桁から出てくるので、末尾に足すと逆順になります。例では {1, 1, 0, 1} になります。",
  "商と余りが逆です。11 では、まず商の 5 を入れてしまいます。そのあと n が 1 のまま変わらず、くり返しも終わりません。",
  "商と余りが逆です。2進数に 5 は現れません。n も 1 のまま変わらないので、くり返しが終わりません。",
  null,
  "n を base ずつ減らしています。11, 9, 7, … と進み、1 がたくさん並んでしまいます。"
 ],
 "terms": [
  {
   "word": "基数変換",
   "meaning": "2進数から10進数へ、のように、数の表し方を変えることです。"
  },
  {
   "word": "mod",
   "meaning": "割り算の余りを求める演算です。"
  },
  {
   "word": "上位の桁",
   "meaning": "左側にある、大きい重みをもつ桁です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0016",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 isValid は，パスワードの文字数 length，英字を含むかどうかを表す hasAlpha，数字を含むかどうかを表す hasDigit を受け取り，次の条件を全て満たすとき true を，そうでないとき false を返す。</p><p>・文字数が 8 以上である。<br>・英字と数字の両方を含む。</p><p>〔プログラム〕</p><pre class=\"code\">○論理型: isValid(整数型: length, 論理型: hasAlpha, 論理型: hasDigit)\n  if (<span class=\"blank\"></span>)\n    return false\n  endif\n  return true</pre>",
 "figure": null,
 "choices": [
  "(length ＜ 8) and (hasAlpha が false と等しい) and (hasDigit が false と等しい)",
  "(length ＜ 8) or (hasAlpha が false と等しい) or (hasDigit が false と等しい)",
  "(length ＜ 8) or ((hasAlpha が false と等しい) and (hasDigit が false と等しい))",
  "(length ≦ 8) or (hasAlpha が false と等しい) or (hasDigit が false と等しい)",
  "(length ≧ 8) and (hasAlpha が true と等しい) and (hasDigit が true と等しい)"
 ],
 "answer": 1,
 "explanation": "<p>空欄には「不合格の条件」を書きます。1つでも破れば不合格なので、or でつなぎます。</p><p>遊園地の乗り物で「身長120cm以上、かつ健康な人」だけが乗れるとします。係の人は「120cm未満、または体調が悪い人」を断ります。「かつ」の反対を考えると、「または」に変わるのです。</p><table><tr><th>合格の条件</th><th>反対（不合格）</th></tr><tr><td>length ≧ 8</td><td>length ＜ 8</td></tr><tr><td>英字を含む</td><td>英字を含まない</td></tr><tr><td>数字を含む</td><td>数字を含まない</td></tr><tr><td>and でつなぐ</td><td>or でつなぐ</td></tr></table><p>これをド・モルガンの法則といいます。先に悪いものを断ってしまう書き方は、入力チェックでよく使われます。</p>",
 "wrongReasons": [
  "3つの条件を全部破ったときだけ、false になります。英字だけの10文字も合格してしまいます。",
  null,
  "英字と数字が両方ともないときしか、はじけません。英字だけの10文字が合格してしまいます。",
  "ちょうど8文字のパスワードを、不合格にしてしまいます。「8以上」の反対は「8未満」です。",
  "合格の条件が、そのまま書いてあります。正しいパスワードのときに false を返すので、結果が逆になります。"
 ],
 "terms": [
  {
   "word": "ド・モルガンの法則",
   "meaning": "「A かつ B」の反対は「A でない、または B でない」になる、という決まりです。"
  },
  {
   "word": "ガード節",
   "meaning": "関数の始めで、条件に合わないものを先に断る書き方です。"
  },
  {
   "word": "論理型",
   "meaning": "true（真）か false（偽）のどちらかをとる型です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0017",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>会議室の予約が重なっているかどうかを調べる。関数 isOverlap は，予約 1 の開始時刻 s1 と終了時刻 e1，予約 2 の開始時刻 s2 と終了時刻 e2 を受け取り，二つの予約の時間帯が重なるとき true を，重ならないとき false を返す。時刻は 0 時からの分数を表す整数であり，s1 ＜ e1，s2 ＜ e2 とする。一方の終了時刻と他方の開始時刻が等しいときは，重ならないものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○論理型: isOverlap(整数型: s1, 整数型: e1, 整数型: s2, 整数型: e2)\n  if (<span class=\"blank\"></span>)\n    return true\n  else\n    return false\n  endif</pre>",
 "figure": null,
 "choices": [
  "(s1 ≦ e2) and (s2 ≦ e1)",
  "(s1 ＜ e2) or (s2 ＜ e1)",
  "(s1 ＜ s2) and (s2 ＜ e1)",
  "(s1 ＜ s2) and (e1 ＜ e2)",
  "(s1 ＜ e2) and (s2 ＜ e1)"
 ],
 "answer": 4,
 "explanation": "<p>「重ならない」のは、どちらかが先に終わっている場合だけです。その反対を考えると、すっきり書けます。</p><p>重ならない場合は、次の2つです。</p><p>・予約1が終わってから、予約2が始まる：e1 ≦ s2<br>・予約2が終わってから、予約1が始まる：e2 ≦ s1</p><p>重なるのは、どちらでもないときです。「s2 ＜ e1」かつ「s1 ＜ e2」になります。</p><table><tr><th>予約1</th><th>予約2</th><th>s1＜e2</th><th>s2＜e1</th><th>重なり</th></tr><tr><td>9〜11時</td><td>10〜12時</td><td>はい</td><td>はい</td><td>あり</td></tr><tr><td>9〜10時</td><td>10〜12時</td><td>はい</td><td>いいえ</td><td>なし</td></tr><tr><td>13〜14時</td><td>9〜10時</td><td>いいえ</td><td>はい</td><td>なし</td></tr><tr><td>9〜17時</td><td>10〜11時</td><td>はい</td><td>はい</td><td>あり</td></tr></table><p>重なり方には、一部が重なる、すっぽり入るなど、いろいろあります。直接数え上げるより、反対を考えるほうが楽です。</p>",
 "wrongReasons": [
  "10時までの予約と、10時からの予約を、重なりとみなしてしまいます。入れ替わりの場合は、重ならないという決まりです。",
  "どちらか一方が成り立てばよいので、いつでも true になってしまいます。9〜10時と13〜14時でも、重なりと判定します。",
  "予約1が先に始まる場合しか、見つけられません。予約2が先に始まって重なるとき、false を返します。",
  "予約1が先に始まって先に終わる、というだけの条件です。離れている予約でも true になります。",
  null
 ],
 "terms": [
  {
   "word": "ド・モルガンの法則",
   "meaning": "「A または B」の反対は「A でない、かつ B でない」になる、という決まりです。"
  },
  {
   "word": "半開区間",
   "meaning": "始まりは含み、終わりは含まない範囲です。予約や時刻の計算でよく使います。"
  },
  {
   "word": "境界値",
   "meaning": "ちょうど境目の値です。ここでは「前の終わり＝次の始まり」の場合です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-02-0018",
 "exam": "B",
 "category": 2,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 reverseNumber は，正の整数 n を受け取り，10 進数で表したときの数字の並びを逆にした整数を返す。例えば，n が 1234 のとき 4321 を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: reverseNumber(整数型: n)\n  整数型: result ← 0\n  while (n ＞ 0)\n    result ← <span class=\"blank\"></span>\n    n ← n ÷ 10 の商\n  endwhile\n  return result</pre>",
 "figure": null,
 "choices": [
  "result ＋ (n mod 10)",
  "result ＋ (n mod 10) × 10",
  "result × 10 ＋ (n mod 10)",
  "(result ＋ (n mod 10)) × 10",
  "result × 10 ＋ (n ÷ 10 の商)"
 ],
 "answer": 2,
 "explanation": "<p>右端の数字を取り出し、今までの結果を左に1けたずらして、空いた所に入れます。「10倍して足す」が正解です。</p><p>電卓に数字を打つときを思い出してください。「4」のあとに「3」を押すと、43 になります。4 が左にずれて、3 が入りました。電卓の中でも、4×10＋3 という計算をしています。</p><table><tr><th>n</th><th>n mod 10</th><th>計算</th><th>result</th></tr><tr><td>1234</td><td>4</td><td>0 × 10 ＋ 4</td><td>4</td></tr><tr><td>123</td><td>3</td><td>4 × 10 ＋ 3</td><td>43</td></tr><tr><td>12</td><td>2</td><td>43 × 10 ＋ 2</td><td>432</td></tr><tr><td>1</td><td>1</td><td>432 × 10 ＋ 1</td><td>4321</td></tr></table><p>n が 0 になったら、取り出す数字がなくなったので終わりです。</p>",
 "wrongReasons": [
  "各けたの数字を足しているだけです。1234 では 4＋3＋2＋1＝10 になります。",
  "取り出した数字を、いつも十の位に足しています。1234 では 100 になります。",
  null,
  "最後に10倍が1回余分に掛かります。1234 では 43210 になります。",
  "余りではなく商を足しています。右端の数字を取り出すのは mod です。"
 ],
 "terms": [
  {
   "word": "mod 10",
   "meaning": "10で割った余りです。いちばん右の数字が取り出せます。"
  },
  {
   "word": "けたをずらす",
   "meaning": "10倍すると、数字が左に1けた動きます。2進数なら、2倍で1けた動きます。"
  },
  {
   "word": "回文数",
   "meaning": "逆から読んでも同じになる数です。この関数で調べられます。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
}
]);
