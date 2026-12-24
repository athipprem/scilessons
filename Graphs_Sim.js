/* Graphs_Sim.js - behaviour for the Unit 71 warm-up and both lessons (Graphs and data).
   Every record goes to localStorage (sciU071Warm, sciU071L1, sciU071L2) and is carried by the Unit 71 results file. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var PAGE=document.body.getAttribute('data-page')||'l1';
var KEY={warm:'sciU071Warm',l1:'sciU071L1',l2:'sciU071L2'}[PAGE];
var old=null; try{old=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
var LOG={page:PAGE,startedAt:(old&&old.startedAt)||new Date().toISOString(),finishedAt:(old&&old.finishedAt)||null,
  screensSeen:(old&&old.screensSeen)||['s1'],selfCheck:(old&&old.selfCheck)||[],widgets:(old&&old.widgets)||{}};
function save(){LOG.savedAt=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(LOG))}catch(e){}}
function note(id,o){o.at=new Date().toISOString();(LOG.widgets[id]=LOG.widgets[id]||[]).push(o);save()}
save();
var INK='#17243f',SLATE='#2b3f66',ORANGE='#e8790a',RED='#c62828',BLUE='#2f6db5',GREEN='#2f6b1f';
function svg(w,h,inner,label){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'" style="width:100%;max-width:460px;height:auto;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>'}
function T(x,y,s,sz,a,c,w,ex){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" font-size="'+(sz||15)+'" font-weight="'+(w||700)+'" fill="'+(c||INK)+'"'+(ex||'')+'>'+s+'</text>'}
function R(x,y,w,h,f,s,rx){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx||0)+'" fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width="2"':'')+'/>'}
function P(d,s,w,f,ex){return '<path d="'+d+'" stroke="'+s+'" stroke-width="'+(w||2)+'" fill="'+(f||'none')+'"'+(ex||'')+'/>'}
function C(x,y,r,f,s){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'"'+(s?' stroke="'+s+'" stroke-width="2"':'')+'/>'}
/* one chart frame: o = {xmax,ymax,xstep,ystep,xl,yl} ; returns {bg,X,Y} */
function chart(o){
  var L=58,Rr=404,Tp=30,B=196;
  function X(v){return L+(Rr-L)*v/o.xmax} function Y(v){return B-(B-Tp)*v/o.ymax}
  var s=R(0,0,420,250,'#fff'),v;
  for(v=0;v<=o.ymax;v+=o.ystep) s+=P('M'+L+' '+Y(v)+'H'+Rr,'#d5dbe4',1)+T(L-6,Y(v)+5,v,13,'end');
  for(v=0;v<=o.xmax;v+=o.xstep) s+=P('M'+X(v)+' '+Tp+'V'+B,'#e6eaf0',1)+T(X(v),B+17,v,13);
  s+=P('M'+L+' '+(Tp-6)+'V'+B+'H'+(Rr+6),INK,2.5)+T((L+Rr)/2,B+40,o.xl,14,'middle',SLATE,800)+T(14,18,'&#8593; '+o.yl,14,'start',SLATE,800);
  return {bg:s,X:X,Y:Y};
}
function done(w){
  w.setAttribute('data-wdone','1');
  $$('.after',w).forEach(function(a){a.classList.remove('hid')});
  var sc=w.closest('.screen');
  if($$('.gw',sc).every(function(x){return x.getAttribute('data-wdone')==='1'})) sc.setAttribute('data-game-pass','1');
  if(window.sciRefresh) window.sciRefresh();
  tick();
}
function tick(){
  var sc=$('.screen.active'); if(!sc) return;
  var all=$$('.screen'), nx=$('#next');
  if(sc===all[all.length-1] && nx && !nx.disabled && !LOG.finishedAt) LOG.finishedAt=new Date().toISOString();
  save();
}
document.addEventListener('screenshown',function(e){if(LOG.screensSeen.indexOf(e.detail.id)<0)LOG.screensSeen.push(e.detail.id); tick()});
function say(w,t,ok){var m=$('.msg',w); if(m){m.innerHTML=t; m.className='msg'+(ok===true?' ok':ok===false?' no':'')}}
function btns(box,list,cls){box.innerHTML=list.map(function(l,i){return '<button type="button" class="'+(cls||'choice')+'" data-i="'+i+'">'+l+'</button>'}).join(''); return $$('button',box)}
/* a small number stepper: he sets a value and presses Check (no choices to guess from) */
function stepper(box,start,step,unit,onCheck){
  var v=start;
  box.innerHTML='<div class="step"><button type="button" class="gwbtn minus" aria-label="less">&minus;</button><b class="val"></b><button type="button" class="gwbtn plus" aria-label="more">+</button><button type="button" class="gwbtn ck">Check</button></div>';
  function show(){$('.val',box).textContent=v+' '+unit}
  $('.minus',box).onclick=function(){v=Math.max(0,v-step);show()};
  $('.plus',box).onclick=function(){v+=step;show()};
  $('.ck',box).onclick=function(){onCheck(v)}; show();
}

/* ================= WARM-UP ================= */
/* 1. three-link chain */
$$('.chainw').forEach(function(w){
  var dr=$('[data-draw="pipe"]',w), len=3, seen={}, phase=0, t0=null;
  function pipe(){
    var W=60+len*56, sp=(6-len)*2.2, s=R(30,30,W,46,'#fde3c4',INK,10)+R(30+W-4,26,8,54,INK);
    for(var i=0;i<6;i++){var cx=44+i*((W-30)/5); s+='<circle cx="'+cx+'" cy="53" r="6" fill="'+SLATE+'"><animate attributeName="cy" values="42;64;42" dur="'+(1/sp*3).toFixed(2)+'s" repeatCount="indefinite"/></circle>'}
    s+=T(210,104,(len>=4?'long pipe: the dots move slowly':len<=2?'short pipe: the dots move fast':'middle pipe'),16);
    dr.innerHTML=svg(420,116,s,'A straw pipe with moving dots inside')+'';
  }
  $('.cut',w).onclick=function(){if(len>1)len--;pipe();chk()};
  $('.grow',w).onclick=function(){if(len<5)len++;pipe();chk()};
  function chk(){if(len<=2)seen.s=1;if(len>=4)seen.l=1;note('straw',{length:len});if(seen.s&&seen.l&&phase===0){phase=1;$('.build',w).classList.remove('hid')}}
  pipe();
  /* build two chains */
  var want=[['long','slow','low'],['short','fast','high']], got=[[null,null,null],[null,null,null]], sel=null, fixed=false, built=false;
  var bank=btns($('.bank',w),['fast','low','long','high','short','slow']);
  var slots=$$('.slot',w);
  bank.forEach(function(b){b.onclick=function(){if(built)return;bank.forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');sel=b.textContent}});
  slots.forEach(function(sl){sl.onclick=function(){
    if(built||!sel)return; var c=+sl.getAttribute('data-c'),k=+sl.getAttribute('data-k');
    got[c][k]=sel; sl.textContent=sel; sel=null; bank.forEach(function(x){x.classList.remove('sel')});
  }});
  $('.snap',w).onclick=function(){
    if(built)return; var ok=true,gap=false;
    got.forEach(function(g,c){
      var w2=want[c]; if(g[0]&&g[2]&&!g[1]) gap=true;
      var good=(g.join()===want[0].join())||(g.join()===want[1].join()); if(!good)ok=false;
    });
    if(ok && got[0].join()===got[1].join()) ok=false;
    note('chains',{chain1:got[0].join(' > '),chain2:got[1].join(' > '),ok:ok});
    if(ok){built=true;say(w,'&#10004; Both chains hold: long, slow, low and short, fast, high.',true);$('.mend',w).classList.remove('hid');return}
    say(w,gap?'&#10008; The chain falls apart: the middle link is missing.':'&#10008; The chain falls apart. Length, then speed, then note.',false);
    slots.forEach(function(sl){sl.textContent='tap here'}); got=[[null,null,null],[null,null,null]];
  };
  /* mend the broken chain */
  var words=$$('.bw',w), picked=false;
  words.forEach(function(b){b.onclick=function(){
    if(fixed)return; var ok=b.getAttribute('data-bad')==='1'; note('mend',{tapped:b.textContent,ok:ok});
    if(ok){picked=true;b.classList.add('bad');$('.swap',w).classList.remove('hid');say(w,'That is the word. Swap it.')}
    else say(w,'&#10008; That word is fine. Which word does not say what the dots do?',false);
  }});
  btns($('.swaps',w),['louder','faster','longer']).forEach(function(b){b.onclick=function(){
    if(fixed||!picked)return; var ok=b.textContent==='faster'; note('swap',{chosen:b.textContent,ok:ok});
    if(!ok){b.classList.add('bad');say(w,'&#10008; Watch the short pipe again. What do the dots do?',false);return}
    fixed=true;b.classList.add('good');words.forEach(function(x){if(x.getAttribute('data-bad')==='1')x.textContent='faster'});
    say(w,'&#10004; Mended: short, fast, high.',true);done(w);
  }});
});
/* 2. two watchers */
$$('.watchw').forEach(function(w){
  var marks={ns:null,nh:null,fs:null,fh:null}, sel=null, over=false;
  var NAMES={ns:'Near: see',nh:'Near: hear',fs:'Far: see',fh:'Far: hear'};
  var mb=btns($('.marks',w),[NAMES.ns,NAMES.nh,NAMES.fs,NAMES.fh]), K=['ns','nh','fs','fh'];
  mb.forEach(function(b,i){b.onclick=function(){if(over)return;sel=K[i];mb.forEach(function(x){x.classList.remove('sel')});b.classList.add('sel')}});
  function line(who,a,b){
    var h='<div class="tl"><b>'+who+' watcher</b><div class="ticks">';
    ['bang!','+1 s','+2 s','+3 s'].forEach(function(l,t){
      var m=(marks[a]===t?'<em>see</em>':'')+(marks[b]===t?'<em>hear</em>':'');
      h+='<button type="button" class="tick" data-a="'+a+'" data-t="'+t+'"><span>'+m+'</span>'+l+'</button>'});
    return h+'</div></div>';
  }
  function draw(){
    $('.lines',w).innerHTML=line('Near','ns','nh')+line('Far','fs','fh');
    $$('.tick',w).forEach(function(b){b.onclick=function(){
      if(over)return; if(!sel){say(w,'First tap one of the four marks.');return}
      if(sel.charAt(0)!==b.getAttribute('data-a').charAt(0)){say(w,'That mark belongs on the other line.');return}
      marks[sel]=+b.getAttribute('data-t'); draw();
    }});
  }
  draw();
  $('.play',w).onclick=function(){
    if(over)return;
    if(K.some(function(k){return marks[k]===null})){say(w,'Place all four marks first.');return}
    var ok=marks.ns===0&&marks.fs===0&&marks.nh>0&&marks.fh>marks.nh;
    note('watchers',{nearSee:marks.ns,nearHear:marks.nh,farSee:marks.fs,farHear:marks.fh,ok:ok});
    var s=R(0,0,420,130,'#eef1f7')+P('M0 112H420','#6a7a5a',6)+C(40,60,14,ORANGE)+T(52,30,'flash + bang',13)+C(170,92,11,SLATE)+T(170,128,'near',13)+C(380,92,11,SLATE)+T(380,128,'far',13);
    s+='<circle cx="40" cy="60" r="10" fill="none" stroke="'+SLATE+'" stroke-width="4"><animate attributeName="r" values="10;340" dur="3s" fill="freeze"/><animate attributeName="opacity" values="1;0.35" dur="3s" fill="freeze"/></circle>';
    $('[data-draw="hill"]',w).innerHTML=svg(420,134,s,'A flash and bang on a hill, a near watcher and a far watcher');
    if(ok){over=true;say(w,'&#10004; Light reaches both at once: everyone sees the flash together. The bang takes longer to reach the far watcher.',true);done(w)}
    else say(w,'&#10008; Watch again. The light is at both watchers straight away. The ring of sound travels out slowly. Move your marks.',false);
  };
});

/* ================= LESSON 1 ================= */
function rocketDist(p,size,slope){var d={2:3,4:6,6:8,8:11,10:13}[p]; if(size==='big')d+=3; if(slope==='uphill')d-=2; return d}
function rocketPic(d,label){
  var s=R(0,0,420,92,'#eef1f7')+P('M14 46H406',INK,3), x=30+d*22;
  for(var m=0;m<=16;m+=4) s+=P('M'+(30+m*22)+' 62v8',INK,2)+T(30+m*22,86,m+' m',12);
  s+='<g><animateTransform attributeName="transform" type="translate" from="'+(30-x)+' 0" to="0 0" dur="1s" fill="freeze"/><ellipse cx="'+x+'" cy="46" rx="22" ry="14" fill="'+ORANGE+'" stroke="'+INK+'" stroke-width="2"/></g>';
  return svg(420,94,s,label);
}
/* 1 pump and launch */
$$('.rocketw').forEach(function(w){
  var p=null,used={};
  var bs=btns($('.pumps',w),['2 pumps','4 pumps','6 pumps','8 pumps','10 pumps']);
  bs.forEach(function(b,i){b.onclick=function(){bs.forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');p=[2,4,6,8,10][i];say(w,'You chose '+p+' pumps. Launch!')}});
  $('.launch',w).onclick=function(){
    if(p===null){say(w,'Pick the pumps first.');return}
    var d=rocketDist(p,'small','flat'); used[p]=d; note('rocket',{pumps:p,distance:d});
    $('[data-draw="track"]',w).innerHTML=rocketPic(d,'Balloon rocket on a string');
    say(w,'It flew <b>'+d+' m</b>.');
    if(Object.keys(used).length>=3) done(w);
  };
  $('[data-draw="track"]',w).innerHTML=rocketPic(0,'Balloon rocket at the start');
});
/* 2 the graph draws itself */
$$('.dotw').forEach(function(w){
  var data=[[2,3],[6,8],[10,13]], i=0, stage=0, pts=[];
  var G=chart({xmax:10,ymax:14,xstep:2,ystep:2,xl:'Number of pumps (I chose)',yl:'Distance in m (I found)'});
  function draw(){
    var s=G.bg; pts.forEach(function(d){s+=P('M'+G.X(d[0])+' '+G.Y(0)+'V'+G.Y(d[1])+'H'+G.X(0),ORANGE,1.5,'none',' stroke-dasharray="4 4"')+C(G.X(d[0]),G.Y(d[1]),6,SLATE)});
    $('[data-draw="dots"]',w).innerHTML=svg(420,250,s,'Graph of pumps against distance');
    if(i<3){
      var d=data[i];
      $('.ask',w).innerHTML='Launch '+(i+1)+': you pumped <b>'+d[0]+'</b> times. It flew <b>'+d[1]+' m</b>.<br>'+(stage===0?'Tap the number <b>you picked</b>.':'Now tap the number the <b>rocket gave</b>.');
      var nums=(i===1)?[d[1],d[0]]:[d[0],d[1]];
      btns($('.nums',w),nums.map(String)).forEach(function(b){b.onclick=function(){
        var ok=+b.textContent===d[stage]; note('dots',{launch:i+1,step:stage===0?'picked':'found',tapped:+b.textContent,ok:ok});
        if(!ok){b.classList.add('bad');say(w,stage===0?'That is what the rocket gave. Which did you choose?':'That is what you chose. What did the rocket give?',false);return}
        if(stage===0){stage=1;say(w,'&#10004; It slides along the bottom.',true)}
        else{pts.push(d);i++;stage=0;say(w,'&#10004; It goes up the side. A dot appears.',true)}
        draw();
      }});
    } else {$('.ask',w).innerHTML='Three launches, three dots.';$('.nums',w).innerHTML='';done(w)}
  }
  draw();
});
/* 3 and 7b: put tiles in two slots */
$$('.slotsw').forEach(function(w){
  var want={choose:'number of pumps',find:'distance flown'}, sel=null, got={};
  var tiles=btns($('.tiles',w),['distance flown','number of pumps']);
  tiles.forEach(function(b){b.onclick=function(){tiles.forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');sel=b.textContent}});
  $$('.slot',w).forEach(function(sl){sl.onclick=function(){
    var k=sl.getAttribute('data-s'); if(!sel||got[k])return;
    var ok=sel===want[k]; note('slots',{slot:k,tile:sel,ok:ok});
    if(!ok){say(w,'&#10008; Which one did your own finger set?',false);return}
    got[k]=1;sl.textContent=sel;sl.classList.add('good');sel=null;tiles.forEach(function(x){x.classList.remove('sel')});
    if(got.choose&&got.find){say(w,'&#10004; I choose the pumps. I find the distance.',true);done(w)}
  }});
});
/* 4 porridge */
$$('.porridgew').forEach(function(w){
  var temps={0:70,5:52,10:40,15:32,20:27}, seen={};
  var G=chart({xmax:20,ymax:80,xstep:5,ystep:20,xl:'Time in minutes (I chose)',yl:'Temperature in °C (I found)'});
  function draw(){var s=G.bg;Object.keys(seen).forEach(function(m){s+=C(G.X(+m),G.Y(temps[m]),6,SLATE)});$('[data-draw="cool"]',w).innerHTML=svg(420,250,s,'Porridge temperature at the times you chose')}
  btns($('.times',w),['0 min','5 min','10 min','15 min','20 min'],'gwbtn').forEach(function(b,i){b.onclick=function(){
    var m=[0,5,10,15,20][i]; seen[m]=1; note('porridge',{minute:m}); draw();
    say(w,'You chose minute <b>'+m+'</b>. The thermometer says <b>'+temps[m]+' °C</b>.');
    if(Object.keys(seen).length>=4) done(w);
  }});
  draw();
});
/* 5 question tiles */
$$('.askw').forEach(function(w){
  var G=chart({xmax:40,ymax:80,xstep:10,ystep:20,xl:'Ramp height (cm)',yl:'Roll distance (cm)'});
  var s=G.bg+P('M'+G.X(10)+' '+G.Y(22)+'L'+G.X(20)+' '+G.Y(40)+'L'+G.X(30)+' '+G.Y(56)+'L'+G.X(40)+' '+G.Y(70),SLATE,4);
  [[10,22],[20,40],[30,56],[40,70]].forEach(function(d){s+=C(G.X(d[0]),G.Y(d[1]),5,SLATE)});
  $('[data-draw="stranger"]',w).innerHTML=svg(420,250,s,'A graph with labelled axes and no title');
  var got=[null,null], sel=null, over=false;
  var tiles=btns($('.tiles',w),['the roll distance','the ramp height']);
  tiles.forEach(function(b){b.onclick=function(){if(over)return;tiles.forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');sel=b.textContent}});
  var slots=$$('.slot',w);
  slots.forEach(function(sl,i){sl.onclick=function(){
    if(over||!sel)return; got[i]=sel; sl.textContent=sel;
    if(got[0]&&got[1]){
      var ok=got[0]==='the ramp height'&&got[1]==='the roll distance'; note('question',{q:'Does '+got[0]+' change '+got[1]+'?',ok:ok});
      if(ok){over=true;say(w,'&#10004; Does the ramp height change the roll distance? Yes: that is what the graph tests.',true);done(w)}
      else{say(w,'&#10008; Read it aloud: &ldquo;Does '+got[0]+' change '+got[1]+'?&rdquo; That is nonsense. Look at the bottom axis.',false);got=[null,null];slots.forEach(function(x){x.textContent='___'})}
    }
  }});
});
/* 6 keep the rest the same */
$$('.dialsw').forEach(function(w){
  var now={pumps:4,size:'small',slope:'flat'}, last=null, muddle=false, clean=false;
  var OPT={pumps:[4,8],size:['small','big'],slope:['flat','uphill']};
  Object.keys(OPT).forEach(function(k){
    var bs=btns($('[data-dial="'+k+'"]',w),OPT[k].map(String));
    bs.forEach(function(b,i){if(OPT[k][i]===now[k])b.classList.add('sel');b.onclick=function(){bs.forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');now[k]=OPT[k][i]}});
  });
  $('.launch',w).onclick=function(){
    var d=rocketDist(now.pumps,now.size,now.slope);
    $('[data-draw="track2"]',w).innerHTML=rocketPic(d,'Balloon rocket test');
    var changed=last?Object.keys(OPT).filter(function(k){return last[k]!==now[k]}):[];
    note('dials',{pumps:now.pumps,size:now.size,slope:now.slope,distance:d,changed:changed.join('+')});
    if(!last) say(w,'It flew '+d+' m. Now move <b>two</b> dials and launch again.');
    else if(changed.length>1){muddle=true;say(w,'It flew '+d+' m (before: '+last.d+' m). You changed '+changed.length+' things. Which one did it? Nobody can say. If two things change, you cannot tell which one did it.<br>Now change <b>just one</b>.',false)}
    else if(changed.length===1){if(muddle){clean=true;say(w,'&#10004; It flew '+d+' m (before: '+last.d+' m). Only the '+changed[0]+' changed, so the '+changed[0]+' did it.',true)}else say(w,'One change, clear answer. Now try moving <b>two</b> dials.')}
    else say(w,'Nothing changed. Move two dials.');
    last={pumps:now.pumps,size:now.size,slope:now.slope,d:d};
    if(muddle&&clean) done(w);
  };
});
/* 7 pick the pair */
$$('.pairw').forEach(function(w){
  var COLS=['Pumps','Balloon','String'];
  var ROWS=[[4,'small','flat'],[8,'big','flat'],[8,'small','flat'],[4,'big','uphill'],[8,'small','uphill'],[4,'small','uphill']];
  var ROUNDS=[{col:0,q:'Does the number of pumps change the distance?',pairs:['0-2','4-5']},{col:1,q:'Does the balloon size change the distance?',pairs:['1-2']}];
  var r=0, sel=[], covered=false;
  function draw(){
    var R0=ROUNDS[r];
    $('.ask',w).innerHTML='Round '+(r+1)+' of 2: <b>'+R0.q+'</b><br>1. Cover the column you are testing.<br>2. Everything else must match.';
    var h='<table class="rt"><tr><th>Rocket</th>'+COLS.map(function(c,i){return '<th><button type="button" class="colb" data-c="'+i+'">'+c+'</button></th>'}).join('')+'</tr>';
    ROWS.forEach(function(row,i){h+='<tr class="'+(sel.indexOf(i)>=0?'on':'')+'"><td><button type="button" class="rowb" data-r="'+i+'">'+'ABCDEF'[i]+'</button></td>'+row.map(function(v,c){return '<td class="'+(covered&&c===R0.col?'cov':'')+'">'+(covered&&c===R0.col?'&#9632;':v)+'</td>'}).join('')+'</tr>'});
    $('.tbl',w).innerHTML=h+'</table>';
    $$('.colb',w).forEach(function(b){b.onclick=function(){
      var ok=+b.getAttribute('data-c')===R0.col; note('cover',{round:r+1,col:b.textContent,ok:ok});
      if(ok){covered=true;say(w,'Covered. Now tap two rockets whose other columns match.');draw()} else say(w,'Cover the column the question is testing.',false);
    }});
    $$('.rowb',w).forEach(function(b){b.onclick=function(){
      if(!covered){say(w,'Cover a column first: tap its heading.');return}
      var i=+b.getAttribute('data-r'), k=sel.indexOf(i); if(k>=0)sel.splice(k,1); else sel.push(i);
      if(sel.length===2){
        var key=sel.slice().sort().join('-'), ok=R0.pairs.indexOf(key)>=0; note('pair',{round:r+1,pair:'ABCDEF'[sel[0]]+'ABCDEF'[sel[1]],ok:ok});
        if(ok){say(w,'&#10004; Only the covered column differs. A fair pair.',true);sel=[];covered=false;r++;if(r>=ROUNDS.length){$('.tbl',w).innerHTML='';$('.ask',w).innerHTML='Two fair pairs found. Change one thing and keep the rest the same.';done(w);return}}
        else{say(w,'&#10008; Those two do not work. Outside the cover, every column must match, and the covered one must differ.',false);sel=[]}
      }
      draw();
    }});
  }
  draw();
});
/* 8 unfair is not "no" */
$$('.unfairw').forEach(function(w){
  var items=$$('.item',w), n=0;
  items.forEach(function(it,k){
    var opts=["the test is unfair, so we can't tell","the test is unfair, so it doesn't work"]; if(k===1)opts.reverse();
    btns($('.tiles',it),opts).forEach(function(b){b.onclick=function(){
      if(it.getAttribute('data-d'))return; var ok=b.textContent.indexOf("can't tell")>=0; note('unfair',{story:k+1,tile:b.textContent,ok:ok});
      var f=$('.ifb',it);
      if(!ok){b.classList.add('bad');f.className='ifb no';f.textContent='Careful: maybe it does work. This test just cannot show it.';return}
      it.setAttribute('data-d','1');b.classList.add('good');f.className='ifb ok';f.textContent='✔ Unfair means we do not know yet. It does not mean no.';
      if(++n===items.length) done(w);
    }});
  });
});

/* ================= LESSON 2 ================= */
var WALK=[[0,0],[2,20],[4,50],[6,60]];
function interp(pts,x){for(var i=1;i<pts.length;i++){if(x<=pts[i][0]){var a=pts[i-1],b=pts[i];return a[1]+(b[1]-a[1])*(x-a[0])/(b[0]-a[0])}}return pts[pts.length-1][1]}
window.sciGraphsTest={interp:interp,WALK:WALK,rocketDist:rocketDist};
/* 1 up then across */
$$('.fingerw').forEach(function(w){
  var G=chart({xmax:6,ymax:70,xstep:1,ystep:10,xl:'Time walking (minutes)',yl:'Distance (m)'});
  var x=1, asks=[3,5], k=0;
  function draw(){
    var y=interp(WALK,x), s=G.bg+P('M'+WALK.map(function(d){return G.X(d[0])+' '+G.Y(d[1])}).join('L'),SLATE,4);
    WALK.forEach(function(d){s+=C(G.X(d[0]),G.Y(d[1]),5,SLATE)});
    s+=P('M'+G.X(x)+' '+G.Y(0)+'V'+G.Y(y)+'H'+G.X(0),ORANGE,3,'none',' stroke-dasharray="6 4"')+C(G.X(x),G.Y(y),11,ORANGE,INK);
    var box=$('[data-draw="finger"]',w); box.innerHTML=svg(420,250,s,'Walking graph with a dot you can drag');
    var el=$('svg',box); el.classList.add('drag'); el.style.touchAction='none';
    el.onpointerdown=function(ev){ev.preventDefault();var move=function(e){
      var cur=$('svg',box).getBoundingClientRect(), px=(e.clientX-cur.left)*420/cur.width, v=(px-G.X(0))/(G.X(6)-G.X(0))*6;
      v=Math.max(0,Math.min(6,Math.round(v*2)/2)); if(v!==x){x=v;draw()}};
      move(ev); window.onpointermove=move; window.onpointerup=function(){window.onpointermove=null;window.onpointerup=null}};
    $('.at',w).textContent='Your dot is at minute '+x+'.';
  }
  $('.left',w).onclick=function(){x=Math.max(0,x-0.5);draw()};
  $('.right',w).onclick=function(){x=Math.min(6,x+0.5);draw()};
  function ask(){
    $('.ask',w).innerHTML='Question '+(k+1)+' of 2: how far had she walked at <b>minute '+asks[k]+'</b>?';
    stepper($('.ans',w),0,5,'m',function(v){
      var at=asks[k], truth=interp(WALK,at), ok=v===truth; note('read',{minute:at,answer:v,dotAt:x,ok:ok});
      if(!ok){say(w,x!==at?'&#10008; Put the dot on minute '+at+' first. Go up to the line, then across.':'&#10008; Follow the orange dashes across to the side axis. Between the lines, count halfway.',false);return}
      say(w,'&#10004; '+truth+' m. You read a value between two points.',true); k++;
      if(k<asks.length) ask(); else{$('.ans',w).innerHTML='';$('.ask',w).innerHTML='Both read. Go up to the line, then across.';done(w)}
    });
  }
  draw(); ask();
});
/* 2 toy train */
$$('.trainw').forEach(function(w){
  var pts=[[0,0]], used={};
  var G=chart({xmax:10,ymax:30,xstep:1,ystep:5,xl:'Time (seconds)',yl:'Distance (m)'});
  function draw(){
    var last=pts[pts.length-1], s=G.bg+P('M'+pts.map(function(d){return G.X(d[0])+' '+G.Y(d[1])}).join('L'),SLATE,4)+C(G.X(last[0]),G.Y(last[1]),6,ORANGE,INK);
    $('[data-draw="train"]',w).innerHTML=svg(420,250,s,'Distance graph of the toy train');
    var x=14+last[1]*11.5, t=R(0,0,420,64,'#eef1f7')+P('M8 52H412',INK,3)+R(x,22,44,22,ORANGE,INK,4)+R(x+26,10,16,14,SLATE)+C(x+10,47,6,INK)+C(x+34,47,6,INK);
    $('[data-draw="rail"]',w).innerHTML=svg(420,64,t,'Toy train on a track');
  }
  function go(kind,step){return function(){
    var last=pts[pts.length-1]; if(last[0]>=10){pts=[[0,0]];last=pts[0]}
    pts.push([last[0]+1,Math.min(30,last[1]+step)]); used[kind]=(used[kind]||0)+1; note('train',{move:kind}); draw();
    say(w,kind==='fast'?'Fast: the line climbs steeply. Steeper means faster.':kind==='slow'?'Slow: the line climbs gently.':'Stopped: the line is flat. A flat line means no change.');
    if(used.fast&&used.slow&&used.stop) done(w);
  }}
  $('.fast',w).onclick=go('fast',4); $('.slow',w).onclick=go('slow',1); $('.halt',w).onclick=go('stop',0);
  draw();
});
/* 3 two lines */
$$('.twow').forEach(function(w){
  var G=chart({xmax:5,ymax:30,xstep:1,ystep:5,xl:'Time (seconds)',yl:'Distance (m)'});
  var A=[[0,15],[5,25]], B=[[0,0],[5,20]], guess=null, played=false;
  function draw(n){
    var s=G.bg;
    [[A,SLATE,'A'],[B,ORANGE,'B']].forEach(function(t){
      var y1=interp(t[0],n); s+=P('M'+G.X(0)+' '+G.Y(t[0][0][1])+'L'+G.X(n)+' '+G.Y(y1),t[1],5)+C(G.X(n),G.Y(y1),7,t[1],INK)+T(G.X(n)+(n?4:16),G.Y(y1)+(t[2]==='B'&&n?23:-11),t[2],16,'middle',INK,800)});
    $('[data-draw="two"]',w).innerHTML=svg(420,250,s,'Two trains on one graph. Train A starts ahead');
  }
  draw(0);
  btns($('.guess',w),['Train A','Train B']).forEach(function(b){b.onclick=function(){if(played)return;$$('.guess button',w).forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');guess=b.textContent;note('guess',{chosen:guess})}});
  $('.play',w).onclick=function(){
    if(!guess){say(w,'Make your guess first.');return}
    played=true; var n=0; var h=setInterval(function(){n++;draw(n);if(n>=5){clearInterval(h);$('.after2',w).classList.remove('hid');say(w,'In 5 seconds: A went from 15 to 25 (10 m). B went from 0 to 20 (20 m).')}},250);
  };
  btns($('.why',w),['its line starts higher','its line is steeper']).forEach(function(b,i){b.onclick=function(){
    var ok=i===1; note('steep',{chosen:b.textContent,ok:ok});
    if(!ok){b.classList.add('bad');say(w,'&#10008; A starts higher because it started ahead. That is not speed.',false);return}
    b.classList.add('good');say(w,'&#10004; Train B is faster: steeper means faster.',true);done(w);
  }});
});
/* 4 dissolving lab */
var SUGAR={20:200,40:240,60:280};
window.sciGraphsTest.SUGAR=SUGAR;
$$('.sugarw').forEach(function(w){
  var G=chart({xmax:60,ymax:300,xstep:20,ystep:50,xl:'Water temperature in °C (I chose)',yl:'Grams that dissolve (I found)'});
  var temp=null, grams=0, dots={};
  function jug(extra){
    var s=R(130,14,160,112,'#d8ecf8',INK,10)+T(210,40,temp===null?'pick a temperature':temp+' °C water',15)+T(210,66,grams+' g dissolved',17,'middle',SLATE,800);
    if(extra){for(var i=0;i<14;i++)s+=R(140+i*10,112+(i%3)*3,7,7,'#fff',INK);s+=T(210,100,'no more will dissolve',13,'middle',RED,800)}
    $('[data-draw="jug"]',w).innerHTML=svg(420,134,s,'A jug of water with sugar');
  }
  function graph(){var s=G.bg,k=Object.keys(dots).sort(function(a,b){return a-b});if(k.length>1)s+=P('M'+k.map(function(t){return G.X(+t)+' '+G.Y(dots[t])}).join('L'),SLATE,3);k.forEach(function(t){s+=C(G.X(+t),G.Y(dots[t]),7,ORANGE,INK)});$('[data-draw="sug"]',w).innerHTML=svg(420,250,s,'How much sugar dissolves at each temperature')}
  var tb=btns($('.temps',w),['20 °C','40 °C','60 °C'],'gwbtn');
  tb.forEach(function(b,i){b.onclick=function(){temp=[20,40,60][i];grams=0;jug(false);say(w,'Now add scoops until no more dissolves.')}});
  $('.scoop',w).onclick=function(){
    if(temp===null){say(w,'Pick a temperature first.');return}
    if(grams>=SUGAR[temp]){jug(true);dots[temp]=SUGAR[temp];graph();note('sugar',{temp:temp,grams:grams});say(w,'The extra sits at the bottom. A dot goes on the graph at '+SUGAR[temp]+' g.');if(Object.keys(dots).length===3){say(w,'&#10004; Three dots: warm water can hold more dissolved sugar.',true);done(w)}return}
    grams+=40;jug(false);say(w,'+40 g, all dissolved.');
  };
  jug(false);graph();
});
/* 5 cool it down */
$$('.coolw').forEach(function(w){
  var temp=40;
  function draw(){
    var n=temp===40?0:12, s=R(130,14,160,112,'#d8ecf8',INK,10)+T(210,40,temp+' °C',18)+T(210,68,(temp===40?240:200)+' g dissolved',16,'middle',SLATE,800);
    for(var i=0;i<n;i++)s+=R(142+i*11,108+(i%2)*7,8,8,'#fff',INK);
    $('[data-draw="jug2"]',w).innerHTML=svg(420,134,s,'The jug of sugar water, '+temp+' degrees');
  }
  draw();
  $('.chill',w).onclick=function(){temp=20;draw();say(w,'Grains are back at the bottom. When it cools, the extra comes back as solid.');$('.sum',w).classList.remove('hid')};
  stepper($('.ans',w),0,10,'g',function(v){
    var ok=v===40; note('comeback',{answer:v,ok:ok});
    if(ok){say(w,'&#10004; 240 &minus; 200 = 40 g comes back.',true);done(w)} else say(w,'&#10008; How much was in it? How much can it still hold at 20 °C? Take one from the other.',false);
  });
});
/* 6 light meter */
$$('.lightw').forEach(function(w){
  var S={'Window glass':[95,'sharp','Clear: nearly all the light gets through.'],'Tracing paper':[60,'blur','Translucent means some light gets through, and the view is blurred.'],'Thick card':[0,'none','Opaque: no light gets through.']}, seen={};
  function draw(name){
    var d=name?S[name]:null, s=R(0,0,420,150,'#eef1f7')+C(40,70,24,'#ffd54a',INK)+T(40,120,'light',13);
    s+=R(150,20,14,100,name==='Thick card'?'#6b4f33':name==='Tracing paper'?'#e8ecef':'#cfeaf7',INK)+T(157,140,name||'pick a sheet',13);
    var op=!d?0.15:d[1]==='sharp'?1:d[1]==='blur'?0.45:0.04;
    s+='<g opacity="'+op+'"'+(d&&d[1]==='blur'?' style="filter:blur(3px)"':'')+'>'+R(230,50,70,60,'#c9553d',INK)+P('M222 52L265 20L308 52Z',INK,2,SLATE)+R(255,80,20,30,'#fff')+'</g>'+T(265,140,'picture',13);
    var m=d?d[0]:0; s+=R(350,20,22,100,'#fff',INK)+R(352,118-m*0.96,18,m*0.96,ORANGE)+T(361,140,'meter',13);
    $('[data-draw="sheet"]',w).innerHTML=svg(420,150,s,'Light, a sheet, a picture behind it and a light meter');
  }
  btns($('.sheets',w),Object.keys(S),'gwbtn').forEach(function(b){b.onclick=function(){var n=b.textContent;draw(n);seen[n]=1;note('sheet',{sheet:n});say(w,S[n][2]);if(Object.keys(seen).length===3)done(w)}});
  draw(null);
});
/* 7 two columns */
$$('.coatw').forEach(function(w){
  var over=false;
  $$('.rowb',w).forEach(function(b){b.onclick=function(){
    if(over)return; var ok=b.getAttribute('data-ok')==='1'; note('coat',{coat:b.textContent,ok:ok});
    if(!ok){b.classList.add('bad');say(w,'&#10008; That coat passes one column at most. Check every column.',false);return}
    over=true;b.classList.add('good');say(w,'&#10004; Coat C: light AND keeps you dry. You checked both columns.',true);done(w);
  }});
});
/* 8 where the line stops */
$$('.fogw').forEach(function(w){
  var G=chart({xmax:8,ymax:100,xstep:1,ystep:20,xl:'Age of the chick (weeks)',yl:'Mass (tens of g)'});
  var D=[[1,8],[2,14],[3,23],[4,34],[5,44],[6,52]], mine=[], shown=false;
  function draw(){
    var s=G.bg+P('M'+D.map(function(d){return G.X(d[0])+' '+G.Y(d[1])}).join('L'),SLATE,4);
    D.forEach(function(d){s+=C(G.X(d[0]),G.Y(d[1]),5,SLATE)});
    s+=R(G.X(6)+3,G.Y(100),G.X(8)-G.X(6)-3,G.Y(0)-G.Y(100),'#c5ccd6')+T(G.X(7),G.Y(92),'fog',15);
    if(mine.length)s+=P('M'+G.X(6)+' '+G.Y(52)+mine.map(function(v,i){return 'L'+G.X(7+i)+' '+G.Y(v)}).join(''),ORANGE,4,'none',' stroke-dasharray="7 5"');
    if(shown)[[68,82],[56,58],[46,40]].forEach(function(e){s+=P('M'+G.X(6)+' '+G.Y(52)+'L'+G.X(7)+' '+G.Y(e[0])+'L'+G.X(8)+' '+G.Y(e[1]),GREEN,3)});
    $('[data-draw="fog"]',w).innerHTML=svg(420,250,s,'A chick mass graph that stops at week 6, with fog after it');
  }
  var hb=btns($('.heights',w),['high','middle','low'],'gwbtn');
  hb.forEach(function(b,i){b.onclick=function(){
    if(mine.length>=2)return; mine.push([80,55,35][i]); note('fog',{week:6+mine.length,drew:b.textContent}); draw();
    say(w,mine.length===1?'Week 7 drawn. Now week 8.':'Your line is drawn. Now see what could happen.');
  }});
  $('.lift',w).onclick=function(){
    if(mine.length<2){say(w,'First draw weeks 7 and 8.');return}
    shown=true;draw();say(w,'Three green endings, all possible. The data stops at week 6, so you can trust the graph only as far as the graph goes.',true);done(w);
  };
  draw();
});

/* ================= SELF-CHECK (items come from the page) ================= */
$$('.selfbox').forEach(function(box){
  if(typeof ITEMS==='undefined')return;
  var sc=box.closest('.screen'), routes=JSON.parse(box.getAttribute('data-routes')), fails=0, pick={};
  function build(){
    pick={};
    box.innerHTML=ITEMS.map(function(q,i){return '<div class="mcq sq" data-q="'+i+'"><p>'+(i+1)+'. '+q.body+'</p>'+q.options.map(function(o,j){return '<button type="button" class="opt" data-j="'+j+'">'+o+'</button>'}).join('')+'</div>'}).join('')+'<button type="button" class="gwbtn chkall">Check my answers</button><div class="selfres"></div>';
    $$('.sq',box).forEach(function(m){$$('.opt',m).forEach(function(b){b.onclick=function(){$$('.opt',m).forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');pick[m.getAttribute('data-q')]=+b.getAttribute('data-j')}})});
    $('.chkall',box).onclick=function(){
      var res=$('.selfres',box);
      if(Object.keys(pick).length<ITEMS.length){res.className='selfres show nobox';res.textContent='Answer all five first.';return}
      var bad=0;
      ITEMS.forEach(function(q,i){
        var ok=pick[i]===q.ans-1; if(!ok)bad++;
        var m=$('.sq[data-q="'+i+'"]',box); $$('.opt',m).forEach(function(b){b.disabled=true});
        $('.opt[data-j="'+pick[i]+'"]',m).classList.add(ok?'good':'bad');
        LOG.selfCheck.push({q:i+1,tapped:q.options[pick[i]],firstCorrect:ok,round:fails+1,at:new Date().toISOString()});
      });
      $('.chkall',box).disabled=true; save();
      if(!bad){sc.setAttribute('data-self-pass','1');res.className='selfres show okbox';res.innerHTML='<b>&#9989; Ready.</b> You can move on.';window.sciRefresh();tick();return}
      var r=routes[fails%routes.length]; fails++;
      res.className='selfres show nobox';res.innerHTML='<b>Not ready yet.</b> <button type="button" class="gobtn">Go to '+r[1]+'</button>';
      $('.gobtn',res).onclick=function(){build();window.sciShow(r[0])};
    };
  }
  build();
  document.addEventListener('screenshown',function(e){var c=$('.chkall',box); if(e.detail.id===sc.id && c && c.disabled && sc.getAttribute('data-self-pass')!=='1') build()});
});
})();
