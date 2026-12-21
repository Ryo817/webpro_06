# 開発者向け仕様書：妖怪ウォッチ 妖怪大辞典

## 概要

妖怪ウォッチ 妖怪大辞典は，妖怪のデータを一覧表示・詳細表示・追加・編集・削除できるWebアプリケーションである．
サーバプログラム`app9.js`の中に，ほかの2システム（[鹿島アントラーズ 選手名鑑](developer_antlers.md)，[ポケモン図鑑](developer_pokemon.md)）と一緒に実装している．

- 使用技術：Node.js，Express，EJS，CSS
- データはサーバ内の変数（配列`yokai`）に記録する．データベースは使わない
- `app9.js`の先頭に`"use strict";`を付けている
- リソース名とページ遷移は，授業で作成した京葉線システム（`/keiyo2`）と同じ形にそろえている

## ファイル構成

ファイル | 役割
-|-
`app9.js` | サーバプログラム（3システム共通）
`views/yokai.ejs` | 一覧ページのテンプレート
`views/yokai_detail.ejs` | 詳細ページのテンプレート
`views/yokai_edit.ejs` | 編集フォームのテンプレート
`public/yokai_new.html` | 追加フォーム（静的HTML）
`public/style.css` | 3システム共通のスタイル
`public/images/yokai/` | 画像ファイルを置くフォルダ

## データ構造

配列`yokai`の各要素は，次の項目をもつオブジェクトである．

項目 | 変数名 | 型 | 例 | 値の決め方
-|-|-|-|-
ID | `id` | 数値 | 1 | 自動で付ける（今あるIDの最大値+1）
番号 | `no` | 数値 | 93 | 入力欄 `no`（type=number）
名前 | `name` | 文字列 | ジバニャン | 入力欄 `name`
種族 | `tribe` | 文字列 | プリチー | 入力欄 `tribe`
ランク | `rank` | 文字列 | D | 入力欄 `rank`
好物 | `food` | 文字列 | 魚介 | 入力欄 `food`（空欄可．空欄のときは「未登録」と表示）
スキル | `skill` | 文字列 | まえのめり | 入力欄 `skill`（空欄可．空欄のときは「未登録」と表示）
画像 | `image` | 文字列 | /public/images/yokai/jibanyan.png | 入力欄 `image`（空欄可）

- 起動時には4体（ジバニャン，コマさん，コマじろう，ブシニャン）のデータが入っている
- `no`は画面では3桁の0埋め（例：93→「093」）で表示する．`String(no).padStart(3, "0")`を使う
- `image`には画像ファイルのパス（`public/images/yokai/`に置いたもの）か，画像のURLを入れる．空文字列のときは「画像なし」と表示する
- `id`は削除しても重複しないように，`nextId()`関数で「今あるIDの最大値+1」を求めて付ける

## ページ遷移

```mermaid
stateDiagram-v2
  [*] --> 一覧
  一覧 --> 詳細:名前をクリック（GET /yokai/:number）
  一覧 --> 追加フォーム:「妖怪を追加」（GET /yokai/create）
  追加フォーム --> 一覧:「追加」（POST /yokai）
  詳細 --> 編集フォーム:「編集」（GET /yokai/edit/:number）
  編集フォーム --> 一覧:「更新」（POST /yokai/update/:number）
  編集フォーム --> 詳細:「詳細に戻る」
  詳細 --> 一覧:「削除」（GET /yokai/delete/:number）
  詳細 --> 一覧:「一覧に戻る」
```

- 追加・更新・削除の処理のあとは，一覧（`/yokai`）へリダイレクトする
- `:number`は配列の添字（0から始まる）である．IDとは別のものである
- 全ページの上部にナビゲーションがあり，3システムの一覧へいつでも移動できる

## HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 結果
-|-|-|-
一覧表示 | GET | `/yokai` | `yokai.ejs`を表示
追加フォームへ | GET | `/yokai/create` | `/public/yokai_new.html`へリダイレクト
詳細表示 | GET | `/yokai/:number` | `yokai_detail.ejs`を表示
削除 | GET | `/yokai/delete/:number` | `/yokai`へリダイレクト
追加の処理 | POST | `/yokai` | `/yokai`へリダイレクト
編集フォーム | GET | `/yokai/edit/:number` | `yokai_edit.ejs`を表示
更新の処理 | POST | `/yokai/update/:number` | `/yokai`へリダイレクト

### 京葉線システムと異なる点

3システムは，リソース名・ページ遷移ともに互いに完全に同じ形である．京葉線システムとは次の2点だけが異なる．

- 京葉線システムでは追加の処理（`POST /keiyo2`）のあと一覧を直接表示していたが，本システムでは一覧へリダイレクトする．追加・更新・削除の3つの処理のあとの動きをそろえるためと，ブラウザの再読み込みで同じデータが二重に追加されるのを防ぐためである
- 京葉線システムの詳細ページには削除のリンクがなかったが，本システムでは詳細ページから削除できるようにした．削除するデータを確認してから削除できるようにするためである

※ `app9.js`では，`/yokai/create`を`/yokai/:number`より前に書いている．後に書くと`create`が`:number`として扱われてしまうためである．

## リソースごとの機能の詳細

### GET `/yokai`（一覧表示）
配列`yokai`をテンプレート`yokai.ejs`に`data`として渡す．テンプレートでは表でID・番号・名前・種族と画像（縮小表示）を表示する．名前は詳細ページ`/yokai/添字`へのリンクにする．表の下に「妖怪を追加」ボタン（`/yokai/create`へのリンク）を置く．

### GET `/yokai/create`（追加フォームへ）
`/public/yokai_new.html`へリダイレクトする．フォームの送信先は`POST /yokai`である．

### GET `/yokai/:number`（詳細表示）
`yokai[number]`を取り出し，`yokai_detail.ejs`に`data`（データ）と`id`（添字）として渡す．画面には上から次の順に表示する．

1. 画像（ないときは「画像なし」）
2. ID・画像以外の項目の表（番号は3桁表示．好物・スキルが空のときは「未登録」）
3. 「編集」「削除」「一覧に戻る」のリンク

### GET `/yokai/delete/:number`（削除）
`yokai.splice(number, 1)`で配列から1件削除し，一覧へリダイレクトする．

### POST `/yokai`（追加の処理）
フォームから送られた値で新しいオブジェクトを作り，`push`で配列の末尾に追加する．その後，一覧へリダイレクトする．

パラメータ名 | 内容 | 処理
-|-|-
`no` | 番号 | Number型に変換して保存
`name` | 名前 | 文字列のまま保存
`tribe` | 種族 | 文字列のまま保存
`rank` | ランク | 文字列のまま保存
`food` | 好物 | 文字列のまま保存（空欄可）
`skill` | スキル | 文字列のまま保存（空欄可）
`image` | 画像 | 文字列のまま保存（空欄可）

### GET `/yokai/edit/:number`（編集フォーム）
`yokai[number]`を`yokai_edit.ejs`に渡し，入力欄に今の値を入れた状態でフォームを表示する．送信先は`POST /yokai/update/添字`である．

### POST `/yokai/update/:number`（更新の処理）
`yokai[number]`の各項目（`id`以外）を，フォームから送られた値で上書きする．`no`は`Number()`で数値に変換する．その後，一覧へリダイレクトする．
