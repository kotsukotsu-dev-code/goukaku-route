FE.addQuestions([
{
 "id": "B-01-0001",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> ～ <span class=\"blank\">c</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>関数 fizzBuzz は，引数で与えられた値が，3 で割り切れて 5 で割り切れない場合は“3 で割り切れる”を，5 で割り切れて 3 で割り切れない場合は“5 で割り切れる”を，3 と 5 で割り切れる場合は“3 と 5 で割り切れる”を返す。それ以外の場合は“3 でも 5 でも割り切れない”を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○文字列型: fizzBuzz(整数型: num)\n  文字列型: result\n  if (num が <span class=\"blank\">a</span> で割り切れる)\n    result ← \"<span class=\"blank\">a</span> で割り切れる\"\n  elseif (num が <span class=\"blank\">b</span> で割り切れる)\n    result ← \"<span class=\"blank\">b</span> で割り切れる\"\n  elseif (num が <span class=\"blank\">c</span> で割り切れる)\n    result ← \"<span class=\"blank\">c</span> で割り切れる\"\n  else\n    result ← \"3 でも 5 でも割り切れない\"\n  endif\n  return result</pre>",
 "figure": null,
 "choices": [
  "a：3，b：3 と 5，c：5",
  "a：3，b：5，c：3 と 5",
  "a：3 と 5，b：3，c：5",
  "a：5，b：3，c：3 と 5",
  "a：5，b：3 と 5，c：3"
 ],
 "answer": 2,
 "explanation": "<p>if は上から順に調べて、最初に当てはまった所だけを実行します。だから、いちばん条件の厳しい「3 と 5」を最初に置きます。</p><p>15 で試してみましょう。15 は 3 でも 5 でも割り切れるので、“3 と 5 で割り切れる”と返ってほしい数です。</p><table><tr><th>最初に調べる条件</th><th>15 のとき</th><th>結果</th></tr><tr><td>3 と 5</td><td>当てはまる</td><td>“3 と 5 で割り切れる” ○</td></tr><tr><td>3</td><td>当てはまる</td><td>“3 で割り切れる” で終わってしまう ×</td></tr><tr><td>5</td><td>当てはまる</td><td>“5 で割り切れる” で終わってしまう ×</td></tr></table><p>お店の割引と同じです。「学生で、しかも会員なら半額」を先に確かめないと、「学生は1割引」で会計が終わってしまいます。</p>",
 "wrongReasons": [
  "15 が、最初の「3」で当てはまって終わります。「3 と 5」まで届きません。",
  "「3 → 5 → 両方」は自然な順番に見えますが、15 は最初の「3」で止まってしまいます。",
  null,
  "15 が、最初の「5」で当てはまって終わります。",
  "15 が、最初の「5」で当てはまって終わります。2番目に「3 と 5」があっても、調べてもらえません。"
 ],
 "terms": [
  {
   "word": "選択処理",
   "meaning": "条件によって、実行する処理を変えることです。if 文がこれにあたります。"
  },
  {
   "word": "elseif",
   "meaning": "上の条件に当てはまらなかったときだけ調べる、次の条件です。"
  },
  {
   "word": "条件の順番",
   "meaning": "範囲が重なる条件は、厳しいほう（狭いほう）から書くのが基本です。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問2"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0002",
 "exam": "B",
 "category": 1,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 search は，引数 data で指定された配列に，引数 target で指定された値が含まれていればその要素番号を返し，含まれていなければ －1 を返す。data は昇順に整列されており，値に重複はない。</p><p>関数 search には不具合がある。例えば，data の <span class=\"blank\"></span> 場合は，無限ループになる。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: search(整数型の配列: data, 整数型: target)\n  整数型: low, high, middle\n\n  low ← 1\n  high ← dataの要素数\n\n  while (low ≦ high)\n    middle ← (low ＋ high) ÷ 2 の商\n    if (data[middle] ＜ target)\n      low ← middle\n    elseif (data[middle] ＞ target)\n      high ← middle\n    else\n      return middle\n    endif\n  endwhile\n\n  return －1</pre>",
 "figure": null,
 "choices": [
  "要素数が 1 で，target がその要素の値と等しい",
  "要素数が 2 で，target が data の先頭要素の値と等しい",
  "要素数が 2 で，target が data の末尾要素の値と等しい",
  "要素に －1 が含まれている"
 ],
 "answer": 2,
 "explanation": "<p>low ← middle と書いてあるため、low が進まなくなる場合があります。要素が2個で、探す値が後ろにあるときがそれです。</p><p>data が {10, 20}、target が 20 のときを追いかけてみましょう。</p><table><tr><th>回</th><th>low</th><th>high</th><th>middle</th><th>data[middle]</th><th>動き</th></tr><tr><td>1</td><td>1</td><td>2</td><td>3 ÷ 2 の商で 1</td><td>10</td><td>10 ＜ 20 なので low ← 1</td></tr><tr><td>2</td><td>1</td><td>2</td><td>1</td><td>10</td><td>low ← 1（1回目と同じ）</td></tr><tr><td>3</td><td>1</td><td>2</td><td>1</td><td>10</td><td>low ← 1（ずっと同じ）</td></tr></table><p>low が 1 のまま変わらないので、永遠に終わりません。</p><p>正しくは low ← middle ＋ 1、high ← middle － 1 です。middle の場所はもう調べ終わったので、その隣から探せばよいのです。</p>",
 "wrongReasons": [
  "1回目で middle が 1 になり、すぐ見つかって終わります。",
  "1回目で middle が 1（先頭）になり、すぐ見つかって終わります。",
  null,
  "－1 という値が入っていても、大小の比べ方は変わりません。戻り値の －1 と結び付けて考えると選びやすい答えです。"
 ],
 "terms": [
  {
   "word": "二分探索",
   "meaning": "整列されたデータの真ん中を見て、半分ずつ絞り込む探し方です。辞書を引くときのやり方です。"
  },
  {
   "word": "無限ループ",
   "meaning": "終わる条件がいつまでも満たされず、繰返しが止まらないことです。"
  },
  {
   "word": "トレース",
   "meaning": "プログラムを1行ずつ追って、変数の変化を書き出すことです。科目Bではいちばん役に立ちます。"
  }
 ],
 "sources": [
  "令和4年度 基本情報技術者試験 科目B サンプル問題 問13"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0003",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 findPrimeNumbers は，引数で与えられた整数以下の，全ての素数だけを格納した配列を返す関数である。ここで，引数に与える整数は 2 以上である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型の配列: findPrimeNumbers(整数型: maxNum)\n  整数型の配列: pnList ← {}  // 要素数0の配列\n  整数型: i, j\n  論理型: divideFlag\n  for (i を 2 から <span class=\"blank\">a</span> まで 1 ずつ増やす)\n    divideFlag ← true\n\n    /* iの正の平方根の整数部分が2未満のときは，繰返し処理を実行しない */\n    for (j を 2 から iの正の平方根の整数部分 まで 1 ずつ増やす)  // α\n      if (<span class=\"blank\">b</span>)\n        divideFlag ← false\n        αの行から始まる繰返し処理を終了する\n      endif\n    endfor\n    if (divideFlag が true と等しい)\n      pnListの末尾 に iの値 を追加する\n    endif\n  endfor\n  return pnList</pre>",
 "figure": null,
 "choices": [
  "a：maxNum，b：i ÷ j の余り が 0 と等しい",
  "a：maxNum，b：i ÷ j の商 が 1 と等しくない",
  "a：maxNum ＋ 1，b：i ÷ j の余り が 0 と等しい",
  "a：maxNum ＋ 1，b：i ÷ j の商 が 1 と等しくない"
 ],
 "answer": 0,
 "explanation": "<p>「maxNum 以下」を調べるので a は maxNum、「割り切れたら素数ではない」ので b は「余りが 0 と等しい」です。</p><p>素数とは、1 と自分でしか割り切れない 2 以上の整数です。2、3、5、7 などがあります。</p><p>divideFlag は「割れたら false に倒す旗」だと考えてください。最後まで立ったままなら素数です。</p><table><tr><th>i</th><th>試す j</th><th>余り</th><th>divideFlag</th><th>素数か</th></tr><tr><td>2</td><td>なし</td><td>－</td><td>true</td><td>素数</td></tr><tr><td>3</td><td>なし</td><td>－</td><td>true</td><td>素数</td></tr><tr><td>4</td><td>2</td><td>4 ÷ 2 の余り 0</td><td>false</td><td>違う</td></tr><tr><td>5</td><td>2</td><td>5 ÷ 2 の余り 1</td><td>true</td><td>素数</td></tr><tr><td>9</td><td>2，3</td><td>1，0</td><td>false</td><td>違う</td></tr></table><p>j を平方根までしか調べないのは、それで足りるからです。例えば 12 ＝ 2 × 6 のように、割れる数は必ず「小さいほう」と「大きいほう」の組になります。小さいほうだけ探せば見つかります。</p>",
 "wrongReasons": [
  null,
  "b が違います。5 ÷ 2 の商は 2 で、1 ではありません。すると 5 まで「素数ではない」とされてしまいます。割り切れるかどうかは、商ではなく余りで調べます。",
  "a が違います。maxNum ＋ 1 まで調べると、範囲の外の数が入ることがあります。例えば maxNum が 4 のとき、5 が混ざります。",
  "a も b も違います。範囲が1つ多く、割り切れたかどうかも正しく調べられません。"
 ],
 "terms": [
  {
   "word": "素数",
   "meaning": "1 と自分自身でしか割り切れない、2 以上の整数です。"
  },
  {
   "word": "余り",
   "meaning": "割り算で割り切れずに残った数です。余りが 0 なら、割り切れたという意味です。"
  },
  {
   "word": "フラグ",
   "meaning": "「起きたか、起きていないか」を覚えておく、旗のような変数です。"
  }
 ],
 "sources": [
  "令和5年度 基本情報技術者試験 科目B 公開問題 問1"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0004",
 "exam": "B",
 "category": 1,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>次のプログラムにおいて，手続 proc2 を呼び出すと，<span class=\"blank\"></span> の順に出力される。</p><p>〔プログラム〕</p><pre class=\"code\">○proc1()\n  \"A\" を出力する\n  proc3()\n\n○proc2()\n  proc3()\n  \"B\" を出力する\n  proc1()\n\n○proc3()\n  \"C\" を出力する</pre>",
 "figure": null,
 "choices": [
  "“A”，“B”，“B”，“C”",
  "“A”，“C”",
  "“A”，“C”，“B”，“C”",
  "“B”，“A”，“B”，“C”",
  "“B”，“C”，“B”，“A”",
  "“C”，“B”",
  "“C”，“B”，“A”",
  "“C”，“B”，“A”，“C”"
 ],
 "answer": 7,
 "explanation": "<p>手続を呼び出すと、そこへ寄り道し、終わったら元の場所に戻って続きをします。順に追うと C、B、A、C です。</p><table><tr><th>順番</th><th>今いる手続</th><th>すること</th><th>出力</th></tr><tr><td>1</td><td>proc2</td><td>proc3 を呼ぶ</td><td></td></tr><tr><td>2</td><td>proc3</td><td>“C” を出力して戻る</td><td>C</td></tr><tr><td>3</td><td>proc2</td><td>“B” を出力する</td><td>B</td></tr><tr><td>4</td><td>proc2</td><td>proc1 を呼ぶ</td><td></td></tr><tr><td>5</td><td>proc1</td><td>“A” を出力する</td><td>A</td></tr><tr><td>6</td><td>proc1</td><td>proc3 を呼ぶ</td><td></td></tr><tr><td>7</td><td>proc3</td><td>“C” を出力して戻る</td><td>C</td></tr></table><p>買い物の途中で「郵便局に寄ってから戻る」のと同じです。寄り道が終わったら、必ず元の道の続きに戻ります。</p><p>プログラムの並び順ではなく、呼ばれた順に動くことに注意しましょう。</p>",
 "wrongReasons": [
  "いちばん上に書いてある proc1 の A から始めています。最初に動くのは、呼び出された proc2 です。",
  "proc1 を呼び出したときの出力です。設問は proc2 を呼び出しています。",
  "proc1 を実行したあとに、proc2 の途中から続けたような並びです。最初に動くのは proc2 の1行目です。",
  "proc2 の1行目にある proc3 の呼び出しを飛ばしています。",
  "proc3 を呼ぶ前に B を出力しています。proc2 の1行目は proc3 の呼び出しなので、C が先です。",
  "最後の proc1 の呼び出しを見落としています。B のあとに、まだ続きがあります。",
  "proc1 の中で、もう一度 proc3 が呼ばれることを見落としています。最後に C がもう1つ出ます。",
  null
 ],
 "terms": [
  {
   "word": "手続",
   "meaning": "ひとまとまりの処理に名前を付けたものです。値を返さないものを手続、返すものを関数と呼びます。"
  },
  {
   "word": "呼び出し",
   "meaning": "名前を書いて、その処理を実行させることです。終わると、呼び出した所の次へ戻ります。"
  },
  {
   "word": "スタック",
   "meaning": "戻る場所を積んで覚えておく仕組みです。最後に呼ばれた所から順に戻ります。"
  }
 ],
 "sources": [
  "令和5年度 基本情報技術者試験 科目B 公開問題 問2"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0005",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。</p><p>関数 function1 が受け取る引数と，関数 function2 が受け取る引数とが同じとき，二つの関数は同じ値を返す。ここで，引数 n と引数 m は正の整数であり，引数 m は引数 n よりも 10 以上大きい数とする。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: function1(整数型: n, 整数型: m)\n  整数型: count ← 0\n  整数型: i\n  for (iをnからmまで1ずつ増やす)\n    if ((i mod 4)が0と等しい)\n      count ← count ＋ 1\n    endif\n  endfor\n  return count\n\n○整数型: function2(整数型: n, 整数型: m)\n  整数型: count ← 0\n  整数型: tempN ← n\n  整数型: i, j\n  for (<span class=\"blank\">a</span>)\n    if ((tempN mod 4)が0と等しい)\n      繰返し処理を終了する\n    endif\n    tempN ← tempN ＋ 1\n  endfor\n\n  for (<span class=\"blank\">b</span>)\n    count ← count ＋ 1\n  endfor\n  return count</pre>",
 "figure": null,
 "choices": [
  "a：iを1から2まで1ずつ増やす，b：jをnから始めてmを超えない範囲でtempNずつ増やす",
  "a：iを1から2まで1ずつ増やす，b：jをtempNからmまで1ずつ増やす",
  "a：iを1から2まで1ずつ増やす，b：jをtempNから始めてmを超えない範囲で4ずつ増やす",
  "a：iを1から3まで1ずつ増やす，b：jをnから始めてmを超えない範囲でtempNずつ増やす",
  "a：iを1から3まで1ずつ増やす，b：jをtempNからmまで1ずつ増やす",
  "a：iを1から3まで1ずつ増やす，b：jをtempNから始めてmを超えない範囲で4ずつ増やす"
 ],
 "answer": 5,
 "explanation": "<p>function1 は「n から m までにある 4 の倍数の個数」を数えています。function2 は、最初の 4 の倍数を見つけてから、4 ずつ飛んで数えます。</p><p>n ＝ 5、m ＝ 17 で考えましょう。5 から 17 までの 4 の倍数は 8、12、16 の3個です。</p><p>まず a です。5 から 8 まで進むには、1 を3回足します。4 で割った余りが 1 の数がいちばん遠く、3回足せば必ず 4 の倍数に着きます。だから「1 から 3 まで」です。</p><table><tr><th>a の i</th><th>tempN</th><th>4 の倍数か</th><th>動き</th></tr><tr><td>1</td><td>5</td><td>違う</td><td>6 にする</td></tr><tr><td>2</td><td>6</td><td>違う</td><td>7 にする</td></tr><tr><td>3</td><td>7</td><td>違う</td><td>8 にする</td></tr></table><p>次に b です。8 から始めて 4 ずつ増やすと、j は 8 → 12 → 16 と動きます。3回まわるので count は 3 です。</p><p>信号の青が4分おきなら、最初の青さえ分かれば、あとは4分ずつ足せばよいのと同じです。</p>",
 "wrongReasons": [
  "a の回数が足りません。5 から2回足しても 7 で、4 の倍数に届きません。b の「tempN ずつ」も飛び幅が違います。",
  "a の回数が足りません。b も 1 ずつ増やすので、4 の倍数だけでなく全部の数を数えてしまいます。",
  "b は合っています。a が2回だと、n が 5 のとき tempN は 7 で止まります。7、11、15 を数えることになり、範囲によっては個数がずれます。",
  "b が違います。飛び幅は 4 です。n が 5 のとき tempN は 8 なので、8 ずつ飛んでしまいます。",
  "b が違います。1 ずつ増やすと 8、9、10… と全部数えます。n ＝ 5、m ＝ 17 なら 10 になります。",
  null
 ],
 "terms": [
  {
   "word": "mod",
   "meaning": "割り算の余りを求める演算です。5 mod 4 は 1 です。"
  },
  {
   "word": "倍数",
   "meaning": "ある数を整数倍した数です。4 の倍数は、4 で割った余りが 0 になります。"
  },
  {
   "word": "計算量",
   "meaning": "処理の回数の目安です。function2 は 4 ずつ飛ぶので、範囲が広いほど function1 より速くなります。"
  }
 ],
 "sources": [
  "令和7年度 基本情報技術者試験 科目B 公開問題 問1"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0006",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 change は，10 より大きい整数を引数 n で受け取り，1 円玉，5 円玉，10 円玉を使ってちょうど n 円にする組合せの総数を返す。</p><p>例えば，12 円にする組合せは，次のように数えられる。10 円玉を使わない場合には，1 円玉と 5 円玉だけでちょうど 12 円にすることになる。その組合せは，使える 5 円玉の枚数が 0 以上 (12 ÷ 5 の商) 以下なので，(12 ÷ 5 の商) ＋ 1 ＝ 3 通りある。同様に，10 円玉を 1 枚使う場合には，1 円玉と 5 円玉だけでちょうど 2 円にすることになり，その組合せは (2 ÷ 5 の商) ＋ 1 ＝ 1 通りある。10 円玉を 2 枚以上使う組合せはない。よって，1 円玉，5 円玉，10 円玉を使ってちょうど 12 円にする組合せは，3 ＋ 1 ＝ 4 通りである。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: change(整数型: n)\n  整数型: count ← 0\n  整数型: rest ← n\n  while (<span class=\"blank\"></span>)\n    count ← count ＋ (rest ÷ 5 の商) ＋ 1\n    rest ← rest － 10\n  endwhile\n  return count</pre>",
 "figure": null,
 "choices": [
  "rest ≧ 0",
  "rest ≧ 5",
  "rest ≧ 10",
  "rest ＞ 0",
  "rest ＞ 5",
  "rest ＞ 10"
 ],
 "answer": 0,
 "explanation": "<p>rest は「10 円玉を使ったあとの残り」です。残りが 0 円でも「10 円玉だけで払う」という1通りがあるので、rest ≧ 0 の間は数えます。</p><p>20 円のときを追うと、0 円の大切さが分かります。</p><table><tr><th>10 円玉</th><th>rest</th><th>(rest ÷ 5 の商) ＋ 1</th><th>count</th></tr><tr><td>0 枚</td><td>20</td><td>4 ＋ 1 ＝ 5</td><td>5</td></tr><tr><td>1 枚</td><td>10</td><td>2 ＋ 1 ＝ 3</td><td>8</td></tr><tr><td>2 枚</td><td>0</td><td>0 ＋ 1 ＝ 1</td><td>9</td></tr><tr><td>3 枚</td><td>－10</td><td>数えない（払いすぎ）</td><td>9</td></tr></table><p>3行目の「残り 0 円」は、10 円玉2枚でぴったり払う組合せです。これを飛ばすと 8 通りになり、1つ足りません。</p><p>問題文の例（12 円）だけで試すと rest ＞ 0 でも正しく見えます。境目の値（ちょうど 0 になる 20 円など）でも試すのがコツです。</p>",
 "wrongReasons": [
  null,
  "残りが 0〜4 円のときを数えません。12 円の場合、10 円玉を1枚使った残り 2 円の分が抜けて、3 通りになります。",
  "残りが 10 円未満のときを数えません。12 円なら 3 通りとなり、例の 4 通りと合いません。",
  "12 円では正しく動きますが、20 円だと、10 円玉2枚でぴったり払う1通りが抜けます。惜しい選択肢です。",
  "残りが 5 円以下のときを数えません。12 円なら 3 通りになってしまいます。",
  "残りが 10 円以下のときを数えません。12 円なら 3 通り、20 円なら 5 通りになってしまいます。"
 ],
 "terms": [
  {
   "word": "境界値",
   "meaning": "条件が切り替わる境目の値です。ここでは 0 円や 10 円がそれにあたります。"
  },
  {
   "word": "場合分け",
   "meaning": "条件ごとに分けて数える方法です。ここでは 10 円玉の枚数で分けています。"
  },
  {
   "word": "while",
   "meaning": "条件が成り立つ間、繰り返す命令です。条件は、毎回の最初に調べます。"
  }
 ],
 "sources": [
  "令和7年度 基本情報技術者試験 科目B 公開問題 問2"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0007",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>次のプログラムは，整数型の配列 data の末尾の要素の値を先頭の要素に移動する。この際，末尾以外の各要素の値は，一つずつ後ろの要素に移動する。</p><p>〔プログラム〕</p><pre class=\"code\">整数型の配列: data ← {1, 2, 3, 4, 5, 6, 7, 8, 9}\n整数型: top, i\n整数型: len ← dataの要素数\n\ntop ← data[len]\nfor (i を <span class=\"blank\"></span>)\n  data[i] ← data[i － 1]\nendfor\ndata[1] ← top</pre>",
 "figure": null,
 "choices": [
  "2 から len － 1 まで 1 ずつ増やす",
  "2 から len まで 1 ずつ増やす",
  "len － 1 から 2 まで 1 ずつ減らす",
  "len から 2 まで 1 ずつ減らす"
 ],
 "answer": 3,
 "explanation": "<p>後ろの席から順にずらさないと、まだ動かしていない値が上書きされて消えてしまいます。だから len から 2 へ、減らしながら進めます。</p><p>満席の座席で、全員が1つ後ろへ移る場面を考えてください。いちばん後ろの人（9）が先に立ち（top に退避）、空いた席に 8 の人、次に 7 の人…と、後ろから順に動けばぶつかりません。</p><p>要素が4個 {1, 2, 3, 4} のときで追ってみましょう。</p><table><tr><th>動き</th><th>data</th></tr><tr><td>はじめ（top に 4 を退避）</td><td>{1, 2, 3, 4}</td></tr><tr><td>i ＝ 4：data[4] ← data[3]</td><td>{1, 2, 3, 3}</td></tr><tr><td>i ＝ 3：data[3] ← data[2]</td><td>{1, 2, 2, 3}</td></tr><tr><td>i ＝ 2：data[2] ← data[1]</td><td>{1, 1, 2, 3}</td></tr><tr><td>data[1] ← top</td><td>{4, 1, 2, 3}</td></tr></table>",
 "wrongReasons": [
  "前から進めているので、data[2] に 1 が入り、次に data[3] にも同じ 1 が入ります。末尾にも届かず、結果は {9, 1, 1, 1, 1, 1, 1, 1, 9} です。",
  "前から進めると、1 が次々にコピーされます。結果は {9, 1, 1, 1, 1, 1, 1, 1, 1} です。",
  "向きは合っていますが、末尾の data[9] を動かしていません。9 が残り、8 が消えてしまいます。",
  null
 ],
 "terms": [
  {
   "word": "退避",
   "meaning": "上書きされる前に、値を別の変数に取っておくことです。"
  },
  {
   "word": "上書き",
   "meaning": "変数や配列に新しい値を入れ、前の値を消してしまうことです。"
  },
  {
   "word": "配列",
   "meaning": "同じ種類の値を、番号付きで並べて入れておく箱です。"
  }
 ],
 "sources": [
  "令和8年度 基本情報技術者試験 科目B 公開問題 問1"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0008",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 maxRun は，要素数が 1 以上の整数型の配列 data を受け取り，値が直前の要素より大きい状態が続く部分のうち，最も長いものの要素数を返す。例えば，data が {3, 5, 8, 2, 4} のとき，3, 5, 8 が最も長いので 3 を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: maxRun(整数型の配列: data)\n  整数型: i, run, best\n  run ← 1\n  best ← 1\n  for (i を 2 から dataの要素数 まで 1 ずつ増やす)\n    if (<span class=\"blank\">a</span>)\n      run ← run ＋ 1\n    else\n      run ← <span class=\"blank\">b</span>\n    endif\n    if (run ＞ best)\n      best ← run\n    endif\n  endfor\n  return best</pre>",
 "figure": null,
 "choices": [
  "a：data[i] ＜ data[i － 1]，b：0",
  "a：data[i] ＜ data[i － 1]，b：1",
  "a：data[i] ≧ data[i － 1]，b：1",
  "a：data[i] ＞ data[i － 1]，b：0",
  "a：data[i] ＞ data[i － 1]，b：1",
  "a：data[i] ＞ data[i － 1]，b：best"
 ],
 "answer": 4,
 "explanation": "<p>「前より大きければ数を増やす。途切れたら、今の要素から数え直す」ので、[[オ]]です。</p><p>連勝記録を数えるのと同じ考え方です。勝てば1つ増やし、負けたら数え直します。best は、これまでの最高記録です。</p><p>data ＝ {3, 5, 8, 2, 4} で追ってみましょう。</p><table><tr><th>i</th><th>data[i － 1]</th><th>data[i]</th><th>大きくなった？</th><th>run</th><th>best</th></tr><tr><td>始め</td><td></td><td></td><td></td><td>1</td><td>1</td></tr><tr><td>2</td><td>3</td><td>5</td><td>はい</td><td>2</td><td>2</td></tr><tr><td>3</td><td>5</td><td>8</td><td>はい</td><td>3</td><td>3</td></tr><tr><td>4</td><td>8</td><td>2</td><td>いいえ</td><td>1</td><td>3</td></tr><tr><td>5</td><td>2</td><td>4</td><td>はい</td><td>2</td><td>3</td></tr></table><p>途切れたときに 1 に戻すのは、「2」自身が新しい並びの1個目だからです。</p>",
 "wrongReasons": [
  "不等号の向きが逆で、数え直しも1つ足りません。小さくなっていく並びを数えてしまいます。",
  "不等号の向きが逆です。小さくなっていく並びの長さを返します。",
  "「以上」になっているので、同じ値が並んだときも数えてしまいます。{5, 5} で 2 を返しますが、正しくは 1 です。",
  "数え直しが 0 からなので、途切れたあとの並びが1つ短く数えられます。{5, 1, 2, 3} で 2 を返します。",
  null,
  "途切れたときに最高記録を入れてしまいます。次に大きくなると、記録が勝手に伸びます。"
 ],
 "terms": [
  {
   "word": "初期値",
   "meaning": "変数に最初に入れておく値です。ここでは「1個はある」ので 1 です。"
  },
  {
   "word": "暫定の最大値",
   "meaning": "これまででいちばん大きい値を取っておき、超えたら入れ替える書き方です。"
  },
  {
   "word": "境界の確認",
   "meaning": "同じ値が並ぶ場合や、要素が1個だけの場合を試すことです。間違いを見つけやすくなります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0009",
 "exam": "B",
 "category": 1,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 f を f(9875) として呼び出すと，戻り値は <span class=\"blank\"></span> である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: f(整数型: n)\n  整数型: sum\n  while (n ≧ 10)\n    sum ← 0\n    while (n ＞ 0)\n      sum ← sum ＋ (n mod 10)\n      n ← n ÷ 10 の商\n    endwhile\n    n ← sum\n  endwhile\n  return n</pre>",
 "figure": null,
 "choices": [
  "1",
  "2",
  "5",
  "11",
  "20",
  "29"
 ],
 "answer": 1,
 "explanation": "<p>各けたの数字を足し、1けたになるまでくり返すプログラムです。答えは 2 です。</p><p>内側の while は「いちばん右の数字を取り出して足し、右端を切り落とす」作業です。</p><table><tr><th>外側の回</th><th>始めの n</th><th>足し算</th><th>終わりの n</th></tr><tr><td>1回目</td><td>9875</td><td>5 ＋ 7 ＋ 8 ＋ 9</td><td>29</td></tr><tr><td>2回目</td><td>29</td><td>9 ＋ 2</td><td>11</td></tr><tr><td>3回目</td><td>11</td><td>1 ＋ 1</td><td>2</td></tr></table><p>n が 2 になると「10 以上」ではないので、外側の while を抜けて 2 を返します。</p><p>n mod 10 で右端の数字が取れ、10 で割った商で右端が消える。この2つの組は、科目Bでよく出ます。</p>",
 "wrongReasons": [
  "3回目で 1 ＋ 1 を 1 としてしまった場合などに出る値です。",
  null,
  "いちばん右の数字だけを答えた場合です。全部のけたを足します。",
  "2回目で止めた場合です。11 はまだ 10 以上なので、もう1回くり返します。",
  "29 のけたを足さずに、別の計算をした場合に出る値です。9 ＋ 2 は 11 です。",
  "1回目で止めた場合です。外側の while が、1けたになるまで続ける役目をしています。"
 ],
 "terms": [
  {
   "word": "mod",
   "meaning": "割り算の余りです。10 で割った余りは、いちばん右の数字になります。"
  },
  {
   "word": "二重ループ",
   "meaning": "くり返しの中に、もう1つくり返しがある形です。内側が終わってから、外側が1回進みます。"
  },
  {
   "word": "トレース",
   "meaning": "変数の値を表に書きながら、プログラムを1行ずつ追うことです。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0010",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 secondMax は，値に重複のない，要素数が 2 以上の整数型の配列 data を受け取り，2 番目に大きい値を返す。例えば，data が {4, 9, 7, 2} のとき，7 を返す。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: secondMax(整数型の配列: data)\n  整数型: first, second, i\n  if (data[1] ＞ data[2])\n    first ← data[1]\n    second ← data[2]\n  else\n    first ← data[2]\n    second ← data[1]\n  endif\n  for (i を 3 から dataの要素数 まで 1 ずつ増やす)\n    if (data[i] ＞ first)\n      <span class=\"blank\">a</span>\n      first ← data[i]\n    elseif (data[i] ＞ second)\n      <span class=\"blank\">b</span>\n    endif\n  endfor\n  return second</pre>",
 "figure": null,
 "choices": [
  "a：second ← data[i]，b：second ← data[i]",
  "a：second ← first，b：second ← data[i]",
  "a：second ← first，b：first ← data[i]",
  "a：first ← second，b：second ← data[i]",
  "a：second ← data[i]，b：second ← first"
 ],
 "answer": 1,
 "explanation": "<p>新しい1位が現れたら、今までの1位が2位に下がります。だから a は「second ← first」です。</p><p>かけっこの記録係を想像してください。1位の記録を破る人が出たら、前の1位の名前を2位の欄に写してから、1位の欄を書き換えます。順番が逆だと、前の1位が誰だったのか分からなくなります。</p><p>1位には届かないけれど2位より速い人なら、2位の欄だけを書き換えます。これが b です。</p><p>{4, 9, 7, 2} で追ってみましょう。</p><table><tr><th>i</th><th>data[i]</th><th>first</th><th>second</th><th>起きたこと</th></tr><tr><td>始め</td><td></td><td>9</td><td>4</td><td>最初の2つを比べた</td></tr><tr><td>3</td><td>7</td><td>9</td><td>7</td><td>2位を更新（b）</td></tr><tr><td>4</td><td>2</td><td>9</td><td>7</td><td>何もしない</td></tr></table>",
 "wrongReasons": [
  "新しい1位が現れたとき、2位まで同じ値になってしまいます。{1, 2, 3} で 3 を返しますが、正しくは 2 です。",
  null,
  "2位より大きいだけの値を、1位に入れてしまいます。{9, 1, 5} で、2位が 1 のまま変わりません。",
  "矢印の向きが逆です。1位だった値が消えて、2位が更新されません。{1, 2, 3} で 1 を返します。",
  "新しい1位の値が、2位にも入ってしまいます。また、2位を更新する場面では、1位の値が2位に入ります。"
 ],
 "terms": [
  {
   "word": "暫定の最大値",
   "meaning": "これまででいちばん大きい値を取っておき、超えたら入れ替える書き方です。"
  },
  {
   "word": "代入の順番",
   "meaning": "値を上書きする前に、必要な値をほかの変数へ移しておくことが大切です。"
  },
  {
   "word": "計算量",
   "meaning": "この方法は配列を1回見るだけなので、整列してから2番目を取るより速く済みます。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0011",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 encode は，要素数が 1 以上の文字型の配列 s を受け取り，同じ文字が連続する部分を，文字とその個数で表した文字列を返す。例えば，s が {\"A\", \"A\", \"A\", \"B\", \"C\", \"C\"} のとき，\"A3B1C2\" を返す。演算子 ＋ は，文字列の連結も表す。関数 str は，整数を文字列に変換する。</p><p>〔プログラム〕</p><pre class=\"code\">○文字列型: encode(文字型の配列: s)\n  文字列型: out ← \"\"   // 空文字列\n  整数型: i, count ← 1\n  for (i を 2 から sの要素数 まで 1 ずつ増やす)\n    if (s[i] が s[i － 1] と等しい)\n      count ← count ＋ 1\n    else\n      out ← out ＋ s[i － 1] ＋ str(count)\n      <span class=\"blank\">a</span>\n    endif\n  endfor\n  out ← out ＋ <span class=\"blank\">b</span> ＋ str(count)\n  return out</pre>",
 "figure": null,
 "choices": [
  "a：count ← 0，b：s[sの要素数]",
  "a：count ← 1，b：s[1]",
  "a：count ← 0，b：s[1]",
  "a：count ← count ＋ 1，b：s[sの要素数]",
  "a：count ← 1，b：s[sの要素数]"
 ],
 "answer": 4,
 "explanation": "<p>文字が変わったら、新しい文字はもう1個見つかっています。だから、数え直しは 0 ではなく 1 からです。</p><p>レジで商品を数える場面と同じです。「りんごが3個」と書いてから、次に手に取ったみかんは、もう1個目です。</p><p>ループの中で書き出すのは「文字が変わったとき」だけです。最後のまとまりのあとには、変わり目が来ません。そこで、ループのあとで最後の文字を書き足します。</p><table><tr><th>i</th><th>s[i]</th><th>前と同じ？</th><th>out</th><th>count</th></tr><tr><td>2</td><td>A</td><td>はい</td><td></td><td>2</td></tr><tr><td>3</td><td>A</td><td>はい</td><td></td><td>3</td></tr><tr><td>4</td><td>B</td><td>いいえ</td><td>A3</td><td>1</td></tr><tr><td>5</td><td>C</td><td>いいえ</td><td>A3B1</td><td>1</td></tr><tr><td>6</td><td>C</td><td>はい</td><td>A3B1</td><td>2</td></tr><tr><td>終わり</td><td></td><td></td><td>A3B1C2</td><td>2</td></tr></table><p>「最後のまとまりを出し忘れる」のは、とてもよくある間違いです。</p>",
 "wrongReasons": [
  "新しい文字の1個目を数え忘れます。例の結果が \"A3B0C1\" になります。",
  "最後のまとまりに、先頭の文字を付けてしまいます。例の結果が \"A3B1A2\" になります。",
  "数え直しも、最後の文字も違います。例の結果が \"A3B0A1\" になります。",
  "数え直さずに増え続けます。例の結果が \"A3B4C6\" になります。",
  null
 ],
 "terms": [
  {
   "word": "ランレングス符号化",
   "meaning": "同じ値が続く部分を、値と個数で表してデータを小さくする方法です。"
  },
  {
   "word": "可逆圧縮",
   "meaning": "元のデータに完全に戻せる圧縮です。ランレングス符号化もその一つです。"
  },
  {
   "word": "連結",
   "meaning": "文字列どうしをつなげて、1つの文字列にすることです。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0012",
 "exam": "B",
 "category": 1,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 mode は，1 以上 5 以下の整数だけから成る配列 data を受け取り，最も多く現れる値を返す。関数 mode を mode({3, 1, 5, 3, 2, 1}) として呼び出すと，戻り値は <span class=\"blank\"></span> である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: mode(整数型の配列: data)\n  整数型の配列: count ← {0, 0, 0, 0, 0}\n  整数型: i, best ← 1\n  for (i を 1 から dataの要素数 まで 1 ずつ増やす)\n    count[data[i]] ← count[data[i]] ＋ 1\n  endfor\n  for (i を 2 から 5 まで 1 ずつ増やす)\n    if (count[i] ≧ count[best])\n      best ← i\n    endif\n  endfor\n  return best</pre>",
 "figure": null,
 "choices": [
  "1",
  "2",
  "3",
  "4",
  "5"
 ],
 "answer": 2,
 "explanation": "<p>1 と 3 が2回ずつで並びますが、条件が「≧」なので、後から調べる 3 が残ります。</p><p>前半のループで、値ごとの個数を数えます。count[data[i]] は「data[i] という値の箱に1個入れる」という書き方です。投票箱に票を入れる作業に似ています。</p><table><tr><th>値</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th></tr><tr><td>count</td><td>2</td><td>1</td><td>2</td><td>0</td><td>1</td></tr></table><p>後半のループで、いちばん票の多い値を探します。</p><table><tr><th>i</th><th>count[i]</th><th>count[best]</th><th>≧？</th><th>best</th></tr><tr><td>2</td><td>1</td><td>2</td><td>いいえ</td><td>1</td></tr><tr><td>3</td><td>2</td><td>2</td><td>はい</td><td>3</td></tr><tr><td>4</td><td>0</td><td>2</td><td>いいえ</td><td>3</td></tr><tr><td>5</td><td>1</td><td>2</td><td>いいえ</td><td>3</td></tr></table><p>「＞」と「≧」の違いは、同点のときにだけ表れます。問題を解くときは、必ず確かめましょう。</p>",
 "wrongReasons": [
  "比較が「＞」だった場合の答えです。このプログラムは「≧」なので、同じ個数なら後の値に置き換わります。",
  "値ではなく、最も多く現れた個数（2個）を答えています。",
  null,
  "count[4] は 0 です。4 は1回も現れていません。",
  "最後に調べた値を答えています。count[5] は 1 なので、best は置き換わりません。"
 ],
 "terms": [
  {
   "word": "最頻値（モード）",
   "meaning": "最も多く現れる値です。"
  },
  {
   "word": "添字に値を使う",
   "meaning": "数えたい値を、そのまま配列の要素番号に使う方法です。1回見るだけで集計できます。"
  },
  {
   "word": "同点の扱い",
   "meaning": "最大を探すとき、「＞」なら先に見つけた値、「≧」なら後に見つけた値が残ります。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0013",
 "exam": "B",
 "category": 1,
 "question": "<p>次の記述中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 f を f(6) として呼び出すと，戻り値は <span class=\"blank\"></span> である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: f(整数型: n)\n  整数型: i, j\n  整数型: count ← 0\n  for (i を 1 から n まで 1 ずつ増やす)\n    for (j を i から始めて n を超えない範囲で i ずつ増やす)\n      count ← count ＋ 1\n    endfor\n  endfor\n  return count</pre>",
 "figure": null,
 "choices": [
  "14",
  "6",
  "11",
  "21",
  "36"
 ],
 "answer": 0,
 "explanation": "<p>内側のループは「i の倍数を、n まで数える」動きをします。全部足すと14です。</p><p>飛び石にたとえると、i は歩幅です。歩幅が大きいほど、6番の石までに踏む石は少なくなります。</p><table><tr><th>i（歩幅）</th><th>j の値</th><th>回数</th><th>count</th></tr><tr><td>1</td><td>1, 2, 3, 4, 5, 6</td><td>6</td><td>6</td></tr><tr><td>2</td><td>2, 4, 6</td><td>3</td><td>9</td></tr><tr><td>3</td><td>3, 6</td><td>2</td><td>11</td></tr><tr><td>4</td><td>4</td><td>1</td><td>12</td></tr><tr><td>5</td><td>5</td><td>1</td><td>13</td></tr><tr><td>6</td><td>6</td><td>1</td><td>14</td></tr></table><p>回数は「6 ÷ i の商」と同じです。素数を見つける「エラトステネスのふるい」も、この形のループを使います。</p>",
 "wrongReasons": [
  null,
  "外側のループの回数だけを答えています。内側のループの分も数えます。",
  "i ＝ 1、2、3 の分の 6＋3＋2 で止めた値です。i ＝ 4、5、6 でも、内側は1回ずつ動きます。",
  "j を1ずつ増やした場合の 6＋5＋4＋3＋2＋1 です。このプログラムでは、i ずつ増やします。",
  "内側も毎回6回動くと考えた 6×6 です。"
 ],
 "terms": [
  {
   "word": "二重ループ",
   "meaning": "くり返しの中に、もう1つくり返しがある形です。内側が終わってから、外側が1回進みます。"
  },
  {
   "word": "増分",
   "meaning": "くり返すたびに、変数を増やす量です。"
  },
  {
   "word": "エラトステネスのふるい",
   "meaning": "倍数を順に消していき、残った数を素数とする方法です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0014",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\">a</span> と <span class=\"blank\">b</span> に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は 1 から始まる。</p><p>関数 isSorted は，要素数が 1 以上の整数型の配列 data を受け取り，値が昇順に並んでいるとき true を，そうでないとき false を返す。同じ値が隣り合うときは，昇順に並んでいるとみなす。プログラムでは，配列の領域外を参照してはならないものとする。</p><p>〔プログラム〕</p><pre class=\"code\">○論理型: isSorted(整数型の配列: data)\n  整数型: i\n  /* 要素数が 1 のときは，繰返し処理を実行しない */\n  for (i を 1 から <span class=\"blank\">a</span> まで 1 ずつ増やす)\n    if (<span class=\"blank\">b</span>)\n      return false\n    endif\n  endfor\n  return true</pre>",
 "figure": null,
 "choices": [
  "a：dataの要素数，b：data[i] ＞ data[i ＋ 1]",
  "a：(dataの要素数 － 1)，b：data[i] ≧ data[i ＋ 1]",
  "a：(dataの要素数 － 1)，b：data[i] ＜ data[i ＋ 1]",
  "a：(dataの要素数 － 1)，b：data[i] ＞ data[i ＋ 1]",
  "a：dataの要素数，b：data[i] ＜ data[i ＋ 1]"
 ],
 "answer": 3,
 "explanation": "<p>「隣どうしを比べて、前のほうが大きければ失格」と調べます。隣と比べるので、くり返しは最後の1つ手前までです。</p><p>背の順に並んだ列を確かめるとき、先生は「あなたと、次の人」を順に見比べます。最後の人には「次の人」がいません。だから、5人なら比べる回数は4回です。</p><p>{1, 3, 3, 2} で追ってみましょう。</p><table><tr><th>i</th><th>data[i]</th><th>data[i ＋ 1]</th><th>前が大きい？</th></tr><tr><td>1</td><td>1</td><td>3</td><td>いいえ</td></tr><tr><td>2</td><td>3</td><td>3</td><td>いいえ（同じ値はよい）</td></tr><tr><td>3</td><td>3</td><td>2</td><td>はい → false を返す</td></tr></table><p>1か所でも乱れていれば、すぐに false と決まります。true は、最後まで調べ終わってからでないと決められません。</p>",
 "wrongReasons": [
  "最後に data[要素数 ＋ 1] を見てしまいます。配列の外なので、参照してはいけません。",
  "同じ値が並んだときも false を返します。{1, 2, 2} は昇順とみなすので、true が正解です。",
  "不等号の向きが逆です。正しく並んでいるときに false を返してしまいます。",
  null,
  "配列の外を見てしまううえ、不等号の向きも逆です。"
 ],
 "terms": [
  {
   "word": "配列の領域外参照",
   "meaning": "用意した範囲の外を見てしまう間違いです。異常終了や、脆弱性の原因になります。"
  },
  {
   "word": "早期リターン",
   "meaning": "答えが決まった時点で、関数を終わらせる書き方です。"
  },
  {
   "word": "昇順",
   "meaning": "小さいものから大きいものへ並ぶ順番です。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
},
{
 "id": "B-01-0015",
 "exam": "B",
 "category": 1,
 "question": "<p>次のプログラム中の <span class=\"blank\"></span> に入れる正しい答えを，解答群の中から選べ。</p><p>関数 countYears は，預金額 amount に毎年 rate％ の利息が付くとき，預金額が目標額 target 以上になるまでの年数を返す。利息の 1 円未満は切り捨てる。amount，target 及び rate は正の整数であり，利息は毎年 1 円以上になるものとする。初めから目標額以上のときは 0 を返す。例えば，countYears(1000, 1100, 5) の戻り値は 2 である。</p><p>〔プログラム〕</p><pre class=\"code\">○整数型: countYears(整数型: amount, 整数型: target, 整数型: rate)\n  整数型: years ← 0\n  while (<span class=\"blank\"></span>)\n    amount ← amount ＋ (amount × rate ÷ 100 の商)\n    years ← years ＋ 1\n  endwhile\n  return years</pre>",
 "figure": null,
 "choices": [
  "amount ≦ target",
  "amount ＜ target",
  "amount ＞ target",
  "amount ≧ target",
  "years ＜ target"
 ],
 "answer": 1,
 "explanation": "<p>while には「続ける条件」を書きます。目標に届いていない間は続けたいので、「amount ＜ target」です。</p><p>問題文の「目標額以上になるまで」は、やめる条件です。続ける条件は、その反対になります。</p><p>「おなかがいっぱいになるまで食べる」を while で書くと、「いっぱいでない間、食べる」になるのと同じです。</p><p>countYears(1000, 1100, 5) を追ってみましょう。</p><table><tr><th>判定</th><th>amount ＜ 1100？</th><th>利息</th><th>新しい amount</th><th>years</th></tr><tr><td>1回目</td><td>1000：はい</td><td>50</td><td>1050</td><td>1</td></tr><tr><td>2回目</td><td>1050：はい</td><td>52</td><td>1102</td><td>2</td></tr><tr><td>3回目</td><td>1102：いいえ</td><td></td><td></td><td>2 を返す</td></tr></table><p>2年目の利息は 52.5 円ですが、1円未満を切り捨てて 52 円です。</p>",
 "wrongReasons": [
  "ちょうど目標額になっても、もう1年待ってしまいます。countYears(1000, 1050, 5) は 1 が正解ですが、2 を返します。",
  null,
  "目標に届いていない間に増やしたいのに、条件が逆です。例では、すぐに 0 を返します。",
  "「目標額以上になるまで」という文を、そのまま条件に書いた場合です。while には、続ける条件を書きます。",
  "年数と金額を比べています。単位の違うものを比べても、意味がありません。"
 ],
 "terms": [
  {
   "word": "前判定",
   "meaning": "くり返す前に条件を調べる方式です。最初から条件を満たさなければ、1回も実行しません。"
  },
  {
   "word": "継続条件と終了条件",
   "meaning": "続ける条件と、やめる条件は、互いに反対の関係です。"
  },
  {
   "word": "複利",
   "meaning": "利息にも、次の年の利息が付くことです。"
  }
 ],
 "sources": [
  "自作"
 ],
 "modified": false,
 "similarGroup": null
}
]);
