/* Sound_Sim.js - behaviour for the Unit 70 warm-up and both lessons (Sound and pitch).
   Widgets: compass pull and push, hidden pole, litmus taps, string lab, straw pipes, juice straw, two dials,
   sorter, why-chain, echo boat, room, flash and bang, carriers, fair-test builder.
   Every record goes to localStorage (sciU070Warm, sciU070L1, sciU070L2) and is carried by the Unit 70 results file. */
(function(){
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var PAGE=document.body.getAttribute('data-page')||'l1';
var KEY={warm:'sciU070Warm',l1:'sciU070L1',l2:'sciU070L2'}[PAGE];
var old=null; try{old=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){}
var LOG={page:PAGE,startedAt:(old&&old.startedAt)||new Date().toISOString(),finishedAt:(old&&old.finishedAt)||null,
  screensSeen:(old&&old.screensSeen)||['s1'],selfCheck:(old&&old.selfCheck)||[],picks:(old&&old.picks)||{},widgets:(old&&old.widgets)||{}};
function save(){LOG.savedAt=new Date().toISOString();try{localStorage.setItem(KEY,JSON.stringify(LOG))}catch(e){}}
save();
var INK='#2e0f3d',PLUM='#5b2a6e',AMBER='#e8a701',AQUA='#1f9c97',RED='#c62828',BLUE='#2f6db5';
function svg(w,h,inner,label,cls){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+label+'"'+(cls?' class="'+cls+'"':'')+' style="width:100%;max-width:460px;height:auto;display:block;margin:0 auto" xmlns="http://www.w3.org/2000/svg">'+inner+'</svg>'}
function T(x,y,s,sz,a,c,w){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" font-size="'+(sz||19)+'" font-weight="'+(w||800)+'" fill="'+(c||INK)+'">'+s+'</text>'}
function gwDone(el){
  el.setAttribute('data-wdone','1');
  $$('.after',el).forEach(function(a){a.classList.remove('hid')});
  var sc=el.closest('.screen');
  if(sc&&$$('.gw',sc).every(function(w){return w.getAttribute('data-wdone')==='1'})) sc.setAttribute('data-game-pass','1');
  if(window.sciRefresh) window.sciRefresh();
  tick();
}
function wlog(id,o){LOG.widgets[id]=o;save()}
var ctx=null;
function tone(freq,dur){
  try{var C=window.AudioContext||window.webkitAudioContext; if(!C)return; ctx=ctx||new C(); if(ctx.resume)ctx.resume();
    var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
    o.type='triangle';o.frequency.value=freq;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(0.12,t+0.04);g.gain.exponentialRampToValueAtTime(0.0001,t+(dur||0.8));
    o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+(dur||0.8)+0.1)}catch(e){}
}
function onFrame(fn){function f(t){fn(t/1000);requestAnimationFrame(f)}requestAnimationFrame(f)}

/* ---- lesson record: screens seen, self-check answers, finish time ---- */
function tick(){
  var sc=$('.screen.active'); if(!sc) return;
  var all=$$('.screen'), nx=$('#next');
  if(sc===all[all.length-1] && nx && !nx.disabled && !LOG.finishedAt){LOG.finishedAt=new Date().toISOString()}
  save();
}
document.addEventListener('screenshown',function(e){if(LOG.screensSeen.indexOf(e.detail.id)<0)LOG.screensSeen.push(e.detail.id); tick()});
$$('.selfq').forEach(function(m,i){$('.chk',m).addEventListener('click',function(){setTimeout(function(){
  if(m.getAttribute('data-done')!=='1')return;
  LOG.selfCheck.push({q:i+1,firstCorrect:m.getAttribute('data-first')==='1',at:new Date().toISOString()}); tick()},0)})});
$$('.pick').forEach(function(p){
  var id=p.getAttribute('data-id');
  $$('.pb',p).forEach(function(b){b.addEventListener('click',function(){
    if(b.disabled||p.getAttribute('data-done')==='1') return;
    var r=LOG.picks[id]||(LOG.picks[id]={tries:[],firstCorrect:null,solved:false});
    var ok=b.hasAttribute('data-ok'); r.tries.push({chosen:b.textContent,ok:ok,at:new Date().toISOString()});
    if(r.firstCorrect===null) r.firstCorrect=ok; if(ok) r.solved=true; save();
  },true)});
});
/* a screen locked on picks and games needs both */
document.addEventListener('pickdone',function(e){var sc=e.detail.el.closest('.screen'); if(sc) setTimeout(tick,0)});

/* ---- drawings ---- */
function compass(x,y,r,ang,ghost){
  var s='<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#f4f7fb" stroke="'+INK+'" stroke-width="3"/>';
  if(ghost) return s+'<path d="M'+x+' '+(y-r+6)+' V'+(y+r-6)+'" stroke="#8a7d96" stroke-width="5" stroke-dasharray="6 5"/>';
  return s+'<g transform="rotate('+ang+' '+x+' '+y+')"><path d="M'+(x-7)+' '+y+' L'+x+' '+(y-r+4)+' L'+(x+7)+' '+y+' Z" fill="'+RED+'"/><path d="M'+(x-7)+' '+y+' L'+x+' '+(y+r-4)+' L'+(x+7)+' '+y+' Z" fill="#8a94a8"/></g><circle cx="'+x+'" cy="'+y+'" r="3" fill="'+INK+'"/>';
}
function arr(x1,y1,dx,dy,c){
  var x2=x1+dx,y2=y1+dy,l=Math.sqrt(dx*dx+dy*dy)||1,ux=dx/l,uy=dy/l;
  return '<path d="M'+x1+' '+y1+' L'+x2+' '+y2+'" stroke="'+c+'" stroke-width="6" stroke-linecap="round"/><path d="M'+(x2+ux*9)+' '+(y2+uy*9)+' L'+(x2-uy*9)+' '+(y2+ux*9)+' L'+(x2+uy*9)+' '+(y2-ux*9)+' Z" fill="'+c+'"/>';
}
function barMag(){
  return '<rect x="130" y="135" width="100" height="44" fill="'+RED+'" stroke="'+INK+'" stroke-width="2.5"/><rect x="230" y="135" width="100" height="44" fill="'+BLUE+'" stroke="'+INK+'" stroke-width="2.5"/>'+T(155,165,'N',24,'middle','#fff')+T(305,165,'S',24,'middle','#fff');
}

/* ---- 1. pull and push ---- */
$$('.needle').forEach(function(el){
  var STOPS=[{x:68,y:157,ans:0},{x:392,y:157,ans:0},{x:180,y:76,ans:2}];
  var OPTS=['\u2190 left','\u2192 right','\u2197 up and right','\u2198 down and right'];
  var ANG=[-90,90,44,131], cur=0, solved={}, pos={x:68,y:157}, box=$('[data-draw="needle"]',el), msg=$('.msg',el), nopts=$('.nopts',el);
  function draw(){
    var st=STOPS[cur], done=solved[cur];
    var N={x:140,y:157},S={x:320,y:157};
    var ang=done?ANG[st.ans]:0;
    var rad=ang*Math.PI/180, tx=done?pos.x+Math.sin(rad)*26:pos.x, ty=done?pos.y-Math.cos(rad)*26:pos.y-26;
    function vec(p,sign){var dx=(p.x-pos.x)*sign,dy=(p.y-pos.y)*sign,d=Math.sqrt(dx*dx+dy*dy)||1;var len=Math.max(18,Math.min(42,3605/d));return [dx/d*len,dy/d*len]}
    var pull=vec(S,1), push=vec(N,-1);
    var s=barMag()+compass(pos.x,pos.y,30,ang,!done)+arr(tx,ty,pull[0],pull[1],BLUE)+arr(tx,ty,push[0],push[1],RED)+
      '<circle cx="'+tx+'" cy="'+ty+'" r="5" fill="'+RED+'" stroke="#fff" stroke-width="1.5"/>'+
      T(70,222,'blue = pull',19,'start',BLUE)+T(270,222,'red = push',19,'start',RED);
    box.innerHTML=svg(460,234,s,'A bar magnet with N on the left, a compass, a blue pull arrow and a red push arrow','drag').replace('viewBox="0 0 460 234"','viewBox="-12 -6 464 240"');
    bind();
  }
  function choose(i){
    cur=i; pos={x:STOPS[i].x,y:STOPS[i].y}; msg.textContent=solved[i]?'Stop '+(i+1)+' done.':'Stop '+(i+1)+': where will the red end point?';
    nopts.innerHTML=''; if(!solved[i]) OPTS.forEach(function(o,k){var b=document.createElement('button');b.className='choice';b.textContent=o;b.onclick=function(){
      var ok=k===STOPS[cur].ans; (LOG.widgets.needle=LOG.widgets.needle||[]).push({stop:cur+1,chosen:o,ok:ok});save();
      if(ok){solved[cur]=true;nopts.innerHTML='';draw();msg.textContent='Yes. It turns '+o.slice(2)+'. Pulled to S and pushed from N.';
        $$('.stopb',el)[cur].textContent='Stop '+(cur+1)+' \u2714';
        if(Object.keys(solved).length===3) gwDone(el);}
      else {b.disabled=true;b.classList.add('bad');msg.textContent='Not that way. Put the pull and the push together. The longer arrow counts for more.';}
    };nopts.appendChild(b)});
    draw();
  }
  function bind(){
    var s=$('svg',box); var drag=false;
    function pt(e){var r=$('svg',box).getBoundingClientRect();return {x:-12+(e.clientX-r.left)*464/r.width,y:-6+(e.clientY-r.top)*240/r.height}}
    s.onpointerdown=function(e){var p=pt(e);if(Math.abs(p.x-pos.x)>48||Math.abs(p.y-pos.y)>48)return;drag=true;
      window.onpointerup=function(ev){if(!drag)return;drag=false;window.onpointerup=null;var q=pt(ev),best=0,bd=1e9;STOPS.forEach(function(st,i){var d=Math.pow(st.x-q.x,2)+Math.pow(st.y-q.y,2);if(d<bd){bd=d;best=i}});choose(best)}};
  }
  $$('.stopb',el).forEach(function(b){b.onclick=function(){choose(+b.getAttribute('data-i'))}});
  choose(0);
});

/* ---- 2. hidden pole ---- */
$$('.hidden-pole').forEach(function(el){
  var D=[{left:true,ans:'S'},{left:false,ans:'N'},{left:true,ans:'N'},{left:false,ans:'S'}];
  var got=0, hp=$('.hp',el);
  D.forEach(function(d,i){
    var cx=d.left?70:250, clx=d.left?225:75;
    var toward=d.left?90:-90, ang=d.ans==='S'?toward:-toward;
    var cloth='<path d="M'+(clx-62)+' 88 Q'+(clx-55)+' 32 '+clx+' 30 Q'+(clx+55)+' 32 '+(clx+62)+' 88 Q'+(clx+40)+' 80 '+(clx+20)+' 90 Q'+clx+' 80 '+(clx-20)+' 90 Q'+(clx-40)+' 80 '+(clx-62)+' 88 Z" fill="#c9a3d9" stroke="'+PLUM+'" stroke-width="3"/>'+T(clx,68,'?',30);
    var div=document.createElement('div');div.className='item';
    div.innerHTML='<p>Cloth '+(i+1)+': which pole is nearest the compass?</p>'+svg(320,104,cloth+compass(cx,60,32,ang),'A compass next to a covered magnet; the red end points '+(d.ans==='S'?'at':'away from')+' the cloth')+
      '<div class="gbtns"><button class="choice" data-v="N">N pole</button><button class="choice" data-v="S">S pole</button></div><div class="ifb"></div>';
    hp.appendChild(div);
    $$('.choice',div).forEach(function(b){b.onclick=function(){
      var ok=b.getAttribute('data-v')===d.ans, fb=$('.ifb',div);
      (LOG.widgets.hidden=LOG.widgets.hidden||[]).push({cloth:i+1,chosen:b.getAttribute('data-v'),ok:ok});save();
      if(ok){$$('.choice',div).forEach(function(x){x.disabled=true});b.classList.add('good');fb.className='ifb ok';
        fb.textContent=d.ans==='S'?'\u2714 The red end points at it: a south pole pulls.':'\u2714 The red end points away: a north pole pushes.';
        if(++got===4)$('.globe',el).classList.remove('hid');}
      else{b.disabled=true;b.classList.add('bad');fb.className='ifb no';fb.textContent='\u2718 Look again. Does the red end point at the cloth, or away?';}
    }});
  });
  $$('.gl',el).forEach(function(b){b.onclick=function(){
    var fb=$('.globe .ifb',el);
    if(b.getAttribute('data-v')==='S'){$$('.gl',el).forEach(function(x){x.disabled=true});b.classList.add('good');fb.className='ifb ok';fb.textContent='\u2714 A south pole pulls the red end, so it acts like a south pole.';gwDone(el);}
    else{b.disabled=true;b.classList.add('bad');fb.className='ifb no';fb.textContent='\u2718 Which pole pulls the red end?';}
  }});
});

/* ---- 3. litmus ---- */
$$('.litmus').forEach(function(el){
  var D=[['An acid touches litmus. It turns:',['red','blue'],0],['Litmus turns blue. The liquid is:',['an acid','an alkali'],1],
         ['An alkali touches litmus. It turns:',['red','blue'],1],['Litmus turns red. The liquid is:',['an acid','an alkali'],0]];
  var got=0, box=$('.lit',el);
  D.forEach(function(d){
    var div=document.createElement('div');div.className='item';
    div.innerHTML='<p>'+d[0]+'</p>'+d[1].map(function(o){return '<button class="choice">'+o+'</button>'}).join('')+'<div class="ifb"></div>';
    box.appendChild(div);
    $$('.choice',div).forEach(function(b,k){b.onclick=function(){
      var fb=$('.ifb',div);(LOG.widgets.litmus=LOG.widgets.litmus||[]).push({q:d[0],chosen:b.textContent,ok:k===d[2]});save();
      if(k===d[2]){$$('.choice',div).forEach(function(x){x.disabled=true});b.classList.add('good');fb.className='ifb ok';fb.textContent='\u2714 Yes.';if(++got===4)gwDone(el);}
      else{b.disabled=true;b.classList.add('bad');fb.className='ifb no';fb.textContent='\u2718 Think of the shared letters.';}
    }});
  });
});

/* ---- string lab ---- */
function stringF(L,Ti,Th){return Math.round(200*(1+0.22*(Ti-3))*(1-0.14*(L-3))*(1-0.14*(Th-3)))}
function sliders(host,rows,onInput){
  rows.forEach(function(r){var d=document.createElement('div');d.className='sl';
    d.innerHTML='<span>'+r[1]+'</span><input type="range" min="1" max="5" value="3" data-k="'+r[0]+'" aria-label="'+r[1]+'"><span class="end">'+r[3]+'</span>';
    host.appendChild(d);var i=$('input',d);i.oninput=function(){$('.end',d).textContent=r[2+(+i.value<3?0:+i.value>3?2:1)];onInput(r[0])}});
}
$$('.stringlab').forEach(function(el){
  var box=$('[data-draw="string"]',el), lab=$('.lab',el), msg=$('.msg',el), start=$('.chstart',el);
  var v={L:3,Ti:3,Th:3}, ch=-1, done=[false,false,false], KEYS=['L','Ti','Th'], NAMES=['length','tightness','thickness'];
  sliders(lab,[['L','Length','short','middle','long'],['Ti','Tightness','loose','middle','tight'],['Th','Thickness','thin','middle','thick']],function(k){
    var inp=$('input[data-k="'+k+'"]',lab); v[k]=+inp.value; draw(); check();});
  var read=document.createElement('div');read.className='read';lab.appendChild(read);
  box.innerHTML=svg(400,150,'<g class="peg"></g><path class="s" d="" fill="none" stroke="'+PLUM+'"/>','A vibrating string between two pegs');
  var path=$('.s',box), peg=$('.peg',box), len=240, f=200;
  function draw(){
    f=stringF(v.L,v.Ti,v.Th); len=80+v.L*55;
    var x0=200-len/2,x1=200+len/2;
    peg.innerHTML='<rect x="'+(x0-10)+'" y="45" width="12" height="60" rx="3" fill="#8a5a2b"/><rect x="'+(x1-2)+'" y="45" width="12" height="60" rx="3" fill="#8a5a2b"/>';
    path.setAttribute('stroke-width',1+v.Th*1.6);
    read.textContent=f+' wobbles in one second';
  }
  onFrame(function(t){var y=75+28*Math.sin(t*2*Math.PI*f/130);path.setAttribute('d','M'+(200-len/2)+' 75 Q200 '+(2*y-75)+' '+(200+len/2)+' 75')});
  $('.hear',el).onclick=function(){tone(f*1.8)};
  function setAll(){v={L:3,Ti:3,Th:3};$$('input',lab).forEach(function(i){i.value=3;i.oninput&&0});$$('.sl .end',lab).forEach(function(s,i){s.textContent='middle'});draw()}
  start.onclick=function(){ch=done.indexOf(false);if(ch<0)return;setAll();msg.textContent='Challenge '+(ch+1)+': higher pitch using '+NAMES[ch]+' only.'};
  function check(){
    if(ch<0)return;
    var others=KEYS.filter(function(k,i){return i!==ch&&v[k]!==3});
    if(others.length){msg.textContent='Change the '+NAMES[ch]+' only. Press Start to reset.';return}
    if(f>200){done[ch]=true;$$('.chal',el)[ch].classList.add('done');$$('.chal',el)[ch].insertAdjacentHTML('beforeend',' \u2714');
      msg.textContent='Done: the counter went up, so the pitch went up.';wlog('stringlab',{done:done.slice()});ch=-1;
      var n=done.indexOf(false);if(n<0){start.style.display='none';gwDone(el)}else start.textContent='Start challenge '+(n+1);
    } else if(v[KEYS[ch]]!==3) msg.textContent='The counter went down. Try the other way.';
  }
  draw();
});

/* ---- straw pipes ---- */
function straw(x,w,top,bot,juice,label){
  var s='<rect x="'+x+'" y="'+top+'" width="'+w+'" height="'+(bot-top)+'" fill="#fdf6e3" stroke="'+INK+'" stroke-width="2.5"/>';
  if(juice>0) s+='<rect x="'+(x+2)+'" y="'+(bot-juice)+'" width="'+(w-4)+'" height="'+(juice-2)+'" fill="#f2a33a"/>';
  return s+(label?T(x+w/2,bot+24,label,19):'');
}
function dots(x,w,top,bot){var s='';for(var y=top+12;y<bot-4;y+=16){s+='<circle class="dt" cx="'+(x+w/2)+'" cy="'+y+'" r="5" fill="'+AQUA+'" data-y="'+y+'"/>'}return s}
function jiggle(box,f){var st=Date.now();var els=$$('.dt',box);var t=function(){var e=(Date.now()-st)/1000;els.forEach(function(d,i){d.setAttribute('cy',+d.getAttribute('data-y')+(e<1.6?5*Math.sin(e*2*Math.PI*f/60):0))});if(e<1.6)requestAnimationFrame(t)};t()}
$$('.pipes').forEach(function(el){
  var box=$('[data-draw="pipes"]',el), msg=$('.msg',el), H=[170,120,75], F=[190,260,420], NAME=['a low note','a middle note','a high note'], seen={};
  function draw(on){var s='';H.forEach(function(h,i){var x=60+i*120;s+=straw(x,44,200-h,200,0,'Straw '+(i+1));if(on===i)s+=dots(x,44,200-h,200)});box.innerHTML=svg(380,232,s,'Three straws of different lengths')}
  draw(-1);
  $$('.blow',el).forEach(function(b){b.onclick=function(){var i=+b.getAttribute('data-i');draw(i);jiggle(box,F[i]);tone(F[i]*1.6);msg.textContent='Straw '+(i+1)+' gives '+NAME[i]+'.';seen[i]=1;if(Object.keys(seen).length===3){wlog('pipes',{blown:3});gwDone(el)}}});
});
$$('.juice').forEach(function(el){
  var box=$('[data-draw="juice"]',el), lab=$('.lab',el), msg=$('.msg',el), lvl=0, F=[200,250,330,470];
  lab.innerHTML='<div class="gbtns"><button class="gwbtn pour">Pour in more juice</button></div><div class="read"></div>';
  function draw(){var s=straw(150,60,20,200,lvl*42,'')+dots(150,60,20,200-lvl*42);
    s+='<path d="M236 20 V'+(200-lvl*42)+' M226 20 H246 M226 '+(200-lvl*42)+' H246" stroke="'+PLUM+'" stroke-width="3" fill="none"/>'+T(252,(220-lvl*42)/2,'air column',19,'start');
    box.innerHTML=svg(380,208,s,'One straw with juice in the bottom and air above');$('.read',lab).textContent='The air wobbles '+F[lvl]+' times in one second';jiggle(box,F[lvl])}
  draw();
  $('.pour',lab).onclick=function(){if(lvl<3)lvl++;draw();tone(F[lvl]*1.6);msg.textContent='The air column is shorter. The note is higher.';if(lvl===3){this.disabled=true;wlog('juice',{poured:3});gwDone(el)}};
  $('.hear',el).onclick=function(){tone(F[lvl]*1.6);jiggle(box,F[lvl])};
});

/* ---- two dials ---- */
$$('.dials').forEach(function(el){
  var box=$('[data-draw="dial"]',el), lab=$('.lab',el), msg=$('.msg',el), v={fa:3,bg:3}, made={};
  sliders(lab,[['fa','How fast','slow','middle','fast'],['bg','How big','small','middle','big']],function(k){v[k]=+$('input[data-k="'+k+'"]',lab).value;draw()});
  var read=document.createElement('div');read.className='read';lab.appendChild(read);
  box.innerHTML=svg(400,150,'<rect x="50" y="68" width="30" height="34" fill="#8a5a2b"/><path class="rd" d="" stroke="'+PLUM+'" stroke-width="7" fill="none" stroke-linecap="round"/><circle class="tip" cx="320" cy="85" r="10" fill="'+AMBER+'" stroke="'+INK+'" stroke-width="2"/>','A strip fixed at one end, wobbling');
  var rd=$('.rd',box), tip=$('.tip',box);
  function F(){return 80+v.fa*60}
  function draw(){read.textContent=F()+' wobbles in one second'}
  onFrame(function(t){var a=8+v.bg*11, y=85+a*Math.sin(t*2*Math.PI*F()/130);rd.setAttribute('d','M80 85 Q200 85 320 '+y);tip.setAttribute('cx',320);tip.setAttribute('cy',y)});
  $('.hear',el).onclick=function(){
    try{var C=window.AudioContext||window.webkitAudioContext;ctx=ctx||new C();ctx.resume();var o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;
      o.type='triangle';o.frequency.value=F()*1.8;var lv=0.01+v.bg*v.bg*0.008;g.gain.setValueAtTime(0.0001,t);g.gain.linearRampToValueAtTime(lv,t+0.04);g.gain.exponentialRampToValueAtTime(0.0001,t+0.9);o.connect(g);g.connect(ctx.destination);o.start(t);o.stop(t+1)}catch(e){}};
  $('.lock',el).onclick=function(){
    if(v.fa===3||v.bg===3){msg.textContent='Move both sliders away from the middle first.';return}
    var k=(v.fa>3?'h':'l')+(v.bg>3?'l':'s'), c=$('.chal[data-c="'+k+'"]',el);
    var nm={hl:'high and loud',hs:'high and soft',ll:'low and loud',ls:'low and soft'}[k];
    if(!made[k]){made[k]=1;c.classList.add('done');c.insertAdjacentHTML('beforeend',' \u2714')}
    msg.textContent='You made: '+nm+'.';wlog('dials',{made:Object.keys(made)});
    if(Object.keys(made).length===4)gwDone(el);
  };
  draw();
});

/* ---- sorter ---- */
$$('.sorts').forEach(function(el){
  var D=[['A string is loosened.',0],['A door is knocked harder.',1],['A straw is cut shorter.',0],['A speaker is turned up.',1],['A string is changed for a thinner one.',0],['A clap is made more softly.',1]];
  var got=0, list=$('.list',el);
  D.forEach(function(d){
    var div=document.createElement('div');div.className='item';
    div.innerHTML='<p>'+d[0]+'</p><button class="choice">Pitch</button><button class="choice">Loudness</button><div class="ifb"></div>';list.appendChild(div);
    $$('.choice',div).forEach(function(b,k){b.onclick=function(){
      var fb=$('.ifb',div);(LOG.widgets.sorts=LOG.widgets.sorts||[]).push({card:d[0],chosen:b.textContent,ok:k===d[1]});save();
      if(k===d[1]){$$('.choice',div).forEach(function(x){x.disabled=true});b.classList.add('good');fb.className='ifb ok';fb.textContent=d[1]?'\u2714 The size of the wobble changes.':'\u2714 The speed of the wobble changes.';if(++got===6)gwDone(el);}
      else{b.disabled=true;b.classList.add('bad');fb.className='ifb no';fb.textContent='\u2718 Is the wobble faster or slower, or is it bigger or smaller?';}
    }});
  });
});

/* ---- why chain ---- */
$$('.chain').forEach(function(el){
  var want={c1:'more slowly',c2:'lower'}, ok={c1:false,c2:false};
  ['c1','c2'].forEach(function(c,n){$$('.'+c,el).forEach(function(b){b.onclick=function(){
    var good=b.getAttribute('data-v')===want[c];(LOG.widgets.chain=LOG.widgets.chain||[]).push({gap:n+1,chosen:b.getAttribute('data-v'),ok:good});save();
    if(good){$$('.'+c,el).forEach(function(x){x.disabled=true});b.classList.add('good');$('.g'+(n+1),el).textContent=want[c];ok[c]=true;$('.ifb',el).className='ifb ok';$('.ifb',el).textContent='\u2714';if(ok.c1&&ok.c2)gwDone(el)}
    else{b.disabled=true;b.classList.add('bad');$('.ifb',el).className='ifb no';$('.ifb',el).textContent='\u2718 Longer means what for the vibrating? Then what for the pitch?'}
  }})});
});

/* ---- echo boat ---- */
$$('.echo').forEach(function(el){
  var box=$('[data-draw="echo"]',el), lab=$('.lab',el), msg=$('.msg',el), seen={}, run=0;
  lab.innerHTML='<div class="read">Sound has travelled: 0 m</div>';
  function scene(d,dotx,back){var sx=d===170?230:350;
    var s='<rect x="0" y="120" width="400" height="34" fill="#bfe0f5"/><path d="M20 108 H80 L68 130 H32 Z" fill="#8a5a2b" stroke="'+INK+'" stroke-width="2"/><circle cx="50" cy="90" r="10" fill="#f2c7a0" stroke="'+INK+'" stroke-width="2"/><path d="M50 100 V108" stroke="'+INK+'" stroke-width="4"/>'+
    '<path d="M'+sx+' 50 H'+(sx+40)+' V130 H'+sx+' Z" fill="#6b7590" stroke="'+INK+'" stroke-width="2.5"/>'+T((sx+66)/2,30,d+' m')+'<path d="M66 40 H'+sx+' M66 34 V46 M'+sx+' 34 V46" stroke="'+PLUM+'" stroke-width="2.5"/>';
    if(dotx!==null)s+='<circle cx="'+dotx+'" cy="88" r="9" fill="'+AMBER+'" stroke="'+INK+'" stroke-width="2"/>'+T(dotx,72,back?'\u2190':'\u2192',22);
    return svg(400,156,s,'A boat and a ship; a shout goes to the ship side and comes back')}
  box.innerHTML=scene(170,null);
  $$('.dist',el).forEach(function(b){b.onclick=function(){
    var d=+b.getAttribute('data-d'), sx=d===170?230:350, me=++run, st=Date.now(), dur=d===170?1500:3300;
    msg.textContent='Shout!';tone(300,0.3);
    (function f(){if(me!==run)return;var p=Math.min(1,(Date.now()-st)/dur), trip=p*2*d;
      var back=p>0.5, x=back?sx-(p-0.5)*2*(sx-78):78+p*2*(sx-78);
      box.innerHTML=scene(d,x,back);$('.read',lab).textContent='Sound has travelled: '+Math.round(trip)+' m';
      if(p<1)requestAnimationFrame(f);else{tone(300,0.25);msg.textContent='Echo! There '+d+' m, back '+d+' m.';seen[d]=1;if(Object.keys(seen).length===2){wlog('echo',{runs:2});gwDone(el)}}})();
  }});
});

/* ---- hard or soft room ---- */
$$('.room').forEach(function(el){
  var box=$('[data-draw="room"]',el), msg=$('.msg',el), seen={}, run=0;
  var K={cushions:{soft:true,name:'Cushions'},foam:{soft:true,name:'Foam'},tiles:{soft:false,name:'Tiles'},glass:{soft:false,name:'Glass'}};
  function wall(k){var s='<rect x="330" y="20" width="22" height="130" fill="#b0a0bd" stroke="'+INK+'" stroke-width="2"/>';
    if(k==='cushions')for(var i=0;i<3;i++)s+='<rect x="292" y="'+(24+i*44)+'" width="38" height="38" rx="14" fill="#e58fb0" stroke="'+INK+'" stroke-width="2"/>';
    if(k==='foam'){s+='<path d="M330 22 ';for(var j=0;j<8;j++)s+='L300 '+(30+j*16)+' L330 '+(38+j*16)+' ';s+='Z" fill="#7b7b86" stroke="'+INK+'" stroke-width="2"/>'}
    if(k==='tiles')for(var y=0;y<5;y++)s+='<rect x="314" y="'+(22+y*26)+'" width="16" height="24" fill="#e8f4f8" stroke="'+INK+'" stroke-width="2"/>';
    if(k==='glass')s+='<rect x="314" y="22" width="16" height="128" fill="#bfe8f5" opacity="0.85" stroke="'+INK+'" stroke-width="2"/><path d="M318 40 L326 28 M318 70 L326 58" stroke="#fff" stroke-width="3"/>';
    return s}
  function scene(k,x,op,back){var s='<circle cx="45" cy="70" r="16" fill="#f2c7a0" stroke="'+INK+'" stroke-width="2"/><path d="M45 86 V135" stroke="'+INK+'" stroke-width="6"/>'+wall(k);
    if(x!==null)s+='<path d="M'+x+' 62 q'+(back?-14:14)+' 22 0 44" stroke="'+PLUM+'" stroke-width="'+(2+6*op)+'" opacity="'+Math.max(0.12,op)+'" fill="none"/>';
    return svg(380,160,s,'A person clapping near a wall covered with '+(k||'nothing'))}
  box.innerHTML=scene(null,null);
  $$('.thing',el).forEach(function(b){b.onclick=function(){
    var k=b.getAttribute('data-t'), me=++run, st=Date.now(), soft=K[k].soft; msg.textContent='Clap!';
    (function f(){if(me!==run)return;var p=Math.min(1,(Date.now()-st)/1500),back=p>0.5;
      var x=back?290-(p-0.5)*2*210:80+p*2*210, op=back?(soft?0.15:0.85):1;
      box.innerHTML=scene(k,x,op,back);
      if(p<1)requestAnimationFrame(f);else{msg.textContent=K[k].name+': '+(soft?'soft. The bounce fades.':'hard and flat. The bounce stays strong.');seen[k]=1;b.classList.add('seen');if(!/\u2714/.test(b.textContent))b.textContent+=' \u2714';if(Object.keys(seen).length===4){wlog('room',{tried:4});gwDone(el)}}})();
  }});
});

/* ---- flash and bang ---- */
$$('.flash').forEach(function(el){
  var box=$('[data-draw="flash"]',el), msg=$('.msg',el), sl=$('.wpos',el), wd=$('.wd',el), seen={}, run=0;
  var LBL=['very near','near','middle','far','very far'];
  function wx(){return 110+(+sl.value)*52}
  function scene(flash,r,heard){var s='<path d="M0 150 Q45 60 100 150 Z" fill="#7fae6a" stroke="'+INK+'" stroke-width="2"/><circle cx="24" cy="66" r="10" fill="#f2c7a0" stroke="'+INK+'" stroke-width="2"/><path d="M24 76 V104 M24 84 L42 90" stroke="'+INK+'" stroke-width="5" stroke-linecap="round" fill="none"/><ellipse cx="50" cy="92" rx="17" ry="6" fill="#fdf6e3" stroke="'+INK+'" stroke-width="2"/><path d="M33 92 V108 Q50 120 67 108 V92 Q50 104 33 92 Z" fill="#c97b3a" stroke="'+INK+'" stroke-width="2"/><path d="M0 150 H400" stroke="'+INK+'" stroke-width="2"/>'+
      '<circle cx="70" cy="50" r="10" fill="'+(flash?'#ffe14d':'#8a7d96')+'" stroke="'+INK+'" stroke-width="2"/>';
    if(flash)s+='<path d="M70 34 V24 M86 50 H96 M82 38 L89 31 M58 38 L51 31" stroke="'+AMBER+'" stroke-width="4"/>';
    if(r>0)s+='<path d="M'+(60+r)+' 70 q18 30 0 60" stroke="'+PLUM+'" stroke-width="5" fill="none"/>';
    var x=wx();s+='<circle cx="'+x+'" cy="112" r="11" fill="#f2c7a0" stroke="'+INK+'" stroke-width="2"/><path d="M'+x+' 123 V150" stroke="'+INK+'" stroke-width="5"/>';
    if(flash)s+=T(x,88,'sees \u2713',18);
    if(heard)s+=T(x,66,'BANG!',20,'middle',RED);
    return svg(400,158,s,'A drummer with a lamp on a hill and a watcher')}
  function idle(){run++;box.innerHTML=scene(false,0,false);wd.textContent=LBL[+sl.value-1];msg.textContent=''}
  sl.oninput=idle;idle();
  $('.beat',el).onclick=function(){
    var me=++run, st=Date.now(), dist=wx()-60, dur=(+sl.value)*550, p0=+sl.value; msg.textContent='Flash!';tone(120,0.25);
    (function f(){if(me!==run)return;var p=Math.min(1,(Date.now()-st)/dur);
      box.innerHTML=scene(true,p<1?p*dist:0,p>=1);
      if(p<1)requestAnimationFrame(f);else{msg.textContent='The bang arrives after the flash. Gap: '+['tiny','small','medium','long','very long'][p0-1]+'.';seen[p0<=2?'n':p0>=4?'f':'m']=1;if(seen.n&&seen.f){wlog('flash',{near:1,far:1});gwDone(el)}}})();
  };
});

/* ---- what carried it ---- */
$$('[data-draw="rail"]').forEach(function(d){d.innerHTML=svg(400,90,'<rect x="20" y="48" width="360" height="12" fill="#9aa4b8" stroke="'+INK+'" stroke-width="2"/><path d="M36 6 L62 36" stroke="#8a5a2b" stroke-width="7" stroke-linecap="round"/><rect x="52" y="30" width="28" height="14" rx="3" fill="'+INK+'" transform="rotate(-40 66 37)"/><path d="M90 44 q8 -10 0 -22 M110 46 q12 -16 0 -32" stroke="'+PLUM+'" stroke-width="3" fill="none"/><path d="M346 30 C344 0 388 2 384 26 C382 38 370 34 368 46 C364 54 348 52 350 40 C352 34 347 36 346 30 Z" fill="#f2c7a0" stroke="'+INK+'" stroke-width="2.5"/><path d="M356 28 C355 14 374 14 373 25 C372 32 362 30 364 38" fill="none" stroke="'+INK+'" stroke-width="2.5"/>'+T(200,84,'metal rail'),'A tap on a metal rail and an ear at the far end')});
$$('[data-draw="water"]').forEach(function(d){d.innerHTML=svg(400,110,'<rect x="0" y="14" width="400" height="96" fill="#bfe0f5"/><path d="M0 14 q20 -8 40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" stroke="#2f6db5" stroke-width="3" fill="none"/><circle cx="56" cy="66" r="13" fill="#8a94a8" stroke="'+INK+'" stroke-width="2"/><path d="M82 52 q14 14 0 28 M102 44 q22 22 0 44" stroke="'+PLUM+'" stroke-width="3" fill="none"/><circle cx="320" cy="62" r="20" fill="#f2c7a0" stroke="'+INK+'" stroke-width="2"/><rect x="302" y="50" width="30" height="14" rx="6" fill="#35c6c0" stroke="'+INK+'" stroke-width="2"/><path d="M340 70 L384 80 M340 80 L380 98" stroke="'+INK+'" stroke-width="7" stroke-linecap="round"/>','A tap under water and a diver')});
$$('.carry').forEach(function(el){
  var got=0;
  $$('.item',el).forEach(function(it,n){$$('.choice',it).forEach(function(b){b.onclick=function(){
    var good=b.textContent===it.getAttribute('data-ans'), fb=$('.ifb',it);(LOG.widgets.carry=LOG.widgets.carry||[]).push({q:n+1,chosen:b.textContent,ok:good});save();
    if(good){$$('.choice',it).forEach(function(x){x.disabled=true});b.classList.add('good');fb.className='ifb ok';fb.textContent='\u2714 Yes. The sound travelled through it.';if(++got===2)gwDone(el)}
    else{b.disabled=true;b.classList.add('bad');fb.className='ifb no';fb.textContent='\u2718 What was between the tap and the ear?'}
  }})});
});

/* ---- fair test builder ---- */
$$('.fair').forEach(function(el){
  var D=[['A','long','narrow','paper'],['B','short','narrow','paper'],['C','long','wide','plastic'],['D','short','wide','paper'],['E','short','narrow','plastic'],['F','long','wide','paper']];
  var list=$('.list',el), msg=$('.msg',el), pickd=[];
  list.style.cssText='display:flex;flex-wrap:wrap;justify-content:center;gap:4px';
  D.forEach(function(d,i){var b=document.createElement('button');b.className='choice';b.style.width='140px';
    var h=d[1]==='long'?62:34,w=d[2]==='wide'?22:12,fill=d[3]==='paper'?'#fdf6e3':'#a9dbe8';
    b.innerHTML=svg(60,70,'<rect x="'+(30-w/2)+'" y="'+(68-h)+'" width="'+w+'" height="'+h+'" fill="'+fill+'" stroke="'+INK+'" stroke-width="2.5"/>','straw '+d[0]).replace('width:100%','width:56px')+'<span style="display:block">'+d[0]+': '+d[1]+', '+d[2]+', '+d[3]+'</span>';
    b.onclick=function(){var k=pickd.indexOf(i);if(k>=0){pickd.splice(k,1)}else{if(pickd.length===2)pickd.shift();pickd.push(i)}
      $$('button',list).forEach(function(x,j){x.classList.toggle('good',pickd.indexOf(j)>=0)})};
    list.appendChild(b)});
  $('.test',el).onclick=function(){
    if(pickd.length<2){msg.textContent='Pick two straws first.';return}
    var a=D[pickd[0]],b=D[pickd[1]],diff=[];['length','width','material'].forEach(function(n,k){if(a[k+1]!==b[k+1])diff.push(n)});
    var ok=diff.length===1&&diff[0]==='length';(LOG.widgets.fair=LOG.widgets.fair||[]).push({pair:a[0]+b[0],ok:ok});save();
    if(ok){msg.textContent='\u2714 Fair. Only the length is different.';gwDone(el)}
    else msg.textContent=diff.length===0?'These two are the same kind. Nothing to compare.':diff.indexOf('length')<0?'The length is the same, so this cannot answer the question.':'Not fair yet: the '+diff.join(' and the ')+' are both different. Change one thing only.';
  };
});

$$('[data-draw="globe"]').forEach(function(d){d.innerHTML=svg(300,180,'<circle cx="150" cy="106" r="66" fill="#8fc8f0" stroke="'+INK+'" stroke-width="3"/><path d="M110 70 q30 -14 46 6 q-8 22 -30 18 q-22 -2 -16 -24 Z M160 120 q28 -6 30 14 q-16 24 -30 6 Z" fill="#7fae6a"/>'+compass(150,112,30,0)+T(150,30,'?',30)+'<path d="M196 100 V60" stroke="'+PLUM+'" stroke-width="5"/><path d="M196 48 l-10 16 h20 Z" fill="'+PLUM+'"/>','A globe with a compass; the red end points to the top')});

document.addEventListener('click',function(){setTimeout(tick,0)});
})();
