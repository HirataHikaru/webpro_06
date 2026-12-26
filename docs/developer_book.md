# 本棚管理システム 開発者向け仕様書

## 概要

自分の持っている本や読みたい本を登録して，読んだかどうかを管理するためのシステム．
本の一覧，詳細の表示と，本の追加，編集，削除ができる．

この仕様書は，プログラムを読んだり直したりする人向けに書いている．
映画視聴記録システム，雑学図鑑システムとリソース名やページの移り方をそろえている．

使っているファイルは以下の通り．

- app5.js：サーバのプログラム（Node.js，Express）
- views/book.ejs：一覧のページ
- views/book_detail.ejs：詳細のページ
- views/book_edit.ejs：編集のページ
- public/book_new.html：新規登録のページ

データはデータベースではなく，app5.js の中の配列 books に入れている．

## データ構造

books には1冊ずつ次の項目を入れている．

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | 本の番号（1から） |
| title | 文字列 | 書名 |
| author | 文字列 | 著者 |
| genre | 文字列 | ジャンル |
| status | 文字列 | 読書状況（未読，読書中，読了のどれか） |

例

```javascript
{ id:1, title:"DEATH NOTE", author:"大場つぐみ・小畑健", genre:"サスペンス", status:"読了" }
```

## HTTPメソッドとリソース名

| 機能 | メソッド | リソース名 | 処理のあと |
|---|---|---|---|
| 一覧 | GET | /book | book.ejs を表示 |
| 新規登録ページ | GET | /book/create | /public/book_new.html に移動 |
| 詳細 | GET | /book/:number | book_detail.ejs を表示 |
| 登録 | POST | /book | /public/book_new.html に戻る |
| 編集ページ | GET | /book/edit/:number | book_edit.ejs を表示 |
| 更新 | POST | /book/update/:number | /book に戻る |
| 削除 | GET | /book/delete/:number | /book に戻る |

:number には，配列 books の何番目か（0から数える）が入る．
本の id とは違うので注意．1冊目の本は id が1だが，詳細のURLは /book/0 になる．
また，削除すると後ろの本が前につめられるので，同じ本でも番号が変わることがある．

app5.js では /book/create を /book/:number より前に書いている．
後に書くと create が :number として読まれてしまい，うまく動かない．

## ページ遷移

```mermaid
stateDiagram-v2
    [*] --> 一覧
    一覧 --> 詳細 : 書名をクリック
    詳細 --> 一覧 : 本棚に戻る
    一覧 --> 新規登録 : 追加
    新規登録 --> 新規登録 : 登録
    新規登録 --> 一覧 : 本棚に戻る
    詳細 --> 編集 : 編集
    編集 --> 一覧 : 更新
    編集 --> 一覧 : 本棚に戻る
    詳細 --> 一覧 : 削除
```

登録したあとは一覧ではなく，新規登録のページに戻るようにした．
本を何冊か続けて登録するときに，毎回「追加」を押し直さなくてすむからである．
更新と削除のあとは，結果が見えるように一覧に戻る．

## それぞれの機能

### GET /book（一覧）

books をそのまま book.ejs に渡して表示する．
表には ID，書名，著者を出し，書名を詳細ページへのリンクにしている．
リンクの番号は，表の上から 0，1，2…と数えて付けている．

### GET /book/create（新規登録ページ）

/public/book_new.html にリダイレクトする．
book_new.html は書名，著者，ジャンルの入力欄と，読書状況のラジオボタンがあるフォームで，POST で /book に送る．

### GET /book/:number（詳細）

books[:number] の本を book_detail.ejs に渡して表示する．
編集と削除のリンクを作るために，番号（id という名前で渡している）も一緒に渡す．

### POST /book（登録）

req.body から title，author，genre，status を受け取り，books の最後に push で追加する．
id は books.length + 1 にしている．
追加したあと，/public/book_new.html に戻る．

### GET /book/edit/:number（編集ページ）

books[:number] の本を book_edit.ejs に渡して表示する．
入力欄には今のデータを最初から入れておき，読書状況のラジオボタンも今の状況に印を付けておく．
送信先は /book/update/:number である．

### POST /book/update/:number（更新）

req.body の title，author，genre，status で，books[:number] の各項目を上書きする．id は変えない．
上書きしたあと，/book に戻る．

### GET /book/delete/:number（削除）

books.splice(:number, 1) で，その本を配列から消す．
消したあと，/book に戻る．
削除の確認画面はないので，押すとすぐに消える．

## 授業で説明していない技術

### ラジオボタンの checked

`<input type="radio" ... checked>` のように checked を付けると，ページを開いたときに，そのボタンが最初から選ばれた状態になる．
編集ページを開いたときに，今の読書状況のボタンに印が付いているようにするために，book_edit.ejs で使った．

### 三項演算子（? :）と ===

book_edit.ejs では，ラジオボタンごとに次のように書いている．

```
<%= data.status === '未読' ? 'checked' : '' %>
```

「条件 ? A : B」は，条件が正しければ A，違えば B になる書き方である．
ここでは，読書状況が「未読」なら checked と書き，違えば何も書かない．
if 文で書くと3つのボタンそれぞれに何行も必要になるので，1行で書けるこの書き方を使った．
=== は == と同じく2つが等しいかを調べるもので，型も同じかどうかまで調べる．
== は型が違っても等しいとみなすことがあり，思わぬ一致が起きないように，=== を使った．
