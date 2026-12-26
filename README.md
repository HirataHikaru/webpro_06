# webpro_06

Webプログラミングのレポートで作ったシステムです．
京葉線のアプリ（授業の例）以外に，次の3つのWebアプリを作りました．

| システム | 内容 | URL（起動後） |
|---|---|---|
| 本棚管理システム | 持っている本や読みたい本と，その読書状況を記録する | http://localhost:8080/book |
| 映画視聴記録システム | 見た映画と，自分の評価（1〜5）を記録する | http://localhost:8080/movie |
| 雑学図鑑システム | 知った雑学と，へぇ度（1〜5）を記録する | http://localhost:8080/trivia |

3つとも，一覧表示，詳細表示，追加，編集，削除ができます．
リソース名とページの移り方は3つでそろえています．

## ソースコード

https://github.com/HirataHikaru/webpro_06

サーバのプログラムは app5.js です．

## 仕様書

- 利用者向け
  - [利用者向け仕様書（本棚管理システム）](docs/user.md)
- 管理者向け
  - [管理者向け仕様書](docs/admin.md)
- 開発者向け
  - [本棚管理システム](docs/developer_book.md)
  - [映画視聴記録システム](docs/developer_movie.md)
  - [雑学図鑑システム](docs/developer_trivia.md)

## 起動のしかた（かんたんに）

```
npm install
node app5.js
```

くわしくは[管理者向け仕様書](docs/admin.md)を見てください．

## そのほかのファイル

- [tasks.md](tasks.md)：レポート作業のタスクリスト
- [spec.md](spec.md)：最初に考えた開発者向け仕様書（仮）
