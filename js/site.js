"use strict";
const ASSETS="https://chouchoucreampuff.github.io/maidol-official/assets/";
const CHARS={
 spoon:{name:"すぷーん",full:"すぷーん／蘭莉 澄香",en:"SPOON / SUMIKA RANRI",mark:"♡",tag:"レッド担当",color:"#e43750",grade:"高校2年生",club:"家庭部",birthday:"11/21",col:"RED",food:"いちご",hobby:"お菓子作り",fav:"ぬいぐるみ",desc:"ふんわり優しい、蘭莉財閥のお嬢様。かわいいものが好きで、ふぉーくとは大の仲良し！"},
 fork:{name:"ふぉーく",full:"ふぉーく／加藤 文乃",en:"FORK / FUMINO KATO",mark:"♤",tag:"ブルー担当",color:"#3278eb",grade:"高校2年生",club:"陸上部",birthday:"8/8",col:"BLUE",food:"ツナおにぎり",hobby:"ランニング",fav:"おしゃれ",desc:"自分らしさを大切にする、サブカル好きの女の子。おばあちゃんと二人暮らし。すぷーんとは大の仲良し！"},
 hashi:{name:"はし",full:"はし／橋本 はづき",en:"HASHI / HAZUKI HASHIMOTO",mark:"♧",tag:"グリーン担当",color:"#4a7a2e",grade:"高校1年生",club:"茶道部",birthday:"5/11",col:"GREEN",food:"お茶漬け",hobby:"お茶会",fav:"お茶全般",desc:"和菓子屋の一人娘。大人しそうに見えるが、お茶への情熱は人一倍。"},
 knife:{name:"ないふ",full:"ないふ／刀根 夏芽",en:"KNIFE / NATSUME TONE",mark:"♢",tag:"オレンジ担当",color:"#f58c28",grade:"高校3年生",club:"ダンス部",birthday:"2/9",col:"ORANGE",food:"クレープ",hobby:"コスメ収集",fav:"ダンス",desc:"明るく元気なムードメーカー。アイドル志望で、日々の練習は欠かさない。"},
 mochitora:{name:"もちとら",full:"もちとら",en:"MOCHITORA",mark:"☆",tag:"メイドルのマスコット",color:"#ff6fae",grade:"3さい",club:"―",birthday:"4/13",col:"WHITE",food:"ケーキ",hobby:"おさんぽ",fav:"マスター",desc:"まるまるふっくら、もちもちの白いトラ。メイドルのみんなを見守るマスコット。"}
};
/* menu */
const burger=document.querySelector(".burger"),navEl=document.querySelector(".nav nav");
if(burger)burger.addEventListener("click",()=>{const o=navEl.classList.toggle("open");burger.setAttribute("aria-expanded",o);});
/* characters page */
const tabs=document.querySelectorAll(".tab[data-ch]");
if(tabs.length){
 const show=key=>{const c=CHARS[key];if(!c)return;
  tabs.forEach(t=>t.classList.toggle("on",t.dataset.ch===key));
  document.querySelector(".profile").style.setProperty("--ch",c.color);
  const art=document.getElementById("p-art");art.style.background=`radial-gradient(circle,${c.color}33 2.4px,transparent 3px) 0 0/28px 28px,linear-gradient(180deg,${c.color}30,#fff 78%)`;
  document.getElementById("p-img").src=ASSETS+key+".png";
  document.getElementById("p-img").alt=c.name;
  document.getElementById("p-name").textContent=c.mark+" "+c.full;
  const tag=document.getElementById("p-tag");tag.textContent=c.tag;tag.style.background=c.color;
  document.getElementById("p-desc").textContent=c.desc;
  [["p-grade",c.grade],["p-club",c.club],["p-birthday",c.birthday],["p-color",c.col],["p-food",c.food],["p-hobby",c.hobby],["p-fav",c.fav]].forEach(([id,v])=>document.getElementById(id).textContent=v);
  history.replaceState({},"","?ch="+key);};
 tabs.forEach(t=>t.addEventListener("click",()=>show(t.dataset.ch)));
 show(new URLSearchParams(location.search).get("ch")||"spoon");
}
/* diagnosis */
const DIAG={
 spoon:{catch:"やさしさでみんなを笑顔にする、おもてなしタイプ！",desc:"あなたは、相手の気持ちを考えられる思いやりの持ち主。大切な人が喜んでくれることに幸せを感じるタイプです。細やかな気配りや、誰かのために頑張れるところがあなたの魅力。あなたのやさしさが、周りをあたたかくしているはず。",msg:"あなたのやさしさ、とってもすてき！ これからも大切な人たちに、たくさんの笑顔を届けてね♡"},
 fork:{catch:"好きなものはゆずれない、自分らしさ全開タイプ！",desc:"あなたは、自分の好きなものや世界観を大切にするタイプ。周りと違っていても、自分がいいと思ったものを貫けるのが強みです。こだわりを持って好きなことを楽しむ姿は、きっと誰かの憧れになるはず。",msg:"好きなものは好き！ その気持ちを大事にして、自分だけの世界をもっと楽しんじゃおう♤"},
 hashi:{catch:"おだやかだけど、考えはしっかり！ 堅実タイプ！",desc:"あなたは、周りをよく見ながら、落ち着いて行動するタイプ。目立つことは得意でなくても、自分なりに考え、納得できる道を選ぶことを大切にします。慎重に物事を見極められるところが、あなたの魅力です。",msg:"自分の考えを大切にしてね。ゆっくりでも、あなたが選んだ道を進んでいけば大丈夫♧"},
 knife:{catch:"楽しそうなら一直線！ 笑顔いっぱいの行動派タイプ！",desc:"あなたは、好奇心いっぱいで行動力のあるタイプ。新しいことに挑戦したり、みんなを明るい気分にしたりするのが得意です。失敗を恐れずに動けることや、場を盛り上げられることがあなたの強み。毎日を楽しくする才能の持ち主です。",msg:"楽しそう！ と思ったら、まずは一歩踏み出してみよう！ あなたの明るさで毎日をキラキラにしちゃおう♢"},
 mochitora:{catch:"自分のペースがいちばん！ みんなを癒やすマイペースタイプ！",desc:"あなたは、無理をせず自分らしく過ごすことを大切にするタイプ。好きなものを楽しんだり、安心できる場所でくつろいだりする時間がエネルギーになります。飾らない自然体の魅力があり、一緒にいる人をほっとさせる存在です。",msg:"おいしいものを食べて、いっぱい休んで、今日ももちもち元気にいこうね☆"}
};
const QUESTIONS=[
 ["友達と遊びに行くなら？","ノリと勢いで、行きたいところにどんどん行く！","knife","事前に計画を立てて、予定通りに楽しみたい。","hashi"],
 ["自分の好みについて、近いのは？","みんなに「いいね！」と言ってもらえるものが好き。","spoon","周りに理解されなくても、自分の好きなものが一番！","fork"],
 ["休日、理想の過ごし方は？","初めての場所やイベントに出かけて、刺激を楽しむ！","knife","お気に入りに囲まれて、のんびり過ごす。","mochitora"],
 ["友達が悩んで、落ち込んでいたら？","「つらかったね」と、まずは気持ちに共感する。","spoon","「どうすれば解決できるかな？」と、具体的な方法を考える。","hashi"],
 ["新しいことに挑戦するときは？","まずやってみる！ 失敗したらそのとき考える。","fork","失敗しないように調べてから、慎重に始める。","knife"],
 ["疲れた日の夜、したいことは？","誰かとおしゃべりして、気分をリフレッシュ！","mochitora","一人で静かに過ごして、心を落ち着かせる。","hashi"],
 ["プレゼントを渡すことになったらどうする？","ワクワクドキドキなサプライズ！","knife","相手が喜んでくれそうなものをリサーチ。","spoon"],
 ["グループで何かをするとき、どっちの役が好き？","先頭に立って、みんなを引っ張る！","fork","周りをよく見て、みんなを支える。","mochitora"],
 ["何かを決めるとき、どちらのタイプ？","直感を信じて、「これだ！」と思ったものを選ぶ。","fork","いくつか比べて、納得できるものを選ぶ。","hashi"],
 ["理想の自分に近いのは？","目標に向かって努力し、どんどん成長していきたい！","spoon","焦らず自分のペースで、毎日を幸せに過ごしたい。","mochitora"]
];
const diagStart=document.getElementById("diag-start");
if(diagStart){
 let cur=0,answers=[];
 const hero=document.getElementById("diag-hero"),quiz=document.getElementById("diag-quiz"),result=document.getElementById("diag-result");
 const render=()=>{const q=QUESTIONS[cur];
  document.getElementById("q-no").textContent="Q."+String(cur+1).padStart(2,"0")+" / 10";
  document.getElementById("q-text").textContent=q[0];
  document.getElementById("q-bar").style.width=(cur/10*100)+"%";
  document.getElementById("ans-a").textContent=q[1];
  document.getElementById("ans-b").textContent=q[3];
  document.getElementById("diag-back").hidden=cur===0;};
 const finish=()=>{const score={};answers.forEach(a=>score[a]=(score[a]||0)+1);
  const key=Object.keys(score).sort((a,b)=>score[b]-score[a])[0];
  const c=CHARS[key],d=DIAG[key];
  document.getElementById("r-img").src=ASSETS+key+".png";
  document.getElementById("r-name").textContent=c.mark+" "+c.name+"タイプ！";
  document.getElementById("r-name").style.color=c.color;
  document.getElementById("r-catch").textContent=d.catch;
  document.getElementById("r-desc").textContent=d.desc;
  document.getElementById("r-msg").textContent=d.msg;
  document.getElementById("r-link").href="characters.html?ch="+key;
  document.getElementById("r-share").href="https://x.com/intent/tweet?text="+encodeURIComponent("メイドル診断の結果は「"+c.name+"タイプ」でした♡ あなたにぴったりのメイドルは？ #メイドル");
  quiz.hidden=true;result.hidden=false;window.scrollTo({top:0,behavior:"smooth"});};
 const start=()=>{cur=0;answers=[];hero.hidden=true;result.hidden=true;quiz.hidden=false;render();};
 diagStart.addEventListener("click",start);
 document.getElementById("diag-retry").addEventListener("click",start);
 document.querySelectorAll(".answer").forEach((b,i)=>b.addEventListener("click",()=>{
  answers[cur]=QUESTIONS[cur][i===0?2:4];cur++;
  if(cur>=QUESTIONS.length)finish();else render();}));
 document.getElementById("diag-back").addEventListener("click",()=>{if(cur>0){cur--;render();}});
}
/* omikuji */
const OMI_CHARS=[
 ["spoon","すぷーん",["やさしい気持ちを大切にすると、すてきな一日になりそう♡","誰かの笑顔が、あなた自身の幸せにつながるかも！","今日は思いやりの気持ちを忘れずに過ごしてみてね♡"]],
 ["fork","ふぉーく",["好きなものへのときめきを大切にしてね♤","自分らしさを忘れなければ、きっといいことがあるはず！","今日は自分の「好き！」に素直になってみよう♤"]],
 ["hashi","はし",["落ち着いて考えれば、きっといい答えが見つかるよ♧","焦らず一歩ずつ進むことが、幸運につながりそう。","自分で納得できる選択を大切にしてね♧"]],
 ["knife","ないふ",["気になったことには、思い切って挑戦してみよう！","楽しい予感がしたら、迷わず一歩踏み出してみてね♢","今日はいつもより少し大胆に行動するといいかも！"]],
 ["mochitora","もちとら",["おいしいものを食べて、ゆったり過ごすのが吉☆","頑張りすぎなくても大丈夫。休憩も大切だよ☆","今日は自分を甘やかして、のんびり過ごしてみてね☆"]]
];
const FORTUNES=[["大吉",["最高の運気！ 新しいことにも挑戦してみよう！","うれしい出来事が期待できそう。笑顔を忘れずに♡"]],
["中吉",["いい流れがやってきそう。前向きな気持ちで過ごしてね！","いつもの努力が実を結ぶかも。自信を持って進もう♡"]],
["小吉",["小さな幸せを見つけられそう。身近なことに目を向けて♡","何気ない一日にも、うれしい発見があるかも！"]],
["吉",["穏やかに過ごせそうな日。いつも通りがいちばん！","身近な人への感謝を忘れずに過ごしてみてね♡"]],
["末吉",["これから運気が上向く予感。焦らず進んでいこう！","今は準備のとき。少しずつ進めば大丈夫♡"]]];
const MENUS=[["いちごのショートケーキ","甘いものを食べて、ほっとひと息♡"],["ふわふわオムライス","ほっとするおいしさで元気をチャージ！"],["カラフルクリームソーダ","キラキラ気分で一日を楽しもう☆"],["とろとろプリン","なめらかな甘さで癒やされよう♡"],["もちもちパンケーキ","好きなトッピングをのせて楽しんで！"],["おにぎりセット","しっかり食べて、元気に過ごそう！"],["チョコレートパフェ","今日はちょっと贅沢な気分を味わって♡"],["あったかココア","ひと息ついて、心もぽかぽかに☆"]];
const omiBtn=document.getElementById("omi-draw");
if(omiBtn){
 const pick=a=>a[Math.floor(Math.random()*a.length)];
 const draw=()=>{const c=pick(OMI_CHARS),f=pick(FORTUNES),m=pick(MENUS);
  document.getElementById("omi-hero").hidden=true;
  document.getElementById("omi-result").hidden=false;
  document.getElementById("o-fortune").textContent=f[0];
  document.getElementById("o-img").src=ASSETS+c[0]+".png";
  document.getElementById("o-name").textContent=c[1];
  document.getElementById("o-msg").textContent=pick(c[2])+" "+pick(f[1]);
  document.getElementById("o-menu").textContent=m[0];
  document.getElementById("o-menu-c").textContent=m[1];
  document.getElementById("o-share").href="https://x.com/intent/tweet?text="+encodeURIComponent("今日のメイドルおみくじは「"+f[0]+"」！ "+c[1]+"と一緒に運試し♡ #メイドル");
  window.scrollTo({top:0,behavior:"smooth"});};
 omiBtn.addEventListener("click",draw);
 document.getElementById("omi-retry").addEventListener("click",draw);
}

/* scroll reveal */
const rvEls=document.querySelectorAll(".rv");
if("IntersectionObserver" in window&&rvEls.length){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.12});
 rvEls.forEach(el=>io.observe(el));
}else rvEls.forEach(el=>el.classList.add("in"));
