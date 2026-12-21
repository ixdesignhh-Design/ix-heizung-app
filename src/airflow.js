// ---- sill outlets, floor inlets, thermal model, plan/section drawings, sill export ----
const OUTS={ // w: default slot width cm, k: count, free: open share, cd: discharge coefficient, y0: start from wall (cm), r: allowed width range
  brak:{k:0},
  kratka:{w:8,k:1,free:.6,cd:.6,y0:5,mat:'wood',r:[4,14]},
  szczelina:{w:4,k:1,free:.95,cd:.8,y0:7,mat:'inox',r:[2,9]},
  dwie:{w:2.5,k:2,gap:2,free:.95,cd:.75,y0:5,mat:'inox',r:[1.5,5]},
  perfo:{w:10,k:1,free:.4,cd:.6,y0:4,mat:'inox',r:[5,16]},
  tyl:{w:3,k:1,free:1,cd:.7,y0:0,mat:'hidden',r:[1.5,7]}};
const INS={luk:{cd:.65,h:4.2,r:[2,12]},szczelina:{cd:.8,h:8,r:[3,14]},kratka:{cd:.6,free:.5,h:5,r:[3,12]},brak:{cd:0}};
Object.assign(P,{sillVent:'kratka',inlet:'szczelina',inH:8,refl:true,fans:false,
  outW:{kratka:8,szczelina:4,dwie:2.5,perfo:10,tyl:3},outLen:100,inSz:{luk:4.2,szczelina:8,kratka:5},inLen:100});
const ow=k=>{const o=OUTS[k];return o&&o.k?Math.min(o.r[1],Math.max(o.r[0],+P.outW[k]||o.w)):0;};
function inHgt(){const i=INS[P.inlet];return i&&i.h?Math.min(i.r[1],Math.max(i.r[0],+P.inSz[P.inlet]||i.h)):0;}
function inTopY(){return P.inlet==='kratka'?inHgt()+.8:inHgt();}
function inSpan(W){const full=P.inlet==='luk'?W-18:P.inlet==='szczelina'?W-6:P.inlet==='kratka'?W-14:0,len=full*Math.min(100,Math.max(30,P.inLen))/100;return {len,x:(W-len)/2};}
const keyOfW=W=>Object.keys(COV).find(k=>Math.abs(COV[k].W-W)<1e-6)||PRJ.act.cov;
const AK=()=>COV[PRJ.act.cov]?PRJ.act.cov:Object.keys(COV)[0];
function radLen(W,key){key=key||keyOfW(W);const r=P.th&&P.th.rad[key];return Math.max(20,Math.min(W-4,(r&&+r.L)||W-20));}
function outLen(W,key){return Math.max(10,Math.min(W-6,radLen(W,key)*P.outLen/100));}
function outArea(W,key){const o=OUTS[P.sillVent];if(!o.k)return 0;return outLen(W,key)*ow(P.sillVent)*o.k*o.free;}
function inArea(W){const i=P.inlet,h=inHgt(),L=inSpan(W).len;if(i==='luk')return L*h*.67;if(i==='szczelina')return L*h;if(i==='kratka')return L*h*.5;return 0;}
// ---- heat model per enclosure (EN 442 LMTD, stack effect, radiation through the front, losses through the wall behind) ----
function heatModel(style,key,phi,Tf,Tr){return thermoK(style,key,phi,Tf,Tr);}
// ---- drawings ----
function ventRects(W,key){const o=OUTS[P.sillVent];if(!o.k)return [];const w=ow(P.sillVent),L=outLen(W,key),r=[],Dp=DIM.depth;let y0=Math.min(o.y0,Math.max(0,Dp-1.8-1-o.k*w-(o.k-1)*(o.gap||0)));for(let i=0;i<o.k;i++)r.push({y0:y0+i*(w+(o.gap||0)),w,L});return r;}
function ventFill(x,y,w,h,horizontalLen,mat,id){ // a sill opening drawn in plan (x along wall, y depth)
  const o=OUTS[P.sillVent];
  if(mat==='wood'){let s=`<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="#3e3934"/>`;const n=Math.floor(w/2.2);for(let i=0;i<n;i++){const xx=x+1+i*2.2;s+=`<rect x="${f2(xx+1.3)}" y="${f2(y)}" width=".9" height="${f2(h)}" style="fill:var(--plate)"/>`;}return s+`<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="none" stroke="#7d6a55" stroke-width=".2"/>`;}
  if(P.sillVent==='perfo'){let s=`<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="#c9ccd0" stroke="#8f959c" stroke-width=".25"/>`;for(let xx=x+.8;xx<x+w-.5;xx+=1.4)for(let yy=y+.8;yy<y+h-.5;yy+=1.4)s+=`<circle cx="${f2(xx)}" cy="${f2(yy)}" r=".45" fill="#2f2b27"/>`;return s;}
  if(mat==='hidden')return `<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="#2f2b27"/>`;
  return `<rect x="${f2(x-.6)}" y="${f2(y-.6)}" width="${f2(w+1.2)}" height="${f2(h+1.2)}" rx=".5" fill="#d7dade" stroke="#8f959c" stroke-width=".25"/><rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" rx=".3" fill="#2f2b27"/>`;}
function svgPlan(style){const AKk=AK();if(!AKk)return noCov();const c=COV[AKk],W=c.W,Dp=DIM.depth,SD=Dp+4,x0=0,pad=22,o=[],RL=radLen(W),L=outLen(W),rx=(W-L)/2,rrx=(W-RL)/2;
  o.push(`<rect x="${-pad}" y="-14" width="${W+2*pad}" height="${SD+30}" fill="#efe9df"/>`);
  o.push(`<pattern id="hatch" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="2" fill="#e7e1d6"/><line x1="0" y1="0" x2="0" y2="2" stroke="#c9c0b2" stroke-width="0.4"/></pattern><rect x="${-pad}" y="-14" width="${W+2*pad}" height="14" fill="url(#hatch)" stroke="#a79e90" stroke-width=".25"/>`);
  o.push(`<rect x="${-pad}" y="0" width="${W+2*pad}" height="${SD}" fill="#ffffff" stroke="#bfb7aa" stroke-width=".3" filter="url(#soft)"/>`);
  o.push(`<rect x="${rrx}" y="4" width="${RL}" height="10" fill="none" stroke="#9c948a" stroke-width=".3" stroke-dasharray="1.2 .8"/><rect x="0" y="0" width="${W}" height="${Dp}" fill="none" stroke="#b4562c" stroke-width=".25" stroke-dasharray="1.6 1"/>`);
  for(const r of ventRects(W,AKk))o.push(ventFill(rx,r.y0,L,r.w,L,OUTS[P.sillVent].mat));
  const T=(x,y,t,c='#4a453f',a='start',w=500,s=2.4)=>`<text x="${x}" y="${y}" font-family="Helvetica, Arial, sans-serif" font-size="${s}" font-weight="${w}" fill="${c}" text-anchor="${a}">${t}</text>`;
  o.push(T(W/2,-5,P.lang==='de'?'Wand':'ściana','#6b645b','middle',600,2.8));
  o.push(T(rrx,16.6,P.lang==='de'?'Heizkörper (darunter)':'grzejnik (pod parapetem)','#7d756b'),T(W-1,Dp-1.2,P.lang==='de'?'Front der Verkleidung':'front obudowy','#b4562c','end'));
  const a=outArea(W,AKk);o.push(T(W/2,SD+8,(OUTS[P.sillVent].k?`${OUTN()[P.sillVent]} · ${Math.round(a)} cm² ${P.lang==='de'?'frei':'wolnej powierzchni'}`:(P.lang==='de'?'Keine Öffnung in der Fensterbank':'Brak otworu w parapecie')),'#22201d','middle',600,2.8));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${-pad} -14 ${W+2*pad} ${SD+30}" role="img" aria-label="Plan">${commonDefs(style)}${o.join('')}</svg>`;}
function svgSection(style,hm){const AKk=AK();if(!AKk||!hm)return noCov();const CW=COV[AKk].W,Y=h=>100-h,Dp=DIM.depth,SD=Dp+4,top=100-SU-16,o=[],rb=DIM.radB,rt=DIM.radB+DIM.rad;
  o.push(`<rect x="-16" y="${top}" width="${SD+60}" height="${SU+19}" fill="#fbf9f6"/><pattern id="hatch" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="2" fill="#e7e1d6"/><line x1="0" y1="0" x2="0" y2="2" stroke="#c9c0b2" stroke-width="0.4"/></pattern>`);
  o.push(`<rect x="-10" y="${top}" width="10" height="${SU+16}" fill="url(#hatch)" stroke="#a79e90" stroke-width=".25"/><rect x="-16" y="100" width="${SD+60}" height="3" fill="url(#floor)"/>`);
  // sill with openings
  let sp=`M-10 ${Y(SU+4)}H${SD-2}Q${SD} ${Y(SU+4)} ${SD} ${Y(SU+2)}Q${SD} ${Y(SU)} ${SD-2} ${Y(SU)}H-10Z`;for(const r of ventRects(CW,AKk))sp+=`M${r.y0} ${Y(SU+4)}v4h${r.w}v-4Z`;
  o.push(`<path d="${sp}" fill-rule="evenodd" fill="#fff" stroke="#a79e90" stroke-width=".3"/>`);
  if(OUTS[P.sillVent].mat==='inox')for(const r of ventRects(CW,AKk))o.push(`<rect x="${r.y0-.4}" y="${Y(SU+4.3)}" width="${r.w+.8}" height=".5" fill="#9aa1a8"/>`);
  if(P.sillVent==='kratka')for(const r of ventRects(CW,AKk))o.push(`<rect x="${r.y0}" y="${Y(SU+3.4)}" width="${r.w}" height=".6" fill="#c19466"/>`);
  // radiator, front board, plinth, band
  const RI=radInfo(AKk),rg=RI.gap,rd=RI.d,rc=rg+rd/2;o.push(`<rect x="${rg}" y="${Y(rt)}" width="${rd}" height="${DIM.rad}" rx="1" fill="#f1efea" stroke="#8f887e" stroke-width=".3"/><line x1="${rc}" y1="${Y(rt-1)}" x2="${rc}" y2="${Y(rb+1)}" stroke="#b9b2a7" stroke-width=".3" stroke-dasharray="1 1"/>`);
  if(P.refl)o.push(`<rect x="0" y="${Y(rt+2)}" width=".6" height="${DIM.rad+4}" fill="#c5ccd3"/>`);
  const F=Dp-1.8,inTop=P.inlet==='brak'?0:inTopY();
  let fb=`M${F} ${Y(SU)}h1.8V${Y(0)}h-1.8Z`;if(inTop>0)fb+=`M${F} ${Y(inTop)}h1.8V${Y(0)}h-1.8Z`;if(P.vent)fb+=`M${F} ${Y(SU-1.1)}h1.8v2.8h-1.8Z`;
  const g=geom(style,AKk);fb+=`M${F} ${Y(PLH+g.S+g.FH)}h1.8v${g.FH}h-1.8Z`;
  o.push(`<path d="${fb}" fill-rule="evenodd" style="fill:var(--cover)" stroke="#6b645b" stroke-width=".3"/><rect x="${F-.6}" y="${Y(PLH+g.S+g.FH+1)}" width=".6" height="${g.FH+2}" fill="#d9b98f" stroke="#8a6a43" stroke-width=".2"/>`);
  if(P.inlet==='kratka')for(let yy=.8;yy<inTop-.4;yy+=1.2)o.push(`<rect x="${F}" y="${Y(yy+.6)}" width="1.8" height=".5" style="fill:var(--cover)"/>`);
  o.push(`<rect x="0" y="${Y(SU)}" width="${F}" height="${SU}" fill="none" stroke="#6b645b" stroke-width=".2" stroke-dasharray="1 .8"/>`);
  if(P.fans)for(const yy of[2.5])o.push(`<rect x="${rc-3}" y="${Y(rb)-.2}" width="6" height="1.6" rx=".3" fill="#4a5a6a"/>`);
  // airflow arrows (width ~ flow)
  const sw=Math.max(.35,Math.min(1.3,hm.V/90)),mk=c=>`<marker id="a${c.slice(1)}" viewBox="0 0 6 6" refX="3" refY="3" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0L6 3L0 6Z" fill="${c}"/></marker>`;
  o.push(`<defs>${mk('#3d7fb5')}${mk('#c8562a')}</defs>`);
  const A=(d,c)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" marker-end="url(#a${c.slice(1)})"/>`;
  if(inTop>0)o.push(A(`M${SD+14} ${Y(inTop/2)}H${Dp+1}`,'#3d7fb5'),A(`M${F-1} ${Y(inTop/2)}Q${rc-1} ${Y(inTop/2)} ${rc} ${Y(rb+2)}`,'#3d7fb5'));
  o.push(A(`M${rc} ${Y(rb+DIM.rad*.3)}V${Y(rt-1)}`,'#c8562a'));
  for(const r of ventRects(CW,AKk))o.push(A(`M${f2(r.y0+r.w/2)} ${Y(rt+.5)}V${Y(SU+10)}`,'#c8562a'));
  if(P.vent)o.push(A(`M14 ${Y(SU-2.5)}H${SD+12}`,'#c8562a'));
  o.push(A(`M${F-.5} ${Y(PLH+g.S+g.FH*.8)}H${SD+10}`,'#c8562a'));
  const T=(x,y,t,c='#4a453f',w=500,s=2.3)=>`<text x="${x}" y="${y}" font-family="Helvetica, Arial, sans-serif" font-size="${s}" font-weight="${w}" fill="${c}">${t}</text>`,lx=SD+3,de=P.lang==='de';
  o.push(T(lx,Y(SU+9),`${de?'Auslass':'wylot'}: ${Math.round(hm.aOut)} cm² ${de?'wirksam':'efekt.'}`,'#a5431d',600));
  o.push(T(lx,Y(3)-3.2,`${de?'Einlass':'wlot'}: ${Math.round(hm.aIn)} cm² ${de?'wirksam':'efekt.'}`,'#2f6a99',600));
  o.push(T(lx,Y(SU/2)+1,`${Math.round(hm.V)} m³/h · +${hm.dT.toFixed(1)} K`,'#22201d',600,2.6));
  o.push(T(lx,Y(SU/2)+4.4,`${Math.round(hm.Q)} W (${Math.round(hm.ratio*100)}%)`,'#22201d',600,2.6));
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 ${top} ${SD+60} ${SU+19}" role="img" aria-label="Section">${commonDefs(style)}${o.join('')}</svg>`;}
function OUTN(){return P.lang==='de'?{brak:'Keine',kratka:'Holzgitter (Laser)',szczelina:'Breiter Edelstahlschlitz',dwie:'Zwei Edelstahlschlitze',perfo:'Edelstahl-Lochblech',tyl:'Verdeckter Wandschlitz'}:{brak:'Brak',kratka:'Kratka drewniana (laser)',szczelina:'Szeroka szczelina inox',dwie:'Dwie szczeliny inox',perfo:'Blacha perforowana inox',tyl:'Ukryta szczelina przy ścianie'};}
// ---- sill export: whole continuous sill 1:1 (mm) with cut-outs + laser grille inserts (split ≤ 750 mm) ----
function noCov(){return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 80"><rect width="200" height="80" fill="#f3efe8"/><text x="100" y="42" font-family="Helvetica, Arial, sans-serif" font-size="7" fill="#6b645b" text-anchor="middle">${P.lang==='de'?'Keine Verkleidung an dieser Wand':'Na tej ścianie nie ma obudowy'}</text></svg>`;}
function sillSVG(){const SD=DIM.depth+4,mm=v=>(v*10).toFixed(1),o=[],blue=[];let oy=0,maxW=0,ins='';
  for(const run of CUR.runs){const x0=run.x0-2,len=run.x1-run.x0+4;maxW=Math.max(maxW,len);
    o.push(`<rect x="0" y="${mm(oy)}" width="${mm(len)}" height="${mm(SD)}" fill="none" stroke="#0000ff" stroke-width="0.2"/>`);
    blue.push(`<text x="0" y="${mm(oy)-3}" font-size="9" fill="#0000ff">${P.lang==='de'?'Fensterbank':'Parapet'} ${run.keys.join('–')}: ${mm(len)} × ${mm(SD)} mm</text>`);
    for(const k of run.keys){const c=COV[k],L=outLen(c.W,k),rx=c.x+(c.W-L)/2-x0;for(const r of ventRects(c.W,k)){
      const rr=OUTS[P.sillVent].mat==='inox'&&P.sillVent!=='perfo'?Math.min(r.w/2,1):0;o.push(`<rect x="${mm(rx)}" y="${mm(oy+r.y0)}" width="${mm(L)}" height="${mm(r.w)}"${rr?` rx="${mm(rr)}"`:''} fill="none" stroke="#ff0000" stroke-width="0.2"/>`);
      blue.push(`<text x="${mm(rx)}" y="${mm(oy+r.y0)-2}" font-size="7" fill="#0000ff">${k}: ${mm(L)} × ${mm(r.w)} mm</text>`);}}
    oy+=SD+8;}
  let iy=oy;
  if(P.sillVent==='kratka'){const seg=75;for(const k in COV){const L=outLen(COV[k].W,k)+1.2,nseg=Math.ceil(L/seg),sl=L/nseg,w=ow('kratka')+1.2;let ix=0;
    for(let s=0;s<nseg;s++){ins+=`<rect x="${mm(ix)}" y="${mm(iy)}" width="${mm(sl)}" height="${mm(w)}" fill="none" stroke="#ff0000" stroke-width="0.2"/>`;
      const n=Math.floor((sl-2)/2.2);for(let i=0;i<n;i++){const xx=ix+1.2+i*2.2;ins+=`<rect x="${mm(xx)}" y="${mm(iy+1.2)}" width="${mm(1.3)}" height="${mm(w-2.4)}" rx="3" fill="none" stroke="#ff0000" stroke-width="0.2"/>`;}
      ins+=`<text x="${mm(ix)}" y="${mm(iy)-3}" font-size="8" fill="#0000ff">${k}${nseg>1?'-'+(s+1):''}</text>`;ix+=sl+2;maxW=Math.max(maxW,ix);}iy+=w+5;}}
  const Hmm=(iy+2)*10,Wmm=Math.max(10,maxW)*10;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${Wmm.toFixed(1)}mm" height="${Hmm.toFixed(1)}mm" viewBox="0 0 ${Wmm.toFixed(1)} ${Hmm.toFixed(1)}">\n<!-- IX AI Software · ${P.sillVent} · czerwony = cięcie, niebieski = opis/obrys -->\n${o.join('\n')}\n${blue.join('\n')}\n${ins}\n</svg>\n`;}
// panels between covers (full front board or flat wall panel), outlines + socket cut-outs, mm
function panelsSVG(){const mm=v=>(v*10).toFixed(1),o=[];let oy=0,maxW=0;
  for(const g of CUR.gaps){if(g.g.mode!=='full'&&g.g.mode!=='panel')continue;const full=g.g.mode==='full',w=full?g.xb-g.xa:g.xb-g.xa-3,h=full?SU:SU-14,n=+g.g.sock||0;maxW=Math.max(maxW,w);
    o.push(`<text x="0" y="${mm(oy)-3}" font-size="9" fill="#0000ff">${g.a}–${g.b} · ${full?(P.lang==='de'?'Frontplatte':'płyta frontu'):(P.lang==='de'?'Wandkassette':'kaseton na ścianę')} ${mm(w)} × ${mm(h)} mm</text>`);
    o.push(`<rect x="0" y="${mm(oy)}" width="${mm(w)}" height="${mm(h)}" fill="none" stroke="#ff0000" stroke-width="0.2"/>`);
    const cy=oy+h-(full?36:36-11)+4.3-8.6/2;for(let i=0;i<n;i++){const cx=w/2+(i-(n-1)/2)*9.2;o.push(`<rect x="${mm(cx-4.1)}" y="${mm(cy-4.1+4.3)}" width="82" height="82" rx="4" fill="none" stroke="#ff0000" stroke-width="0.2"/>`);}
    oy+=h+8;}
  if(!o.length)return null;const Wmm=maxW*10,Hmm=oy*10;
  return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${Wmm.toFixed(1)}mm" height="${Hmm.toFixed(1)}mm" viewBox="0 0 ${Wmm.toFixed(1)} ${Hmm.toFixed(1)}">\n<!-- IX AI Software · kasetony · otwory na gniazdka 82 × 82 mm -->\n${o.join('\n')}\n</svg>\n`;}
