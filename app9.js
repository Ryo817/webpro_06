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

// 空欄なら空文字列，入力があれば数値にする（身長・体重を空欄でも登録できるようにするため）
function toNumber( value ) {
  if( value == "" ) return "";
  return Number( value );
}

// ===== 鹿島アントラーズ 選手名鑑（/antlers） =====
let antlers = [
  { id:1, number:1, name:"早川友基", position:"GK", height:187, weight:81, career:"横浜F・マリノス プライマリー → ジュニアユース / 桐蔭学園高校 / 2017年 明治大学に進学 / 2021年 明治大学から加入" },
  { id:2, number:21, name:"山田大樹", position:"GK", height:192, weight:90, career:"鹿島アントラーズジュニア → ジュニアユース → ユース / 2018年 ユース所属のまま2種登録 / 2020年 鹿島アントラーズユースからトップチーム昇格 / 2023年 ファジアーノ岡山へ育成型期限付き移籍 / 2023年12月 鹿島に復帰" },
  { id:3, number:29, name:"梶川裕嗣", position:"GK", height:185, weight:78, career:"名古屋グランパスU12 → U15 / 東海学園高校 → 東海学園大学 / 湘南ベルマーレ、徳島ヴォルティス、横浜F・マリノスでプレー / 2022年 ジュビロ磐田に完全移籍 / 2023年12月 ジュビロ磐田からの完全移籍加入が発表" },
  { id:4, number:31, name:"藤井陽登", position:"GK", height:183, weight:79, career:"十和田イーストFC → 十和田中学校 / 矢板中央高校 / 明治大学 / 2026年 明治大学から加入" },
  { id:5, number:2, name:"安西幸輝", position:"DF", height:172, weight:64, career:"2014年〜2017年 東京ヴェルディ / 2018年 東京ヴェルディから完全移籍で加入 / 2019年9月 ポルティモネンセ（ポルトガル）へ移籍 / 2021年7月 鹿島に完全移籍で復帰" },
  { id:6, number:3, name:"キム・テヒョン", position:"DF", height:187, weight:82, career:"蔚山現代、大田ハナシチズン、ソウルイーランドFC（以上韓国）でプレー / 2022年 ベガルタ仙台へ期限付き移籍 / 2024年 サガン鳥栖に完全移籍 / 2025年1月 サガン鳥栖から完全移籍で加入" },
  { id:7, number:4, name:"千田海人", position:"DF", height:186, weight:82, career:"ベガルタ仙台ユース / 神奈川大学 / 2017年 ブラウブリッツ秋田に加入 / 2023年 東京ヴェルディに移籍 / 2025年6月 東京ヴェルディから完全移籍で加入" },
  { id:8, number:5, name:"関川郁万", position:"DF", height:182, weight:72, career:"2013年 FC多摩ジュニアユース / 2016年 流通経済大学付属柏高校 / 2019年 流通経済大学付属柏高校から加入" },
  { id:9, number:7, name:"小川諒也", position:"DF", height:183, weight:78, career:"コレーガSC → Forza'02 / 流通経済大学付属柏高校 / 2015年 FC東京に加入 / 2022年 ヴィトーリア（ポルトガル）へ期限付き移籍 / 2023年 シント=トロイデン（ベルギー）へ期限付き移籍（2024年に完全移籍） / 2025年6月 シント=トロイデン（ベルギー）から完全移籍で加入" },
  { id:10, number:19, name:"大森渚生", position:"DF", height:177, weight:75, career:"AZ86東京青梅 / 東京ヴェルディジュニアユース → ユース / 2018年 日本大学に進学 / 2022年 日本大学から栃木SCに加入 / 2025年 水戸ホーリーホックに移籍 / 2026年9月 水戸ホーリーホックから完全移籍で加入" },
  { id:11, number:23, name:"津久井佳祐", position:"DF", height:180, weight:70, career:"FC宮代東 → FC LAVIDA / 2023年 昌平高校から加入" },
  { id:12, number:25, name:"小池龍太", position:"DF", height:170, weight:65, career:"JFAアカデミー福島 / レノファ山口FC / 2017年 柏レイソルに移籍 / 2019年 ロケレン（ベルギー）に移籍 / 2020年 横浜F・マリノスに加入 / 2025年 横浜F・マリノスから完全移籍で加入" },
  { id:13, number:28, name:"大川佑梧", position:"DF", height:185, weight:73, career:"鹿島アントラーズジュニア → ジュニアユース → ユース / 2026年 鹿島アントラーズユースからトップチーム昇格" },
  { id:14, number:32, name:"松本遥翔", position:"DF", height:176, weight:73, career:"江南南サッカー少年団 / JFAアカデミー福島U-15 WEST / 2022年 鹿島アントラーズユースに加入 / 2024年 鹿島アントラーズユースからトップチーム昇格 / 2026年6月 カターレ富山へ育成型期限付き移籍 / 2026年10月 鹿島に復帰" },
  { id:15, number:35, name:"元砂晏翔仁ウデンバ", position:"DF", height:192, weight:82, career:"エストレラ津田SC → FCフレスカ神戸ジュニアユース / 鹿島アントラーズユース / 2025年5月 ユース所属のまま2種登録 / 2025年12月 プロ契約を締結" },
  { id:16, number:37, name:"広瀬陸斗", position:"DF", height:176, weight:68, career:"2014年 水戸ホーリーホック / 2015年〜2018年 徳島ヴォルティス / 2019年 横浜F・マリノス / 2020年 横浜F・マリノスから完全移籍で加入 / 2024年1月 ヴィッセル神戸へ完全移籍 / 2026年7月 ヴィッセル神戸から完全移籍で復帰" },
  { id:17, number:55, name:"植田直通", position:"DF", height:186, weight:79, career:"2010年 大津高校に進学 / 2013年 大津高校から加入 / 2018年7月 サークル・ブルッヘ（ベルギー）へ移籍 / 2023年 鹿島に完全移籍で復帰" },
  { id:18, number:6, name:"三竿健斗", position:"MF", height:181, weight:73, career:"東京ヴェルディユース / 2015年 東京ヴェルディでプロデビュー / 2016年 東京ヴェルディから完全移籍で加入 / 2022年12月 サンタ・クララ（ポルトガル）へ移籍 / 2023年7月 OHルーヴェン（ベルギー）に移籍 / 2024年7月 鹿島に完全移籍で復帰" },
  { id:19, number:8, name:"マテウス・ブエノ", position:"MF", height:178, weight:79, career:"コリチーバ（ブラジル） / 2021年 ジル・ヴィセンテ（ポルトガル）に移籍 / 2023年 グアラニ（ブラジル）に移籍 / 2025年 清水エスパルスに加入 / 2026年6月 清水エスパルスから完全移籍で加入" },
  { id:20, number:10, name:"柴崎岳", position:"MF", height:175, weight:64, career:"野辺地SSS / 青森山田中学校 → 青森山田高校 / 2011年 青森山田高校から加入 / 2017年1月 テネリフェ（スペイン）へ移籍 / 2023年9月 鹿島に復帰" },
  { id:21, number:14, name:"樋口雄太", position:"MF", height:168, weight:66, career:"サガン鳥栖U-12 → U-15 → U-18 / 2015年 鹿屋体育大学に進学 / 2019年 サガン鳥栖に加入 / 2021年12月 サガン鳥栖からの完全移籍加入が発表" },
  { id:22, number:24, name:"林晴己", position:"MF", height:177, weight:73, career:"FCリベルダーデ山口 / 高川学園中学校 → 高川学園高校 / 明治大学 / 2025年 特別指定選手として登録（明治大学在学中） / 2026年 明治大学から加入" },
  { id:23, number:27, name:"松村優太", position:"MF", height:173, weight:63, career:"大阪東淀川FC / 2017年 静岡学園高校に進学 / 2020年 静岡学園高校から加入 / 2024年7月 東京ヴェルディへ期限付き移籍 / 2024年12月 鹿島に復帰" },
  { id:24, number:9, name:"レオ・セアラ", position:"FW", height:178, weight:78, career:"ECヴィトーリア（ブラジル） / 2016年 FC琉球へ期限付き移籍 / ブラジルの複数クラブでプレー / 2021年 横浜F・マリノスに加入 / 2023年 セレッソ大阪に移籍 / 2025年1月 セレッソ大阪から完全移籍で加入" },
  { id:25, number:11, name:"田川亨介", position:"FW", height:181, weight:70, career:"雲仙アルディート / サガン鳥栖U-18 / 2017年 サガン鳥栖でトップ昇格 / 2019年 FC東京に移籍 / 2022年 サンタ・クララ（ポルトガル）へ期限付き移籍 / 2023年 ハーツ（スコットランド）に完全移籍 / 2024年8月 ハーツ（スコットランド）から完全移籍で加入" },
  { id:26, number:17, name:"エウベル", position:"FW", height:170, weight:70, career:"クルゼイロ、コリチーバ、スポルチ・レシフェ、バイーア（以上ブラジル）でプレー / 2021年 横浜F・マリノスに加入 / 2025年8月 横浜F・マリノスから完全移籍で加入" },
  { id:27, number:18, name:"ヤン・マテウス", position:"FW", height:170, weight:71, career:"ECヴィトーリア、パルメイラス（ブラジル）、エストリル、モレイレンセ（ポルトガル）などでプレー / 2022年 横浜F・マリノスに加入 / 2025年 カタールSC（カタール）に移籍 / 2026年7月 カタールSC（カタール）から完全移籍で加入" },
  { id:28, number:30, name:"吉田湊海", position:"FW", height:172, weight:72, career:"JFC FUTURO / FC多摩ジュニアユース / 鹿島アントラーズユース / 2025年4月 ユース所属のままJ1デビュー（クラブ最年少記録） / 2025年12月 プロ契約を締結" },
  { id:29, number:34, name:"徳田誉", position:"FW", height:186, weight:83, career:"鹿島アントラーズつくばジュニア → つくばジュニアユース → ユース / 2024年 ユース所属のまま2種登録 / 2025年 トップチーム昇格" },
  { id:30, number:40, name:"鈴木優磨", position:"FW", height:182, weight:75, career:"鹿島アントラーズジュニアユース / 2012年 鹿島アントラーズユースに昇格 / 2014年 ユース所属のまま2種登録 / 2015年 鹿島アントラーズユースからトップチーム昇格 / 2019年7月 シント=トロイデン（ベルギー）へ移籍 / 2022年1月 鹿島に完全移籍で復帰" },
  { id:31, number:77, name:"チャヴリッチ", position:"FW", height:186, weight:82, career:"2016年 スロヴァン・ブラチスラヴァ（スロバキア）に加入 / 2024年1月 スロヴァン・ブラチスラヴァ（スロバキア）から期限付き移籍で加入 / 2025年1月 完全移籍に切り替え" },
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
    height: toNumber( req.body.height ),
    weight: toNumber( req.body.weight ),
    career: req.body.career,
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
  antlers[ number ].height = toNumber( req.body.height );
  antlers[ number ].weight = toNumber( req.body.weight );
  antlers[ number ].career = req.body.career;
  res.redirect('/antlers');
});

// ===== ポケモン図鑑（/pokemon） =====
let pokemon = [
  { id:1, no:1, name:"フシギダネ", type:"くさ・どく", height:0.7, weight:6.9, ability:"しんりょく", hidden:"ようりょくそ", hp:45, attack:49, defense:49, spAttack:65, spDefense:65, speed:45, image:"/public/images/pokemon/1.png" },
  { id:2, no:4, name:"ヒトカゲ", type:"ほのお", height:0.6, weight:8.5, ability:"もうか", hidden:"サンパワー", hp:39, attack:52, defense:43, spAttack:60, spDefense:50, speed:65, image:"/public/images/pokemon/4.png" },
  { id:3, no:7, name:"ゼニガメ", type:"みず", height:0.5, weight:9.0, ability:"げきりゅう", hidden:"あめうけざら", hp:44, attack:48, defense:65, spAttack:50, spDefense:64, speed:43, image:"/public/images/pokemon/7.png" },
  { id:4, no:25, name:"ピカチュウ", type:"でんき", height:0.4, weight:6.0, ability:"せいでんき", hidden:"ひらいしん", hp:35, attack:55, defense:40, spAttack:50, spDefense:50, speed:90, image:"/public/images/pokemon/25.png" },
  { id:5, no:258, name:"ミズゴロウ", type:"みず", height:0.4, weight:7.6, ability:"げきりゅう", hidden:"しめりけ", hp:50, attack:70, defense:50, spAttack:50, spDefense:50, speed:40, image:"/public/images/pokemon/258.png" },
  { id:6, no:445, name:"ガブリアス", type:"ドラゴン・じめん", height:1.9, weight:95.0, ability:"すながくれ", hidden:"さめはだ", hp:108, attack:130, defense:95, spAttack:80, spDefense:85, speed:102, image:"/public/images/pokemon/445.png" },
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
    hp: Number( req.body.hp ),
    attack: Number( req.body.attack ),
    defense: Number( req.body.defense ),
    spAttack: Number( req.body.spAttack ),
    spDefense: Number( req.body.spDefense ),
    speed: Number( req.body.speed ),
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
  pokemon[ number ].hp = Number( req.body.hp );
  pokemon[ number ].attack = Number( req.body.attack );
  pokemon[ number ].defense = Number( req.body.defense );
  pokemon[ number ].spAttack = Number( req.body.spAttack );
  pokemon[ number ].spDefense = Number( req.body.spDefense );
  pokemon[ number ].speed = Number( req.body.speed );
  pokemon[ number ].image = req.body.image;
  res.redirect('/pokemon');
});

// ===== 妖怪ウォッチ 妖怪大辞典（/yokai） =====
let yokai = [
  { id:1, no:"093", name:"ジバニャン", tribe:"プリチー", rank:"D", food:"魚介", skill:"まえのめり", image:"/public/images/yokai/093.png" },
  { id:2, no:"099", name:"コマさん", tribe:"プリチー", rank:"D", food:"牛乳", skill:"「あ」", image:"/public/images/yokai/099.png" },
  { id:3, no:"101", name:"コマじろう", tribe:"プリチー", rank:"D", food:"牛乳", skill:"「うん」", image:"/public/images/yokai/101.png" },
  { id:4, no:"214", name:"ブシニャン", tribe:"イサマシ", rank:"S", food:"魚介", skill:"超クリティカル", image:"/public/images/yokai/214.png" },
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
    no: req.body.no,
    name: req.body.name,
    tribe: req.body.tribe,
    rank: req.body.rank,
    food: req.body.food,
    skill: req.body.skill,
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
  yokai[ number ].no = req.body.no;
  yokai[ number ].name = req.body.name;
  yokai[ number ].tribe = req.body.tribe;
  yokai[ number ].rank = req.body.rank;
  yokai[ number ].food = req.body.food;
  yokai[ number ].skill = req.body.skill;
  yokai[ number ].image = req.body.image;
  res.redirect('/yokai');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
