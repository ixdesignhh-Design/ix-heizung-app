// ---- realistic finishes: procedural, tileable textures (2D patterns in SVG + 3D maps), no image files ----
// kind: lak = satin lacquer, mat = matt lacquer, str = structured powder paint, wood = veneer / solid wood, metal = brushed metal
const MATS=[
 {id:'bialy',   n:'Biały satyna',       de:'Weiß seidenmatt',     kind:'lak',  base:'#f6f5f1', rough:.38, cc:.35},
 {id:'kosc',    n:'Kość słoniowa',      de:'Elfenbein',           kind:'lak',  base:'#ede3cf', rough:.40, cc:.30},
 {id:'grafit',  n:'Grafit mat',         de:'Graphit matt',        kind:'mat',  base:'#434341', rough:.78},
 {id:'dab',     n:'Dąb naturalny',      de:'Eiche natur',         kind:'wood', wood:'oak',    rough:.62},
 {id:'orzech',  n:'Orzech amerykański', de:'Nussbaum',            kind:'wood', wood:'walnut', rough:.55},
 {id:'antracyt',n:'Antracyt struktura', de:'Anthrazit Struktur',  kind:'str',  base:'#2d2f32', rough:.86},
 {id:'szalwia', n:'Szałwia',            de:'Salbeigrün',          kind:'mat',  base:'#9ba692', rough:.72},
 {id:'granat',  n:'Granat',             de:'Marineblau',          kind:'mat',  base:'#27354b', rough:.70},
 {id:'zloto',   n:'Mosiądz szczotkowany',de:'Messing gebürstet',  kind:'metal',base:'#b9975a', rough:.34, metal:.9}
];
const MAT={cache:{},url:{},sw:{},cur:0,onready:null};
// tileable value noise (period px,py in lattice cells)
function _h(i,j,s){let n=(i*374761393+j*668265263+s*1442695041)|0;n=(n^(n>>>13))*1274126177|0;return ((n^(n>>>16))>>>0)/4294967295;}
function _vn(x,y,px,py,s){const i=Math.floor(x),j=Math.floor(y),fx=x-i,fy=y-j,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),
  i0=((i%px)+px)%px,i1=(i0+1)%px,j0=((j%py)+py)%py,j1=(j0+1)%py;
  const a=_h(i0,j0,s),b=_h(i1,j0,s),c=_h(i0,j1,s),d=_h(i1,j1,s);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;}
function _fbm(x,y,px,py,s,o){let t=0,a=.5,f=1,n=0;for(let k=0;k<o;k++){t+=a*_vn(x*f,y*f,px*f,py*f,s+k*17);n+=a;a*=.5;f*=2;}return t/n;}
const _rgb=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255]};
const _mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const _sst=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
// returns {canvas, w, h (cm of one tile), base}
function matTex(m){if(MAT.cache[m.id])return MAT.cache[m.id];
  let W,Hh,cw,ch;if(m.kind==='wood'){W=512;Hh=256;cw=90;ch=45;}else if(m.kind==='metal'){W=512;Hh=128;cw=60;ch=15;}else{W=256;Hh=256;cw=24;ch=24;}
  const cv=document.createElement('canvas');cv.width=W;cv.height=Hh;const x=cv.getContext('2d'),im=x.createImageData(W,Hh),d=im.data;
  const base=m.base?_rgb(m.base):[180,140,100];
  for(let y=0;y<Hh;y++)for(let X=0;X<W;X++){const u=X/W,v=y/Hh;let c;
    if(m.kind==='wood'){const oak=m.wood==='oak';
      const early=oak?[214,176,128]:[124,86,60],late=oak?[176,130,82]:[78,52,36],mid=oak?[196,154,106]:[98,66,46];
      const warp=_fbm(u*2,v*2,2,2,oak?11:23,4),warp2=_fbm(u*8,v*4,8,4,oak?5:7,3);
      const ring=v*(oak?9:7)+warp*(oak?2.6:3.4)+warp2*.35,t=ring-Math.floor(ring);
      const lw=_sst(.45,.85,t)*(1-_sst(.9,1,t));
      c=_mix(early,late,lw*.7);c=_mix(c,mid,.3*_fbm(u*3,v*2,3,2,3,3));
      const pore=_sst(.74,.92,_vn(u*90,v*520,90,520,oak?41:43))*(oak?.10:.08);       // fine pores along the grain
      const fleck=oak?_sst(.86,.97,_fbm(u*14,v*36,14,36,61,2))*.06:0;                  // oak ray flecks
      const tone=.94+.1*_fbm(u*2,v*4,2,4,71,3);
      c=c.map(q=>q*tone*(1-pore)+fleck*30);}
    else if(m.kind==='metal'){const s=_vn(u*3,v*420,3,420,5)*.6+_vn(u*9,v*900,9,900,9)*.4,g=.9+.22*s+.06*_fbm(u*2,v*2,2,2,4,2);c=base.map(q=>q*g);}
    else if(m.kind==='str'){const p=_fbm(u*22,v*22,22,22,3,3),f=_vn(u*96,v*96,96,96,8),g=.84+.32*p+.1*(f-.5);c=base.map(q=>q*g);}
    else if(m.kind==='mat'){const f=_vn(u*128,v*128,128,128,13),p=_fbm(u*6,v*6,6,6,17,3),g=.955+.07*(f-.5)+.05*(p-.5);c=base.map(q=>q*g);}
    else{const f=_vn(u*128,v*128,128,128,13),p=_fbm(u*4,v*4,4,4,19,3),g=.985+.018*(f-.5)+.02*(p-.5);c=base.map(q=>q*g);}
    const i=(y*W+X)*4;d[i]=Math.max(0,Math.min(255,c[0]));d[i+1]=Math.max(0,Math.min(255,c[1]));d[i+2]=Math.max(0,Math.min(255,c[2]));d[i+3]=255;}
  x.putImageData(im,0,0);
  let s=[0,0,0];for(let i=0;i<d.length;i+=4){s[0]+=d[i];s[1]+=d[i+1];s[2]+=d[i+2];}const n=d.length/4,avg='#'+s.map(v=>Math.round(v/n).toString(16).padStart(2,'0')).join('');
  return MAT.cache[m.id]={canvas:cv,w:cw,h:ch,avg};}
// small CSS swatch (data URL, made once)
function matSwatch(i){const m=MATS[i];if(MAT.sw[m.id])return MAT.sw[m.id];const t=matTex(m),c=document.createElement('canvas');c.width=c.height=48;const x=c.getContext('2d');
  x.drawImage(t.canvas,0,0,Math.min(t.canvas.width,t.canvas.width*.25),Math.min(t.canvas.height,t.canvas.height*.5),0,0,48,48);
  const g=x.createLinearGradient(0,0,48,48);g.addColorStop(0,'rgba(255,255,255,.28)');g.addColorStop(.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(0,0,0,.18)');x.fillStyle=g;x.fillRect(0,0,48,48);
  return MAT.sw[m.id]='url('+c.toDataURL('image/png')+')';}
// blob URL of the tile for SVG <image>; calls back when ready
function matURL(i,cb){const m=MATS[i];if(MAT.url[m.id])return MAT.url[m.id];const t=matTex(m);
  if(!MAT.url['_p'+m.id]){MAT.url['_p'+m.id]=1;t.canvas.toBlob(b=>{if(!b)return;MAT.url[m.id]=URL.createObjectURL(b);cb&&cb();},'image/jpeg',.9);}
  return null;}
// SVG pattern defs for the current finish: #mc (boards), #mp (plates, shifted so the grain does not continue 1:1)
function matDefs(){const i=MAT.cur,m=MATS[i],t=matTex(m),u=matURL(i,()=>MAT.onready&&MAT.onready());
  const img=(dx)=>u?`<image href="${u}" x="${dx}" y="0" width="${t.w}" height="${t.h}" preserveAspectRatio="none"/>`+(dx?`<image href="${u}" x="${dx-t.w}" y="0" width="${t.w}" height="${t.h}" preserveAspectRatio="none"/>`:''):'';
  return `<pattern id="mc" patternUnits="userSpaceOnUse" width="${t.w}" height="${t.h}"><rect width="${t.w}" height="${t.h}" fill="${t.avg}"/>${img(0)}</pattern>`+
         `<pattern id="mp" patternUnits="userSpaceOnUse" width="${t.w}" height="${t.h}"><rect width="${t.w}" height="${t.h}" fill="${t.avg}"/>${img(t.w*.37)}</pattern>`;}
