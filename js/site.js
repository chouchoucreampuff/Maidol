"use strict";
const ASSETS="https://chouchoucreampuff.github.io/maidol-official/assets/";
const REDUCED=matchMedia("(prefers-reduced-motion: reduce)").matches;
const CHARS={
 spoon:{name:"すぷーん",real:"蘭莉 澄香",line:"優しさひとさじ、すぷーんです♪",suit:"heart",tag:"レッド担当",color:"#E85D7C",bg:"radial-gradient(circle at 50% 30%,#fff,#FFD9E4 82%)",grade:"高校2年生",club:"家庭部",birthday:"11/21",col:"RED",food:"いちご",hobby:"お菓子作り",fav:"ぬいぐるみ",desc:"ふんわり優しい、蘭莉財閥のお嬢様。かわいいものが好きで、ふぉーくとは大の仲良し！"},
 fork:{name:"ふぉーく",real:"加藤 文乃",line:"ときめきひとくち、ふぉーくです！",suit:"spade",tag:"ブルー担当",color:"#4E9BE0",bg:"radial-gradient(circle at 50% 30%,#fff,#D6EBFF 82%)",grade:"高校2年生",club:"陸上部",birthday:"8/8",col:"BLUE",food:"ツナおにぎり",hobby:"ランニング",fav:"おしゃれ",desc:"自分らしさを大切にする、サブカル好きの女の子。おばあちゃんと二人暮らし。すぷーんとは大の仲良し！"},
 hashi:{name:"はし",real:"橋本 はづき",line:"ほっこりひといき、はしです。",suit:"club",tag:"グリーン担当",color:"#4FAE74",bg:"radial-gradient(circle at 50% 30%,#fff,#DDF7E8 82%)",grade:"高校1年生",club:"茶道部",birthday:"5/11",col:"GREEN",food:"お茶漬け",hobby:"お茶会",fav:"お茶全般",desc:"和菓子屋の一人娘。大人しそうに見えるが、お茶への情熱は人一倍。"},
 knife:{name:"ないふ",real:"刀根 夏芽",line:"元気をひときれ、ないふで〜す！",suit:"diamond",tag:"オレンジ担当",color:"#EE9A3C",bg:"radial-gradient(circle at 50% 30%,#fff,#FFEED6 82%)",grade:"高校3年生",club:"ダンス部",birthday:"2/9",col:"ORANGE",food:"クレープ",hobby:"コスメ収集",fav:"ダンス",desc:"明るく元気なムードメーカー。アイドル志望で、日々の練習は欠かさない。"},
 mochitora:{name:"もちとら",real:"",line:"",suit:"heart",tag:"メイドルのマスコット",color:"#E86A92",bg:"radial-gradient(circle at 50% 30%,#fff,#FFF3E8 82%)",grade:"3さい",club:"―",birthday:"4/13",col:"WHITE",food:"ケーキ",hobby:"おさんぽ",fav:"マスター",desc:"まるまるふっくら、もちもちの白いトラ。メイドルのみんなを見守るマスコット。"}
};
/* header + menu */
const header=document.querySelector("header");
addEventListener("scroll",()=>header.classList.toggle("scrolled",scrollY>30),{passive:true});
const burger=document.querySelector(".burger"),navEl=document.querySelector(".nav nav");
if(burger)burger.addEventListener("click",()=>{
 const o=navEl.classList.toggle("open");burger.classList.toggle("open",o);
 burger.setAttribute("aria-expanded",o);});
if(navEl)navEl.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
 navEl.classList.remove("open");burger.classList.remove("open");}));
/* sparkles: CSS shapes, scroll parallax */
if(!REDUCED){const box=document.createElement("div");box.className="sparkles";box.setAttribute("aria-hidden","true");
 box.style.cssText="position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden";
 for(let i=0;i<12;i++){const el=document.createElement("span");el.className="spark";
  const s=7+Math.random()*11;
  el.style.left=(Math.random()*97)+"vw";el.style.top=(Math.random()*94)+"vh";
  el.style.width=s+"px";el.style.height=s+"px";
  el.style.animationDelay=(Math.random()*3.4)+"s";
  el.style.animationDuration=(2.8+Math.random()*2.6)+"s";
  el.dataset.depth=(0.15+Math.random()*0.5).toFixed(2);box.appendChild(el);}
 document.body.prepend(box);}
/* reveal */
const rvEls=document.querySelectorAll(".rv");
if("IntersectionObserver" in window&&rvEls.length&&!REDUCED){
 const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.1});
 rvEls.forEach(el=>io.observe(el));
}else rvEls.forEach(el=>el.classList.add("in"));
/* hero parallax */
const layers=document.querySelectorAll("[data-depth]");
if(layers.length&&!REDUCED){
 let tx=0,ty=0,cx=0,cy=0;
 addEventListener("pointermove",e=>{tx=(e.clientX/innerWidth-.5)*2;ty=(e.clientY/innerHeight-.5)*2;},{passive:true});
 (function loop(){cx+=(tx-cx)*.045;cy+=(ty-cy)*.045;
  const sy=Math.min(scrollY,1400);
  layers.forEach(el=>{const d=+el.dataset.depth;
   const base=el.classList.contains("mochi")?"translateX(-50%) ":"";
   el.style.transform=base+`translate3d(${(-cx*d*22).toFixed(1)}px,${(-cy*d*12+sy*d*.16).toFixed(1)}px,0)`;});
  requestAnimationFrame(loop);})();
}
/* characters */
const tabs=document.querySelectorAll(".tab[data-ch]");
if(tabs.length){
 const show=key=>{const c=CHARS[key];if(!c)return;
  tabs.forEach(t=>{t.classList.toggle("on",t.dataset.ch===key);
   t.style.setProperty("--ch",CHARS[t.dataset.ch].color);});
  const prof=document.querySelector(".profile");
  prof.style.setProperty("--ch",c.color);
  document.getElementById("p-art").style.background=c.bg;
  const ps=document.getElementById("p-suit");ps.className="p-suit suit-ic s-"+c.suit;ps.style.color=c.color;
  document.getElementById("p-line").textContent=c.line;
  const img=document.getElementById("p-img");img.src=ASSETS+key+".png";img.alt=c.name;
  document.getElementById("p-name").textContent=c.name;
  document.getElementById("p-full").textContent=c.real;
  const tag=document.getElementById("p-tag");tag.innerHTML='<span class="suit-ic s-'+c.suit+'"></span>'+c.tag;tag.style.background=c.color;
  document.getElementById("p-desc").textContent=c.desc;
  [["p-grade",c.grade],["p-club",c.club],["p-birthday",c.birthday],["p-color",c.col],
   ["p-food",c.food],["p-hobby",c.hobby],["p-fav",c.fav]]
   .forEach(([id,v])=>document.getElementById(id).textContent=v);
  prof.classList.remove("swap");void prof.offsetWidth;prof.classList.add("swap");
  history.replaceState({},"","?ch="+key);};
 tabs.forEach(t=>t.addEventListener("click",()=>show(t.dataset.ch)));
 show(new URLSearchParams(location.search).get("ch")||"spoon");
}
/* diagnosis */
const DIAG={
 spoon:{catch:"やさしさでみんなを笑顔にする、おもてなしタイプ！",desc:"あなたは、相手の気持ちを考えられる思いやりの持ち主。大切な人が喜んでくれることに幸せを感じるタイプです。細やかな気配りや、誰かのために頑張れるところがあなたの魅力。あなたのやさしさが、周りをあたたかくしているはず。",msg:"あなたのやさしさ、とってもすてき！ これからも大切な人たちに、たくさんの笑顔を届けてね♡"},
 fork:{catch:"好きなものはゆずれない、自分らしさ全開タイプ！",desc:"あなたは、自分の好きなものや世界観を大切にするタイプ。周りと違っていても、自分がいいと思ったものを貫けるのが強みです。こだわりを持って好きなことを楽しむ姿は、きっと誰かの憧れになるはず。",msg:"好きなものは好き！ その気持ちを大事にして、自分だけの世界をもっと楽しんじゃおう♠"},
 hashi:{catch:"おだやかだけど、考えはしっかり！ 堅実タイプ！",desc:"あなたは、周りをよく見ながら、落ち着いて行動するタイプ。目立つことは得意でなくても、自分なりに考え、納得できる道を選ぶことを大切にします。慎重に物事を見極められるところが、あなたの魅力です。",msg:"自分の考えを大切にしてね。ゆっくりでも、あなたが選んだ道を進んでいけば大丈夫♣"},
 knife:{catch:"楽しそうなら一直線！ 笑顔いっぱいの行動派タイプ！",desc:"あなたは、好奇心いっぱいで行動力のあるタイプ。新しいことに挑戦したり、みんなを明るい気分にしたりするのが得意です。失敗を恐れずに動けることや、場を盛り上げられることがあなたの強み。毎日を楽しくする才能の持ち主です。",msg:"楽しそう！ と思ったら、まずは一歩踏み出してみよう！ あなたの明るさで毎日をキラキラにしちゃおう♦"},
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
 const swap=el=>{el.classList.remove("swap");void el.offsetWidth;el.classList.add("swap");};
 const render=()=>{const q=QUESTIONS[cur];
  document.getElementById("q-no").textContent="Q."+String(cur+1).padStart(2,"0")+" / 10";
  document.getElementById("q-text").textContent=q[0];
  document.getElementById("q-bar").style.width=((cur+1)/10*100)+"%";
  document.getElementById("ans-a").textContent=q[1];
  document.getElementById("ans-b").textContent=q[3];
  document.getElementById("diag-back").hidden=cur===0;swap(quiz);};
 const finish=()=>{const score={};answers.forEach(a=>score[a]=(score[a]||0)+1);
  const key=Object.keys(score).sort((a,b)=>score[b]-score[a])[0];
  const c=CHARS[key],d=DIAG[key];
  document.getElementById("r-img").src=ASSETS+key+".png";
  const rn=document.getElementById("r-name");rn.textContent=c.name+"タイプ！";rn.style.color=c.color;
  document.getElementById("r-catch").textContent=d.catch;
  document.getElementById("r-desc").textContent=d.desc;
  document.getElementById("r-msg").textContent=d.msg;
  document.getElementById("r-link").href="characters.html?ch="+key;
  document.getElementById("r-share").href="https://x.com/intent/tweet?text="+encodeURIComponent("メイドル診断の結果は「"+c.name+"タイプ」でした♡ あなたにぴったりのメイドルは？ #もきゅドル");
  quiz.hidden=true;result.hidden=false;swap(result);
  window.scrollTo({top:0,behavior:REDUCED?"auto":"smooth"});};
 const start=()=>{cur=0;answers=[];hero.hidden=true;result.hidden=true;quiz.hidden=false;render();};
 diagStart.addEventListener("click",start);
 document.getElementById("diag-retry").addEventListener("click",start);
 document.querySelectorAll(".answer").forEach((b,i)=>b.addEventListener("click",()=>{
  answers[cur]=QUESTIONS[cur][i===0?2:4];cur++;
  if(cur>=QUESTIONS.length)finish();else render();}));
 document.getElementById("diag-back").addEventListener("click",()=>{if(cur>0){cur--;render();}});
}
