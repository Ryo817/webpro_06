# 開発者向け仕様書：鹿島アントラーズ 選手名鑑

## 概要

鹿島アントラーズ 選手名鑑は，選手のデータを一覧表示・詳細表示・追加・編集・削除できるWebアプリケーションである．
サーバプログラム`app9.js`の中に，ほかの2システム（[ポケモン図鑑](developer_pokemon.md)，[妖怪大辞典](developer_yokai.md)）と一緒に実装している．

- 使用技術：Node.js，Express，EJS，CSS
- データはサーバ内の変数（配列`antlers`）に記録する．データベースは使わない
- `app9.js`の先頭に`"use strict";`を付けている
- リソース名とページ遷移は，授業で作成した京葉線システム（`/keiyo2`）と同じ形にそろえている

## ファイル構成

ファイル | 役割
-|-
`app9.js` | サーバプログラム（3システム共通）
`views/antlers.ejs` | 一覧ページのテンプレート
`views/antlers_detail.ejs` | 詳細ページのテンプレート
`views/antlers_edit.ejs` | 編集フォームのテンプレート
`public/antlers_new.html` | 追加フォーム（静的HTML）
`public/style.css` | 3システム共通のスタイル

## データ構造

配列`antlers`の各要素は，次の項目をもつオブジェクトである．

項目 | 変数名 | 型 | 例 | 値の決め方
-|-|-|-|-
ID | `id` | 数値 | 1 | 自動で付ける（今あるIDの最大値+1）
背番号 | `number` | 数値 | 40 | 入力欄 `number`（type=number）
選手名 | `name` | 文字列 | 鈴木優磨 | 入力欄 `name`
ポジション | `position` | 文字列 | FW | 入力欄 `position`（GK/DF/MF/FW）
身長 | `height` | 数値 | 185 | 入力欄 `height`（単位cm，空欄可．空欄のときは空文字列）
体重 | `weight` | 数値 | 78 | 入力欄 `weight`（単位kg，空欄可．空欄のときは空文字列）
経歴 | `career` | 文字列 | 2016年 鹿島アントラーズ加入 | 入力欄 `career`（textarea，複数行可，空欄可）

- 起動時には31人（2026年シーズンの登録選手）のデータが入っている
- `id`は削除しても重複しないように，`nextId()`関数で「今あるIDの最大値+1」を求めて付ける

## ページ遷移

```mermaid
stateDiagram-v2
  [*] --> 一覧
  一覧 --> 詳細:名前をクリック（GET /antlers/:number）
  一覧 --> 追加フォーム:「選手を追加」（GET /antlers/create）
  追加フォーム --> 一覧:「追加」（POST /antlers）
  詳細 --> 編集フォーム:「編集」（GET /antlers/edit/:number）
  編集フォーム --> 一覧:「更新」（POST /antlers/update/:number）
  編集フォーム --> 詳細:「詳細に戻る」
  詳細 --> 一覧:「削除」（GET /antlers/delete/:number）
  詳細 --> 一覧:「一覧に戻る」
```

- 追加・更新・削除の処理のあとは，一覧（`/antlers`）へリダイレクトする
- `:number`は配列の添字（0から始まる）である．IDとは別のものである
- 全ページの上部にナビゲーションがあり，3システムの一覧へいつでも移動できる

## HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 結果
-|-|-|-
一覧表示 | GET | `/antlers` | `antlers.ejs`を表示
追加フォームへ | GET | `/antlers/create` | `/public/antlers_new.html`へリダイレクト
詳細表示 | GET | `/antlers/:number` | `antlers_detail.ejs`を表示
削除 | GET | `/antlers/delete/:number` | `/antlers`へリダイレクト
追加の処理 | POST | `/antlers` | `/antlers`へリダイレクト
編集フォーム | GET | `/antlers/edit/:number` | `antlers_edit.ejs`を表示
更新の処理 | POST | `/antlers/update/:number` | `/antlers`へリダイレクト

### 京葉線システムと異なる点

3システムは，リソース名・ページ遷移ともに互いに完全に同じ形である．京葉線システムとは次の2点だけが異なる．

- 京葉線システムでは追加の処理（`POST /keiyo2`）のあと一覧を直接表示していたが，本システムでは一覧へリダイレクトする．追加・更新・削除の3つの処理のあとの動きをそろえるためと，ブラウザの再読み込みで同じデータが二重に追加されるのを防ぐためである
- 京葉線システムの詳細ページには削除のリンクがなかったが，本システムでは詳細ページから削除できるようにした．削除するデータを確認してから削除できるようにするためである

※ `app9.js`では，`/antlers/create`を`/antlers/:number`より前に書いている．後に書くと`create`が`:number`として扱われてしまうためである．

## リソースごとの機能の詳細

### GET `/antlers`（一覧表示）
配列`antlers`をテンプレート`antlers.ejs`に`data`として渡す．テンプレートでは表でID・背番号・選手名・ポジションを表示する．名前は詳細ページ`/antlers/添字`へのリンクにする．表の下に「選手を追加」ボタン（`/antlers/create`へのリンク）を置く．

### GET `/antlers/create`（追加フォームへ）
`/public/antlers_new.html`へリダイレクトする．フォームの送信先は`POST /antlers`である．

### GET `/antlers/:number`（詳細表示）
`antlers[number]`を取り出し，`antlers_detail.ejs`に`data`（データ）と`id`（添字）として渡す．画面には上から次の順に表示する．

1. ID・経歴以外の項目の表（身長・体重が空のときは「未登録」）
2. 経歴（改行をそのまま表示．空のときは「未登録」）
3. 「編集」「削除」「一覧に戻る」のリンク

### GET `/antlers/delete/:number`（削除）
`antlers.splice(number, 1)`で配列から1件削除し，一覧へリダイレクトする．

### POST `/antlers`（追加の処理）
フォームから送られた値で新しいオブジェクトを作り，`push`で配列の末尾に追加する．その後，一覧へリダイレクトする．

パラメータ名 | 内容 | 処理
-|-|-
`number` | 背番号 | Number型に変換して保存
`name` | 選手名 | 文字列のまま保存
`position` | ポジション | 文字列のまま保存
`height` | 身長 | `toNumber()`で，空欄なら空文字列，入力があれば数値にして保存
`weight` | 体重 | `toNumber()`で，空欄なら空文字列，入力があれば数値にして保存
`career` | 経歴 | 文字列のまま保存（改行を含んでよい，空欄可）

### GET `/antlers/edit/:number`（編集フォーム）
`antlers[number]`を`antlers_edit.ejs`に渡し，入力欄に今の値を入れた状態でフォームを表示する．送信先は`POST /antlers/update/添字`である．

### POST `/antlers/update/:number`（更新の処理）
`antlers[number]`の各項目（`id`以外）を，フォームから送られた値で上書きする．`number`は`Number()`で，`height`と`weight`は`toNumber()`で数値に変換する．その後，一覧へリダイレクトする．
