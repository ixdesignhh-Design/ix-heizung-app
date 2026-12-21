// ---- 3D close-up without libraries: real depth from 1 mm layers (CSS 3D) ----
const V3={ctx:null};
function profOff(frez,t){ // extra opening (mm) of the frame hole at depth t mm from the front face
  if(frez==='faza')return t<6?6-t:0;
  if(frez==='wal')return t<6?6-Math.sqrt(36-(6-t)*(6-t)):0;
  if(frez==='klasyk')return t<3?9+(3-Math.sqrt(9-(3-t)*(3-t))):t<7?7-t:0;
  return 0;}
function shade(hex,f){if(!hex||hex[0]!=='#')return hex;const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return `rgb(${Math.round(r*f)},${Math.round(g*f)},${Math.round(b*f)})`;}
async function plateImage(style,id,fl,fw,fh,mar,pc,color){
  const svg=plateSVG(style,id,fl,fw,fh,mar,pc),W=Math.round((fw+2*mar)*pc),Hh=Math.round((fh+2*mar)*pc),img=await rasterize(svg,W,Hh);
  const c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d'),d=img.data,o=x.createImageData(W,Hh),n=parseInt(color.slice(1),16);
  for(let i=0;i<d.length;i+=4){const a=255-d[i];o.data[i]=n>>16;o.data[i+1]=n>>8&255;o.data[i+2]=n&255;o.data[i+3]=a;}
  x.putImageData(o,0,0);return c.toDataURL('image/png');}
async function build3(el,state){
  if(V3.ctx)V3.ctx.dispose();
  const KK=AK();if(!KK){el.innerHTML=noCov();return;}state.style=styleOf(KK);const g=geom(state.style,KK),S=g.S,W=g.W,FH=g.FH,fw=g.fw,Dp=DIM.depth;   // cm
  const Wv=el.clientWidth||900,Hv=el.clientHeight||560,k=Math.min(Wv*.78/W,Hv*.72/SU);
  const mm=k/10,col=state.wood?'#c39668':state.colors.p,fcol=state.wood?'#b98a5a':state.colors.c,dim=state.led?.42:1;
  const PW=W*k,PH=SU*k,Y=h=>(SU-h)*k;   // y in px from the top edge (sill underside)
  el.innerHTML=`<div class="v3s" style="position:absolute;inset:0;user-select:none;-webkit-user-select:none;perspective:${Math.round(Math.max(PW,PH)*2.4)}px;overflow:hidden;background:${state.led?'#141821':'radial-gradient(ellipse at 50% 40%,#f6f1e8,#e2d9cb)'}"><div class="rig" style="position:absolute;left:50%;top:50%;width:${PW}px;height:${PH}px;margin:${-PH/2}px 0 0 ${-PW/2}px;transform-style:preserve-3d"></div></div>`;
  const rig=el.querySelector('.rig'),parts=[];
  const lay=(html,z,extra='',box='inset:0')=>parts.push(`<div style="position:absolute;${box};pointer-events:none;transform:translateZ(${z.toFixed(2)}px);${extra}">${html}</div>`);
  // wall behind and radiator
  lay('',-Dp*k,`background:${state.led?'#10131b':'linear-gradient(#8f877c,#a39a8e 40%,#8f877c)'}`,`left:0;top:0;width:${PW}px;height:${PH}px`);
  const rw=W-2*S-4,rt=Y(DIM.radB+DIM.rad),rh=DIM.rad*k;
  const fins=state.led?`background:radial-gradient(ellipse at 50% 50%,${state.ledColor},${shade(state.ledColor,.5)} 85%)`:`background:repeating-linear-gradient(90deg,#8a8379 0 ${.45*k}px,#b3aca0 ${.45*k}px ${.9*k}px,#c9c2b6 ${.9*k}px ${1.0*k}px,#8a8379 ${1.0*k}px ${1.6*k}px)`;
  lay('',-(Dp-4)*k,fins+';box-shadow:inset 0 0 40px rgba(0,0,0,.35)',`left:${(W-rw)/2*k}px;top:${rt}px;width:${rw*k}px;height:${rh}px`);
  // plates (6 mm) for every field
  const cache={};
  for(let j=0;j<g.n;j++){const [id,fl]=g.fields[j],key=id+'|'+fl;
    if(!cache[key])cache[key]=await plateImage(state.style,id,fl,fw,FH,1,Math.max(6,Math.min(20,k*1.4)),col);
    const fx=(S+j*(fw+g.M))*k,fy=Y(PLH+S+FH);
    for(let t=6;t>=0;t--){const f=(t===0?1:.72+.03*(6-t))*dim;lay(`<img src="${cache[key]}" alt="" draggable="false" style="position:absolute;left:${fx-k}px;top:${fy-k}px;width:${(fw+2)*k}px;height:${(FH+2)*k}px;filter:brightness(${f})">`,-(t+.5)*mm);}}
  // front board 18 mm with router profile around every field, vent slot and plinth arch
  for(let t=18;t>=0;t--){const off=profOff(state.frez,t)*k/10;let d=`M0 0H${PW}V${PH}H0Z`;
    for(let j=0;j<g.n;j++){const x=(S+j*(fw+g.M))*k-off,y=Y(PLH+S+FH)-off,w=fw*k+2*off,h=FH*k+2*off;d+=`M${x} ${y}v${h}h${w}v${-h}Z`;
      if(state.frez==='rowek'&&t<5){const a=1.5*k,b=2.1*k,X=(S+j*(fw+g.M))*k,Yy=Y(PLH+S+FH),w0=fw*k,h0=FH*k;d+=`M${X-a} ${Yy-a}h${w0+2*a}v${h0+2*a}h${-(w0+2*a)}ZM${X-b} ${Yy-b}v${h0+2*b}h${w0+2*b}v${-(h0+2*b)}Z`;}}
    if(state.vent){const vx=7*k,vy=1.1*k,vw=(W-14)*k,vh=2.8*k,r=vh/2;d+=`M${vx+r} ${vy}a${r} ${r} 0 0 0 0 ${vh}h${vw-2*r}a${r} ${r} 0 0 0 0 ${-vh}Z`;}
    const b=PH,ih=inHgt(),sp=inSpan(W);if(P.inlet==='luk'){const a0=sp.x*k,a1=(sp.x+sp.len)*k,e=Math.min(6,sp.len/4)*k;d+=`M${a0} ${b}V${b-.29*ih*k}C${a0+e/2} ${b-.33*ih*k} ${a0+e} ${b-ih*k} ${(a0+a1)/2} ${b-ih*k}C${a1-e} ${b-ih*k} ${a1-e/2} ${b-.33*ih*k} ${a1} ${b-.29*ih*k}V${b}Z`;}
    else if(P.inlet==='szczelina'){d+=`M${sp.x*k} ${b}V${b-ih*k}H${(sp.x+sp.len)*k}V${b}Z`;}
    else if(P.inlet==='kratka'){for(let xx=sp.x+1.2;xx<sp.x+sp.len-1.2;xx+=2.2)d+=`M${xx*k} ${b-.8*k}v${-ih*k}h${1.3*k}v${ih*k}Z`;}
    const f=(t===0?1:(state.frez!=='brak'&&profOff(state.frez,t)>0?.86-.012*t:.78-.01*t))*dim;
    const fill=fcol[0]==='#'?shade(fcol,f):fcol;
    lay(`<svg width="${PW}" height="${PH}" viewBox="0 0 ${PW} ${PH}" style="position:absolute;inset:0;overflow:visible"><path d="${d}" fill="${fill}" fill-rule="evenodd"/>${t===0?`<path d="${d}" fill="url(#lg)" fill-rule="evenodd"/><line x1="0" y1="${Y(H)}" x2="${PW}" y2="${Y(H)}" stroke="#000" stroke-opacity=".12" stroke-width="1"/><line x1="0" y1="${Y(PLH)}" x2="${PW}" y2="${Y(PLH)}" stroke="#000" stroke-opacity=".12" stroke-width="1"/><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#000" stop-opacity=".06"/></linearGradient></defs>`:''}</svg>`,(18-t)*mm);}
  // side panels: framed patterned field, thermostat opening, pipe notch (same drawing as the side view)
  const dz=Dp*k,sideCol=fcol[0]==='#'?shade(fcol,.9*dim):'#a9845a',sideSvg=sideFaceSVG(state.style,Math.max(6,Math.min(16,k*1.2)),shade(col,dim),sideCol,state.led,state.ledColor);
  const sideUrl=URL.createObjectURL(new Blob([sideSvg],{type:'image/svg+xml'}));V3.urls=(V3.urls||[]).concat(sideUrl);
  for(const xl of [0,PW])parts.push(`<div style="position:absolute;left:${xl}px;top:0;width:${dz}px;height:${PH}px;transform-origin:0 50%;transform:translateZ(${18*mm}px) rotateY(90deg);pointer-events:none"><img src="${sideUrl}" alt="" draggable="false" style="width:100%;height:100%;display:block;transform:scaleX(-1)"></div>`);
  const sl=(Dp+4)*k,sx=-2*k;
  parts.push(`<div style="position:absolute;left:${sx}px;top:${-4*k}px;width:${PW+4*k}px;height:${4*k}px;background:${shade('#ffffff',.95*dim)};transform:translateZ(${4*k}px);pointer-events:none;box-shadow:0 ${.6*k}px ${1.2*k}px rgba(0,0,0,.18)"></div>`);
  {const L=outLen(W,KK),rx=(W-L)/2;let vs='';for(const r of ventRects(W,KK)){const yy=r.y0;vs+=ventFill(rx+2,yy,L,r.w,L,OUTS[P.sillVent].mat);}
  const sv=`<svg xmlns="http://www.w3.org/2000/svg" width="${PW+4*k}" height="${sl}" viewBox="0 0 ${W+4} ${Dp+4}" preserveAspectRatio="none" style="position:absolute;inset:0;--plate:#c19466"><rect width="${W+4}" height="${Dp+4}" fill="${shade('#f4f1ec',dim)}"/>${vs}</svg>`;
  parts.push(`<div style="position:absolute;left:${sx}px;top:${-4*k-sl}px;width:${PW+4*k}px;height:${sl}px;transform-origin:50% 100%;transform:translateZ(${4*k}px) rotateX(90deg);pointer-events:none">${sv}</div>`);}
  rig.innerHTML=parts.join('');
  let rx=12,ry=-24,sc=1;const apply=()=>{rig.style.transform=`scale(${sc}) rotateX(${rx}deg) rotateY(${ry}deg)`};apply();
  const ptr=new Map();let pd=0;const cv=el.querySelector('.v3s');cv.style.touchAction='none';cv.style.cursor='grab';
  const down=e=>{cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const [a,b]=[...ptr.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}};
  const move=e=>{if(!ptr.has(e.pointerId))return;const p=ptr.get(e.pointerId);
    if(ptr.size===1){ry=Math.max(-70,Math.min(70,ry+(e.clientX-p[0])*.3));rx=Math.max(-50,Math.min(50,rx-(e.clientY-p[1])*.3));}
    ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)sc=Math.max(.6,Math.min(6,sc*d/pd));pd=d;}apply();};
  const up=e=>{ptr.delete(e.pointerId);pd=0};
  cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  cv.addEventListener('wheel',e=>{e.preventDefault();sc=Math.max(.6,Math.min(6,sc*(e.deltaY>0?.9:1.1)));apply();},{passive:false});
  V3.ctx={dispose(){(V3.urls||[]).forEach(u=>URL.revokeObjectURL(u));V3.urls=[];V3.ctx=null},reset(){rx=12;ry=-24;sc=1;apply()},zoom(f){sc=Math.max(.6,Math.min(6,sc/f));apply()}};
}
