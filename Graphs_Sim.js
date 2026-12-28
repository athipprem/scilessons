/* Graphs_Sim.js — Unit 71 v2: Bo's pictures, thoughts that light up, "your turn" tasks, records, self-check.
   The teaching sentences live in the two lesson pages. */
(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)};
var $$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var LES=document.body.getAttribute('data-page')==='l2'?'L2':'L1';
var KEY='sciU071v2'+LES;
var NAVY='#2b3f66',INK='#17243f',ORG='#e8790a',GREY='#d5dbe6';

/* ---------- records ---------- */
var rec;
try{rec=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){rec=null}
if(!rec||!rec.pages) rec={startedAt:new Date().toISOString(),finishedAt:null,pages:{},selfCheck:[]};
function save(){try{localStorage.setItem(KEY,JSON.stringify(rec))}catch(e){}}
function pr(n){return rec.pages[n]||(rec.pages[n]={seconds:0,thoughtsOpened:1,showAll:false,anotherWay:false,tries:0,wrong:[]})}
var current=null;
setInterval(function(){ if(current&&!document.hidden){pr(current).seconds++;save()} },1000);

/* ---------- drawing helpers ---------- */
function T(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" text-anchor="'+(o.a||'middle')+'" font-size="'+(o.s||13)+'" font-weight="'+(o.w||700)+'" fill="'+(o.c||INK)+'"'+(o.r?' transform="rotate('+o.r+' '+x+' '+y+')"':'')+'>'+s+'</text>'}
function R(x,y,w,h,f,o){o=o||{};return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(o.rx==null?6:o.rx)+'" fill="'+f+'" stroke="'+(o.s||INK)+'" stroke-width="'+(o.sw==null?2:o.sw)+'"'+(o.d?' stroke-dasharray="'+o.d+'"':'')+'/>'}
function C(x,y,r,f,o){o=o||{};return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+(o.s||INK)+'" stroke-width="'+(o.sw==null?2:o.sw)+'"/>'}
function Ln(x1,y1,x2,y2,c,w,d){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||INK)+'" stroke-width="'+(w||2)+'" stroke-linecap="round"'+(d?' stroke-dasharray="'+d+'"':'')+'/>'}
function P(d,f,o){o=o||{};return '<path d="'+d+'" fill="'+(f||'none')+'" stroke="'+(o.s||INK)+'" stroke-width="'+(o.sw==null?2:o.sw)+'" stroke-linecap="round" stroke-linejoin="round"/>'}
function g(h,inner){return '<g data-h="'+h+'">'+inner+'</g>'}
function svg(w,h,inner,label){return '<svg viewBox="0 0 '+w+' '+h+'" role="img" aria-label="'+(label||'picture')+'" xmlns="http://www.w3.org/2000/svg" font-family="Arial, sans-serif">'+inner+'</svg>'}
/* a person: Bo has an orange shirt and short hair, Mali a navy dress and two bunches. pose: 'stand'|'bend' */
function kid(who,x,y,s,pose){
  s=s||1; var bo=who==='bo', o='';
  var shirt=bo?ORG:'#4a63a0';
  if(pose==='bend'){
    o+=Ln(-4,0,-8,-22,INK,5)+Ln(8,0,6,-22,INK,5);
    o+=P('M-10,-22 L4,-44 L22,-34 L8,-18 Z',shirt);
    o+=C(27,-45,11,'#f4c9a0')+P('M16,-48 Q26,-63 39,-50 Q27,-54 16,-48 Z','#3a2a1a');
    o+=Ln(16,-30,14,-4,'#f4c9a0',5);
  } else {
    o+=Ln(-6,0,-4,-22,INK,5)+Ln(6,0,4,-22,INK,5);
    o+=bo?P('M-11,-21 L-9,-46 L9,-46 L11,-21 Z',shirt):P('M-14,-19 L-7,-46 L7,-46 L14,-19 Z',shirt);
    o+=Ln(-9,-42,-18,-27,'#f4c9a0',5)+Ln(9,-42,18,-27,'#f4c9a0',5);
    o+=C(0,-57,11,'#f4c9a0');
    o+=bo?P('M-11,-59 Q-9,-72 3,-69 Q13,-68 11,-58 Q2,-65 -11,-59 Z','#3a2a1a'):(C(-13,-60,5,'#1d1d1d',{sw:1})+C(13,-60,5,'#1d1d1d',{sw:1})+P('M-11,-59 Q0,-75 11,-59 Q0,-65 -11,-59 Z','#1d1d1d',{sw:1}));
    o+=C(-4,-57,1.3,INK,{sw:0})+C(4,-57,1.3,INK,{sw:0})+P('M-4,-52 Q0,-49 4,-52','none',{sw:1.3});
  }
  return '<g transform="translate('+x+' '+y+') scale('+s+')">'+o+'</g>';
}
function orange(x,y,r){r=r||9;return C(x,y,r,'#f59a23',{sw:1.5})+P('M'+(x-1)+','+(y-r)+' q5,-5 9,-1 q-5,4 -9,1 Z','#3f8a3f',{sw:1})}
/* measuring jug, 0..300 ml */
function jug(x,y,w,h,ml,nolabel){
  var o='',top=y,bot=y+h,Y=function(v){return bot-(v/320)*h};
  if(ml>0) o+=R(x+1,Y(ml),w-2,bot-Y(ml)-1,'#ffb347',{sw:0,rx:2});
  o+=P('M'+x+','+top+' L'+x+','+bot+' L'+(x+w)+','+bot+' L'+(x+w)+','+top,'none',{sw:2.5});
  [100,200,300].forEach(function(v){o+=Ln(x+w-10,Y(v),x+w,Y(v),INK,1.5)+T(x+w+4,Y(v)+4,v,{a:'start',s:11})});
  if(!nolabel) o+=T(x+w/2,bot+15,ml+' ml',{s:13});
  return o;
}
function squeezer(x,y){return P('M'+(x-22)+','+y+' L'+(x+22)+','+y+' L'+(x+16)+','+(y+14)+' L'+(x-16)+','+(y+14)+' Z','#cfd6e4')+P('M'+(x-11)+','+y+' Q'+x+','+(y-24)+' '+(x+11)+','+y+' Z','#eef1f7')}
/* graph frame; returns coordinate helpers */
function G(o){
  var L=o.L||50,Rr=o.R||14,Tp=o.T||30,B=o.B||44,W=o.W||340,H=o.H||230;
  var X=function(v){return L+(v/o.xmax)*(W-L-Rr)},Y=function(v){return H-B-(v/o.ymax)*(H-B-Tp)};
  var grid='',x='',y='',v;
  for(v=0;v<=o.xmax+1e-9;v+=o.xstep){grid+=Ln(X(v),Y(0),X(v),Y(o.ymax),GREY,1);if(!o.noX)x+=T(X(v),Y(0)+16,v,{s:12})}
  for(v=0;v<=o.ymax+1e-9;v+=o.ystep){grid+=Ln(L,Y(v),X(o.xmax),Y(v),GREY,1);if(!o.noY)y+=T(L-6,Y(v)+4,v,{a:'end',s:11})}
  x+=Ln(L,Y(0),X(o.xmax),Y(0),INK,2.5); y+=Ln(L,Y(0),L,Y(o.ymax),INK,2.5);
  var xt=o.xl?g('xaxis',T((L+W-Rr)/2,H-8,o.xl,{s:12.5})):'', yt=o.yl?g('yaxis',T(6,15,'↑ '+o.yl,{a:'start',s:12.5})):'';
  return {X:X,Y:Y,W:W,H:H,frame:grid+g('xaxis',x)+g('yaxis',y)+xt+yt,
    line:function(pts,c,w,d){return '<polyline fill="none" stroke="'+(c||NAVY)+'" stroke-width="'+(w||3.5)+'" stroke-linejoin="round" stroke-linecap="round"'+(d?' stroke-dasharray="'+d+'"':'')+' points="'+pts.map(function(p){return X(p[0])+','+Y(p[1])}).join(' ')+'"/>'},
    dot:function(p,f,r){return C(X(p[0]),Y(p[1]),r||5.5,f||NAVY,{sw:1.5})},
    guide:function(p){return Ln(X(p[0]),Y(0),X(p[0]),Y(p[1]),ORG,2.5,'5 4')+Ln(X(p[0]),Y(p[1]),L,Y(p[1]),ORG,2.5,'5 4')}};
}

/* ---------- controls ---------- */
function btn(txt,fn,cls){var b=document.createElement('button');b.type='button';b.className='kb '+(cls||'');b.innerHTML=txt;b.onclick=fn;return b}
function row(parent){var d=document.createElement('div');d.className='kbs';parent.appendChild(d);return d}
function el(parent,tag,cls,htm){var d=document.createElement(tag);if(cls)d.className=cls;if(htm!=null)d.innerHTML=htm;parent.appendChild(d);return d}
function finger(w,txt){el(w,'p','finger','&#128070; '+txt)}
/* tiles into boxes: tap a tile then a box, or drag a tile onto a box */
function tiles(w,list,onPlace){
  var bank=row(w),sel=null;
  function choose(b){$$('.kb',bank).forEach(function(x){x.classList.remove('sel')});sel=b;if(b)b.classList.add('sel')}
  list.forEach(function(t){
    var b=btn(t,function(){choose(b)}); bank.appendChild(b);
    b.style.touchAction='none';
    b.addEventListener('pointerdown',function(e){
      var sx=e.clientX,sy=e.clientY,ghost=null;
      function mv(ev){ if(!ghost&&Math.abs(ev.clientX-sx)+Math.abs(ev.clientY-sy)>10){ghost=b.cloneNode(true);ghost.className='kb drag-ghost';document.body.appendChild(ghost)}
        if(ghost){ghost.style.left=(ev.clientX-30)+'px';ghost.style.top=(ev.clientY-20)+'px'} }
      function up(ev){ document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);
        if(ghost){ghost.remove();var at=document.elementFromPoint(ev.clientX,ev.clientY);var z=at&&at.closest('.dz');if(z&&!z.disabled){onPlace(z,t);choose(null)}} }
      document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up);
    });
  });
  return {bind:function(z){z.onclick=function(){if(sel){onPlace(z,sel.textContent);choose(null)}}},bank:bank};
}
function dz(){var b=document.createElement('button');b.type='button';b.className='dz';b.textContent='tap here';return b}
function glowFirst(zones){var done=false;zones.forEach(function(z){var on=!done&&!z.getAttribute('data-v');z.classList.toggle('glow',on);if(on)done=true})}

/* ---------- page object ---------- */
var PAGES={};
function def(id,o){PAGES[id]=o}

/* ===== LESSON 1 ===== */
function stand(ml,inJug){
  var o=g('bo',kid('bo',52,170,1.55));
  o+=R(8,170,324,12,'#c99a5b')+Ln(30,182,30,205,INK,5)+Ln(310,182,310,205,INK,5);
  var bowl='',n=8-(inJug||0);
  for(var i=0;i<n;i++) bowl+=orange(112+(i%4)*19+(i>3?9:0),i>3?141:157);
  o+=g('oranges',bowl+P('M96,158 Q134,190 184,158 Z','#cfd6e4'));
  o+=g('squeezer',squeezer(212,156));
  o+=g('jug',jug(256,50,40,102,ml));
  return svg(340,210,o,'Bo at his juice stand with oranges, a squeezer and a measuring jug');
}
def('L1-1',{hl:['bo','oranges jug','squeezer','oranges squeezer jug'],
  pic:function(s){return stand(s.ml==null?100:s.ml,s.in==null?2:s.in)},
  task:function(w,a){
    var st=a.state,goal=4,inn=0,info;
    st.ml=100;st['in']=2;
    finger(w,'Tap the orange button, then read the jug.');
    var r=row(w);
    r.appendChild(btn('&#127818; Squeeze one orange',function(){if(a.done())return;if(inn<6){inn++;st['in']=inn;st.ml=inn*50;a.redraw();info.textContent='Oranges in the squeezer: '+inn}}));
    r.appendChild(btn('Read the jug',function(){if(a.done())return;
      if(inn===goal){ a.log(); if(goal===4){goal=6;a.clearSay();info.textContent='4 oranges → 200 ml. Now 6.';inn=0;st['in']=0;st.ml=0;a.redraw()} else a.right(); }
      else a.wrong(inn+' oranges, wanted '+goal);
    }));
    r.appendChild(btn('Empty the jug',function(){if(a.done())return;inn=0;st['in']=0;st.ml=0;a.redraw();info.textContent='Oranges in the squeezer: 0'}));
    info=el(w,'p','finger','Tap Empty the jug to start.');
  }});

function notebook(l,r){
  var o=R(20,20,210,140,'#fff')+Ln(125,32,125,150,GREY,2)+Ln(34,62,216,62,GREY,2);
  o+=g('nb',R(20,20,210,140,'none',{sw:3}));
  o+=g('left',T(73,50,'I decided?',{s:11,c:'#5b6680'})+T(73,108,l,{s:19}));
  o+=g('right',T(177,50,'I found?',{s:11,c:'#5b6680'})+T(177,108,r,{s:19}));
  o+=g('bo',kid('bo',288,168,1.4)+C(262,30,17,'#fff')+T(262,37,'?',{s:20}));
  return o;
}
def('L1-2',{hl:['nb','left','right','nb bo','left right'],
  pic:function(){
    var o=R(20,20,210,140,'#fff')+Ln(125,32,125,150,GREY,2);
    o+=g('nb',R(20,20,210,140,'none',{sw:3}));
    o+=g('left',T(73,95,'4 oranges',{s:17}));
    o+=g('right',T(177,95,'200 ml',{s:19}));
    o+=g('bo',kid('bo',288,168,1.4)+C(262,28,17,'#fff')+T(262,35,'?',{s:20}));
    return svg(340,180,o,"Bo's notebook with 4 oranges and 200 ml");
  },
  task:function(w,a){
    finger(w,'Tap one of the two numbers.');
    var r=row(w);
    r.appendChild(btn('8 oranges',function(){if(a.done())return;this.classList.add('good');a.log();a.right()}));
    r.appendChild(btn('? ml',function(){if(a.done())return;a.wrong('? ml')}));
  }});

function testCards(s){
  var o='';
  function card(y,h){return R(6,y,328,h,'#fff')}
  o+=g('c1',card(6,104)+T(20,26,'Test 1',{a:'start',s:12})+kid('mali',60,104,1.05));
  o+=g('water c1',P('M118,74 L150,74 L146,96 L122,96 Z','#c96f3a')+P('M134,74 Q126,48 112,50 Q120,70 134,70 Q140,44 158,42 Q154,68 134,74 Z','#4c9a52')+R(84,54,20,28,'#bfe3ff',{rx:3})+T(94,96,'50 ml',{s:11}));
  o+=g('c1a water',R(172,30,156,30,'#fff1e2')+T(250,50,'50 ml water: change',{s:12}));
  o+=g('c1b height',R(172,68,156,30,'#e6f4ea')+T(250,88,'height: measure',{s:12}));
  o+=Ln(160,44,160,96,INK,2)+Ln(155,44,165,44,INK,2)+Ln(155,96,165,96,INK,2);
  o+=card(118,80)+T(20,138,'Test 2',{a:'start',s:12})+R(36,166,92,16,'#8a6a4a')+R(40,152,26,14,'#fff')+C(62,155,11,'#f4c9a0')+P('M70,166 L72,150 Q100,144 126,166 Z','#4a63a0')+T(84,142,'z z',{s:13})+T(152,166,'→',{s:20});
  o+=R(176,132,44,52,'#eef1f7')+T(198,148,'cat',{s:11})+T(198,163,'sun',{s:11})+T(198,178,'cup',{s:11})+T(270,162,'memory game',{s:12});
  o+=card(206,88)+T(20,226,'Test 3',{a:'start',s:12})+C(96,224,11,'#c0392b')+Ln(96,240,96,262,INK,2,'4 4')+P('M40,270 L80,270 Q96,290 112,270 L156,270 L156,286 L40,286 Z','#e8cf8e')+Ln(176,222,176,270,INK,2)+T(184,250,'height',{a:'start',s:11})+Ln(236,270,236,282,ORG,3)+T(244,281,'depth',{a:'start',s:11});
  return svg(340,300,o,'Three tests: watering a plant, sleep and a memory game, a ball dropped on sand');
}
def('L1-3',{hl:['c1','c1a','c1b'],
  pic:testCards,
  task:function(w,a){
    finger(w,'Tap ‘change’ or ‘measure’, then tap a box. Test 1 is done for you.');
    var zones=[];
    var t=tiles(w,['change','measure'],function(z,v){if(a.done()||z.classList.contains('done'))return;
      if(v===z.getAttribute('data-want')){z.textContent=v;z.setAttribute('data-v',v);z.classList.add('done');a.clearSay();glowFirst(zones);if(zones.every(function(x){return x.getAttribute('data-v')}))a.right();a.log(true)}
      else a.wrong(z.getAttribute('data-name')+' = '+v)});
    function line(name,want){var d=el(w,'div','pairline','<span>'+name+'</span>');var z=dz();z.setAttribute('data-want',want);z.setAttribute('data-name',name);d.appendChild(z);zones.push(z);t.bind(z)}
    el(w,'p','finger','<b>Test 1:</b> water → change · height → measure');
    line('Test 2: hours of sleep','change');line('Test 2: words remembered','measure');
    line('Test 3: height of the drop','change');line('Test 3: depth of the dent','measure');
    glowFirst(zones);
  }});

var JG={W:340,H:250,L:56,B:56,T:30,xmax:6,ymax:300,xstep:2,ystep:100,xl:'Oranges',yl:'Juice (ml)'};
function juiceGraph(dots,taps){
  var G1=G(JG),o=g('graph',G1.frame);
  [2,4,6].forEach(function(n){var cx=G1.X(n);o+=g('xaxis'+(n===2?' two':''),orange(cx,G1.Y(0)+31,6))});
  o+=g('yaxis',jug(16,G1.Y(300),12,G1.Y(0)-G1.Y(300),300,true).replace(/<text[^>]*>[^<]*<\/text>/g,''));
  dots.forEach(function(d){o+=g('dot'+d[0],G1.guide(d)+G1.dot(d,ORG,6.5))});
  if(taps) [2,4,6].forEach(function(x){[0,50,100,150,200,250,300].forEach(function(y){o+='<circle class="tap" data-x="'+x+'" data-y="'+y+'" cx="'+G1.X(x)+'" cy="'+G1.Y(y)+'" r="13" fill="transparent" style="cursor:pointer"/>'})});
  return svg(340,250,o,'Graph of juice against oranges');
}
def('L1-4',{hl:['graph','graph','xaxis yaxis','xaxis','yaxis','two dot2'],
  pic:function(s){return juiceGraph((s.shown>=6?[[2,100]]:[]).concat(s.dots||[]),true)},
  task:function(w,a){
    var st=a.state;st.dots=[];
    finger(w,'Tap on the graph where each dot goes. First the dot for 4 oranges.');
    el(w,'p','finger','<b>Done for you:</b> 2 oranges, 100 ml.');
    var msg=el(w,'p','finger','');
    a.pic.addEventListener('click',function(e){var c=e.target.closest('.tap');if(!c||a.done())return;
      var x=+c.getAttribute('data-x'),y=+c.getAttribute('data-y'),want=st.dots.length?[6,300]:[4,200];
      if(x===want[0]&&y===want[1]){st.dots.push(want);a.redraw();a.clearSay();a.log(st.dots.length<2);if(st.dots.length===2){msg.textContent='';a.right()}else msg.textContent='Now the dot for 6 oranges.'}
      else a.wrong('dot at '+x+','+y)});
  }});

function teaPic(s){
  var temps=s.temps||{};
  var o=g('cup',P('M26,90 L96,90 L90,150 Q61,164 32,150 Z','#fff')+P('M96,102 Q122,104 112,124 Q106,136 93,132','none')+R(34,96,54,10,'#b56a2b',{sw:0,rx:2})+P('M42,80 q-8,-12 2,-22 M60,80 q-8,-12 2,-22 M76,80 q-8,-12 2,-22','none',{s:'#8a94ab'})+R(66,44,9,86,'#fff',{rx:4})+R(68,80,5,48,'#c0392b',{sw:0,rx:2})+kid('bo',140,160,1.05));
  o+=R(166,8,170,108,'#fff');
  o+=g('minrow',T(174,32,'Minutes:',{a:'start',s:12})+[0,5,10,15].map(function(m,i){return T(196+i*40,54,m,{s:14})}).join(''));
  o+=g('temprow',T(174,80,'Temperature:',{a:'start',s:12})+[0,5,10,15].map(function(m,i){return R(179+i*40,88,34,22,'#fff',{sw:1.2,d:'3 3',rx:4})+(temps[m]?T(196+i*40,104,temps[m]+'°',{s:13}):'')}).join(''));
  o+=g('xaxis',Ln(190,204,330,204,INK,3)+T(260,220,'bottom',{s:12}))+g('yaxis',Ln(190,204,190,130,INK,3)+T(181,168,'side',{s:12,r:-90}));
  return svg(340,228,o,"Bo's hot tea, a thermometer and a notebook");
}
def('L1-5',{hl:['cup','minrow','minrow','temprow','xaxis yaxis'],
  pic:teaPic,
  task:function(w,a){
    var st=a.state,TEMP={0:80,5:60,10:48,15:40},step2;st.temps={};
    finger(w,'Tap each time on the clock.');
    var r=row(w);
    [0,5,10,15].forEach(function(m){r.appendChild(btn('&#128336; '+m+' min',function(){if(a.done())return;st.temps[m]=TEMP[m];this.classList.add('good');a.redraw();if(Object.keys(st.temps).length===4)step2.classList.remove('hid')}))});
    step2=el(w,'div','hid');
    el(step2,'p','finger','<b>Done for you, the juice graph:</b> bottom = oranges, side = ml.');
    finger(step2,'Tap a card, then tap a box.');
    var zones=[];
    var t=tiles(step2,['temperature','minutes'],function(z,v){if(a.done()||z.classList.contains('done'))return;
      if(v===z.getAttribute('data-want')){z.textContent=v;z.setAttribute('data-v',v);z.classList.add('done');a.clearSay();glowFirst(zones);a.log(true);if(zones.every(function(x){return x.getAttribute('data-v')})){a.log();a.right()}}
      else a.wrong(z.getAttribute('data-name')+' = '+v)});
    [['Bottom of the graph','minutes'],['Side of the graph','temperature']].forEach(function(p){var d=el(step2,'div','pairline','<span>'+p[0]+'</span>');var z=dz();z.setAttribute('data-want',p[1]);z.setAttribute('data-name',p[0]);d.appendChild(z);zones.push(z);t.bind(z)});
    glowFirst(zones);
  }});

function lost(xl,yl,extra){
  var G1=G({W:340,H:200,L:30,B:34,T:28,xmax:4,ymax:4,xstep:1,ystep:1,xl:xl,yl:yl,noX:true,noY:true});
  return G1.frame+G1.line([[0,.6],[1,1.4],[2,2],[3,2.9],[4,3.5]])+(extra||'');
}
def('L1-6',{hl:['graph','xaxis yaxis','xaxis','yaxis','xaxis yaxis'],
  pic:function(){
    var o=g('graph',lost('Height of the drop (cm)','Depth of the dent (mm)'));
    o+=kid('mali',80,272,1)+kid('bo',250,272,1)+C(112,222,13,'#fff')+T(112,227,'?')+C(282,222,13,'#fff')+T(282,227,'?');
    return svg(340,278,o,'A graph with no title, looked at by Mali and Bo');
  },
  task:function(w,a){
    el(w,'p','finger','<b>Done for you:</b> Does <u>the height of the drop</u> change <u>the depth of the dent</u>?');
    el(w,'div','pic pic2',svg(340,200,lost('Amount of sun (hours)','Height of the plant'),'A second lost graph'));
    finger(w,'Tap a card, then tap a box.');
    var zones=[];
    var t=tiles(w,['the height of the plant','the amount of sun'],function(z,v){if(a.done())return;z.textContent=v;z.setAttribute('data-v',v);glowFirst(zones);
      if(zones[0].getAttribute('data-v')&&zones[1].getAttribute('data-v')){
        if(zones[0].getAttribute('data-v')==='the amount of sun'&&zones[1].getAttribute('data-v')==='the height of the plant'){zones.forEach(function(x){x.classList.add('done')});a.log();a.right()}
        else {a.wrong('Does '+zones[0].getAttribute('data-v')+' change '+zones[1].getAttribute('data-v'));zones.forEach(function(x){x.removeAttribute('data-v');x.textContent='tap here'});glowFirst(zones)}
      }});
    var d=el(w,'div','pairline');d.style.justifyContent='center';
    d.appendChild(document.createTextNode('Does '));var z1=dz();d.appendChild(z1);d.appendChild(document.createTextNode(' change '));var z2=dz();d.appendChild(z2);d.appendChild(document.createTextNode('?'));
    zones=[z1,z2];zones.forEach(t.bind);glowFirst(zones);
  }});

function bigsmall(x,y,big){var o='',r=big?13:8;for(var i=0;i<4;i++)o+=orange(x+(i%2)*(2*r+2),y+Math.floor(i/2)*(2*r+2),r);return o}
function hand(x,y){return squeezer(x,y+16)+P('M'+(x-14)+','+(y-14)+' q14,-14 28,0 q4,8 -2,12 l-24,0 q-8,-4 -2,-12 Z','#f4c9a0')}
function machine(x,y){return R(x-20,y-12,40,32,'#8a94ab')+C(x,y-2,7,'#fff')+R(x-7,y-20,14,8,'#8a94ab')+R(x-6,y+20,12,6,'#8a94ab')}
function duel(who,x){
  var bo=who==='bo',o='';
  o+=g(who+' all '+(bo?'bosize':'malisay'),kid(who,x+26,100,1.15));
  o+=g(who+' size all'+(bo?' bosize':''),bigsmall(x+78,44,bo));
  o+=g(who+' how all'+(bo?' malisay':''),bo?hand(x+40,128):machine(x+40,128));
  o+=g(who+' all',jug(x+88,104,34,74,bo?300:200));
  o+=T(x+40,181,bo?'by hand':'by machine',{s:12})+T(x+92,24,bo?'big oranges':'small oranges',{s:12});
  return o;
}
def('L1-7',{hl:['bo mali','bosize','malisay','size how','all','bo'],
  pic:function(){return svg(340,200,Ln(170,8,170,196,GREY,2)+duel('bo',4)+duel('mali',178),'Bo has big oranges squeezed by hand, 300 ml. Mali has small oranges squeezed by machine, 200 ml.')},
  task:function(w,a){
    finger(w,'Tap to set each jug, then squeeze.');
    var jugs=[{size:'big',how:'hand'},{size:'small',how:'machine'}],ML={bighand:300,smallmachine:200,bigmachine:260,smallhand:240};
    var two=el(w,'div','two'),outs=[];
    jugs.forEach(function(j,i){
      var c=el(two,'div','',('Jug '+(i+1)));
      [['size',['big','small']],['how',['hand','machine']]].forEach(function(p){var r=row(c);p[1].forEach(function(v){var b=btn(p[0]==='size'?v+' oranges':'by '+v,function(){if(a.done())return;j[p[0]]=v;$$('.kb',r).forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');outs.forEach(function(o){o.textContent='? ml'})},j[p[0]]===v?'sel':'');r.appendChild(b)})});
      outs.push(el(c,'p','finger','? ml'));
    });
    row(w).appendChild(btn('Squeeze!',function(){if(a.done())return;jugs.forEach(function(j,i){outs[i].innerHTML='<b>'+ML[j.size+j.how]+' ml</b>'});
      if(jugs[0].size!==jugs[1].size&&jugs[0].how===jugs[1].how){a.log();a.right()}
      else a.wrong(jugs.map(function(j){return j.size+'/'+j.how}).join(' vs '))}));
  }});

def('L1-8',{hl:['nbk','n1','n1'],
  pic:function(){
    var o=g('bo',kid('bo',42,190,1.45));
    o+=g('nbk',R(86,14,246,182,'#fff',{sw:3}));
    o+=g('n1',T(96,42,'1. If I can write it down first,',{a:'start',s:12.5})+T(108,60,'it is the thing I change. ✔',{a:'start',s:12.5}));
    o+=T(96,104,'2. ................................',{a:'start',s:13})+T(96,160,'3. ................................',{a:'start',s:13});
    return svg(340,206,o,'Bo with his notebook. One note is written.');
  },
  task:function(w,a){
    el(w,'p','finger','<b>Done for you:</b> Note 1: If I can write the number down before I start, it is the thing I change.');
    finger(w,'Tap an ending, then tap a box.');
    var zones=[];
    var t=tiles(w,['I can’t tell which one was the reason.','goes up the side.'],function(z,v){if(a.done()||z.classList.contains('done'))return;
      if(v===z.getAttribute('data-want')){z.textContent=v;z.setAttribute('data-v',v);z.classList.add('done');a.clearSay();glowFirst(zones);a.log(true);if(zones.every(function(x){return x.getAttribute('data-v')})){a.log();a.right()}}
      else a.wrong(z.getAttribute('data-name')+' + '+v)});
    [['Note 2: On a graph, the thing I measure …','goes up the side.'],['Note 3: If two things are different, …','I can’t tell which one was the reason.']].forEach(function(p){var d=el(w,'div','pairline','<span>'+p[0]+'</span>');var z=dz();z.setAttribute('data-want',p[1]);z.setAttribute('data-name',p[0].slice(0,6));d.appendChild(z);zones.push(z);t.bind(z)});
    glowFirst(zones);
  }});

/* ===== LESSON 2 ===== */
var WALK=[[0,0],[2,100],[4,100],[6,400]];
function posAt(t){for(var i=1;i<WALK.length;i++){var p=WALK[i-1],q=WALK[i];if(t<=q[0])return p[1]+(q[1]-p[1])*(t-p[0])/(q[0]-p[0])}return 400}
function walkGraph(o){o=o||{};return G({W:340,H:o.H||230,L:46,B:44,T:30,xmax:o.xmax||6,ymax:o.ymax||400,xstep:1,ystep:o.ystep||100,xl:'Time (minutes)',yl:'Distance from home (m)'})}
var SX=function(m){return 34+m/400*262};
function street(pos,pose,id){
  var o=R(4,56,332,8,'#c9ced9',{sw:0,rx:0});
  o+=P('M6,56 L6,32 L22,18 L38,32 L38,56 Z','#f3d9b0')+R(17,40,10,16,'#8a6a4a',{sw:1,rx:1});
  o+=R(300,22,36,34,'#cfd6e4',{rx:2})+P('M298,22 L318,8 L338,22 Z','#c0392b')+R(312,38,12,18,'#8a6a4a',{sw:1,rx:1});
  for(var m=0;m<=400;m+=100){o+=Ln(SX(m),62,SX(m),70,INK,2)+T(SX(m),83,m+' m',{s:11})}
  o+='<g class="walker">'+kid('bo',SX(pos),58,.66,pose)+'</g>';
  return '<g class="street" data-h="street">'+o+'</g>';
}
function lineUpTo(t){var pts=WALK.filter(function(p){return p[0]<t});pts.push([t,posAt(t)]);return pts}
function play(a,from,to,ms,fn,end){
  clearInterval(a.state.timer);var t=from,step=(to-from)/(ms/50);
  a.state.timer=setInterval(function(){t=Math.min(to,t+step);fn(t);if(t>=to){clearInterval(a.state.timer);if(end)end()}},50);
}
/* drag Bo along the street: time runs while the finger is down */
function dragBo(a,onTick,onUp){
  var down=false,pos=0,tm=null;
  function at(e){var s=$('svg',a.pic),r=s.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*340;return Math.max(0,Math.min(400,(x-34)/262*400))}
  function inStreet(e){var s=$('svg',a.pic),r=s.getBoundingClientRect();return (e.clientY-r.top)/r.width*340<95}
  a.pic.style.touchAction='none';
  a.pic.addEventListener('pointerdown',function(e){if(!inStreet(e))return;e.preventDefault();down=true;pos=at(e);clearInterval(tm);tm=setInterval(function(){onTick(pos)},100);
    var mv=function(ev){pos=at(ev)},up=function(){if(!down)return;down=false;clearInterval(tm);document.removeEventListener('pointermove',mv);document.removeEventListener('pointerup',up);document.removeEventListener('pointercancel',up);onUp(pos)};
    document.addEventListener('pointermove',mv);document.addEventListener('pointerup',up);document.addEventListener('pointercancel',up)});
}
function walkScene(s){
  var G1=walkGraph({H:220}),o=street(s.pos||0);
  var gr=G1.frame;
  if(s.trace){gr+=G1.line(s.trace,ORG,3.5);var last=s.trace[s.trace.length-1];gr+=g('seg1 dotnow',G1.dot(last,ORG,7))}
  else { gr+=g('seg1',G1.line(lineUpTo(s.t||0))+G1.dot([s.t||0,posAt(s.t||0)],ORG,7)) }
  return svg(340,316,o+'<g transform="translate(0 94)">'+g('graph',gr)+'</g>','Bo walks from home to school. The graph below shows the same walk.');
}
def('L2-1',{hl:['street graph','xaxis yaxis','seg1'],
  pic:walkScene,
  thought:function(i,a){ if(i===2) play(a,0,2,1800,function(t){a.state.trace=null;a.state.t=t;a.state.pos=posAt(t);a.redraw()}) },
  task:function(w,a){
    var st=a.state,played=false,dragged=false,trace=[[0,0]],far=0;
    finger(w,'Press play. Then put your finger on Bo and drag him along the street.');
    var r=row(w);
    r.appendChild(btn('&#9654; Play the walk',function(){st.trace=null;play(a,0,6,5900,function(t){st.t=t;st.pos=posAt(t);a.redraw()},function(){played=true;chk()})}));
    r.appendChild(btn('Start a new drag',function(){clearInterval(st.timer);trace=[[0,0]];st.trace=trace.slice();st.pos=0;a.redraw()}));
    function chk(){if(played&&dragged&&!a.done()){a.log();a.right()}}
    dragBo(a,function(pos){clearInterval(st.timer);var t=trace[trace.length-1][0];if(t>=6){return}trace.push([Math.min(6,t+0.1),pos]);far=Math.max(far,pos);st.trace=trace;st.pos=pos;a.redraw()},
      function(){ if(far>=300){dragged=true;a.clearSay();if(!played)st.hint=1;chk()} else if(!a.done()) a.wrong('drag reached '+Math.round(far)+' m') });
  }});
def('L2-2',{hl:['dot','xguide','yguide','dot'],
  pic:function(s){
    var G1=walkGraph({ystep:100}),o=G1.frame+G1.line(WALK)+WALK.map(function(p){return G1.dot(p)}).join('');
    o+=g('dot',G1.dot([2,100],ORG,8));
    if(s.shown>=2)o+=g('xguide',Ln(G1.X(2),G1.Y(100),G1.X(2),G1.Y(0),ORG,3,'5 4'));
    if(s.shown>=3)o+=g('yguide',Ln(G1.X(2),G1.Y(100),G1.X(0),G1.Y(100),ORG,3,'5 4'));
    if(s.end)o+=G1.dot([6,400],ORG,8);
    return svg(340,230,o,'The walk graph with one dot at 2 minutes, 100 metres');
  },
  task:function(w,a){
    var st=a.state;st.end=true;
    el(w,'p','finger','<b>Done for you:</b> At <u>2</u> minutes, Bo is <u>100</u> metres from home.');
    finger(w,'Tap one number for each gap. Then press Check.');
    var m=null,d=null,sm,sd;
    var p=el(w,'p','pairline');p.style.justifyContent='center';
    p.innerHTML='At <span class="dz glow sm">?</span> minutes, Bo is <span class="dz sd">?</span> metres from home.';
    sm=$('.sm',p);sd=$('.sd',p);
    function chips(label,vals,fn){el(w,'p','finger',label);var r=row(w);vals.forEach(function(v){var b=btn(String(v),function(){if(a.done())return;$$('.kb',r).forEach(function(x){x.classList.remove('sel')});b.classList.add('sel');fn(v)});r.appendChild(b)})}
    chips('minutes:',[2,4,6],function(v){m=v;sm.textContent=v;sm.classList.remove('glow');if(d===null)sd.classList.add('glow')});
    chips('metres:',[100,300,400],function(v){d=v;sd.textContent=v;sd.classList.remove('glow')});
    row(w).appendChild(btn('Check',function(){if(a.done()||m===null||d===null)return;if(m===6&&d===400){a.log();a.right()}else a.wrong(m+' min, '+d+' m')}));
  }});
def('L2-3',{hl:['min5','line','upguide across','across'],
  pic:function(s){
    var G1=walkGraph({ystep:50,H:250}),o=G1.frame;
    o+=g('line',G1.line(s.one?[[0,0],[2,100],[4,100],[6,400]]:[[4,100],[6,400]])+G1.dot([4,100])+G1.dot([6,400])+(s.one?G1.dot([0,0])+G1.dot([2,100]):''));
    if(!s.one){
      o+=g('min5',C(G1.X(5),G1.Y(0)+12,10,'none',{s:ORG,sw:3}));
      if(s.shown>=3)o+=g('upguide',Ln(G1.X(5),G1.Y(0),G1.X(5),G1.Y(250),ORG,3,'5 4'));
      if(s.shown>=3)o+=g('across',Ln(G1.X(5),G1.Y(250),G1.X(0),G1.Y(250),ORG,3,'5 4')+(s.shown>=4?T(G1.X(0)+38,G1.Y(250)-5,'250',{s:13,c:'#8a3d00'}):''));
    } else if(s.ans) o+=G1.guide([1,50])+G1.dot([1,50],ORG,7);
    return svg(340,250,o,'The walk line between 4 and 6 minutes, with minute 5 marked');
  },
  task:function(w,a){
    var st=a.state;
    finger(w,'Tap the button to see the whole walk. Then tap how many metres.');
    var r2;
    row(w).appendChild(btn('Show minute 1',function(){st.one=true;a.redraw();r2.classList.remove('hid')}));
    r2=row(w);r2.classList.add('hid');
    [25,50,100,200].forEach(function(v){r2.appendChild(btn(v+' m',function(){if(a.done())return;if(v===50){st.ans=true;a.redraw();this.classList.add('good');a.log();a.right()}else a.wrong(v+' m')}))});
  }});
def('L2-4',{hl:['flat','table','flat','flat','flat'],
  pic:function(s){
    if(s.friday){
      var G2=G({W:340,H:200,L:46,B:40,T:28,xmax:8,ymax:400,xstep:1,ystep:100,xl:'Time (minutes)',yl:'Distance from home (m)'});
      var tr=s.trace||[[0,0],[2,200]];
      return svg(340,296,street(s.pos==null?200:s.pos)+'<g transform="translate(0 94)">'+G2.frame+G2.line(tr,ORG,3.5)+G2.dot(tr[tr.length-1],ORG,7)+'</g>','Friday: Bo at 200 metres. Drag him home.');
    }
    var G1=walkGraph({H:220}),o=G1.frame+G1.line(WALK);
    o+=g('flat',R(G1.X(2),G1.Y(400),G1.X(4)-G1.X(2),G1.Y(0)-G1.Y(400),'rgba(232,121,10,.18)',{sw:0,rx:0})+G1.line([[2,100],[4,100]],ORG,5));
    o+=kid('bo',282,174,.9,'bend')+C(313,171,4,'#c0392b',{sw:1})+T(305,108,'shoe!',{s:11});
    var rows=[['2 min','100 m'],['3 min','100 m'],['4 min','100 m']];
    var tb=R(62,226,216,66,'#fff')+rows.map(function(r,i){return T(116,244+i*20,r[0])+T(224,244+i*20,r[1])}).join('')+Ln(170,230,170,288,GREY,2);
    return svg(340,298,o+g('table',tb),'The flat part of the walk, Bo tying his shoe, and a table of 100 metres at 2, 3 and 4 minutes');
  },
  task:function(w,a){
    var st=a.state,trace,far=200;
    finger(w,'Tap Start Friday. Then put your finger on Bo and drag him home.');
    function reset(){trace=[[0,0],[2,200]];st.trace=trace;st.pos=200;st.friday=true;a.redraw()}
    row(w).appendChild(btn('Start Friday',reset));
    dragBo(a,function(pos){if(!st.friday||a.done())return;var t=trace[trace.length-1][0];if(t>=8)return;trace.push([Math.min(8,t+0.1),pos]);st.pos=pos;a.redraw()},
      function(pos){if(!st.friday||a.done())return;if(pos<=20){a.log();a.right()}else a.wrong('stopped at '+Math.round(pos)+' m')});
  }});
def('L2-5',{hl:['slope1 slope2','stair1 stair2','stair1','stair2','stair1 stair2'],
  pic:function(s){
    var G1=walkGraph({}),o=G1.frame+G1.line([[2,100],[4,100]])+g('slope1',G1.line([[0,0],[2,100]]))+g('slope2',G1.line([[4,100],[6,400]]));
    function stair(a,b,c,label){return P('M'+G1.X(a)+','+G1.Y(b)+' L'+G1.X(a+2)+','+G1.Y(b)+' L'+G1.X(a+2)+','+G1.Y(c),'none',{s:ORG,sw:3.5})+T((G1.X(a)+G1.X(a+2))/2,G1.Y(b)+(b===0?-5:14),'2 min',{s:11,c:'#8a3d00'})+T(G1.X(a+2)-5,(G1.Y(b)+G1.Y(c))/2+4,label,{a:'end',s:11,c:'#8a3d00'})}
    o+=g('stairs',g('stair1',stair(0,0,100,'100 m'))+g('stair2',stair(4,100,400,'300 m')));
    var out=svg(340,230,o,'Two stairs under the walk line, each 2 minutes wide');
    if(s.m!=null){var G3=G({W:340,H:190,L:46,B:36,T:28,xmax:2,ymax:400,xstep:1,ystep:100,xl:'The next 2 minutes',yl:'Metres he goes'});
      out+=svg(340,190,G3.frame+G3.line([[0,0],[2,s.m]])+P('M'+G3.X(0)+','+G3.Y(0)+' L'+G3.X(2)+','+G3.Y(0)+' L'+G3.X(2)+','+G3.Y(s.m),'none',{s:ORG,sw:3.5}),'Your stair: '+s.m+' metres in 2 minutes')}
    return out;
  },
  task:function(w,a){
    var st=a.state,seen=[];st.m=100;
    el(w,'p','finger','<b>Done for you:</b> 100 m is shown. Slide to change the metres.');
    var r=el(w,'input');r.type='range';r.min=0;r.max=400;r.step=50;r.value=100;r.style.width='100%';r.setAttribute('aria-label','metres in 2 minutes');
    var lab=el(w,'p','finger','<b>100 m</b> in 2 minutes');
    r.oninput=function(){st.m=+r.value;lab.innerHTML='<b>'+r.value+' m</b> in 2 minutes';a.redraw()};
    r.onchange=function(){if(a.done())return;var v=+r.value;seen.push(v);var all=seen.concat(100);if(Math.max.apply(null,all)-Math.min.apply(null,all)>=200){a.log();a.right()}else if(seen.length>=2)a.wrong('tried '+seen.join(','))};
  }});
function twoLines(mon,shown){
  var G1=G({W:340,H:230,L:46,B:44,T:30,xmax:2,ymax:400,xstep:1,ystep:100,xl:'Time (minutes)',yl:'Distance from Bo’s home (m)'});
  var M=mon?[[0,200],[2,250]]:[[0,200],[2,300]],Bq=mon?[[0,0],[2,150]]:[[0,0],[2,200]];
  var o=G1.frame+g('mline',G1.line(M,'#4a63a0',4,'9 5')+T(G1.X(1),G1.Y((M[0][1]+M[1][1])/2)-12,'Mali',{s:13}))+g('bline',G1.line(Bq,ORG,4)+T(G1.X(1)+12,G1.Y((Bq[0][1]+Bq[1][1])/2)+20,'Bo',{s:13}));
  o+=g('mstart',G1.dot(M[0],'#4a63a0',5.5));
  if(!mon&&shown>=4)o+=Ln(G1.X(0),G1.Y(200),G1.X(2),G1.Y(200),INK,2,'5 4')+g('mrise',Ln(G1.X(2)+1,G1.Y(200),G1.X(2)+1,G1.Y(300),INK,5)+T(G1.X(2)-8,G1.Y(250)+12,'100 m',{a:'end',s:12}));
  if(!mon&&shown>=5)o+=g('brise',Ln(G1.X(2)+1,G1.Y(0),G1.X(2)+1,G1.Y(200),INK,5)+T(G1.X(2)-8,G1.Y(60),'200 m',{a:'end',s:12}));
  return svg(340,230,o,mon?'Monday: Mali from 200 to 250, Bo from 0 to 150':'Mali from 200 to 300, Bo from 0 to 200, in 2 minutes');
}
def('L2-6',{hl:['mstart','mline','mline bline','mrise','brise','bline'],
  pic:function(s){return twoLines(false,s.shown)},
  task:function(w,a){
    el(w,'div','pic pic2',twoLines(true,0));
    el(w,'p','finger','<b>Done for you, the first day:</b> Mali: 300 take away 200 is 100 m.');
    finger(w,'Tap how far each one went. Then tap the faster one.');
    var far={},r3;
    [['Mali',50,[250,50,200]],['Bo',150,[0,150,200]]].forEach(function(q){el(w,'p','finger',q[0]+' went:');var r=row(w);q[2].forEach(function(v){var b=btn(v+' m',function(){if(a.done())return;if(v===q[1]){$$('.kb',r).forEach(function(x){x.classList.remove('sel','bad')});b.classList.add('good');far[q[0]]=v;a.clearSay();if(far.Mali&&far.Bo)r3.classList.remove('hid')}else{b.classList.add('bad');a.wrong(q[0]+' went '+v)}});r.appendChild(b)})});
    r3=el(w,'div','hid');el(r3,'p','finger','Who is faster?');var rr=row(r3);
    ['Mali','Bo'].forEach(function(n){var b=btn(n,function(){if(a.done())return;if(n==='Bo'){b.classList.add('good');a.log();a.right()}else a.wrong('faster: Mali')});rr.appendChild(b)});
  }});
def('L2-7',{hl:['end','pics','beyond','end beyond'],
  pic:function(){
    var G1=G({W:340,H:220,L:46,B:44,T:30,xmax:20,ymax:400,xstep:2,ystep:100,xl:'Time (minutes)',yl:'Distance from home (m)'});
    var o=G1.frame+G1.line(WALK)+g('end',G1.dot([6,400],ORG,8));
    o+=g('beyond',R(G1.X(6)+6,G1.Y(330),G1.X(20)-G1.X(6)-8,G1.Y(0)-G1.Y(330)-4,'#fff',{d:'6 5'})+T((G1.X(6)+G1.X(20))/2,G1.Y(150),'?',{s:40}));
    var pics=R(8,232,102,84,'#fff')+kid('bo',44,296,.7)+R(63,278,36,6,'#8a6a4a')+T(59,310,'in class?',{s:11});
    pics+=R(119,232,102,84,'#fff')+kid('bo',145,296,.7)+P('M180,296 L180,276 L196,262 L212,276 L212,296 Z','#f3d9b0')+T(170,310,'home, ill?',{s:11});
    pics+=R(230,232,102,84,'#fff')+kid('bo',258,296,.7)+C(300,286,9,'#c0392b')+T(281,310,'playground?',{s:11});
    return svg(340,322,o+g('pics',pics),'The walk line stops at 6 minutes. Three guesses for later.');
  },
  task:function(w,a){
    finger(w,'Tap one person.');
    [['Ann','He stood still for 2 minutes.',false],['Ton','He goes to school this way every day.',true],['Nat','He was at school after 6 minutes.',false]].forEach(function(p){
      var b=btn(p[0]+': ‘'+p[1]+'’',function(){if(a.done())return;if(p[2]){b.classList.add('good');a.log();a.right()}else{b.classList.add('bad');a.wrong(p[0])}});b.style.display='block';b.style.width='100%';b.style.margin='6px 0';w.appendChild(b)});
  }});
def('L2-8',{hl:['graph'],
  pic:function(){
    var G1=G({W:340,H:210,L:46,B:44,T:30,xmax:6,ymax:200,xstep:1,ystep:50,xl:'Time (minutes)',yl:'Distance from home (m)'});
    return svg(340,210,g('graph',G1.frame+G1.line([[0,0],[2,200],[5,200],[6,0]])+[[0,0],[2,200],[5,200],[6,0]].map(function(p){return G1.dot(p)}).join('')),"Mali's trip to the shop: up to 200 metres, flat, then down to 0");
  },
  task:function(w,a){
    finger(w,'The first card is done for you. Tap a card, then tap a box.');
    var zones=[];
    var t=tiles(w,['She runs home.','She stays in the shop.'],function(z,v){if(a.done()||z.classList.contains('done'))return;
      if(v===z.getAttribute('data-want')){z.textContent=v;z.setAttribute('data-v',v);z.classList.add('done');a.clearSay();glowFirst(zones);a.log(true);if(zones.every(function(x){return x.getAttribute('data-v')})){a.log();a.right()}}
      else a.wrong(z.getAttribute('data-name')+' = '+v)});
    var d0=el(w,'div','pairline','<span>0 to 2 minutes</span><span class="dz done">She walks to the shop.</span>');
    [['2 to 5 minutes','She stays in the shop.'],['5 to 6 minutes','She runs home.']].forEach(function(p){var d=el(w,'div','pairline','<span>'+p[0]+'</span>');var z=dz();z.setAttribute('data-want',p[1]);z.setAttribute('data-name',p[0]);d.appendChild(z);zones.push(z);t.bind(z)});
    glowFirst(zones);
  }});

/* ---------- run the pages ---------- */
function light(pgEl){
  var p=pgEl._page,s=$('.pic svg',pgEl);if(!s)return;
  $$('.pic svg .hlbox',pgEl).forEach(function(x){x.remove()});
  var toks=(p.def.hl[p.now]||'').split(' ').filter(Boolean);
  $$('[data-h]',s).forEach(function(node){
    var mine=node.getAttribute('data-h').split(' ');
    if(!toks.some(function(t){return mine.indexOf(t)>=0}))return;
    var b;try{b=node.getBBox()}catch(e){return}
    if(!b.width&&!b.height)return;
    var r=document.createElementNS('http://www.w3.org/2000/svg','rect');
    r.setAttribute('class','hlbox');r.setAttribute('x',b.x-4);r.setAttribute('y',b.y-4);r.setAttribute('width',b.width+8);r.setAttribute('height',b.height+8);r.setAttribute('rx',8);
    r.setAttribute('fill','rgba(255,196,61,.22)');r.setAttribute('stroke',ORG);r.setAttribute('stroke-width','3');r.setAttribute('pointer-events','none');
    node.parentNode.appendChild(r);
  });
}
var backTo=null;
$$('.screen[data-pg]').forEach(function(sc){
  var id=sc.getAttribute('data-pg'),def_=PAGES[id],num=+id.split('-')[1];
  var ps=$$('.thoughts p',sc),pic=$('.pic',sc),state={shown:1};
  var page={def:def_,now:0};sc._page=page;
  function redraw(){pic.innerHTML=def_.pic(state);light(sc)}
  var api={state:state,pic:pic,redraw:redraw,
    done:function(){return sc.getAttribute('data-game-pass')==='1'},
    log:function(quiet){if(!quiet){pr(num).tries++;save()}},
    clearSay:function(){$('.notyet',sc).classList.add('hid')},
    wrong:function(what){var r=pr(num);r.tries++;r.wrong.push(what);save();$('.notyet',sc).classList.remove('hid')},
    right:function(){sc.setAttribute('data-game-pass','1');$('.notyet',sc).classList.add('hid');$('.right',sc).classList.remove('hid');save();window.sciRefresh()}};
  sc._open=function(){redraw()};
  var next=$('.tbtn',sc),all=$('.lnk',sc);
  function reveal(upto,isAll){
    for(var i=0;i<=upto;i++){ps[i].classList.remove('hid')}
    ps.forEach(function(x){x.classList.remove('now')});ps[upto].classList.add('now');
    state.friday=false;state.one=false; /* a new thought brings its own picture back */
    state.shown=upto+1;page.now=upto;redraw();
    var r=pr(num);r.thoughtsOpened=Math.max(r.thoughtsOpened,upto+1);save();
    if(upto===ps.length-1&&next){next.disabled=true;all.classList.add('hid')}
    if(def_.thought&&!isAll)def_.thought(upto,api);
  }
  if(next){next.onclick=function(){reveal(state.shown-1+1)};all.onclick=function(){pr(num).showAll=true;reveal(ps.length-1,true)}}
  ps.forEach(function(x,i){x.onclick=function(){ps.forEach(function(y){y.classList.remove('now')});x.classList.add('now');page.now=i;light(sc)}});
  var aw=$('.aw',sc);
  $('.awbtn',sc).onclick=function(){aw.classList.toggle('hid');if(!aw.classList.contains('hid')){pr(num).anotherWay=true;save()}};
  pic.innerHTML=def_.pic(state);
  def_.task($('.w',sc),api);
});

/* ---------- self-check: one question at a time; a miss opens its page with "another way" showing ---------- */
var box=$('.selfbox'),qi=0,selfSc=box.closest('.screen');
function ask(){
  if(qi>=ITEMS.length){
    selfSc.setAttribute('data-self-pass','1');
    if(!rec.finishedAt){rec.finishedAt=new Date().toISOString();save()}
    box.innerHTML='<div class="say right">✔ 5 of 5.</div>';window.sciRefresh();return;
  }
  var it=ITEMS[qi];box.innerHTML='<div class="sq" data-q="'+qi+'"><p><b>'+(qi+1)+' of '+ITEMS.length+'.</b> '+it.body+'</p></div>';
  var sq=$('.sq',box);
  it.options.forEach(function(o,k){
    var b=btn(o,function(){
      if(sq.getAttribute('data-locked'))return;sq.setAttribute('data-locked','1');
      var ok=(k+1)===it.ans;rec.selfCheck.push({q:it.n,chose:k+1,ok:ok,at:new Date().toISOString()});save();
      b.classList.add(ok?'good':'bad');
      if(ok){el(sq,'p','say right','✔ Correct.');sq.appendChild(btn(qi+1<ITEMS.length?'Next question':'Done',function(){qi++;ask()}))}
      else{el(sq,'p','say notyet','Not yet.');sq.appendChild(btn('Open page '+it.page,function(){
        backTo=it.page;window.sciShow('s'+it.page);
        var sc=document.getElementById('s'+it.page),aw=$('.aw',sc);aw.classList.remove('hid');pr(it.page).anotherWay=true;save();
        $('.backq',sc).classList.remove('hid');aw.scrollIntoView({block:'center'});
      }))}
    },'opt');
    b.style.display='block';b.style.width='100%';b.style.margin='6px 0';b.style.textAlign='left';sq.appendChild(b);
  });
}
$$('.backq').forEach(function(b){b.onclick=function(){b.classList.add('hid');window.sciShow('s9');ask()}});
document.addEventListener('screenshown',function(e){
  var sc=document.getElementById(e.detail.id);
  current=sc&&sc.hasAttribute('data-pg')?+sc.getAttribute('data-pg').split('-')[1]:null;
  if(sc&&sc._open)sc._open();
});
ask();
current=1;var first=document.getElementById('s1');if(first)first._open();
window.sciRefresh();
})();
