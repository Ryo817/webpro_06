# 開発者向け仕様書（仮）

## 概要

本システムは，以下の3つのデータを一覧表示・詳細表示・追加・削除・編集できるWebアプリケーションである．
京葉線システム（keiyo2）と同じリソース名・ページ遷移の形にそろえている．

システム | リソース名の先頭 | 内容
-|-|-
鹿島アントラーズ選手 | `/antlers` | 選手の背番号・名前・ポジションなど
ポケモン図鑑 | `/pokemon` | ポケモンの図鑑番号・名前・タイプなど
妖怪ウォッチ図鑑 | `/yokai` | 妖怪の番号・名前・種族・ランクなど

- Node.js + Express + EJSで作成する
- データはサーバ内の変数（配列）に記録する
- JSファイルの先頭に`"use strict";`を付ける

## データ構造

### 鹿島アントラーズ選手（変数 `antlers`）

項目 | 変数名 | 型 | 例
-|-|-|-
ID | `id` | 数値 | 1
背番号 | `number` | 数値 | 40
選手名 | `name` | 文字列 | 鈴木優磨
ポジション | `position` | 文字列 | FW

### ポケモン図鑑（変数 `pokemon`）

項目 | 変数名 | 型 | 例
-|-|-|-
ID | `id` | 数値 | 1
図鑑番号 | `no` | 数値 | 25
名前 | `name` | 文字列 | ピカチュウ
タイプ | `type` | 文字列 | でんき

### 妖怪ウォッチ図鑑（変数 `yokai`）

項目 | 変数名 | 型 | 例
-|-|-|-
ID | `id` | 数値 | 1
番号 | `no` | 数値 | 1
名前 | `name` | 文字列 | ジバニャン
種族 | `tribe` | 文字列 | プリチー
ランク | `rank` | 文字列 | D

## ページ遷移

3つのシステムで共通の遷移とする．図は`/pokemon`の例である．

```mermaid
flowchart LR
  list[一覧<br>GET /pokemon]
  detail[詳細<br>GET /pokemon/:number]
  form[追加フォーム<br>/public/pokemon_new.html]
  edit[編集フォーム<br>GET /pokemon/edit/:number]

  list -- 名前をクリック --> detail
  list -- 追加リンク<br>GET /pokemon/create --> form
  form -- 送信<br>POST /pokemon --> list
  detail -- 削除リンク<br>GET /pokemon/delete/:number --> list
  detail -- 編集リンク --> edit
  edit -- 送信<br>POST /pokemon/update/:number --> list
  detail -- 戻る --> list
```

- 追加・削除・編集のあとは，一覧ページを表示する
- `:number`は配列の添字（0から始まる）である

## HTTPメソッドとリソース名一覧

機能 | メソッド | リソース名 | 表示するページ
-|-|-|-
一覧表示 | GET | `/pokemon` | `pokemon.ejs`
追加フォームへ | GET | `/pokemon/create` | `/public/pokemon_new.html`へリダイレクト
詳細表示 | GET | `/pokemon/:number` | `pokemon_detail.ejs`
削除 | GET | `/pokemon/delete/:number` | `/pokemon`へリダイレクト
追加の処理 | POST | `/pokemon` | `/pokemon`へリダイレクト
編集フォーム | GET | `/pokemon/edit/:number` | `pokemon_edit.ejs`
更新の処理 | POST | `/pokemon/update/:number` | `/pokemon`へリダイレクト

※ `/antlers`，`/yokai`も同じ形である（`pokemon`の部分を置き換える）．
※ `/pokemon/create`は`/pokemon/:number`より前に書く（`create`が`:number`として扱われないようにするため）．

## リソースごとの機能の詳細

### GET `/pokemon`（一覧表示）
配列の全データを表で表示する．名前は詳細ページへのリンクにする．表の下に追加ページへのリンクを置く．

### GET `/pokemon/create`（追加フォームへ）
追加フォーム（`/public/pokemon_new.html`）へリダイレクトする．

### GET `/pokemon/:number`（詳細表示）
`:number`番目のデータの全項目を表示する．削除・編集・一覧へ戻るリンクを置く．

### GET `/pokemon/delete/:number`（削除）
`:number`番目のデータを`splice`で配列から削除し，一覧へリダイレクトする．

### POST `/pokemon`（追加の処理）
フォームから送られた値で新しいデータを作り，配列の末尾に追加する．IDは「配列の長さ+1」とする．その後，一覧へリダイレクトする．

### GET `/pokemon/edit/:number`（編集フォーム）
`:number`番目のデータを入力欄に入れた状態で編集フォームを表示する．

### POST `/pokemon/update/:number`（更新の処理）
フォームから送られた値で`:number`番目のデータを書き換え，一覧へリダイレクトする．
