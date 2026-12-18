"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

// 新しいIDは「今あるIDの最大値+1」とする（削除後にIDが重複しないようにするため）
function nextId( list ) {
  let max = 0;
  for( let row of list ) {
    if( row.id > max ) max = row.id;
  }
  return max + 1;
}

// ===== 鹿島アントラーズ 選手名鑑（/antlers） =====
let antlers = [
  { id:1, number:1, name:"早川友基", position:"GK" },
  { id:2, number:21, name:"山田大樹", position:"GK" },
  { id:3, number:29, name:"梶川裕嗣", position:"GK" },
  { id:4, number:31, name:"藤井陽登", position:"GK" },
  { id:5, number:2, name:"安西幸輝", position:"DF" },
  { id:6, number:3, name:"キム・テヒョン", position:"DF" },
  { id:7, number:4, name:"千田海人", position:"DF" },
  { id:8, number:5, name:"関川郁万", position:"DF" },
  { id:9, number:7, name:"小川諒也", position:"DF" },
  { id:10, number:23, name:"津久井佳祐", position:"DF" },
  { id:11, number:25, name:"小池龍太", position:"DF" },
  { id:12, number:28, name:"大川佑梧", position:"DF" },
  { id:13, number:35, name:"元砂晏翔仁ウデンバ", position:"DF" },
  { id:14, number:37, name:"広瀬陸斗", position:"DF" },
  { id:15, number:55, name:"植田直通", position:"DF" },
  { id:16, number:6, name:"三竿健斗", position:"MF" },
  { id:17, number:8, name:"マテウス・ブエノ", position:"MF" },
  { id:18, number:10, name:"柴崎岳", position:"MF" },
  { id:19, number:14, name:"樋口雄太", position:"MF" },
  { id:20, number:24, name:"林晴己", position:"MF" },
  { id:21, number:27, name:"松村優太", position:"MF" },
  { id:22, number:9, name:"レオ・セアラ", position:"FW" },
  { id:23, number:11, name:"田川亨介", position:"FW" },
  { id:24, number:17, name:"エウベル", position:"FW" },
  { id:25, number:18, name:"ヤン・マテウス", position:"FW" },
  { id:26, number:30, name:"吉田湊海", position:"FW" },
  { id:27, number:34, name:"徳田誉", position:"FW" },
  { id:28, number:40, name:"鈴木優磨", position:"FW" },
  { id:29, number:77, name:"チャヴリッチ", position:"FW" },
];

// 一覧
app.get("/antlers", (req, res) => {
  res.render('antlers', { data: antlers });
});

// 追加フォームへ（※ /antlers/:number より上に書く）
app.get("/antlers/create", (req, res) => {
  res.redirect('/public/antlers_new.html');
});

// 詳細表示
app.get("/antlers/:number", (req, res) => {
  const number = req.params.number;
  const detail = antlers[ number ];
  res.render('antlers_detail', { id: number, data: detail });
});

// 削除
app.get("/antlers/delete/:number", (req, res) => {
  antlers.splice( req.params.number, 1 );
  res.redirect('/antlers');
});

// 追加の処理
app.post("/antlers", (req, res) => {
  const newdata = {
    id: nextId( antlers ),
    number: Number( req.body.number ),
    name: req.body.name,
    position: req.body.position,
  };
  antlers.push( newdata );
  res.redirect('/antlers');
});

// 編集フォーム
app.get("/antlers/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = antlers[ number ];
  res.render('antlers_edit', { id: number, data: detail });
});

// 更新の処理
app.post("/antlers/update/:number", (req, res) => {
  const number = req.params.number;
  antlers[ number ].number = Number( req.body.number );
  antlers[ number ].name = req.body.name;
  antlers[ number ].position = req.body.position;
  res.redirect('/antlers');
});

// ===== ポケモン図鑑（/pokemon） =====
let pokemon = [
  { id:1, no:1, name:"フシギダネ", type:"くさ・どく", height:0.7, weight:6.9, ability:"しんりょく", hidden:"ようりょくそ", image:"/public/images/pokemon/1.png" },
  { id:2, no:4, name:"ヒトカゲ", type:"ほのお", height:0.6, weight:8.5, ability:"もうか", hidden:"サンパワー", image:"/public/images/pokemon/4.png" },
  { id:3, no:7, name:"ゼニガメ", type:"みず", height:0.5, weight:9.0, ability:"げきりゅう", hidden:"あめうけざら", image:"/public/images/pokemon/7.png" },
  { id:4, no:25, name:"ピカチュウ", type:"でんき", height:0.4, weight:6.0, ability:"せいでんき", hidden:"ひらいしん", image:"/public/images/pokemon/25.png" },
  { id:5, no:258, name:"ミズゴロウ", type:"みず", height:0.4, weight:7.6, ability:"げきりゅう", hidden:"しめりけ", image:"/public/images/pokemon/258.png" },
];

// 一覧
app.get("/pokemon", (req, res) => {
  res.render('pokemon', { data: pokemon });
});

// 追加フォームへ（※ /pokemon/:number より上に書く）
app.get("/pokemon/create", (req, res) => {
  res.redirect('/public/pokemon_new.html');
});

// 詳細表示
app.get("/pokemon/:number", (req, res) => {
  const number = req.params.number;
  const detail = pokemon[ number ];
  res.render('pokemon_detail', { id: number, data: detail });
});

// 削除
app.get("/pokemon/delete/:number", (req, res) => {
  pokemon.splice( req.params.number, 1 );
  res.redirect('/pokemon');
});

// 追加の処理
app.post("/pokemon", (req, res) => {
  const newdata = {
    id: nextId( pokemon ),
    no: Number( req.body.no ),
    name: req.body.name,
    type: req.body.type,
    height: Number( req.body.height ),
    weight: Number( req.body.weight ),
    ability: req.body.ability,
    hidden: req.body.hidden,
    image: req.body.image,
  };
  pokemon.push( newdata );
  res.redirect('/pokemon');
});

// 編集フォーム
app.get("/pokemon/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = pokemon[ number ];
  res.render('pokemon_edit', { id: number, data: detail });
});

// 更新の処理
app.post("/pokemon/update/:number", (req, res) => {
  const number = req.params.number;
  pokemon[ number ].no = Number( req.body.no );
  pokemon[ number ].name = req.body.name;
  pokemon[ number ].type = req.body.type;
  pokemon[ number ].height = Number( req.body.height );
  pokemon[ number ].weight = Number( req.body.weight );
  pokemon[ number ].ability = req.body.ability;
  pokemon[ number ].hidden = req.body.hidden;
  pokemon[ number ].image = req.body.image;
  res.redirect('/pokemon');
});

// ===== 妖怪ウォッチ 妖怪大辞典（/yokai） =====
let yokai = [
  { id:1, no:1, name:"ジバニャン", tribe:"プリチー", rank:"D", image:"" },
  { id:2, no:2, name:"コマさん", tribe:"プリチー", rank:"E", image:"" },
  { id:3, no:3, name:"ウィスパー", tribe:"ウスラカゲ", rank:"D", image:"" },
];

// 一覧
app.get("/yokai", (req, res) => {
  res.render('yokai', { data: yokai });
});

// 追加フォームへ（※ /yokai/:number より上に書く）
app.get("/yokai/create", (req, res) => {
  res.redirect('/public/yokai_new.html');
});

// 詳細表示
app.get("/yokai/:number", (req, res) => {
  const number = req.params.number;
  const detail = yokai[ number ];
  res.render('yokai_detail', { id: number, data: detail });
});

// 削除
app.get("/yokai/delete/:number", (req, res) => {
  yokai.splice( req.params.number, 1 );
  res.redirect('/yokai');
});

// 追加の処理
app.post("/yokai", (req, res) => {
  const newdata = {
    id: nextId( yokai ),
    no: Number( req.body.no ),
    name: req.body.name,
    tribe: req.body.tribe,
    rank: req.body.rank,
    image: req.body.image,
  };
  yokai.push( newdata );
  res.redirect('/yokai');
});

// 編集フォーム
app.get("/yokai/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = yokai[ number ];
  res.render('yokai_edit', { id: number, data: detail });
});

// 更新の処理
app.post("/yokai/update/:number", (req, res) => {
  const number = req.params.number;
  yokai[ number ].no = Number( req.body.no );
  yokai[ number ].name = req.body.name;
  yokai[ number ].tribe = req.body.tribe;
  yokai[ number ].rank = req.body.rank;
  yokai[ number ].image = req.body.image;
  res.redirect('/yokai');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
