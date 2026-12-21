// ---- room and building in 3D (CSS 3D, dollhouse: faces turned away from the camera hide themselves) ----
const R3={ctx:null,urls:[]};
function svgUrl(s){const u=URL.createObjectURL(new Blob([s],{type:'image/svg+xml'}));R3.urls.push(u);return u;}
function cropSvg(src,x,y,w,h,px,col){const cs=col?` style="--cover:${col.c};--cover-hi:${col.h};--plate:${col.p}"`:'';
  return svgUrl(src.replace(/<svg xmlns="http:\/\/www.w3.org\/2000\/svg" viewBox="[^"]*"/,`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${f2(x)} ${f2(y)} ${f2(w)} ${f2(h)}" width="${Math.max(2,Math.round(w*px))}" height="${Math.max(2,Math.round(h*px))}" preserveAspectRatio="none"${cs}`));}
const IMG=u=>`<img src="${u}" alt="" draggable="false" style="position:absolute;inset:0;width:100%;height:100%;display:block">`;
function orbit(el,rig,o){let rx=o.rx,ry=o.ry,sc=1;const apply=()=>{rig.style.transform=`scale(${sc}) rotateX(${rx}deg) rotateY(${ry}deg)`};apply();
  const ptr=new Map();let pd=0,moved=0;const cv=el.firstElementChild;cv.style.touchAction='none';cv.style.cursor='grab';
  cv.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(ptr.size===2){const [a,b]=[...ptr.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1])}});
  cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId))return;const p=ptr.get(e.pointerId);moved+=Math.abs(e.clientX-p[0])+Math.abs(e.clientY-p[1]);
    if(ptr.size===1){ry=ry+(e.clientX-p[0])*.35;rx=Math.max(-88,Math.min(10,rx-(e.clientY-p[1])*.3));}
    ptr.set(e.pointerId,[e.clientX,e.clientY]);if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pd)sc=Math.max(.4,Math.min(6,sc*d/pd));pd=d;}apply();});
  const up=e=>{const was=ptr.has(e.pointerId);ptr.delete(e.pointerId);pd=0;if(was&&moved<6&&o.tap){cv.style.pointerEvents='none';const t=document.elementFromPoint(e.clientX,e.clientY);cv.style.pointerEvents='';
    const hit=[...document.elementsFromPoint(e.clientX,e.clientY)].find(x=>x.dataset&&x.dataset.room);if(hit)o.tap(hit.dataset.room);}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);pd=0});
  cv.addEventListener('wheel',e=>{e.preventDefault();sc=Math.max(.4,Math.min(6,sc*(e.deltaY>0?.9:1.1)));apply();},{passive:false});
  return {dispose(){R3.urls.forEach(u=>URL.revokeObjectURL(u));R3.urls=[];R3.ctx=null},reset(){rx=o.rx;ry=o.ry;sc=1;apply()},zoom(f){sc=Math.max(.4,Math.min(6,sc/f));apply()},
    look(m){const r=room(),[wx,wy]=wallDir(r,Math.min(PRJ.act.wi,r.pts.length-1)),a=-Math.atan2(wy,wx)*180/Math.PI;if(m==='okno'){rx=-8;ry=a;sc=1.2}else if(m==='gora'){rx=-85;ry=0;sc=1}else if(m==='bok'){rx=-10;ry=a-70;sc=1.1}else{rx=o.rx;ry=o.ry;sc=1}apply();}};}
// one room as HTML faces (any polygon); k = px per cm, px = texture density, detail = cabinets as boxes
function roomFaces(r,k,px,state,detail,label){const H=r.h,cx=r.x+r.w/2,cy=r.y+r.d/2,parts=[];
  const face=(w,h,tf,inner,bg='transparent',extra='')=>`<div ${extra} style="position:absolute;left:${-w*k/2}px;top:${-h*k/2}px;width:${w*k}px;height:${h*k}px;transform:${tf};backface-visibility:hidden;-webkit-backface-visibility:hidden;background:${bg};pointer-events:none;overflow:hidden">${inner||''}</div>`;
  const t3=(x,y,z)=>`translate3d(${(x*k).toFixed(1)}px,${(y*k).toFixed(1)}px,${(z*k).toFixed(1)}px)`;
  for(let i=0;i<r.pts.length;i++){const WL=wallLen(r,i);if(WL<1)continue;let src='';const segs=[],runs=[];let Dp=21,SUw=58;
    withWall(r,i,()=>{src=svgWall(r.style);Dp=DIM.depth;SUw=SU;
      for(const g of CUR.gaps){if(g.g.mode==='full')segs.push([g.xa,g.xb,Dp,0,SUw]);else if(g.g.mode==='panel')segs.push([g.xa+1.5,g.xb-1.5,+g.g.th||1.8,11,SUw-3]);}
      for(const kk in COV)segs.push([COV[kk].x,COV[kk].x+COV[kk].W,Dp,0,SUw]);
      for(const ru of CUR.runs)runs.push(ru);});
    const inner=[face(WL,H,'',IMG(cropSvg(src,0,0,WL,H,px,state.colors)),'#f3efe8')];
    if(detail){segs.sort((a,b)=>a[0]-b[0]);const side=state.wood?'#a9845a':shade(state.colors.c,.86);
      for(const [xa,xb,dp,y0,y1] of segs){const w=xb-xa,xc=-WL/2+xa+w/2,hh=y1-y0,yc=H/2-y0-hh/2;
        inner.push(face(w,hh,t3(xc,yc,dp),IMG(cropSvg(src,xa,H-y1,w,hh,px*1.3,state.colors))));
        inner.push(face(dp,hh,`${t3(xa-WL/2,yc,dp/2)} rotateY(-90deg)`,'',side),face(dp,hh,`${t3(xb-WL/2,yc,dp/2)} rotateY(90deg)`,'',side));}
      for(const ru of runs){const sl=ru.x1-ru.x0+4,sd=Dp+4,xc=-WL/2+(ru.x0+ru.x1)/2;let vs='';
        withWall(r,i,()=>{for(const kk of ru.keys){const c=COV[kk],Lo=outLen(c.W,kk),rx=c.x-ru.x0+2+(c.W-Lo)/2;for(const v of ventRects(c.W,kk))vs+=ventFill(rx,v.y0,Lo,v.w,Lo,OUTS[P.sillVent].mat);}});
        const sv=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${sl} ${sd}" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%;--plate:#c19466"><rect width="${sl}" height="${sd}" fill="#f6f3ee"/>${vs}</svg>`;
        inner.push(face(sl,sd,`${t3(xc,H/2-SUw-4,sd/2)} rotateX(90deg)`,sv),face(sl,4,t3(xc,H/2-SUw-2,sd),'','#eeeae3'),
          face(4,sd,`${t3(xc-sl/2,H/2-SUw-2,sd/2)} rotateY(-90deg)`,'','#e4dfd6'),face(4,sd,`${t3(xc+sl/2,H/2-SUw-2,sd/2)} rotateY(90deg)`,'','#e4dfd6'));}}
    const p=r.pts[i],q=r.pts[(i+1)%r.pts.length],mx=(p[0]+q[0])/2-cx,mz=(p[1]+q[1])/2-cy,th=Math.atan2(q[1]-p[1],q[0]-p[0])*180/Math.PI;
    parts.push(`<div style="position:absolute;left:0;top:0;transform-style:preserve-3d;transform:${t3(mx,0,mz)} rotateY(${(-th).toFixed(2)}deg)">${inner.join('')}</div>`);}
  const poly=r.pts.map(p=>`${(p[0]-r.x).toFixed(1)},${(p[1]-r.y).toFixed(1)}`).join(' '),fs=Math.min(r.w,r.d)/9;
  const floorSvg=`<svg viewBox="0 0 ${r.w} ${r.d}" style="position:absolute;inset:0;width:100%;height:100%"><defs><pattern id="pq${r.id}" width="21" height="200" patternUnits="userSpaceOnUse"><rect width="7" height="200" fill="#a87a52"/><rect x="7" width="7" height="200" fill="#b5885e"/><rect x="14" width="7" height="200" fill="#9c6f48"/></pattern></defs><polygon points="${poly}" fill="url(#pq${r.id})"/>${label?`<text x="${r.w/2}" y="${r.d/2}" font-family="Inter,Helvetica,sans-serif" font-size="${fs}" font-weight="700" fill="#fff8ef" text-anchor="middle" stroke="#5a3e28" stroke-width="${fs/13}" paint-order="stroke">${label}</text>`:''}</svg>`;
  parts.push(face(r.w,r.d,`rotateX(90deg) ${t3(0,0,-H/2)}`,floorSvg,'transparent',label?`data-room="${r.id}"`:''));
  if(!label)parts.push(face(r.w,r.d,`rotateX(-90deg) ${t3(0,0,-H/2)} scaleY(-1)`,`<svg viewBox="0 0 ${r.w} ${r.d}" style="position:absolute;inset:0;width:100%;height:100%"><polygon points="${poly}" fill="#fbfaf7"/></svg>`));
  return parts.join('');}
async function buildRoom(el,state){if(R3.ctx)R3.ctx.dispose();const r=room(),L=r.w,D=r.d,H=r.h;
  const Wv=el.clientWidth||900,Hv=el.clientHeight||560,k=Math.min(Wv*.62/Math.max(L,D*.9),Hv*.62/H),px=Math.min(3,2400/Math.max(L,D,H));
  el.innerHTML=`<div class="r3s" style="position:absolute;inset:0;user-select:none;-webkit-user-select:none;perspective:${Math.round(Math.max(L,D,H)*k*2.6)}px;overflow:hidden;background:radial-gradient(ellipse at 50% 35%,#f7f3ec,#ddd3c4)"><div class="rig" style="position:absolute;left:50%;top:52%;width:0;height:0;transform-style:preserve-3d"></div></div><div class="r3info"></div>`;
  const rig=el.querySelector('.rig');rig.innerHTML=roomFaces(r,k,px,state,true,'');applyWall();
  const A=roomArea(r)/1e4;el.querySelector('.r3info').textContent=`${r.name} · ${A.toFixed(1).replace('.',',')} m² · ${(H/100).toFixed(2).replace('.',',')} m · ${(A*H/100).toFixed(0)} m³`;
  const [wx,wy]=wallDir(r,PRJ.act.wi);R3.ctx=orbit(el,rig,{rx:-18,ry:-32-Math.atan2(wy,wx)*180/Math.PI});}
async function buildBuilding(el,state,onTap){if(R3.ctx)R3.ctx.dispose();
  const fl=PRJ.floors,show=state.floor||'all',zs=[];let z=0;for(const f of fl){zs.push(z);const hs=PRJ.rooms.filter(r=>r.floor===f.id).map(r=>r.h);z+=(hs.length?Math.max(...hs):f.h)+40;}
  const rs=PRJ.rooms.filter(r=>show==='all'||r.floor===show);if(!rs.length){el.innerHTML=`<p style="padding:24px">${P.lang==='de'?'Keine Räume.':'Brak pomieszczeń.'}</p>`;return;}
  const x0=Math.min(...rs.map(r=>r.x)),x1=Math.max(...rs.map(r=>r.x+r.w)),y0=Math.min(...rs.map(r=>r.y)),y1=Math.max(...rs.map(r=>r.y+r.d));
  const zmax=Math.max(...rs.map(r=>zs[floorIdx(r.floor)]+r.h)),zmin=Math.min(...rs.map(r=>zs[floorIdx(r.floor)]));
  const Wv=el.clientWidth||900,Hv=el.clientHeight||560,span=Math.max(x1-x0,y1-y0),k=Math.min(Wv*.6/span,Hv*.7/(span*.55+(zmax-zmin))),px=Math.min(1.2,1500/span);
  el.innerHTML=`<div class="r3s" style="position:absolute;inset:0;user-select:none;-webkit-user-select:none;perspective:${Math.round(span*k*3)}px;overflow:hidden;background:radial-gradient(ellipse at 50% 35%,#f7f3ec,#d9cfbf)"><div class="rig" style="position:absolute;left:50%;top:55%;width:0;height:0;transform-style:preserve-3d"></div></div><div class="r3info"></div>`;
  const rig=el.querySelector('.rig'),cx=(x0+x1)/2,cy=(y0+y1)/2,cz=(zmin+zmax)/2,parts=[];
  for(const r of rs){const zz=zs[floorIdx(r.floor)];const sel=r.id===PRJ.act.room;
    parts.push(`<div style="position:absolute;left:0;top:0;transform-style:preserve-3d;transform:translate3d(${((r.x+r.w/2-cx)*k).toFixed(1)}px,${(-(zz+r.h/2-cz)*k).toFixed(1)}px,${((r.y+r.d/2-cy)*k).toFixed(1)}px)${sel?';outline:0':''}">${roomFaces(r,k,px,state,false,r.name+(sel?' ●':''))}</div>`);}
  rig.innerHTML=parts.join('');applyWall();
  el.querySelector('.r3info').textContent=`${PRJ.building.name||''} · ${rs.length} ${P.lang==='de'?'Räume':'pomieszczeń'} · ${P.lang==='de'?'Raum antippen':'stuknij pokój, aby wejść'}`;
  R3.ctx=orbit(el,rig,{rx:-35,ry:-30,tap:onTap});}
// ---- small isometric preview next to the room inputs ----
function roomMiniSVG(r){r=r||room();const c=.866,sn=.5,l=r.w/100,d=r.d/100,h=r.h/100,s0=Math.min(150/(l*c+d*c),120/((l+d)*sn+h));
  const pr=(x,y,z)=>[((x-z)*c*s0).toFixed(1),((x+z)*sn*s0-y*s0).toFixed(1)],P2=p=>[(p[0]-r.x)/100,(p[1]-r.y)/100],poly=(pts,f,st='#b8ad9d')=>`<path d="M${pts.map(p=>pr(...p).join(' ')).join('L')}Z" fill="${f}" stroke="${st}" stroke-width="1"/>`,o=[];
  o.push(poly(r.pts.map(p=>{const q=P2(p);return [q[0],0,q[1]]}),'#c8a07a'));
  const vis=[];for(let i=0;i<r.pts.length;i++){const [nx,ny]=wallNrm(r,i);if(nx+ny>.05){const a=P2(r.pts[i]),b=P2(r.pts[(i+1)%r.pts.length]);vis.push({i,a,b,dist:a[0]+a[1]+b[0]+b[1]});}}
  vis.sort((p,q)=>p.dist-q.dist);
  for(const v of vis){const {i,a,b}=v,w=r.walls[i],L=wallLen(r,i)/100,at=u=>[a[0]+(b[0]-a[0])*u/L,a[1]+(b[1]-a[1])*u/L];
    o.push(poly([[a[0],0,a[1]],[b[0],0,b[1]],[b[0],h,b[1]],[a[0],h,a[1]]],wallExt(r,i)>1?'#ece4d6':'#f6f2ea'));
    const put=(u0,u1,y0,y1,f,st)=>{const A=at(u0/100),B=at(u1/100);o.push(poly([[A[0],y0,A[1]],[B[0],y0,B[1]],[B[0],y1,B[1]],[A[0],y1,A[1]]],f,st));};
    for(const it of w.items){if(it.t==='win')put(it.x,it.x+it.w,it.bot/100,Math.min(h,it.top/100),'#cfdde6','#9fb3c0');else if(it.t==='door')put(it.x,it.x+it.w,0,(it.h||210)/100,'#e9e1d2','#a99f90');else if(it.t==='cov')put(it.x,it.x+it.w,0,w.sill/100,'#fbfaf6','#a99f90');}}
  const t=(p,txt,a='middle')=>`<text x="${p[0]}" y="${p[1]}" font-size="11" font-weight="600" fill="currentColor" text-anchor="${a}" font-family="Inter,sans-serif">${txt}</text>`,n=v=>v.toFixed(2).replace('.',',');
  const xs=[],ys=[];for(const p of r.pts){const q=P2(p);for(const y of[0,h]){const z=pr(q[0],y,q[1]);xs.push(+z[0]);ys.push(+z[1]);}}
  const x0=Math.min(...xs)-10,x1=Math.max(...xs)+10,y0=Math.min(...ys)-10,y1=Math.max(...ys)+22;
  o.push(t([(x0+x1)/2,y1-6],`${n(roomArea(r)/1e4)} m² · ${n(h)} m`));
  return `<svg viewBox="${x0} ${y0} ${x1-x0} ${y1-y0}" role="img" aria-label="Room" style="width:100%;max-height:190px;display:block">${o.join('')}</svg>`;}
