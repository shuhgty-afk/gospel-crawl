/* 全局搜索规则（2026-12-21 用户定，长期默认）：每次搜索自动延伸、深度挖掘、追查遗漏。
   六层：1原词 2同义词/近义/俗称/繁简/外文 3语义 4主题关联 5系列合集追查 6遗漏反查多轮。
   扩展词在选定搜索范围（仅标题/仅正文/标题+正文）内搜；仅正文扩展词也只认正文。 */
(function(){
"use strict";
/* 概念扩展库：键为主题词，syn=同义/近义/俗称/外文，sem=语义（同问题不同说法），theme=主题关联（原因/影响/解决/争议） */
var CONCEPTS={
"游戏":{syn:["电子游戏","网络游戏","手机游戏","手游","网游","电竞","game","gaming","video game"],
 sem:["娱乐","休闲","兴趣","个人自由","玩乐","消遣"],
 theme:["沉迷","成瘾","节制","自律","时间管理","浪费时间","偶像","诱惑","试探","基督徒生活","信仰原则","圣经经文","讲道"]},
"祷告":{syn:["祈祷","祷告会","代祷","prayer","pray"],sem:["呼求","亲近神","灵修","敬拜"],
 theme:["祷告蒙应允","不住祷告","主祷文","禁食祷告","晨祷","晚祷","祷告的操练"]},
"圣经":{syn:["经文","圣言","神的话","bible","scripture"],sem:["读经","查经","释经","解经"],
 theme:["圣经权威","默示","旧约","新约","圣经注释","读经方法"]},
"婚姻":{syn:["夫妻","婚恋","结婚","marriage"],sem:["爱情","家庭","配偶","离婚"],
 theme:["婚前辅导","夫妻关系","婆媳","亲密关系","婚外情","饶恕"]},
"孩子":{syn:["儿童","子女","儿女","亲子","children"],sem:["教育","管教","青少年","父母"],
 theme:["亲子教育","主日学","叛逆","家庭祭坛","青少年事工"]},
"工作":{syn:["职场","职业","事业","work","job"],sem:["上班","老板","同事","失业"],
 theme:["工作伦理","呼召","职业选择","安息","工作与家庭","金钱观"]},
"金钱":{syn:["财富","钱财","理财","money"],sem:["奉献","贪财","贫穷","富足"],
 theme:["十一奉献","管家","贪婪","知足","债务","投资"]},
"疾病":{syn:["生病","病痛","医治","healing"],sem:["健康","医院","癌症","痛苦"],
 theme:["神医治","苦难","信心医治","临终关怀","安慰"]},
"死亡":{syn:["离世","去世","death"],sem:["永生","天堂","地狱","复活"],
 theme:["临终","丧事","哀伤","死亡的意义","末世"]},
"忧虑":{syn:["焦虑","担心","挂虑","anxiety","worry"],sem:["压力","恐惧","不安","失眠"],
 theme:["平安","交托","信靠","抑郁","心理健康"]},
"饶恕":{syn:["宽恕","原谅","forgiveness"],sem:["和好","怨恨","苦毒"],
 theme:["饶恕的功课","人际冲突","医治释放","悔改"]},
"教会":{syn:["教堂","团契","church"],sem:["聚会","敬拜","牧养","小组"],
 theme:["教会历史","教会增长","植堂","长老","执事","教会合一"]},
"宣教":{syn:["差传","传福音","布道","mission"],sem:["福音","见证","宣教士"],
 theme:["大使命","跨文化","未得之民","宣教历史","短宣"]},
"敬拜":{syn:["赞美","诗歌","worship"],sem:["唱诗","敬拜团","主日崇拜"],
 theme:["敬拜神学","圣乐","敬拜生活","祷告敬拜"]},
"信心":{syn:["信靠","相信","faith"],sem:["盼望","交托","顺服"],
 theme:["信心功课","信心试炼","因信称义","信心伟人"]},
"苦难":{syn:["患难","试炼","suffering"],sem:["痛苦","逼迫","逆境"],
 theme:["苦难神学","神为何允许苦难","忍耐","安慰","约伯"]},
"试探":{syn:["诱惑","temptation"],sem:["罪","情欲","私欲"],
 theme:["胜过试探","逃避试探","属灵争战","节制"]},
"偶像":{syn:["拜偶像","idol"],sem:["崇拜","迷信","算命"],
 theme:["十诫","独一真神","偶像崇拜","民间信仰"]},
"时间":{syn:["光阴","time"],sem:["忙碌","效率","拖延"],
 theme:["时间管理","珍惜光阴","安息","优先次序","浪费时间"]},
"手机":{syn:["智能手机","iphone","smartphone"],sem:["网络","社交媒体","刷屏"],
 theme:["手机成瘾","沉迷","自律","亲子手机","时间管理"]},
"网络":{syn:["互联网","上网","internet"],sem:["社交媒体","短视频","直播"],
 theme:["网络成瘾","沉迷","色情","自律","网络宣教"]},
"酒":{syn:["喝酒","饮酒","alcohol"],sem:["醉酒","酗酒","成瘾"],
 theme:["节制","酒与基督徒","戒酒","圣经与酒"]},
"家庭":{syn:["家人","family"],sem:["夫妻","亲子","父母","儿女"],
 theme:["家庭祭坛","婚姻","亲子教育","孝敬父母","家庭关系"]},
"青少年":{syn:["青年","年轻人","youth"],sem:["学生","校园","叛逆"],
 theme:["青少年事工","亲子","手机成瘾","青年团契","校园宣教"]},
"孤独":{syn:["寂寞","lonely"],sem:["单身","独处","陪伴"],
 theme:["神的同在","团契生活","单身生活","安慰"]},
"愤怒":{syn:["怒气","发怒","anger"],sem:["脾气","冲突","怨恨"],
 theme:["控制情绪","饶恕","忍耐","温柔","人际关系"]},
"骄傲":{syn:["自高","pride"],sem:["谦卑","虚荣","自我中心"],
 theme:["谦卑功课","十字架","破碎","顺服"]},
"谦卑":{syn:["谦逊","humility"],sem:["骄傲","温柔","顺服"],
 theme:["谦卑功课","仆人领袖","破碎","十字架"]},
"爱":{syn:["爱情","慈爱","love"],sem:["怜悯","恩慈","接纳"],
 theme:["神的爱","爱人如己","爱的真谛","婚姻爱情","大诫命"]},
"恩典":{syn:["恩惠","grace"],sem:["怜悯","救恩","赦免"],
 theme:["恩典神学","因信称义","白白的恩典","恩典与律法"]},
"救恩":{syn:["得救","拯救","salvation"],sem:["福音","重生","悔改"],
 theme:["救恩确据","因信称义","十字架","永生"]},
"复活":{syn:["死里复活","resurrection"],sem:["永生","空坟墓","再来"],
 theme:["复活节","复活的盼望","身体复活","主再来"]},
"圣灵":{syn:["圣神","holy spirit"],sem:["圣灵充满","恩赐","果子"],
 theme:["圣灵工作","属灵恩赐","圣灵果子","灵恩","方言"]},
"耶稣":{syn:["基督","主耶稣","jesus","christ"],sem:["救主","弥赛亚","神的儿子"],
 theme:["耶稣生平","十字架","复活","耶稣教导","登山宝训"]},
"十字架":{syn:["十架","cross"],sem:["受难","救赎","宝血"],
 theme:["十字架神学","背十字架","受难周","救恩"]},
"罪":{syn:["罪恶","犯罪","sin"],sem:["悔改","赦免","堕落"],
 theme:["原罪","认罪","胜过罪","罪的工价","圣洁"]},
"悔改":{syn:["认罪","repentance"],sem:["回转","重生","赦免"],
 theme:["悔改的果子","认罪悔改","复兴","圣洁生活"]},
"洗礼":{syn:["受洗","baptism"],sem:["浸礼","归主","重生"],
 theme:["洗礼意义","初信栽培","教会礼仪"]},
"奉献":{syn:["献上","offering"],sem:["十一","金钱","事奉"],
 theme:["奉献神学","管家","全然奉献","奉献自己"]},
"牧师":{syn:["传道人","牧者","pastor"],sem:["讲道","牧养","长老"],
 theme:["牧师呼召","牧养事工","讲道学","教牧关怀"]},
"查经":{syn:["读经","bible study"],sem:["释经","解经","灵修"],
 theme:["查经方法","小组查经","圣经注释","归纳式查经"]},
"灵修":{syn:["灵命","devotion"],sem:["祷告","读经","亲近神"],
 theme:["灵修生活","荒漠甘泉","活水","每日灵修","属灵操练"]},
"见证":{syn:["见证分享","testimony"],sem:["信主经历","生命改变"],
 theme:["见证集","福音见证","宣教见证"]},
"末世":{syn:["末日","end times"],sem:["主再来","启示录","预言"],
 theme:["末世论","灾难","千禧年","警醒等候"]},
"天堂":{syn:["天国","heaven"],sem:["永生","新天新地","乐园"],
 theme:["天堂的盼望","永恒","死亡与永生"]},
"魔鬼":{syn:["撒旦","邪灵","satan"],sem:["属灵争战","试探","赶鬼"],
 theme:["胜过魔鬼","属灵军装","邪灵捆绑","释放"]},
"赶鬼":{syn:["驱魔","释放"],sem:["邪灵","属灵争战","医治释放"],
 theme:["赶鬼事工","邪灵捆绑","属灵权柄"]},
"咒诅":{syn:["诅咒","咒术","巫术"],sem:["属灵争战","邪术","算命"],
 theme:["破除咒诅","祝福与咒诅","民间信仰","释放"]},
"安息":{syn:["休息","安息日","rest","sabbath"],sem:["忙碌","疲惫","停工"],
 theme:["安息神学","守安息日","工作与安息","在主里安息"]},
"圣洁":{syn:["成圣","holiness"],sem:["分别为圣","敬虔","纯洁"],
 theme:["成圣之路","圣洁生活","胜过罪","敬虔操练"]},
"顺服":{syn:["顺从","obedience"],sem:["听命","降服","谦卑"],
 theme:["顺服功课","顺服神","顺服权柄","十字架道路"]}
};
var LAYER_NAMES=["原词","同义词/繁简/外文","语义扩展","主题关联","系列合集追查","遗漏反查"];
var LAYER_REL=[100,85,70,55,60,50];
function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){
 return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
/* 动态扩展：概念库命中 + 标题共现词挖掘（未知主题自动生成，不固定套用） */
function expand(kw,titles){
 var layers=[[],[],[],[],[],[]],seen={};
 function add(li,term){term=(term||"").trim();if(!term||term===kw||seen[term])return;
  seen[term]=1;layers[li].push(term)}
 var hit=false;
 Object.keys(CONCEPTS).forEach(function(k){
  if(kw.indexOf(k)>=0||k.indexOf(kw)>=0){hit=true;var c=CONCEPTS[k];
   c.syn.forEach(function(t){add(1,t)});c.sem.forEach(function(t){add(2,t)});
   c.theme.forEach(function(t){add(3,t)})}});
 if(!hit&&titles&&titles.length){
  /* 共现挖掘：含原词的标题里高频二字词作语义扩展 */
  var freq={},stop="的了是在和与之也都就为以对从到把被让给向于中上下个这那有无不人神主";
  titles.forEach(function(t){if(t.indexOf(kw)<0)return;
   var s=t.replace(new RegExp(kw.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"g")," ");
   for(var i=0;i+1<s.length;i++){var w=s.slice(i,i+2);
    if(!/^[\u4e00-\u9fff]{2}$/.test(w))continue;
    if(stop.indexOf(w[0])>=0||stop.indexOf(w[1])>=0)continue;
    freq[w]=(freq[w]||0)+1}});
  Object.keys(freq).filter(function(w){return freq[w]>=2})
   .sort(function(a,b){return freq[b]-freq[a]}).slice(0,10)
   .forEach(function(w){add(2,w)});
  /* 通用主题关联骨架 */
  ["圣经","讲道","见证","祷告"].forEach(function(t){add(3,kw+" "+t)});
 }
 layers[0]=[kw];
 return layers;
}
/* 动态关键词库：localStorage 持久化，按原词分主题存，不混主题 */
var LIBKEY="gospel-kw-library-v1";
function libLoad(){try{return JSON.parse(localStorage.getItem(LIBKEY)||"{}")}catch(e){return{}}}
function libSave(lib){try{localStorage.setItem(LIBKEY,JSON.stringify(lib))}catch(e){}}
function libRecord(kw,scope,termStats){
 var lib=libLoad(),rec=lib[kw]||{terms:{},searches:0};
 rec.searches++;rec.lastScope=scope;rec.updated=new Date().toISOString().slice(0,10);
 termStats.forEach(function(s){rec.terms[s.term]={layer:s.layer,hits:s.hits,scope:scope}});
 lib[kw]=rec;libSave(lib);return rec;
}
function libTerms(kw){var rec=libLoad()[kw];if(!rec)return[];return Object.keys(rec.terms).filter(function(t){return rec.terms[t].layer>=1&&rec.terms[t].layer<=3})}
/* 检索报告 HTML：区分已查/已找到/未查/无法访问，未穷尽不宣称穷尽 */
function reportHtml(r){
 var layerRows=r.layers.map(function(terms,i){
  if(!terms.length)return "<div><b>第"+(i+1)+"层 "+LAYER_NAMES[i]+"</b>：本轮无新词/无新线索</div>";
  return "<div><b>第"+(i+1)+"层 "+LAYER_NAMES[i]+"</b>："+terms.map(function(t){
   var st=r.termStats[t];
   return '<span class="tag" title="'+(st?("命中 "+st.hits+" 条"):"未单独统计")+'">'+esc(t)
    +(st?("（"+st.hits+"）"):"")+"</span>"}).join(" ")+"</div>"}).join("");
 return '<details class="gsReport" open><summary>检索报告（全局搜索规则：自动延伸·深度挖掘·追查遗漏）</summary>'
 +"<div>原词：「"+esc(r.kw)+"」 · 范围："+esc(r.scopeName)+"（扩展词在选定范围内搜"
 +(r.scope==="body"?"，仅正文扩展词只认正文":"")+"）</div>"
 +layerRows
 +"<div><b>已查范围</b>："+esc(r.checked.join("、"))+"</div>"
 +"<div><b>已找到</b>：共 "+r.total+" 条（直接相关 "+r.direct+" 条 · 延伸相关 "+r.extended
 +" 条 · 有音频 "+r.withAudio+" 条 · 有全文 "+r.withFull+" 条），重复已合并保留出处，结果分批展示可继续加载。</div>"
 +(r.newClues&&r.newClues.length?"<div><b>新线索（遗漏反查已续搜）</b>："+r.newClues.map(esc).join("、")+"</div>":"")
 +(r.unchecked&&r.unchecked.length?"<div><b>未查/无法访问</b>："+r.unchecked.map(esc).join("；")
   +"。未穷尽以上范围，不宣称全站穷尽。</div>":"")
 +"<div><b>穷尽口径</b>：所有可访问范围逐项查完，遗漏反查已跑 "+(r.rounds||1)
 +" 轮到无新线索才停；未查完不收尾，无法访问的已逐项说明原因和替代路线。</div>"
 +"<div>动态关键词库已记录本次扩展词与命中/无果（本机保存，下次同主题复用）。</div></details>";
}
window.GS={expand:expand,reportHtml:reportHtml,libRecord:libRecord,libTerms:libTerms,
 LAYER_NAMES:LAYER_NAMES,LAYER_REL:LAYER_REL,esc:esc};
})();
