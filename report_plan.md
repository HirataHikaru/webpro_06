# レポート用システムの計画

## システム1：本棚管理システム

### 対象
自分が持っている本や読みたい本を記録し，読書状況を管理するシステム

### スキーマ
| 項目名 | 型 | 説明 |
|---|---|---|
| id | 数値 | 通し番号 |
| title | 文字列 | 書名 |
| author | 文字列 | 著者 |
| genre | 文字列 | ジャンル |
| status | 文字列 | 読書状況（未読・読書中・読了から選択） |

### リソース名
| 機能 | 表示・フォーム | 実際の処理 |
|---|---|---|
| 一覧 | GET /book | |
| 新規登録 | GET /book/create | POST /book |
| 詳細表示 | GET /book/:number | |
| 削除 | | GET /book/delete/:number |
| 編集・更新 | GET /book/edit/:number | POST /book/update/:number |

### ページ遷移
```mermaid
stateDiagram-v2
    state "一覧 GET /book" as list
    state "詳細表示 GET /book/:number" as detail
    state "新規登録 GET /book/create" as create
    state "新規登録処理 POST /book" as insert
    state "編集 GET /book/edit/:number" as edit
    state "更新処理 POST /book/update/:number" as update
    state "削除処理 GET /book/delete/:number" as delete
    [*] --> list
    list --> detail : 名前をクリック
    detail --> list : 一覧に戻る
    list --> create : 追加
    create --> insert : 登録
    insert --> create : 続けて登録
    create --> list : 一覧に戻る
    detail --> edit : 編集
    edit --> update : 更新
    update --> list
    edit --> list : 一覧に戻る
    detail --> delete : 削除
    delete --> list
```

## システム2：映画視聴記録システム

### 対象
自分が見た映画を記録し，評価を付けて振り返るシステム

### スキーマ
| 項目名 | 型 | 説明 |
|---|---|---|
| id | 数値 | 通し番号 |
| title | 文字列 | タイトル |
| director | 文字列 | 監督 |
| year | 数値 | 公開年 |
| rating | 数値 | 評価（1〜5の5段階） |

### リソース名
| 機能 | 表示・フォーム | 実際の処理 |
|---|---|---|
| 一覧 | GET /movie | |
| 新規登録 | GET /movie/create | POST /movie |
| 詳細表示 | GET /movie/:number | |
| 削除 | | GET /movie/delete/:number |
| 編集・更新 | GET /movie/edit/:number | POST /movie/update/:number |

### ページ遷移
```mermaid
stateDiagram-v2
    state "一覧 GET /movie" as list
    state "詳細表示 GET /movie/:number" as detail
    state "新規登録 GET /movie/create" as create
    state "新規登録処理 POST /movie" as insert
    state "編集 GET /movie/edit/:number" as edit
    state "更新処理 POST /movie/update/:number" as update
    state "削除処理 GET /movie/delete/:number" as delete
    [*] --> list
    list --> detail : 名前をクリック
    detail --> list : 一覧に戻る
    list --> create : 追加
    create --> insert : 登録
    insert --> create : 続けて登録
    create --> list : 一覧に戻る
    detail --> edit : 編集
    edit --> update : 更新
    update --> list
    edit --> list : 一覧に戻る
    detail --> delete : 削除
    delete --> list
```

## システム3：雑学図鑑システム

### 対象
知った雑学を記録し，一覧から興味のある雑学の内容を読めるシステム

### スキーマ
| 項目名 | 型 | 説明 |
|---|---|---|
| id | 数値 | 通し番号 |
| title | 文字列 | 雑学のタイトル |
| content | 文字列 | 雑学の内容 |
| genre | 文字列 | ジャンル（動物・歴史など） |
| hee | 数値 | へぇ度（1〜5の5段階） |

### リソース名
| 機能 | 表示・フォーム | 実際の処理 |
|---|---|---|
| 一覧 | GET /trivia | |
| 新規登録 | GET /trivia/create | POST /trivia |
| 詳細表示 | GET /trivia/:number | |
| 削除 | | GET /trivia/delete/:number |
| 編集・更新 | GET /trivia/edit/:number | POST /trivia/update/:number |

### ページ遷移
```mermaid
stateDiagram-v2
    state "一覧 GET /trivia" as list
    state "詳細表示 GET /trivia/:number" as detail
    state "新規登録 GET /trivia/create" as create
    state "新規登録処理 POST /trivia" as insert
    state "編集 GET /trivia/edit/:number" as edit
    state "更新処理 POST /trivia/update/:number" as update
    state "削除処理 GET /trivia/delete/:number" as delete
    [*] --> list
    list --> detail : 名前をクリック
    detail --> list : 一覧に戻る
    list --> create : 追加
    create --> insert : 登録
    insert --> create : 続けて登録
    create --> list : 一覧に戻る
    detail --> edit : 編集
    edit --> update : 更新
    update --> list
    edit --> list : 一覧に戻る
    detail --> delete : 削除
    delete --> list
```