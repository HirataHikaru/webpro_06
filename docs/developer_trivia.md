# 雑学図鑑システム 開発者向け仕様書

## 概要

知った雑学を登録して，あとから読み返せるようにするためのシステム．
雑学ごとに「へぇ度」（1〜5）を付けられる．
雑学の一覧，詳細の表示と，雑学の追加，編集，削除ができる．

この仕様書は，プログラムを読んだり直したりする人向けに書いている．
本棚管理システム，映画視聴記録システムとリソース名やページの移り方をそろえている．

使っているファイルは以下の通り．

- app5.js：サーバのプログラム（Node.js，Express）
- views/trivia.ejs：一覧のページ
- views/trivia_detail.ejs：詳細のページ
- views/trivia_edit.ejs：編集のページ
- public/trivia_new.html：新規登録のページ

データはデータベースではなく，app5.js の中の配列 trivia に入れている．

## データ構造

trivia には1件ずつ次の項目を入れている．

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | 雑学の番号（1から） |
| title | 文字列 | 雑学のタイトル |
| content | 文字列 | 雑学の内容 |
| genre | 文字列 | ジャンル |
| hee | 数値 | へぇ度（1〜5） |

例

```javascript
{ id:3, title:"「だめ」は囲碁用語", content:"囲碁の「駄目」は，どちらが打っても得にならない場所のこと．そこから「無駄」「してはいけない」の意味に広がった．「駄目押し」も囲碁が元．", genre:"言葉", hee:4 }
```

## HTTPメソッドとリソース名

| 機能 | メソッド | リソース名 | 処理のあと |
|---|---|---|---|
| 一覧 | GET | /trivia | trivia.ejs を表示 |
| 新規登録ページ | GET | /trivia/create | /public/trivia_new.html に移動 |
| 詳細 | GET | /trivia/:number | trivia_detail.ejs を表示 |
| 登録 | POST | /trivia | /public/trivia_new.html に戻る |
| 編集ページ | GET | /trivia/edit/:number | trivia_edit.ejs を表示 |
| 更新 | POST | /trivia/update/:number | /trivia に戻る |
| 削除 | GET | /trivia/delete/:number | /trivia に戻る |

:number には，配列 trivia の何番目か（0から数える）が入る．
雑学の id とは違うので注意．1件目の雑学は id が1だが，詳細のURLは /trivia/0 になる．
また，削除すると後ろの雑学が前につめられるので，同じ雑学でも番号が変わることがある．

app5.js では /trivia/create を /trivia/:number より前に書いている．
後に書くと create が :number として読まれてしまい，うまく動かない．

## ページ遷移

```mermaid
stateDiagram-v2
    [*] --> 一覧
    一覧 --> 詳細 : タイトルをクリック
    詳細 --> 一覧 : 雑学一覧に戻る
    一覧 --> 新規登録 : 追加
    新規登録 --> 新規登録 : 登録
    新規登録 --> 一覧 : 雑学一覧に戻る
    詳細 --> 編集 : 編集
    編集 --> 一覧 : 更新
    編集 --> 一覧 : 雑学一覧に戻る
    詳細 --> 一覧 : 削除
```

ページの移り方は本棚管理システムと同じにしている．
一覧にはタイトルとへぇ度だけを出し，内容は詳細ページで読むようにした．
内容は文章が長いので，一覧に全部出すと見づらくなるからである．

## それぞれの機能

### GET /trivia（一覧）

trivia をそのまま trivia.ejs に渡して表示する．
表には ID，タイトル，へぇ度を出し，タイトルを詳細ページへのリンクにしている．
リンクの番号は，表の上から 0，1，2…と数えて付けている．

### GET /trivia/create（新規登録ページ）

/public/trivia_new.html にリダイレクトする．
trivia_new.html はタイトル，内容，ジャンル，へぇ度の入力欄があるフォームで，POST で /trivia に送る．
へぇ度は数字の入力欄で，1〜5しか入れられないようにしている．

### GET /trivia/:number（詳細）

trivia[:number] の雑学を trivia_detail.ejs に渡して表示する．
編集と削除のリンクを作るために，番号（id という名前で渡している）も一緒に渡す．

### POST /trivia（登録）

req.body から title，content，genre，hee を受け取り，trivia の最後に push で追加する．
hee は Number() で数値に直している．
id は trivia.length + 1 にしている．
追加したあと，/public/trivia_new.html に戻る．

### GET /trivia/edit/:number（編集ページ）

trivia[:number] の雑学を trivia_edit.ejs に渡して表示する．
入力欄には今のデータを最初から入れておく．
送信先は /trivia/update/:number である．

### POST /trivia/update/:number（更新）

req.body の title，content，genre，hee で，trivia[:number] の各項目を上書きする．
hee は Number() で数値に直す．id は変えない．
上書きしたあと，/trivia に戻る．

### GET /trivia/delete/:number（削除）

trivia.splice(:number, 1) で，その雑学を配列から消す．
消したあと，/trivia に戻る．
削除の確認画面はないので，押すとすぐに消える．

## 授業で説明していない技術

### input の min と max

`<input type="number" min="1" max="5">` のように書くと，数字の入力欄に入れられる数の範囲を決められる．
範囲の外の数を入れて登録しようとすると，ブラウザが送信を止めてメッセージを出してくれる．
へぇ度は1〜5の5段階にしたかったので，trivia_new.html と trivia_edit.ejs のへぇ度の欄で使った．

### input の size

`<input type="text" size="60">` のように書くと，入力欄の横幅を文字数で決められる．
雑学の内容は長い文章になるので，trivia_new.html と trivia_edit.ejs の内容の欄を広くするために使った．
