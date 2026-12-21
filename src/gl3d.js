// ---- 3D (WebGL / three.js): real geometry from the laser contours, sills with closed ends, shadows ----
// one renderer for the whole app (iPad keeps few WebGL contexts), rendering only on demand, everything disposed on rebuild
const GL={r:null,el:null,scene:null,cam:null,mode:'',tok:0,orb:null,env:null,tex:{},geo:new Map(),walls:[],ro:null,raf:0,onTap:null,keep:''};
function loadThree(){if(window.THREE)return Promise.resolve();if(GL.ld)return GL.ld;
  return GL.ld=new Promise((res,rej)=>{const s=document.createElement('script');s.src='three.min.js';s.onload=()=>res();s.onerror=()=>{GL.ld=null;rej(new Error('three'))};document.head.appendChild(s);});}
function glReq(){if(!GL.raf)GL.raf=requestAnimationFrame(glDraw);}
function glDraw(){GL.raf=0;if(!GL.r||!GL.scene||!GL.el||!GL.el.isConnected)return;const o=GL.orb;
  const cp=Math.cos(o.p),p=new THREE.Vector3(o.t.x+o.d*cp*Math.sin(o.y),o.t.y+o.d*Math.sin(o.p),o.t.z+o.d*cp*Math.cos(o.y));
  GL.cam.position.copy(p);GL.cam.lookAt(o.t);
  for(const w of GL.walls){const v=p.x-w.px,u=p.z-w.pz;w.g.visible=GL.mode!=='room'||v*w.nx+u*w.nz>-5;}   // dollhouse: hide walls between camera and room
  if(GL.land){const R=GL.roomPoly,inside=!R||(p.y<R.h-2&&p.y>1&&inPoly(p.x,p.z,R.pts));for(const m of GL.land)m.visible=inside;for(const m of GL.stat)m.visible=!inside;
    for(const m of GL.ceil)m.visible=!R||p.y<R.h;}
  GL.r.render(GL.scene,GL.cam);}
function glRenderer(){if(GL.r)return GL.r;const r=new THREE.WebGLRenderer({antialias:true,powerPreference:'default'});
  r.setPixelRatio(Math.min(window.devicePixelRatio||1,1.75));r.outputColorSpace=THREE.SRGBColorSpace;r.toneMapping=THREE.ACESFilmicToneMapping;r.toneMappingExposure=.92;
  r.shadowMap.enabled=true;r.shadowMap.type=THREE.PCFSoftShadowMap;r.domElement.style.cssText='position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;outline:none';
  r.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();});
  // soft studio environment for reflections on lacquer and metal
  const es=new THREE.Scene(),room=new THREE.Mesh(new THREE.BoxGeometry(10,6,10),new THREE.MeshBasicMaterial({color:0xd9d3ca,side:THREE.BackSide}));es.add(room);
  const win=new THREE.Mesh(new THREE.PlaneGeometry(4,2.4),new THREE.MeshBasicMaterial({color:0xffffff}));win.position.set(-2,1,4.9);win.rotation.y=Math.PI;es.add(win);
  const top=new THREE.Mesh(new THREE.PlaneGeometry(6,6),new THREE.MeshBasicMaterial({color:0xfff6ea}));top.position.y=2.95;top.rotation.x=Math.PI/2;es.add(top);
  const flo=new THREE.Mesh(new THREE.PlaneGeometry(10,10),new THREE.MeshBasicMaterial({color:0x7a5a3e}));flo.position.y=-2.95;flo.rotation.x=-Math.PI/2;es.add(flo);
  const pm=new THREE.PMREMGenerator(r);GL.env=pm.fromScene(es,.04).texture;pm.dispose();es.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.material)o.material.dispose();});
  return GL.r=r;}
// ---------- geometry helpers ----------
function cmUV(g){ // planar UVs in cm (so textures with repeat=1/tile cm line up on every part)
  const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);
  for(let i=0;i<p.count;i++){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));let u,v;
    if(az>=ax&&az>=ay){u=p.getX(i);v=p.getY(i);}else if(ax>=ay){u=p.getZ(i);v=p.getY(i);}else{u=p.getX(i);v=p.getZ(i);}uv[2*i]=u;uv[2*i+1]=v;}
  g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g;}
function box(w,h,d,x,y,z){const g=new THREE.BoxGeometry(w,h,d);g.translate(x+w/2,y+h/2,z+d/2);return cmUV(g);}
function rr(s,x,y,w,h,r){r=Math.min(r,w/2,h/2);s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.quadraticCurveTo(x+w,y,x+w,y+r);s.lineTo(x+w,y+h-r);s.quadraticCurveTo(x+w,y+h,x+w-r,y+h);s.lineTo(x+r,y+h);s.quadraticCurveTo(x,y+h,x,y+h-r);s.lineTo(x,y+r);s.quadraticCurveTo(x,y,x+r,y);return s;}
function rectPath(x,y,w,h,P){const p=new (P||THREE.Path)();p.moveTo(x,y);p.lineTo(x,y+h);p.lineTo(x+w,y+h);p.lineTo(x+w,y);p.lineTo(x,y);return p;}
function extr(shapes,depth,bev){const o={depth,bevelEnabled:!!bev,curveSegments:6,steps:1};if(bev){o.bevelThickness=bev.t;o.bevelSize=bev.s;o.bevelOffset=-bev.s;o.bevelSegments=bev.n;o.depth=Math.max(.05,depth-2*bev.t);}
  const g=new THREE.ExtrudeGeometry(shapes,o);if(bev)g.translate(0,0,bev.t);return cmUV(g);}
const FREZ={brak:null,faza:{t:.45,s:.45,n:1},wal:{t:.5,s:.5,n:4},klasyk:{t:.6,s:.75,n:3},rowek:{t:.2,s:.2,n:1}};
// rasterized plate -> contours -> nested shapes -> 6 mm extrusion (cached)
function svgCanvas(svg,w,h){return new Promise((res,rej)=>{const url=URL.createObjectURL(new Blob([svg],{type:'image/svg+xml'})),im=new Image();
  im.onload=()=>{const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(im,0,0,w,h);URL.revokeObjectURL(url);res(c);};im.onerror=e=>{URL.revokeObjectURL(url);rej(e)};im.src=url;});}
function area2(L){let a=0;for(let i=0,j=L.length-1;i<L.length;j=i++)a+=(L[j][0]+L[i][0])*(L[j][1]-L[i][1]);return a/2;}
async function plateGeo(spec){const key=spec.key;if(GL.geo.has(key)){const g=GL.geo.get(key);GL.geo.delete(key);GL.geo.set(key,g);return g;}
  const pc=spec.pc||8,mar=1,W=Math.round((spec.w+2*mar)*pc),Hh=Math.round((spec.h+2*mar)*pc);
  const cv=await svgCanvas(spec.svg,W,Hh),x=cv.getContext('2d',{willReadFrequently:true}),img=x.getImageData(0,0,W,Hh);cv.width=cv.height=0;
  const loops=contours(img).map(L=>{let k=0,md=0;for(let i=1;i<L.length;i++){const d=Math.hypot(L[i][0]-L[0][0],L[i][1]-L[0][1]);if(d>md){md=d;k=i}}
      return rdp(L.slice(0,k+1),.45).concat(rdp(L.slice(k).concat([L[0]]),.45).slice(1,-1)).map(p=>[(p[0]-1)/pc-mar,spec.h-((p[1]-1)/pc-mar)]);}).filter(L=>L.length>=3);
  const it=loops.map(L=>{let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;for(const p of L){x0=Math.min(x0,p[0]);y0=Math.min(y0,p[1]);x1=Math.max(x1,p[0]);y1=Math.max(y1,p[1]);}return {L,a:Math.abs(area2(L)),bb:[x0,y0,x1,y1],kids:[],depth:0,par:null};}).filter(o=>o.a>.004);
  it.sort((a,b)=>b.a-a.a);
  for(let i=0;i<it.length;i++){const o=it[i],q=o.L[0];for(let j=i-1;j>=0;j--){const P=it[j];if(q[0]<P.bb[0]||q[0]>P.bb[2]||q[1]<P.bb[1]||q[1]>P.bb[3])continue;if(inPoly(q[0],q[1],P.L)){o.par=P;o.depth=P.depth+1;P.kids.push(o);break;}}}
  const shapes=[];const pts=L=>L.map(p=>new THREE.Vector2(p[0],p[1]));
  for(const o of it)if(o.depth%2===0){const s=new THREE.Shape(pts(o.L));for(const k of o.kids)s.holes.push(new THREE.Path(pts(k.L)));shapes.push(s);}
  const g=shapes.length?extr(shapes,.6):new THREE.BufferGeometry();
  GL.geo.set(key,g);while(GL.geo.size>40){const k0=GL.geo.keys().next().value;GL.geo.get(k0).dispose();GL.geo.delete(k0);}
  return g;}
// ---------- materials ----------
function matTexture(i){const m=MATS[i];if(GL.tex[m.id])return GL.tex[m.id];const t=matTex(m),tx=new THREE.CanvasTexture(t.canvas);
  tx.colorSpace=THREE.SRGBColorSpace;tx.wrapS=tx.wrapT=THREE.RepeatWrapping;tx.repeat.set(1/t.w,1/t.h);tx.anisotropy=Math.min(8,GL.r.capabilities.getMaxAnisotropy());return GL.tex[m.id]=tx;}
function finish(i,dark){const m=MATS[i],map=matTexture(i),o={map,roughness:m.rough,metalness:m.metal||0,envMapIntensity:m.kind==='metal'?1:.42};
  if(m.kind==='str'||m.kind==='wood'){o.bumpMap=map;o.bumpScale=m.kind==='str'?.06:.025;}
  const M=m.kind==='lak'?new THREE.MeshPhysicalMaterial(Object.assign(o,{clearcoat:m.cc||.3,clearcoatRoughness:.35})):new THREE.MeshStandardMaterial(o);
  if(dark)M.color.setScalar(dark);return M;}
function stripeTex(a,b,period,px){const c=document.createElement('canvas');c.width=64;c.height=8;const x=c.getContext('2d');x.fillStyle=a;x.fillRect(0,0,64,8);x.fillStyle=b;x.fillRect(64*(1-px),0,64*px,8);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/period,1);return t;}
function floorTex(){if(GL.tex._floor)return GL.tex._floor;
  // oak herringbone (jodełka): planks 7 × 42 cm, every plank its own grain and tone, fine joints; tile = whole periods so it repeats seamlessly
  const oak=matTex(MATS.find(m=>m.id==='dab')),W=7,n=6,px=9,per=Math.SQRT2*W,TX=per*7,TY=per*n*2,cw=Math.round(TX*px),chh=Math.round(TY*px);
  const c=document.createElement('canvas');c.width=cw;c.height=chh;const x=c.getContext('2d');x.fillStyle='#8a5c35';x.fillRect(0,0,cw,chh);
  let sd=11;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const ow=oak.canvas.width,oh=oak.canvas.height;
  const plank=(ax,ay,horiz)=>{ // plank in the 45° frame, lower-left (ax,ay) in plank widths
    const tone=rnd(),sx=rnd()*(ow*.55),sy=rnd()*(oh*.6),L=n*W;
    for(const ox of [-TX,0,TX])for(const oy of [-TY,0,TY]){
      x.save();x.translate(cw/2,chh/2);x.scale(px,px);x.translate(ox,oy);x.rotate(-Math.PI/4);x.translate(ax*W,ay*W);
      if(!horiz){x.translate(W,0);x.rotate(Math.PI/2);}
      x.beginPath();x.rect(0,0,L,W);x.clip();x.drawImage(oak.canvas,sx,sy,ow*.42,oh*.16,0,0,L,W);
      x.fillStyle=tone<.5?`rgba(70,38,14,${.12+(.5-tone)*.5})`:`rgba(255,236,200,${(tone-.5)*.22})`;x.fillRect(0,0,L,W);
      x.fillStyle='rgba(150,92,40,.22)';x.fillRect(0,0,L,W);
      x.strokeStyle='rgba(45,25,10,.55)';x.lineWidth=.12;x.strokeRect(0,0,L,W);x.restore();}};
  for(let m=-6;m<=6;m++)for(let k=-12;k<=12;k++){plank(k+m*n,k-m*n,true);plank(k+m*n,k-m*n+1,false);}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(1/TX,1/TY);t.anisotropy=8;return GL.tex._floor=t;}
// ---------- wall data (taken synchronously inside withWall) ----------
function bareWallSVG(style){const CE=DIM.ceil,Y=h=>CE-h,o=[],Wl=WALL;
  o.push(`<rect x="0" y="0" width="${Wl}" height="${CE}" fill="#efe9df"/><rect x="0" y="0" width="${Wl}" height="${CE}" fill="url(#wallsh)"/>`);
  o.push(`<rect x="0" y="0" width="${Wl}" height="9" fill="#fbfaf6"/><rect x="0" y="9" width="${Wl}" height="3" fill="#ece6dc"/><rect x="0" y="12" width="${Wl}" height="1.6" fill="#fbfaf6" stroke="#d8d1c5" stroke-width="0.2"/><line x1="0" y1="9" x2="${Wl}" y2="9" stroke="#d3ccbf" stroke-width="0.3"/>`);
  for(const w of CUR.wins){const f=windowEl(w.x+w.w/2,w.w,Y,Y(w.top),w.bot),k=f.indexOf('fill="#f4f1ea"');o.push(f.slice(0,f.lastIndexOf('<rect',k)));}
  for(const d of CUR.doors){const f=doorEl(d.x,d.w,d.h||210,Y,d.lv),k=f.indexOf('fill="#f8f6f1"');o.push(k>0?f.slice(0,f.lastIndexOf('<rect',k)):f);}
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${Wl} ${CE}">${commonDefs(style)}${o.join('')}</svg>`;}
function wallSpec(r,i,detail,full){const st=r.style;return withWall(r,i,()=>{
  const s={L:WALL,CE:DIM.ceil,Dp:DIM.depth,SU,H,PLH,S:P.frame,wins:CUR.wins.map(w=>Object.assign({},w)),doors:CUR.doors.map(d=>Object.assign({},d)),fires:(CUR.fires||[]).map(f=>Object.assign({},f)),covers:[],runs:[],gaps:[]};
  s.svg=full?svgWall(st).replace(/viewBox="0 0 ([\d.]+) [\d.]+"/,(m,a)=>`viewBox="0 0 ${a} ${DIM.ceil}"`).replace(/var\(--cover-hi\)|var\(--cover\)/g,'url(#mc)').replace(/var\(--plate\)/g,'url(#mp)'):bareWallSVG(st);SYMUSED=new Set();
  if(!detail)return s;
  const sg=sideGeom();
  for(const k in COV){const c=COV[k],sty=styleOf(k),g=geom(sty,k),pc=7;
    const cv={k,x:c.x,W:c.W,n:g.n,fw:g.fw,FH:g.FH,M:g.M,S:g.S,fields:[],inlet:{t:P.inlet,h:inHgt(),sp:inSpan(c.W)},rad:null,side:null};
    for(let j=0;j<g.n;j++){const [id,fl]=g.fields[j];cv.fields.push({x:g.S+j*(g.fw+g.M),y:PLH+g.S,key:id+'|'+fl+'|'+P.ch+'|'+g.fw.toFixed(2)+'|'+g.FH.toFixed(2),w:g.fw,h:g.FH,pc,svg:plateSVG(sty,id,fl,g.fw,g.FH,1,pc)});}
    const sid=symFor(sty,sg.fw,sg.fh,'S');cv.side={fx:sg.fx,fw:sg.fw,fh:sg.fh,w:sg.fw,h:sg.fh,fy0:sg.fy0,key:sid+'|0|'+P.ch+'|'+sg.fw.toFixed(2)+'|'+sg.fh.toFixed(2),pc,svg:plateSVG(sty,sid,0,sg.fw,sg.fh,1,pc)};
    try{const ri=radInfo(k);cv.rad={L:ri.L,H:ri.Hr,d:ri.d,gap:ri.gap,on:ri.on};}catch(e){cv.rad={L:c.W-20,H:DIM.rad,d:10,gap:4,on:true};}
    cv.rad.B=DIM.radB;
    const L=outLen(c.W,k);cv.vents=ventRects(c.W,k).map(v=>({x:c.x+(c.W-L)/2,y0:v.y0,w:v.w,L}));
    s.covers.push(cv);}
  for(const ru of CUR.runs){const vs=[];for(const k of ru.keys){const c=COV[k],L=outLen(c.W,k);for(const v of ventRects(c.W,k))vs.push({x:c.x+(c.W-L)/2,y0:v.y0,w:v.w,L});}s.runs.push({x0:ru.x0,x1:ru.x1,vents:vs});}
  for(const g of CUR.gaps)s.gaps.push({xa:g.xa,xb:g.xb,mode:g.g.mode,sup:g.g.sup,sock:g.g.sock===true?2:(+g.g.sock||0),th:+g.g.th||1.8,kon:(g.g.mode==='panel'||g.g.mode==='wall')?corbelsFor(g.xa,g.xb):[]});
  s.vent=P.vent!==false;s.ventMat=(OUTS[P.sillVent]||{}).mat||'inox';
  return s;});}
// ---------- building one wall ----------
async function wallTexture(svg,L,CE,pxcm){const w=Math.max(16,Math.min(2048,Math.round(L*pxcm))),h=Math.max(16,Math.min(2048,Math.round(CE*pxcm)));
  const c=await svgCanvas(svg,w,h),t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;t.onUpdate=()=>{c.width=c.height=1;};return t;}

// ---------- windows: frame, sashes, glazing beads, glass, brass handle ----------
function windowMats(){if(GL.wmats)return GL.wmats;const fr=new THREE.MeshStandardMaterial({color:0xf5f3ee,roughness:.42,envMapIntensity:.5}),
  gl=new THREE.MeshPhysicalMaterial({color:0xeef5f6,metalness:0,roughness:.03,transparent:true,opacity:.2,envMapIntensity:2.2,specularIntensity:1,ior:1.5,side:THREE.DoubleSide,depthWrite:false}),
  br=new THREE.MeshStandardMaterial({color:0xc9a75e,metalness:.9,roughness:.28});return GL.wmats={fr,gl,br};}
async function window3D(G,own,w,T,withView){const M=windowMats(),ww=w.w,hh=w.top-w.bot,fr=5.5,sw=(ww-3*fr)/2,ytr=hh-Math.min(55,hh*.28),zf=-T*.42;
  const panes=[];for(let i=0;i<2;i++){const gx=fr+i*(sw+fr);panes.push([gx,ytr+fr*.5,sw,hh-fr-(ytr+fr*.5)],[gx,fr,sw,ytr-fr*.5-fr]);}
  const sh=new THREE.Shape();sh.moveTo(0,0);sh.lineTo(ww,0);sh.lineTo(ww,hh);sh.lineTo(0,hh);sh.lineTo(0,0);for(const p of panes)if(p[2]>1&&p[3]>1)sh.holes.push(rectPath(...p));
  const fg=extr([sh],6.5,{t:.35,s:.35,n:2});fg.translate(w.x,w.bot,zf-3.25);own.geo.push(fg);const fm=new THREE.Mesh(fg,M.fr);fm.castShadow=fm.receiveShadow=true;G.add(fm);
  for(const p of panes){if(p[2]<2||p[3]<2)continue;const b=new THREE.Shape();b.moveTo(p[0],p[1]);b.lineTo(p[0]+p[2],p[1]);b.lineTo(p[0]+p[2],p[1]+p[3]);b.lineTo(p[0],p[1]+p[3]);b.lineTo(p[0],p[1]);
    b.holes.push(rectPath(p[0]+1.3,p[1]+1.3,p[2]-2.6,p[3]-2.6));const bg=extr([b],1.4,{t:.3,s:.3,n:2});bg.translate(w.x,w.bot,zf+3.25);own.geo.push(bg);const bm=new THREE.Mesh(bg,M.fr);bm.receiveShadow=true;G.add(bm);
    const gg=new THREE.PlaneGeometry(p[2],p[3]);gg.translate(w.x+p[0]+p[2]/2,w.bot+p[1]+p[3]/2,zf);own.geo.push(gg);const gm=new THREE.Mesh(gg,M.gl);gm.renderOrder=2;G.add(gm);}
  const hg=box(1.4,1.4,2.2,w.x+ww/2-.7,w.bot+ytr*.48,zf+3.2),hb=box(1,9,1.2,w.x+ww/2-.5,w.bot+ytr*.48-6.5,zf+5);own.geo.push(hg,hb);G.add(new THREE.Mesh(hg,M.br),new THREE.Mesh(hb,M.br));
  {const v=await viewTexture();if(v){const pg=new THREE.PlaneGeometry(ww*1.5,hh*1.25);const uv=pg.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,.25+uv.getX(i)*.5,.3+uv.getY(i)*.42);
      pg.translate(w.x+ww/2,w.bot+hh/2,-T-25);own.geo.push(pg);const m=new THREE.MeshBasicMaterial({map:v,toneMapped:false});own.mat.push(m);const me=new THREE.Mesh(pg,m);if(withView)me.userData.stat=1;G.add(me);}}}
async function viewTexture(){try{await viewLoad();}catch(e){return null}const c=viewCanvas();if(!c)return null;
  if(GL.viewTex&&GL.viewKey===VIEW.key)return GL.viewTex;if(GL.viewTex)GL.viewTex.dispose();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=THREE.MirroredRepeatWrapping;t.wrapT=THREE.ClampToEdgeWrapping;t.anisotropy=8;GL.viewTex=t;GL.viewKey=VIEW.key;return t;}
// the photo projected back into space: lawn on the ground, trees and houses on a far backdrop -> real parallax through the windows
async function landscape(G,own,s,wins,T){const tex=await viewTexture();if(!tex)return;
  const yE=wins.reduce((a,w)=>a+(w.bot+w.top)/2,0)/wins.length,C=new THREE.Vector3(s.L/2,yE,-T-15),Hc=500,Dm=4000,ar=(VIEW.cv?VIEW.cv.width/VIEW.cv.height:.887),dep=await viewDepth();
  // default panorama: depth map (white = near) gives the distance of every point; own photo: lawn on the ground, the rest on a far backdrop
  const tv=dep?Math.tan(41*Math.PI/180)/ar:Math.tan(32*Math.PI/180),th=tv*ar,pitch=dep?-.13:0,cp=Math.cos(pitch),spt=Math.sin(pitch);
  const nu=dep?110:60,nv=dep?64:40,u0=dep?-.35:-.6,u1=dep?1.35:1.6,pos=[],uv=[],idx=[];
  for(let j=0;j<=nv;j++){const v=j/nv;for(let i=0;i<=nu;i++){const u=u0+(u1-u0)*i/nu,dx=(u-.5)*2*th,dy0=(.5-v)*2*tv;
      let dy=dy0,dz=1;if(pitch){dy=dy0*cp+spt;dz=cp-dy0*spt;}
      let t;if(dep){const uu=u<0?-u:u>1?2-u:u,d=dep.at(uu,v);t=1/(1/Dm+Math.pow(d,1.6)*(1/650-1/Dm));t=Math.min(t,dy<0?Hc/-dy*1.02:1e9);}
      else{t=Dm;if(dy<0)t=Math.min(Dm,Hc/-dy);}
      pos.push(C.x+dx*t,C.y+dy*t,C.z-dz*t);uv.push(u,1-v);}}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;idx.push(a,c,b,b,c,d);}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));g.setIndex(idx);own.geo.push(g);
  const m=new THREE.MeshBasicMaterial({map:tex,toneMapped:false,side:THREE.DoubleSide,color:VIEW.season==='wieczor'?0xb0a8a8:0xf4f4f4});own.mat.push(m);const lm=new THREE.Mesh(g,m);lm.userData.land=1;G.add(lm);
  let sk=VIEW.sky[VIEW.season]||VIEW.sky.wiosna;try{const vc=VIEW.cv,xx=vc.getContext('2d',{willReadFrequently:true}),d=xx.getImageData(0,0,vc.width,Math.max(2,Math.round(vc.height*.03))).data;let r=0,g=0,b=0,n=0;for(let i=0;i<d.length;i+=4){if(d[i+2]>d[i+1]&&d[i+2]>d[i]){r+=d[i];g+=d[i+1];b+=d[i+2];n++;}}
    if(n>50){const h=v=>Math.round(v/n).toString(16).padStart(2,'0'),c=h(r)+h(g)+h(b);sk=['#'+[r,g,b].map(v=>Math.round(v/n*.82).toString(16).padStart(2,'0')).join(''),'#'+c];}}catch(e){}
  const cv=document.createElement('canvas');cv.width=4;cv.height=256;const x=cv.getContext('2d'),gr=x.createLinearGradient(0,0,0,256);gr.addColorStop(0,sk[0]);gr.addColorStop(1,sk[1]);x.fillStyle=gr;x.fillRect(0,0,4,256);
  const st=new THREE.CanvasTexture(cv);st.colorSpace=THREE.SRGBColorSpace;own.tex.push(st);const sm=new THREE.MeshBasicMaterial({map:st,toneMapped:false});own.mat.push(sm);
  // soft fade from the top of the photo into the sky (no visible seam)
  {const fp=[],fc=[],fi=[],rows=12,top=-.3,bot=.1,sc=new THREE.Color(sk[1]);
    for(let j=0;j<=rows;j++){const v=top+(bot-top)*j/rows,q=Math.min(1,Math.max(0,(bot-v)/(bot+.12))),al=q*q*(3-2*q);
      for(let i=0;i<=nu;i++){const u=u0+(u1-u0)*i/nu,dx=(u-.5)*2*th,dy0=(.5-v)*2*tv;let dy=dy0,dz=1;if(pitch){dy=dy0*cp+spt;dz=cp-dy0*spt;}let t=Dm*.985;if(dep){const uu=u<0?-u:u>1?2-u:u,d=dep.at(uu,Math.max(0,v));t=.985/(1/Dm+Math.pow(d,1.6)*(1/650-1/Dm));}
        fp.push(C.x+dx*t,C.y+dy*t,C.z-dz*t);fc.push(sc.r,sc.g,sc.b,Math.min(1,al));}}
    for(let j=0;j<rows;j++)for(let i=0;i<nu;i++){const a=j*(nu+1)+i,b=a+1,c=a+nu+1,d=c+1;fi.push(a,c,b,b,c,d);}
    const fg=new THREE.BufferGeometry();fg.setAttribute('position',new THREE.Float32BufferAttribute(fp,3));fg.setAttribute('color',new THREE.Float32BufferAttribute(fc,4));fg.setIndex(fi);own.geo.push(fg);
    const fm=new THREE.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,toneMapped:false,side:THREE.DoubleSide});own.mat.push(fm);const fme=new THREE.Mesh(fg,fm);fme.renderOrder=1;fme.userData.land=1;G.add(fme);}
  const sg=new THREE.PlaneGeometry(Dm*6,Dm*1.6);sg.translate(C.x,C.y+Dm*.8*.55,C.z-Dm*1.02);own.geo.push(sg);const sk2=new THREE.Mesh(sg,sm);sk2.userData.land=1;G.add(sk2);}
async function buildWall(s,st,o){ // returns THREE.Group in wall-local cm: x along the wall (as seen from the room), y up, z into the room
  const G=new THREE.Group(),own=o.own;const add=(g,m,cast=true,recv=true)=>{const me=new THREE.Mesh(g,m);me.castShadow=cast;me.receiveShadow=recv;G.add(me);own.geo.push(g);return me;};
  const tex=await wallTexture(s.svg,s.L,s.CE,o.px);own.tex.push(tex);
  const wm=new THREE.MeshStandardMaterial({map:tex,roughness:.92,envMapIntensity:.35});own.mat.push(wm);
  const wins=o.detail?s.wins.filter(w=>w.w>10&&w.top-w.bot>10):[],drs=o.detail?s.doors.filter(d=>d.w>20).map(d=>({x:Math.max(1,d.x),w:Math.min(d.w,s.L-1-Math.max(1,d.x)),h:Math.min(s.CE-10,d.h||210),lv:d.lv})).sort((a,b)=>a.x-b.x):[];
  if(wins.length||drs.length){const T=o.T||45,sh=new THREE.Shape();sh.moveTo(0,0);
    for(const d of drs){sh.lineTo(d.x,0);sh.lineTo(d.x,d.h);sh.lineTo(d.x+d.w,d.h);sh.lineTo(d.x+d.w,0);}
    sh.lineTo(s.L,0);sh.lineTo(s.L,s.CE);sh.lineTo(0,s.CE);sh.lineTo(0,0);
    for(const w of wins)sh.holes.push(rectPath(w.x,w.bot,w.w,w.top-w.bot));
    const g=new THREE.ExtrudeGeometry([sh],{depth:T,bevelEnabled:false,curveSegments:1});g.translate(0,0,-T);
    const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){uv[2*i]=p.getX(i)/s.L;uv[2*i+1]=p.getY(i)/s.CE;}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));
    const rv=new THREE.MeshStandardMaterial({color:0xf1ece3,roughness:.9,envMapIntensity:.3,emissive:0x6e6962});own.mat.push(rv);add(g,[wm,rv],true,true);
    for(const w of wins)await window3D(G,own,w,T,o.view);for(const d of drs)door3D(G,own,d,T);
    if(o.view&&wins.length)await landscape(G,own,s,wins,T);}
  else{const wp=new THREE.PlaneGeometry(s.L,s.CE);wp.translate(s.L/2,s.CE/2,0);add(wp,wm,false,true);}
  if(o.detail)for(const f of s.fires||[])fire3D(G,own,f,s);
  if(o.detail&&o.T)crown(G,own,s);
  if(o.thick&&!wins.length&&!drs.length){const back=new THREE.MeshStandardMaterial({color:0xe9e3d9,roughness:.95});own.mat.push(back);
    add(box(s.L+o.thick*2,s.CE,o.thick-.3,-o.thick,0,-o.thick),back,true,false);}   // wall body (cut edge visible from above)
  if(!o.detail)return G;
  const F=finish(st.mat),Fe=finish(st.mat,.86),FR=FREZ[st.frez]||null;own.mat.push(F,Fe);
  const sk=new THREE.MeshStandardMaterial({color:0xfbf9f4,roughness:.5});own.mat.push(sk);
  add(box(s.L,10,1.4,0,0,0),sk,false,true);  // skirting board
  const dark=new THREE.MeshBasicMaterial({color:0x000000,transparent:true,opacity:.78,depthWrite:false});own.mat.push(dark);
  const Dp=s.Dp,SU=s.SU,PLH=s.PLH;
  for(const c of s.covers){
    // front board 18 mm: fields, sill vent slot, plinth inlet; router profile = bevel
    const W=c.W,sh=new THREE.Shape(),ih=c.inlet.h,sp=c.inlet.sp,x0=c.x;
    sh.moveTo(0,0);
    if(c.inlet.t==='luk'&&ih>0){const a0=sp.x,a1=sp.x+sp.len,e=Math.min(6,sp.len/4);sh.lineTo(a0,0);sh.lineTo(a0,.29*ih);sh.bezierCurveTo(a0+e/2,.33*ih,a0+e,ih,(a0+a1)/2,ih);sh.bezierCurveTo(a1-e,ih,a1-e/2,.33*ih,a1,.29*ih);sh.lineTo(a1,0);}
    else if(c.inlet.t==='szczelina'&&ih>0){sh.lineTo(sp.x,0);sh.lineTo(sp.x,ih);sh.lineTo(sp.x+sp.len,ih);sh.lineTo(sp.x+sp.len,0);}
    sh.lineTo(W,0);sh.lineTo(W,SU);sh.lineTo(0,SU);sh.lineTo(0,0);
    for(const f of c.fields)sh.holes.push(rectPath(f.x,f.y,f.w,f.h));
    if(s.vent){const p=new THREE.Path();rr(p,7,SU-3.9,W-14,2.8,1.4);sh.holes.push(p);}
    if(c.inlet.t==='kratka'&&ih>0)for(let xx=sp.x+1.2;xx<sp.x+sp.len-1.2;xx+=2.2)sh.holes.push(rectPath(xx,.8,1.3,ih));
    const bg=extr([sh],1.8,FR);bg.translate(x0,0,Dp-1.8);const bm=add(bg,[F,Fe]);
    // plates 6 mm behind every field
    for(const f of c.fields){const g=await plateGeo(f);const me=new THREE.Mesh(g,[F,Fe]);me.position.set(x0+f.x,f.y,Dp-2.4);me.castShadow=me.receiveShadow=true;G.add(me);}
    // side boards with framed field and pipe notch
    const sd=c.side,ss=new THREE.Shape();ss.moveTo(8,0);ss.lineTo(Dp-1.8,0);ss.lineTo(Dp-1.8,SU);ss.lineTo(0,SU);ss.lineTo(0,9);ss.lineTo(8,9);ss.lineTo(8,0);
    ss.holes.push(rectPath(sd.fx,sd.fy0,Math.min(sd.fw,Dp-1.8-sd.fx-.5),sd.fh));
    const sg=await plateGeo(sd);
    for(const [xs,dir] of [[x0,1],[x0+W,-1]]){const g=extr([ss],1.8,FR);own.geo.push(g);const me=new THREE.Mesh(g,[F,Fe]);me.rotation.y=-Math.PI/2;me.position.set(dir>0?xs+1.8:xs,0,0);me.castShadow=me.receiveShadow=true;G.add(me);
      const pl=new THREE.Mesh(sg,[F,Fe]);pl.rotation.y=-Math.PI/2;pl.position.set(dir>0?xs+2.4:xs-1.8,sd.fy0,sd.fx);pl.castShadow=pl.receiveShadow=true;G.add(pl);}
    // occlusion inside the cover (no light reaches the wall behind the radiator)
    const oc=new THREE.PlaneGeometry(W-3.6,SU-.2);oc.translate(x0+W/2,SU/2,.15);own.geo.push(oc);G.add(new THREE.Mesh(oc,dark));
    // panel radiator with vertical convector ribs
    if(c.rad){const R=c.rad,rl=Math.min(R.L,W-4),rx=x0+(W-rl)/2;const rt=stripeTex('#f2f1ee','#d9d7d1',3.3,.35);own.tex.push(rt);rt.repeat.set(1/3.3,1/R.H);rt.offset.set(-rx/3.3,0);
      const rm=new THREE.MeshStandardMaterial({map:rt,roughness:.6,metalness:.05,envMapIntensity:.12,color:0x8d8b86});own.mat.push(rm);
      const rg=new THREE.BoxGeometry(rl,R.H,R.d);rg.translate(rx+rl/2,R.B+R.H/2,R.gap+R.d/2);add(rg,rm);
      const cap=new THREE.MeshStandardMaterial({color:0x2a2a2a,roughness:.7});own.mat.push(cap);add(box(rl-2,.3,R.d-1,rx+1,R.B+R.H,R.gap+.5),cap,false,false);
      const vl=new THREE.MeshStandardMaterial({color:0xe9e7e2,roughness:.35});own.mat.push(vl);const vg=new THREE.CylinderGeometry(1.4,1.4,6,20);vg.rotateX(Math.PI/2);vg.translate(rx+rl-3,R.B+R.H-5,R.gap+R.d+3);add(vg,vl);}
    if(st.led){const lc=new THREE.Color(st.ledColor||'#ffcf8a'),em=new THREE.MeshBasicMaterial({color:lc});own.mat.push(em);
      const eg=new THREE.PlaneGeometry(W-6,SU-10);eg.translate(x0+W/2,SU/2,.4);own.geo.push(eg);G.add(new THREE.Mesh(eg,em));
      const pl=new THREE.PointLight(lc,1.6,W*1.6,1.2);pl.position.set(x0+W/2,SU*.45,Dp*.55);G.add(pl);}
  }
  // segments between covers
  for(const g of s.gaps){const w=g.xb-g.xa;if(w<1)continue;
    if(g.mode==='full'){const sh=new THREE.Shape(),S=Math.min(s.S,w/4);sh.moveTo(0,0);sh.lineTo(w,0);sh.lineTo(w,SU);sh.lineTo(0,SU);sh.lineTo(0,0);
      const ph=s.H-PLH-2*S;if(w-2*S>4&&ph>4){sh.holes.push(rectPath(S,PLH+S,w-2*S,ph));const pg=box(w-2*S+1.6,ph+1.6,1.2,g.xa+S-.8,PLH+S-.8,Dp-1.8-.4);add(pg,F);}
      const bg=extr([sh],1.8,FR);bg.translate(g.xa,0,Dp-1.8);add(bg,[F,Fe]);sockets3(G,own,g.xa,g.xb,g.sock,Dp-.6);}
    else if(g.mode==='panel'){const th=g.th,y0=11,y1=SU-3,xa=g.xa+1.5,ww=w-3;if(ww>4){const sh=new THREE.Shape(),S=Math.min(s.S,ww/6);sh.moveTo(0,0);sh.lineTo(ww,0);sh.lineTo(ww,y1-y0);sh.lineTo(0,y1-y0);sh.lineTo(0,0);
      const bg=extr([sh],th,FR||{t:.2,s:.2,n:1});bg.translate(xa,y0,0);add(bg,[F,Fe]);
      if(ww-2*S>4){const gr=box(ww-2*S,y1-y0-2*S,.35,xa+S,y0+S,th-.3);const gm=finish(st.mat,.8);own.mat.push(gm);add(gr,gm,false,true);}
      sockets3(G,own,g.xa,g.xb,g.sock,th);}}
    else if(g.mode==='wall')sockets3(G,own,g.xa,g.xb,g.sock,0);
    if(g.kon.length){for(const x of g.kon){if(g.sup==='kon'){const p=new THREE.Shape(),d=Math.min(Dp,Dp-1);p.moveTo(0,SU);p.lineTo(d,SU);p.lineTo(d,SU-2.2);p.bezierCurveTo(d-2,SU-5,d*.45,SU-6,d*.3,SU-10);p.bezierCurveTo(d*.18,SU-13,2.2,SU-14.5,1.6,SU-16);p.lineTo(0,SU-16);p.lineTo(0,SU);
        const cg=extr([p],5,{t:.25,s:.25,n:2});own.geo.push(cg);const me=new THREE.Mesh(cg,[F,Fe]);me.rotation.y=-Math.PI/2;me.position.set(x+2.5,0,0);me.castShadow=me.receiveShadow=true;G.add(me);}
      else if(g.sup==='flat'){const fm=new THREE.MeshStandardMaterial({color:0x2b2b2b,metalness:.6,roughness:.45});own.mat.push(fm);add(box(3,.5,Dp-2,x-1.5,SU-.5,0),fm);add(box(3,8,.5,x-1.5,SU-8,0),fm);}}}}
  // sills: one piece per run, rounded front edge, closed ends, real openings with grilles
  const SM=new THREE.MeshPhysicalMaterial({color:0xfbfaf7,roughness:.32,clearcoat:.4,clearcoatRoughness:.3});own.mat.push(SM);
  const SD=Dp+4;
  for(const ru of s.runs){const xs=ru.x0-2,len=ru.x1-ru.x0+4,sh=new THREE.Shape();
    // plan outline: square at the wall, rounded front corners (closed, finished ends)
    sh.moveTo(0,0);sh.lineTo(len,0);sh.lineTo(len,SD-2.5);sh.quadraticCurveTo(len,SD,len-2.5,SD);sh.lineTo(2.5,SD);sh.quadraticCurveTo(0,SD,0,SD-2.5);sh.lineTo(0,0);
    for(const v of ru.vents){const p=new THREE.Path();rr(p,v.x-xs,v.y0,v.L,v.w,Math.min(1,v.w/2));sh.holes.push(p);}
    const g=extr([sh],4,{t:.7,s:.7,n:4});own.geo.push(g);const me=new THREE.Mesh(g,SM);me.rotation.x=Math.PI/2;me.position.set(xs,SU+4,0);me.castShadow=me.receiveShadow=true;G.add(me);
    for(const v of ru.vents){const gm=s.ventMat==='wood'?F:new THREE.MeshStandardMaterial({color:0xb9bcc0,metalness:.85,roughness:.3});if(gm!==F)own.mat.push(gm);
      const n=Math.floor(v.L/2.2),bx=[];for(let q=0;q<n;q++)bx.push(box(.9,1.2,v.w,v.x+1+q*2.2,SU+2.4,v.y0));
      for(const b of bx)add(b,gm,false,true);}}
  return G;}
function sockets3(G,own,xa,xb,n,z){if(!n)return;const m=new THREE.MeshStandardMaterial({color:0xfdfdfb,roughness:.35}),h=new THREE.MeshStandardMaterial({color:0x6b665f,roughness:.8});own.mat.push(m,h);
  const cx=(xa+xb)/2;for(let i=0;i<n;i++){const dx=(i-(n-1)/2)*9.2,b=box(8.6,8.6,1,cx+dx-4.3,27.4,z),c=new THREE.CylinderGeometry(2.4,2.4,.3,24);c.rotateX(Math.PI/2);c.translate(cx+dx,31.7,z+1.1);own.geo.push(b,c);
    const m1=new THREE.Mesh(b,m);m1.castShadow=true;m1.receiveShadow=true;G.add(m1);G.add(new THREE.Mesh(c,h));}}

// ---------- doors: casing, glazed leaves (3 × 5 frosted lites), black levers, hallway behind ----------
function door3D(G,own,d,T){const M=windowMats();if(!GL.dmats){GL.dmats={fr:new THREE.MeshStandardMaterial({color:0xf7f5f0,roughness:.38,envMapIntensity:.5}),
    gl:new THREE.MeshPhysicalMaterial({color:0xe4e9e8,roughness:.38,transparent:true,opacity:.72,envMapIntensity:1.2,side:THREE.DoubleSide}),
    bl:new THREE.MeshStandardMaterial({color:0x1d1d1d,metalness:.6,roughness:.35}),hall:new THREE.MeshStandardMaterial({color:0xcfc8bd,roughness:.95})};}
  const D=GL.dmats,add=(g,m)=>{own.geo.push(g);const me=new THREE.Mesh(g,m);me.castShadow=me.receiveShadow=true;G.add(me);return me;};
  // casing on the room side
  add(box(9,d.h+9,2.6,d.x-9,0,0),D.fr);add(box(9,d.h+9,2.6,d.x+d.w,0,0),D.fr);add(box(d.w+18,9,2.6,d.x-9,d.h,0),D.fr);add(box(d.w+26,4.5,5,d.x-13,d.h+26,0),D.fr);
  const lv=d.lv==2||(d.lv==null&&d.w>=120)?2:1,lw=d.w/lv;
  for(let k=0;k<lv;k++){const lx=d.x+k*lw,fr=8.5,gx=fr,gw=lw-2*fr,g0=d.h*.36,g1=d.h-fr,cols=lw>70?3:2,rows=5,cw=gw/cols,rh=(g1-g0)/rows,sh=new THREE.Shape();
    sh.moveTo(0,0);sh.lineTo(lw-.4,0);sh.lineTo(lw-.4,d.h-.4);sh.lineTo(0,d.h-.4);sh.lineTo(0,0);
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++)sh.holes.push(rectPath(gx+i*cw+1.2,g0+j*rh+1.2,cw-2.4,rh-2.4));
    const g=extr([sh],4.2,{t:.3,s:.3,n:2});g.translate(lx+.2,0,-6.5);add(g,D.fr);
    const pn=box(gw,g0-4-fr,1.2,lx+gx,fr,-2.6);add(pn,D.fr);                          // raised bottom panel
    const gp=new THREE.PlaneGeometry(gw,g1-g0);gp.translate(lx+gx+gw/2,(g0+g1)/2,-4.4);own.geo.push(gp);const gm=new THREE.Mesh(gp,D.gl);gm.renderOrder=2;G.add(gm);
    const hx=lv===2?(k===0?lx+lw-5:lx+5):lx+lw-7;add(box(1.6,1.6,4.5,hx-.8,104,-2.3),D.bl);const lp=lv===2&&k===1;add(box(10,1.6,1.6,lp?hx:hx-10,104,1.2),D.bl);}
  const hg=new THREE.PlaneGeometry(d.w+120,d.h+60);hg.translate(d.x+d.w/2,(d.h+60)/2,-T-120);own.geo.push(hg);G.add(new THREE.Mesh(hg,D.hall));}
// ---------- corner fireplace (white plaster, glass firebox, flames, niche, LED plinth, column to the ceiling) ----------
function flameTex(){if(GL.tex._fl)return GL.tex._fl;const c=document.createElement('canvas');c.width=256;c.height=256;const x=c.getContext('2d');
  for(let i=0;i<9;i++){const cx=40+i*22+Math.sin(i*2.3)*8,h=120+Math.sin(i*1.7)*50,g=x.createRadialGradient(cx,236,4,cx,236-h*.45,h*.7);g.addColorStop(0,'rgba(255,250,200,1)');g.addColorStop(.3,'rgba(255,190,60,.95)');g.addColorStop(.65,'rgba(235,90,20,.6)');g.addColorStop(1,'rgba(120,20,0,0)');
    x.fillStyle=g;x.beginPath();x.moveTo(cx-22,240);x.quadraticCurveTo(cx-26,236-h*.5,cx+Math.sin(i)*10,236-h);x.quadraticCurveTo(cx+26,236-h*.5,cx+22,240);x.fill();}
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return GL.tex._fl=t;}
function fire3D(G,own,f,s){const W=f.w,Hb=f.h||115,Dd=f.d||65,x0=f.x,CE=s.CE,right=x0+W>=s.L-3,left=!right&&x0<=3;
  const pl=new THREE.MeshStandardMaterial({color:0xf6f5f2,roughness:.82,envMapIntensity:.4}),dk=new THREE.MeshStandardMaterial({color:0x221d19,roughness:.9}),bk=new THREE.MeshStandardMaterial({color:0x2c2622,roughness:.95});own.mat.push(pl,dk,bk);
  const add=(g,m,c=true)=>{own.geo.push(g);const me=new THREE.Mesh(g,m);me.castShadow=c;me.receiveShadow=true;G.add(me);return me;};
  const b0=7,fy0=26,fy1=Math.min(Hb-30,fy0+48),cd=Dd*.62;let fx0=W*.1,fx1=W*.76;if(right)fx1=W;if(left)fx0=0;
  add(box(W-5,b0,Dd-5,x0+(left?0:2.5),0,0),dk);
  const led=new THREE.MeshBasicMaterial({color:0xffb860});own.mat.push(led);add(box(W-6,.8,.6,x0+(left?0:3),.3,Dd-5),led,false);
  add(box(W,fy0-b0,Dd,x0,b0,0),pl);add(box(W,Hb-fy1,Dd,x0,fy1,0),pl);                       // below / above firebox
  if(fx0>0)add(box(fx0,fy1-fy0,Dd,x0,fy0,0),pl);if(fx1<W)add(box(W-fx1,fy1-fy0,Dd,x0+fx1,fy0,0),pl);
  add(box(fx1-fx0,fy1-fy0,Dd-cd,x0+fx0,fy0,0),bk);                                          // back of the firebox
  add(box(fx1-fx0-1,1,cd-1,x0+fx0+.5,fy0,Dd-cd),dk);
  const logM=new THREE.MeshStandardMaterial({color:0x5b4030,roughness:.9});own.mat.push(logM);
  for(let i=0;i<4;i++){const lg=new THREE.CylinderGeometry(2.2,2.4,(fx1-fx0)*.55,10);lg.rotateZ(Math.PI/2);lg.rotateY((i-1.5)*.35);lg.translate(x0+(fx0+fx1)/2+(i-1.5)*4,fy0+3+i%2*3,Dd-cd*.55);add(lg,logM,false);}
  const fm=new THREE.MeshBasicMaterial({map:flameTex(),transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,toneMapped:false});own.mat.push(fm);
  for(const zz of [.35,.6]){const fg=new THREE.PlaneGeometry((fx1-fx0)*.85,(fy1-fy0)*.88);fg.translate(x0+(fx0+fx1)/2,fy0+(fy1-fy0)*.46,Dd-cd*zz);own.geo.push(fg);G.add(new THREE.Mesh(fg,fm));}
  const glass=windowMats().gl,gf=new THREE.PlaneGeometry(fx1-fx0,fy1-fy0);gf.translate(x0+(fx0+fx1)/2,(fy0+fy1)/2,Dd-.6);own.geo.push(gf);G.add(new THREE.Mesh(gf,glass));
  if(right||left){const gs=new THREE.PlaneGeometry(cd,fy1-fy0);gs.rotateY(Math.PI/2);gs.translate(right?x0+W-.6:x0+.6,(fy0+fy1)/2,Dd-cd/2);own.geo.push(gs);G.add(new THREE.Mesh(gs,glass));}
  const frm=new THREE.MeshStandardMaterial({color:0x111111,roughness:.5,metalness:.3});own.mat.push(frm);add(box(fx1-fx0,1.6,1,x0+fx0,fy0-1.6,Dd-1),frm,false);add(box(fx1-fx0,1.6,1,x0+fx0,fy1,Dd-1),frm,false);
  const fl=new THREE.PointLight(0xff9a40,2.2,420,1.4);fl.position.set(x0+(fx0+fx1)/2,fy0+18,Dd+12);G.add(fl);
  // niche with a plant
  const nx=right?x0+W*.08:x0+W*.74,nw=W*.18;add(box(nw,20,8,nx,Hb-34,Dd-8.2),bk);
  const pm=new THREE.MeshStandardMaterial({color:0x4d7a36,roughness:.8});own.mat.push(pm);for(let i=0;i<7;i++){const sg=new THREE.SphereGeometry(2.4,8,6);sg.translate(nx+nw/2+Math.sin(i*1.9)*3.5,Hb-28+Math.cos(i*1.3)*3-i*.8,Dd-4+Math.sin(i)*1.5);add(sg,pm,false);}
  const nl=new THREE.PointLight(0xffd59a,.5,60,1.5);nl.position.set(nx+nw/2,Hb-16,Dd-3);G.add(nl);
  // column to the ceiling with a small cornice
  const cw=Math.max(30,W*.42),cx=x0+(right?W-cw-W*.12:left?W*.12:(W-cw)/2),cdp=Math.min(Dd*.62,45);add(box(cw,CE-Hb-12,cdp,cx,Hb,0),pl);add(box(cw+6,6,cdp+3,cx-3,CE-12,0),pl);}
// ---------- 3D cornice along the top of the wall ----------
function crown(G,own,s){const p=new THREE.Shape(),CE=s.CE;p.moveTo(0,CE);p.lineTo(0,CE-13);p.lineTo(1.2,CE-13);p.quadraticCurveTo(2,CE-3,12,CE-1.2);p.lineTo(13,CE);p.lineTo(0,CE);
  const g=new THREE.ExtrudeGeometry([p],{depth:s.L,bevelEnabled:false,curveSegments:8});cmUV(g);own.geo.push(g);const m=GL.crownM||(GL.crownM=new THREE.MeshStandardMaterial({color:0xfbfaf6,roughness:.6}));
  const me=new THREE.Mesh(g,m);me.rotation.y=-Math.PI/2;me.position.set(s.L,0,0);me.receiveShadow=true;G.add(me);}
// ---------- crystal chandelier ----------
function chandelier(S,own,cx,cz,CE){const Gc=new THREE.Group(),gold=new THREE.MeshStandardMaterial({color:0xc9a55a,metalness:.95,roughness:.25,envMapIntensity:1.2}),
  cry=new THREE.MeshPhysicalMaterial({color:0xffffff,metalness:0,roughness:0,transparent:true,opacity:.55,envMapIntensity:2.4,ior:1.6,specularIntensity:1}),
  bulb=new THREE.MeshBasicMaterial({color:0xfff0c8,toneMapped:false}),wax=new THREE.MeshStandardMaterial({color:0xfbf8f0,roughness:.5,emissive:0x6a665f});own.mat.push(gold,cry,bulb,wax);
  const add=(g,m,x,y,z)=>{if(x!=null)g.translate(x,y,z);own.geo.push(g);const me=new THREE.Mesh(g,m);Gc.add(me);return me;};
  const ros=new THREE.CylinderGeometry(16,18,2.5,40);add(ros,wax,0,CE-1.25,0);
  add(new THREE.CylinderGeometry(.5,.5,34,8),gold,0,CE-19,0);
  const prof=[[0,0],[6,2],[9,8],[6,14],[3,18],[4,24],[2.5,30],[0,32]].map(p=>new THREE.Vector2(p[0],p[1]));const body=new THREE.LatheGeometry(prof,28);add(body,gold,0,CE-36-32,0);
  const arms=8,R=42,y0=CE-60;
  for(let i=0;i<arms;i++){const a=i/arms*Math.PI*2,ca=Math.cos(a),sa=Math.sin(a);
    const cur=new THREE.CatmullRomCurve3([new THREE.Vector3(ca*6,y0+6,sa*6),new THREE.Vector3(ca*R*.45,y0-10,sa*R*.45),new THREE.Vector3(ca*R*.9,y0-4,sa*R*.9),new THREE.Vector3(ca*R,y0+6,sa*R)]);
    add(new THREE.TubeGeometry(cur,24,.7,8,false),gold);
    add(new THREE.CylinderGeometry(2.6,1.4,2.5,16),gold,ca*R,y0+7,sa*R);add(new THREE.CylinderGeometry(1,1,9,12),wax,ca*R,y0+12.5,sa*R);
    const fb=new THREE.SphereGeometry(1.5,12,10);fb.scale(1,1.6,1);add(fb,bulb,ca*R,y0+19,sa*R);
    for(let k=0;k<3;k++){const t=.3+k*.25,p=cur.getPoint(t),dr=new THREE.OctahedronGeometry(1.5,0);dr.scale(1,1.9,1);add(dr,cry,p.x,p.y-5,p.z);}
    const pr=new THREE.OctahedronGeometry(2.4,0);pr.scale(1,2.2,1);add(pr,cry,ca*R*.55,y0-24,sa*R*.55);}
  for(let i=0;i<24;i++){const a=i/24*Math.PI*2;add(new THREE.SphereGeometry(.9,8,6),cry,Math.cos(a)*R*.62,y0-13-Math.sin(i*1.3)*.6,Math.sin(a)*R*.62);}
  const tip=new THREE.OctahedronGeometry(3.5,0);tip.scale(1,2.4,1);add(tip,cry,0,CE-36-32-8,0);
  const L=new THREE.PointLight(0xffe2b0,1.4,1400,1.2);L.position.set(0,y0+12,0);Gc.add(L);
  Gc.position.set(cx,0,cz);S.add(Gc);return Gc;}
// ---------- wall placement in the room (plan cm: x right, y down -> 3D: x, z) ----------
function wallT(r,i){const d=+PRJ.building.wallD||45;return Math.max(20,Math.min(80,wallExt(r,i)>1?d:Math.min(d,30)));}
function wallFrame(r,i){const p=r.pts[i],q=r.pts[(i+1)%r.pts.length],L=Math.hypot(q[0]-p[0],q[1]-p[1])||1,dx=(q[0]-p[0])/L,dz=(q[1]-p[1])/L;
  let nx=-dz,nz=dx;const mx=(p[0]+q[0])/2+nx*2,mz=(p[1]+q[1])/2+nz*2;if(!inPoly(mx,mz,r.pts)){nx=-nx;nz=-nz;}
  // local x must be "to the right" when facing the wall from the room: right = (nz,-nx)
  const rx=nz,rz=-nx,same=dx*rx+dz*rz>0,o=same?p:q;
  const m=new THREE.Matrix4().makeBasis(new THREE.Vector3(rx,0,rz),new THREE.Vector3(0,1,0),new THREE.Vector3(nx,0,nz));m.setPosition(o[0],0,o[1]);
  return {m,nx,nz,px:(p[0]+q[0])/2,pz:(p[1]+q[1])/2,L,flip:!same};}
function place(G,fr){G.matrixAutoUpdate=false;G.matrix.copy(fr.m);if(fr.flip){G.matrix.multiply(new THREE.Matrix4().makeTranslation(fr.L,0,0).multiply(new THREE.Matrix4().makeScale(-1,1,1)));}}
// ---------- scene ----------
function disposeLights(S){if(S)S.traverse(o=>{if(o.isLight&&o.dispose)o.dispose();});}
function disposeOwn(own){if(!own)return;own.geo.forEach(g=>{if(![...GL.geo.values()].includes(g))g.dispose()});own.mat.forEach(m=>m.dispose());own.tex.forEach(t=>t.dispose());}
function lights(S,cx,cy,cz,span,dir){const hemi=new THREE.HemisphereLight(0xfff8f0,0xcbb9a3,.34);S.add(hemi);
  const d=new THREE.DirectionalLight(0xfff4e6,2.6);d.position.set(cx+dir[0]*span,cy+span*1.1,cz+dir[2]*span);d.target.position.set(cx,cy*.5,cz);S.add(d,d.target);
  d.castShadow=true;d.shadow.mapSize.set(2048,2048);const c=d.shadow.camera,e=span*.75;c.left=-e;c.right=e;c.top=e;c.bottom=-e;c.near=1;c.far=span*4;d.shadow.bias=-.0004;d.shadow.normalBias=.4;d.shadow.radius=3;
  const fill=new THREE.DirectionalLight(0xe8eefc,.45);fill.position.set(cx-dir[0]*span,cy+span*.4,cz-dir[2]*span*.2);S.add(fill);}
function orbitBind(cv){if(cv._orb)return;cv._orb=1;const ptr=new Map();let pd=0,pm=null,moved=0;
  const lim=()=>{const o=GL.orb;o.p=Math.max(o.pmin,Math.min(o.pmax,o.p));if(o.ylim!=null){const dy=Math.atan2(Math.sin(o.y-o.y0),Math.cos(o.y-o.y0));if(Math.abs(dy)>o.ylim)o.y=o.y0+Math.sign(dy)*o.ylim;}o.d=Math.max(o.dmin,Math.min(o.dmax,o.d));};
  cv.addEventListener('pointerdown',e=>{cv.setPointerCapture&&cv.setPointerCapture(e.pointerId);ptr.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(ptr.size===2){const [a,b]=[...ptr.values()];pd=Math.hypot(a[0]-b[0],a[1]-b[1]);pm=[(a[0]+b[0])/2,(a[1]+b[1])/2];}});
  cv.addEventListener('pointermove',e=>{if(!ptr.has(e.pointerId)||!GL.orb)return;const p=ptr.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];moved+=Math.abs(dx)+Math.abs(dy);ptr.set(e.pointerId,[e.clientX,e.clientY]);const o=GL.orb;
    if(ptr.size===1){o.y-=dx*.006;o.p+=dy*.005;}
    else if(ptr.size===2){const [a,b]=[...ptr.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2];if(pd)o.d*=pd/d;pd=d;
      if(pm){const k=o.d/(cv.clientHeight||600)*1.2,rgt=new THREE.Vector3(Math.cos(o.y),0,-Math.sin(o.y));o.t.addScaledVector(rgt,-(m[0]-pm[0])*k);o.t.y+=(m[1]-pm[1])*k;}pm=m;}
    lim();glReq();});
  const up=e=>{const was=ptr.has(e.pointerId);ptr.delete(e.pointerId);pd=0;pm=null;
    if(was&&moved<6&&GL.onTap&&GL.cam){const r=cv.getBoundingClientRect(),v=new THREE.Vector2((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1),rc=new THREE.Raycaster();rc.setFromCamera(v,GL.cam);
      const hit=rc.intersectObjects(GL.scene.children,true).find(h=>h.object.userData.room&&h.object.visible);if(hit)GL.onTap(hit.object.userData.room);}};
  cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',e=>{ptr.delete(e.pointerId);pd=0;pm=null});
  cv.addEventListener('wheel',e=>{if(!GL.orb)return;e.preventDefault();GL.orb.d*=e.deltaY>0?1.1:.9;lim();glReq();},{passive:false});}
function mount(el){const r=glRenderer();el.innerHTML='';el.appendChild(r.domElement);orbitBind(r.domElement);GL.el=el;
  const fit=()=>{const w=el.clientWidth||800,h=el.clientHeight||500;r.setSize(w,h,false);if(GL.cam){GL.cam.aspect=w/h;GL.cam.updateProjectionMatrix();}glReq();};
  if(GL.ro)GL.ro.disconnect();GL.ro=new ResizeObserver(fit);GL.ro.observe(el);fit();}
function swapScene(S,cam,orb,mode,own,walls){GL.land=[];GL.stat=[];GL.ceil=[];S.traverse(m=>{if(m.userData.land)GL.land.push(m);if(m.userData.stat)GL.stat.push(m);if(m.userData.ceil)GL.ceil.push(m);});const old=GL.own,oldS=GL.scene;GL.scene=S;GL.cam=cam;GL.mode=mode;GL.walls=walls||[];GL.own=own;
  if(orb){const keep=GL.orb&&GL.keep===orb.key;GL.orb=keep?Object.assign(orb,{y:GL.orb.y,p:GL.orb.p,d:GL.orb.d,t:GL.orb.t}):orb;GL.keep=orb.key;}
  if(oldS){disposeOwn(old);disposeLights(oldS);}const w=GL.el.clientWidth||800,h=GL.el.clientHeight||500;cam.aspect=w/h;cam.updateProjectionMatrix();glReq();}
function glMsg(el,t){if(!el.querySelector('canvas'))el.innerHTML=`<p style="padding:24px;margin:0;color:#5b544b">${t}</p>`;}
function glState(st){return {mat:st.mat!=null?st.mat:MAT.cur,frez:st.frez||(window.IXT&&IXT.frez)||'brak',led:st.led,ledColor:st.ledColor||P.ledColor};}
const ctl={dispose(){GL.tok++;if(GL.scene){disposeOwn(GL.own);disposeLights(GL.scene);GL.scene=null;GL.own=null;}if(GL.r)GL.r.renderLists.dispose();if(GL.ro){GL.ro.disconnect();GL.ro=null;}GL.el=null;V3.ctx=null;R3.ctx=null;},
  reset(){if(GL.orb0){GL.orb=Object.assign({},GL.orb0,{t:GL.orb0.t.clone()});glReq();}},zoom(f){if(GL.orb){GL.orb.d=Math.max(GL.orb.dmin,Math.min(GL.orb.dmax,GL.orb.d*f));glReq();}},
  look(m){const o=GL.orb,b=GL.orb0;if(!o||!b)return;o.t.copy(b.t);if(m==='okno'){o.y=b.y0;if(GL.roomPoly){o.t.y=150;o.p=.04;o.d=b.d*.28;}else{o.p=.2;o.d=b.d}}else if(m==='gora'){o.p=1.45;o.y=b.y0;o.d=b.d*1.05}else if(m==='bok'){o.y=b.y0-1.15;o.p=.25;o.d=b.d}else{o.y=b.y0+.7;o.p=.55;o.d=b.d}glReq();}};
// cover close-up: the active wall with everything on it, camera on the active cover
async function build3(el,state){const tok=++GL.tok;try{await loadThree();}catch(e){glMsg(el,P.lang==='de'?'3D braucht beim ersten Start Internet.':'Widok 3D przy pierwszym uruchomieniu potrzebuje internetu.');return;}
  if(tok!==GL.tok)return;const KK=AK();if(!KK){el.innerHTML=noCov();return;}
  if(GL.el!==el)mount(el);V3.ctx=ctl;const r=room(),wi=PRJ.act.wi,st=glState(state),own={geo:[],mat:[],tex:[]};
  const s=wallSpec(r,wi,true,false),G=await buildWall(s,st,{own,detail:true,px:2.2,thick:0,T:wallT(r,wi),view:true});if(tok!==GL.tok){disposeOwn(own);return;}
  GL.roomPoly=null;const S=new THREE.Scene();S.background=new THREE.Color(0xe6e1d8);S.environment=GL.env;S.add(G);
  const fl=new THREE.MeshStandardMaterial({map:floorTex(),roughness:.55});own.mat.push(fl);const fg=new THREE.PlaneGeometry(s.L+200,260);fg.rotateX(-Math.PI/2);fg.translate(s.L/2,0,120);own.geo.push(fg);const fm=new THREE.Mesh(fg,fl);fm.receiveShadow=true;S.add(fm);
  const c=s.covers.find(x=>x.k===KK)||s.covers[0],cx=c.x+c.W/2,cy=s.SU*.5;lights(S,cx,s.SU,s.Dp,Math.max(220,c.W*1.8),[-.55,0,1]);
  const cam=new THREE.PerspectiveCamera(32,1,2,30000),d=Math.max(c.W*1.15,s.SU*2)/(2*Math.tan(16*Math.PI/180))*1.05;
  const orb={key:'c|'+r.id+'|'+wi+'|'+KK,t:new THREE.Vector3(cx,cy,s.Dp*.5),y:-.42,y0:0,p:.2,d,pmin:-.1,pmax:1.35,ylim:1.35,dmin:d*.12,dmax:d*3};GL.orb0=Object.assign({},orb,{t:orb.t.clone()});
  swapScene(S,cam,orb,'cover',own,[]);}
// room: every wall with its covers, dollhouse
async function buildRoom(el,state){const tok=++GL.tok;try{await loadThree();}catch(e){glMsg(el,P.lang==='de'?'3D braucht beim ersten Start Internet.':'Widok 3D przy pierwszym uruchomieniu potrzebuje internetu.');return;}
  if(tok!==GL.tok)return;if(GL.el!==el)mount(el);R3.ctx=ctl;const r=room(),st=glState(state),own={geo:[],mat:[],tex:[]},S=new THREE.Scene(),walls=[];
  S.background=new THREE.Color(0xe6e1d8);S.environment=GL.env;
  let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9;for(const p of r.pts){x0=Math.min(x0,p[0]);z0=Math.min(z0,p[1]);x1=Math.max(x1,p[0]);z1=Math.max(z1,p[1]);}
  const span=Math.max(x1-x0,z1-z0,r.h),px=Math.min(2.2,2048/Math.max(...r.pts.map((_,i)=>wallLen(r,i)),r.h));
  for(let i=0;i<r.pts.length;i++){if(wallLen(r,i)<1)continue;const s=wallSpec(r,i,true,false),G=await buildWall(s,st,{own,detail:true,px,thick:14,T:wallT(r,i),view:i===PRJ.act.wi});if(tok!==GL.tok){disposeOwn(own);return;}
    const fr=wallFrame(r,i);place(G,fr);S.add(G);walls.push({g:G,nx:fr.nx,nz:fr.nz,px:fr.px,pz:fr.pz});}
  const shp=new THREE.Shape(r.pts.map(p=>new THREE.Vector2(p[0],-p[1]))),fgeo=new THREE.ShapeGeometry(shp);fgeo.rotateX(-Math.PI/2);cmUV(fgeo);own.geo.push(fgeo);
  const fl=new THREE.MeshPhysicalMaterial({map:floorTex(),roughness:.42,clearcoat:.25,clearcoatRoughness:.35,envMapIntensity:.6});own.mat.push(fl);const fm=new THREE.Mesh(fgeo,fl);fm.receiveShadow=true;S.add(fm);
  const cg=new THREE.ShapeGeometry(new THREE.Shape(r.pts.map(p=>new THREE.Vector2(p[0],p[1]))));cg.rotateX(Math.PI/2);cg.translate(0,r.h,0);own.geo.push(cg);
  const cm=new THREE.MeshStandardMaterial({color:0xfbfaf7,roughness:.95,side:THREE.DoubleSide,emissive:0x8a867f});own.mat.push(cm);const ceil=new THREE.Mesh(cg,cm);ceil.receiveShadow=true;ceil.userData.ceil=1;S.add(ceil);
  let gx=0,gz=0;for(const p of r.pts){gx+=p[0];gz+=p[1];}gx/=r.pts.length;gz/=r.pts.length;if(!inPoly(gx,gz,r.pts)){gx=(x0+x1)/2;gz=(z0+z1)/2;}
  const ch=chandelier(S,own,gx,gz,r.h);
  GL.roomPoly={pts:r.pts,h:r.h};
  const cx=(x0+x1)/2,cz=(z0+z1)/2,fr=wallFrame(r,Math.min(PRJ.act.wi,r.pts.length-1));lights(S,cx,r.h,cz,span*1.2,[fr.nx*.6-fr.nz*.5,0,fr.nz*.6+fr.nx*.5]);
  const cam=new THREE.PerspectiveCamera(38,1,5,40000),d=span*1.55,y0=Math.atan2(fr.nx,fr.nz);
  const orb={key:'r|'+r.id,t:new THREE.Vector3(cx,r.h*.42,cz),y:y0+.55,y0,p:.48,d,pmin:.02,pmax:1.52,ylim:null,dmin:span*.25,dmax:span*4};GL.orb0=Object.assign({},orb,{t:orb.t.clone()});
  swapScene(S,cam,orb,'room',own,walls);
  const A=roomArea(r)/1e4,info=el.parentElement&&el.parentElement.querySelector('.r3info');if(info)info.textContent=`${r.name} · ${A.toFixed(1).replace('.',',')} m² · ${(r.h/100).toFixed(2).replace('.',',')} m`;}
// building: rooms as boxes with their elevations, tap a floor to open the room
async function buildBuilding(el,state,onTap){const tok=++GL.tok;try{await loadThree();}catch(e){glMsg(el,P.lang==='de'?'3D braucht beim ersten Start Internet.':'Widok 3D przy pierwszym uruchomieniu potrzebuje internetu.');return;}
  if(tok!==GL.tok)return;if(GL.el!==el)mount(el);R3.ctx=ctl;GL.onTap=onTap;
  const fl=PRJ.floors,show=state.floor||'all',zs=[];let z=0;for(const f of fl){zs.push(z);const hs=PRJ.rooms.filter(r=>r.floor===f.id).map(r=>r.h);z+=(hs.length?Math.max(...hs):f.h)+30;}
  const rs=PRJ.rooms.filter(r=>show==='all'||r.floor===show);if(!rs.length){el.innerHTML=`<p style="padding:24px">${P.lang==='de'?'Keine Räume.':'Brak pomieszczeń.'}</p>`;GL.el=null;return;}
  GL.roomPoly=null;const own={geo:[],mat:[],tex:[]},S=new THREE.Scene(),walls=[],st=glState(state);S.background=new THREE.Color(0xe6e1d8);S.environment=GL.env;
  let x0=1e9,z0=1e9,x1=-1e9,z1=-1e9,ymax=0;
  const flm=new THREE.MeshStandardMaterial({map:floorTex(),roughness:.55}),slab=new THREE.MeshStandardMaterial({color:0xd8d0c4,roughness:.9});own.mat.push(flm,slab);
  for(const r of rs){const zz=zs[floorIdx(r.floor)];ymax=Math.max(ymax,zz+r.h);for(const p of r.pts){x0=Math.min(x0,p[0]);z0=Math.min(z0,p[1]);x1=Math.max(x1,p[0]);z1=Math.max(z1,p[1]);}
    const px=Math.min(.9,1024/Math.max(...r.pts.map((_,i)=>wallLen(r,i)),r.h));
    for(let i=0;i<r.pts.length;i++){if(wallLen(r,i)<1)continue;const s=wallSpec(r,i,false,true),G=await buildWall(s,st,{own,detail:false,px,thick:12});if(tok!==GL.tok){disposeOwn(own);return;}
      const fr=wallFrame(r,i);place(G,fr);const H=new THREE.Group();H.position.y=zz;H.add(G);S.add(H);walls.push({g:H,nx:fr.nx,nz:fr.nz,px:fr.px,pz:fr.pz});}
    const shp=new THREE.Shape(r.pts.map(p=>new THREE.Vector2(p[0],-p[1]))),g=new THREE.ShapeGeometry(shp);g.rotateX(-Math.PI/2);g.translate(0,zz+.5,0);cmUV(g);own.geo.push(g);
    const m=new THREE.Mesh(g,flm);m.receiveShadow=true;m.userData.room=r.id;S.add(m);
    const sg=new THREE.ExtrudeGeometry(shp,{depth:22,bevelEnabled:false});sg.rotateX(-Math.PI/2);sg.translate(0,zz-22.2,0);own.geo.push(sg);const sm=new THREE.Mesh(sg,slab);sm.userData.room=r.id;sm.receiveShadow=true;S.add(sm);
    const cv=document.createElement('canvas');cv.width=512;cv.height=128;const x=cv.getContext('2d');x.font='700 54px Manrope,Inter,sans-serif';x.textAlign='center';x.textBaseline='middle';
    x.lineWidth=10;x.strokeStyle='rgba(60,40,25,.85)';x.strokeText(r.name+(r.id===PRJ.act.room?' ●':''),256,64);x.fillStyle='#fff8ef';x.fillText(r.name+(r.id===PRJ.act.room?' ●':''),256,64);
    const lt=new THREE.CanvasTexture(cv);lt.colorSpace=THREE.SRGBColorSpace;own.tex.push(lt);const lm=new THREE.SpriteMaterial({map:lt,depthTest:false});own.mat.push(lm);
    const sp=new THREE.Sprite(lm);let cx=0,cz=0;for(const p of r.pts){cx+=p[0];cz+=p[1];}sp.position.set(cx/r.pts.length,zz+40,cz/r.pts.length);const sc=Math.min(r.w,r.d)*.8;sp.scale.set(sc,sc/4,1);sp.userData.room=r.id;S.add(sp);}
  const span=Math.max(x1-x0,z1-z0,ymax),cx=(x0+x1)/2,cz=(z0+z1)/2;lights(S,cx,ymax,cz,span*1.3,[-.5,0,.8]);
  const cam=new THREE.PerspectiveCamera(36,1,5,50000),d=span*1.7;
  const orb={key:'b|'+show,t:new THREE.Vector3(cx,ymax*.4,cz),y:-.6,y0:-.6,p:.62,d,pmin:.05,pmax:1.52,ylim:null,dmin:span*.2,dmax:span*5};GL.orb0=Object.assign({},orb,{t:orb.t.clone()});
  GL.mode='room';swapScene(S,cam,orb,'room',own,walls);
  const info=el.parentElement&&el.parentElement.querySelector('.r3info');if(info)info.textContent=`${PRJ.building.name||''} · ${rs.length} ${P.lang==='de'?'Räume · Raum antippen':'pomieszczeń · stuknij pokój'}`;}
