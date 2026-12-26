"use strict";
const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));

let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];
let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線，etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let books = [
  { id:1, title:"DEATH NOTE", author:"大場つぐみ・小畑健", genre:"サスペンス", status:"読了" },
  { id:2, title:"呪術廻戦", author:"芥見下々", genre:"バトル", status:"読了" },
  { id:3, title:"HUNTER×HUNTER", author:"冨樫義博", genre:"冒険", status:"読書中" },
];

let movies = [
  { id:1, title:"千と千尋の神隠し", director:"宮崎駿", year:2001, rating:5 },
  { id:2, title:"君の名は。", director:"新海誠", year:2016, rating:4 },
  { id:3, title:"THE FIRST SLAM DUNK", director:"井上雄彦", year:2022, rating:5 },
];

let trivia = [
  { id:1, title:"下世話＝「下品」ではなかった", content:"本来は「世間でよく話されること」という意味．「下品な話」の意味は後から広まった．", genre:"言葉", hee:4 },
  { id:2, title:"「幸」は手かせの形？", content:"「手かせ程度で済み，重い刑を免れてラッキー」が由来だとする説がある．", genre:"漢字", hee:5 },
  { id:3, title:"「だめ」は囲碁用語", content:"囲碁の「駄目」は，どちらが打っても得にならない場所のこと．そこから「無駄」「してはいけない」の意味に広がった．「駄目押し」も囲碁が元．", genre:"言葉", hee:4 },
];

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_detail', {id: number, data: detail} );
});

// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/keiyo2_add", (req, res) => {
  let id = Number( req.query.id );
  let code = req.query.code;
  let name = req.query.name;
  let change = req.query.change;
  let passengers = Number( req.query.passengers );
  let distance = Number( req.query.distance );
  let newdata = { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance };
  station2.push( newdata );
  res.redirect('/public/keiyo2_add.html');
});

app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
    res.render('db2', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
    res.render('db1', { data: station });;
});

let game = [
  { id:1, title:"マリオカート8", genre:"レース", year:2017 },
  { id:2, title:"スプラトゥーン3", genre:"シューティング", year:2022 },
  { id:3, title:"ゼルダの伝説 ティアキン", genre:"アクション", year:2023 },
];

app.get("/game", (req, res) => {
  res.render('game', { data: game });
});

app.get("/game_add", (req, res) => {
  let id = req.query.id;
  let title = req.query.title;
  let genre = req.query.genre;
  let year = req.query.year;
  let newdata = { id: id, title: title, genre: genre, year: year };
  game.push( newdata );
   // 手間がかかるため，登録後は入力画面に戻す方が良いと判断した．
  res.redirect('/public/game_add.html');
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.get("/janken2", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる（/janken と同じく未実装）
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken2', display );
});


// 映画：一覧
app.get("/movie", (req, res) => {
  res.render('movie', {data: movies} );
});

// 映画：新規登録画面
app.get("/movie/create", (req, res) => {
  res.redirect('/public/movie_new.html');
});

// 映画：詳細
app.get("/movie/:number", (req, res) => {
  const number = req.params.number;
  const detail = movies[ number ];
  res.render('movie_detail', {id: number, data: detail} );
});

// 映画：登録処理
app.post("/movie", (req, res) => {
  const id = movies.length + 1;
  const title = req.body.title;
  const director = req.body.director;
  const year = Number( req.body.year );
  const rating = Number( req.body.rating );
  movies.push( { id: id, title: title, director: director, year: year, rating: rating } );
  console.log( movies );
  res.redirect('/public/movie_new.html');
});

// 映画：編集画面
app.get("/movie/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = movies[ number ];
  res.render('movie_edit', {id: number, data: detail} );
});

// 映画：更新処理
app.post("/movie/update/:number", (req, res) => {
  movies[req.params.number].title = req.body.title;
  movies[req.params.number].director = req.body.director;
  movies[req.params.number].year = Number( req.body.year );
  movies[req.params.number].rating = Number( req.body.rating );
  console.log( movies );
  res.redirect('/movie');
});

// 映画：削除
app.get("/movie/delete/:number", (req, res) => {
  movies.splice( req.params.number, 1 );
  res.redirect('/movie');
});

// 雑学：一覧
app.get("/trivia", (req, res) => {
  res.render('trivia', {data: trivia} );
});

// 雑学：新規登録画面
app.get("/trivia/create", (req, res) => {
  res.redirect('/public/trivia_new.html');
});

// 雑学：詳細
app.get("/trivia/:number", (req, res) => {
  const number = req.params.number;
  const detail = trivia[ number ];
  res.render('trivia_detail', {id: number, data: detail} );
});

// 雑学：登録処理
app.post("/trivia", (req, res) => {
  const id = trivia.length + 1;
  const title = req.body.title;
  const content = req.body.content;
  const genre = req.body.genre;
  const hee = Number( req.body.hee );
  trivia.push( { id: id, title: title, content: content, genre: genre, hee: hee } );
  console.log( trivia );
  res.redirect('/public/trivia_new.html');
});

// 雑学：編集画面
app.get("/trivia/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = trivia[ number ];
  res.render('trivia_edit', {id: number, data: detail} );
});

// 雑学：更新処理
app.post("/trivia/update/:number", (req, res) => {
  trivia[req.params.number].title = req.body.title;
  trivia[req.params.number].content = req.body.content;
  trivia[req.params.number].genre = req.body.genre;
  trivia[req.params.number].hee = Number( req.body.hee );
  console.log( trivia );
  res.redirect('/trivia');
});

// 雑学：削除
app.get("/trivia/delete/:number", (req, res) => {
  trivia.splice( req.params.number, 1 );
  res.redirect('/trivia');
});

// 本棚：一覧
app.get("/book", (req, res) => {
  res.render('book', {data: books} );
});

// 本棚：新規登録画面
app.get("/book/create", (req, res) => {
  res.redirect('/public/book_new.html');
});

// 本棚：詳細
app.get("/book/:number", (req, res) => {
  const number = req.params.number;
  const detail = books[ number ];
  res.render('book_detail', {id: number, data: detail} );
});

// 本棚：登録処理
app.post("/book", (req, res) => {
  const id = books.length + 1;
  const title = req.body.title;
  const author = req.body.author;
  const genre = req.body.genre;
  const status = req.body.status;
  books.push( { id: id, title: title, author: author, genre: genre, status: status } );
  console.log( books );
  res.redirect('/public/book_new.html');
});

// 本棚：編集画面
app.get("/book/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = books[ number ];
  res.render('book_edit', {id: number, data: detail} );
});

// 本棚：更新処理
app.post("/book/update/:number", (req, res) => {
  books[req.params.number].title = req.body.title;
  books[req.params.number].author = req.body.author;
  books[req.params.number].genre = req.body.genre;
  books[req.params.number].status = req.body.status;
  console.log( books );
  res.redirect('/book');
});

// 本棚：削除
app.get("/book/delete/:number", (req, res) => {
  books.splice( req.params.number, 1 );
  res.redirect('/book');
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
