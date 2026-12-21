# webpro_06

Webプログラミング レポート「基本的なデータ表示のWebアプリ開発」

GitHub：https://github.com/Ryo817/webpro_06

## システム一覧

1つのサーバプログラム（`app9.js`）で，次の3つのシステムを動かす．

システム | URL | 内容
-|-|-
鹿島アントラーズ 選手名鑑 | `/antlers` | 選手の背番号・名前・ポジション・身長・体重・経歴
ポケモン図鑑 | `/pokemon` | ポケモンの図鑑番号・名前・タイプ・高さ・重さ・特性・夢特性・種族値・画像
妖怪ウォッチ 妖怪大辞典 | `/yokai` | 妖怪の番号・名前・種族・ランク・好物・スキル・画像

## 仕様書

- 利用者向け
  - [ポケモン図鑑](docs/user.md)
- 管理者向け
  - [管理者向け仕様書](docs/admin.md)
- 開発者向け
  - [鹿島アントラーズ 選手名鑑](docs/developer_antlers.md)
  - [ポケモン図鑑](docs/developer_pokemon.md)
  - [妖怪ウォッチ 妖怪大辞典](docs/developer_yokai.md)

## 授業で説明していない技術

授業資料（第1回〜第11回）で扱った技術（Express，EJSの`<% %>`・`<%= %>`，`for`・`if`，`push`・`splice`，`redirect`・`render`，`form`と`input`（`type="number"`，`required`など），Markdownの表とMermaidのページ遷移図）と，授業で使用を勧められたCSS以外に，次の技術を使った．

技術 | 概要 | 採用理由
-|-|-
HTMLの`<textarea>` | 複数行の文字を入力できる入力欄 | 選手の経歴を改行を含めて入力できるようにするため

## 起動方法

```
npm install
npm start
```

詳しくは[管理者向け仕様書](docs/admin.md)を参照．
