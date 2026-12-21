# 開発者向け仕様書：ポケモン図鑑

## 概要

ポケモン図鑑は，ポケモンのデータを一覧表示・詳細表示・追加・編集・削除できるWebアプリケーションである．
サーバプログラム`app9.js`の中に，ほかの2システム（[鹿島アントラーズ 選手名鑑](developer_antlers.md)，[妖怪大辞典](developer_yokai.md)）と一緒に実装している．

- 使用技術：Node.js，Express，EJS，CSS
- データはサーバ内の変数（配列`pokemon`）に記録する．データベースは使わない
- `app9.js`の先頭に`"use strict";`を付けている
- リソース名とページ遷移は，授業で作成した京葉線システム（`/keiyo2`）と同じ形にそろえている

## ファイル構成

ファイル | 役割
-|-
`app9.js` | サーバプログラム（3システム共通）
`views/pokemon.ejs` | 一覧ページのテンプレート
`views/pokemon_detail.ejs` | 詳細ページのテンプレート
`views/pokemon_edit.ejs` | 編集フォームのテンプレート
`public/pokemon_new.html` | 追加フォーム（静的HTML）
`public/style.css` | 3システム共通のスタイル
`public/images/pokemon/` | 画像ファイルを置くフォルダ

## データ構造

配列`pokemon`の各要素は，次の項目をもつオブジェクトである．

項目 | 変数名 | 型 | 例 | 値の決め方
-|-|-|-|-
ID | `id` | 数値 | 1 | 自動で付ける（今あるIDの最大値+1）
図鑑番号 | `no` | 数値 | 25 | 入力欄 `no`（type=number）
名前 | `name` | 文字列 | ピカチュウ | 入力欄 `name`
タイプ | `type` | 文字列 | でんき | 入力欄 `type`
高さ | `height` | 数値 | 0.4 | 入力欄 `height`（単位m，小数可）
重さ | `weight` | 数値 | 6.0 | 入力欄 `weight`（単位kg，小数可）
特性 | `ability` | 文字列 | せいでんき | 入力欄 `ability`
夢特性 | `hidden` | 文字列 | ひらいしん | 入力欄 `hidden`（空欄可．空欄のときは「なし」と表示）
HP（種族値） | `hp` | 数値 | 35 | 入力欄 `hp`（1〜255の整数）
こうげき（種族値） | `attack` | 数値 | 55 | 入力欄 `attack`（1〜255の整数）
ぼうぎょ（種族値） | `defense` | 数値 | 40 | 入力欄 `defense`（1〜255の整数）
とくこう（種族値） | `spAttack` | 数値 | 50 | 入力欄 `spAttack`（1〜255の整数）
とくぼう（種族値） | `spDefense` | 数値 | 50 | 入力欄 `spDefense`（1〜255の整数）
すばやさ（種族値） | `speed` | 数値 | 90 | 入力欄 `speed`（1〜255の整数）
画像 | `image` | 文字列 | /public/images/pokemon/25.png | 入力欄 `image`（空欄可）

- 起動時には6匹（フシギダネ，ヒトカゲ，ゼニガメ，ピカチュウ，ミズゴロウ，ガブリアス）のデータが入っている
- `image`には画像ファイルのパス（`public/images/pokemon/`に置いたもの）か，画像のURLを入れる．空文字列のときは「画像なし」と表示する
- `id`は削除しても重複しないように，`nextId()`関数で「今あるIDの最大値+1」を求めて付ける

## ページ遷移

```mermaid
stateDiagram-v2
  [*] --> 一覧
  一覧 --> 詳細:名前をクリック（GET /pokemon/:number）
  一覧 --> 追加フォーム:「ポケモンを追加」（GET /pokemon/create）
  追加フォーム --> 一覧:「追加」（POST /pokemon）
  詳細 --> 編集フォーム:「編集」（GET /pokemon/edit/:number）
  編集フォーム --> 一覧:「更新」（POST /pokemon/update/:number）
  編集フォーム --> 詳細:「詳細に戻る」
  詳細 --> 一覧:「削除」（GET /pokemon/delete/:number）
  詳細 --> 一覧:「一覧に戻る」
```

- 追加・更新・削除の処理のあとは，一覧（`/pokemon`）へリダイレクトする
- `:number`は配列の添字（0から始まる）である．IDとは別のものである
- 全ページの上部にナビゲーションがあり，3システムの一覧へいつでも移動できる

## HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 結果
-|-|-|-
一覧表示 | GET | `/pokemon` | `pokemon.ejs`を表示
追加フォームへ | GET | `/pokemon/create` | `/public/pokemon_new.html`へリダイレクト
詳細表示 | GET | `/pokemon/:number` | `pokemon_detail.ejs`を表示
削除 | GET | `/pokemon/delete/:number` | `/pokemon`へリダイレクト
追加の処理 | POST | `/pokemon` | `/pokemon`へリダイレクト
編集フォーム | GET | `/pokemon/edit/:number` | `pokemon_edit.ejs`を表示
更新の処理 | POST | `/pokemon/update/:number` | `/pokemon`へリダイレクト

### 京葉線システムと異なる点

3システムは，リソース名・ページ遷移ともに互いに完全に同じ形である．京葉線システムとは次の2点だけが異なる．

- 京葉線システムでは追加の処理（`POST /keiyo2`）のあと一覧を直接表示していたが，本システムでは一覧へリダイレクトする．追加・更新・削除の3つの処理のあとの動きをそろえるためと，ブラウザの再読み込みで同じデータが二重に追加されるのを防ぐためである
- 京葉線システムの詳細ページには削除のリンクがなかったが，本システムでは詳細ページから削除できるようにした．削除するデータを確認してから削除できるようにするためである

※ `app9.js`では，`/pokemon/create`を`/pokemon/:number`より前に書いている．後に書くと`create`が`:number`として扱われてしまうためである．

## リソースごとの機能の詳細

### GET `/pokemon`（一覧表示）
配列`pokemon`をテンプレート`pokemon.ejs`に`data`として渡す．テンプレートでは表でID・図鑑番号・名前・タイプと画像（縮小表示）を表示する．名前は詳細ページ`/pokemon/添字`へのリンクにする．表の下に「ポケモンを追加」ボタン（`/pokemon/create`へのリンク）を置く．

### GET `/pokemon/create`（追加フォームへ）
`/public/pokemon_new.html`へリダイレクトする．フォームの送信先は`POST /pokemon`である．

### GET `/pokemon/:number`（詳細表示）
`pokemon[number]`を取り出し，`pokemon_detail.ejs`に`data`（データ）と`id`（添字）として渡す．画面には上から次の順に表示する．

1. 画像（ないときは「画像なし」）
2. ID・画像・種族値以外の項目の表（夢特性が空のときは「なし」）
3. 種族値の表（6項目と合計．値の大きさをバーで表示）
4. 「編集」「削除」「一覧に戻る」のリンク

### GET `/pokemon/delete/:number`（削除）
`pokemon.splice(number, 1)`で配列から1件削除し，一覧へリダイレクトする．

### POST `/pokemon`（追加の処理）
フォームから送られた値で新しいオブジェクトを作り，`push`で配列の末尾に追加する．その後，一覧へリダイレクトする．

パラメータ名 | 内容 | 処理
-|-|-
`no` | 図鑑番号 | Number型に変換して保存
`name` | 名前 | 文字列のまま保存
`type` | タイプ | 文字列のまま保存
`height` | 高さ | Number型に変換して保存
`weight` | 重さ | Number型に変換して保存
`ability` | 特性 | 文字列のまま保存
`hidden` | 夢特性 | 文字列のまま保存（空欄可）
`hp` | HP（種族値） | Number型に変換して保存
`attack` | こうげき（種族値） | Number型に変換して保存
`defense` | ぼうぎょ（種族値） | Number型に変換して保存
`spAttack` | とくこう（種族値） | Number型に変換して保存
`spDefense` | とくぼう（種族値） | Number型に変換して保存
`speed` | すばやさ（種族値） | Number型に変換して保存
`image` | 画像 | 文字列のまま保存（空欄可）

### GET `/pokemon/edit/:number`（編集フォーム）
`pokemon[number]`を`pokemon_edit.ejs`に渡し，入力欄に今の値を入れた状態でフォームを表示する．送信先は`POST /pokemon/update/添字`である．

### POST `/pokemon/update/:number`（更新の処理）
`pokemon[number]`の各項目（`id`以外）を，フォームから送られた値で上書きする．`no`，`height`，`weight`と種族値の6項目は`Number()`で数値に変換する．その後，一覧へリダイレクトする．
