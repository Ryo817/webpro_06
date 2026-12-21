# webpro_06

Webプログラミング レポート「基本的なデータ表示のWebアプリ開発」

GitHub：https://github.com/Ryo817/webpro_06

## システム一覧

1つのサーバプログラム（`app9.js`）で，次の3つのシステムを動かす．

システム | URL | 内容
-|-|-
鹿島アントラーズ 選手名鑑 | `/antlers` | 選手の背番号・名前・ポジション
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

技術 | 概要 | 採用理由
-|-|-
CSSの`:nth-child(even)` | 表の偶数行だけにスタイルを当てる指定 | 行ごとに背景色を変えて，表を読みやすくするため
CSSの`box-shadow`，`border-radius` | 要素に影と角の丸みを付ける指定 | 本文を白いカードのように見せ，背景と区別しやすくするため
CSSの`image-rendering: pixelated`と`object-fit: contain` | 画像を拡大してもぼやけさせない指定と，縦横比を保ったまま枠に収める指定 | ポケモンのドット絵をくっきり表示し，大きさの違う画像もそろえて表示するため
CSSの`white-space: pre-line` | 文字列の中の改行をそのまま表示する指定 | 経歴を年ごとに改行して入力したとき，その改行どおりに表示するため
JavaScriptの`padStart()` | 文字列が指定の長さになるまで先頭に文字を足すメソッド | 妖怪の番号を「093」のように3桁そろえて表示するため
HTMLの`input type="number"`と`required` | 数値以外の入力と空欄での送信をブラウザが防ぐ機能 | 図鑑番号などに文字が入ったり，空のデータが登録されたりするのを防ぐため

## 起動方法

```
npm install
npm start
```

詳しくは[管理者向け仕様書](docs/admin.md)を参照．
