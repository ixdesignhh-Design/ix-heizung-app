// ---- view through the windows: the garden photo, graded for the season; used by 2D (SVG pattern) and 3D (projected landscape) ----
const SEASONS=[['wiosna','Wiosna','Frühling'],['lato','Lato','Sommer'],['jesien','Jesień','Herbst'],['zima','Zima','Winter'],['wieczor','Wieczór','Abend']];
const VIEW={season:'wiosna',img:null,cv:null,key:'',url:null,urlKey:'',loading:null,onready:null,
  sky:{wiosna:['#9cc4ec','#e6f0f8'],lato:['#7fb4ea','#dcecf9'],jesien:['#a8bcd0','#e9e4d8'],zima:['#c7d3df','#eef1f4'],wieczor:['#2c3557','#f0a868']}};
try{VIEW.season=localStorage.getItem('ixSeason')||'wiosna';}catch(e){}
// default view: wide garden panorama + depth map (white = near); an own photo has no depth map
function viewIsDefault(){return viewSrc()==='widok.jpg'}
function viewDepth(){if(!viewIsDefault())return Promise.resolve(null);if(VIEW.depth)return Promise.resolve(VIEW.depth);
  return VIEW.dl||(VIEW.dl=new Promise(res=>{const im=new Image();im.onload=()=>{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0);const d=x.getImageData(0,0,c.width,c.height);
    VIEW.depth={w:c.width,h:c.height,a:d.data,at(u,v){u=Math.max(0,Math.min(1,u));v=Math.max(0,Math.min(1,v));const X=Math.min(this.w-1,Math.round(u*(this.w-1))),Y=Math.min(this.h-1,Math.round(v*(this.h-1)));return this.a[(Y*this.w+X)*4]/255;}};c.width=c.height=0;res(VIEW.depth);};im.onerror=()=>{VIEW.dl=null;res(null)};im.src='widok_glebia.png';}));}
function viewSrc(){try{return localStorage.getItem('ixViewImg')||'widok.jpg'}catch(e){return 'widok.jpg'}}
function viewLoad(){const src=viewSrc();if(VIEW.img&&VIEW.img._src===src)return Promise.resolve(VIEW.img);if(VIEW.loading&&VIEW.loading._src===src)return VIEW.loading;
  const p=new Promise((res,rej)=>{const im=new Image();im.onload=()=>{im._src=src;VIEW.img=im;VIEW.key='';res(im)};im.onerror=rej;im.src=src;});p._src=src;return VIEW.loading=p;}
const _hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return [h,s,l]};
const _rgbh=(h,s,l)=>{h=((h%360)+360)%360/360;if(!s)return [l,l,l].map(v=>v*255);const q=l<.5?l*(1+s):l+s-l*s,p=2*l-q,f=t=>{t=(t+1)%1;return t<1/6?p+(q-p)*6*t:t<.5?q:t<2/3?p+(q-p)*(2/3-t)*6:p};return [f(h+1/3)*255,f(h)*255,f(h-1/3)*255];};
// graded canvas for the current season (one kept in memory)
function viewCanvas(){const im=VIEW.img;if(!im)return null;const k=VIEW.season+'|'+im._src;if(VIEW.cv&&VIEW.key===k)return VIEW.cv;
  const W=Math.min(1024,im.naturalWidth),Hh=Math.round(W*im.naturalHeight/im.naturalWidth),c=VIEW.cv&&VIEW.cv.width===W?VIEW.cv:document.createElement('canvas');c.width=W;c.height=Hh;
  const x=c.getContext('2d',{willReadFrequently:true});x.drawImage(im,0,0,W,Hh);const s=VIEW.season,LV=viewIsDefault()?.5:.6;
  if(s!=='wiosna'){const d=x.getImageData(0,0,W,Hh),a=d.data;
    for(let y=0;y<Hh;y++){const v=y/Hh;for(let X=0;X<W;X++){const i=(y*W+X)*4;let [h,S,L]=_hsl(a[i],a[i+1],a[i+2]);
      const green=h>50&&h<175&&S>.1,sky=h>185&&h<255&&L>.45&&v<.55,white=L>.8&&S<.25,lawn=green&&v>LV;let o=null;
      const n=((X*928371+y*1237)%997)/997;   // cheap per-pixel variation
      if(s==='lato'){if(green){o=_rgbh(h+4,Math.min(1,S*1.18),L*.9);}else if(sky)o=_rgbh(h,Math.min(1,S*1.15),L*.97);else if(white&&v<.85&&!sky&&X<W*.35)o=_rgbh(95,.35,L*.62);}
      else if(s==='jesien'){if(lawn)o=_rgbh(h-22,S*.85,L*.9);else if(green){const t=(Math.sin(X*.013+y*.009)+Math.sin(X*.004-y*.017))*.5;o=_rgbh(t>.25?12+n*14:t>-.3?32+n*12:48+n*10,Math.min(1,S*1.25+.12),L*(.88+n*.1));}
        else if(white&&!sky&&v>.3)o=_rgbh(46,.32,L*.86);else if(sky)o=_rgbh(h,S*.55,Math.min(1,L*1.03));}
      else if(s==='zima'){const lum=(a[i]*.3+a[i+1]*.59+a[i+2]*.11)/255,sw=Math.max(0,Math.min(1,(v-LV+.04)/.16)),sw2=sw*sw*(3-2*sw);
        let t;if(sky||(white&&v<.5))t=_rgbh(212,.12,Math.min(.95,L*1.02));
        else{const tree=green?_rgbh(28,.08,.3+lum*.45):_rgbh(h,S*.3,L*.92);const snow=_rgbh(212,.13,Math.min(.97,.7+lum*.32));
          const k=green?sw2:sw2*.55;t=[tree[0]+(snow[0]-tree[0])*k,tree[1]+(snow[1]-tree[1])*k,tree[2]+(snow[2]-tree[2])*k];}
        o=[t[0]*.8+206*.2,t[1]*.8+212*.2,t[2]*.8+222*.2];}
      else if(s==='wieczor'){const g=Math.max(0,1-v*1.6);if(sky||(white&&v<.45))o=_rgbh(20+v*240,.55,.45+(1-v)*.12);
        else{const k=.34+.12*g;o=[a[i]*k*1.25,a[i+1]*k*1.02,a[i+2]*k*.95];o=o.map(c=>c);}
        if(!sky&&!white){o=o||[a[i],a[i+1],a[i+2]];}}
      if(o){a[i]=o[0];a[i+1]=o[1];a[i+2]=o[2];}}}
    x.putImageData(d,0,0);
    if(s==='wieczor'){x.globalCompositeOperation='screen';for(let k=0;k<14;k++){const px=((k*7919)%97)/97*W,py=Hh*(.4+((k*3571)%31)/31*.15);const g=x.createRadialGradient(px,py,0,px,py,6+k%4*3);g.addColorStop(0,'rgba(255,214,140,.95)');g.addColorStop(1,'rgba(255,180,90,0)');x.fillStyle=g;x.fillRect(px-20,py-20,40,40);}x.globalCompositeOperation='source-over';}}
  VIEW.cv=c;VIEW.key=k;return c;}
// blob URL for SVG <image> (2D); calls onready when it changes
function viewURL(){const k=VIEW.season+'|'+viewSrc();if(VIEW.url&&VIEW.urlKey===k)return VIEW.url;
  if(VIEW._pend===k)return VIEW.url;VIEW._pend=k;
  viewLoad().then(()=>{const c=viewCanvas();c.toBlob(b=>{if(!b)return;const old=VIEW.url;VIEW.url=URL.createObjectURL(b);VIEW.urlKey=k;VIEW._pend='';VIEW.aspect=c.height/c.width;if(old)setTimeout(()=>URL.revokeObjectURL(old),3000);VIEW.onready&&VIEW.onready();},'image/jpeg',.86);}).catch(()=>{VIEW._pend='';});
  return VIEW.url;}
// SVG defs: #glass becomes the garden seen through the wall (one continuous picture behind all windows)
function viewDefs(){const u=viewURL(),CE=DIM.ceil,Wl=Math.max(WALL,420),ar=VIEW.aspect||1.127,ih=Wl*ar,iy=(CE-205)-(VIEW.aspect&&VIEW.aspect<.8?.42:.5)*ih,sk=VIEW.sky[VIEW.season]||VIEW.sky.wiosna;
  const ref=`<linearGradient id="glref" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".22" stop-color="#fff" stop-opacity=".08"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset=".62" stop-color="#fff" stop-opacity=".12"/><stop offset=".7" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".10"/></linearGradient>`+
    `<linearGradient id="glsh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".08" stop-color="#000" stop-opacity=".06"/><stop offset=".3" stop-color="#000" stop-opacity="0"/></linearGradient>`;
  if(!u)return `<linearGradient id="glass" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${sk[0]}"/><stop offset="1" stop-color="${sk[1]}"/></linearGradient>`+ref;
  return `<pattern id="glass" patternUnits="userSpaceOnUse" x="0" y="0" width="${Wl}" height="${CE+40}"><rect width="${Wl}" height="${CE+40}" fill="${sk[0]}"/><image href="${u}" x="0" y="${iy.toFixed(1)}" width="${Wl}" height="${ih.toFixed(1)}" preserveAspectRatio="none"/></pattern>`+ref;}
function seasonName(id){const s=SEASONS.find(x=>x[0]===id)||SEASONS[0];return P.lang==='de'?s[2]:s[1];}
