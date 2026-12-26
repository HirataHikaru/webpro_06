# 管理者向け仕様書

## 概要

このシステムは，本棚管理システム，映画視聴記録システム，雑学図鑑システムの3つのWebアプリをまとめたものである．
3つとも1つのプログラム（app5.js）で動いていて，1回起動すれば3つとも使えるようになる．

この仕様書は，このシステムを自分のパソコンで動かす人向けに書いている．
手順は Mac で確認した．

## 必要なもの

- Node.js（npm も一緒に入る）
- Git
- Webブラウザ（Chrome，Safari など）

Node.js が入っていない場合は，授業（第1回）の手順で入れる．

1. Homebrew を入れる（すでに入っていれば不要）

```
/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
( echo; echo 'eval "$(/opt/homebrew/bin/brew shellenv)"') >> ~/.zprofile
eval "$(/opt/homebrew/bin/brew shellenv)"
```

2. nodebrew を入れる

```
brew install nodebrew
nodebrew setup
echo 'export PATH=$HOME/.nodebrew/current/bin:$PATH' >> ~/.zshrc
source ~/.zshrc
```

3. Node.js を入れる（nodebrew ls で表示されたバージョンを nodebrew use で指定する）

```
nodebrew install stable
nodebrew ls
nodebrew use v26.9.0
npm install -g npm
```

入ったかどうかは次のコマンドで確認できる．バージョンが表示されればよい．

```
node -v
```

## インストール方法

1. ターミナルで，システムを置きたいフォルダに移動する
2. GitHub からソースコードを持ってくる

```
git clone https://github.com/HirataHikaru/webpro_06.git
```

3. できたフォルダに移動して，必要なパッケージ（express と ejs）を入れる

```
cd webpro_06
npm install
```

npm install は最初に1回だけやればよい．

## 起動方法

webpro_06 フォルダで次のコマンドを実行する．

```
node app5.js
```

`Example app listening on port 8080!` と表示されたら起動できている．
このターミナルは閉じずにそのままにしておく．

起動したら，ブラウザで次のURLを開くと，それぞれのシステムが使える．

| システム | URL |
|---|---|
| 本棚管理システム | http://localhost:8080/book |
| 映画視聴記録システム | http://localhost:8080/movie |
| 雑学図鑑システム | http://localhost:8080/trivia |

注意：package.json の start は app4.js になっているので，npm start ではこのシステムは起動しない．必ず node app5.js で起動する．

## 起動できない場合

| 出てくるエラー | 原因 | 対処 |
|---|---|---|
| `Cannot find module 'express'` | npm install をしていない | webpro_06 フォルダで npm install をする |
| `EADDRINUSE: address already in use :::8080` | すでに別のプログラムが8080番ポートを使っている（前に起動したものが残っているなど） | 前に起動したターミナルで Ctrl+C を押して止めてから，もう一度起動する |
| `command not found: node` | Node.js が入っていない | 「必要なもの」の手順で Node.js を入れる |

## 終了方法

起動したターミナルで Ctrl+C を押す．
ターミナルを閉じても止まる．

## 分かっている不具合

- データは app5.js の中の配列に入れているだけなので，サーバを止めると，追加・編集・削除した内容は消えて最初の状態に戻る．
- 削除したあとに新しく登録すると，ID が他のデータと同じ番号になることがある（ID を「今の件数＋1」で決めているため）．
- 削除の確認画面がないので，削除を押すとすぐに消える．
- URLの番号に存在しない番号（例：/book/99）を入れると，エラーの画面（Cannot read properties of undefined）が出る．
- 削除のURLの番号に数字以外や負の数を入れると，別のデータが消える（例：/book/delete/abc では1件目，/book/delete/-1 では最後のデータが消える）．番号を確かめずに splice しているため．映画と雑学も同じ．
