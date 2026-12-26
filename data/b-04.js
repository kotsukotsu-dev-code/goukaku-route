FE.addQuestions([
{
 "id": "B-04-0001",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>要素数が 1 以上で，昇順に整列済みの配列を基に，配列を特徴づける五つの値を返すプログラムである。</p><p>関数 summarize を summarize({0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1}) として呼び出すと，戻り値は <span class=\"blank\"></span> である。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型: findRank(実数型の配列: sortedData, 実数型: p)\n  整数型: i\n  i ← (p × (sortedDataの要素数 － 1)) の小数点以下を切り上げた値\n  return sortedData[i ＋ 1]\n\n○実数型の配列: summarize(実数型の配列: sortedData)\n  実数型の配列: rankData ← {}  /* 要素数0の配列 */\n  実数型の配列: p ← {0, 0.25, 0.5, 0.75, 1}\n  整数型: i\n  for (i を 1 から pの要素数 まで 1 ずつ増やす)\n    rankDataの末尾 に findRank(sortedData, p[i])の戻り値 を追加する\n  endfor\n  return rankData</pre>",
 "figure": null,
 "choices": [
  "{0.1, 0.3, 0.5, 0.7, 1}",
  "{0.1, 0.3, 0.5, 0.8, 1}",
  "{0.1, 0.3, 0.6, 0.7, 1}",
  "{0.1, 0.3, 0.6, 0.8, 1}",
  "{0.1, 0.4, 0.5, 0.7, 1}",
  "{0.1, 0.4, 0.5, 0.8, 1}",
  "{0.1, 0.4, 0.6, 0.7, 1}",
  "{0.1, 0.4, 0.6, 0.8, 1}"
 ],
 "answer": 7,
 "explanation": "<p>p の5つの値を、順番に式へ当てはめるだけで解けます。大事なのは「切り上げ」と「最後に1を足す」の2つです。</p><p>要素数は10なので、式は p × 9 になります。</p><table><tr><th>p</th><th>p × 9</th><th>切り上げた i</th><th>i ＋ 1</th><th>取り出す値</th></tr><tr><td>0</td><td>0</td><td>0</td><td>1番目</td><td>0.1</td></tr><tr><td>0.25</td><td>2.25</td><td>3</td><td>4番目</td><td>0.4</td></tr><tr><td>0.5</td><td>4.5</td><td>5</td><td>6番目</td><td>0.6</td></tr><tr><td>0.75</td><td>6.75</td><td>7</td><td>8番目</td><td>0.8</td></tr><tr><td>1</td><td>9</td><td>9</td><td>10番目</td><td>1</td></tr></table><p>この5つは、データを小さい順に並べたときの「最小、下から4分の1、真ん中、下から4分の3、最大」にあたります。データの散らばり方をつかむための値です。</p>",
 "wrongReasons": [
  "3か所とも、切り上げではなく切り捨てで計算した答えです。",
  "2番目と3番目を切り捨てで計算しています。2.25 は 3 に、4.5 は 5 に切り上げます。",
  "2番目と4番目を切り捨てで計算しています。2.25 は 3 に、6.75 は 7 に切り上げます。",
  "2番目だけ切り捨てています。2.25 を切り上げると 3 で、4番目の 0.4 を取り出します。",
  "3番目と4番目を切り捨てで計算しています。4.5 は 5 に、6.75 は 7 に切り上げます。",
  "3番目だけ切り捨てています。「真ん中だから 0.5」と考えると選びやすい答えです。4.5 は 5 に切り上げます。",
  "4番目だけ切り捨てています。6.75 を切り上げると 7 で、8番目の 0.8 を取り出します。",
  null
 ],
 "terms": [
  {
   "word": "四分位数",
   "meaning": "データを小さい順に並べ、4等分する位置の値です。"
  },
  {
   "word": "中央値",
   "meaning": "小さい順に並べたとき、真ん中に来る値です。極端な値の影響を受けにくい特徴があります。"
  },
  {
   "word": "箱ひげ図",
   "meaning": "最小値、四分位数、最大値を使って、データの散らばりを表す図です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問14"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0002",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 simRatio は，引数として与えられた要素数 1 以上の二つの文字型の配列 s1 と s2 を比較し，要素数が等しい場合は，配列の並びがどの程度似ているかの指標として，（要素番号が同じ要素の文字同士が一致する要素の組みの個数 ÷ s1の要素数）を実数型で返す。例えば，配列の全ての要素が一致する場合の戻り値は 1，いずれの要素も一致しない場合の戻り値は 0 である。</p><p>なお，二つの配列の要素数が等しくない場合は，－1 を返す。</p><p>関数 simRatio に与える s1，s2 及び戻り値の例を表に示す。プログラムでは，配列の領域外を参照してはならないものとする。</p><table><caption>表　関数 simRatio に与える s1，s2 及び戻り値の例</caption><tr><th>s1</th><th>s2</th><th>戻り値</th></tr><tr><td>{\"a\", \"p\", \"p\", \"l\", \"e\"}</td><td>{\"a\", \"p\", \"p\", \"l\", \"e\"}</td><td>1</td></tr><tr><td>{\"a\", \"p\", \"p\", \"l\", \"e\"}</td><td>{\"a\", \"p\", \"r\", \"i\", \"l\"}</td><td>0.4</td></tr><tr><td>{\"a\", \"p\", \"p\", \"l\", \"e\"}</td><td>{\"m\", \"e\", \"l\", \"o\", \"n\"}</td><td>0</td></tr><tr><td>{\"a\", \"p\", \"p\", \"l\", \"e\"}</td><td>{\"p\", \"e\", \"n\"}</td><td>－1</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">○実数型: simRatio(文字型の配列: s1, 文字型の配列: s2)\n  整数型: i, cnt ← 0\n  if (s1の要素数 ≠ s2の要素数)\n    return －1\n  endif\n  for (i を 1 から s1の要素数 まで 1 ずつ増やす)\n    if (<span class=\"blank\"></span>)\n      cnt ← cnt ＋ 1\n    endif\n  endfor\n  return cnt ÷ s1の要素数  /* 実数として計算する */</pre>",
 "figure": null,
 "choices": [
  "s1[i] ≠ s2[cnt]",
  "s1[i] ≠ s2[i]",
  "s1[i] ＝ s2[cnt]",
  "s1[i] ＝ s2[i]"
 ],
 "answer": 3,
 "explanation": "<p>「同じ番号の文字どうしが一致したら1つ数える」ので、s1[i] ＝ s2[i] です。</p><p>考えることは2つです。1つ目は、比べる場所。同じ番号どうしなので、両方とも [i] です。2つ目は、数える条件。「一致」なので ＝ です。</p><p>表の2つ目の例で確かめます。</p><table><tr><th>i</th><th>s1[i]</th><th>s2[i]</th><th>一致</th><th>cnt</th></tr><tr><td>1</td><td>a</td><td>a</td><td>○</td><td>1</td></tr><tr><td>2</td><td>p</td><td>p</td><td>○</td><td>2</td></tr><tr><td>3</td><td>p</td><td>r</td><td>×</td><td>2</td></tr><tr><td>4</td><td>l</td><td>i</td><td>×</td><td>2</td></tr><tr><td>5</td><td>e</td><td>l</td><td>×</td><td>2</td></tr></table><p>2 ÷ 5 ＝ 0.4。表の戻り値と同じになりました。</p>",
 "wrongReasons": [
  "違う文字を数えてしまううえに、番号も間違っています。cnt は最初 0 なので、s2[0] という存在しない場所を見に行ってしまいます。",
  "違う文字の数を数えてしまいます。全部同じなら 1 になるはずが、0 になります。",
  "一致を数える点は合っています。でも cnt は「数えた個数」で、場所の番号ではありません。最初は 0 なので、存在しない s2[0] を見てしまいます。",
  null
 ],
 "terms": [
  {
   "word": "カウンター変数",
   "meaning": "個数を数えるための変数です。ここでは cnt がそれで、最初は 0 にします。"
  },
  {
   "word": "配列の領域外参照",
   "meaning": "存在しない番号の要素を見に行くことです。エラーや誤動作の原因になります。"
  },
  {
   "word": "類似度",
   "meaning": "2つのデータがどのくらい似ているかを数字で表したものです。検索やAIでよく使います。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問12"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0003",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>三目並べにおいて自分が勝利する可能性が最も高い手を決定する。次の手順で，ゲームの状態遷移を木構造として表現し，根以外の各節の評価値を求める。その結果，根の子の中で最も評価値が高い手を，最も勝利する可能性が高い手とする。自分が選択した手を○で表し，相手が選択した手を×で表す。</p><p>〔手順〕</p><p>(1) 現在の盤面の状態を根とし，勝敗がつくか，引き分けとなるまでの考えられる全ての手を木構造で表現する。<br>(2) 葉の状態を次のように評価する。<br>　① 自分が勝ちの場合は 10<br>　② 自分が負けの場合は －10<br>　③ 引き分けの場合は 0<br>(3) 葉以外の節の評価値は，その節の全ての子の評価値を基に決定する。<br>　① 自分の手番の節である場合，子の評価値で最大の評価値を節の評価値とする。<br>　② 相手の手番の節である場合，子の評価値で最小の評価値を節の評価値とする。</p><p>ゲームが図の最上部にある根の状態のとき，自分が選択できる手は三つある。そのうち A が指す子の評価値は <span class=\"blank\">a</span> であり，B が指す子の評価値は <span class=\"blank\">b</span> である。</p>",
 "figure": "data/figures/tictactoe.svg",
 "choices": [
  "a：0，b：－10",
  "a：0，b：0",
  "a：10，b：－10",
  "a：10，b：0"
 ],
 "answer": 0,
 "explanation": "<p>相手は「自分にとっていちばん困る手」を選ぶと考えます。だから A の先は悪いほうの 0、B の先は悪いほうの －10 になります。</p><p>図のいちばん下から、上へ向かって数字を決めていきましょう。</p><table><tr><th>場所</th><th>その下にある評価値</th><th>だれの手番か</th><th>決まる値</th></tr><tr><td>A の左下の盤面</td><td>0（引き分け）</td><td>自分 → 最大</td><td>0</td></tr><tr><td>A の右下の盤面</td><td>10（勝ち）</td><td>自分 → 最大</td><td>10</td></tr><tr><td>A が指す盤面</td><td>0 と 10</td><td>相手 → 最小</td><td>0</td></tr><tr><td>B の左下の盤面</td><td>もう負けている</td><td>－</td><td>－10</td></tr><tr><td>B の右下の盤面</td><td>0（引き分け）</td><td>自分 → 最大</td><td>0</td></tr><tr><td>B が指す盤面</td><td>－10 と 0</td><td>相手 → 最小</td><td>－10</td></tr></table><p>A を選ぶと、相手は勝たせてくれず、引き分けに持ち込みます。B を選ぶと、相手に負かされます。</p><p>なお、真ん中の手はすぐに勝てて評価値が 10 なので、実際に選ぶべき手は真ん中です。</p>",
 "wrongReasons": [
  null,
  "b が違います。B の先には、相手が勝つ手（－10）があります。相手の番なので、それを選ばれてしまいます。",
  "a が違います。A の先では、相手の番なのに大きいほうの 10 を選んでいます。相手は 0 のほうを選びます。",
  "どちらも、相手の番なのに大きいほうを選んでいます。最大を取るのは、自分の番のときだけです。"
 ],
 "terms": [
  {
   "word": "ミニマックス法",
   "meaning": "自分は最大、相手は最小を選ぶと考えて、先の手を読む方法です。この問題がこれです。"
  },
  {
   "word": "木構造",
   "meaning": "1つの点から枝分かれしていくデータの形です。いちばん上を根、いちばん下を葉と呼びます。"
  },
  {
   "word": "評価値",
   "meaning": "その局面がどれくらい有利かを表す点数です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問15"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-04-0004",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。二つの <span class=\"blank\"></span> には，同じ答えが入る。ここで，配列の要素番号は 1 から始まる。</p><p>Unicode の符号位置を，UTF-8 の符号に変換するプログラムである。本問で数値の後ろに“(16)”と記載した場合は，その数値が 16 進数であることを表す。</p><p>Unicode の各文字には，符号位置と呼ばれる整数値が与えられている。UTF-8 は，Unicode の文字を符号化する方式の一つであり，符号位置が 800(16) 以上 FFFF(16) 以下の文字は，次のように 3 バイトの値に符号化する。</p><p>3 バイトの長さのビットパターンを 1110xxxx 10xxxxxx 10xxxxxx とする。ビットパターンの“x”の箇所に，符号位置を 2 進数で表した値を右詰めで格納し，余った“x”の箇所に，0 を格納する。この 3 バイトの値が UTF-8 の符号である。</p><p>例えば，ひらがなの“あ”の符号位置である 3042(16) を 2 進数で表すと 11000001000010 である。これを，上に示したビットパターンの“x”の箇所に右詰めで格納すると，1110xx11 10000001 10000010 となる。余った二つの“x”の箇所に 0 を格納すると，“あ”の UTF-8 の符号 11100011 10000001 10000010 が得られる。</p><p>関数 encode は，引数で渡された Unicode の符号位置を UTF-8 の符号に変換し，先頭から順に 1 バイトずつ要素に格納した整数型の配列を返す。encode には，引数として，800(16) 以上 FFFF(16) 以下の整数値だけが渡されるものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の配列: encode(整数型: codePoint)\n  /* utf8Bytesの初期値は，ビットパターンの“x”を全て0に置き換え，\n     8桁ごとに区切って，それぞれを2進数とみなしたときの値 */\n  整数型の配列: utf8Bytes ← {224, 128, 128}\n  整数型: cp ← codePoint\n  整数型: i\n  for (i を utf8Bytesの要素数 から 1 まで 1 ずつ減らす)\n    utf8Bytes[i] ← utf8Bytes[i] ＋ (cp ÷ <span class=\"blank\"></span> の余り)\n    cp ← cp ÷ <span class=\"blank\"></span> の商\n  endfor\n  return utf8Bytes</pre>",
 "figure": null,
 "choices": [
  "((4 － i) × 2)",
  "(2 の (4 － i)乗)",
  "(2 の i 乗)",
  "(i × 2)",
  "2",
  "6",
  "16",
  "64",
  "256"
 ],
 "answer": 7,
 "explanation": "<p>1つのバイトに入る“x”は6個です。6けた分の2進数を取り出すには、2 の 6 乗、つまり 64 で割ります。</p><p>10進数に置きかえると分かりやすいです。12345 を下から3けたずつ区切りたいなら、10 の 3 乗の 1000 で割りますよね。余りが下3けたの 345、商が残りの 12 です。2進数の6けたなら、2 の 6 乗の 64 です。</p><p>“あ”の 3042(16) は、10進数で 12354 です。</p><table><tr><th>i</th><th>cp</th><th>cp ÷ 64 の余り</th><th>utf8Bytes[i]</th><th>次の cp（商）</th></tr><tr><td>3</td><td>12354</td><td>2</td><td>128 ＋ 2 ＝ 130</td><td>193</td></tr><tr><td>2</td><td>193</td><td>1</td><td>128 ＋ 1 ＝ 129</td><td>3</td></tr><tr><td>1</td><td>3</td><td>3</td><td>224 ＋ 3 ＝ 227</td><td>0</td></tr></table><p>130 は2進数で 10000010、129 は 10000001、227 は 11100011 です。問題文の例とぴったり同じになりました。</p>",
 "wrongReasons": [
  "i によって割る数が 2、4、6 と変わります。区切るけた数がばらばらになり、正しく分けられません。",
  "i によって割る数が 2、4、8 と変わります。取り出すのは毎回6けたなので、割る数も毎回同じです。",
  "i によって割る数が 8、4、2 と変わります。毎回同じ 64 で割る必要があります。",
  "i によって割る数が 6、4、2 と変わります。「6」はけた数で、割る数ではありません。",
  "2 で割ると、2進数を1けたずつしか取り出せません。ここでは一度に6けた取り出します。",
  "“x” の個数の 6 で割っています。取り出したいけた数が 6 なので、割るのは 2 の 6 乗です。いちばん迷いやすい選択肢です。",
  "16 は 2 の 4 乗なので、4けたしか取り出せません。先頭のバイトの“x”が4個なので選びやすい答えです。",
  null,
  "256 は 2 の 8 乗で、8けた全部の分です。先頭の「10」の2けたは決まった印なので、使えるのは6けたです。"
 ],
 "terms": [
  {
   "word": "Unicode",
   "meaning": "世界中の文字に、1つずつ番号（符号位置）を付けた文字の一覧です。"
  },
  {
   "word": "UTF-8",
   "meaning": "Unicode の番号を、1〜4バイトの並びで表す方法です。英数字は1バイト、日本語は多くが3バイトです。"
  },
  {
   "word": "符号化",
   "meaning": "情報を、決まった規則で別の形に置きかえることです。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問16"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-04-0005",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>コサイン類似度は，二つのベクトルの向きの類似性を測る尺度である。関数 calcCosineSimilarity は，いずれも要素数が n (n ≧ 1) である実数型の配列 vector1 と vector2 を受け取り，二つの配列のコサイン類似度を返す。配列 vector1 が {a<sub>1</sub>, a<sub>2</sub>, …, a<sub>n</sub>}，配列 vector2 が {b<sub>1</sub>, b<sub>2</sub>, …, b<sub>n</sub>} のとき，コサイン類似度は次の数式で計算される。ここで，配列 vector1 と配列 vector2 のいずれも，全ての要素に 0 が格納されていることはないものとする。</p><table><tr><td>分子</td><td>a<sub>1</sub>b<sub>1</sub> ＋ a<sub>2</sub>b<sub>2</sub> ＋ … ＋ a<sub>n</sub>b<sub>n</sub></td></tr><tr><td>分母</td><td>√(a<sub>1</sub><sup>2</sup> ＋ a<sub>2</sub><sup>2</sup> ＋ … ＋ a<sub>n</sub><sup>2</sup>) × √(b<sub>1</sub><sup>2</sup> ＋ b<sub>2</sub><sup>2</sup> ＋ … ＋ b<sub>n</sub><sup>2</sup>)</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">○実数型: calcCosineSimilarity(実数型の配列: vector1,\n                             実数型の配列: vector2)\n  実数型: similarity, numerator, denominator, temp ← 0\n  整数型: i\n  numerator ← 0\n\n  for (i を 1 から vector1の要素数 まで 1 ずつ増やす)\n    numerator ← numerator ＋ <span class=\"blank\">a</span>\n  endfor\n\n  for (i を 1 から vector1の要素数 まで 1 ずつ増やす)\n    temp ← temp ＋ vector1[i]の2乗\n  endfor\n  denominator ← tempの正の平方根\n\n  temp ← 0\n  for (i を 1 から vector2の要素数 まで 1 ずつ増やす)\n    temp ← temp ＋ vector2[i]の2乗\n  endfor\n  denominator ← <span class=\"blank\">b</span>\n\n  similarity ← numerator ÷ denominator\n  return similarity</pre>",
 "figure": null,
 "choices": [
  "a：(vector1[i] × vector2[i])の正の平方根，b：denominator × (tempの正の平方根)",
  "a：(vector1[i] × vector2[i])の正の平方根，b：denominator ＋ (tempの正の平方根)",
  "a：(vector1[i] × vector2[i])の正の平方根，b：tempの正の平方根",
  "a：vector1[i] × vector2[i]，b：denominator × (tempの正の平方根)",
  "a：vector1[i] × vector2[i]，b：denominator ＋ (tempの正の平方根)",
  "a：vector1[i] × vector2[i]，b：tempの正の平方根",
  "a：vector1[i]の2乗，b：denominator × (tempの正の平方根)",
  "a：vector1[i]の2乗，b：denominator ＋ (tempの正の平方根)",
  "a：vector1[i]の2乗，b：tempの正の平方根"
 ],
 "answer": 3,
 "explanation": "<p>数式をそのままプログラムに写す問題です。分子は「同じ番号どうしを掛けて足す」、分母は「2つのルートを掛ける」なので、[[エ]]になります。</p><p>numerator は分子、denominator は分母という意味の英語です。名前の意味が分かると、数式のどこを計算しているかが見えてきます。</p><p>vector1 ＝ {3, 4}、vector2 ＝ {4, 3} で計算してみましょう。</p><table><tr><th>部分</th><th>計算</th><th>値</th></tr><tr><td>分子</td><td>3 × 4 ＋ 4 × 3</td><td>24</td></tr><tr><td>1つ目のルート</td><td>9 ＋ 16 ＝ 25 のルート</td><td>5</td></tr><tr><td>2つ目のルート</td><td>16 ＋ 9 ＝ 25 のルート</td><td>5</td></tr><tr><td>分母</td><td>5 × 5</td><td>25</td></tr><tr><td>コサイン類似度</td><td>24 ÷ 25</td><td>0.96</td></tr></table><p>1 に近いほど、2つの矢印が同じ方向を向いています。0.96 なので「かなり似ている」と読めます。</p>",
 "wrongReasons": [
  "a が違います。数式の分子にルートは付いていません。",
  "a も b も違います。分子にルートは付かず、分母は足し算ではなく掛け算です。",
  "a も b も違います。b だと、先に求めた vector1 のルートを上書きして捨ててしまいます。",
  null,
  "a は合っています。b は、2つのルートを足しています。例では 24 ÷ 10 ＝ 2.4 となり、最大でも 1 という決まりを超えます。",
  "a は合っています。b だと、1つ目のルートが消えます。例では 24 ÷ 5 ＝ 4.8 になってしまいます。",
  "a が違います。vector2 を1度も掛けていないので、2つを比べたことになりません。",
  "a も b も違います。分子に vector2 がなく、分母は足し算になっています。",
  "a も b も違います。分子に vector2 がなく、分母は1つ目のルートが消えています。"
 ],
 "terms": [
  {
   "word": "ベクトル",
   "meaning": "向きと大きさを持つ矢印です。数を並べた配列で表せます。"
  },
  {
   "word": "コサイン類似度",
   "meaning": "2つの矢印の向きがどれくらい似ているかを、－1〜1 で表す値です。文章どうしの近さを測るときなどに使います。"
  },
  {
   "word": "内積",
   "meaning": "同じ番号の要素どうしを掛けて、全部足した値です。この問題の分子がこれです。"
  }
 ],
 "sources": [
  "令和5年度 基本情報技術者試験 科目B 公開問題 問5"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-04-0006",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> ～ <span class=\"blank\">c</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>一度の注文で購入された商品のリストを，注文ごとに記録した注文データがある。表に，注文データの例を示す。</p><table><caption>表　注文データの例</caption><tr><th>注文番号</th><th>購入された商品のリスト</th></tr><tr><td>1</td><td>A, B, D</td></tr><tr><td>2</td><td>A, D</td></tr><tr><td>3</td><td>A</td></tr><tr><td>4</td><td>A, B, E</td></tr><tr><td>5</td><td>B</td></tr><tr><td>6</td><td>C, E</td></tr></table><p>注文データから，商品 x と商品 y とが同一の注文で購入されやすい傾向を示す関連度 L<sub>xy</sub> を，次の式で計算する。</p><p>L<sub>xy</sub> ＝ (M<sub>xy</sub> × 全注文数) ／ (K<sub>x</sub> × K<sub>y</sub>)</p><p>ここで，M<sub>xy</sub> は商品 x と商品 y とが同一の注文で購入された注文数，K<sub>x</sub> は商品 x が購入された注文数，K<sub>y</sub> は商品 y が購入された注文数を表す。表の例では，M<sub>AB</sub> が 2，全注文数が 6，K<sub>A</sub> が 4，K<sub>B</sub> が 3 であるので，商品 A と商品 B の関連度 L<sub>AB</sub> は，(2 × 6) ／ (4 × 3) ＝ 1.0 である。</p><p>手続 putRelatedItem は，大域変数 orders に格納された注文データを基に，引数で与えられた商品との関連度が最も大きい商品のうちの一つと，その関連度を出力する。プログラムでは，商品は文字列で表し，注文は購入された商品の配列，注文データは注文の配列で表している。注文データには 2 種類以上の商品が含まれるものとする。また，注文データにある商品以外の商品が，引数として与えられることはないものとする。</p><p>〔プログラム〕</p><pre class=\"code\">// 注文データ（ここでは表の例を与えている）\n大域: 文字列型配列の配列: orders ← {{\"A\", \"B\", \"D\"}, {\"A\", \"D\"}, {\"A\"},\n                                {\"A\", \"B\", \"E\"}, {\"B\"}, {\"C\", \"E\"}}\n\n○putRelatedItem(文字列型: item)\n  文字列型の配列: allItems ← ordersに含まれる文字列を\n                          重複なく辞書順に格納した配列\n  // 表の例では {\"A\", \"B\", \"C\", \"D\", \"E\"}\n  文字列型の配列: otherItems ← allItemsの複製から値がitemである\n                            要素を除いた配列\n  整数型: i, itemCount ← 0\n  整数型の配列: arrayK ← {otherItemsの要素数個の0}\n  整数型の配列: arrayM ← {otherItemsの要素数個の0}\n  実数型: valueL, maxL ← －∞\n  文字列型の配列: order\n  文字列型: relatedItem\n\n  for (orderにordersの要素を順に代入する)\n    if (orderのいずれかの要素の値がitemの値と等しい)\n      itemCountの値を1増やす\n    endif\n    for (iを1からotherItemsの要素数まで1ずつ増やす)\n      if (orderのいずれかの要素の値がotherItems[i]の値と等しい)\n        if (orderのいずれかの要素の値がitemの値と等しい)\n          <span class=\"blank\">a</span>の値を1増やす\n        endif\n        <span class=\"blank\">b</span>の値を1増やす\n      endif\n    endfor\n  endfor\n\n  for (iを1からotherItemsの要素数まで1ずつ増やす)\n    valueL ← (arrayM[i] × <span class=\"blank\">c</span>) ÷ (itemCount × arrayK[i])\n    /* 実数として計算する */\n    if (valueLがmaxLより大きい)\n      maxL ← valueL\n      relatedItem ← otherItems[i]\n    endif\n  endfor\n  relatedItemの値とmaxLの値をこの順にコンマ区切りで出力する</pre>",
 "figure": null,
 "choices": [
  "a：arrayK[i]，b：arrayM[i]，c：allItemsの要素数",
  "a：arrayK[i]，b：arrayM[i]，c：ordersの要素数",
  "a：arrayK[i]，b：arrayM[i]，c：otherItemsの要素数",
  "a：arrayM[i]，b：arrayK[i]，c：allItemsの要素数",
  "a：arrayM[i]，b：arrayK[i]，c：ordersの要素数",
  "a：arrayM[i]，b：arrayK[i]，c：otherItemsの要素数"
 ],
 "answer": 4,
 "explanation": "<p>a は「item と相手の商品が両方ある注文」のときだけ増えるので M、b は「相手の商品がある注文」で必ず増えるので K です。c は全注文数なので、orders の要素数です。</p><p>通販の「この商品を買った人は、こちらも買っています」を作るプログラムです。item が A のときの数を整理しましょう。</p><table><tr><th>相手</th><th>K（相手がある注文）</th><th>M（A と両方ある注文）</th><th>関連度 (M × 6) ÷ (4 × K)</th></tr><tr><td>B</td><td>3</td><td>2</td><td>12 ÷ 12 ＝ 1.0</td></tr><tr><td>C</td><td>1</td><td>0</td><td>0 ÷ 4 ＝ 0</td></tr><tr><td>D</td><td>2</td><td>2</td><td>12 ÷ 8 ＝ 1.5</td></tr><tr><td>E</td><td>2</td><td>1</td><td>6 ÷ 8 ＝ 0.75</td></tr></table><p>いちばん大きいのは D の 1.5 なので、「D, 1.5」と出力されます。A の注文は4件なので、itemCount は 4 です。</p><p>長い問題ですが、if が二重になっている所を読めば a と b が決まります。内側の if に入るには、両方の商品がそろっていないといけません。</p>",
 "wrongReasons": [
  "a と b が逆で、c も違います。allItems の要素数は商品の種類の数（5）です。",
  "a と b が逆です。c は合っています。両方そろったときだけ増えるのが M です。",
  "a と b が逆で、c も違います。otherItems の要素数は、相手の商品の種類の数（4）です。",
  "a と b は合っています。c は商品の種類の数（5）なので、全注文数の 6 と違います。A と B の関連度が 1.0 になりません。",
  null,
  "a と b は合っています。c は相手の商品の種類の数（4）です。式で使うのは全注文数です。"
 ],
 "terms": [
  {
   "word": "リフト値",
   "meaning": "一緒に買われやすさを表す値です。1 より大きいと、偶然より一緒に買われやすいと読みます。この問題の関連度がこれです。"
  },
  {
   "word": "アソシエーション分析",
   "meaning": "「A を買う人は B も買う」のような関係を、データから見つける方法です。バスケット分析とも言います。"
  },
  {
   "word": "レコメンド",
   "meaning": "関係の深い商品をおすすめとして見せる仕組みです。"
  }
 ],
 "sources": [
  "令和6年度 基本情報技術者試験 科目B 公開問題 問5"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0007",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>予防接種の病気 X に対する予防効果を調査するために集めたデータの集計結果を基に，病気 X にかかるかどうかが，予防接種の有無に影響されないと仮定した場合の人数を計算する。この人数を理論度数という。表 1 に集計結果の例を示し，表 2 に表 1 を基に計算した理論度数を示す。</p><p>関数 f は，引数 data で受け取った集計結果を基に計算した理論度数を返す。引数と戻り値は二次元配列で，その行が表の行，その列が表の列に対応する。</p><table><caption>表 1　集計結果の例（単位　人）</caption><tr><th></th><th>病気 X にかからなかった</th><th>病気 X にかかった</th></tr><tr><th>予防接種を受けた</th><td>82</td><td>6</td></tr><tr><th>予防接種を受けていない</th><td>58</td><td>8</td></tr></table><table><caption>表 2　表 1 を基に計算した理論度数（単位　人）</caption><tr><th></th><th>病気 X にかからなかった</th><th>病気 X にかかった</th></tr><tr><th>予防接種を受けた</th><td><span class=\"blank\">a</span></td><td>（表示していない）</td></tr><tr><th>予防接種を受けていない</th><td>（表示していない）</td><td><span class=\"blank\">b</span></td></tr></table><p>〔プログラム〕</p><pre class=\"code\">○実数型の二次元配列: f(実数型の二次元配列: data)\n  実数型: t ← dataの要素の和\n  整数型: row ← dataの行数\n  整数型: col ← dataの列数\n  実数型の二次元配列: result ← {row行col列の 未定義の値}\n  整数型: r, c\n  for (r を 1 から row まで 1 ずつ増やす)\n    for (c を 1 から col まで 1 ずつ増やす)\n      result[r, c] ← (dataの行番号rの要素の和) ×\n                     (dataの列番号cの要素の和) ÷ t\n    endfor\n  endfor\n  return result</pre>",
 "figure": null,
 "choices": [
  "a：44，b：33",
  "a：58，b：8",
  "a：70，b：7",
  "a：75，b：2",
  "a：80，b：6",
  "a：80，b：8",
  "a：82，b：6"
 ],
 "answer": 4,
 "explanation": "<p>プログラムの式「行の合計 × 列の合計 ÷ 全体の合計」に数を入れると、a は 80、b は 6 です。</p><p>まず合計を出しましょう。</p><table><tr><th></th><th>かからなかった</th><th>かかった</th><th>行の合計</th></tr><tr><td>受けた</td><td>82</td><td>6</td><td>88</td></tr><tr><td>受けていない</td><td>58</td><td>8</td><td>66</td></tr><tr><td>列の合計</td><td>140</td><td>14</td><td>154</td></tr></table><p>a（1行1列）＝ 88 × 140 ÷ 154 ＝ 12320 ÷ 154 ＝ 80<br>b（2行2列）＝ 66 × 14 ÷ 154 ＝ 924 ÷ 154 ＝ 6</p><p>意味も考えてみましょう。全体では 154 人中 140 人がかかっていません。予防接種が関係ないなら、受けた 88 人でも同じ割合になるはずです。それが 80 人です。</p><p>実際は 82 人なので、「予想より2人多く、かからなかった」と読めます。</p>",
 "wrongReasons": [
  "行の合計 88 と 66 を、列に関係なく半分に分けた数です。列の合計（140 と 14）の割合を使っていません。",
  "表 1 の2行目の数を、そのまま並べたものです。計算した理論度数ではありません。",
  "列の合計 140 と 14 を半分に分けた数です。行の人数（88 人と 66 人）の違いを使っていません。",
  "合計と合いません。a が 75 なら「受けてかかった人」は 88 － 75 ＝ 13 人です。かかった人は全部で 14 人なので、b は 1 になるはずです。",
  null,
  "a は合っています。b の 8 は、表 1 にある実際の人数です。",
  "b は合っています。a の 82 は、表 1 にある実際の人数です。"
 ],
 "terms": [
  {
   "word": "理論度数（期待度数）",
   "meaning": "2つのことに関係がないとしたら、何人になるはずかを計算した数です。"
  },
  {
   "word": "独立性の検定（カイ二乗検定）",
   "meaning": "実際の人数と理論度数のずれを調べ、2つに関係があるかを判断する方法です。"
  },
  {
   "word": "クロス集計",
   "meaning": "2つの項目を縦と横に並べて、件数を数えた表です。表 1 がこれです。"
  }
 ],
 "sources": [
  "令和7年度 基本情報技術者試験 科目B 公開問題 問5"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-04-0008",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>一つの要素だけが 1 で他の要素が 0 であるような整数型の配列による表現を，本問では One-Hot 表現という。関数 oneHotEncoding は，図のように，色の名前が格納されている要素数 1 以上の文字列型の配列を引数として受け取り，配列に含まれる色の名前（図の例では 3 種類）に基づいて，各要素を One-Hot 表現に変換し，整数型配列の配列に格納して返す。関数 oneHotEncoding における変換の例を図に示す。</p><table><caption>図　関数 oneHotEncoding における変換の例</caption><tr><th>引数の例</th><td>{\"Red\", \"Green\", \"Blue\", \"Red\"}</td></tr><tr><th>\"Red\" の One-Hot 表現</th><td>{1, 0, 0}</td></tr><tr><th>\"Green\" の One-Hot 表現</th><td>{0, 1, 0}</td></tr><tr><th>\"Blue\" の One-Hot 表現</th><td>{0, 0, 1}</td></tr><tr><th>引数の例に対応する戻り値</th><td>{{1, 0, 0}, {0, 1, 0}, {0, 0, 1}, {1, 0, 0}}</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">○整数型配列の配列: oneHotEncoding(文字列型の配列: colors)\n  整数型: i, j, k\n  文字列型の配列: colorVector ← {}  // 要素数0の配列\n  整数型の配列: tempVector\n  整数型配列の配列: oneHotVector ← {}  // 要素数0の配列\n\n  /* 名前一覧の作成 */\n  for (i を 1 から colorsの要素数 まで 1 ずつ増やす)\n    if (colorVector の要素のいずれにも colors[i]の値 が格納されていない)\n      colorVectorの末尾 に <span class=\"blank\">a</span> を追加する\n    endif\n  endfor\n\n  /* One-Hot表現への変換 */\n  for (j を 1 から colorsの要素数 まで 1 ずつ増やす)\n    tempVector ← {}  // 要素数0の配列\n    for (k を 1 から colorVectorの要素数 まで 1 ずつ増やす)\n      if (<span class=\"blank\">b</span>)\n        tempVectorの末尾 に 1 を追加する\n      else\n        tempVectorの末尾 に 0 を追加する\n      endif\n    endfor\n    oneHotVectorの末尾 に tempVector を追加する\n  endfor\n  return oneHotVector</pre>",
 "figure": null,
 "choices": [
  "a：colors[i]の値，b：colors の要素のいずれかに colorVector[k]の値 が格納されている",
  "a：colors[i]の値，b：colors[j] が colorVector[k] と等しい",
  "a：未定義の値，b：colors の要素のいずれかに colorVector[k]の値 が格納されている",
  "a：未定義の値，b：colors[j] が colorVector[k] と等しい"
 ],
 "answer": 1,
 "explanation": "<p>前半で「出てきた色の一覧」を作り、後半で「一覧の何番目の色か」に 1 を付けます。一覧に入れるのは色の名前なので a は colors[i]の値、1 を付けるのは同じ色のときなので b は「等しい」です。</p><p>アンケートの「当てはまるものに1つだけ○」と同じです。Red の人は、Red の欄だけに○（1）が付きます。</p><p>前半で colorVector は {\"Red\", \"Green\", \"Blue\"} になります。4番目の Red はもう一覧にあるので、追加されません。</p><table><tr><th>j</th><th>colors[j]</th><th>Red と同じ？</th><th>Green と同じ？</th><th>Blue と同じ？</th><th>tempVector</th></tr><tr><td>1</td><td>Red</td><td>1</td><td>0</td><td>0</td><td>{1, 0, 0}</td></tr><tr><td>2</td><td>Green</td><td>0</td><td>1</td><td>0</td><td>{0, 1, 0}</td></tr><tr><td>3</td><td>Blue</td><td>0</td><td>0</td><td>1</td><td>{0, 0, 1}</td></tr><tr><td>4</td><td>Red</td><td>1</td><td>0</td><td>0</td><td>{1, 0, 0}</td></tr></table>",
 "wrongReasons": [
  "a は合っています。b だと、一覧の色はすべて colors から作ったものなので、いつも当てはまります。全部が {1, 1, 1} になってしまいます。",
  null,
  "a も b も違います。一覧に色の名前が入らないので、比べる相手がいません。",
  "b は合っています。a が未定義の値だと、一覧に色の名前が入りません。同じ色が見つからず、全部 0 になります。"
 ],
 "terms": [
  {
   "word": "One-Hot 表現",
   "meaning": "1つだけを 1、残りを 0 にして、種類を表す方法です。"
  },
  {
   "word": "カテゴリデータ",
   "meaning": "色や血液型のように、大小ではなく種類を表すデータです。"
  },
  {
   "word": "特徴量",
   "meaning": "機械学習で、判断の手がかりとして使う数値です。言葉のデータは、One-Hot 表現などで数値に直してから使います。"
  }
 ],
 "sources": [
  "令和8年度 基本情報技術者試験 科目B 公開問題 問5"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0009",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\">a</span> ～ <span class=\"blank\">c</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>要素の多くが 0 の行列を疎行列という。次のプログラムは，二次元配列に格納された行列のデータ量を削減するために，疎行列の格納に適したデータ構造に変換する。</p><p>関数 transformSparseMatrix は，引数 matrix で二次元配列として与えられた行列を，整数型配列の配列に変換して返す。関数 transformSparseMatrix を transformSparseMatrix({{3, 0, 0, 0, 0}, {0, 2, 2, 0, 0}, {0, 0, 0, 1, 3}, {0, 0, 0, 2, 0}, {0, 0, 0, 0, 1}}) として呼び出したときの戻り値は，{{ <span class=\"blank\">a</span> }, { <span class=\"blank\">b</span> }, { <span class=\"blank\">c</span> }} である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型配列の配列: transformSparseMatrix(整数型の二次元配列: matrix)\n  整数型: i, j\n  整数型配列の配列: sparseMatrix\n  sparseMatrix ← {{}, {}, {}}  /* 要素数0の配列を三つ要素にもつ配列 */\n  for (i を 1 から matrixの行数 まで 1 ずつ増やす)\n    for (j を 1 から matrixの列数 まで 1 ずつ増やす)\n      if (matrix[i, j] が 0 でない)\n        sparseMatrix[1]の末尾 に iの値 を追加する\n        sparseMatrix[2]の末尾 に jの値 を追加する\n        sparseMatrix[3]の末尾 に matrix[i, j]の値 を追加する\n      endif\n    endfor\n  endfor\n  return sparseMatrix</pre>",
 "figure": null,
 "choices": [
  "a：1, 2, 2, 3, 3, 4, 5<br>b：1, 2, 3, 4, 5, 4, 5<br>c：3, 2, 2, 1, 2, 3, 1",
  "a：1, 2, 2, 3, 3, 4, 5<br>b：1, 2, 3, 4, 5, 4, 5<br>c：3, 2, 2, 1, 3, 2, 1",
  "a：1, 2, 3, 4, 5, 4, 5<br>b：1, 2, 2, 3, 3, 4, 5<br>c：3, 2, 2, 1, 2, 3, 1",
  "a：1, 2, 3, 4, 5, 4, 5<br>b：1, 2, 2, 3, 3, 4, 5<br>c：3, 2, 2, 1, 3, 2, 1"
 ],
 "answer": 1,
 "explanation": "<p>0 でない所だけを「行・列・値」の3つのメモに書き出すプログラムです。a は行番号、b は列番号、c は値の並びになります。</p><p>広い駐車場で、車が止まっている所だけを「2列目の3番、赤い車」とメモするようなものです。空いている場所は書かないので、メモが短くて済みます。</p><p>行列を表にして、0 でない所を左上から順に拾いましょう。</p><table><tr><th>順番</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr><tr><td>行 i（a）</td><td>1</td><td>2</td><td>2</td><td>3</td><td>3</td><td>4</td><td>5</td></tr><tr><td>列 j（b）</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>4</td><td>5</td></tr><tr><td>値（c）</td><td>3</td><td>2</td><td>2</td><td>1</td><td>3</td><td>2</td><td>1</td></tr></table><p>行は上から順に進むので、a は必ず小さい順に並びます。a が「1, 2, 3, 4, 5, 4, 5」の選択肢は、それだけで外せます。</p>",
 "wrongReasons": [
  "a と b は合っています。c の5番目と6番目が逆です。5番目は3行5列の 3、6番目は4行4列の 2 です。",
  null,
  "a と b が逆です。行番号を先に入れるので、sparseMatrix[1] が行になります。c の順番も違います。",
  "c は合っています。a と b が逆です。1つ目に入れるのは、列の j ではなく行の i です。"
 ],
 "terms": [
  {
   "word": "疎行列",
   "meaning": "ほとんどの要素が 0 の行列です。"
  },
  {
   "word": "COO 形式（座標形式）",
   "meaning": "0 でない所の行・列・値だけを並べて覚える方法です。この問題がこれです。"
  },
  {
   "word": "データ圧縮",
   "meaning": "情報をなるべく減らさずに、データの量を小さくすることです。"
  }
 ],
 "sources": [
  "基本情報技術者試験 科目B サンプル問題（2022年4月公開） 問4"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0010",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>任意の異なる 2 文字を c1，c2 とするとき，英単語群に含まれる英単語において，c1 の次に c2 が出現する割合を求めるプログラムである。英単語は，英小文字だけから成る。英単語の末尾の文字が c1 である場合，その箇所は割合の計算に含めない。例えば，図に示す 4 語の英単語“importance”，“inflation”，“information”，“innovation”から成る英単語群において，c1 を“n”，c2 を“f”とする。英単語の末尾の文字以外に“n”は五つあり，そのうち次の文字が“f”であるものは二つである。したがって，求める割合は，2 ÷ 5 ＝ 0.4 である。c1 と c2 の並びが一度も出現しない場合，c1 の出現回数によらず割合を 0 と定義する。</p><table><caption>図　4 語から成る英単語群の例</caption><tr><th>英単語</th><th>末尾以外の n の次の文字</th><th>割合の計算に含めない n</th></tr><tr><td>importance</td><td>c</td><td></td></tr><tr><td>inflation</td><td>f</td><td>末尾の n</td></tr><tr><td>information</td><td>f</td><td>末尾の n</td></tr><tr><td>innovation</td><td>n，o</td><td>末尾の n</td></tr></table><p>プログラムにおいて，英単語群は Words 型の大域変数 words に格納されている。クラス Words のメソッドの説明を，表に示す。本問において，文字列に対する演算子“＋”は，文字列の連結を表す。また，整数に対する演算子“÷”は，実数として計算する。</p><table><caption>表　クラス Words のメソッドの説明</caption><tr><th>メソッド</th><th>戻り値</th><th>説明</th></tr><tr><td>freq(文字列型: str)</td><td>整数型</td><td>英単語群中の文字列 str の出現回数を返す。</td></tr><tr><td>freqE(文字列型: str)</td><td>整数型</td><td>英単語群の中で，文字列 str で終わる英単語の数を返す。</td></tr></table><p>〔プログラム〕</p><pre class=\"code\">大域: Words: words  /* 英単語群が格納されている */\n\n/* c1の次にc2が出現する割合を返す */\n○実数型: prob(文字型: c1, 文字型: c2)\n  文字列型: s1 ← c1の1文字だけから成る文字列\n  文字列型: s2 ← c2の1文字だけから成る文字列\n  if (words.freq(s1 ＋ s2) が 0 より大きい)\n    return <span class=\"blank\"></span>\n  else\n    return 0\n  endif</pre>",
 "figure": null,
 "choices": [
  "(words.freq(s1) － words.freqE(s1)) ÷ words.freq(s1 ＋ s2)",
  "(words.freq(s2) － words.freqE(s2)) ÷ words.freq(s1 ＋ s2)",
  "words.freq(s1 ＋ s2) ÷ (words.freq(s1) － words.freqE(s1))",
  "words.freq(s1 ＋ s2) ÷ (words.freq(s2) － words.freqE(s2))"
 ],
 "answer": 2,
 "explanation": "<p>求めるのは「c1 のうち、次が c2 だったものの割合」です。分子は並び“c1c2”の回数、分母は「末尾を除いた c1 の回数」です。</p><p>問題文の例（c1 が n、c2 が f）で数えてみましょう。</p><table><tr><th>部分</th><th>意味</th><th>値</th></tr><tr><td>words.freq(“nf”)</td><td>n の次が f だった回数</td><td>2</td></tr><tr><td>words.freq(“n”)</td><td>n の回数（全部）</td><td>8</td></tr><tr><td>words.freqE(“n”)</td><td>n で終わる英単語の数</td><td>3</td></tr><tr><td>8 － 3</td><td>次の文字がある n の回数</td><td>5</td></tr><tr><td>2 ÷ 5</td><td>求める割合</td><td>0.4</td></tr></table><p>末尾の n には「次の文字」がないので、数から外します。</p><p>割合は「ほしいもの ÷ 全体」です。答えは必ず 0〜1 になります。例の 0.4 に合うかどうかで選択肢を確かめると確実です。</p>",
 "wrongReasons": [
  "分子と分母が逆です。例では 5 ÷ 2 ＝ 2.5 となり、割合なのに 1 を超えてしまいます。",
  "分子と分母が逆で、そのうえ c2 のほうを数えています。例では 2 ÷ 2 ＝ 1.0 になります。",
  null,
  "分母が違います。c2（f）の回数で割っています。例では 2 ÷ 2 ＝ 1.0 となり、0.4 になりません。「c1 の次に」なので、基準になるのは c1 です。"
 ],
 "terms": [
  {
   "word": "条件付き確率",
   "meaning": "あることが起きたときに、別のことが起きる割合です。ここでは「n が出たとき、次が f になる割合」です。"
  },
  {
   "word": "N-gram",
   "meaning": "文章を、連続する N 文字（または N 語）ずつに区切って調べる方法です。"
  },
  {
   "word": "自然言語処理",
   "meaning": "人が使う言葉を、コンピュータで扱う技術です。次に来る文字や言葉の予測もその1つです。"
  }
 ],
 "sources": [
  "基本情報技術者試験 科目B サンプル問題（2022年4月公開） 問5"
 ],
 "modified": true,
 "similarGroup": null
},
{
 "id": "B-04-0011",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>迷惑メールを判定する AI の性能を評価する。関数 evaluate は，実際の分類 actual と，AI の判定 predicted を受け取り，適合率と再現率をこの順に格納した配列を返す。どちらの配列も要素数は同じで，値は迷惑メールなら 1，そうでなければ 0 である。</p><p>適合率は，AI が迷惑メールと判定したもののうち，実際に迷惑メールだったものの割合である。再現率は，実際の迷惑メールのうち，AI が迷惑メールと判定できたものの割合である。計算の途中で 0 による除算は発生しないものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型の配列: evaluate(整数型の配列: actual, 整数型の配列: predicted)\n  整数型: i, tp, fp, fn\n  tp ← 0\n  fp ← 0\n  fn ← 0\n  for (i を 1 から actualの要素数 まで 1 ずつ増やす)\n    if (predicted[i] が 1 と等しい)\n      if (actual[i] が 1 と等しい)\n        tp ← tp ＋ 1\n      else\n        fp ← fp ＋ 1\n      endif\n    elseif (<span class=\"blank\">a</span>)\n      fn ← fn ＋ 1\n    endif\n  endfor\n  return {tp ÷ (tp ＋ fp), <span class=\"blank\">b</span>}   // 実数として計算する</pre>",
 "figure": null,
 "choices": [
  "a：actual[i] が 0 と等しい，b：tp ÷ (tp ＋ fn)",
  "a：actual[i] が 0 と等しい，b：fn ÷ (tp ＋ fn)",
  "a：actual[i] が 1 と等しい，b：tp ÷ (tp ＋ fn)",
  "a：actual[i] が 1 と等しい，b：fn ÷ (tp ＋ fn)",
  "a：actual[i] が 1 と等しい，b：tp ÷ (fp ＋ fn)"
 ],
 "answer": 2,
 "explanation": "<p>fn は「本当は迷惑メールなのに、見逃した数」です。再現率は「見つけた数 ÷ 本物の全部」なので、[[ウ]]になります。</p><p>魚とりの網で考えてみましょう。</p><table><tr><th>変数</th><th>意味</th><th>網なら</th></tr><tr><td>tp</td><td>迷惑メールを、正しく迷惑メールと判定</td><td>網に入った魚</td></tr><tr><td>fp</td><td>普通のメールを、間違えて迷惑メールと判定</td><td>網に入ったごみ</td></tr><tr><td>fn</td><td>迷惑メールを、見逃した</td><td>逃げた魚</td></tr></table><p>適合率 ＝ 網の中で魚の割合 ＝ tp ÷（tp ＋ fp）<br>再現率 ＝ 池の魚のうち捕れた割合 ＝ tp ÷（tp ＋ fn）</p><p>elseif に来るのは predicted[i] が 0 のとき、つまり「迷惑メールではない」と判定したときです。その中で、実際は 1 だったものを数えます。</p>",
 "wrongReasons": [
  "a が違います。これでは「普通のメールを、正しく普通と判定した数」を数えてしまいます。",
  "a も b も違います。数える相手も、割合の分子も合っていません。",
  null,
  "b が違います。分子が fn なので「見逃した割合」になっています。1 から再現率を引いた値です。",
  "b が違います。分母が「間違えた数の合計」になっています。本物の迷惑メールの数は tp ＋ fn です。"
 ],
 "terms": [
  {
   "word": "適合率（Precision）",
   "meaning": "「迷惑だ」と言ったもののうち、当たっていた割合です。"
  },
  {
   "word": "再現率（Recall）",
   "meaning": "本物の迷惑メールのうち、見つけられた割合です。"
  },
  {
   "word": "混同行列",
   "meaning": "予測と実際の組合せを、4つのマスに分けて数えた表です。"
  },
  {
   "word": "F 値",
   "meaning": "適合率と再現率を1つにまとめた指標です。両方が高いほど高くなります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0012",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 movingAverage は，実数型の配列 data について，連続する k 個の要素の平均を先頭から順に求め，配列にして返す。例えば，data が {1.0, 2.0, 6.0, 4.0}，k が 2 のとき，戻り値は {1.5, 4.0, 5.0} である。k は 1 以上で，data の要素数以下とする。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型の配列: movingAverage(実数型の配列: data, 整数型: k)\n  実数型の配列: result ← {}   // 要素数0の配列\n  実数型: sum ← 0\n  整数型: i\n  for (i を 1 から k まで 1 ずつ増やす)\n    sum ← sum ＋ data[i]\n  endfor\n  resultの末尾 に sum ÷ k の結果を追加する\n  for (i を k ＋ 1 から dataの要素数 まで 1 ずつ増やす)\n    sum ← <span class=\"blank\"></span>\n    resultの末尾 に sum ÷ k の結果を追加する\n  endfor\n  return result</pre>",
 "figure": null,
 "choices": [
  "sum ＋ data[i]",
  "sum ＋ data[i] － data[i － 1]",
  "sum ＋ data[i] － data[i － k]",
  "sum ＋ data[i] － data[i － k ＋ 1]",
  "sum ＋ data[i] － data[k]",
  "sum － data[i] ＋ data[i － k]"
 ],
 "answer": 2,
 "explanation": "<p>窓を1つ右へずらすと、右から1つ入り、左から1つ出ていきます。出ていくのは k 個前の data[i － k] なので、[[ウ]]です。</p><p>電車の窓から景色を見るのに似ています。進むと、新しい景色が入り、古い景色が消えます。</p><p>data ＝ {1, 2, 6, 4}、k ＝ 2 で追ってみましょう。</p><table><tr><th>i</th><th>入る data[i]</th><th>出る data[i － 2]</th><th>sum</th><th>平均</th></tr><tr><td>始め</td><td></td><td></td><td>1 ＋ 2 ＝ 3</td><td>1.5</td></tr><tr><td>3</td><td>6</td><td>1</td><td>3 ＋ 6 － 1 ＝ 8</td><td>4.0</td></tr><tr><td>4</td><td>4</td><td>2</td><td>8 ＋ 4 － 2 ＝ 10</td><td>5.0</td></tr></table><p>毎回 k 個を足し直さなくてよいので、k が大きいほど得をします。</p>",
 "wrongReasons": [
  "古い値を引いていません。sum がどんどん増えて、平均ではなくなります。",
  "1つ前の値を引いています。k が 1 のときだけ、偶然正しくなります。",
  null,
  "1つずれています。まだ窓の中に残る値を引いてしまいます。i － k と i － k ＋ 1 で迷ったら、i ＝ k ＋ 1 を入れて、出ていくのが data[1] になるかを確かめましょう。",
  "いつも同じ data[k] を引いています。出ていく値は、毎回変わります。",
  "足すものと引くものが逆です。"
 ],
 "terms": [
  {
   "word": "移動平均",
   "meaning": "決まった個数の平均を、1つずつずらしながら求めたものです。細かい上下をならして、傾向を見やすくします。"
  },
  {
   "word": "時系列データ",
   "meaning": "気温や株価のように、時間の順に並んだデータです。"
  },
  {
   "word": "差分更新",
   "meaning": "全部を計算し直さず、変わった分だけを足し引きする工夫です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0013",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>k 近傍法は，分類したいデータに近い順に k 個の訓練データを選び，その多数決で分類する方法である。平面上の点を A 又は B に分類する。訓練データは表のとおりである。</p><table><caption>訓練データ</caption><tr><th>番号</th><th>x</th><th>y</th><th>分類</th></tr><tr><td>1</td><td>1</td><td>1</td><td>A</td></tr><tr><td>2</td><td>2</td><td>1</td><td>A</td></tr><tr><td>3</td><td>3</td><td>3</td><td>B</td></tr><tr><td>4</td><td>4</td><td>3</td><td>B</td></tr><tr><td>5</td><td>5</td><td>4</td><td>B</td></tr></table><p>関数 classify は，点 (px, py) と k を受け取り，分類を返す。点 (2, 2) について，classify(2, 2, 3) の戻り値は <span class=\"blank\">a</span>，classify(2, 2, 5) の戻り値は <span class=\"blank\">b</span> である。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 整数型の配列: xs ← {1, 2, 3, 4, 5}\n大域: 整数型の配列: ys ← {1, 1, 3, 3, 4}\n大域: 文字型の配列: labels ← {\"A\", \"A\", \"B\", \"B\", \"B\"}\n\n○文字型: classify(整数型: px, 整数型: py, 整数型: k)\n  整数型の配列: d ← {}   // 要素数 0 の配列\n  整数型: i, dx, dy, countA ← 0, countB ← 0\n  for (i を 1 から xsの要素数 まで 1 ずつ増やす)\n    dx ← xs[i] － px\n    dy ← ys[i] － py\n    dの末尾 に (dx × dx ＋ dy × dy) を追加する\n  endfor\n  for (i に，d の値が小さい方から k 個の要素番号を順に代入する)\n    if (labels[i] が \"A\" と等しい)\n      countA ← countA ＋ 1\n    else\n      countB ← countB ＋ 1\n    endif\n  endfor\n  if (countA ＞ countB)\n    return \"A\"\n  else\n    return \"B\"\n  endif</pre>",
 "figure": null,
 "choices": [
  "a：\"A\"，b：\"A\"",
  "a：\"B\"，b：\"A\"",
  "a：\"A\"，b：\"B\"",
  "a：\"B\"，b：\"B\""
 ],
 "answer": 2,
 "explanation": "<p>点 (2, 2) から近い3つは A、A、B なので、答えは A です。5つ全部だと A が2つ、B が3つなので B に変わります。</p><p>引っ越した先で「この辺りの人は、朝はパン派？ごはん派？」と、近所の人に聞くのと同じです。3軒に聞くか、町中に聞くかで、答えが変わることがあります。</p><p>プログラムは、距離の2乗を計算しています。大小を比べるだけなら、平方根を取らなくても順番は変わりません。</p><table><tr><th>番号</th><th>計算</th><th>距離の2乗</th><th>分類</th><th>近い順</th></tr><tr><td>1</td><td>(－1)² ＋ (－1)²</td><td>2</td><td>A</td><td>2</td></tr><tr><td>2</td><td>0² ＋ (－1)²</td><td>1</td><td>A</td><td>1</td></tr><tr><td>3</td><td>1² ＋ 1²</td><td>2</td><td>B</td><td>2</td></tr><tr><td>4</td><td>2² ＋ 1²</td><td>5</td><td>B</td><td>4</td></tr><tr><td>5</td><td>3² ＋ 2²</td><td>13</td><td>B</td><td>5</td></tr></table><p>k が大きいほど広く意見を聞けますが、遠くの関係の薄いデータまで入ってきます。ちょうどよい k を探すことが大切です。</p>",
 "wrongReasons": [
  "k が 5 のときは、全部のデータで多数決をします。B のほうが多いので、結果は B です。",
  "2つの答えが入れ替わっています。近い3つと、全部の5つで、それぞれ数えてみましょう。",
  null,
  "k が 3 のとき、近い3つのうち2つは A です。"
 ],
 "terms": [
  {
   "word": "k近傍法",
   "meaning": "近くにある k 個のデータの多数決で、分類を決める方法です。"
  },
  {
   "word": "多数決と奇数",
   "meaning": "2種類に分けるときは、k を奇数にすると同点になりません。"
  },
  {
   "word": "ユークリッド距離",
   "meaning": "2点を結ぶ直線の長さです。縦と横の差の2乗を足して、平方根を取ります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0014",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>勾配降下法は，関数の傾きを使って，値を少しずつ動かしながら最小となる位置を探す方法である。関数 descent は，(x － 3)<sup>2</sup> が最小になる x を探す。この関数の x における傾きは，2 × (x － 3) である。</p><p>descent(0.0, 0.25, 3) の戻り値は <span class=\"blank\"></span> である。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型: descent(実数型: x, 実数型: rate, 整数型: n)\n  整数型: i\n  実数型: grad\n  for (i を 1 から n まで 1 ずつ増やす)\n    grad ← 2 × (x － 3)\n    x ← x － rate × grad\n  endfor\n  return x</pre>",
 "figure": null,
 "choices": [
  "1.5",
  "2.25",
  "3.0",
  "2.625",
  "4.5"
 ],
 "answer": 3,
 "explanation": "<p>3回動かすと、0 → 1.5 → 2.25 → 2.625 と進みます。毎回、残りの距離の半分ずつ、3 に近づいています。</p><p>霧の中で、谷底を目指して歩く場面を想像してください。先は見えませんが、足元の傾きは分かります。下っている向きに一歩進み、また傾きを確かめます。急な所では大きく、底に近づくと小さく進みます。</p><table><tr><th>回</th><th>動く前の x</th><th>grad ＝ 2×(x－3)</th><th>x － 0.25 × grad</th></tr><tr><td>1</td><td>0</td><td>－6</td><td>0 ＋ 1.5 ＝ 1.5</td></tr><tr><td>2</td><td>1.5</td><td>－3</td><td>1.5 ＋ 0.75 ＝ 2.25</td></tr><tr><td>3</td><td>2.25</td><td>－1.5</td><td>2.25 ＋ 0.375 ＝ 2.625</td></tr></table><p>AIの学習も同じです。予測の外れ具合（誤差）を谷と考えて、誤差が小さくなる向きに、少しずつパラメータを動かしています。</p>",
 "wrongReasons": [
  "1回だけ動かしたときの値です。3回くり返します。",
  "2回動かしたときの値です。もう1回くり返します。",
  "最小になる位置そのものです。近づいていきますが、3回ではまだ届きません。",
  null,
  "grad を最初の値（－6）のまま変えずに、3回動かした値です。傾きは毎回計算し直します。"
 ],
 "terms": [
  {
   "word": "勾配降下法",
   "meaning": "傾きを見て、値が小さくなる向きに少しずつ動かす方法です。"
  },
  {
   "word": "学習率",
   "meaning": "1回に動かす大きさを決める値です。ここでは rate です。大き過ぎると、谷を飛び越えてしまいます。"
  },
  {
   "word": "損失関数",
   "meaning": "予測と正解のずれの大きさを表す関数です。これを小さくするのが学習です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0015",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 normalize は，実数型の配列 data を受け取り，最小値が 0，最大値が 1 になるように各要素を変換した配列を返す。例えば，data が {10.0, 20.0, 50.0} のとき，{0.0, 0.25, 1.0} を返す。dataの要素数は 2 以上であり，全ての要素が同じ値であることはないものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型の配列: normalize(実数型の配列: data)\n  実数型の配列: result ← {}   // 要素数 0 の配列\n  実数型: minVal ← dataの最小値\n  実数型: maxVal ← dataの最大値\n  整数型: i\n  for (i を 1 から dataの要素数 まで 1 ずつ増やす)\n    resultの末尾 に <span class=\"blank\"></span> を追加する\n  endfor\n  return result</pre>",
 "figure": null,
 "choices": [
  "data[i] ÷ maxVal",
  "(data[i] － minVal) ÷ (maxVal － minVal)",
  "(data[i] － minVal) ÷ maxVal",
  "(maxVal － data[i]) ÷ (maxVal － minVal)",
  "(data[i] － maxVal) ÷ (maxVal － minVal)"
 ],
 "answer": 1,
 "explanation": "<p>「最小値からどれだけ離れているか」を「全体の幅」で割ります。すると、必ず 0 から 1 の間に収まります。</p><p>10点から50点までのテストで考えましょう。幅は40点です。20点の人は、最低点より10点上です。10÷40＝0.25 なので、「下から4分の1の所」にいます。</p><table><tr><th>data[i]</th><th>data[i] － 10</th><th>÷ 40</th></tr><tr><td>10</td><td>0</td><td>0.0</td></tr><tr><td>20</td><td>10</td><td>0.25</td></tr><tr><td>50</td><td>40</td><td>1.0</td></tr></table><p>なぜ必要なのでしょうか。年齢（0〜100）と年収（0〜1,000万）を並べて距離を計算すると、数字の大きい年収だけで結果が決まってしまいます。同じ幅にそろえると、公平に比べられます。</p><p>選ぶときは、最小値と最大値を式に入れてみるのが近道です。0 と 1 になれば正解です。</p>",
 "wrongReasons": [
  "最大値は 1 になりますが、最小値が 0 になりません。例では {0.2, 0.4, 1.0} になります。",
  null,
  "最小値は 0 になりますが、最大値が 1 になりません。例では {0.0, 0.2, 0.8} になります。",
  "大小が逆になります。例では {1.0, 0.75, 0.0} になります。",
  "最大値が 0、最小値が －1 になります。例では {－1.0, －0.75, 0.0} です。"
 ],
 "terms": [
  {
   "word": "正規化（min-max 法）",
   "meaning": "データを、0 から 1 の範囲に収まるように変換することです。"
  },
  {
   "word": "標準化",
   "meaning": "平均が 0、標準偏差が 1 になるように変換することです。飛び抜けた値の影響を受けにくくなります。"
  },
  {
   "word": "前処理",
   "meaning": "AIに学ばせる前に、データを整える作業です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0016",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>ニューラルネットワークの一つのニューロンは，各入力に重みを掛けて合計し，バイアスを加えた値を，活性化関数に与えて出力する。関数 relu は活性化関数である。</p><p>関数 neuron を neuron({2.0, 3.0, 1.0}) として呼び出したときの戻り値は <span class=\"blank\">a</span>，neuron({4.0, 1.0, 1.0}) として呼び出したときの戻り値は <span class=\"blank\">b</span> である。</p><p>〔プログラム〕</p><pre class=\"code\">大域: 実数型の配列: weight ← {0.5, －1.0, 2.0}\n大域: 実数型: bias ← －1.0\n\n○実数型: relu(実数型: u)\n  if (u ＞ 0)\n    return u\n  else\n    return 0.0\n  endif\n\n○実数型: neuron(実数型の配列: input)\n  実数型: sum ← bias\n  整数型: i\n  for (i を 1 から inputの要素数 まで 1 ずつ増やす)\n    sum ← sum ＋ input[i] × weight[i]\n  endfor\n  return relu(sum)</pre>",
 "figure": null,
 "choices": [
  "a：－1.0，b：2.0",
  "a：0.0，b：3.0",
  "a：0.0，b：0.0",
  "a：1.0，b：2.0",
  "a：0.0，b：2.0"
 ],
 "answer": 4,
 "explanation": "<p>重みを掛けて足し、バイアスを加えて、マイナスなら 0 にします。順に計算しましょう。</p><table><tr><th></th><th>計算</th><th>sum</th><th>relu のあと</th></tr><tr><td>a</td><td>－1.0 ＋ 2×0.5 ＋ 3×(－1.0) ＋ 1×2.0</td><td>－1.0</td><td>0.0</td></tr><tr><td>b</td><td>－1.0 ＋ 4×0.5 ＋ 1×(－1.0) ＋ 1×2.0</td><td>2.0</td><td>2.0</td></tr></table><p>旅行に行くかどうかを決める場面にたとえてみます。入力は「天気のよさ」「費用の高さ」「友達の人数」です。重みは、それをどれだけ重く見るかです。費用はマイナスに働きます。バイアスは、もともとの出不精の度合いです。</p><p>合計がプラスなら、その強さで「行きたい」と伝えます。マイナスなら、黙っています（0）。これが relu の役目です。</p><p>AIの学習とは、この重みとバイアスを、ちょうどよい値に調整することです。</p>",
 "wrongReasons": [
  "活性化関数 relu を通していません。0以下の値は、0.0 に置き換わります。",
  "バイアスの －1.0 を足し忘れた値です。sum は、0 ではなく bias から始まります。",
  "2つ目の合計は 2.0 で、0 より大きい値です。relu は、正の値をそのまま返します。",
  "マイナスの符号を取った値（絶対値）を答えています。relu は、負の値を 0.0 にします。",
  null
 ],
 "terms": [
  {
   "word": "重み",
   "meaning": "入力を、どれだけ重く見るかを決める値です。学習によって調整されます。"
  },
  {
   "word": "バイアス",
   "meaning": "入力に関係なく加える値です。反応しやすさを決めます。"
  },
  {
   "word": "ReLU",
   "meaning": "0以下は 0 にし、正の値はそのまま通す活性化関数です。計算が速く、広く使われています。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0017",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>k 平均法は，データを k 個のグループに分ける方法である。各データを最も近い中心のグループに割り当て，グループごとの平均を新しい中心とすることを繰り返す。関数 update は，この処理を 1 回だけ行い，新しい二つの中心を格納した配列を返す。</p><p>update({1.0, 2.0, 3.0, 8.0, 13.0}, 1.0, 3.0) の戻り値は <span class=\"blank\"></span> である。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型の配列: update(実数型の配列: data, 実数型: c1, 実数型: c2)\n  実数型: sum1 ← 0.0, sum2 ← 0.0\n  整数型: n1 ← 0, n2 ← 0, i\n  for (i を 1 から dataの要素数 まで 1 ずつ増やす)\n    if ((data[i] － c1)の絶対値 ≦ (data[i] － c2)の絶対値)\n      sum1 ← sum1 ＋ data[i]\n      n1 ← n1 ＋ 1\n    else\n      sum2 ← sum2 ＋ data[i]\n      n2 ← n2 ＋ 1\n    endif\n  endfor\n  return {sum1 ÷ n1, sum2 ÷ n2}</pre>",
 "figure": null,
 "choices": [
  "{1.0, 3.0}",
  "{1.0, 6.5}",
  "{1.5, 8.0}",
  "{2.0, 10.5}",
  "{3.0, 24.0}"
 ],
 "answer": 2,
 "explanation": "<p>2.0 は両方の中心から同じ距離ですが、条件が「≦」なので1つ目のグループに入ります。だから、平均は 1.5 と 8.0 です。</p><table><tr><th>data</th><th>1.0 との距離</th><th>3.0 との距離</th><th>グループ</th></tr><tr><td>1.0</td><td>0</td><td>2</td><td>1</td></tr><tr><td>2.0</td><td>1</td><td>1</td><td>1（同じなら1）</td></tr><tr><td>3.0</td><td>2</td><td>0</td><td>2</td></tr><tr><td>8.0</td><td>7</td><td>5</td><td>2</td></tr><tr><td>13.0</td><td>12</td><td>10</td><td>2</td></tr></table><p>新しい中心は、グループごとの平均です。</p><p>(1 ＋ 2) ÷ 2 ＝ 1.5<br>(3 ＋ 8 ＋ 13) ÷ 3 ＝ 8.0</p><p>校庭で、2本の旗のうち近いほうに集まってもらい、集まった人の真ん中に旗を立て直す遊びと同じです。もう1回行うと、3.0 は 1.5 のほうに近いので、グループが変わります。旗が動かなくなったら、完成です。</p>",
 "wrongReasons": [
  "始めの中心のままです。割り当てたあとの平均に更新します。",
  "2.0 を2つ目のグループに入れた場合の値です。距離が同じときは「≦」なので、1つ目に入ります。",
  null,
  "もう1回くり返したあとの値です。この関数は、1回だけ行います。",
  "平均ではなく、合計を答えています。個数で割ります。"
 ],
 "terms": [
  {
   "word": "k平均法（k-means）",
   "meaning": "近い中心に割り当てて、中心を平均に動かすことをくり返す分け方です。"
  },
  {
   "word": "クラスタリング",
   "meaning": "正解なしのデータを、似たものどうしに分けることです。"
  },
  {
   "word": "教師なし学習",
   "meaning": "正解のないデータから、似たものや特徴を見つける方法です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0018",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>決定木では，データがどれだけ混ざっているかを表す値として，ジニ不純度を用いることがある。ジニ不純度は，1 から，各分類の割合の 2 乗の合計を引いた値である。例えば，分類 A が 3 個，分類 B が 1 個のとき，1 －（0.75<sup>2</sup> ＋ 0.25<sup>2</sup>）＝ 0.375 である。</p><p>関数 gini は，各分類の個数を格納した整数型の配列 counts を受け取り，ジニ不純度を返す。countsの要素の合計は 1 以上である。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型: gini(整数型の配列: counts)\n  整数型: i, total ← 0\n  実数型: result ← <span class=\"blank\">a</span>\n  実数型: ratio\n  for (i を 1 から countsの要素数 まで 1 ずつ増やす)\n    total ← total ＋ counts[i]\n  endfor\n  for (i を 1 から countsの要素数 まで 1 ずつ増やす)\n    ratio ← counts[i] ÷ total   // 実数として計算する\n    result ← <span class=\"blank\">b</span>\n  endfor\n  return result</pre>",
 "figure": null,
 "choices": [
  "a：1.0，b：result － ratio × ratio",
  "a：0.0，b：result ＋ ratio × ratio",
  "a：1.0，b：result － ratio",
  "a：1.0，b：1.0 － ratio × ratio",
  "a：0.0，b：result － ratio × ratio"
 ],
 "answer": 0,
 "explanation": "<p>1.0 から始めて、割合の2乗を1つずつ引いていきます。「1 から合計を引く」のと同じ結果になります。</p><p>財布に1,000円あって、300円と200円の買い物をする場面を考えましょう。合計500円をまとめて引いても、1回ずつ引いても、残りは同じ500円です。</p><p>counts ＝ {3, 1} で追ってみます。total は 4 です。</p><table><tr><th>i</th><th>ratio</th><th>ratio × ratio</th><th>result</th></tr><tr><td>始め</td><td></td><td></td><td>1.0</td></tr><tr><td>1</td><td>0.75</td><td>0.5625</td><td>0.4375</td></tr><tr><td>2</td><td>0.25</td><td>0.0625</td><td>0.375</td></tr></table><p>全部が同じ分類なら、1－1＝0 です。きれいに分かれた、よい状態です。半分ずつ混ざっていると 0.5 になります。</p><p>決定木は、この値がなるべく小さくなる質問を選んで、データを分けていきます。</p>",
 "wrongReasons": [
  null,
  "割合の2乗の合計だけを返しています。1 から引いていません。例では 0.625 になります。",
  "2乗していません。割合の合計は必ず 1 なので、いつも 0 になります。",
  "前の結果を使わずに、毎回計算し直しています。最後の分類だけで決まってしまいます。例では 0.9375 です。",
  "0 から引き始めるので、マイナスになります。例では －0.625 です。"
 ],
 "terms": [
  {
   "word": "決定木",
   "meaning": "「はい・いいえ」の質問をくり返して、答えにたどり着くモデルです。理由が分かりやすいのが長所です。"
  },
  {
   "word": "ジニ不純度",
   "meaning": "データの混ざり具合を表す値です。0 に近いほど、1種類にまとまっています。"
  },
  {
   "word": "ランダムフォレスト",
   "meaning": "たくさんの決定木を作り、多数決で答えを決める方法です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0019",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>モンテカルロ法を使って，円周率の近似値を求める。1 辺の長さが 1 の正方形の中に点を無作為に打つと，左下の角を中心とする半径 1 の四分円の中に入る点の割合は，四分円の面積である（円周率 ÷ 4）に近づく。</p><p>関数 random は，呼び出すたびに，0 以上 1 未満の実数を無作為に返す。関数 estimatePi は，点を n 個打ち，円周率の近似値を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型: estimatePi(整数型: n)\n  整数型: i, inside ← 0\n  実数型: x, y\n  for (i を 1 から n まで 1 ずつ増やす)\n    x ← random()\n    y ← random()\n    if (<span class=\"blank\">a</span>)\n      inside ← inside ＋ 1\n    endif\n  endfor\n  return <span class=\"blank\">b</span>   // 実数として計算する</pre>",
 "figure": null,
 "choices": [
  "a：(x × x ＋ y × y) ≦ 1，b：inside ÷ n",
  "a：(x ＋ y) ≦ 1，b：4 × inside ÷ n",
  "a：(x × x ＋ y × y) ＞ 1，b：4 × inside ÷ n",
  "a：(x × x ＋ y × y) ≦ 1，b：4 × inside ÷ n",
  "a：(x × x ＋ y × y) ≦ 1，b：4 × n ÷ inside"
 ],
 "answer": 3,
 "explanation": "<p>中心からの距離が1以下なら、四分円の中です。割合に4を掛けると、円周率になります。</p><p>正方形の的に、目をつぶってダーツを投げる場面を想像してください。たくさん投げれば、丸い部分に当たった割合は、面積の割合に近づきます。</p><p>中心からの距離は、三平方の定理で √(x² ＋ y²) です。1以下かどうかを調べるだけなら、両方を2乗して「x² ＋ y² ≦ 1」で足ります。</p><p>1,000個投げて785個が中に入ったとすると、</p><p>4 × 785 ÷ 1000 ＝ 3.14</p><p>投げる数が多いほど正確になりますが、けたを1つ増やすには、約100倍の点が必要です。</p>",
 "wrongReasons": [
  "四分円の面積（約0.785）を返しています。円周率は、その4倍です。",
  "三角形の中に入る点を数えています。面積は 0.5 なので、結果は 2 に近づきます。",
  "四分円の外側の点を数えています。結果は約0.86になります。",
  null,
  "割り算の向きが逆です。結果は約5.09になります。"
 ],
 "terms": [
  {
   "word": "モンテカルロ法",
   "meaning": "乱数をたくさん使って、答えの近似値を求める方法です。"
  },
  {
   "word": "乱数",
   "meaning": "サイコロの目のように、次に何が出るか予測できない数です。"
  },
  {
   "word": "近似値",
   "meaning": "本当の値に近い値です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0020",
 "exam": "B",
 "category": 4,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>畳み込みは，データの一部分ずつに重みを掛けて合計する計算であり，画像認識などで用いられる。関数 convolve を convolve({1, 2, 3, 0, 1}, {1, 0, －1}) として呼び出したとき，戻り値は <span class=\"blank\"></span> である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の配列: convolve(整数型の配列: signal, 整数型の配列: kernel)\n  整数型の配列: result ← {}   // 要素数 0 の配列\n  整数型: i, j, sum\n  整数型: last ← signalの要素数 － kernelの要素数 ＋ 1\n  for (i を 1 から last まで 1 ずつ増やす)\n    sum ← 0\n    for (j を 1 から kernelの要素数 まで 1 ずつ増やす)\n      sum ← sum ＋ signal[i ＋ j － 1] × kernel[j]\n    endfor\n    resultの末尾 に sum を追加する\n  endfor\n  return result</pre>",
 "figure": null,
 "choices": [
  "{2, －2, －2}",
  "{－2, 2, 2}",
  "{4, 2, 4}",
  "{－2, －2, 2, 2, 0}",
  "{－2, 2}"
 ],
 "answer": 1,
 "explanation": "<p>3つずつの窓を、左から1つずつずらしながら「左 － 右」を計算します。結果は3個です。</p><p>虫眼鏡で、長い帯を左から順に見ていくと考えてください。虫眼鏡には3つの数が入ります。</p><table><tr><th>i</th><th>窓の中</th><th>計算</th><th>sum</th></tr><tr><td>1</td><td>1, 2, 3</td><td>1×1 ＋ 2×0 ＋ 3×(－1)</td><td>－2</td></tr><tr><td>2</td><td>2, 3, 0</td><td>2×1 ＋ 3×0 ＋ 0×(－1)</td><td>2</td></tr><tr><td>3</td><td>3, 0, 1</td><td>3×1 ＋ 0×0 ＋ 1×(－1)</td><td>2</td></tr></table><p>この重み {1, 0, －1} は「左右の差」を調べるものです。画像に使うと、明るさが急に変わる所、つまり物の輪郭が大きな値になります。</p><p>画像認識のAI（CNN）は、どんな重みを使えば特徴をとらえられるかを、自分で学んでいきます。</p>",
 "wrongReasons": [
  "引く向きが逆です。左の値から、右の値を引きます。",
  null,
  "kernel の －1 を、1 として計算しています。マイナスを付け忘れないようにしましょう。",
  "両端の外に 0 を補って計算した値です。このプログラムは、はみ出さない範囲だけを計算します。",
  "くり返しの回数が1回足りません。5－3＋1＝3 回です。"
 ],
 "terms": [
  {
   "word": "畳み込み",
   "meaning": "データの一部分ずつに重みを掛けて足し、特徴を取り出す計算です。"
  },
  {
   "word": "カーネル（フィルター）",
   "meaning": "畳み込みで使う重みの並びです。OS のカーネルとは別のものです。"
  },
  {
   "word": "CNN",
   "meaning": "畳み込みを使って、画像などの特徴をとらえるニューラルネットワークです。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-04-0021",
 "exam": "B",
 "category": 4,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 fillMissing は，欠損値（未定義の値）を含む実数型の配列 data を受け取り，欠損値を，欠損していない値の平均で補った配列を返す。例えば，data が {4.0, 未定義の値, 8.0} のとき，{4.0, 6.0, 8.0} を返す。欠損していない値は，1 個以上あるものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○実数型の配列: fillMissing(実数型の配列: data)\n  実数型: sum ← 0.0, mean\n  整数型: i, count ← 0\n  for (i を 1 から dataの要素数 まで 1 ずつ増やす)\n    if (<span class=\"blank\">a</span>)\n      sum ← sum ＋ data[i]\n      count ← count ＋ 1\n    endif\n  endfor\n  mean ← <span class=\"blank\">b</span>\n  for (i を 1 から dataの要素数 まで 1 ずつ増やす)\n    if (data[i] が 未定義)\n      data[i] ← mean\n    endif\n  endfor\n  return data</pre>",
 "figure": null,
 "choices": [
  "a：data[i] が 未定義でない，b：sum ÷ dataの要素数",
  "a：data[i] が 未定義，b：sum ÷ count",
  "a：data[i] が 未定義，b：sum ÷ (dataの要素数 － count)",
  "a：data[i] ＞ 0，b：sum ÷ dataの要素数",
  "a：data[i] が 未定義でない，b：sum ÷ count"
 ],
 "answer": 4,
 "explanation": "<p>値がある要素だけを足し、その個数で割ります。欠席した人の点を0点と数えてはいけません。</p><p>3人のテストで、1人が欠席したとします。4点と8点の平均は、2人で割って6点です。3人で割って4点とすると、来た2人の実力が低く見えてしまいます。</p><table><tr><th>i</th><th>data[i]</th><th>sum</th><th>count</th></tr><tr><td>1</td><td>4.0</td><td>4.0</td><td>1</td></tr><tr><td>2</td><td>未定義</td><td>4.0</td><td>1</td></tr><tr><td>3</td><td>8.0</td><td>12.0</td><td>2</td></tr></table><p>mean ＝ 12.0 ÷ 2 ＝ 6.0</p><p>SQL の AVG も、NULL を除いて平均を出します。同じ考え方です。</p><p>飛び抜けた値があるときは、平均ではなく中央値で補うこともあります。また、値がないこと自体に意味がある場合もあるので、理由を調べてから補いましょう。</p>",
 "wrongReasons": [
  "欠損値の分まで人数に数えています。例では 12÷3＝4.0 となり、平均が低くなります。",
  "値がないほうを足そうとしています。未定義の値は、計算に使えません。",
  "割る数は合っていますが、値がないほうを足そうとしています。",
  "0 や負の値が除かれてしまいます。割る数も、欠損値の分が入っています。",
  null
 ],
 "terms": [
  {
   "word": "欠損値",
   "meaning": "記録されていない、抜けている値です。センサーの故障や、無回答などで生まれます。"
  },
  {
   "word": "データクレンジング",
   "meaning": "表記の違いや誤りを直し、使える状態に整えることです。"
  },
  {
   "word": "中央値",
   "meaning": "小さい順に並べたときに、真ん中に来る値です。飛び抜けた値の影響を受けにくくなります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
}
]);
