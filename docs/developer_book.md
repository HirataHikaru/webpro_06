# 本棚管理システム 開発者向け仕様書

## 概要

自分の持っている本や読みたい本を登録して，読んだかどうかを管理するためのシステム．
本の一覧，詳細の表示と，本の追加，編集，削除ができる．

この仕様書は，プログラムを読んだり直したりする人向けに書いている．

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
