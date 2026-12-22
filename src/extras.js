// ---- undo / redo, crash-safe restore, quote with cut list, client offer (print / PDF) ----
(function(){
const $=id=>document.getElementById(id),isDE=()=>P.lang==='de',T=(pl,de)=>isDE()?de:pl;
const eur=v=>(Math.round(v*100)/100).toLocaleString(isDE()?'de-DE':'pl-PL',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const n1=v=>(Math.round(v*100)/100).toLocaleString(isDE()?'de-DE':'pl-PL',{maximumFractionDigits:2});
const st={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// ---------- undo / redo ----------
const H={list:[],i:-1,busy:false,t:0};
const keyOf=s=>{const c=JSON.parse(JSON.stringify(s));if(c.ui)delete c.ui.view;return JSON.stringify(c);};
function snap(){if(H.busy)return;let s;try{s=IXT.getState()}catch(e){return}const k=keyOf(s);if(H.i>=0&&H.list[H.i].k===k)return;
  H.list=H.list.slice(0,H.i+1);H.list.push({k,s});if(H.list.length>80)H.list.shift();H.i=H.list.length-1;ub();}
function go(d){const j=H.i+d;if(j<0||j>=H.list.length)return;H.i=j;H.busy=true;const s=JSON.parse(JSON.stringify(H.list[j].s));s.ui=Object.assign({},s.ui,{view:IXT.view});
  try{IXT.setState(s);}finally{setTimeout(()=>{H.busy=false;ub();},0);}window.IX&&IX.toast(d<0?T('Cofnięto','Rückgängig'):T('Przywrócono','Wiederhergestellt'));}
function ub(){const u=$('undoB'),r=$('redoB');if(u)u.disabled=H.i<=0;if(r)r.disabled=H.i>=H.list.length-1;}
const later=()=>{clearTimeout(H.t);H.t=setTimeout(snap,650);};
['change','input','click','pointerup'].forEach(e=>document.addEventListener(e,later));
const acts=document.querySelector('.top .acts');
if(acts){acts.insertAdjacentHTML('afterbegin',`<button class="ib" id="undoB" type="button" title="${T('Cofnij','Rückgängig')}" aria-label="${T('Cofnij','Rückgängig')}"><svg viewBox="0 0 24 24"><path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/></svg></button><button class="ib" id="redoB" type="button" title="${T('Ponów','Wiederholen')}" aria-label="${T('Ponów','Wiederholen')}"><svg viewBox="0 0 24 24"><path d="m15 14 5-5-5-5"/><path d="M20 9H10a6 6 0 0 0 0 12h3"/></svg></button>`);
  $('undoB').onclick=e=>{e.stopPropagation();go(-1)};$('redoB').onclick=e=>{e.stopPropagation();go(1)};}
document.addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&!e.target.closest('input,textarea')){e.preventDefault();go(e.shiftKey?1:-1);}});
setTimeout(snap,400);
// ---------- crash-safe autosave: also on leaving / hiding the app (iPad kills background tabs) ----------
const saveNow=()=>{try{const s=IXT.getState();localStorage.setItem('ixState',JSON.stringify(s))}catch(e){}};
document.addEventListener('visibilitychange',()=>{if(document.hidden)saveNow()});window.addEventListener('pagehide',saveNow);
// ---------- quote and cut list ----------
const PR_DEF={mdf:14,ply:22,sill:55,paint:38,laser:30,speed:4,pass:2,bed:80,mont:70,margin:25,vat:19};
const PR=Object.assign({},PR_DEF,st.get('ixPrice',{}));
const PL=[['mdf','MDF 18 mm','MDF 18 mm','€/m²'],['ply','Sklejka 6 mm','Sperrholz 6 mm','€/m²'],['sill','Parapet (materiał + obróbka)','Fensterbank (Material + Bearbeitung)','€/m'],['paint','Lakierowanie (obie strony)','Lackierung (beidseitig)','€/m²'],
  ['laser','Praca lasera','Laserzeit','€/h'],['speed','Prędkość cięcia sklejki 6 mm','Schnittgeschwindigkeit 6 mm','mm/s'],['pass','Liczba przejść','Durchgänge','×'],['bed','Pole robocze lasera','Arbeitsfläche Laser','cm'],
  ['mont','Montaż za obudowę','Montage je Verkleidung','€'],['margin','Narzut','Aufschlag','%'],['vat','VAT','MwSt.','%']];
const PERI=new Map();
async function perimeter(sty,id,fl,w,h){const k=id+'|'+fl+'|'+P.ch+'|'+w.toFixed(1)+'|'+h.toFixed(1);if(PERI.has(k))return PERI.get(k);const pc=5;
  const img=await rasterize(plateSVG(sty,id,fl,w,h,1,pc),Math.round((w+2)*pc),Math.round((h+2)*pc));let s=0;
  for(const L of contours(img))for(let i=0;i<L.length;i++){const a=L[i],b=L[(i+1)%L.length];s+=Math.hypot(a[0]-b[0],a[1]-b[1]);}
  s=s/pc;PERI.set(k,s);return s;}
function collect(scope){ // pure numbers, taken wall by wall
  const rooms=scope==='bud'?PRJ.rooms:[room()],out={rooms:[],parts:[],plates:[],sills:[],covers:0};
  for(const r of rooms){const rr={name:r.name,walls:[]};
    for(let i=0;i<r.pts.length;i++)withWall(r,i,()=>{const ks=Object.keys(COV);if(!ks.length)return;const sg=sideGeom(),wl={wi:i,covers:[],runs:[],gaps:[]};
      for(const k of ks){const c=COV[k],sty=styleOf(k),g=geom(sty,k);out.covers++;
        wl.covers.push({k,W:c.W,H:SU,D:DIM.depth,sty,n:g.n});
        out.parts.push({t:'mdf',n:`${r.name} ${i+1}${k} ${T('front','Front')}`,w:c.W,h:SU,q:1});
        out.parts.push({t:'mdf',n:`${r.name} ${i+1}${k} ${T('boki','Seiten')}`,w:DIM.depth-1.8,h:SU,q:2});
        for(let j=0;j<g.n;j++){const [id,fl]=g.fields[j];out.plates.push({n:`${i+1}${k}.${j+1}`,w:g.fw+2,h:g.FH+2,sty,id,fl,fw:g.fw,fh:g.FH});}
        const sid=symFor(sty,sg.fw,sg.fh,'S');for(const s of ['L','P'])out.plates.push({n:`${i+1}${k}.${s}`,w:sg.fw+2,h:sg.fh+2,sty,id:sid,fl:0,fw:sg.fw,fh:sg.fh});}
      for(const ru of CUR.runs){const L=ru.x1-ru.x0+4;wl.runs.push(L);out.sills.push({n:`${r.name} ${i+1} ${ru.keys.join('–')}`,L,D:DIM.depth+4});}
      for(const g of CUR.gaps){const w=g.xb-g.xa;if(w<1)continue;wl.gaps.push({w,mode:g.g.mode});
        if(g.g.mode==='full')out.parts.push({t:'mdf',n:`${r.name} ${i+1} ${T('wypełnienie','Füllung')}`,w,h:SU,q:1});
        else if(g.g.mode==='panel')out.parts.push({t:'mdf',n:`${r.name} ${i+1} ${T('kaseton','Kassette')}`,w:w-3,h:SU-14,q:1});}
      rr.walls.push(wl);});
    out.rooms.push(rr);}
  return out;}
function pack(items,B){ // shelf packing into B×B sheets (cm), 0.5 cm kerf + 1 cm edge
  const it=items.map(p=>{let w=p.w+.5,h=p.h+.5;if(w>h&&h<=B-2){const t=w;w=h;h=t;}return {w,h};}).sort((a,b)=>b.h-a.h);const sheets=[];
  for(const p of it){if(p.w>B-2||p.h>B-2){sheets.push({big:1});continue;}let ok=false;
    for(const s of sheets){if(s.big)continue;for(const sh of s.shelves){if(sh.x+p.w<=B-1&&p.h<=sh.h){sh.x+=p.w;ok=true;break;}}
      if(!ok&&s.y+p.h<=B-1){s.shelves.push({y:s.y,h:p.h,x:1+p.w});s.y+=p.h;ok=true;}if(ok)break;}
    if(!ok)sheets.push({y:1+p.h,shelves:[{y:1,h:p.h,x:1+p.w}]});}
  return {n:sheets.length,big:sheets.filter(s=>s.big).length};}
let QT=null;
async function quote(scope){const d=collect(scope),de=isDE();
  const mdf=d.parts.reduce((a,p)=>a+p.w*p.h*p.q,0)/1e4,ply=d.plates.reduce((a,p)=>a+p.w*p.h,0)/1e4,sillM=d.sills.reduce((a,s)=>a+s.L,0)/100,sillA=d.sills.reduce((a,s)=>a+s.L*s.D,0)/1e4;
  let per=0;for(const p of d.plates)per+=await perimeter(p.sty,p.id,p.fl,p.fw,p.fh)+2*(p.w+p.h);
  const sheets=pack(d.plates,+PR.bed||80),hours=per*10/(+PR.speed||4)*(+PR.pass||1)/3600;
  const paintA=(mdf+ply)*2+sillA;
  const rows=[[T('MDF 18 mm (fronty, boki, wypełnienia)','MDF 18 mm (Fronten, Seiten, Füllungen)'),n1(mdf*1.15)+' m²',mdf*1.15*PR.mdf],
    [T('Sklejka 6 mm (płyty ażurowe)','Sperrholz 6 mm (Ziergitter)'),n1(ply*1.1)+' m²',ply*1.1*PR.ply],
    [T('Parapety','Fensterbänke'),n1(sillM)+' m',sillM*PR.sill],
    [T('Lakierowanie','Lackierung'),n1(paintA)+' m²',MATS[MAT.cur].kind==='wood'?paintA*PR.paint*.6:paintA*PR.paint],
    [T('Cięcie laserem','Laserschnitt'),n1(hours)+' h · '+Math.round(per/100)+' m',hours*PR.laser],
    [T('Montaż','Montage'),d.covers+' × '+eur(PR.mont),d.covers*PR.mont]];
  const net0=rows.reduce((a,r)=>a+r[2],0),net=net0*(1+PR.margin/100),vat=net*PR.vat/100;
  QT={d,rows,net0,net,vat,gross:net+vat,mdf,ply,sillM,per,hours,sheets,scope};return QT;}
function quoteHTML(q){const de=isDE();
  const cut=q.d.parts.map(p=>`<tr><td>${esc(p.n)}</td><td>${p.q}×</td><td>${n1(p.w)} × ${n1(p.h)} cm</td></tr>`).join('')+q.d.sills.map(s=>`<tr><td>${T('Parapet','Fensterbank')} ${esc(s.n)}</td><td>1×</td><td>${n1(s.L)} × ${n1(s.D)} cm</td></tr>`).join('');
  const pl=q.d.plates.map(p=>`<tr><td>${p.n}</td><td>1×</td><td>${n1(p.w)} × ${n1(p.h)} cm</td></tr>`).join('');
  return `<table><tr><th>${T('Pozycja','Position')}</th><th>${T('Ilość','Menge')}</th><th>${T('Kwota','Betrag')}</th></tr>${q.rows.map(r=>`<tr><td>${r[0]}</td><td>${r[1]}</td><td>${eur(r[2])}</td></tr>`).join('')}
    <tr><td>${T('Narzut','Aufschlag')} ${PR.margin}%</td><td></td><td>${eur(q.net-q.net0)}</td></tr><tr class="sum"><td>${T('Netto','Netto')}</td><td></td><td>${eur(q.net)}</td></tr><tr><td>${T("VAT","MwSt.")} ${PR.vat}%</td><td></td><td>${eur(q.vat)}</td></tr><tr class="sum"><td>${T('Brutto','Brutto')}</td><td></td><td>${eur(q.gross)}</td></tr></table>
    <p class="dnote">${T('Płyty ażurowe','Ziergitter')}: ${q.d.plates.length} · ${T('arkusze','Platten')} ${PR.bed}×${PR.bed} cm: <b>${q.sheets.n}</b>${q.sheets.big?` (${q.sheets.big} ${T('za duże na laser – podziel','zu groß für den Laser – teilen')})`:''} · ${T('długość cięcia','Schnittlänge')} ${Math.round(q.per/100)} m · ${T('laser','Laser')} ≈ ${n1(q.hours)} h</p>
    <details class="about"><summary>${T('Lista cięcia MDF i parapetów','Zuschnittliste MDF und Fensterbänke')}</summary><table class="cutl">${cut}</table></details>
    <details class="about"><summary>${T('Płyty do lasera (sklejka 6 mm)','Laserplatten (Sperrholz 6 mm)')}</summary><table class="cutl">${pl}</table></details>`;}
// pane + tab
const tabs=$('tabs');
if(tabs){tabs.insertAdjacentHTML('beforeend',`<button role="tab" data-p="oferta" title="${T('Oferta','Angebot')}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5"/><path d="M9 13h7M9 17h5"/></svg><span>${T('Oferta','Angebot')}</span></button>`);
  const n=document.createElement('i');n.className='n';n.textContent=tabs.querySelectorAll('button').length;tabs.lastElementChild.prepend(n);
  const nx=$('nextStep'),sec=document.createElement('section');sec.className='pane';sec.dataset.p='oferta';nx.before(sec);
  const paneHTML=()=>`<div class="seg" id="qScope" role="group"><button data-s="pom" aria-pressed="true">${T('To pomieszczenie','Dieser Raum')}</button><button data-s="bud" aria-pressed="false">${T('Cały budynek','Ganzes Gebäude')}</button></div>
    <div id="qOut" class="calc"><p class="dnote">${T('Liczę…','Berechne…')}</p></div>
    <div class="pj"><h3 class="ph">${T('Oferta dla klienta (PDF)','Angebot für den Kunden (PDF)')}</h3>
      <div class="pjrow"><input id="qClient" type="text" placeholder="${T('Klient, np. Pan Roman','Kunde, z. B. Herr Roman')}"></div>
      <label class="cbx"><span>${T('Pokaż ceny w ofercie','Preise im Angebot zeigen')}</span><input type="checkbox" id="qPrice" checked></label>
      <button class="btn" id="qMake" type="button">${T('Utwórz ofertę (drukuj / PDF)','Angebot erstellen (drucken / PDF)')}</button>
      <p class="pjs">${T('Na iPadzie: Udostępnij → Drukuj → rozsuń podgląd dwoma palcami → Zapisz do plików jako PDF.','Auf dem iPad: Teilen → Drucken → Vorschau mit zwei Fingern aufziehen → als PDF sichern.')}</p></div>
    <details class="about"><summary>${T('Ceny i parametry wyceny','Preise und Parameter')}</summary><div class="dgrid" id="qPr">${PL.map(([k,pl,de2,u])=>`<label>${isDE()?de2:pl} (${u})<input type="number" inputmode="decimal" step="any" data-q="${k}" value="${PR[k]}"></label>`).join('')}</div>
      <p class="dnote">${T('Ceny są przykładowe – wpisz swoje. Zapisują się na tym urządzeniu.','Beispielpreise – eigene eintragen. Sie werden auf diesem Gerät gespeichert.')}</p></details>`;
  let scope='pom',qt=0;
  const run=()=>{clearTimeout(qt);qt=setTimeout(async()=>{const el=$('qOut');if(!el||!sec.classList.contains('on'))return;try{el.innerHTML=quoteHTML(await quote(scope));}catch(e){console.error(e);el.innerHTML=`<p class="dwarn">${T('Nie udało się policzyć.','Berechnung fehlgeschlagen.')}</p>`;}},250);};
  const bind=()=>{const cl=$('qClient')?$('qClient').value:st.get('ixClient','');sec.innerHTML=paneHTML();
    $('qScope').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.s===scope));
    $('qScope').onclick=e=>{const b=e.target.closest('button');if(!b)return;scope=b.dataset.s;$('qScope').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));run();};
    $('qPr').addEventListener('change',e=>{const k=e.target.dataset.q;if(!k)return;const v=parseFloat(String(e.target.value).replace(',','.'));if(isFinite(v)){PR[k]=v;st.set('ixPrice',PR);run();}});
    $('qClient').value=cl;$('qClient').onchange=e=>st.set('ixClient',e.target.value);
    $('qMake').onclick=async()=>{const b=$('qMake');b.disabled=true;try{const q=await quote(scope);offer(q,$('qClient').value.trim(),$('qPrice').checked);}finally{b.disabled=false;}};
    run();};
  bind();
  new MutationObserver(()=>run()).observe(tabs,{subtree:true,attributes:true,attributeFilter:['aria-selected']});
  ['change','click'].forEach(e=>document.addEventListener(e,ev=>{if(!sec.contains(ev.target))run();}));
  $('lang').addEventListener('click',()=>setTimeout(()=>{const t=tabs.querySelector('[data-p=oferta] span');if(t)t.textContent=T('Oferta','Angebot');bind();},0));}

// ---------- view through the windows: season + own photo ----------
VIEW.onready=()=>IXT.render(false);
(function(){const host=$('colors');if(!host)return;const box=document.createElement('div');box.id='seasonBox';host.closest('.row').after(box);
  const ui=()=>{box.innerHTML=`<h3 class="ph">${T('Widok za oknem','Ausblick durchs Fenster')}</h3><div class="seg" id="seasons" role="group">${SEASONS.map(x=>`<button type="button" data-s="${x[0]}" aria-pressed="${VIEW.season===x[0]}">${isDE()?x[2]:x[1]}</button>`).join('')}</div>
    <div class="row" style="margin-top:8px"><label class="btn sec pjin" style="min-height:42px;padding:8px 14px!important"><span>${T('Własne zdjęcie z okna','Eigenes Foto vom Fenster')}</span><input type="file" id="viewIn" accept="image/*" hidden></label><button class="btn sec" type="button" id="viewRst" style="min-height:42px;padding:8px 14px!important">${T('Zdjęcie domyślne','Standardfoto')}</button></div>`;
    $('seasons').onclick=e=>{const b=e.target.closest('button');if(!b)return;VIEW.season=b.dataset.s;try{localStorage.setItem('ixSeason',VIEW.season)}catch(_){}
      $('seasons').querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));GL.viewTex&&(GL.viewTex.dispose(),GL.viewTex=null,GL.viewKey='');viewURL();IXT.render(false);};
    $('viewIn').onchange=e=>{const f=e.target.files&&e.target.files[0];if(!f)return;const im=new Image(),u=URL.createObjectURL(f);im.onload=()=>{const W=Math.min(1024,im.naturalWidth),c=document.createElement('canvas');c.width=W;c.height=Math.round(W*im.naturalHeight/im.naturalWidth);
      c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);try{localStorage.setItem('ixViewImg',c.toDataURL('image/jpeg',.8));}catch(_){window.IX&&IX.toast(T('Zdjęcie jest za duże','Foto ist zu groß'));return;}
      VIEW.img=null;VIEW.key='';GL.viewTex&&(GL.viewTex.dispose(),GL.viewTex=null,GL.viewKey='');viewURL();IXT.render(false);};im.src=u;};
    $('viewRst').onclick=()=>{try{localStorage.removeItem('ixViewImg')}catch(_){}VIEW.img=null;VIEW.key='';GL.viewTex&&(GL.viewTex.dispose(),GL.viewTex=null,GL.viewKey='');viewURL();IXT.render(false);};};
  ui();$('lang').addEventListener('click',()=>setTimeout(ui,0));})();

// ---------- kitchen of the palace: double door on the wall right of the windows, corner fireplace in its right corner (once per room) ----------
(function(){let ch=false;const id=p=>p+Math.random().toString(36).slice(2,8);if(PRJ.building._ixfx)return;PRJ.building._ixfx=1;ch=true;
  const r=PRJ.rooms.find(x=>/^(kuchnia|küche)$/i.test(String(x.name).trim()))||null;
  if(r&&r.walls&&r.walls.length>=4){
    const wi=1,w=r.walls[wi],L=wallLen(r,wi),FW=110;
    w.items=w.items.filter(i=>i.t!=='fire');for(const x of r.walls)x.items=x.items.filter(i=>i.t!=='fire');
    w.items.push({t:'fire',id:id('f'),x:Math.max(0,Math.round(L-FW)),w:FW,h:115,d:65});
    let d=r.walls.flatMap(x=>x.items).find(i=>i.t==='door');
    if(d&&!w.items.includes(d)){for(const x of r.walls)x.items=x.items.filter(i=>i!==d);w.items.push(d);}
    if(!d){d={t:'door',id:id('d'),h:Math.min(r.h-20,245)};w.items.push(d);d.x=0;d.w=150;}
    d.lv=2;if(!(d.w>=130))d.w=150;d.x=Math.max(10,Math.round(L-FW-45-d.w));}
  if(ch)IXT.changed('all');})();
// v2: door next to the fireplace (about 45 cm gap), as marked by the client
(function(){if(PRJ.building._ixfx2)return;PRJ.building._ixfx2=1;const r=PRJ.rooms.find(x=>/^(kuchnia|küche)$/i.test(String(x.name).trim()));if(!r||!r.walls[1])return;
  const w=r.walls[1],L=wallLen(r,1),f=w.items.find(i=>i.t==='fire'),d=w.items.find(i=>i.t==='door');if(!f||!d)return;
  d.x=Math.max(10,Math.round(f.x-45-d.w));IXT.changed('all');})();
// ---------- offer document ----------
function offer(q,client,withPrice){const de=isDE(),r=room(),A=IXT.RC(),m=MATS[MAT.cur],today=new Date(),no='IX-'+today.toISOString().slice(2,10).replace(/-/g,'')+'-'+String(Math.floor(Math.random()*900+100));
  let shot='';try{if(GL.r&&GL.scene&&GL.cam){GL.r.render(GL.scene,GL.cam);shot=GL.r.domElement.toDataURL('image/jpeg',.88);}}catch(e){}
  const uq=(svg,p)=>svg.replace(/var\(--cover-hi\)|var\(--cover\)/g,'url(#mc)').replace(/var\(--plate\)/g,'url(#mp)').replace(/id="([^"]+)"/g,(m,a)=>`id="${p}${a}"`).replace(/url\(#([^)]+)\)/g,(m,a)=>`url(#${p}${a})`).replace(/href="#([^"]+)"/g,(m,a)=>`href="#${p}${a}"`);
  const wall=uq(svgWall(r.style),'ofa'),k=AK(),close=k?uq(svgClose(styleOf(k)),'ofb'):'';
  const sty=id=>{const s=IXT.STYLES.find(x=>x.id===id);return s?(de&&IXT.DEN[id]?IXT.DEN[id].name:s.name):id;};
  const covs=q.d.rooms.map(rr=>rr.walls.map(w=>w.covers.map(c=>`<tr><td>${esc(rr.name)} · ${T('ściana','Wand')} ${w.wi+1} · ${c.k}</td><td>${n1(c.W)} × ${n1(c.H)} × ${n1(c.D)} cm</td><td>${sty(c.sty)}</td><td>${c.n}+2</td></tr>`).join('')).join('')).join('');
  const frz={brak:T('bez frezu','ohne Fräsung'),faza:T('fazka 45°','Fase 45°'),wal:T('zaokrąglenie','Rundung'),klasyk:T('profil klasyczny','klassisches Profil'),rowek:T('rowek ozdobny','Zierrille')}[IXT.frez]||IXT.frez;
  const el=document.createElement('div');el.id='offer';el.innerHTML=`<div class="ofbar"><button class="btn" type="button" id="ofPrint">${T('Drukuj / zapisz PDF','Drucken / als PDF')}</button><button class="btn sec" type="button" id="ofClose">${T('Zamknij','Schließen')}</button></div>
  <article class="ofdoc">
   <header><img src="${document.querySelector('.top .brand img').src}" alt="IX"><div><b>IX Design</b><span>${T('Obudowy grzejników na wymiar','Heizkörperverkleidungen nach Maß')}</span></div><div class="ofno">${T('Oferta','Angebot')} ${no}<br>${today.toLocaleDateString(de?'de-DE':'pl-PL')}</div></header>
   <h1>${T('Oferta','Angebot')}${client?' · '+esc(client):''}</h1>
   <p class="lead">${esc(PRJ.building.name||'')} ${q.scope==='bud'?'':'· '+esc(r.name)} · ${T('wzór','Muster')} <b>${sty(r.style)}</b> · ${T('wykończenie','Oberfläche')} <b>${de?m.de:m.n}</b> · ${frz}</p>
   <figure>${wall}</figure>
   <div class="ofrow">${close?`<figure>${close}</figure>`:''}${shot?`<figure><img src="${shot}" alt="3D"></figure>`:''}</div>
   <h2>${T('Zakres','Umfang')}</h2>
   <table><tr><th>${T('Obudowa','Verkleidung')}</th><th>${T('Wymiary (szer. × wys. × gł.)','Maße (B × H × T)')}</th><th>${T('Wzór','Muster')}</th><th>${T('Płyty','Gitter')}</th></tr>${covs}</table>
   <p>${T('Parapety','Fensterbänke')}: ${q.d.sills.map(s=>n1(s.L)+' × '+n1(s.D)+' cm').join(', ')||'–'}. ${T('Panele ażurowe wyjmowane, ramy na stałe, dostęp do zaworów.','Ziergitter herausnehmbar, Rahmen fest montiert, Zugang zu den Ventilen.')}</p>
   <h2>${T('Ogrzewanie','Heizung')}</h2>
   <p>${T('Moc grzejników z obudowami','Heizleistung mit Verkleidung')}: <b>${Math.round(A.Q)} W</b> (${Math.round(A.ratio*100)}% ${T('mocy bez obudów','der Leistung ohne Verkleidung')}) · ${T('zapotrzebowanie pomieszczenia','Heizlast des Raums')}: <b>${Math.round(A.load.tot)} W</b>.</p>
   ${withPrice?`<h2>${T('Cena','Preis')}</h2><table>${q.rows.map(x=>`<tr><td>${x[0]}</td><td>${eur(x[2]*(1+PR.margin/100))}</td></tr>`).join('')}<tr class="sum"><td>${T('Razem netto','Summe netto')}</td><td>${eur(q.net)}</td></tr><tr><td>${T("VAT","MwSt.")} ${PR.vat}%</td><td>${eur(q.vat)}</td></tr><tr class="sum"><td>${T('Razem brutto','Summe brutto')}</td><td>${eur(q.gross)}</td></tr></table>`:''}
   <p class="small">${T('Wizualizacja poglądowa. Wymiary okien i grzejników orientacyjne – przed cięciem mierzymy wszystko na miejscu. Oferta ważna 30 dni.','Visualisierung zur Orientierung. Fenster- und Heizkörpermaße sind Richtwerte – vor dem Zuschnitt messen wir alles vor Ort. Angebot gültig 30 Tage.')}</p>
  </article>`;
  document.body.appendChild(el);document.body.classList.add('ofon');
  $('ofClose').onclick=()=>{el.remove();document.body.classList.remove('ofon');};$('ofPrint').onclick=()=>window.print();}
})();
