// ---- project model: building → floors → rooms → 4 walls → windows / doors / covers; adapter onto the drawing engine ----
const RAD_DEF=()=>({on:true,L:null,H:null,type:'22',Qn:null,at:'75',d:null,gap:4,n:null});
const GAP_DEF=()=>({mode:'full',sup:'kon',sock:0,th:1.8});
let PRJ=null,CUR={room:null,wi:0,rad:{},gaps:[],wins:[],doors:[],fires:[],runs:[]};
const uid=()=>Math.random().toString(36).slice(2,8);
function defaultRoom(over){const r=Object.assign({id:'r'+uid(),name:'Kuchnia',type:'kuchnia',floor:null,x:0,y:0,w:570,d:500,h:320,Ti:20,n:.7,style:'kamyki',styleOv:{},
  pts:null,ext:['auto','auto','auto','auto'],stair:0,stairT:12,Ust:1.6,reheat:0,win:null,Uw:null,walls:[0,1,2,3].map(()=>({sill:58,depth:21,rad:50,radB:6,items:[]}))},over||{});return normRoom(r);}
function defaultProject(){const f={id:'f'+uid(),name:'Parter',h:320};
  const r=defaultRoom({floor:f.id,ext:['auto','int','int','int']});const w=r.walls[0];
  const cov=[[30,160],[250,120],[432,96]];
  cov.forEach(([x,ww],i)=>{w.items.push({t:'win',id:'w'+uid(),x:x+10,w:ww-20,bot:62,top:255});w.items.push({t:'cov',id:'c'+uid(),x,w:ww,rad:RAD_DEF(),gap:Object.assign(GAP_DEF(),{sock:i===1?2:0})});});
  return {v:3,name:'',building:{name:'Pałac',src:'pc45',Tf:45,Tr:35,Te:-12,wallMat:'vz',lam:null,wallD:64,nicheD:null,insD:0,insL:.035,ubr:.1,win:'kast',Uw:null,ground:'cellar',Ufl:1.0,top:'heated',Uce:.9,doorU:2.0},
    floors:[f],rooms:[r],act:{room:r.id,wi:0,cov:null,gap:0}};}
// migrate the single-room format (v1/v2) into a project
function migrateOld(st){const p=defaultProject(),r=p.rooms[0],w=r.walls[0],d=st.dims||{};w.items=[];
  const sill=+d.sill||58,A=+d.A||160,B=+d.B||120,C=+d.C||96,g1=d.g1!=null?+d.g1:60,g2=d.g2!=null?+d.g2:62;
  Object.assign(w,{sill,depth:+d.depth||21,rad:+d.rad||50,radB:d.radB!=null?+d.radB:6});r.h=+d.ceil||320;
  const th=st.th||{},R=th.room||{};let x=30;
  [['A',A],['B',B],['C',C]].forEach(([k,ww],i)=>{const rad=Object.assign(RAD_DEF(),(th.rad&&th.rad[k])||{});const wn=R['win'+k]!=null&&R['win'+k]!==''?+R['win'+k]:ww-20;
    w.items.push({t:'win',id:'w'+uid(),x:x+(ww-wn)/2,w:wn,bot:sill+4,top:+d.winTop||255});w.items.push({t:'cov',id:'c'+uid(),x,w:ww,rad,gap:Object.assign(GAP_DEF(),{sock:i===1?2:0})});x+=ww+(i===0?g1:i===1?g2:0);});
  r.w=x+42;if(R.len)r.w=+R.len*100;if(R.dep)r.d=+R.dep*100;if(R.hgt)r.h=+R.hgt;r.pts=rectPts(0,0,r.w,r.d);normRoom(r);if(st.style)r.style=st.style;
  if(R.type)r.type=R.type;if(th.Ti)r.Ti=+th.Ti;if(R.n!=null)r.n=+R.n;
  const b=p.building;for(const k of['src','Tf','Tr','Te'])if(th[k]!=null)b[k]=th[k];for(const k of['wallMat','lam','wallD','nicheD','insD','insL','ubr','win','Uw'])if(R[k]!=null)b[k]=R[k];
  if(R.below)b.ground=R.below;if(R.above)b.top=R.above;return p;}
const room=id=>PRJ.rooms.find(r=>r.id===(id||PRJ.act.room))||PRJ.rooms[0];
const floorOf=r=>PRJ.floors.find(f=>f.id===r.floor)||PRJ.floors[0];
const floorIdx=fid=>Math.max(0,PRJ.floors.findIndex(f=>f.id===fid));
// ---- polygon rooms: r.pts = corners in plan cm, clockwise on screen; wall i runs pts[i] → pts[i+1] ----
function rectPts(x,y,w,d){return [[x,y],[x+w,y],[x+w,y+d],[x,y+d]];}
function polyArea(P){let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1];}return a/2;}
function normRoom(r){if(!Array.isArray(r.pts)||r.pts.length<3)r.pts=rectPts(+r.x||0,+r.y||0,+r.w||500,+r.d||450);
  if(polyArea(r.pts)<0){r.pts.reverse();}
  while(r.walls.length<r.pts.length)r.walls.push({sill:58,depth:21,rad:50,radB:6,items:[]});if(r.walls.length>r.pts.length)r.walls.length=r.pts.length;
  while(r.ext.length<r.pts.length)r.ext.push('auto');if(r.ext.length>r.pts.length)r.ext.length=r.pts.length;
  const xs=r.pts.map(p=>p[0]),ys=r.pts.map(p=>p[1]);r.x=Math.min(...xs);r.y=Math.min(...ys);r.w=Math.max(...xs)-r.x;r.d=Math.max(...ys)-r.y;return r;}
const isRect=r=>r.pts.length===4&&r.pts.every((p,i)=>{const q=r.pts[(i+1)%4];return Math.abs(p[0]-q[0])<.5||Math.abs(p[1]-q[1])<.5;});
const wallLen=(r,i)=>{const p=r.pts[i],q=r.pts[(i+1)%r.pts.length];return Math.hypot(q[0]-p[0],q[1]-p[1]);};
function wallDir(r,i){const p=r.pts[i],q=r.pts[(i+1)%r.pts.length],L=Math.hypot(q[0]-p[0],q[1]-p[1])||1;return [(q[0]-p[0])/L,(q[1]-p[1])/L];}
const wallNrm=(r,i)=>{const [dx,dy]=wallDir(r,i);return [-dy,dx];}; // pointing into the room
const roomArea=r=>Math.abs(polyArea(r.pts));
function inPoly(x,y,P){let c=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])c=!c;}return c;}
function setRect(r,w,d){if(!isRect(r))return;const x=r.x,y=r.y;r.pts=rectPts(x,y,w,d);normRoom(r);}
// change one wall's length; points up to the next opposite wall move with it, so right angles stay right
function setWallLen(r,i,L){const n=r.pts.length,[dx,dy]=wallDir(r,i),dl=L-wallLen(r,i);if(Math.abs(dl)<.01)return;
  let k=-1;for(let s=1;s<n;s++){const j=(i+s)%n,[ex,ey]=wallDir(r,j);if(ex*dx+ey*dy<-.99){k=j;break;}}
  const end=k<0?n-1:k;for(let s=1;;s++){const j=(i+s)%n;r.pts[j]=[r.pts[j][0]+dx*dl,r.pts[j][1]+dy*dl];if(j===end||s>=n-1)break;}
  r.pts=r.pts.map(p=>[Math.round(p[0]*10)/10,Math.round(p[1]*10)/10]);normRoom(r);}

const WALLN={pl:['górna','prawa','dolna','lewa'],de:['oben','rechts','unten','links']};
function wallCovers(w){return w.items.filter(i=>i.t==='cov').sort((a,b)=>a.x-b.x);}
function coverLetters(w){wallCovers(w).forEach((c,i)=>c.k=String.fromCharCode(65+i));}
// put the engine onto one wall of one room
function applyWall(r,wi,silent){r=r||room();wi=Math.max(0,Math.min(wi??PRJ.act.wi,r.walls.length-1));if(!silent)PRJ.act.wi=wi;const w=r.walls[wi];coverLetters(w);
  DIM.sill=w.sill;DIM.rad=w.rad;DIM.radB=w.radB;DIM.depth=w.depth;DIM.ceil=r.h;
  const wins=w.items.filter(i=>i.t==='win').sort((a,b)=>a.x-b.x),doors=w.items.filter(i=>i.t==='door');
  DIM.winTop=wins.length?Math.max(...wins.map(x=>x.top)):Math.min(r.h-40,255);
  SU=DIM.sill;H=DIM.sill-5;WALL=wallLen(r,wi);
  for(const k in COV)delete COV[k];const cs=wallCovers(w),rad={};
  for(const c of cs){const above=wins.find(x=>x.x<c.x+c.w&&x.x+x.w>c.x);COV[c.k]={W:c.w,x:c.x,win:above?above.w:Math.max(40,c.w-20),id:c.id};rad[c.k]=c.rad;}
  const gaps=[];for(let i=0;i<cs.length-1;i++){const a=cs[i],b=cs[i+1];if(!a.gap)a.gap=GAP_DEF();gaps.push({a:a.k,b:b.k,xa:a.x+a.w,xb:b.x,g:a.gap});}
  const runs=[];let cur=null;cs.forEach((c,i)=>{if(!cur){cur={x0:c.x,x1:c.x+c.w,keys:[c.k]};runs.push(cur)}else{cur.x1=c.x+c.w;cur.keys.push(c.k)}if(i<cs.length-1&&gaps[i].g.mode==='sep')cur=null;});
  CUR={room:r,wi,rad,gaps,wins,doors,fires:w.items.filter(i=>i.t==='fire'),runs};
  if(P.th){P.th.rad=rad;P.th.Ti=r.Ti;}
  if(!silent&&!COV[PRJ.act.cov])PRJ.act.cov=cs.length?cs[Math.min(1,cs.length-1)].k:null;}
function withWall(r,wi,fn){const pr=room(),pw=PRJ.act.wi;applyWall(r,wi,true);try{return fn()}finally{applyWall(pr,pw,true);}}
function covObj(k){return CUR.room&&wallCovers(CUR.room.walls[CUR.wi]).find(c=>c.k===k);}
const styleOf=k=>{const c=covObj(k),r=CUR.room||room();return (c&&r.styleOv&&r.styleOv[c.id])||r.style;};
// ---- plan geometry: wall segments in plan coordinates and exterior detection ----
function wallSeg(r,i){const p=r.pts[i],q=r.pts[(i+1)%r.pts.length];return [p[0],p[1],q[0],q[1]];}
const NEAR=70; // cm: rooms closer than this across a wall are neighbours (thick palace walls)
function wallShared(r,i){const [ax,ay]=r.pts[i],[ux,uy]=wallDir(r,i),[nx,ny]=wallNrm(r,i),L=wallLen(r,i),iv=[];
  for(const o of PRJ.rooms){if(o===r||o.floor!==r.floor)continue;
    for(let j=0;j<o.pts.length;j++){const [vx,vy]=wallDir(o,j);if(vx*ux+vy*uy>-.99)continue;const [bx,by,cx,cy]=wallSeg(o,j);
      const dist=-((bx-ax)*nx+(by-ay)*ny);if(dist<-2||dist>NEAR)continue;
      const t1=(bx-ax)*ux+(by-ay)*uy,t2=(cx-ax)*ux+(cy-ay)*uy,b0=Math.max(0,Math.min(t1,t2)),b1=Math.min(L,Math.max(t1,t2));if(b1-b0>1)iv.push([b0,b1]);}}
  iv.sort((p,q)=>p[0]-q[0]);let s=0,e=-1e9;for(const [p,q] of iv){if(p>e){s+=q-p;e=q}else if(q>e){s+=q-e;e=q}}return Math.min(L,s);}
function wallExt(r,i){const o=r.ext[i],L=wallLen(r,i);if(o==='ext')return L;if(o==='int')return 0;return Math.max(0,L-wallShared(r,i));}
function overlapArea(r,lvl){const f=PRJ.floors[lvl];if(!f)return null;const os=PRJ.rooms.filter(o=>o.floor===f.id);if(!os.length)return 0;
  const st=Math.max(10,Math.sqrt(roomArea(r))/28);let a=0,n=0;for(let x=r.x+st/2;x<r.x+r.w;x+=st)for(let y=r.y+st/2;y<r.y+r.d;y+=st){if(!inPoly(x,y,r.pts))continue;n++;if(os.some(o=>inPoly(x,y,o.pts)))a++;}
  return n?a/n*roomArea(r):0;}
function moveRoom(r,dx,dy){r.pts=r.pts.map(p=>[p[0]+dx,p[1]+dy]);normRoom(r);}
function snapRoom(r,dx,dy,tol){const xs=[],ys=[];for(const o of PRJ.rooms){if(o===r||o.floor!==r.floor)continue;for(const p of o.pts){xs.push(p[0]);ys.push(p[1]);}}
  let bx=dx,by=dy,ex=tol,ey=tol;for(const p of r.pts){const px=p[0]+dx,py=p[1]+dy;for(const v of xs){const d=Math.abs(v-px);if(d<ex){ex=d;bx=dx+(v-px)}}for(const v of ys){const d=Math.abs(v-py);if(d<ey){ey=d;by=dy+(v-py)}}}
  return [Math.round(bx),Math.round(by)];}
function addPolyRoom(fid,pts,name){const f=PRJ.floors.find(x=>x.id===fid)||PRJ.floors[0];const r=defaultRoom({floor:f.id,name:name||((P.lang==='de'?'Raum ':'Pokój ')+(PRJ.rooms.length+1)),type:'salon',Ti:20,n:.5,h:f.h,style:room().style,pts:pts.map(p=>[p[0],p[1]]),walls:[],ext:[]});normRoom(r);PRJ.rooms.push(r);return r;}
function addRoom(fid){const f=PRJ.floors.find(x=>x.id===fid)||PRJ.floors[0],on=PRJ.rooms.filter(r=>r.floor===f.id);let x=0,y=0;if(on.length){const m=on.reduce((a,b)=>a.x+a.w>b.x+b.w?a:b);x=m.x+m.w;y=m.y;}
  return addPolyRoom(f.id,rectPts(x,y,500,450));}
function evenWindows(r,wi){const w=r.walls[wi],wins=w.items.filter(i=>i.t==='win').sort((a,b)=>a.x-b.x),L=wallLen(r,wi);if(!wins.length)return;const tot=wins.reduce((s,x)=>s+x.w,0),g=(L-tot)/(wins.length+1);let x=g;for(const v of wins){v.x=Math.round(x);x+=v.w+g;}}
function coversUnderWindows(r,wi){const w=r.walls[wi],wins=w.items.filter(i=>i.t==='win').sort((a,b)=>a.x-b.x),old=wallCovers(w);w.items=w.items.filter(i=>i.t!=='cov');const L=wallLen(r,wi);
  wins.forEach((v,i)=>{const o=old[i],cw=Math.round(v.w+20);w.items.push({t:'cov',id:o?o.id:'c'+uid(),x:Math.max(0,Math.min(L-cw,Math.round(v.x-10))),w:cw,rad:o?o.rad:RAD_DEF(),gap:o&&o.gap?o.gap:GAP_DEF()});});}
