// ---- engineering heat model: radiators (EN 442), enclosure (stack effect), room heat load (DIN EN 12831, simplified) ----
// Radiator outputs per 1 m length at 75/65/20 °C (Purmo Plan Compact / Compact catalogue values; types 10 and 20 derived).
const RADT={H:[30,40,50,60,90],
  '10':[330,415,500,580,800],'11':[529,680,823,961,1348],'20':[640,790,935,1080,1480],'21':[761,937,1113,1288,1766],
  '22':[937,1190,1444,1676,2302],'33':[1314,1655,1996,2309,3172]};
const RADN={'10':1.28,'11':1.30,'20':1.30,'21':1.29,'22':1.31,'33':1.32};
const RADD={'10':6.1,'11':6.3,'20':7.2,'21':7.8,'22':10.0,'33':15.5};                  // typical depth cm (Kermi/Purmo)
const RATING={'75':[75,65,20],'70':[70,55,20],'55':[55,45,20],'45':[45,35,20]};
const SRC={pc35:[35,30],pc45:[45,35],pc50:[50,40],pc55:[55,45],k70:[70,55],k75:[75,65]};
const ROOMT={kuchnia:[20,.7],salon:[20,.5],sypialnia:[20,.5],lazienka:[24,.7],biuro:[20,.5],korytarz:[18,.5]};      // EN 442 exponent n
const RADR={'10':.50,'11':.35,'20':.36,'21':.30,'22':.25,'33':.20};             // radiant share of output
const WALLM={vz:{l:.81},hlz:{l:.50},ks:{l:.99},nat:{l:2.3},bet:{l:2.1},pb:{l:.21},holz:{l:.13}};
const UWIN={e1:5.0,kast:2.6,alt2:2.8,v2:1.3,v3:.8};
const BELOW={heated:0,cellar:.5,ground:.45,outside:1};
const ABOVE={heated:0,attic:.8,roof:1};
const LM=(tf,tr,ti)=>{const a=tf-ti,b=tr-ti;if(b<=.1||a<=.1)return 0;return Math.abs(a-b)<1e-3?a:(a-b)/Math.log(a/b);};
const DTN=LM(75,65,20);
P.th={get Tf(){return PRJ.building.Tf},get Tr(){return PRJ.building.Tr},get Te(){return PRJ.building.Te},get Ti(){return (CUR.room||room()).Ti},set Ti(v){},rad:{}};
function radTab(type,h){const T=RADT[type]||RADT['22'],H=RADT.H;if(h<=H[0])return T[0]*h/H[0];if(h>=H[4])return T[4]*h/H[4];
  for(let i=0;i<4;i++)if(h<=H[i+1])return T[i]+(T[i+1]-T[i])*(h-H[i])/(H[i+1]-H[i]);}
function radInfo(key){const r=P.th.rad[key],W=COV[key].W,L=radLen(W,key),Hr=+r.H||DIM.rad,type=RADT[r.type]?r.type:'22',n=+r.n||RADN[type];
  const auto=radTab(type,Hr)*L/100,rt=RATING[r.at]||RATING['75'],conv=Math.pow(LM(rt[0],rt[1],rt[2])/DTN,n),Qn=+r.Qn>0?+r.Qn/conv:auto;
  const d=+r.d||RADD[type],gap=r.gap==null||r.gap===''?4:+r.gap,front=DIM.depth-1.8-gap-d;
  return {L,Hr,type,Qn,auto,n,rs:RADR[type],on:r.on!==false,d,gap,front};}
function uLayer(d,l){return d>0?d/100/l:0;}
function Uwall(dcm){const B=PRJ.building,lam=+B.lam||WALLM[B.wallMat].l;return 1/(.13+uLayer(1.5,.7)+uLayer(dcm,lam)+uLayer(2,.87)+uLayer(+B.insD||0,+B.insL||.035)+.04);}
// room heat load (DIN EN 12831 simplified) from the building map
function roomLoad(r){r=r||room();const B=PRJ.building,dT=r.Ti-B.Te,hg=r.h/100,ubr=+B.ubr||0,Uw=+r.Uw||+B.Uw||UWIN[r.win||B.win]||2.8,Ud=+B.doorU||2;
  let Aop=0,Aw=0,Ad=0,An=0,Ag=0;const walls=[];
  for(let i=0;i<r.walls.length;i++){const L=wallLen(r,i),ex=wallExt(r,i),f=L?ex/L:0,w=r.walls[i];
    const aw=w.items.filter(x=>x.t==='win').reduce((s,x)=>s+x.w*(x.top-x.bot),0)/1e4*f,ad=w.items.filter(x=>x.t==='door').reduce((s,x)=>s+x.w*(x.h||210),0)/1e4*f,an=w.items.filter(x=>x.t==='cov').reduce((s,x)=>s+x.w*w.sill,0)/1e4*f,ag=ex/100*hg;
    Ag+=ag;Aw+=aw;Ad+=ad;An+=an;Aop+=Math.max(0,ag-aw-ad-an);walls.push({i,L,ex});}
  const Uo=Uwall(+B.wallD||51),Un=Uwall(+B.nicheD||+B.wallD||51),Af=roomArea(r)/1e4,V=Af*hg,lvl=floorIdx(r.floor),last=PRJ.floors.length-1;
  const below=lvl===0?Math.max(0,Af-(0)):0,belowA=lvl===0?Af:Math.max(0,Af-(overlapArea(r,lvl-1)||0)/1e4),aboveA=lvl===last?Af:Math.max(0,Af-(overlapArea(r,lvl+1)||0)/1e4);
  const bB=lvl===0?(BELOW[B.ground]||0):0,bA=lvl===last?(ABOVE[B.top]||0):0;
  const rows={wall:(Uo+ubr)*Aop*dT,niche:(Un+ubr)*An*dT,win:(Uw+ubr)*Aw*dT,door:(Ud+ubr)*Ad*dT,floor:(+B.Ufl||0)*(lvl===0?Af:0)*bB*dT,ceil:(+B.Uce||0)*(lvl===last?Af:0)*bA*dT,
    stair:(+r.Ust||0)*(+r.stair||0)*Math.max(0,r.Ti-(+r.stairT)),vent:.34*(+r.n||0)*V*dT,reheat:(+r.reheat||0)*Af};
  const tot=Object.values(rows).reduce((a,b)=>a+b,0);
  return {rows,tot,Uo,Un,Uw,Aw,Ad,Aop,An,Af,V,hg,dT,wpm2:Af?tot/Af:0,Ag,walls};}
function thermoK(style,key,phi,Tf,Tr){const t=P.th;Tf=Tf??t.Tf;Tr=Tr??t.Tr;const Ti=t.Ti,ri=radInfo(key),g=geom(style,key),W=g.W;
  const dTl=LM(Tf,Tr,Ti),Qop=dTl>0?ri.Qn*Math.pow(dTl/DTN,ri.n):0,QopF=Qop*(P.fans?1.1:1);
  const Afront=g.n*g.fw*g.FH*phi,phiF=Afront/(W*SU);
  const o=OUTS[P.sillVent],aSill=outArea(W,key)*(o.cd||0),aBand=P.vent?(W-14)*2.8*.65:0,aInl=inArea(W)*(INS[P.inlet].cd||0),aF=.35*Afront*.6;
  const aIn=(aInl+aF)/1e4,aOut=(aSill+aBand+aF)/1e4;
  const aCh=Math.max(.3,ri.front)+ri.gap*.8+ri.d*.45,aC=aCh*ri.L*.8/1e4,K=Math.sqrt(1/Math.max(1e-6,aIn)**2+1/Math.max(1e-6,aOut)**2+1/Math.max(1e-6,aC)**2),gap=Math.max(0,SU-(DIM.radB+ri.Hr)),hst=Math.max(.1,(ri.Hr*.5+gap)/100),T=273.15+Ti,rho=353/T,cp=1006,Vf=P.fans?.03:0;
  const V=dT=>Math.sqrt(2*9.81*hst*dT/T)/K+Vf;
  const Qc=dT=>dTl>0?QopF*(1-ri.rs)*Math.pow(Math.max(0,dTl-.35*Math.max(0,dT-6))/dTl,ri.n):0;
  let lo=.01,hi=99;for(let i=0;i<60;i++){const m=(lo+hi)/2;if(rho*cp*V(m)*m>Qc(m))hi=m;else lo=m;}
  const dT=(lo+hi)/2,qc=Qc(dT),qr=QopF*ri.rs*(phiF+.8*(1-phiF));
  // extra loss through the (niche) wall behind the radiator, relative to room temperature
  const R=PRJ.building,Ub0=Uwall(+R.nicheD||+R.wallD||51),Ab=ri.L*ri.Hr/1e4,Ubf=1/(1/Ub0+(P.refl?.25:0));
  const lossBare=Ub0*Ab*.5*dTl,lossCov=Ubf*Ab*((P.refl?.25:.5)*dTl+.5*dT);
  const Q=Math.max(0,qc+qr-lossCov),Qbare=Math.max(1,Qop-lossBare),dTw=Math.max(.5,Tf-Tr);
  return {key,on:ri.on,Qn0:ri.Qn,Qn75:ri.Qn,Qop,Qbare,Q,ratio:Q/Qbare,V:V(dT)*3600,dT,aIn:aIn*1e4,aOut:aOut*1e4,sillCm2:outArea(W,key),inCm2:inArea(W),
    bott:aIn<aOut?'in':'out',lph:Q*3600/(4186*dTw),loss:lossCov,dTl,ri};}
// one room: every cover on every wall + room balance; phiFn(roomId,wi,key) → open share
function roomCalc(r,phiFn,style0){r=r||room();const B=PRJ.building,res=[];
  const run=(Tf,Tr)=>{let Q=0,Qb=0;const out=[];for(let wi=0;wi<r.walls.length;wi++){if(!r.walls[wi].items.some(x=>x.t==='cov'))continue;
    withWall(r,wi,()=>{for(const k in COV){const m=thermoK(styleOf(k),k,phiFn(r.id,wi,k),Tf,Tr);m.wi=wi;m.k=k;out.push(m);if(m.on){Q+=m.Q;Qb+=m.Qbare;}}});}return {Q,Qb,out};};
  const base=run(B.Tf,B.Tr),load=roomLoad(r),spread=Math.max(1,B.Tf-B.Tr);
  let need=null;if(load.tot>0&&base.Q>0){let lo=r.Ti+spread+.5,hi=110;if(run(hi,hi-spread).Q>=load.tot){for(let i=0;i<30;i++){const m=(lo+hi)/2;if(run(m,m-spread).Q>=load.tot)hi=m;else lo=m;}need=hi;}}
  return {list:base.out,Q:base.Q,Qb:base.Qb,ratio:base.Qb?base.Q/base.Qb:0,load,cover:load.tot?base.Q/load.tot:0,need,valid:B.Tr>r.Ti+.5&&B.Tf>B.Tr};}
function buildingCalc(phiFn){let Q=0,L=0;const rows=PRJ.rooms.map(r=>{const c=roomCalc(r,phiFn);Q+=c.Q;L+=c.load.tot;return {r,c};});return {rows,Q,L,cover:L?Q/L:0};}
