// ---- floor plan: polygon rooms, drag to place (snaps to neighbours), sketch by points, drag windows / doors / covers along their wall ----
const MAP={floor:null,vb:null,drag:null,sk:null,f3:null,cb:null};
function planPt(r,i,u){const p=r.pts[i],[dx,dy]=wallDir(r,i);return [p[0]+dx*u,p[1]+dy*u];}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const fmtM=v=>(v/100).toFixed(2).replace('.',',');
function mapBounds(rs){const xs=[],ys=[];for(const r of rs)for(const p of r.pts){xs.push(p[0]);ys.push(p[1]);}if(MAP.sk)for(const p of MAP.sk.pts){xs.push(p[0]);ys.push(p[1]);}
  if(!xs.length)return [0,0,800,600];return [Math.min(...xs),Math.min(...ys),Math.max(...xs),Math.max(...ys)];}
function svgMap(keepVb){const fid=MAP.floor||room().floor,rs=PRJ.rooms.filter(r=>r.floor===fid),sk=MAP.sk;
  let vb;const inVb=v=>!sk||sk.pts.concat(sk.hover?[sk.hover]:[]).every(p=>p[0]>v[0]+v[2]*.06&&p[0]<v[0]+v[2]*.94&&p[1]>v[1]+v[3]*.06&&p[1]<v[1]+v[3]*.94);
  if(keepVb&&MAP.vb&&inVb(MAP.vb))vb=MAP.vb;else{const B=mapBounds(rs),w=Math.max(400,B[2]-B[0]),h=Math.max(300,B[3]-B[1]),m=Math.max(120,Math.max(w,h)*(sk?.35:.12));vb=[B[0]-m,B[1]-m*1.3,w+2*m,h+2.3*m];}
  MAP.vb=vb;const fs=Math.max(14,Math.min(vb[2],vb[3])/32),o=[];
  o.push(`<rect x="${vb[0]}" y="${vb[1]}" width="${vb[2]}" height="${vb[3]}" fill="#f4efe6"/>`);
  const gs=vb[2]>2500?100:50;for(let x=Math.floor(vb[0]/gs)*gs;x<vb[0]+vb[2];x+=gs)o.push(`<line x1="${x}" y1="${vb[1]}" x2="${x}" y2="${vb[1]+vb[3]}" stroke="${x%100?'#ece6db':'#e2dacb'}" stroke-width="1"/>`);
  for(let y=Math.floor(vb[1]/gs)*gs;y<vb[1]+vb[3];y+=gs)o.push(`<line x1="${vb[0]}" y1="${y}" x2="${vb[0]+vb[2]}" y2="${y}" stroke="${y%100?'#ece6db':'#e2dacb'}" stroke-width="1"/>`);
  for(const r of rs){const sel=r.id===PRJ.act.room&&!sk,pts=r.pts.map(p=>p.join(',')).join(' ');
    o.push(`<polygon data-room="${r.id}" points="${pts}" fill="${sel?'#f3e1c8':'#fbf8f2'}" opacity="${sk?.6:1}" style="cursor:move"/>`);
    for(let i=0;i<r.pts.length;i++){const [ax,ay,bx,by]=wallSeg(r,i),L=wallLen(r,i),ext=wallExt(r,i)>L*.5,act=sel&&i===PRJ.act.wi,w=r.walls[i],[nx,ny]=wallNrm(r,i);
      o.push(`<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="${act?'#b4562c':ext?'#5d4c3b':'#b9ad9c'}" stroke-width="${ext?14:8}" stroke-linecap="square"/>`);
      if(!sk)o.push(`<line data-wall="${r.id}:${i}" x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="transparent" stroke-width="34"/>`);
      for(const it of w.items){const [px,py]=planPt(r,i,it.x),[qx,qy]=planPt(r,i,it.x+it.w),di=sk?'':`data-item="${r.id}|${i}|${it.id}"`,hl=sel&&PRJ.act.item===it.id;
        if(it.t==='win')o.push(`<line x1="${px}" y1="${py}" x2="${qx}" y2="${qy}" stroke="${hl?'#3d7fb5':'#9cc3dc'}" stroke-width="12"/><line x1="${px}" y1="${py}" x2="${qx}" y2="${qy}" stroke="#fff" stroke-width="2"/>`);
        else if(it.t==='door'){const R=it.w;o.push(`<line x1="${px}" y1="${py}" x2="${qx}" y2="${qy}" stroke="${sel?'#f3e1c8':'#fbf8f2'}" stroke-width="16"/><path d="M${qx} ${qy}L${qx+nx*R} ${qy+ny*R}A${R} ${R} 0 0 1 ${px} ${py}" fill="none" stroke="${hl?'#3d7fb5':'#a99f90'}" stroke-width="2"/>`);}
        else if(it.t==='fire'){const dp=it.d||65;o.push(`<path d="M${px} ${py}L${qx} ${qy}L${qx+nx*dp} ${qy+ny*dp}L${px+nx*dp} ${py+ny*dp}Z" fill="${hl?'#f6c79d':'#efe9e0'}" stroke="#8f3f1b" stroke-width="1.5"/><circle cx="${(px+qx)/2+nx*dp*.45}" cy="${(py+qy)/2+ny*dp*.45}" r="${Math.min(it.w,dp)*.18}" fill="#e8792b"/>`);}
        else if(it.t==='cov'){const dp=w.depth;o.push(`<path d="M${px} ${py}L${qx} ${qy}L${qx+nx*dp} ${qy+ny*dp}L${px+nx*dp} ${py+ny*dp}Z" fill="${hl?'#f0a46a':'#e7b68a'}" stroke="#b4562c" stroke-width="1.5"/>`);}
        if(di)o.push(`<path ${di} d="M${px} ${py}L${qx} ${qy}" stroke="transparent" stroke-width="40" style="cursor:ew-resize"/>`);}
      const [cx,cy]=planPt(r,i,L/2),tx=cx+nx*fs*1.7,ty=cy+ny*fs*1.7;
      if(!sk){o.push(`<circle data-wall="${r.id}:${i}" cx="${tx}" cy="${ty}" r="${fs*.95}" fill="${act?'#b4562c':'#fff'}" stroke="#b4562c" stroke-width="2" style="cursor:pointer"/><text x="${tx}" y="${ty+fs*.36}" font-size="${fs}" font-weight="700" text-anchor="middle" fill="${act?'#fff':'#b4562c'}" pointer-events="none" font-family="Inter,Helvetica,sans-serif">${i+1}</text>`);
        if(sel){const lx=cx-nx*fs*1.2,ly=cy-ny*fs*1.2,ang=Math.atan2(by-ay,bx-ax)*180/Math.PI,rot=ang>90||ang<-90?ang+180:ang;o.push(`<text x="${lx}" y="${ly}" font-size="${fs*.8}" font-weight="600" text-anchor="middle" dominant-baseline="middle" fill="#8f3f1b" transform="rotate(${rot.toFixed(1)} ${lx} ${ly})" pointer-events="none" font-family="Inter,Helvetica,sans-serif">${fmtM(L)} m</text>`);}}}
    const cxr=r.pts.reduce((s,p)=>s+p[0],0)/r.pts.length,cyr=r.pts.reduce((s,p)=>s+p[1],0)/r.pts.length;
    o.push(`<text x="${cxr}" y="${cyr}" font-size="${fs*1.15}" font-weight="700" text-anchor="middle" fill="#22201d" pointer-events="none" font-family="Inter,Helvetica,sans-serif">${esc(r.name)}</text><text x="${cxr}" y="${cyr+fs*1.4}" font-size="${fs*.85}" text-anchor="middle" fill="#6b645b" pointer-events="none" font-family="Inter,Helvetica,sans-serif">${(roomArea(r)/1e4).toFixed(1).replace('.',',')} m²</text>`);}
  if(sk){const P2=sk.pts.concat(sk.hover?[sk.hover]:[]);
    if(P2.length>1)o.push(`<polyline points="${P2.map(p=>p.join(',')).join(' ')}" fill="none" stroke="#b4562c" stroke-width="6" stroke-linejoin="round"/>`);
    for(let i=1;i<P2.length;i++){const a=P2[i-1],b=P2[i],L=Math.hypot(b[0]-a[0],b[1]-a[1]);if(L<5)continue;const mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;o.push(`<rect x="${mx-fs*1.9}" y="${my-fs*.75}" width="${fs*3.8}" height="${fs*1.5}" rx="${fs*.4}" fill="#fff" stroke="#b4562c" stroke-width="1.5"/><text x="${mx}" y="${my+fs*.32}" font-size="${fs*.9}" font-weight="700" text-anchor="middle" fill="#8f3f1b" font-family="Inter,Helvetica,sans-serif">${fmtM(L)}</text>`);}
    sk.pts.forEach((p,i)=>o.push(`<circle cx="${p[0]}" cy="${p[1]}" r="${i===0&&sk.pts.length>2?fs*.9:fs*.55}" fill="${i===0?'#b4562c':'#fff'}" stroke="#b4562c" stroke-width="3"/>`));
    if(sk.hover)o.push(`<circle cx="${sk.hover[0]}" cy="${sk.hover[1]}" r="${fs*.4}" fill="#b4562c" opacity=".6"/>`);}
  return `<svg xmlns="http://www.w3.org/2000/svg" id="mapsvg" viewBox="${vb.join(' ')}" role="img" aria-label="Plan" style="touch-action:none">${o.join('')}</svg>`;}
function mapToPlan(svg,e){const r=svg.getBoundingClientRect(),vb=MAP.vb,s=Math.min(r.width/vb[2],r.height/vb[3]),ox=r.left+(r.width-vb[2]*s)/2,oy=r.top+(r.height-vb[3]*s)/2;return [vb[0]+(e.clientX-ox)/s,vb[1]+(e.clientY-oy)/s];}
function skSnap(p){const sk=MAP.sk,fid=MAP.floor||room().floor;let [x,y]=[Math.round(p[0]/5)*5,Math.round(p[1]/5)*5];
  const last=sk.pts[sk.pts.length-1];if(last&&sk.ortho){if(Math.abs(x-last[0])>Math.abs(y-last[1]))y=last[1];else x=last[0];}
  const tol=Math.max(20,MAP.vb[2]/60);for(const r of PRJ.rooms){if(r.floor!==fid)continue;for(const v of r.pts){if(Math.abs(v[0]-x)<tol&&(!last||!sk.ortho||y===last[1]))x=v[0];if(Math.abs(v[1]-y)<tol&&(!last||!sk.ortho||x===last[0]))y=v[1];}}
  if(sk.pts.length>2){const f=sk.pts[0];if(Math.hypot(f[0]-x,f[1]-y)<tol*1.5)return [f[0],f[1],true];if(sk.ortho&&last){if(Math.abs(f[0]-x)<tol&&y===last[1])x=f[0];if(Math.abs(f[1]-y)<tol&&x===last[0])y=f[1];}}
  return [x,y,false];}
function mapRefresh(){const s=document.getElementById('mapsvg');if(!s)return;s.outerHTML=svgMap(true);mapBind();}
function mapBind(){const svg=document.getElementById('mapsvg'),cb=MAP.cb;if(!svg||!cb)return;let last=0;
  svg.addEventListener('pointerdown',e=>{const t=e.target,ds=t.dataset||{},p=mapToPlan(svg,e);
    if(MAP.sk){e.stopPropagation();MAP.drag={sk:true,p0:[e.clientX,e.clientY],pid:e.pointerId};return;}
    if(ds.item){e.stopPropagation();const [rid,wi,iid]=ds.item.split('|'),r=PRJ.rooms.find(x=>x.id===rid),it=r.walls[+wi].items.find(x=>x.id===iid);PRJ.act.room=rid;PRJ.act.wi=+wi;PRJ.act.item=iid;
      MAP.drag={item:it,r,wi:+wi,p0:p,x0:it.x,moved:false,pid:e.pointerId};try{svg.setPointerCapture(e.pointerId)}catch(_){}mapRefresh();cb.pick(true);return;}
    if(ds.wall){e.stopPropagation();const [id,i]=ds.wall.split(':');PRJ.act.room=id;PRJ.act.wi=+i;PRJ.act.item=null;cb.pick();return;}
    if(!ds.room)return;e.stopPropagation();const r=PRJ.rooms.find(x=>x.id===ds.room),now=Date.now();
    if(PRJ.act.room===ds.room&&now-last<320){cb.open();return;}last=now;if(PRJ.act.room!==ds.room){PRJ.act.room=ds.room;PRJ.act.item=null;const wi=r.walls.findIndex(w=>w.items.some(i=>i.t==='cov'));PRJ.act.wi=wi<0?0:wi;cb.pick(true);}
    MAP.drag={room:r,p0:p,pts0:r.pts.map(q=>q.slice()),moved:false,pid:e.pointerId};try{document.getElementById('mapsvg').setPointerCapture(e.pointerId)}catch(_){}});
  svg.addEventListener('pointermove',e=>{const d=MAP.drag,s=document.getElementById('mapsvg');
    if(MAP.sk){e.stopPropagation();const p=skSnap(mapToPlan(s,e));MAP.sk.hover=[p[0],p[1]];mapRefresh();return;}
    if(!d||d.pid!==e.pointerId)return;e.stopPropagation();const p=mapToPlan(s,e);
    if(d.item){const [ux,uy]=wallDir(d.r,d.wi),t=(p[0]-d.p0[0])*ux+(p[1]-d.p0[1])*uy;if(!d.moved&&Math.abs(t)<6)return;d.moved=true;const L=wallLen(d.r,d.wi);d.item.x=Math.round(Math.max(0,Math.min(L-d.item.w,d.x0+t)));}
    else if(d.room){const dx=p[0]-d.p0[0],dy=p[1]-d.p0[1];if(!d.moved&&Math.hypot(dx,dy)<8)return;d.moved=true;d.room.pts=d.pts0.map(q=>q.slice());normRoom(d.room);const [sx,sy]=snapRoom(d.room,Math.round(dx/5)*5,Math.round(dy/5)*5,25);moveRoom(d.room,sx,sy);}
    mapRefresh();try{document.getElementById('mapsvg').setPointerCapture(e.pointerId)}catch(_){}});
  const up=e=>{const d=MAP.drag;if(!d)return;MAP.drag=null;
    if(d.sk){if(Math.hypot(e.clientX-d.p0[0],e.clientY-d.p0[1])>12)return;const s=document.getElementById('mapsvg'),p=skSnap(mapToPlan(s,e));if(p[2]){cb.close();return;}
      const lp=MAP.sk.pts[MAP.sk.pts.length-1];if(!lp||Math.hypot(lp[0]-p[0],lp[1]-p[1])>4)MAP.sk.pts.push([p[0],p[1]]);MAP.sk.hover=null;mapRefresh();cb.sketch();return;}
    if(d.moved)cb.change();};
  svg.addEventListener('pointerup',up);svg.addEventListener('pointercancel',e=>{MAP.drag=null});
  svg.addEventListener('pointerleave',()=>{if(MAP.sk&&MAP.sk.hover){MAP.sk.hover=null;mapRefresh();}});}
