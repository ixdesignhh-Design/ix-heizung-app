// ---- drawing engine (all units in cm) ----
const COV={A:{W:150,x:30,win:130},B:{W:118,x:240,win:100},C:{W:96,x:420,win:80}};
let H=77,SU=82,WALL=560,GAPS=[60,62],PLH=7;
const DIMS_DEF={sill:58,rad:50,radB:6,A:160,B:120,C:96,g1:60,g2:62,depth:21,winTop:255,ceil:320};
let DIM=Object.assign({},DIMS_DEF);
function updPLH(){PLH=P.inlet==='brak'?7:Math.max(7,inTopY()+1.5);}
function applyDims(){SU=DIM.sill;H=DIM.sill-5;}
applyDims();
const P={frame:5,ch:0,led:false,ledColor:'#ffcf8a',kas:'BC'};let LEDI=[];               // frame width (cm), bridge change (mm, total)
function geom(style,key){const c=COV[key],S=P.frame,M=Math.max(3,S-1),ref=REFW[style]||33;let n=Math.max(1,Math.round((c.W-2*S+M)/(ref+M)));
  while(n<12&&(c.W-2*S-(n-1)*M)/n+2>78)n++;
  const fw=(c.W-2*S-(n-1)*M)/n,FH=Math.max(8,H-PLH-2*S),uniq=style==='kamyki'||style==='liscie'||style==='sceny',fields=[];
  for(let j=0;j<n;j++)fields.push([symFor(style,fw,FH,uniq?key+j:'x'),0]);
  return {W:c.W,n,S,M,fw,FH,fields}}
const f2=v=>(+v).toFixed(2);
function morph(r){ // r in cm, +dilate (thicker bars) / -erode
  if(Math.abs(r)<1e-4)return '';
  return `<feMorphology in="SourceGraphic" operator="${r>0?'dilate':'erode'}" radius="${f2(Math.abs(r))}" result="m"/>`;}
function commonDefs(style){
  const r=P.ch/20;
  return `<defs>
${viewDefs()}
<linearGradient id="floor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9c7350"/><stop offset="1" stop-color="#7d5a3e"/></linearGradient>
<radialGradient id="wallsh" cx="50%" cy="0%" r="90%"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".05"/></radialGradient>
<linearGradient id="und" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9d2c6"/><stop offset="1" stop-color="#ece6dc"/></linearGradient>
<pattern id="fins" width="1.6" height="10" patternUnits="userSpaceOnUse"><rect width="1.6" height="10" fill="#8a8379"/><rect x="0.45" width="0.7" height="10" fill="#aaa397"/><rect x="0.45" width="0.12" height="10" fill="#c4bdb1"/></pattern>
<linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".55"/><stop offset=".22" stop-color="#000" stop-opacity=".12"/><stop offset=".8" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient>
<linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".07"/></linearGradient>
${matDefs()}
<filter id="pf" x="-5%" y="-5%" width="110%" height="110%">${morph(r)}<feDropShadow in="${Math.abs(r)<1e-4?'SourceGraphic':'m'}" dx="0.1" dy="0.16" stdDeviation="0.1" flood-color="#000" flood-opacity=".6"/></filter>
<filter id="pfm" x="-5%" y="-5%" width="110%" height="110%">${morph(r)||'<feOffset dx="0" dy="0"/>'}</filter>
<radialGradient id="ledg" cx="50%" cy="55%" r="70%"><stop offset="0" stop-color="${P.ledColor}" stop-opacity="1"/><stop offset=".7" stop-color="${P.ledColor}" stop-opacity=".85"/><stop offset="1" stop-color="${P.ledColor}" stop-opacity=".55"/></radialGradient>
<filter id="ledb" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="0.9"/></filter>
<filter id="soft" x="-10%" y="-10%" width="120%" height="140%"><feDropShadow dx="0" dy="0.35" stdDeviation="0.45" flood-color="#000" flood-opacity=".22"/></filter>
${takeDefs()}</defs>`;}
let UID=0;
function field(style,id,flip,x,y,w,h){
  const u='c'+(UID++);let tr='';
  if(flip===1)tr=` transform="translate(${f2(2*x+w)} 0) scale(-1 1)"`;
  if(flip===2)tr=` transform="translate(${f2(2*x+w)} ${f2(2*y+h)}) scale(-1 -1)"`;
  return `<clipPath id="${u}"><rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}"/></clipPath>
<g clip-path="url(#${u})"><rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="url(#fins)"/><rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="url(#deep)"/>
<g filter="url(#pf)"><path d="M${f2(x-3)} ${f2(y-3)}h${f2(w+6)}v${f2(h+6)}h${f2(-w-6)}zM${f2(x)} ${f2(y)}v${f2(h)}h${f2(w)}v${f2(-h)}z" fill-rule="evenodd" style="fill:var(--plate)"/><use href="#${id}" x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}"${tr}/></g></g>
<rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="0.3"/>`+(P.led?ledMask(u,id,tr,x,y,w,h):'');}
function ledMask(u,id,tr,x,y,w,h){LEDI.push({t:'f',u,x,y,w,h});
  return `<mask id="mk${u}" maskUnits="userSpaceOnUse" x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}"><rect x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}" fill="#fff"/><g style="--plate:#000" filter="url(#pfm)"><use href="#${id}" x="${f2(x)}" y="${f2(y)}" width="${f2(w)}" height="${f2(h)}"${tr}/></g></mask>`;}
function ledLayer(){if(!P.led){LEDI=[];return ''}const c=P.ledColor,o=[`<rect x="-300" y="-300" width="3000" height="1200" fill="#0a0d16" opacity=".62" pointer-events="none"/>`],g=[];
  for(const it of LEDI){if(it.t==='f'){g.push(`<g mask="url(#mk${it.u})"><rect x="${f2(it.x)}" y="${f2(it.y)}" width="${f2(it.w)}" height="${f2(it.h)}" fill="url(#ledg)"/></g>`)}
    else if(it.t==='v'){g.push(`<rect x="${f2(it.x)}" y="${f2(it.y)}" width="${f2(it.w)}" height="${f2(it.h)}" rx="${f2(it.h/2)}" fill="${c}" opacity=".9"/>`);o.push(`<ellipse cx="${f2(it.x+it.w/2)}" cy="${f2(it.y-2)}" rx="${f2(it.w/2)}" ry="4" fill="${c}" opacity=".35" filter="url(#ledb)"/>`)}
    else if(it.t==='p'){o.push(`<ellipse cx="${f2(it.x)}" cy="${f2(it.y)}" rx="${f2(it.w)}" ry="3.2" fill="${c}" opacity=".55" filter="url(#ledb)"/>`)}}
  LEDI=[];
  return o.join('')+`<g>${g.join('')}</g><g filter="url(#ledb)" opacity=".75">${g.join('').replace(/mask="url\(#mk/g,'mask="url(#mk')}</g>`;}
function band(x0,y0,w,h,o,i,a,b){const X0=x0-o,Y0=y0-o,X1=x0+w+o,Y1=y0+h+o,a0=x0-i,b0=y0-i,a1=x0+w+i,b1=y0+h+i;const p=q=>q.map(v=>v.map(f2).join(',')).join(' ');
  return `<polygon points="${p([[X0,Y0],[X1,Y0],[a1,b0],[a0,b0]])}" fill="#000" fill-opacity="${a}"/><polygon points="${p([[X0,Y0],[a0,b0],[a0,b1],[X0,Y1]])}" fill="#000" fill-opacity="${(a*.7).toFixed(3)}"/><polygon points="${p([[X0,Y1],[a0,b1],[a1,b1],[X1,Y1]])}" fill="#fff" fill-opacity="${b}"/><polygon points="${p([[X1,Y0],[X1,Y1],[a1,b1],[a1,b0]])}" fill="#fff" fill-opacity="${(b*.7).toFixed(3)}"/>`;}
function frezy(x,y,w,h){const k=Math.min(1,P.frame/5);
  return `<g class="fz fz-faza">${band(x,y,w,h,1.2*k,0,.16,.6)}</g><g class="fz fz-wal">${band(x,y,w,h,1.1*k,.55*k,.05,.35)}${band(x,y,w,h,.55*k,0,.18,.65)}</g><g class="fz fz-klasyk">${band(x,y,w,h,1.7*k,1.15*k,.12,.5)}${band(x,y,w,h,1.15*k,.6*k,.03,.15)}${band(x,y,w,h,.6*k,0,.2,.65)}</g><g class="fz fz-rowek"><rect x="${f2(x-1.8*k)}" y="${f2(y-1.8*k)}" width="${f2(w+3.6*k)}" height="${f2(h+3.6*k)}" fill="none" stroke="#000" stroke-opacity=".32" stroke-width=".3"/><rect x="${f2(x-1.55*k)}" y="${f2(y-1.55*k)}" width="${f2(w+3.1*k)}" height="${f2(h+3.1*k)}" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width=".18"/></g>`;}
function plinthCut(x0,W,Y){const i=P.inlet,h=inHgt(),sp=inSpan(W),a0=x0+sp.x,a1=a0+sp.len;
  if(i==='luk'){const e=Math.min(6,sp.len/4);return `<path d="M${f2(a0)} ${Y(0)}V${Y(.29*h)}C${f2(a0+e/2)} ${Y(.33*h)} ${f2(a0+e)} ${Y(h)} ${f2((a0+a1)/2)} ${Y(h)}C${f2(a1-e)} ${Y(h)} ${f2(a1-e/2)} ${Y(.33*h)} ${f2(a1)} ${Y(.29*h)}V${Y(0)}Z" fill="#5f574e"/>`;}
  if(i==='szczelina')return `<rect x="${f2(a0)}" y="${Y(h)}" width="${f2(sp.len)}" height="${h}" fill="#4a443d"/><rect x="${f2(a0)}" y="${Y(h)}" width="${f2(sp.len)}" height="${Math.min(2.5,h)}" fill="#000" opacity=".35"/>`;
  if(i==='kratka'){let s=`<rect x="${f2(a0)}" y="${Y(h+.8)}" width="${f2(sp.len)}" height="${h}" fill="#4a443d"/>`;for(let xx=a0+1.2;xx<a1-1;xx+=2.2)s+=`<rect x="${f2(xx+1.3)}" y="${Y(h+.8)}" width=".9" height="${h}" style="fill:var(--cover)"/>`;return s;}
  return '';}
function cover(style,key,x0,Y){
  const g=geom(style,key),W=g.W,o=[];
  o.push(`<rect x="${x0}" y="${Y(SU)}" width="${W}" height="${SU}" style="fill:var(--cover)" stroke="#bfb7aa" stroke-width="0.25"/>`);
  o.push(`<rect x="${x0}" y="${Y(SU)}" width="${W}" height="${SU}" fill="url(#lit)"/>`);
  o.push(plinthCut(x0,W,Y));
  o.push(`<line x1="${x0}" y1="${Y(PLH)}" x2="${x0+W}" y2="${Y(PLH)}" stroke="#000" stroke-opacity=".12" stroke-width="0.25"/>`);
  o.push(`<rect x="${x0-1}" y="${Y(H)}" width="${W+2}" height="1.6" rx="0.4" style="fill:var(--cover-hi)" stroke="#bfb7aa" stroke-width="0.2"/>`);
  o.push(`<rect class="vent" x="${x0+7}" y="${Y(SU-1.1)}" width="${W-14}" height="2.8" rx="1.4" fill="url(#fins)" stroke="#2f2b27" stroke-opacity=".5" stroke-width=".25"/><rect class="vent" x="${x0+7}" y="${Y(SU-1.1)}" width="${W-14}" height="2.8" rx="1.4" fill="url(#deep)"/>`);
  if(P.led){LEDI.push({t:'v',x:x0+7,y:Y(SU-1.1),w:W-14,h:2.8});if(P.inlet!=='brak')LEDI.push({t:'p',x:x0+W/2,y:Y(0)+0.5,w:(W-18)/2});}
  for(let j=0;j<g.n;j++){const fx=x0+g.S+j*(g.fw+g.M),fy=Y(PLH+g.S+g.FH);const [id,fl]=g.fields[j];
    o.push(field(style,id,fl,fx,fy,g.fw,g.FH));o.push(frezy(fx,fy,g.fw,g.FH));}
  return o.join('');}
function infill(xa,xb,Y,sock){const w=xb-xa,S=P.frame,o=[];
  o.push(`<rect x="${xa}" y="${Y(SU)}" width="${w}" height="${SU}" style="fill:var(--cover)" stroke="#bfb7aa" stroke-width="0.25"/><rect x="${xa}" y="${Y(SU)}" width="${w}" height="${SU}" fill="url(#lit)"/>`);
  o.push(`<line x1="${xa}" y1="${Y(PLH)}" x2="${xb}" y2="${Y(PLH)}" stroke="#000" stroke-opacity=".12" stroke-width="0.25"/><line x1="${xa}" y1="${Y(H)}" x2="${xb}" y2="${Y(H)}" stroke="#000" stroke-opacity=".12" stroke-width="0.25"/>`);
  const px=xa+S,py=Y(H-S),pw=w-2*S,ph=H-PLH-2*S;
  o.push(`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="0.3"/>`+frezy(px,py,pw,ph));
  o.push(sockets(xa,xb,Y,sock===true?2:(+sock||0)));
  return o.join('');}
function sill(x0,W,Y){return `<rect x="${x0-2}" y="${Y(SU+4)}" width="${W+4}" height="4" rx="1" fill="#ffffff" stroke="#bfb7aa" stroke-width="0.25" filter="url(#soft)"/>`;}
function windowEl(cx,w,Y,top,botH){const x=cx-w/2,tw=8,b=Y(botH??SU+4),fr=5.5,sw=(w-3*fr)/2,ht=b-top;
  let s=`<rect x="${x-tw}" y="${top-tw}" width="${w+2*tw}" height="${ht+tw}" fill="#fdfcf9" stroke="#d3ccbf" stroke-width="0.3"/><rect x="${x-tw+2.2}" y="${top-tw+2.2}" width="${w+2*tw-4.4}" height="${ht+tw-2.2}" fill="none" stroke="#e1dbcf" stroke-width="0.35"/>`;
  s+=`<rect x="${x-tw-3}" y="${top-tw-7}" width="${w+2*tw+6}" height="5" rx="0.6" fill="#fbfaf6" stroke="#cfc8bb" stroke-width="0.3"/><rect x="${x-tw-1.5}" y="${top-tw-2.6}" width="${w+2*tw+3}" height="2.6" fill="#f3efe8" stroke="#d6cfc3" stroke-width="0.25"/>`;
  s+=`<rect x="${x}" y="${top}" width="${w}" height="${ht}" fill="#f4f1ea"/>`;
  const tr=top+Math.min(55,ht*.28);
  for(let i=0;i<2;i++){const gx=x+fr+i*(sw+fr);const pane=(px,py,pw,ph)=>`<rect x="${f2(px)}" y="${f2(py)}" width="${f2(pw)}" height="${f2(ph)}" fill="url(#glass)"/><rect x="${f2(px)}" y="${f2(py)}" width="${f2(pw)}" height="${f2(ph)}" fill="#dfe9ee" opacity=".1"/><rect x="${f2(px)}" y="${f2(py)}" width="${f2(pw)}" height="${f2(ph)}" fill="url(#glsh)"/><rect x="${f2(px)}" y="${f2(py)}" width="${f2(pw)}" height="${f2(ph)}" fill="url(#glref)"/><rect x="${f2(px+.4)}" y="${f2(py+.4)}" width="${f2(pw-.8)}" height="${f2(ph-.8)}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width=".35"/><rect x="${f2(px)}" y="${f2(py)}" width="${f2(pw)}" height="${f2(ph)}" fill="none" stroke="#b9b1a4" stroke-width="0.35"/>`;
    s+=pane(gx,top+fr,sw,tr-top-fr*1.5)+pane(gx,tr+fr*.5,sw,b-tr-fr*1.5)+(i?'':`<rect x="${f2(gx+sw+fr/2-.5)}" y="${f2((tr+b)/2-4)}" width="1" height="8" rx=".4" fill="#c9b27a" stroke="#8d7a4e" stroke-width=".15"/>`);}
  return s;}
function lbl(x,y,t,s=4.6,c='#fff8ef'){return `<text x="${x}" y="${y}" font-family="Helvetica, Arial, sans-serif" font-size="${s}" font-weight="600" fill="${c}" text-anchor="middle">${t}</text>`;}
function doorEl(x,w,h,Y,lv){const t=8,o=[];lv=lv==2||(lv==null&&w>=120)?2:1;
  o.push(`<rect x="${f2(x-t)}" y="${Y(h+t+26)}" width="${f2(w+2*t)}" height="${f2(h+t+26)}" fill="#fdfcf9" stroke="#d3ccbf" stroke-width="0.3"/><rect x="${f2(x-t-3)}" y="${Y(h+t+30)}" width="${f2(w+2*t+6)}" height="4.5" fill="#fbfaf6" stroke="#cfc8bb" stroke-width="0.3"/><rect x="${f2(x)}" y="${Y(h+24)}" width="${f2(w)}" height="20" fill="#f7f4ee" stroke="#ddd5c8" stroke-width="0.35"/>`);
  const lw=w/lv;for(let k=0;k<lv;k++){const lx=x+k*lw,fr=8.5,gx=lx+fr,gw=lw-2*fr,gy0=h*.36,gy1=h-fr,cols=lw>70?3:2,rows=5,cw=gw/cols,rh=(gy1-gy0)/rows;
    o.push(`<rect x="${f2(lx)}" y="${Y(h)}" width="${f2(lw)}" height="${f2(h)}" fill="#f8f6f1" stroke="#cfc8bb" stroke-width="0.35"/><rect x="${f2(gx)}" y="${Y(gy0-4)}" width="${f2(gw)}" height="${f2(gy0-4-fr)}" fill="none" stroke="#ddd5c8" stroke-width="0.6"/>`);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const px=gx+i*cw+1,py=gy0+j*rh+1;o.push(`<rect x="${f2(px)}" y="${Y(py+rh-2)}" width="${f2(cw-2)}" height="${f2(rh-2)}" fill="#cfd3d1" stroke="#b9b3a8" stroke-width="0.3"/><path d="M${f2(px+1)} ${Y(py+rh*.3)}q${f2((cw-4)/2)} ${f2(-rh*.25)} ${f2(cw-4)} 0" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width=".5"/>`);}
    const hx=lv===2?(k===0?lx+lw-4:lx+4):lx+lw-6;o.push(`<rect x="${f2(hx-1)}" y="${Y(108)}" width="2" height="9" rx=".5" fill="#2b2b2b"/>`);}
  return o.join('');}
function fireEl(x,w,h,Y,CE){const o=[],cw=Math.max(30,w*.42),cx=x+(w-cw)/2+w*.08,fb=[x+w*.1,26,w*.66,Math.min(48,h*.4)];
  o.push(`<defs><radialGradient id="flm${Math.round(x)}" cx="50%" cy="85%" r="70%"><stop offset="0" stop-color="#fff2b0"/><stop offset=".35" stop-color="#ffb43a"/><stop offset=".7" stop-color="#e2561c"/><stop offset="1" stop-color="#2a1208"/></radialGradient></defs>`);
  o.push(`<rect x="${f2(cx)}" y="${Y(CE)}" width="${f2(cw)}" height="${f2(CE-h)}" fill="#f7f6f3" stroke="#d6d0c6" stroke-width="0.3"/>`);
  o.push(`<rect x="${f2(x)}" y="${Y(h)}" width="${f2(w)}" height="${f2(h-4)}" fill="#fbfaf8" stroke="#d6d0c6" stroke-width="0.3"/><rect x="${f2(x+2)}" y="${Y(4)}" width="${f2(w-4)}" height="4" fill="#2a2522"/><rect x="${f2(x+2)}" y="${Y(4.5)}" width="${f2(w-4)}" height="2" fill="#ffc46b" opacity=".8"/>`);
  o.push(`<rect x="${f2(fb[0]-1.5)}" y="${Y(fb[1]+fb[3]+1.5)}" width="${f2(fb[2]+3)}" height="${f2(fb[3]+3)}" fill="#141210"/><rect x="${f2(fb[0])}" y="${Y(fb[1]+fb[3])}" width="${f2(fb[2])}" height="${f2(fb[3])}" fill="url(#flm${Math.round(x)})"/>`);
  o.push(`<rect x="${f2(x+w*.8)}" y="${Y(h-14)}" width="${f2(w*.14)}" height="22" fill="#3a332c"/><circle cx="${f2(x+w*.87)}" cy="${Y(h-30)}" r="3" fill="#55703f"/>`);
  return o.join('');}
function wallPanel(xa,xb,Y,sock){const w=xb-xa,y0=11,y1=SU-3,S=Math.min(P.frame,w/6),o=[];if(w<8)return '';
  o.push(`<rect x="${f2(xa+1.5)}" y="${Y(y1)}" width="${f2(w-3)}" height="${f2(y1-y0)}" style="fill:var(--cover)" stroke="#bfb7aa" stroke-width="0.25" filter="url(#soft)"/><rect x="${f2(xa+1.5)}" y="${Y(y1)}" width="${f2(w-3)}" height="${f2(y1-y0)}" fill="url(#lit)"/>`);
  const px=xa+1.5+S,pw=w-3-2*S,py=Y(y1-S),ph=y1-y0-2*S;if(pw>4&&ph>4)o.push(`<rect x="${f2(px)}" y="${f2(py)}" width="${f2(pw)}" height="${f2(ph)}" fill="none" stroke="#000" stroke-opacity=".16" stroke-width="0.3"/>`+frezy(px,py,pw,ph));
  o.push(sockets(xa,xb,Y,sock));return o.join('');}
function sockets(xa,xb,Y,n){if(!n)return '';const cx=(xa+xb)/2,o=[];for(let i=0;i<n;i++){const dx=(i-(n-1)/2)*9.2;o.push(`<rect x="${f2(cx+dx-4.3)}" y="${Y(36)}" width="8.6" height="8.6" rx="0.8" fill="#fdfdfb" stroke="#b9b2a6" stroke-width="0.25"/><circle cx="${f2(cx+dx)}" cy="${Y(31.7)}" r="2.6" fill="none" stroke="#b9b2a6" stroke-width="0.25"/>`);}return o.join('');}
function corbel(x,Y){const h=16,w=5;return `<path d="M${f2(x-w/2)} ${Y(SU)}h${w}v2.2c0 3.5 -1.2 5.2 -2 7.2c-.8 2 -.8 4.6 -.4 6.6h-1.2c.4 -2.2 .2 -4.4 -.6 -6.6c-.8 -2.1 -1.8 -3.8 -1.8 -7.2z" style="fill:var(--cover)" stroke="#a99f90" stroke-width="0.25" filter="url(#soft)"/>`;}
function corbelsFor(xa,xb){const L=xb-xa;if(L<25)return [];const n=Math.max(1,Math.ceil(L/60)-(L<=60?0:0)),o=[];if(L<=60)return [(xa+xb)/2];for(let i=1;i<n;i++)o.push(xa+L*i/n);return o.length?o:[(xa+xb)/2];}
function svgWall(style,crop){const CE=DIM.ceil,Y=h=>CE-h,o=[],Wl=WALL;
  o.push(`<rect x="0" y="0" width="${Wl}" height="${CE}" fill="#f3efe8"/><rect x="0" y="0" width="${Wl}" height="${CE}" fill="url(#wallsh)"/>`);
  o.push(`<rect x="0" y="0" width="${Wl}" height="9" fill="#fbfaf6"/><rect x="0" y="9" width="${Wl}" height="3" fill="#ece6dc"/><rect x="0" y="12" width="${Wl}" height="1.6" fill="#fbfaf6" stroke="#d8d1c5" stroke-width="0.2"/><line x1="0" y1="9" x2="${Wl}" y2="9" stroke="#d3ccbf" stroke-width="0.3"/>`);
  o.push(`<rect x="0" y="${Y(10)}" width="${Wl}" height="10" fill="#fbf9f5" stroke="#d6cfc3" stroke-width="0.25"/>`);
  for(const w of CUR.wins)o.push(windowEl(w.x+w.w/2,w.w,Y,Y(w.top),w.bot));
  for(const d of CUR.doors)o.push(doorEl(d.x,d.w,d.h||210,Y,d.lv));
  for(const f of CUR.fires||[])o.push(fireEl(f.x,f.w,f.h||115,Y,CE));
  o.push(`<g filter="url(#soft)">`);for(const k in COV)o.push(cover(styleOf(k),k,COV[k].x,Y));
  for(const g of CUR.gaps){if(g.g.mode==='full')o.push(infill(g.xa,g.xb,Y,g.g.sock));}o.push(`</g>`);
  for(const g of CUR.gaps){if(g.g.mode==='panel')o.push(wallPanel(g.xa,g.xb,Y,g.g.sock));else if(g.g.mode==='wall')o.push(sockets(g.xa,g.xb,Y,g.g.sock));
    if((g.g.mode==='panel'||g.g.mode==='wall')&&g.g.sup==='kon')for(const x of corbelsFor(g.xa,g.xb))o.push(corbel(x,Y));}
  for(const r of CUR.runs)o.push(sill(r.x0,r.x1-r.x0,Y));
  o.push(`<rect x="0" y="${CE}" width="${Wl}" height="14" fill="url(#floor)"/>`);
  for(let xx=-14;xx<Wl;xx+=7)o.push(`<path d="M${xx} ${CE}l7 7l-7 7" fill="none" stroke="#6e4f37" stroke-width="0.25" opacity=".5"/>`);
  for(const k in COV){const c=COV[k];o.push(lbl(c.x+c.W/2,CE+9.2,`${k} · ${c.W} × ${SU} cm`));}
  let vb=`0 0 ${Wl} ${CE+14}`;
  if(crop!=null){const g=CUR.gaps[crop]||CUR.gaps[0];if(g){const xa=g.xa,xb=g.xb,pad=Math.max(16,(xb-xa)*.35),top=Y(SU+14);vb=`${f2(xa-pad)} ${f2(top)} ${f2(xb-xa+2*pad)} ${f2(CE+3-top)}`;}}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" role="img" aria-label="Wall">${commonDefs(style)}${o.join('')}${ledLayer()}</svg>`;}
function svgClose(style){const k=PRJ.act.cov,Y=h=>100-h,x0=10,c=COV[k],W=c?c.W:100,o=[],R=x0+W+10,top=100-SU-10;
  const gl=CUR.gaps.find(g=>g.b===k),gr=CUR.gaps.find(g=>g.a===k),side=(g,xa,xb)=>!g||g.g.mode==='sep'?'':g.g.mode==='full'?infill(xa,xb,Y):g.g.mode==='panel'?wallPanel(xa,xb,Y,0):'';
  o.push(`<rect x="-6" y="${top}" width="${R+12}" height="${SU+13}" fill="#f3efe8"/><rect x="-6" y="${Y(10)}" width="${R+12}" height="10" fill="#fbf9f5"/>`);
  o.push(`<g filter="url(#soft)">`,side(gl,-6,x0),side(gr,x0+W,R+6),c?cover(styleOf(k),k,x0,Y):'',`</g>`,sill((gl&&gl.g.mode!=='sep')?-6:x0,(gl&&gl.g.mode!=='sep'?x0+6:0)+W+((gr&&gr.g.mode!=='sep')?16:0),Y),`<rect x="-6" y="100" width="${R+12}" height="3" fill="url(#floor)"/>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 ${top} ${R} ${SU+13}" role="img" aria-label="Close-up">${commonDefs(style)}${o.join('')}${ledLayer()}</svg>`;}
function sideGeom(){const Dp=DIM.depth,S=Math.min(P.frame,Dp/4),fw=Math.max(5,Dp-2*S),fh=Math.max(8,H-PLH-2*S),tx=S+(Dp-2*S)/2,ty=Math.min(H-S-4.5,Math.max(PLH+S+4.5,DIM.radB+DIM.rad-7));return {Dp,S,fx:S,fw,fh,fy0:PLH+S,tx,ty};}
function sideBoard(Y,sg,withHead){const {Dp,S,fx,fw,fh,fy0,tx,ty}=sg,top=Y(SU),bot=Y(0),fy=Y(fy0+fh);
  let d=`M0 ${top}H${Dp}V${bot}H8V${Y(9)}H0Z M${fx} ${fy}v${fh}h${fw}v${-fh}Z`;
  const o=[`<path d="${d}" fill-rule="evenodd" style="fill:var(--cover)" stroke="#8f887e" stroke-width="0.3"/><path d="${d}" fill-rule="evenodd" fill="url(#lit)"/>`];
  o.push(`<line x1="8" y1="${Y(PLH)}" x2="${Dp}" y2="${Y(PLH)}" stroke="#000" stroke-opacity=".12" stroke-width="0.25"/><line x1="0" y1="${Y(H)}" x2="${Dp}" y2="${Y(H)}" stroke="#000" stroke-opacity=".12" stroke-width="0.25"/>`);
  o.push(frezy(fx,fy,fw,fh));
  // round opening for the thermostat head, with a solid ring inside the pattern
  o.push(`<circle cx="${f2(tx)}" cy="${f2(Y(ty))}" r="4.7" style="fill:var(--plate)" stroke="#000" stroke-opacity=".15" stroke-width=".2"/><circle cx="${f2(tx)}" cy="${f2(Y(ty))}" r="3.5" fill="#4e4841"/>`);
  if(withHead)o.push(`<circle cx="${f2(tx)}" cy="${f2(Y(ty))}" r="2.7" fill="#f6f4ef" stroke="#a49c90" stroke-width="0.2"/>`+Array.from({length:12},(_,q)=>{const a=q*Math.PI/6;return `<line x1="${f2(tx+1.2*Math.cos(a))}" y1="${f2(Y(ty)+1.2*Math.sin(a))}" x2="${f2(tx+2.5*Math.cos(a))}" y2="${f2(Y(ty)+2.5*Math.sin(a))}" stroke="#bdb5a8" stroke-width="0.18"/>`}).join(''));
  return o.join('');}
function svgSide(style){const Y=h=>100-h,sg=sideGeom(),{Dp,fx,fw,fh,fy0,tx,ty}=sg,fy=Y(fy0+fh),o=[],top=100-SU-14,VW=Dp+52;
  o.push(`<rect x="-16" y="${top}" width="${VW+16}" height="${SU+17}" fill="#f3efe8"/><pattern id="hatch" width="2" height="2" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2" height="2" fill="#e7e1d6"/><line x1="0" y1="0" x2="0" y2="2" stroke="#c9c0b2" stroke-width="0.4"/></pattern>`);
  o.push(`<rect x="-10" y="${top}" width="10" height="${SU+14}" fill="url(#hatch)" stroke="#a79e90" stroke-width="0.25"/><rect x="-16" y="100" width="${VW+16}" height="3" fill="url(#floor)"/>`);
  for(const cx of[2.6,5.6])o.push(`<circle cx="${cx}" cy="${Y(4.5)}" r="1.3" fill="#fff" stroke="#8f887e" stroke-width="0.25"/>`);
  o.push(field(style,symFor(style,fw,fh,'S'),0,fx,fy,fw,fh));
  o.push(`<g filter="url(#soft)">${sideBoard(Y,sg,true)}</g>`);
  o.push(`<path d="M-10 ${Y(SU+4)}H${Dp+1.5}Q${Dp+4} ${Y(SU+4)} ${Dp+4} ${Y(SU+2)}Q${Dp+4} ${Y(SU)} ${Dp+1.5} ${Y(SU)}H-10Z" fill="#fff" stroke="#a79e90" stroke-width="0.3" filter="url(#soft)"/>`);
  const L=(x,y,t,c='#4a453f',w=500)=>`<text x="${x}" y="${y}" font-family="Helvetica, Arial, sans-serif" font-size="2.2" font-weight="${w}" fill="${c}">${t}</text>`,lx=Dp+5;
  o.push(`<line x1="${f2(tx+4.7)}" y1="${f2(Y(ty))}" x2="${lx-.6}" y2="${f2(Y(ty))}" stroke="#8f3f1b" stroke-width="0.15"/>`,L(lx,Y(ty)-.6,'otwór Ø 7 cm','#8f3f1b',600),L(lx,Y(ty)+2.2,'głowica termostatu','#8f3f1b'),L(lx,Y(ty)+4.6,'wystaje na zewnątrz','#8f3f1b'));
  const my=Math.min(Y(fy0+fh*.3),Y(ty)-9>fy?Y(fy0+fh*.3):Y(fy0+fh*.25));
  o.push(`<line x1="${fx+fw}" y1="${f2(my)}" x2="${lx-.6}" y2="${f2(my)}" stroke="#4a453f" stroke-width="0.15"/>`,L(lx,my+.8,'bok ażurowy, ten sam wzór'));
  o.push(`<line x1="7" y1="${Y(4.5)}" x2="${lx-.6}" y2="${Y(4.5)}" stroke="#2f6a99" stroke-width="0.15"/>`,L(lx,Y(4.5)+.8,'wycięcie na rury przy listwie','#2f6a99',600));
  o.push(`<text x="${Dp/2}" y="${Y(SU+4)-4}" font-family="Helvetica, Arial, sans-serif" font-size="2.6" font-weight="600" fill="#8f3f1b" text-anchor="middle">${Dp} cm</text><line x1="0" y1="${Y(SU+4)-3}" x2="${Dp}" y2="${Y(SU+4)-3}" stroke="#b4562c" stroke-width="0.25"/>`);
  o.push(`<line x1="-12" y1="${Y(SU)}" x2="-12" y2="${Y(0)}" stroke="#b4562c" stroke-width="0.25"/><text x="-12.8" y="${Y(SU/2)}" font-family="Helvetica, Arial, sans-serif" font-size="2.6" font-weight="600" fill="#8f3f1b" text-anchor="middle" transform="rotate(-90 -12.8 ${Y(SU/2)})">${SU} cm</text>`);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-16 ${top} ${VW+16} ${SU+17}" role="img" aria-label="Side">${commonDefs(style)}${o.join('')}${ledLayer()}</svg>`;}
// standalone side face (for the 3D view); x=0 is the wall, x=Dp the front
function sideFaceSVG(style,pxPerCm,plateCol,coverCol,led,ledCol){const Y=h=>SU-h,sg=sideGeom(),{Dp,fx,fw,fh,fy0}=sg,id=symFor(style,fw,fh,'S'),fy=Y(fy0+fh);
  SYMUSED=new Set();
  const bg=led?`<rect x="0" y="0" width="${Dp}" height="${SU}" fill="${ledCol}"/>`:`<rect x="0" y="0" width="${Dp}" height="${SU}" fill="#8a8379"/><rect x="0" y="0" width="${Dp}" height="${SU}" fill="url(#deep)"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${Math.round(Dp*pxPerCm)}" height="${Math.round(SU*pxPerCm)}" viewBox="0 0 ${Dp} ${SU}" style="--plate:${plateCol};--cover:${coverCol}"><defs>${symMarkup(id)}<linearGradient id="deep" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient><linearGradient id="lit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".18"/><stop offset="1" stop-color="#000" stop-opacity=".08"/></linearGradient><filter id="pf" x="-5%" y="-5%" width="110%" height="110%">${morph(P.ch/20)||'<feOffset dx="0" dy="0"/>'}<feDropShadow dx="0.1" dy="0.15" stdDeviation="0.1" flood-opacity=".5"/></filter></defs>
${bg}<g filter="url(#pf)"><use href="#${id}" x="${f2(fx)}" y="${f2(fy)}" width="${f2(fw)}" height="${f2(fh)}"/></g>${sideBoard(Y,sg,true).replace(/<g class="fz[^]*?<\/g>/g,'')}</svg>`;}
// ---- standalone plate SVG (black = material) for raster maths and laser export ----
function plateSVG(style,id,flip,w,h,margin,pxPerCm,shadow){
  const r=P.ch/20,W=w+2*margin,Hh=h+2*margin;let tr='';
  if(flip===1)tr=` transform="translate(${f2(w)} 0) scale(-1 1)"`;if(flip===2)tr=` transform="translate(${f2(w)} ${f2(h)}) scale(-1 -1)"`;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${Math.round(W*pxPerCm)}" height="${Math.round(Hh*pxPerCm)}" viewBox="${-margin} ${-margin} ${W} ${Hh}" style="--plate:#000"><defs>${symMarkup(id)}<style>[stroke="#d6d0c6"]{stroke:none}</style><filter id="mf" x="-5%" y="-5%" width="110%" height="110%">${morph(r)||'<feOffset dx="0" dy="0"/>'}</filter><clipPath id="cl"><rect width="${w}" height="${h}"/></clipPath></defs>
<rect x="${-margin}" y="${-margin}" width="${W}" height="${Hh}" fill="#fff"/><path d="M${-margin} ${-margin}h${W}v${Hh}h${-W}zM0 0v${h}h${w}v${-h}z" fill-rule="evenodd" fill="#000"/>
<g clip-path="url(#cl)"><g filter="url(#mf)"><path d="M-3 -3h${w+6}v${h+6}h${-w-6}zM0 0v${h}h${w}v${-h}z" fill-rule="evenodd" fill="#000"/><use href="#${id}" width="${f2(w)}" height="${f2(h)}"${tr}/></g></g></svg>`;}
function setDims(d){Object.assign(DIM,d);applyDims();}
function rasterize(svg,wpx,hpx){return new Promise((res,rej)=>{const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'}));const im=new Image();
  im.onload=()=>{const c=document.createElement('canvas');c.width=wpx;c.height=hpx;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,wpx,hpx);URL.revokeObjectURL(url);res(x.getImageData(0,0,wpx,hpx));};
  im.onerror=e=>{URL.revokeObjectURL(url);rej(e)};im.src=url;});}
async function openFraction(style,key){ // share of the field area that is open
  const g=geom(style,key),pc=14;let tot=0;
  const uniq=[...new Map(g.fields.map(f=>[f[0]+f[1],f])).values()];
  for(const [id,fl] of uniq){const svg=plateSVG(style,id,fl,g.fw,g.FH,0,pc);const wp=Math.round(g.fw*pc),hp=Math.round(g.FH*pc);
    const d=(await rasterize(svg,wp,hp)).data;let w=0;for(let i=0;i<d.length;i+=4)if(d[i]>127)w++;tot+=w/(wp*hp);}
  return tot/uniq.length;}
// marching squares -> closed loops (px coords) ; v: Uint8 0..255 luminance, material dark
function contours(img){const W=img.width,Hh=img.height,d=img.data,G=new Float32Array((W+2)*(Hh+2)).fill(255),gw=W+2;
  for(let y=0;y<Hh;y++)for(let x=0;x<W;x++)G[(y+1)*gw+x+1]=d[(y*W+x)*4];
  const T=127.5,segs=[],ends=new Map();const hid=(x,y)=>'h'+x+','+y,vid=(x,y)=>'v'+x+','+y;
  const pt=(e,x,y)=>{if(e[0]==='h'){const a=G[y*gw+x],b=G[y*gw+x+1];return[x+(T-a)/(b-a),y]}const a=G[y*gw+x],b=G[(y+1)*gw+x];return[x,y+(T-a)/(b-a)]};
  for(let y=0;y<Hh+1;y++)for(let x=0;x<W+1;x++){const tl=G[y*gw+x]<T,tr=G[y*gw+x+1]<T,br=G[(y+1)*gw+x+1]<T,bl=G[(y+1)*gw+x]<T;
    const c=(tl?8:0)|(tr?4:0)|(br?2:0)|(bl?1:0);if(c===0||c===15)continue;
    const t=['h',x,y],b=['h',x,y+1],l=['v',x,y],r=['v',x+1,y];const E={1:[[l,b]],2:[[b,r]],3:[[l,r]],4:[[t,r]],5:[[l,t],[b,r]],6:[[t,b]],7:[[l,t]],8:[[l,t]],9:[[t,b]],10:[[t,r],[l,b]],11:[[t,r]],12:[[l,r]],13:[[b,r]],14:[[l,b]]}[c];
    for(const [p,q] of E){const kp=(p[0]==='h'?hid:vid)(p[1],p[2]),kq=(q[0]==='h'?hid:vid)(q[1],q[2]);const i=segs.length;segs.push([kp,kq,pt(p[0],p[1],p[2]),pt(q[0],q[1],q[2])]);
      (ends.get(kp)||ends.set(kp,[]).get(kp)).push(i);(ends.get(kq)||ends.set(kq,[]).get(kq)).push(i);}}
  const used=new Uint8Array(segs.length),loops=[];
  for(let s=0;s<segs.length;s++){if(used[s])continue;used[s]=1;const loop=[segs[s][2]];let cur=segs[s][1],curP=segs[s][3];const start=segs[s][0];
    while(cur!==start){loop.push(curP);const nx=(ends.get(cur)||[]).find(i=>!used[i]);if(nx===undefined)break;used[nx]=1;const sg=segs[nx];if(sg[0]===cur){cur=sg[1];curP=sg[3]}else{cur=sg[0];curP=sg[2]}}
    if(loop.length>4)loops.push(loop);}
  return loops;}
function rdp(pts,eps){if(pts.length<3)return pts;const keep=new Uint8Array(pts.length);keep[0]=keep[pts.length-1]=1;const st=[[0,pts.length-1]];
  while(st.length){const [a,b]=st.pop();let md=0,mi=-1;const [ax,ay]=pts[a],[bx,by]=pts[b],dx=bx-ax,dy=by-ay,L=Math.hypot(dx,dy)||1;
    for(let i=a+1;i<b;i++){const d=Math.abs(dy*pts[i][0]-dx*pts[i][1]+bx*ay-by*ax)/L;if(d>md){md=d;mi=i}}if(md>eps){keep[mi]=1;st.push([a,mi],[mi,b])}}
  return pts.filter((_,i)=>keep[i]);}
async function laserSVG(style,key,onStep){ // returns {svg, plates, w, h}
  const g=geom(style,key),pc=50,mar=1,gap=1,pw=g.fw+2*mar,ph=g.FH+2*mar;let paths=[];
  for(let j=0;j<g.n;j++){onStep&&onStep(j+1,g.n);const [id,fl]=g.fields[j];const svg=plateSVG(style,id,fl,g.fw,g.FH,mar,pc);
    const img=await rasterize(svg,Math.round(pw*pc),Math.round(ph*pc));const loops=contours(img);const ox=j*(pw+gap)*10;
    for(const L of loops){let k=0,md=0;for(let i=1;i<L.length;i++){const d=Math.hypot(L[i][0]-L[0][0],L[i][1]-L[0][1]);if(d>md){md=d;k=i}}
      const s=rdp(L.slice(0,k+1),0.35).concat(rdp(L.slice(k).concat([L[0]]),0.35).slice(1,-1));paths.push('M'+s.map(p=>((p[0]-1)/pc*10+ox).toFixed(2)+' '+((p[1]-1)/pc*10).toFixed(2)).join('L')+'Z');}}
  const Wmm=(g.n*pw+(g.n-1)*gap)*10,Hmm=ph*10;
  const svg=`<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${Wmm.toFixed(1)}mm" height="${Hmm.toFixed(1)}mm" viewBox="0 0 ${Wmm.toFixed(2)} ${Hmm.toFixed(2)}">\n<!-- IX AI Software · ${style} · obudowa ${key} · ${g.n} płyt ${ (pw*10).toFixed(0)}×${(ph*10).toFixed(0)} mm · szprosy ${P.ch>=0?'+':''}${P.ch} mm · rama ${P.frame} cm -->\n<path d="${paths.join('')}" fill="none" stroke="#ff0000" stroke-width="0.1"/>\n</svg>\n`;
  return {svg,n:g.n,pw:pw*10,ph:ph*10};}
