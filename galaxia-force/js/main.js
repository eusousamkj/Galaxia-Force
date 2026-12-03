(()=>{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const rnd=(a,b)=>a+Math.random()*(b-a),cl=(v,a,b)=>v<a?a:v>b?b:v;
const load=(k,d)=>{try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const K={T:'#09D8C7',B:'#17364F',D:'#0D1A2F',P:'#411E3A',R:'#BD0927',W:'#500A1F',a:'#200432',b:'#4A0730',c:'#7A0C31',d:'#CD1A30',e:'#FE8932',f:'#FEE7B5',p:'#FF5FA8',q:'#FFB3D5',m:'#E0189B',v:'#7A1038',n:'#FFEAF3',i:'#B57EDC',j:'#7B2CBF',k:'#9D4EDD',l:'#3C096C',o:'#E6D5F5',g:'#B6FF1A',h:'#2ECC40',u:'#0B9E6B',w:'#0B4F2A',z:'#A8F5B0',y:'#FFD52E',s:'#B8860B',A:'#2F80ED',C:'#1B4F9C',E:'#8EC5FF',F:'#0B2A66',G:'#CFE8FF',H:'#FFD23F',I:'#C99A00',J:'#FFF0A0',L:'#7A5A00',M:'#FFFBE0',N:'#FF8C1A',O:'#C25E00',Q:'#FFC27A',S:'#7A3500',U:'#FFE6C7',V:'#E02424',X:'#9B1111',Y:'#FF8A8A',Z:'#5A0808',r:'#FFD6D6',x:'#9AA0A6',t:'#C9CED3','1':'#4B5057','2':'#EEF1F3'};
const KO={...K};
const PL=[['Mercúrio','#8C8C8C','#5E5B5A'],['Vênus','#E6B85C','#B8863A'],['Terra','#2F6FD0','#1B3F7A'],['Marte','#C1440E','#7A2A08'],['Júpiter','#D8A878','#A06A44'],['Saturno','#E3C98A','#B39A5C'],['Urano','#8FE3E8','#5BB5C0'],['Netuno','#3A5FD9','#1E2F8A']];
const PO=PL.map(p=>[...p]);
const BN=['LADRA SOLAR','VENUSCENT','COMANDANTE','ALIEN MOOSK','TITÃ GÁS','LÁ SATURNITA','TEMPESTADE','ABISMO'];
/* ===== settings ===== */
const S=Object.assign({mus:true,sfx:true,mv:.5,sv:.6,th:0,fp:true},load('gf_set',{}));
const SH=Object.assign({c:0,ships:[0],ship:0,pals:[],pal:-1},load('gf_shop',{}));
const sv=()=>save('gf_shop',SH);const RUN='gf_run';
SH.c=Number.isFinite(SH.c)?Math.max(0,Math.floor(SH.c)):0;SH.ships=Array.isArray(SH.ships)?SH.ships.filter(i=>Number.isInteger(i)&&i>=0&&i<12):[];if(!SH.ships.includes(0))SH.ships.push(0);if(!SH.ships.includes(SH.ship))SH.ship=0;
SH.pals=Array.isArray(SH.pals)?SH.pals.filter(i=>Number.isInteger(i)&&i>=0&&i<7):[];if(!SH.pals.includes(SH.pal))SH.pal=-1;S.th=[0,1,2].includes(S.th)?S.th:0;delete S.auto;['mv','sv'].forEach(k=>{S[k]=Number.isFinite(+S[k])?cl(+S[k],0,1):.5});
function getRun(){const r=load(RUN,null);if(!r||typeof r!='object'||!Number.isFinite(r.wave)||r.wave<1)return null;const n=(v,d,a,b)=>Number.isFinite(v)?Math.min(b,Math.max(a,Math.floor(v))):d;return{wave:n(r.wave,1,1,400),score:n(r.score,0,0,1e9),kills:n(r.kills,0,0,1e7),dist:n(r.dist,0,0,1e9),wl:n(r.wl,1,1,3),lives:n(r.lives,3,1,3)}}
function saveRun(){const g=G;if(!g||g.free||g.state=='over')return;save(RUN,{dist:g.dist,wave:g.wave,score:g.score,kills:g.kills,wl:g.wl,lives:g.lives})}
/* ===== sprites (pixel art) ===== */
const REG=[];
function TF(h){const t=S.th;if(!t)return h;const v=parseInt(h.slice(1,7),16),l=(.3*(v>>16)+.59*(v>>8&255)+.11*(v&255))/255;return t==1?(l>=.5?'#fff':l>=.25?'#bbb':l>=.1?'#777':'#333'):(l>=.5?'#000':l>=.25?'#444':l>=.1?'#888':'#ccc')}
function paint(c){const x=c.getContext('2d'),s=c._s;x.clearRect(0,0,c.width,c.height);c._r.forEach((r,j)=>[...r].forEach((ch,i)=>{if(K[ch]){x.fillStyle=c._k?KO[ch]:c._c?TF(c._c):K[ch];x.fillRect(i*s,j*s,s,s)}}))}
function mk(rows,s=2,col,keep){const c=document.createElement('canvas');c.width=rows[0].length*s;c.height=rows.length*s;c._r=rows;c._s=s;c._c=col;c._k=keep;paint(c);REG.push(c);return c}
function applyTheme(){const t=S.th;document.body.className=t?'th th'+t:'';for(const k in KO)K[k]=TF(KO[k]);if(t){const b=t==1?['#000','#000','#0c0c0c','#181818']:['#fff','#fff','#f3f3f3','#e4e4e4'];K.a=b[0];K.D=b[1];K.b=b[2];K.c=b[3]}PL.forEach((p,i)=>{p[1]=TF(PO[i][1]);p[2]=TF(PO[i][2])});REG.forEach(paint);buildFree()}
const pb=['....f....','...fef...','...fcf...','..ffcff..','.fffffff.','fdfffffdf','fd.fef.df','f..fff..f'];
const R={pl0:[...pb,'...e.e...'],pl1:[...pb,'...d.d...'],
co:['..R..R..','..RRRR..','.RRRRRR.','RRTRRTRR','RRRRRRRR','.R.RR.R.','R......R'],
ve:['...TT...','..TTTT..','.TTRRTT.','TTTTTTTT','.TT..TT.','..T..T..'],
di:['....PPPP....','..PPTTTTPP..','.PPPPPPPPPP.','PBPBPBPBPBPB','.BB..BB..BB.'],
bl:['.BBBBBB.','BTTTTTTB','BTRTTRTB','BTTTTTTB','BBTTTTBB','.BT..TB.','BB....BB'],
b0:['..e..ee..e..','.edddeedddde','edcfddddcfde','eddddccdddde','.edddddddde.','..ecdddcde..','.e.e.dd.e.e.','e....ee....e'],
b1:['.T..TTTT..T.','.TT.TffT.TT.','..TTTTTTTT..','.TTfTTTTfTT.','.TTTTRRTTTT.','..PTTTTTTP..','.PP.TTTT.PP.','PP..P..P..PP'],
b2:['.....BBBBBB.....','...BBBTTTTBBB...','.BBBBTcccTBBBB..','BBTTBTffffTBTTBB','BTRRBTfafTTBRRTB','BBBBBBTTTTBBBBBB','.BB.BBBBBBBB.BB.','.R....TTTT....R.'],
b3:['..W......W..','.WRW.WW.WRW.','WRRRWRRWRRRW','WRTRRRRRRTRW','WRRRWWWWRRRW','.WRRRRRRRRW.','..WWRRRRWW..','..W.WWWW.W..'],
b4:['....eeeeeeee....','..eeddddddddee..','.edddeedddeeddde','eddRRddeeddRRdde','edddddddddddddde','.edddcccccdddde.','..edddddddddde..','....ee..ee..ee..'],
b5:['...BBBBBB...','..BTTTTTTB..','.BTTffffTTB.','TTTTfaafTTTT','.BTTffffTTB.','..BTTTTTTB..','...BBBBBB...','T....TT....T'],
b6:['T....TT....T','.T..TffT..T.','..TTTTTTTT..','.TTfTTTTfTT.','TTTTTRRTTTTT','.TT.TTTT.TT.','..T..TT..T..','.T........T.'],
b7:['..P......P..','.PPP.PP.PPP.','PPTPPPPPPTPP','PPPPPRRPPPPP','.PPPBBBBPPP.','..PBBBBBBP..','.PP.BBBB.PP.','PP..P..P..PP'],
st:['....T....','....T....','...TTT...','.TTTTTTT.','TTTTTTTTT','.TTTTTTT.','...TTT...','....T....','....T....'],
h:['.RR.RR.','RRRRRRR','RRRRRRR','.RRRRR.','..RRR..','...R...']};
const sw=(r,m)=>r.map(x=>[...x].map(c=>m[c]||c).join(''));R.pk0=sw(R.pl0,{f:'e',e:'f',d:'T',c:'d'});R.pk1=sw(R.pl1,{f:'e',e:'f',d:'T',c:'d'});R.cp0=['..f..','.fcf.','fdfdf','f.e.f'];R.cp1=['..T..','.TBT.','TTRTT','T.d.T'];
const SB={1:['....q....','...qpq...','...qnq...','..qqnqq..','.qqqqqqq.','pmqqqqqmp','pm.qvq.mp','p..qqq..p'],2:['...fff...','..fTTTf..','.fTTTTTf.','fffffffff','.fcfffcf.','..fffff..','...f.f...'],3:['....y....','....y....','...yyy...','...yTy...','..yyyyy..','.yyyyyyy.','yyysssyyy','y..y.y..y'],4:['..g...g..','..ghhhg..','.hhzzzhh.','hhzRRRzhh','hhhhhhhhh','.hwhhhwh.','..w.h.w..','.w..w..w.']};
Object.assign(SB,{5:['..ddddd..','.dTTTTTd.','.dTTTTTd.','ddddddddd','dfdddddfd','ddddddddd','aa.....aa','aa.....aa'],6:['f.f...f.f','fffffffff','ffTfffTff','ffffcffff','fffffffff','.fffffff.','..ff.ff..','..f...f..'],7:['..eeeee..','.e.....e.','.e.....e.','ddddddddd','dddeeeddd','ddddedddd','ddddddddd','.ddddddd.'],8:['..ddddd..','.deeeeed.','deTTTTTed','deTfffTed','deTTTTTed','.deeeeed.','..ddddd..','....f....'],9:['...ddd...','..fffff..','.fafffaf.','ffffeffff','fffffffff','fffffffff','.fffffff.','..e...e..'],10:['....2....','...t2t...','...tTt...','..ttxtt..','.xxxxxxx.','x1xxxxx1x','x1.x1x.1x','x..xxx..x']});
SB[11]=['xx.....xx','xxxxxxxxx','x1f1t1f1x','tttt1tttt','.xxxxxxx1','..xxxxx1x','..t...t.1','..x...x1x'];
const MZ=['#09D8C7','#FFB3D5',K.f,'#FFD52E','#B6FF1A','#FE8932',K.f,'#CD1A30','#FF5FA8',K.f,'#C9CED3','#FE8932'];
R.eg0=['.ff.','fefe','ffff','ffff','.ff.'];R.eg1=['.ff.','ffff','efff','ffef','.ff.'];
R.s0_0=R.pl0;R.s0_1=R.pl1;for(const i in SB){R['s'+i+'_0']=[...SB[i],'...e.e...'];R['s'+i+'_1']=[...SB[i],'...d.d...']}R.mo=['.eee.','effde','effde','effde','.eee.'];
const SPR={},SPF={};
for(const k in R){const s=/^b\d/.test(k)?3:2;SPR[k]=mk(R[k],s);SPF[k]=mk(R[k],s,K.f)}
SPR.hw=mk(R.h,2,K.W);SPR.eg0=mk(R.eg0,1);SPR.eg1=mk(R.eg1,1);const CM=[{},{f:'q',c:'p',d:'m',e:'n'},{f:'f',c:'T',d:'f',e:'T'},{f:'y',c:'s',d:'y',e:'e'},{f:'h',c:'w',d:'g',e:'R'},{f:'d',c:'T',d:'d',e:'a'},{f:'f',c:'c',d:'f',e:'T'},{f:'d',c:'e',d:'d',e:'e'},{f:'f',c:'d',d:'e',e:'T'},{f:'f',c:'d',d:'f',e:'e'},{f:'t',c:'x',d:'t',e:'2'},{f:'x',c:'1',d:'t',e:'1'}];CM.forEach((m,i)=>SPR['cs'+i]=mk(sw(R.cp0,m),2));
const PM=[{R:'p',W:'v',T:'n',B:'m',P:'q',e:'q',d:'p',c:'v'},{R:'k',W:'l',T:'o',B:'j',P:'i',e:'o',d:'k',c:'l'},{R:'h',W:'w',T:'g',B:'u',P:'z',e:'g',d:'h',c:'w'},{R:'A',W:'F',T:'G',B:'C',P:'E',e:'E',d:'A',c:'F'},{R:'H',W:'L',T:'M',B:'I',P:'J',e:'J',d:'H',c:'L'},{R:'N',W:'S',T:'U',B:'O',P:'Q',e:'Q',d:'N',c:'S'},{R:'V',W:'Z',T:'r',B:'X',P:'Y',e:'Y',d:'V',c:'Z'}];
const PS=PM.map(m=>{const a={},f={};for(const k in R)if(/^(co|ve|di|bl|b\d)$/.test(k)){a[k]=mk(sw(R[k],m),/^b\d/.test(k)?3:2,0,1);f[k]=SPF[k]}return[a,f]});
const alsp=(k,f)=>SH.pal>=0?PS[SH.pal][f?1:0][k]:(f?SPF:SPR)[k];
const GL={duplo:['.T...T.','TfT.TfT','TTT.TTT','TTT.TTT','.B...B.','.B...B.','.......'],triplo:['.T.T.T.','TfTfTfT','TTTTTTT','TBTBTBT','.B.B.B.','.......','.......'],escudo:['.BBBBB.','BTTTTTB','BTfTTTB','BTTTTTB','.BTTTB.','..BTB..','...B...'],raio:['...ee..','..eef..','.eeff..','eeeeeee','..eef..','.eef...','ee.....'],cura:['.dd.dd.','dfddddd','ddddddd','ddddddd','.ddddd.','..ddd..','...d...'],ima:['dd...BB','dd...BB','ff...ff','dd...BB','dddBBBB','.ddBBB.','..dBB..'],estrela:['...f...','...e...','feeeeef','.eeeee.','..eee..','.ee.ee.','ee...ee'],bomba:['.....ef','....e..','..BBB..','.BBTBB.','BBTBBBB','.BBBBB.','..BBB..'],pirulito:['.ddddd.','deeeeed','deTfTed','deeeeed','.ddddd.','...f...','...f...'],ovo:['..fff..','.ffTff.','fffTfff','ffTfTff','fffffff','.fffff.','..fff..']};
const IT=Object.keys(GL),ICN={};
const NM={duplo:'TIRO DUPLO',triplo:'TIRO TRIPLO',escudo:'ESCUDO',raio:'RELÂMPAGO',cura:'RECUPERAÇÃO',ima:'ÍMÃ CÓSMICO',estrela:'ESTRELA CÓSMICA',bomba:'BOMBA',pirulito:'PIRULITO SUPREMO',ovo:'OVO COMPANHEIRO'};
const DS={duplo:'arma nível 2',triplo:'arma nível 3',escudo:'bloqueia impactos por 6s',raio:'tiros muito mais rápidos',cura:'recupera uma vida',ima:'atrai itens próximos',estrela:'+2 níveis de arma, temporário',bomba:'bombardeio automático por 30s',pirulito:'raríssimo: gigante e invulnerável por 10 segundos',ovo:'nasce um aviãozinho aliado que atira por 30s'};
const DUR={escudo:[6,10],raio:[8,14],ima:[10,16],estrela:[8,12],bomba:[30,30],pirulito:[10,10],ovo:[30,30]};
IT.forEach(t=>{ICN[t]=mk(GL[t],2)});
/* ===== audio ===== */
let AC;const au=()=>AC=AC||new(window.AudioContext||window.webkitAudioContext)();
function tone(f,d,ty,v,sl){if(v<.003)return;try{const a=au(),o=a.createOscillator(),n=a.createGain(),t=a.currentTime;o.type=ty;o.frequency.setValueAtTime(f,t);if(sl)o.frequency.exponentialRampToValueAtTime(Math.max(40,f+sl),t+d);n.gain.setValueAtTime(v,t);n.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(n);n.connect(a.destination);o.start(t);o.stop(t+d)}catch(e){}}
const sfx=(f,d=.08,ty='square',v=.12,sl=0)=>S.sfx&&tone(f,d,ty,v*S.sv,sl);
let mt,mi=0;function startMusic(){if(mt)return;mt=setInterval(()=>{if(!S.mus)return;const n=[196,247,294,247,220,262,330,262][mi++%8];tone(G&&G.boss?n/2:n*(G?1:.5),.2,'triangle',.1*S.mv)},240)}
/* ===== background galaxy ===== */
const bg=$('#bg'),bx=bg.getContext('2d'),gc=$('#g'),cx=gc.getContext('2d'),pbn=$('#pb'),BS=3;let BW=1,BH=1;
const ST=[...Array(70)].map(()=>({x:Math.random(),y:Math.random(),z:4+Math.random()*26}));
const NB=[...Array(5)].map((_,i)=>({x:Math.random(),y:Math.random(),r:18+Math.random()*22,c:i%2?K.P:K.B,v:2+Math.random()*4}));
const PA=[...Array(24)].map(()=>({x:Math.random(),y:Math.random(),v:3+Math.random()*8}));
let pass=null,passT=2;const AS=[];let asT=3;
function circ(c,px,py,r,col){r=Math.round(r);c.fillStyle=col;for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j));c.fillRect(Math.round(px-w),Math.round(py+j),w*2+1,1)}}
function planet(c,i,px,py,r){const P=PL[i];circ(c,px,py,r,P[2]);circ(c,px-r*.15,py-r*.15,r*.85,P[1]);if(i==5){c.fillStyle=TF('#CBB27A');for(let d=-r*1.7;d<=r*1.7;d++)c.fillRect(Math.round(px+d),Math.round(py+d*.25),1,1)}if(i==4){c.fillStyle=P[2];for(let j=-r+3;j<r-2;j+=6)c.fillRect(Math.round(px-r*.7),Math.round(py+j),Math.round(r*1.4),1)}}
function drawBg(dt){const c=bx,sp=G?2.2:1;c.globalAlpha=1;c.fillStyle=K.a;c.fillRect(0,0,BW,BH);
 c.globalAlpha=.35;NB.forEach((n,i)=>{n.x-=n.v*dt*sp/BW;if(n.x<-.4)n.x=1.4;circ(c,n.x*BW,n.y*BH,n.r,[K.b,K.c,K.a][(i+(G?G.planet:0))%3])});c.globalAlpha=1;
 passT-=dt;if(!pass&&passT<=0)pass={i:G?G.planet:Math.random()*8|0,r:rnd(14,G?30:26),x:rnd(.2,.8)*BW,y:-40,v:rnd(7,12)*sp};
 if(pass){pass.y+=pass.v*dt;planet(c,pass.i,pass.x,pass.y,pass.r);if(pass.y>BH+pass.r*2.5){pass=null;passT=G?rnd(6,10):rnd(10,18)}}
 asT-=dt;if(asT<=0&&AS.length<6){AS.push({x:rnd(.05,.95)*BW,y:-8,r:rnd(2,5),v:rnd(18,34)*sp});asT=G&&(G.planet==3||G.planet==5)?rnd(1,3):rnd(4,9)}
 for(const a of AS){a.y+=a.v*dt;circ(c,a.x,a.y,a.r,K.b);circ(c,a.x-a.r*.25,a.y-a.r*.25,a.r*.65,K.c)}prune(AS,a=>a.y<BH+10);
 ST.forEach(s=>{s.y+=s.z*dt*sp/BH;if(s.y>1){s.y=0;s.x=Math.random()}c.globalAlpha=.25+s.z/40;c.fillStyle=K.f;c.fillRect(s.x*BW|0,s.y*BH|0,1,s.z>22?2:1)});
 c.fillStyle=K.T;c.globalAlpha=.5;PA.forEach(p=>{p.y-=p.v*dt/BH;p.x+=p.v*.3*dt/BW;if(p.y<0){p.y=1;p.x=Math.random()}c.fillRect(p.x*BW|0,p.y*BH|0,1,1)});c.globalAlpha=1}
function rs(){BW=Math.ceil(innerWidth/BS);BH=Math.ceil(innerHeight/BS);bg.width=BW;bg.height=BH;const s=Math.min(innerWidth/240,innerHeight/360);gc.style.width=240*s+'px';gc.style.height=360*s+'px';pbn.style.left=((innerWidth+240*s)/2-44)+'px';pbn.style.top=((innerHeight-360*s)/2+4)+'px';const tb=$('#tb');tb.style.left=((innerWidth+240*s)/2-100)+'px';tb.style.top=pbn.style.top;cx.imageSmoothingEnabled=false}
addEventListener('resize',rs);
/* ===== game state ===== */
let G=null,LAST=[1,0];const KY={};let sat=0;
const ET={co:{hp:1,sp:38,w:16,h:14,pts:10},ve:{hp:1,sp:90,w:16,h:12,pts:20},di:{hp:2,sp:0,w:24,h:10,pts:30},bl:{hp:5,sp:30,w:16,h:14,pts:50}};
const prune=(a,f)=>{let j=0;for(const e of a)if(f(e))a[j++]=e;a.length=j};
const ov=(ax,ay,aw,ah,bx2,by,bw,bh)=>Math.abs(ax-bx2)<aw+bw&&Math.abs(ay-by)<ah+bh;
function newGame(sw=1,fr=0){LAST=[sw,fr];G={free:fr,dist:0,dp:0,t:0,score:0,kills:0,wave:sw-1,planet:0,wl:1,lives:3,inv:0,fcd:0,shake:0,fl:0,mf:0,saved:0,state:'play',p:{x:120,y:320,vx:0,vy:0},E:[],B:[],EB:[],I:[],FX:[],queue:[],sc:1.5,clear:0,banner:'',bannerT:0,boss:null,bc:0,tm:{escudo:0,raio:0,ima:0,estrela:0,bomba:0,pirulito:0,ovo:0}};nextWave()}
function nextWave(){const g=G,w=++g.wave;g.planet=((w-1)/5|0)%8;if(g.planet!=g.lp){g.lp=g.planet;pass=null;passT=1;if(w>1){const f=$('#cf');f.className='on';setTimeout(()=>f.className='',900)}}const boss=w%5==0;g.queue=[];
 const pool=w==1?['co']:w==2?['co','co','di']:w==3?['ve','ve','co']:['co','ve','di','co','bl'];
 const n=Math.floor(Math.min(6+w*2,34)*(boss?.5:1));for(let i=0;i<n;i++)g.queue.push(pool[Math.random()*pool.length|0]);if(boss)g.queue.unshift('boss');
 g.sc=1.6;g.banner=w>1&&(w-1)%5==0?'CHEGANDO A '+PL[g.planet][0].toUpperCase():'ONDA '+w;g.bannerT=2.4;sfx(440,.2,'square',.15,300);saveRun()}
function spawn(k){const g=G,w=g.wave;if(k=='boss'){const hp=40+w*6,bt=g.planet,sc=SPR['b'+bt];g.boss={x:bt==2?260:120,y:bt==2?38:-30,hp,max:hp,bt,hw:sc.width/2*.9,hh:sc.height/2*.8,st:'in',cd:1,n:0,f:0,dt:0};g.banner=BN[bt]+'!';g.bannerT=1.6;sfx(90,.6,'sawtooth',.2,40);return}
 const t=ET[k];g.E.push({k,x:rnd(14,226),y:-16,hp:t.hp+(k=='bl'?w/5|0:k=='di'?w/10|0:0),ph:rnd(0,6),f:0,dir:Math.random()<.5?-1:1,ty:rnd(40,90),fc:rnd(.5,1.5)})}
function eshot(x,y,tx,ty,s){if(G.EB.length>120)return;const a=Math.atan2(ty-y,tx-x);G.EB.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s})}
function boom(x,y,n){const g=G;for(let i=0;i<n&&g.FX.length<350;i++){const a=rnd(0,6.28),s=rnd(15,70);g.FX.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:.5,m:.5,c:[K.R,K.T,K.W][i%3],s:i%4?2:3})}}
function ring(x,y,rad,c=K.T){if(G.FX.length<350)G.FX.push({r:1,x,y,l:.4,m:.4,rad,c})}
function hurt(){const g=G;if(g.inv>0||g.tm.pirulito>0||g.state!='play')return;if(g.tm.escudo>0){sfx(300,.1,'triangle',.15);ring(g.p.x,g.p.y,16);g.inv=.3;return}
 g.lives--;g.inv=1.6;g.wl=Math.max(1,g.wl-1);g.shake=.3;g.fl=.25;boom(g.p.x,g.p.y,16);sfx(110,.35,'sawtooth',.25,-60);if(g.lives<=0)over()}
function drop(x,y,force){if(!force&&Math.random()>.14)return;const t=['duplo','duplo','triplo','escudo','escudo','raio','raio','cura','ima','estrela','bomba'][Math.random()*11|0];let r=Math.random(),u=t;if(!force&&r<.03&&G.tm.pirulito<=0)u='pirulito';else if(!force&&r<.14)u='ovo';G.I.push({t:u,x,y})}
function kill(e){const g=G;g.score+=ET[e.k].pts;g.kills++;boom(e.x,e.y,10);sfx(160,.15,'noise'==0?'square':'sawtooth',.12,-80);drop(e.x,e.y)}
function dmg(e,d){if(e.hp<=0)return;e.hp-=d;e.f=.08;if(e.hp<=0)kill(e);else sfx(500,.04,'square',.06)}
function bdmg(d){const b=G.boss;if(!b||b.st!='fight')return;b.hp-=d;b.f=.08;sfx(300,.04,'square',.06);if(b.hp<=0){b.st='dying';b.dt=1.6;G.EB.length=0}}
function got(t){const g=G;g.score+=25;sfx({duplo:600,triplo:700,escudo:400,raio:900,cura:500,ima:350,estrela:1000,bomba:200,pirulito:1500,ovo:800}[t],.25,'square',.18,300);ring(g.p.x,g.p.y,22,K.T);boom(g.p.x,g.p.y,8);g.banner=NM[t]+'!';g.bannerT=1;
 if(t=='duplo')g.wl=Math.max(g.wl,2);else if(t=='triplo')g.wl=3;else if(t=='cura'){if(g.lives<3)g.lives++;else g.score+=100}else g.tm[t]=Math.min(DUR[t][1],g.tm[t]+DUR[t][0]);if(t=='ovo'&&!g.cp)g.cp={x:g.p.x,y:g.p.y,h:.9,ph:0,cd:0,sk:Math.random()*2|0,mf:0};if(t=='pirulito'){ring(g.p.x,g.p.y,40,K.e);boom(g.p.x,g.p.y,30);sfx(1800,.4,'triangle',.2,-1000)}}
function fire(){const g=G,p=g.p,lv=Math.min(5,g.wl+(g.tm.estrela>0?2:0));g.lv=lv;g.mf=.06;
 const add=(dx,vx=0,d=1,w=2,h=6)=>{if(g.B.length<80)g.B.push({x:p.x+dx,y:p.y-10,vx,vy:-250,dmg:d,w,h,lv})};
 if(lv==1)add(0);else if(lv==2){add(-4);add(4)}else if(lv==3){add(0);add(-7,-14);add(7,14)}else if(lv==4){add(-8,0,2,4,10);add(0,0,2,4,10);add(8,0,2,4,10)}else[-12,-6,0,6,12].forEach(d=>add(d,d*2,3,5,14));
 sfx(lv>3?300:880,.05,lv>3?'sawtooth':'square',.05,-300)}
function over(){const g=G;if(g.state=='over')return;g.state='over';boom(g.p.x,g.p.y,30);const best=Math.max(load('gf_best',0),g.free?0:g.score);if(!g.free)save('gf_best',best);let gain=0;try{localStorage.removeItem(RUN)}catch(x){}if(!g.paid){g.paid=1;gain=g.dp*20}
 const pos=load('gf_rank',[]).filter(e=>e.s>g.score).length+1;
 let lj=load('gf_lm',-1),j;do{j=Math.random()*5|0}while(j==lj);save('gf_lm',j);$('#ov').innerHTML=`<p style="font-size:13px;color:#FEE7B5;margin:0 0 10px">${['Continue tentando','Por pouco ein','Fica triste não','Eita!','Você tem potencial'][j]}</p><p>PONTUAÇÃO: <b style="color:#09D8C7">${g.score}</b></p><p>MAIOR ONDA: ${g.wave}</p><p>ALIENS DERROTADOS: ${g.kills}</p><p>MELHOR PONTUAÇÃO: ${best}</p><p>DISTÂNCIA: ${g.dist|0} M</p><p>MOEDAS GANHAS: ${gain}</p>${g.free?'<p>MODO LIVRE: não entra no ranking</p>':''}`;
 $('#sf').style.display=g.score>0&&!g.free?'block':'none';$('#msg').textContent=pos<=10?'Você entrou para o ranking!':'Registre sua pontuação!';$('#nm').value='';$('#er').textContent='';$('#er').style.padding='0 6px';
 sfx(200,.8,'sawtooth',.2,-150);setTimeout(()=>{if(G===g&&g.state=='over')show('over')},900)}
const bl2=(x,y,a,s,w)=>G.EB.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,w});
const ringB=(o,k,off,s)=>{for(let i=0;i<k;i++)bl2(o.x,o.y+8,off+i/k*6.283,s)};
const fanB=(o,k,sp,s)=>{for(let i=0;i<k;i++)bl2(o.x,o.y+14,1.5708+(i-(k-1)/2)*sp,s)};
const aim=(o,s,off=0)=>bl2(o.x,o.y+10,Math.atan2(G.p.y-o.y,G.p.x-o.x)+off,s);
const rain=s=>{const gap=Math.random()*6|0;for(let i=0;i<6;i++)if(i!=gap)bl2(20+i*40,10,1.5708,s)};
const ATK=[(o,n)=>n%3==0?fanB(o,5,.3,80):n%3==1?ringB(o,8,0,70):[-.15,0,.15].forEach(d=>aim(o,105,d)),
(o,n)=>n%2?[-.4,0,.4].forEach(d=>aim(o,50,d)):fanB(o,7,.2,55),
(o,n)=>n%3==2?rain(75):[-.12,.12].forEach(d=>aim(o,120,d)),
(o,n)=>n%2?fanB(o,7,.22,85):rain(80),
(o,n)=>{ringB(o,5,n*.5,60);if(n%2)aim(o,90)},
(o,n)=>ringB(o,8,n*.4,65),
(o,n)=>{for(let i=0;i<3;i++)bl2(rnd(20,220),8,1.5708,115);if(n%2)aim(o,100)},
(o,n)=>{for(let i=-2;i<=2;i++)bl2(o.x+i*14,o.y+14,1.5708,60,i+3)}];
function upd(dt){const g=G,p=g.p;g.t+=dt;g.dist+=dt*12;const nb=Math.floor(g.dist/100);if(nb>g.dp){SH.c+=(nb-g.dp)*20;g.dp=nb;sv();saveRun();if(g.bannerT<=0){g.banner='+20 MOEDAS';g.bannerT=1}sfx(1100,.1,'square',.1,300)}
 let dx=(KY.d||KY.arrowright?1:0)-(KY.a||KY.arrowleft?1:0),dy=(KY.s||KY.arrowdown?1:0)-(KY.w||KY.arrowup?1:0);if(dx&&dy){dx*=.7071;dy*=.7071}
 const f=Math.min(1,dt*12);p.vx+=(dx*105-p.vx)*f;p.vy+=(dy*105-p.vy)*f;p.x=cl(p.x+p.vx*dt,10,230);p.y=cl(p.y+p.vy*dt,34,346);
 for(const k in g.tm)if(g.tm[k]>0)g.tm[k]-=dt;g.inv-=dt;g.shake-=dt;g.fl-=dt;g.mf-=dt;g.bannerT-=dt;
 g.fcd-=dt;if(g.fcd<=0){fire();g.fcd=.27/(g.tm.raio>0?1.9:1)}
 if(g.queue.length){g.sc-=dt;if(g.sc<=0){spawn(g.queue.shift());g.sc=Math.max(.35,.95-g.wave*.015)}}
 const pk0=g.tm.pirulito;if(pk0>0){if(Math.random()<.7*Math.min(1,pk0/3)&&g.FX.length<300)g.FX.push({x:p.x+rnd(-14,14),y:p.y+rnd(-10,14),vx:rnd(-10,10),vy:rnd(20,60),l:.5,m:.5,c:[K.e,K.f,K.T,K.d][Math.random()*4|0],s:2});if(pk0<5&&(pk0*2|0)!=g.lt){g.lt=pk0*2|0;sfx(900,.05)}}
 const cp=g.cp;if(cp){if(g.tm.ovo<=0){boom(cp.x,cp.y,8);ring(cp.x,cp.y,14);g.cp=null}else{const hb=cp.h>0;cp.h-=dt;cp.ph+=dt;cp.mf-=dt;if(hb&&cp.h<=0){ring(cp.x,cp.y,16);boom(cp.x,cp.y,10);sfx(1400,.2,'square',.15,500)}
  const tx2=p.x+(cp.sk?-26:26)+Math.sin(cp.ph*2)*8,ty2=p.y+10+Math.cos(cp.ph*1.5)*6,f2=Math.min(1,dt*4);cp.x+=(tx2-cp.x)*f2;cp.y+=(ty2-cp.y)*f2;cp.cd-=dt;
  if(cp.h<=0&&cp.cd<=0){cp.cd=.45;cp.mf=.06;if(g.B.length<80)g.B.push({x:cp.x,y:cp.y-8,vx:0,vy:-240,dmg:1,w:2,h:5,lv:1});sfx(1200,.03,'square',.04,-400)}}}
 const sm=1+Math.min(.5,g.wave*.02);
 for(const e of g.E){e.f-=dt;const t=ET[e.k];
  if(e.k=='co'){e.y+=t.sp*sm*dt;e.x+=Math.sin(g.t*2+e.ph)*22*dt}
  else if(e.k=='ve'){e.y+=t.sp*sm*dt;e.x+=Math.sin(g.t*6+e.ph)*70*dt+(p.x-e.x)*.4*dt}
  else if(e.k=='bl'){e.y+=t.sp*sm*dt;e.x+=Math.sin(g.t+e.ph)*12*dt}
  else{if(e.y<e.ty)e.y+=50*dt;else{e.x+=e.dir*55*sm*dt;if(e.x<16||e.x>224)e.dir*=-1;e.fc-=dt;if(e.fc<=0){e.fc=Math.max(.9,1.9-g.wave*.03);eshot(e.x,e.y+6,p.x,p.y,95)}}}
  e.x=cl(e.x,8,232);
  if(e.hp>0&&ov(e.x,e.y,t.w*.4,t.h*.4,p.x,p.y,5,5)&&g.inv<=0){if(g.tm.pirulito>0)dmg(e,99);else{e.hp=0;boom(e.x,e.y,10);hurt()}}}
 for(const b of g.B){b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.y<-20||b.x<-20||b.x>260||b.y>380)b.dead=1;if(b.dead)continue;
  for(const e of g.E){if(e.hp>0&&ov(b.x,b.y,b.w/2,b.h/2,e.x,e.y,ET[e.k].w/2,ET[e.k].h/2)){dmg(e,b.dmg);b.dead=1;break}}
  const o=g.boss;if(!b.dead&&o&&o.st=='fight'&&ov(b.x,b.y,b.w/2,b.h/2,o.x,o.y,o.hw,o.hh)){bdmg(b.dmg);b.dead=1;boom(b.x,b.y,2)}}
 const o=g.boss;if(o){o.f-=dt;
  if(o.st=='in'){if(o.bt==2){o.x-=100*dt;if(o.x<=120){o.x=120;o.st='fight'}}else{o.y+=45*dt;if(o.y>=38){o.y=38;o.st='fight'}}}
  else if(o.st=='fight'){o.x+=(120+Math.sin(g.t*.9)*78-o.x)*Math.min(1,dt*4);o.cd-=dt;if(o.cd<=0){o.cd=Math.max(.8,1.5-g.wave*.015)*(o.hp<o.max/2?.8:1)*(1-.03*g.planet);ATK[o.bt](o,o.n++);sfx(140,.15,'sawtooth',.12,-40)}
   if(ov(o.x,o.y,o.hw*.8,o.hh*.7,p.x,p.y,5,5))hurt()}
  else{o.dt-=dt;if(Math.random()<dt*12){boom(o.x+rnd(-22,22),o.y+rnd(-12,12),8);sfx(120,.1,'sawtooth',.12,-50)}
   if(o.dt<=0){g.score+=500+50*g.wave;g.kills++;boom(o.x,o.y,60);ring(o.x,o.y,50,K.R);drop(o.x,o.y,1);g.boss=null;g.banner='CHEFÃO DERROTADO!';g.bannerT=2;g.shake=.5;sfx(70,.8,'sawtooth',.25,-30)}}}
 if(g.tm.bomba>0){g.bc-=dt;if(g.bc<=0){g.bc=.8;const T=g.E.filter(e=>e.hp>0&&e.y>0);if(g.boss&&g.boss.st=='fight')T.push(g.boss);
  if(T.length){const t=T[Math.random()*T.length|0];ring(t.x,t.y,30,K.R);boom(t.x,t.y,12);sfx(120,.25,'sawtooth',.2,-60);
   for(const e of g.E)if(e.hp>0&&Math.abs(e.x-t.x)<30&&Math.abs(e.y-t.y)<30)dmg(e,2);
   if(g.boss&&Math.abs(g.boss.x-t.x)<40&&Math.abs(g.boss.y-t.y)<30)bdmg(2)}}}
 for(const e of g.EB){if(e.w)e.vx=Math.sin(g.t*4+e.w)*50;e.x+=e.vx*dt;e.y+=e.vy*dt;if(e.x<-8||e.x>248||e.y<-8||e.y>368)e.dead=1;else if(ov(e.x,e.y,2,2,p.x,p.y,4,4)){e.dead=1;hurt()}}
 for(const i of g.I){i.y+=38*dt;if(g.tm.ima>0){const dx2=p.x-i.x,dy2=p.y-i.y,d=Math.hypot(dx2,dy2);if(d<90&&d>1){i.x+=dx2/d*130*dt;i.y+=dy2/d*130*dt}}
  if(Math.hypot(p.x-i.x,p.y-i.y)<13){i.dead=1;got(i.t)}else if(i.y>372)i.dead=1}
 for(const e of g.FX){e.l-=dt;if(!e.r){e.x+=e.vx*dt;e.y+=e.vy*dt}}
 prune(g.E,e=>e.hp>0&&e.y<372);prune(g.B,b=>!b.dead);prune(g.EB,e=>!e.dead);prune(g.I,i=>!i.dead);prune(g.FX,e=>e.l>0);
 if(!g.queue.length&&!g.E.length&&!g.boss&&!g.clear){g.clear=2;g.score+=100*g.wave;g.banner='ONDA COMPLETA!';g.bannerT=1.8;sfx(660,.3,'square',.15,400)}
 if(g.clear){g.clear-=dt;if(g.clear<=0){g.clear=0;nextWave()}}}
/* ===== drawing ===== */
const spr=(c,x,y)=>cx.drawImage(c,Math.round(x-c.width/2),Math.round(y-c.height/2));
function pixRing(x,y,r,c,a){cx.globalAlpha=a;cx.fillStyle=c;for(let i=0;i<24;i++){const t=i/24*6.2832;cx.fillRect(Math.round(x+Math.cos(t)*r),Math.round(y+Math.sin(t)*r),2,2)}cx.globalAlpha=1}
const tx=(s,x,y,c=K.f,al='left')=>{cx.textAlign=al;cx.fillStyle=K.a;for(const d of [[1,0],[-1,0],[0,1],[0,-1],[1,1]])cx.fillText(s,x+d[0],y+d[1]);cx.fillStyle=c;cx.fillText(s,x,y)};
function draw(){const g=G,p=g.p;cx.clearRect(0,0,240,360);cx.save();if(g.shake>0)cx.translate(Math.round(rnd(-2,2)),Math.round(rnd(-2,2)));
 for(const i of g.I){const by=Math.round(i.y-7+Math.sin(g.t*6+i.x)*1.5);cx.drawImage(ICN[i.t],Math.round(i.x-7),by);if((g.t*9+i.x|0)%3==0){cx.fillStyle=K.f;cx.fillRect(Math.round(i.x)+6,by-1,2,2)}}
 for(const e of g.E)spr(alsp(e.k,e.f>0),e.x,e.y);
 const o=g.boss;if(o&&(o.st!='dying'||(g.t*20|0)%2))spr(alsp('b'+o.bt,o.f>0),o.x,o.y);
 for(const b of g.B){const x=Math.round(b.x-b.w/2),y=Math.round(b.y-b.h/2);if(b.lv>=4){cx.fillStyle=b.lv>4?K.P:K.B;cx.fillRect(x-1,y-1,b.w+2,b.h+2)}if(SH.ship==9&&b.lv<4)cx.drawImage(SPR['eg'+((g.t*12|0)&1)],Math.round(b.x)-2,y-1);else{cx.fillStyle=K.T;cx.fillRect(x,y,b.w,b.h)}}
 for(const e of g.EB){cx.fillStyle=K.W;cx.fillRect(Math.round(e.x)-2,Math.round(e.y)-2,5,5);cx.fillStyle=K.R;cx.fillRect(Math.round(e.x)-1,Math.round(e.y)-1,3,3)}
 const cp=g.cp,pk=g.tm.pirulito,k=pk>0?1+Math.min(1,pk/3):1;
 if(cp){if(cp.h>0)cx.drawImage(ICN.ovo,Math.round(cp.x-6+Math.sin(g.t*40)*2),Math.round(cp.y-6));else if(g.tm.ovo>3||(g.t*10|0)%2){spr(SPR['cs'+SH.ship],cp.x,cp.y);if(cp.mf>0){cx.fillStyle=K.T;cx.fillRect(Math.round(cp.x)-1,Math.round(cp.y)-9,3,3)}}}
 if(pk>0){const a=Math.min(1,pk/3);pixRing(p.x,p.y,16*k+Math.sin(g.t*8)*2,K.e,a);pixRing(p.x,p.y,11*k,K.T,a*.7)}
 if(g.state!='over'&&!(pk>0&&pk<5&&(g.t*12|0)%2)&&(g.inv<=0||(g.t*18|0)%2)){const s0=SPR[(pk>0?'pk':'s'+SH.ship+'_')+((g.t*14|0)&1)];cx.drawImage(s0,Math.round(p.x-s0.width*k/2),Math.round(p.y-s0.height*k/2),s0.width*k,s0.height*k);if(g.mf>0){cx.fillStyle=TF(MZ[SH.ship]||'#09D8C7');cx.fillRect(Math.round(p.x)-2,Math.round(p.y-14*k),4,4)}}
 if(g.tm.escudo>0&&(g.tm.escudo>1.5||(g.t*10|0)%2))pixRing(p.x,p.y,15,K.T,.9);if(g.tm.ima>0)pixRing(p.x,p.y,40,K.T,.25);
 for(const e of g.FX){const a=cl(e.l/(e.m||.5),0,1);if(e.r){pixRing(e.x,e.y,e.rad*(1-a),e.c,a)}else{cx.globalAlpha=a;cx.fillStyle=e.c;cx.fillRect(Math.round(e.x),Math.round(e.y),e.s,e.s);cx.globalAlpha=1}}
 if(g.fl>0){cx.globalAlpha=.3;cx.fillStyle=K.R;cx.fillRect(0,0,240,360);cx.globalAlpha=1}
 cx.restore();
 cx.font='8px "Press Start 2P",monospace';cx.textBaseline='top';
 
 tx('PTS '+g.score,6,3);tx('ONDA '+g.wave+' '+PL[g.planet][0].toUpperCase(),6,14,K.T);tx('ARMA '+Math.min(5,g.wl+(g.tm.estrela>0?2:0)),130,3,K.T);tx((g.dist|0)+' M',130,14,K.T);
 if(o){cx.fillStyle=K.W;cx.fillRect(20,30,200,7);cx.fillStyle=K.R;cx.fillRect(20,30,Math.max(0,200*o.hp/o.max),7);cx.strokeStyle=K.T;cx.lineWidth=1;cx.strokeRect(19.5,29.5,201,8);tx(BN[o.bt],120,40,K.T,'center')}
 for(let i=0;i<3;i++)cx.drawImage(i<g.lives?SPR.h:SPR.hw,6+i*17,344);cx.drawImage(SPR.mo,64,343);tx(''+SH.c,77,345,K.f);
 let n=0;for(const k of ['escudo','raio','ima','estrela','bomba','ovo','pirulito'])if(g.tm[k]>0){const x=234-(++n)*18;cx.drawImage(ICN[k],x,328);cx.fillStyle=K.W;cx.fillRect(x,343,13,2);cx.fillStyle=K.T;cx.fillRect(x,343,13*cl(g.tm[k]/DUR[k][1],0,1),2)}
 if(g.tm.pirulito>0){const m=g.tm.pirulito|0;tx((m/60|0)+':'+String(m%60).padStart(2,'0'),6,330,K.f)}
 if(g.bannerT>0){cx.font='10px "Press Start 2P",monospace';cx.globalAlpha=Math.min(1,g.bannerT);tx(g.banner,121,153,K.W,'center');tx(g.banner,120,151,K.T,'center');cx.globalAlpha=1}
 if(g.state=='pause'){const b=(x,y,c,e)=>{cx.fillStyle=c;cx.fillRect(x+4-e,y-e,28+2*e,112+2*e);cx.fillRect(x-e,y+4-e,36+2*e,104+2*e)};[58,146].forEach(x=>{b(x,120,'#000',3);b(x,120,'#fff',0)})}}
/* ===== screens ===== */
function show(id){$('#mc').style.display=getRun()?'':'none';$('#cn').textContent='MOEDAS: '+SH.c;if(id=='shop')renderShop();$$('.scr').forEach(s=>s.classList.toggle('on',s.id==id));gc.style.display=G?'block':'none';rs()}
function pause(){if(!G)return;if(G.state=='play'){G.state='pause';G.pt=performance.now();show(null)}else if(G.state=='pause'){G.state='play';show(null)}}
let busy=0;
function conf(b,cb){if(busy)return;busy=1;b&&b.classList.add('blink');sfx(523,.1,'square',.2);
 setTimeout(()=>{const o=$('#cf');o.className='on';sfx(784,.12,'square',.2);setTimeout(()=>sfx(1047,.25,'square',.2),150)},400);
 setTimeout(cb,900);setTimeout(()=>{$('#cf').className='';b&&b.classList.remove('blink');busy=0},1200)}
function renderRank(){const r=load('gf_rank',[]).sort((a,b)=>b.s-a.s).slice(0,20);$('#rl').innerHTML=r.length?r.map((e,i)=>`<div class="rw r${i<3?i+1:0}"><b>${i+1}º</b><span>${esc(e.n)}</span><span>${e.s}</span><small>ONDA ${e.w} · ${esc(e.d)}</small></div>`).join(''):'<p>Nenhuma pontuação ainda. Seja o primeiro!</p>'}
function setUI(){$$('[data-th]').forEach(b=>{const i=+b.dataset.th;b.dataset.on=i==S.th?1:0;b.textContent=(i==S.th?'> ':'')+['COLORIDO','PRETO','BRANCO'][i]});$$('[data-t]').forEach(b=>b.textContent=S[b.dataset.t]?'LIGADO':'DESLIGADO');$$('[data-v]').forEach(i=>i.value=Math.round(S[i.dataset.v]*100))}
function act(a,b){
 if(a=='play'||a=='restart')conf(b,()=>{newGame(...(a=='restart'?LAST:[1,0]));show(null)});
 else if(a=='menu'){G=null;show('menu')}
 else if(a=='resume'){pause()}
 else if(a=='cont'){G.state='play';show(null)}
 else if(a=='finish'){over();show('over')}
 else if(a=='cont2'){const r=getRun();if(r)conf(b,()=>{newGame(r.wave,0);Object.assign(G,{dist:r.dist,dp:Math.floor(r.dist/100),score:r.score,kills:r.kills,wl:r.wl,lives:r.lives});saveRun();show(null)})}
 else if(a=='save'){const n=$('#nm').value.trim(),er=$('#er');if(!/^[\p{L}\p{N} _-]{2,12}$/u.test(n)||!n.replace(/[ _-]/g,'')){er.textContent='Nome inválido: use de 2 a 12 letras ou números.';return}er.textContent='';if(!G||G.saved)return;
  conf(b,()=>{const r=load('gf_rank',[]);r.push({n,s:G.score,w:G.wave,d:new Date().toLocaleDateString('pt-BR')});r.sort((x,y)=>y.s-x.s);save('gf_rank',r.slice(0,50));G=null;renderRank();show('rank')})}
 else if(a=='clear'){if(b.dataset.c){localStorage.removeItem('gf_rank');renderRank();b.textContent='LIMPAR RANKING';delete b.dataset.c}else{b.dataset.c=1;b.textContent='CONFIRMAR LIMPEZA?';setTimeout(()=>{delete b.dataset.c;b.textContent='LIMPAR RANKING'},3000)}}
 else{if(a=='rank')renderRank();if(a=='set')setUI();show(a)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b){try{au().resume()}catch(x){}startMusic();sfx(660,.05);act(b.dataset.go,b);return}
 const th=e.target.closest('[data-th]');if(th){S.th=+th.dataset.th;save('gf_set',S);applyTheme();setUI();sfx(700,.05);return}
 const tbt=e.target.closest('[data-tab]');if(tbt){tab=+tbt.dataset.tab;msg='';renderShop();return}
 const bu=e.target.closest('[data-buy]');if(bu){shopAct(+bu.dataset.buy,bu);return}
 const fr=e.target.closest('[data-free]');if(fr){try{au().resume()}catch(x){}startMusic();conf(fr,()=>{newGame(+$('#fs'+fr.dataset.free).value,1);show(null)});return}
 if(e.target.closest('[data-end]')&&G&&G.state=='play'){G.state='confirm';show('end');return}
 const t=e.target.closest('[data-t]');if(t){S[t.dataset.t]=!S[t.dataset.t];save('gf_set',S);setUI();sfx(700,.05);return}
 if(e.target.closest('[data-pause]'))pause()});
document.addEventListener('input',e=>{const v=e.target.dataset.v;if(v){S[v]=e.target.value/100;save('gf_set',S);if(v=='sv')sfx(800,.05)}});
addEventListener('keydown',e=>{const k=e.key.toLowerCase();if(e.target.id=='nm')return;KY[k]=1;if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(k)&&G&&G.state=='play')e.preventDefault();if((k=='p'||k=='escape')&&G)pause()});
addEventListener('keyup',e=>KY[e.key.toLowerCase()]=0);
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveRun()});addEventListener('pagehide',saveRun);addEventListener('beforeunload',saveRun);
addEventListener('blur',()=>{for(const k in KY)KY[k]=0;if(G&&G.state=='play'&&S.fp)pause()});
document.addEventListener('pointerdown',()=>{if(G&&G.state=='pause'&&performance.now()-G.pt>350)pause()});
let tp=null;gc.addEventListener('pointerdown',e=>{tp={x:e.clientX,y:e.clientY};try{gc.setPointerCapture(e.pointerId)}catch(x){}});
gc.addEventListener('pointermove',e=>{if(!tp||!G||G.state!='play')return;const k=240/gc.clientWidth;G.p.x=cl(G.p.x+(e.clientX-tp.x)*k*1.3,10,230);G.p.y=cl(G.p.y+(e.clientY-tp.y)*k*1.3,34,346);tp={x:e.clientX,y:e.clientY}});
['pointerup','pointercancel'].forEach(n=>gc.addEventListener(n,()=>tp=null));
/* ===== how to play ===== */
(()=>{const h=$('#hw');const row=(c,t)=>{const d=document.createElement('div');d.className='hr';d.appendChild(c);const s=document.createElement('span');s.innerHTML=t;d.appendChild(s);h.appendChild(d)};
 row(mk(R.pl0,3),'MOVER: teclas W A S D (ou arraste na tela). Os tiros saem automaticamente.');
 row(mk(R.co,2),'ALIENS: comum (lento), veloz (zigue-zague), disco (atira) e blindado (resiste). Destrua-os e fuja dos tiros vermelhos.');
 IT.forEach(t=>row(ICN[t],`<b style="color:#09D8C7">${NM[t]}</b>: ${DS[t]}.`));
 row(mk(R.b0,1),'ONDAS: cada onda traz mais inimigos. Cada planeta tem 5 fases e termina com 1 CHEFÃO. Depois dele, você viaja ao próximo planeta.');
 row(mk(R.st,3),'PONTOS: aliens, chefões, ondas completas e itens. Você tem 3 vidas e fica invulnerável por um instante após ser atingido.')})();
/* ===== loop ===== */
const SHIPS=[['NAVE ORIGINAL',0],['NAVE ROSA',200],['NAVE REDONDA',300],['NAVE TRIANGULAR AMARELA',400],['NAVE ALIENÍGENA',600],['NAVE CARRO',350],['NAVE GATO',600],['NAVE BOLSA',400],['NAVE PIRULITO',450],['NAVE GALINHA',800],['NAVE CINZA',250],['NAVE GUAXINIM',800]];
const PALS=[['PINK GALAXY',['#FF5FA8','#FFB3D5','#E0189B','#7A1038','#FFEAF3']],['PURPLE NEBULA',['#B57EDC','#7B2CBF','#9D4EDD','#3C096C','#E6D5F5']],['TOXIC GARDEN',['#B6FF1A','#2ECC40','#0B9E6B','#0B4F2A','#A8F5B0']],['AZUL',['#2F80ED','#1B4F9C','#8EC5FF','#0B2A66','#CFE8FF']],['AMARELO',['#FFD23F','#C99A00','#FFF0A0','#7A5A00','#FFFBE0']],['LARANJA',['#FF8C1A','#C25E00','#FFC27A','#7A3500','#FFE6C7']],['VERMELHA',['#E02424','#9B1111','#FF8A8A','#5A0808','#FFD6D6']]];
let tab=0,msg='',PV=[],pf=0;
function cv(src,sc){const c=document.createElement('canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);c.style.width=src.width*sc+'px';c.style.height=src.height*sc+'px';return c}
function renderShop(){const L=$('#sl');L.innerHTML='';PV=[];const sc=$('#sc');sc.innerHTML='';sc.appendChild(cv(SPR.mo,1));sc.append('MOEDAS: '+SH.c);$('#sm').textContent=msg;
 $$('[data-tab]').forEach(b=>b.style.color=+b.dataset.tab==tab?'#09D8C7':K.f);
 const items=tab?[[-1,'CORES ORIGINAIS',0],...PALS.map((p,i)=>[i,p[0],200])]:SHIPS.map((x,i)=>[i,x[0],x[1]]);
 items.forEach(([id,name,pr])=>{const own=tab?(id<0||SH.pals.includes(id)):SH.ships.includes(id),eq=tab?SH.pal==id:SH.ship==id;
  const d=document.createElement('div');d.className='fp';d.style.borderColor=eq?'#09D8C7':'#17364F';const c=document.createElement('canvas');c.width=c.height=64;c.style.cssText='width:64px;height:64px';const x=c.getContext('2d');x.imageSmoothingEnabled=false;
  if(!tab){PV.push({c,id});x.drawImage(SPR['s'+id+'_0'],14,10)}else{const S0=id<0?SPR:PS[id][0];x.drawImage(S0.co,2,4);x.drawImage(S0.ve,24,4);x.drawImage(S0.bl,2,34);x.drawImage(S0.di,20,38)}
  d.appendChild(c);const q=document.createElement('div');const sw2=tab&&id>=0?'<br>'+PALS[id][1].map(k=>`<i style="display:inline-block;width:10px;height:10px;background:${k}"></i>`).join(''):'';
  q.innerHTML=`<b>${name}</b>${sw2}<br>${own?(eq?'EQUIPADO':'ADQUIRIDO'):pr+' MOEDAS'}<br><button class="btn sm" data-buy="${id}">${eq?((tab?id>=0:id>0)?'DESEQUIPAR':'EQUIPADO'):own?'EQUIPAR':'COMPRAR'}</button>`;d.appendChild(q);L.appendChild(d)})}
function shopAct(id,b){const own=tab?(id<0||SH.pals.includes(id)):SH.ships.includes(id);
 if(own){const e0=tab?SH.pal==id:SH.ship==id;if(tab)SH.pal=e0?-1:id;else SH.ship=e0?0:id;sv();msg='';sfx(700,.08);return renderShop()}
 const pr=tab?200:SHIPS[id][1];
 if(SH.c<pr){msg='MOEDAS INSUFICIENTES! Faltam '+(pr-SH.c);sfx(150,.2,'sawtooth');return renderShop()}
 if(!b.dataset.c){msg='';renderShop();const nb=$(`[data-buy="${id}"]`);nb.dataset.c=1;nb.textContent='CONFIRMAR?';$('#sm').textContent='Toque de novo para confirmar a compra';setTimeout(()=>{if(nb.isConnected&&nb.dataset.c)renderShop()},3000);return}
 SH.c-=pr;if(tab){SH.pals.push(id);SH.pal=id}else{SH.ships.push(id);SH.ship=id}sv();msg='COMPRA REALIZADA!';sfx(1000,.3,'square',.2,400);renderShop()}
setInterval(()=>{pf^=1;PV.forEach(p=>{if(p.c.isConnected){const x=p.c.getContext('2d');x.clearRect(0,0,64,64);x.drawImage(SPR['s'+p.id+'_'+pf],14,10)}})},250);
$('#cf').appendChild(mk(R.st,4));
function buildFree(){const f=$('#fl');f.innerHTML='';PL.forEach((P,i)=>{const d=document.createElement('div');d.className='fp';d.style.borderColor=P[1];const c=document.createElement('canvas');c.width=c.height=64;planet(c.getContext('2d'),i,32,32,i==5?17:24);d.appendChild(c);const q=document.createElement('div');q.innerHTML=`<b style="color:${P[1]}">${P[0].toUpperCase()}</b><br>FASES ${i*5+1}-${i*5+10}<br>CHEFÃO: ${BN[i]}<br><select id="fs${i}">${[...Array(5)].map((_,n)=>`<option value="${i*5+n+1}">FASE ${i*5+n+1}</option>`).join('')}</select> <button class="btn sm" data-free="${i}">INICIAR</button>`;d.appendChild(q);f.appendChild(d)})}buildFree();
let last=0,pv='';
function loop(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;drawBg(G&&(G.state=='pause'||G.state=='confirm')?0:dt);if(G){if(G.state=='play'){upd(dt);if((sat+=dt)>8){sat=0;saveRun()}}draw()}const v=G&&G.state=='play'?'block':'none';if(v!=pv){pbn.style.display=v;$('#tb').style.display=v;pv=v}requestAnimationFrame(loop)}
rs();setUI();applyTheme();$('#mc').style.display=getRun()?'':'none';$('#cn').textContent='MOEDAS: '+SH.c;requestAnimationFrame(loop);
})();
