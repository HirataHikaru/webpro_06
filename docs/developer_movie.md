# 映画視聴記録システム 開発者向け仕様書

## 概要

見た映画を登録して，自分の評価（1〜5）を付けて記録しておくためのシステム．
映画の一覧，詳細の表示と，映画の追加，編集，削除ができる．

この仕様書は，プログラムを読んだり直したりする人向けに書いている．
本棚管理システム，雑学図鑑システムとリソース名やページの移り方をそろえている．

使っているファイルは以下の通り．

- app5.js：サーバのプログラム（Node.js，Express）
- views/movie.ejs：一覧のページ
- views/movie_detail.ejs：詳細のページ
- views/movie_edit.ejs：編集のページ
- public/movie_new.html：新規登録のページ

データはデータベースではなく，app5.js の中の配列 movies に入れている．

## データ構造

movies には1本ずつ次の項目を入れている．

| 項目名 | 型 | 内容 |
|---|---|---|
| id | 数値 | 映画の番号（1から） |
| title | 文字列 | タイトル |
| director | 文字列 | 監督 |
| year | 数値 | 公開年 |
| rating | 数値 | 評価（1〜5） |

例

```javascript
{ id:1, title:"千と千尋の神隠し", director:"宮崎駿", year:2001, rating:5 }
```

## HTTPメソッドとリソース名

| 機能 | メソッド | リソース名 | 処理のあと |
|---|---|---|---|
| 一覧 | GET | /movie | movie.ejs を表示 |
| 新規登録ページ | GET | /movie/create | /public/movie_new.html に移動 |
| 詳細 | GET | /movie/:number | movie_detail.ejs を表示 |
| 登録 | POST | /movie | /public/movie_new.html に戻る |
| 編集ページ | GET | /movie/edit/:number | movie_edit.ejs を表示 |
| 更新 | POST | /movie/update/:number | /movie に戻る |
| 削除 | GET | /movie/delete/:number | /movie に戻る |

:number には，配列 movies の何番目か（0から数える）が入る．
映画の id とは違うので注意．1本目の映画は id が1だが，詳細のURLは /movie/0 になる．
また，削除すると後ろの映画が前につめられるので，同じ映画でも番号が変わることがある．

app5.js では /movie/create を /movie/:number より前に書いている．
後に書くと create が :number として読まれてしまい，うまく動かない．

## ページ遷移

```mermaid
stateDiagram-v2
    [*] --> 一覧
    一覧 --> 詳細 : タイトルをクリック
    詳細 --> 一覧 : 映画一覧に戻る
    一覧 --> 新規登録 : 追加
    新規登録 --> 新規登録 : 登録
    新規登録 --> 一覧 : 映画一覧に戻る
    詳細 --> 編集 : 編集
    編集 --> 一覧 : 更新
    編集 --> 一覧 : 映画一覧に戻る
    詳細 --> 一覧 : 削除
```

ページの移り方は本棚管理システムと同じにしている．
登録したあとは，続けて登録しやすいように新規登録のページに戻る．
更新と削除のあとは，結果が見えるように一覧に戻る．

## それぞれの機能

### GET /movie（一覧）

movies をそのまま movie.ejs に渡して表示する．
表には ID，タイトル，評価を出し，タイトルを詳細ページへのリンクにしている．
リンクの番号は，表の上から 0，1，2…と数えて付けている．

### GET /movie/create（新規登録ページ）

/public/movie_new.html にリダイレクトする．
movie_new.html はタイトル，監督，公開年，評価の入力欄があるフォームで，POST で /movie に送る．
公開年と評価は数字の入力欄にしていて，評価は1〜5しか入れられないようにしている．

### GET /movie/:number（詳細）

movies[:number] の映画を movie_detail.ejs に渡して表示する．
編集と削除のリンクを作るために，番号（id という名前で渡している）も一緒に渡す．

### POST /movie（登録）

req.body から title，director，year，rating を受け取り，movies の最後に push で追加する．
req.body の値は文字列で届くので，year と rating は Number() で数値に直している．
id は movies.length + 1 にしている．
追加したあと，/public/movie_new.html に戻る．

### GET /movie/edit/:number（編集ページ）

movies[:number] の映画を movie_edit.ejs に渡して表示する．
入力欄には今のデータを最初から入れておく．
送信先は /movie/update/:number である．

### POST /movie/update/:number（更新）

req.body の title，director，year，rating で，movies[:number] の各項目を上書きする．
year と rating は Number() で数値に直す．id は変えない．
上書きしたあと，/movie に戻る．

### GET /movie/delete/:number（削除）

movies.splice(:number, 1) で，その映画を配列から消す．
消したあと，/movie に戻る．
削除の確認画面はないので，押すとすぐに消える．

## 授業で説明していない技術

### input の min と max

`<input type="number" min="1" max="5">` のように書くと，数字の入力欄に入れられる数の範囲を決められる．
範囲の外の数を入れて登録しようとすると，ブラウザが送信を止めてメッセージを出してくれる．
評価は1〜5の5段階にしたかったので，movie_new.html と movie_edit.ejs の評価の欄で使った．
