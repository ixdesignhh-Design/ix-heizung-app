// ---- parametric pattern generators: each builds the plate for an exact field size (cm) ----
const PF='style="fill:var(--plate)"',PS='style="stroke:var(--plate)"';
function RNG(seed){let a=seed>>>0||1;const r=()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
  r.u=(a0,b0)=>a0+(b0-a0)*r();r.n=(m,s)=>{let u=0,v=0;while(!u)u=r();while(!v)v=r();return m+s*Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*v)};return r;}
const fx2=v=>(Math.round(v*100)/100);
const P2S=P=>'M'+P.map(p=>fx2(p[0])+' '+fx2(p[1])).join('L')+'Z';
function pArea(P){let a=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];a+=p[0]*q[1]-q[0]*p[1]}return a/2;}
function clipHalf(P,px,py,nx,ny){ // keep points with (p-(px,py))·n >= 0
  const out=[];for(let i=0;i<P.length;i++){const a=P[i],b=P[(i+1)%P.length],sa=(a[0]-px)*nx+(a[1]-py)*ny,sb=(b[0]-px)*nx+(b[1]-py)*ny;
    if(sa>=0)out.push(a);if((sa>=0)!==(sb>=0)){const t=sa/(sa-sb);out.push([a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t])}}return out;}
function clipRect(P,x0,y0,x1,y1){P=clipHalf(P,x0,0,1,0);if(P.length)P=clipHalf(P,x1,0,-1,0);if(P.length)P=clipHalf(P,0,y0,0,1);if(P.length)P=clipHalf(P,0,y1,0,-1);return P;}
const thin=P=>{const a=Math.abs(pArea(P));let per=0;for(let i=0;i<P.length;i++){const p=P[i],q=P[(i+1)%P.length];per+=Math.hypot(q[0]-p[0],q[1]-p[1])}return a<0.6||2*a/per<0.28;};
const inside=(P,w,h,e)=>P.every(p=>p[0]>=e&&p[0]<=w-e&&p[1]>=e&&p[1]<=h-e);
const plateWith=(w,h,holes)=>`<path d="M0 0H${fx2(w)}V${fx2(h)}H0Z${holes}" fill-rule="evenodd" ${PF}/>`;
const circ=(cx,cy,r,n=24)=>Array.from({length:n},(_,k)=>[cx+r*Math.cos(k*2*Math.PI/n),cy+r*Math.sin(k*2*Math.PI/n)]);

const GEN={
kamyki(w,h,seed){const r=RNG(seed),n=Math.max(6,Math.round(w*h/58));let pts=Array.from({length:n},()=>[r.u(0,w),r.u(0,h)]);
  const cell=(i)=>{let P=[[0,0],[w,0],[w,h],[0,h]];const [ax,ay]=pts[i];for(let j=0;j<pts.length&&P.length;j++){if(j===i)continue;const [bx,by]=pts[j];P=clipHalf(P,(ax+bx)/2,(ay+by)/2,ax-bx,ay-by);}return P;};
  for(let it=0;it<22;it++){pts=pts.map((_,i)=>{const P=cell(i);let A=0,cx=0,cy=0;for(let k=0;k<P.length;k++){const p=P[k],q=P[(k+1)%P.length],c=p[0]*q[1]-q[0]*p[1];A+=c;cx+=(p[0]+q[0])*c;cy+=(p[1]+q[1])*c}
    A/=2;return [Math.min(w-.5,Math.max(.5,cx/(6*A)+r.n(0,.25))),Math.min(h-.5,Math.max(.5,cy/(6*A)+r.n(0,.25)))]});}
  let d='';for(let i=0;i<pts.length;i++){let C=cell(i);if(C.length<3)continue;if(pArea(C)<0)C.reverse();
    let O=[[-1e3,-1e3],[1e3,-1e3],[1e3,1e3],[-1e3,1e3]];
    for(let k=0;k<C.length&&O.length;k++){const a=C[k],b=C[(k+1)%C.length],ex=b[0]-a[0],ey=b[1]-a[1],L=Math.hypot(ex,ey);if(L<1e-6)continue;const nx=-ey/L,ny=ex/L;
      const onE=(Math.abs(a[0])<.01&&Math.abs(b[0])<.01)||(Math.abs(a[0]-w)<.01&&Math.abs(b[0]-w)<.01)||(Math.abs(a[1])<.01&&Math.abs(b[1])<.01)||(Math.abs(a[1]-h)<.01&&Math.abs(b[1]-h)<.01);
      const dd=onE?1.0:0.6;O=clipHalf(O,a[0]+nx*dd,a[1]+ny*dd,nx,ny);}
    O=O.filter((p,k)=>Math.hypot(p[0]-O[(k+O.length-1)%O.length][0],p[1]-O[(k+O.length-1)%O.length][1])>0.05);
    if(O.length<3||Math.abs(pArea(O))<3)continue;
    const m=O.length,seg=[];for(let k=0;k<m;k++){const v=O[k],pv=O[(k+m-1)%m],nv=O[(k+1)%m],l1=Math.hypot(pv[0]-v[0],pv[1]-v[1]),l2=Math.hypot(nv[0]-v[0],nv[1]-v[1]),rr=Math.min(2.6,l1/2,l2/2);
      seg.push([[v[0]+(pv[0]-v[0])/l1*rr,v[1]+(pv[1]-v[1])/l1*rr],v,[v[0]+(nv[0]-v[0])/l2*rr,v[1]+(nv[1]-v[1])/l2*rr]]);}
    const f=p=>fx2(p[0])+' '+fx2(p[1]);d+='M'+f(seg[0][2]);for(let k=1;k<=m;k++){const s=seg[k%m];d+='L'+f(s[0])+'Q'+f(s[1])+' '+f(s[2]);}d+='Z';}
  return plateWith(w,h,d);},
liscie(w,h,seed){const r=RNG(seed),Rg=.2,b=1,gap=.7,nxg=Math.floor(w/Rg)+1,nyg=Math.floor(h/Rg)+1,leaf=new Uint8Array(nxg*nyg),stem=new Uint8Array(nxg*nyg),core=new Uint8Array(nxg*nyg);
  const idx=p=>{const i=Math.round(p[0]/Rg),j=Math.round(p[1]/Rg);return i<0||j<0||i>=nxg||j>=nyg?-1:i*nyg+j};
  const ins=(p,m)=>p[0]>=b+m&&p[0]<=w-b-m&&p[1]>=b+m&&p[1]<=h-b-m;
  const disk=(g,c,rad)=>{const i0=Math.round(c[0]/Rg),j0=Math.round(c[1]/Rg),kk=Math.ceil(rad/Rg);for(let i=Math.max(0,i0-kk);i<=Math.min(nxg-1,i0+kk);i++)for(let j=Math.max(0,j0-kk);j<=Math.min(nyg-1,j0+kk);j++)if((i*Rg-c[0])**2+(j*Rg-c[1])**2<=rad*rad)g[i*nyg+j]=1;};
  const stems=[],leaves=[];
  const tryLeaf=(base,ang,L,W,bend)=>{const d=[Math.cos(ang),Math.sin(ang)],n=[-d[1],d[0]],cen=t=>{const half=W/2*Math.pow(Math.sin(Math.PI*t),.85)*(1-.25*t),c=[base[0]+d[0]*L*t+n[0]*bend*L*Math.sin(Math.PI*t)*.5,base[1]+d[1]*L*t+n[1]*bend*L*Math.sin(Math.PI*t)*.5];return [c,half]};
    const sm=[];for(let a=0;a<16;a++){const t=.12+(.88)*a/15,[c,half]=cen(t);for(let s=-1;s<=1;s+=.5)sm.push([[c[0]+n[0]*half*s,c[1]+n[1]*half*s],t]);}
    for(const [p,t] of sm){if(!ins(p,.5))return false;const q=idx(p);if(q<0||leaf[q])return false;if(t>.45&&core[q])return false;}
    for(const [p,t] of sm)if(t>.35)disk(leaf,p,gap);
    const P=[];for(let a=0;a<14;a++){const t=a/13,[c,half]=cen(t);P.push([c[0]+n[0]*half,c[1]+n[1]*half]);}for(let a=12;a>=1;a--){const t=a/13,[c,half]=cen(t);P.push([c[0]-n[0]*half,c[1]-n[1]*half]);}
    leaves.push(P);return true;};
  const nv=w<38?3:4,vines=[];
  for(let k=0;k<nv;k++){const x0=b+(w-2*b)*(k+.5)/nv+r.n(0,.8),A=r.u(2.5,4.5),f=r.u(.9,1.4),ph=r.u(0,2*Math.PI),N=Math.floor(h/.4),pts=[];
    for(let s=0;s<N;s++){const y=(h-b+.2)+((b-.2)-(h-b+.2))*s/(N-1),t=(h-y)/h,x=x0+A*Math.sin(2*Math.PI*f*t+ph)*Math.min(1,Math.max(.3,t*4));pts.push([Math.min(w-b-1.2,Math.max(b+1.2,x)),y]);}
    vines.push(pts);stems.push([pts,.85]);}
  for(const pts of vines)for(const p of pts){disk(stem,p,.425+gap);disk(core,p,.725);}
  const branches=[];
  for(const pts of vines)for(let k=12;k<pts.length-10;k++){if(r()>=.06)continue;const p=pts[k],dx=pts[k-1][0]-pts[k+1][0],dy=pts[k-1][1]-pts[k+1][1];let a=Math.atan2(dy,dx)+Math.PI;const side=r()<.5?1:-1;a+=side*r.u(.6,.9);const L=r.u(5,9),bp=[p];let q=p;
    for(let s=0;s<Math.floor(L/.4);s++){a-=side*.035;q=[q[0]+.4*Math.cos(a),q[1]+.4*Math.sin(a)];if(!ins(q,1))break;const qi=idx(q);if(s>3&&qi>=0&&stem[qi])break;bp.push(q);}
    if(bp.length>6){for(const qq of bp.slice(3)){disk(stem,qq,.3+gap);disk(core,qq,.6);}stems.push([bp,.6]);branches.push(bp);}}
  const all=vines.map(v=>[v,1]).concat(branches.map(v=>[v,.8]));
  for(const [scale,step] of [[1.15,4],[.85,2],[.62,2],[.45,1]])for(const [pts,sc] of all){let side=1;for(let k=2;k<pts.length-1;k+=step){const p=pts[k],q=pts[Math.min(k+1,pts.length-1)],a=Math.atan2(q[1]-pts[k-1][1],q[0]-pts[k-1][0]);
    for(const sd of [side,-side]){const L=r.u(5.2,7)*scale*sc;if(tryLeaf(p,a+sd*r.u(.6,.95),L,L*r.u(.42,.5),sd*r.u(.03,.1))){side=-sd;break;}}}}
  let o=`<path d="M0 0H${fx2(w)}V${fx2(h)}H0ZM${b} ${b}V${fx2(h-b)}H${fx2(w-b)}V${b}Z" fill-rule="evenodd" ${PF}/>`;
  for(const [pts,wd] of stems){const s=pts.filter((_,i)=>i%2===0).concat([pts[pts.length-1]]);o+=`<path d="M${s.map(p=>fx2(p[0])+' '+fx2(p[1])).join('L')}" fill="none" ${PS} stroke-width="${wd}" stroke-linecap="round" stroke-linejoin="round"/>`;}
  o+=`<path d="${leaves.map(P2S).join('')}" ${PF}/>`;return o;},
krzyzyki(w,h,seed,uid){const a=1.6,br=.65,b=1,hw=a/2-br/2,ex=1.5*a-br/2,X0=b,Y0=b,X1=w-b,Y1=h-b,N=Math.ceil(Math.max(w,h)/a)+4;let d='';
  for(let i=-N;i<N;i++)for(let j=-N;j<N;j++){const cx=w/2+i*2*a-j*a,cy=h/2+i*a+j*2*a;if(cx<X0-2*a||cx>X1+2*a||cy<Y0-2*a||cy>Y1+2*a)continue;
    for(const [ax0,ay0,ax1,ay1] of [[cx-hw,cy-ex,cx+hw,cy+ex],[cx-ex,cy-hw,cx+ex,cy+hw]]){const x0=Math.max(ax0,X0),y0=Math.max(ay0,Y0),x1=Math.min(ax1,X1),y1=Math.min(ay1,Y1);if(x1-x0>=.6&&y1-y0>=.6)d+=`M${fx2(x0)} ${fx2(y0)}H${fx2(x1)}V${fx2(y1)}H${fx2(x0)}Z`;}}
  return `<mask id="mk_${uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="${fx2(w)}" height="${fx2(h)}"><rect width="${fx2(w)}" height="${fx2(h)}" fill="#fff"/><path d="${d}" fill="#000"/></mask><rect width="${fx2(w)}" height="${fx2(h)}" ${PF} mask="url(#mk_${uid})"/>`;},
deco(w,h){const n=3,s=1.8,bb=Math.min(2.6,(Math.min(w,h)/2-3-n*s)/n),m=3,yb=h-m;let d='';
  for(let k=0;k<n;k++){const x0=m+k*(s+bb),x1=w-m-k*(s+bb),y0=m+k*(s+bb);if(x1-x0<3*s||yb-y0<3*s)break;d+=P2S([[x0,yb],[x0,y0],[x1,y0],[x1,yb],[x1-s,yb],[x1-s,y0+s],[x0+s,y0+s],[x0+s,yb]]);}
  return plateWith(w,h,d);},
listwy(w,h){const slot=2.2,band=1.5,side=1.8,b=1,X0=b+side,X1=w-b-side,us=h-2*b-2.4,n=Math.max(1,Math.floor((us+band)/(slot+band))),oy=b+1.2+(us-(n*(slot+band)-band))/2,r=slot/2;let d='';
  for(let i=0;i<n;i++){const y=oy+i*(slot+band);d+=`M${fx2(X0+r)} ${fx2(y)}H${fx2(X1-r)}A${r} ${r} 0 0 1 ${fx2(X1-r)} ${fx2(y+slot)}H${fx2(X0+r)}A${r} ${r} 0 0 1 ${fx2(X0+r)} ${fx2(y)}Z`;}
  return plateWith(w,h,d);},
kratka(w,h){const p=4.4,t=.8,b=1,hd=(p-t*Math.SQRT2)/2;let d='';
  for(let i=-20;i<=20;i++)for(let j=-30;j<=30;j++)for(const off of[0,.5]){const cx=w/2+(i+off)*p,cy=h/2+(j+off)*p;if(cx<b-p||cx>w-b+p||cy<b-p||cy>h-b+p)continue;
    const C=clipRect([[cx,cy-hd],[cx+hd,cy],[cx,cy+hd],[cx-hd,cy]],b,b,w-b,h-b);if(C.length>=3&&!thin(C))d+=P2S(C);}
  return plateWith(w,h,d);},
tecze(w,h){const b=1,iw=w-2*b,ncol=Math.max(2,Math.round(iw/10.4)),T=iw/ncol,k=T/10.4,R=[[.8*k,1.7*k],[2.3*k,3.2*k],[3.8*k,4.7*k]],nrow=Math.max(1,Math.floor((h-2*b)/T)),Ty=Math.min(T,(h-2*b)/nrow),oy=b+((h-2*b)-nrow*Ty)/2;let d='';
  const arch=(cx,cy,ri,ro,ye,up)=>{const sgn=up?-1:1,P=[[cx-ro,ye],[cx-ro,cy]];for(let q=1;q<24;q++){const a=Math.PI-Math.PI*q/24;P.push([cx+ro*Math.cos(a),cy+sgn*ro*Math.sin(a)])}P.push([cx+ro,cy],[cx+ro,ye],[cx+ri,ye],[cx+ri,cy]);for(let q=1;q<24;q++){const a=Math.PI*q/24;P.push([cx+ri*Math.cos(a),cy+sgn*ri*Math.sin(a)])}P.push([cx-ri,cy],[cx-ri,ye]);return P;};
  for(let rr=0;rr<nrow;rr++)for(let c=0;c<ncol;c++){const x=b+c*T,y=oy+rr*Ty,up=(rr+c)%2===0,cx=x+T/2,g=.45,top=R[2][1];if(Ty<top+1.5)continue;
    const cy=up?y+g+top:y+Ty-g-top,ye=up?y+Ty-g:y+g;for(const [ri,ro] of R)d+=P2S(arch(cx,cy,ri,ro,ye,up));}
  return plateWith(w,h,d);},
owale(w,h,seed,uid){const b=1,X0=b,Y0=b,X1=w-b,Y1=h-b,ncol=Math.max(3,Math.round((w-2*b)/5.6)),px=(w-2*b)/ncol,py=7,rx=px*.47,ry=py*.6;let d='';
  for(let c=0;c<ncol;c++){const x=X0+(c+.5)*px;d+=`M${fx2(x)} ${Y0}V${fx2(Y1)}`;}
  for(let c=0;c<ncol;c++){const cx=X0+(c+.5)*px;let y=Y0-py+(c%2?py/2:0);while(y<Y1+py){d+=`M${fx2(cx-rx)} ${fx2(y)}a${fx2(rx)} ${fx2(ry)} 0 1 0 ${fx2(2*rx)} 0a${fx2(rx)} ${fx2(ry)} 0 1 0 ${fx2(-2*rx)} 0`;y+=py;}}
  return `<clipPath id="oc_${uid}"><rect x="${X0}" y="${Y0}" width="${fx2(X1-X0)}" height="${fx2(Y1-Y0)}"/></clipPath><path d="M0 0H${fx2(w)}V${fx2(h)}H0ZM${X0} ${Y0}V${fx2(Y1)}H${fx2(X1)}V${Y0}Z" fill-rule="evenodd" ${PF}/><path d="${d}" fill="none" ${PS} stroke-width=".7" clip-path="url(#oc_${uid})"/>`;},
kropki(w,h){const b=1,br=.65,iw=w-2*b-4,ih=h-2*b-4,nx=Math.max(5,Math.round(iw/4.6))|1,ny=Math.max(5,Math.round(ih/4.6))|1,pts=[];
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const u=-1+2*i/(nx-1),v=-1+2*j/(ny-1),uu=u+.15*u*(1-u*u),vv=v+.15*v*(1-v*v);pts.push([w/2+uu*iw/2,h/2+vv*ih/2,1-.42*(u*u+v*v)/2]);}
  let best=1e9;for(let a=0;a<pts.length;a++)for(let c=a+1;c<pts.length;c++){const d=Math.hypot(pts[a][0]-pts[c][0],pts[a][1]-pts[c][1]);if(d<8)best=Math.min(best,(d-br)/(pts[a][2]+pts[c][2]));}
  for(const [x,y,f] of pts)best=Math.min(best,(Math.min(x-b,w-b-x,y-b,h-b-y)-br)/f);
  let d='';for(const [x,y,f] of pts){const r=best*f;d+=`M${fx2(x-r)} ${fx2(y)}a${fx2(r)} ${fx2(r)} 0 1 0 ${fx2(2*r)} 0a${fx2(r)} ${fx2(r)} 0 1 0 ${fx2(-2*r)} 0Z`;}
  return plateWith(w,h,d);},
kwatrefolia(w,h){const p=6.4,R=2.65,b=1,span=2*R+2*(b+.6),nx=Math.max(1,Math.floor((w-span)/p)+1),ny=Math.max(1,Math.floor((h-span)/p)+1),ox=(w-(nx-1)*p)/2,oy=(h-(ny-1)*p)/2;let d='';
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const cx=ox+i*p,cy=oy+j*p,P=[];for(let q=0;q<96;q++){const t=q*2*Math.PI/96,rr=R*(.7+.3*Math.abs(Math.cos(2*t)));P.push([cx+rr*Math.cos(t),cy+rr*Math.sin(t)]);}d+=P2S(P);}
  const hd=1.45;for(let i=0;i<nx-1;i++)for(let j=0;j<ny-1;j++){const cx=ox+(i+.5)*p,cy=oy+(j+.5)*p;d+=P2S([[cx,cy-hd],[cx+hd,cy],[cx,cy+hd],[cx-hd,cy]]);}
  return plateWith(w,h,d);},
meander(w,h,seed,uid){const g=1.05,slot=.5,b=1,unit=[[0,4],[0,0],[4,0],[4,3],[1,3],[1,1],[3,1],[3,2],[2,2]],U=4*g,gap=1.2*g,n=Math.max(1,Math.floor((w-2*b-1+gap)/(U+gap))),x0=(w-(n*(U+gap)-gap))/2;let st='';
  for(const [by,flip] of [[b+.9,false],[h-b-.9-U,true]])for(let i=0;i<n;i++){const ux=x0+i*(U+gap);st+='M'+unit.map(([px,py])=>fx2(ux+px*g)+' '+fx2(by+(flip?4-py:py)*g)).join('L');}
  const fy0=b+.9+U+1.6,fy1=h-b-.9-U-1.6,fw=1.3,pitch=2.5,nf=Math.max(1,Math.floor((w-2*b-1.6+(pitch-fw))/pitch)),fx0=(w-(nf*pitch-(pitch-fw)))/2,r=fw/2;let fl='';
  if(fy1-fy0>fw*2)for(let i=0;i<nf;i++){const x=fx0+i*pitch;fl+=`M${fx2(x)} ${fx2(fy0+r)}A${r} ${r} 0 0 1 ${fx2(x+fw)} ${fx2(fy0+r)}V${fx2(fy1-r)}A${r} ${r} 0 0 1 ${fx2(x)} ${fx2(fy1-r)}Z`;}
  return `<mask id="mk_${uid}" maskUnits="userSpaceOnUse" x="0" y="0" width="${fx2(w)}" height="${fx2(h)}"><rect width="${fx2(w)}" height="${fx2(h)}" fill="#fff"/><path d="${st}" fill="none" stroke="#000" stroke-width="${slot}" stroke-linecap="square"/><path d="${fl}" fill="#000"/></mask><rect width="${fx2(w)}" height="${fx2(h)}" ${PF} mask="url(#mk_${uid})"/>`;},
rozety(w,h){const p=7.3,b=1,span=2*3.3+2*(b+.6),nx=Math.max(1,Math.floor((w-span)/p)+1),ny=Math.max(1,Math.floor((h-span)/p)+1),ox=(w-(nx-1)*p)/2,oy=(h-(ny-1)*p)/2;let d='';
  const ell=(cx,cy,a,bb,ang)=>Array.from({length:28},(_,q)=>{const t=q*2*Math.PI/28;return [cx+a*Math.cos(t)*Math.cos(ang)-bb*Math.sin(t)*Math.sin(ang),cy+a*Math.cos(t)*Math.sin(ang)+bb*Math.sin(t)*Math.cos(ang)]});
  for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const cx=ox+i*p,cy=oy+j*p;d+=P2S(circ(cx,cy,.38));for(let q=0;q<8;q++){const a=q*Math.PI/4;d+=P2S(ell(cx+2.25*Math.cos(a),cy+2.25*Math.sin(a),1.05,.5,a));}}
  for(let i=0;i<nx-1;i++)for(let j=0;j<ny-1;j++){const cx=ox+(i+.5)*p,cy=oy+(j+.5)*p,S=[];for(let q=0;q<8;q++){const rr=q%2?.42:1.25,t=q*Math.PI/4;S.push([cx+rr*Math.cos(t),cy+rr*Math.sin(t)]);}d+=P2S(S);}
  return plateWith(w,h,d);},
luski(w,h){const R=3,b=1,ro=R-.45,ri=1.05,a0=9*Math.PI/180,a1=171*Math.PI/180,rows=Math.floor((h-2*b)/R)+2;let d='';
  const nc=Math.max(1,Math.floor((w-2*b-1.2)/(2*R))),ox=(w-nc*2*R)/2;
  for(let r=-1;r<rows;r++){const cy=b+.6+r*R;let cx=ox+R+(r%2?R:0)-2*R;while(cx<w+R){const P=[];for(let q=0;q<=40;q++){const a=a0+(a1-a0)*q/40;P.push([cx+ro*Math.cos(a),cy+ro*Math.sin(a)])}for(let q=0;q<=16;q++){const a=a1-(a1-a0)*q/16;P.push([cx+ri*Math.cos(a),cy+ri*Math.sin(a)])}
    if(inside(P,w,h,b+.6))d+=P2S(P);cx+=2*R;}}
  return plateWith(w,h,d);},
// ---- modern designer set: vertical-flow friendly, large open area ----
pilaster(w,h){const b=1,slot=2.2,bar=.9,r=slot/2,n=Math.max(2,Math.floor((w-2*b-1+bar)/(slot+bar))),x0=(w-(n*(slot+bar)-bar))/2,Y0=b+.8,Y1=h-b-.8,ns=Math.max(1,Math.ceil((Y1-Y0)/27)),gap=1.4,sl=(Y1-Y0-(ns-1)*gap)/ns;let d='';
  for(let i=0;i<n;i++){const x=x0+i*(slot+bar);for(let s=0;s<ns;s++){const y0=Y0+s*(sl+gap),y1=y0+sl;d+=`M${fx2(x)} ${fx2(y0+r)}A${r} ${r} 0 0 1 ${fx2(x+slot)} ${fx2(y0+r)}V${fx2(y1-r)}A${r} ${r} 0 0 1 ${fx2(x)} ${fx2(y1-r)}Z`;}}
  return plateWith(w,h,d);},
arkady(w,h){const b=1,bar=.85,n=Math.max(2,Math.round((w-2*b-1)/4.6)),p=(w-2*b-1+bar)/n,aw=p-bar,x0=b+.5,nt=Math.max(1,Math.round((h-2*b)/30)),th=(h-2*b-1)/nt,ro=aw*.3;let d='';
  for(let t=0;t<nt;t++){const top=b+.5+t*th,bot=top+th-(t<nt-1?bar*1.4:0)-.0;
    for(let i=0;i<n;i++){const x=x0+i*p,cx=x+aw/2,cy=top+ro,ay=cy+ro+bar+aw/2;if(bot-ay<aw)continue;
      d+=P2S(circ(cx,cy,ro,28));d+=`M${fx2(x)} ${fx2(bot)}V${fx2(ay)}A${fx2(aw/2)} ${fx2(aw/2)} 0 0 1 ${fx2(x+aw)} ${fx2(ay)}V${fx2(bot)}Z`;}}
  return plateWith(w,h,d);},
romby(w,h){const px=4.6,py=9.2,t=.75,b=1,hx=px/2,hy=py/2,dist=hx*hy/Math.hypot(hx,hy),k=1-(t/2)/dist,ax=hx*k,ay=hy*k;let d='';
  for(let i=-12;i<=12;i++)for(let j=-12;j<=12;j++)for(const off of[0,.5]){const cx=w/2+(i+off)*px,cy=h/2+(j+off)*py;if(cx<b-px||cx>w-b+px||cy<b-py||cy>h-b+py)continue;
    const C=clipRect([[cx,cy-ay],[cx+ax,cy],[cx,cy+ay],[cx-ax,cy]],b,b,w-b,h-b);if(C.length>=3&&!thin(C))d+=P2S(C);}
  return plateWith(w,h,d);},
fale(w,h){const b=1,sw=1.95,p=2.95,A=.55,lam=9,n=Math.max(2,Math.floor((w-2*b-2*A-.6+(p-sw))/p)),x0=(w-(n*p-(p-sw)))/2+sw/2,Y0=b+.9,Y1=h-b-.9,ns=Math.max(1,Math.ceil((Y1-Y0)/28)),gap=1.4,sl=(Y1-Y0-(ns-1)*gap)/ns;let d='';
  const X=(xc,y)=>xc+A*Math.sin(2*Math.PI*(y-h/2)/lam);
  for(let i=0;i<n;i++){const xc=x0+i*p;for(let s=0;s<ns;s++){const y0=Y0+s*(sl+gap)+sw/2,y1=y0+sl-sw,N=Math.max(8,Math.ceil((y1-y0)/.5)),L=[],R=[];
    for(let q=0;q<=N;q++){const y=y0+(y1-y0)*q/N,x=X(xc,y);L.push([x-sw/2,y]);R.push([x+sw/2,y]);}
    const P=[...L];for(let q=1;q<12;q++){const a=Math.PI-Math.PI*q/12;P.push([X(xc,y1)+sw/2*Math.cos(a),y1+sw/2*Math.sin(a)]);}
    P.push(...R.reverse());for(let q=1;q<12;q++){const a=-Math.PI*q/12;P.push([X(xc,y0)+sw/2*Math.cos(a),y0+sw/2*Math.sin(a)]);}d+=P2S(P);}}
  return plateWith(w,h,d);},
heksy(w,h){const b=1,p=3.75,dy=p*Math.sqrt(3)/2,smin=2.6,smax=3.15;let d='';
  for(let j=-1;j*dy<h+dy;j++)for(let i=-1;i*p<w+p;i++){const cx=w/2+((i-Math.round(w/p/2))+(j%2?.5:0))*p,cy=b+.6+j*dy;const tt=Math.min(1,Math.max(0,1-(cy-b)/(h-2*b))),s=smin+(smax-smin)*tt,R=s/Math.sqrt(3);
    const P=Array.from({length:6},(_,k)=>[cx+R*Math.cos(Math.PI/6+k*Math.PI/3),cy+R*Math.sin(Math.PI/6+k*Math.PI/3)]);
    if(inside(P,w,h,b+.1))d+=P2S(P);}
  return plateWith(w,h,d);}
};
const REFW={deco:62,kamyki:33,liscie:33};
const SYMC=new Map();let SYMN=0,SYMUSED=new Set();
const PSC={x:1,y:1};   // pattern scale (motif width / height), front and sides
function symFor(style,w,h,tag){const sx=tag==='T'?1:PSC.x,sy=tag==='T'?1:PSC.y,gw=w/sx,gh=h/sy,key=style+'|'+w.toFixed(2)+'|'+h.toFixed(2)+'|'+tag+'|'+sx+'|'+sy;let s=SYMC.get(key);
  if(!s){const id='g'+(SYMN++);let seed=7;for(const ch of key)seed=(seed*31+ch.charCodeAt(0))>>>0;
    const body=GEN[style](gw,gh,seed,id);s={id,markup:`<symbol id="${id}" viewBox="0 0 ${fx2(gw)} ${fx2(gh)}" preserveAspectRatio="none">${body}</symbol>`};SYMC.set(key,s);
    while(SYMC.size>160){const first=SYMC.keys().next().value;SYMC.delete(first);}}
  else{SYMC.delete(key);SYMC.set(key,s);}
  SYMUSED.add(s);return s.id;}
function takeDefs(){const o=[...SYMUSED].map(s=>s.markup).join('');SYMUSED=new Set();return o;}
function symMarkup(id){for(const s of SYMC.values())if(s.id===id)return s.markup;return '';}

// realistic silhouettes, ground at y=300, facing right. f = filled shapes (material), cut = thin cut-out lines (fur, anatomy)
function taper(x0,y0,x1,y1,w0,w1){const dx=x1-x0,dy=y1-y0,L=Math.hypot(dx,dy)||1,nx=-dy/L,ny=dx/L;return `M${(x0+nx*w0/2).toFixed(1)} ${(y0+ny*w0/2).toFixed(1)}L${(x1+nx*w1/2).toFixed(1)} ${(y1+ny*w1/2).toFixed(1)}L${(x1-nx*w1/2).toFixed(1)} ${(y1-ny*w1/2).toFixed(1)}L${(x0-nx*w0/2).toFixed(1)} ${(y0-ny*w0/2).toFixed(1)}Z`;}
function curvePts(p0,p1,p2,p3,n){const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]]);}return o;}
// antler: beam along a curve with tapering width, tines from given beam positions
function antler(p0,p1,p2,p3,w0,w1,tines){const P=curvePts(p0,p1,p2,p3,24);let d='';
  for(let i=0;i<P.length-1;i++){const a=P[i],b=P[i+1],t0=i/(P.length-1),t1=(i+1)/(P.length-1);d+=taper(a[0],a[1],b[0],b[1],w0+(w1-w0)*t0+1,w0+(w1-w0)*t1+1);d+=`M${(b[0]+(w0+(w1-w0)*t1)/2).toFixed(1)} ${b[1].toFixed(1)}A${((w0+(w1-w0)*t1)/2).toFixed(1)} ${((w0+(w1-w0)*t1)/2).toFixed(1)} 0 1 0 ${(b[0]-(w0+(w1-w0)*t1)/2).toFixed(1)} ${b[1].toFixed(1)}A${((w0+(w1-w0)*t1)/2).toFixed(1)} ${((w0+(w1-w0)*t1)/2).toFixed(1)} 0 1 0 ${(b[0]+(w0+(w1-w0)*t1)/2).toFixed(1)} ${b[1].toFixed(1)}Z`;}
  for(const [t,dx,dy,w] of tines){const i=Math.round(t*(P.length-1)),a=P[i],m=[a[0]+dx*.55,a[1]+dy*.5-3];const Q=curvePts(a,m,[a[0]+dx*.85,a[1]+dy*.9],[a[0]+dx,a[1]+dy],8);
    for(let k=0;k<Q.length-1;k++){const ww=w*(1-k/(Q.length-1))+1.2,ww2=w*(1-(k+1)/(Q.length-1))+1.2;d+=taper(Q[k][0],Q[k][1],Q[k+1][0],Q[k+1][1],ww,ww2);}}
  return d;}
function fur(guides,len,ang,step,sw){let d='';for(const g of guides){let acc=0;for(let i=0;i<g.length-1;i++){const a=g[i],b=g[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1]),ux=(b[0]-a[0])/L,uy=(b[1]-a[1])/L;
    for(let s=acc;s<L;s+=step){const x=a[0]+ux*s,y=a[1]+uy*s,c=Math.cos(ang),sn=Math.sin(ang),dx=ux*c-uy*sn,dy=ux*sn+uy*c,l=len*(.75+.5*((x*13+y*7)%10)/10);d+=`M${x.toFixed(1)} ${y.toFixed(1)}l${(dx*l).toFixed(1)} ${(dy*l).toFixed(1)}`;}acc=(acc-L)%step;if(acc<0)acc+=step;}}
  return `<path d="${d}" fill="none" stroke-width="${sw}" stroke-linecap="round"/>`;}
const ANIM2={
jelen:(()=>{const far=antler([244,86],[248,54],[238,28],[224,8],11,5,[[.1,22,-6,6],[.28,20,-8,5.5],[.56,18,-12,4.8],[.84,14,-10,4.2],[1,2,-14,3.8]]);
  const near=antler([236,88],[222,58],[200,32],[178,16],13,5.5,[[.08,28,-8,7],[.24,26,-8,6.5],[.5,22,-14,5.5],[.8,18,-14,4.8],[.94,2,-20,4.2],[1,-14,-10,4]]);
  return {x0:30,x1:292,y0:-12,f:`<path d="${far}${near}"/>
  <path d="M48 168C60 152 96 152 136 154C156 155 170 150 180 144C196 132 216 110 230 94C240 90 250 94 258 100C268 108 278 114 286 118L289 124L284 129C276 131 268 130 260 127C254 125 248 124 243 126L240 134L245 146L236 150L243 160L232 164L237 174L226 178C224 198 214 216 196 220C176 218 150 214 126 216C110 218 100 224 92 226C74 228 56 222 48 208C40 196 38 180 48 168Z"/>
  <path d="M232 96L206 80L212 90L229 106Z"/><path d="M44 166L35 172L40 179Z"/>
  <path d="M196 208L214 208L214 228L206 250L207 284L212 296L211 300L197 300L198 284L196 252L192 228Z"/>
  <path d="M176 210L193 212L190 232L183 252L180 284L184 297L183 300L170 300L171 284L172 252L172 230Z"/>
  <path d="M50 198C62 212 86 220 104 222L102 238L86 252L76 260L77 286L81 297L80 300L66 300L67 286L65 264L56 250L48 228Z"/>
  <path d="M84 216L114 220L110 238L98 254L94 262L97 286L101 297L100 300L86 300L87 286L84 264L84 248Z"/>`,
  cut:fur([[[224,108],[214,124],[202,138],[188,150]],[[156,160],[170,176],[182,194],[190,214]],[[68,172],[84,186],[94,204],[96,222]],[[214,140],[220,156],[222,168]],[[118,200],[136,204],[154,204]]],11,.55,7,3)+`<path d="M256 104l8 4" fill="none" stroke-width="3" stroke-linecap="round"/>`};})(),
wilk:{x0:24,x1:296,y0:86,f:`<path d="M40 162C70 150 130 148 170 146C184 142 197 133 209 125L215 108L221 88L229 108L233 111L236 92L242 112C252 116 262 122 272 128L293 135L294 142L290 147C280 150 262 151 251 151C243 158 236 166 232 176L236 180L227 186L231 192L222 196L225 204C212 212 197 214 183 210C162 201 131 197 109 201C91 205 71 207 56 201C42 195 35 177 40 162Z"/>
  <path d="M45 168C30 182 25 212 29 240C31 254 35 262 40 266L42 256L46 262L47 250L52 254C52 232 53 206 63 184Z"/>
  <path d="M182 204L198 204L197 228L195 254L197 290L204 297L203 300L187 300L186 290L186 256L184 230Z"/>
  <path d="M164 204L180 206L176 230L171 256L170 290L176 297L175 300L160 300L160 290L160 256L162 230Z"/>
  <path d="M54 196C66 206 86 208 104 204L104 224L92 244L80 262L80 290L86 297L85 300L70 300L70 290L67 264L60 248L52 226Z"/>
  <path d="M90 204L116 202L112 226L102 246L96 264L97 290L103 297L102 300L88 300L88 290L86 266L88 246Z"/>`,
  cut:fur([[[166,150],[178,164],[186,180],[190,198]],[[60,176],[74,190],[90,198],[104,202]],[[212,130],[216,150],[220,168],[222,182]],[[244,124],[248,136],[248,146]]],11,.6,7,3)+`<path d="M276 134l7 2" fill="none" stroke-width="3" stroke-linecap="round"/>`},
niedzwiedz:{x0:44,x1:286,y0:124,f:`<path d="M50 175C55 150 80 140 110 142C130 138 150 130 170 128C190 128 205 140 215 155C222 164 229 170 236 172L239 160L250 162L251 171C259 175 266 182 273 192L282 200L281 210C272 214 260 214 250 212C244 218 238 225 230 233C223 245 214 250 206 252C176 252 150 246 112 248C86 250 62 241 53 221C47 206 46 190 50 175Z"/>
  <path d="M180 228L214 230L212 262L208 284L216 296L215 300L182 300L182 284L182 262Z"/><path d="M156 234L182 236L180 266L178 286L184 298L183 300L158 300L158 286L158 266Z"/>
  <path d="M54 206C66 226 86 238 104 242L102 262L98 284L104 297L103 300L72 300L72 284L70 262L60 238Z"/><path d="M92 236L120 240L118 264L116 286L122 298L121 300L94 300L94 286L94 264Z"/>
  <path d="M112 246L118 256L124 247L131 257L137 247L144 256L150 246Z"/>`,
  cut:fur([[[166,136],[182,150],[194,170],[198,194]],[[64,194],[78,212],[94,226],[112,232]],[[96,166],[120,160],[146,160],[170,166]],[[238,180],[240,194],[238,204]]],13,.6,8,3.4)+`<path d="M256 190l8 4" fill="none" stroke-width="3.2" stroke-linecap="round"/>`},
dzik:{x0:30,x1:300,y0:120,f:`<path d="M40 205C42 180 60 165 90 160L104 154L107 147L111 153L115 143L119 151L124 140L128 149L133 137L137 147L142 134L146 145L151 133L155 143L160 131L164 141L169 132L172 142L178 134L180 144L186 138L188 146C198 147 206 150 214 154L242 162C258 170 272 182 288 196L295 198L298 213L288 216C278 216 264 212 252 208L246 214C236 216 226 219 219 224C214 236 208 241 200 243C170 247 130 247 100 245C70 243 46 232 40 205Z"/>
  <path d="M213 152L219 134L228 153Z"/><path d="M42 192C34 194 30 204 28 214L33 222L35 210L44 202Z"/>
  <path d="M190 236L206 236L205 264L206 292L211 298L210 300L196 300L196 292L194 266Z"/><path d="M172 238L187 240L184 266L183 292L188 298L187 300L174 300L174 292L173 266Z"/>
  <path d="M50 222C60 234 74 242 92 244L90 262L86 274L87 292L92 298L91 300L77 300L77 292L74 276L64 260Z"/><path d="M84 242L106 244L102 264L99 276L100 292L105 298L104 300L90 300L90 292L88 276L88 260Z"/>`,
  cut:fur([[[174,168],[186,186],[192,206],[194,228]],[[62,194],[76,212],[92,228],[108,236]],[[110,180],[130,174],[152,172],[172,176]]],11,.6,7,3)+`<path d="M254 206C258 198 266 194 272 196M232 176l8 3" fill="none" stroke-width="3" stroke-linecap="round"/>`}};

function pine(cx,top,base,wid,r){const H=base-top,n=Math.max(5,Math.round(H/Math.max(1,wid*.32))),L=[],R=[];
  for(let k=0;k<n;k++){const t0=k/n,t1=(k+1)/n,y0=top+H*t0,y1=top+H*t1,hw=wid/2*Math.pow(t1,.8)*(k%3===1?r.u(.55,.8):r.u(.8,1.18)),inner=wid/2*Math.pow(t1,.85)*.28;
    const sp=Math.max(1,Math.round(hw/1.1));
    L.push([cx-inner*.6,y0+(y1-y0)*.15]);for(let s=1;s<=sp;s++){const f=s/sp;L.push([cx-inner-(hw-inner)*f,y0+(y1-y0)*(.45+.55*f)+r.u(-.15,.15)]);if(s<sp)L.push([cx-inner-(hw-inner)*f+.25,y0+(y1-y0)*(.45+.55*f)-.55]);}
    R.push([cx+inner*.6,y0+(y1-y0)*.15]);for(let s=1;s<=sp;s++){const f=s/sp;R.push([cx+inner+(hw-inner)*f,y0+(y1-y0)*(.45+.55*f)+r.u(-.15,.15)]);if(s<sp)R.push([cx+inner+(hw-inner)*f-.25,y0+(y1-y0)*(.45+.55*f)-.55]);}
    L.push([cx-inner*.9,y1]);R.push([cx+inner*.9,y1]);}
  const tw=Math.max(.6,wid*.07);return P2S([[cx,top-.4],...R,[cx+tw,base+.6],[cx-tw,base+.6],...L.reverse()]);}
GEN.sceny=function(w,h,seed,uid){const r=RNG(seed),b=1,X0=b,X1=w-b,Y0=b,Y1=h-b,W=X1-X0,Hh=Y1-Y0,flip=r()<.5,kind=['jelen','wilk','niedzwiedz','dzik'][Math.floor(r()*4)];
  const wh=[],bk=[];const gy=Y1-Math.max(2.4,Hh*.13),ybm=Y0+Hh*r.u(.5,.56);
  // mountains: dark outline + right faces; left faces cut out (light)
  const np=Math.max(2,Math.round(W/14)),pk=[],elev=Math.min(Hh*.32,W*.42);for(let i=0;i<np;i++){pk.push([X0+W*(i+.5)/np+r.u(-.15,.15)*W/np,ybm-elev*r.u(.65,1)]);}
  const ridge=[[X0,ybm-Hh*r.u(.06,.12)]];pk.forEach((p,i)=>{ridge.push(p);if(i<np-1){const q=pk[i+1];ridge.push([(p[0]+q[0])/2+r.u(-1,1),Math.max(p[1],q[1])+Hh*r.u(.07,.13)]);}});ridge.push([X1,ybm-Hh*r.u(.06,.12)]);
  wh.push(P2S([...ridge,[X1,ybm+1],[X0,ybm+1]]));
  pk.forEach((p,i)=>{const lv=ridge[2*i],rv=ridge[2*i+2],m=.7,yb=ybm-1.6;
    const A=[p[0]-.2,p[1]+1.2],B=[lv[0]+(p[0]-lv[0])*.12+m,lv[1]+m*.9],C=[lv[0]+m+.3,yb],pts=[A,B];
    // jagged rock edge descending from the peak towards the base, inside the face
    const D=[p[0]+(rv[0]-p[0])*.18,yb],n=7;pts.push(C);for(let k=0;k<=n;k++){const t=k/n;pts.push([D[0]+(A[0]-D[0])*t+(k%2?r.u(.4,1.3):-r.u(0,.5)),D[1]+(A[1]-D[1])*t]);}
    if(yb-A[1]>3)bk.push(P2S(pts));
    for(let s=0;s<2;s++){const y=p[1]+(yb-p[1])*r.u(.45,.8),x=p[0]+(rv[0]-p[0])*r.u(.25,.5),l=r.u(1.2,2.2);if(y<yb-1)bk.push(`M${fx2(x)} ${fx2(y)}l${fx2(l)} ${fx2(l*.6)}l-.35 .35l${fx2(-l*.8)} ${fx2(-l*.35)}Z`);}});
  // far tree line on the mountain foot
  for(let x=X0+.4;x<X1;x+=r.u(.9,1.6)){const hh=r.u(2,4.8)*Math.min(1.2,Hh/30);wh.push(pine(x,ybm-hh,ybm-.5,hh*.4,r));}
  wh.push(`M${X0} ${fx2(ybm)}H${X1}V${fx2(ybm+1.2)}H${X0}Z`);
  // ground with grass blades
  let g=`M${X0} ${Y1}V${fx2(gy+.6)}`;for(let x=X0;x<X1;x+=r.u(.7,1.3)){g+=`L${fx2(x)} ${fx2(gy+r.u(-.2,.5))}`;if(r()<.5){const hb=r.u(1,3),lean=r.u(-.6,.6);g+=`L${fx2(x+.25+lean)} ${fx2(gy-hb)}L${fx2(x+.55)} ${fx2(gy+.2)}`;}}
  g+=`L${X1} ${fx2(gy+.4)}V${Y1}Z`;wh.push(g);
  for(let i=0;i<Math.round(W/7);i++){const x=r.u(X0+2,X1-3),y=r.u(gy+1.7,Y1-.9),l=r.u(1.2,2.6);if(Y1-gy>3.4)bk.push(`M${fx2(x)} ${fx2(y)}q${fx2(l/2)} -.7 ${fx2(l)} 0q${fx2(-l/2)} .55 ${fx2(-l)} 0Z`);}
  // big pines framing the scene, reaching the top frame
  const nb=W>28?2:1;for(let i=0;i<nb;i++){const left=(i===0)!==flip,wid=Math.min(W*.32,Hh*.34)*(i?.78:1),cx=left?X0+wid*.32:X1-wid*.32;wh.push(pine(cx,Y0-.6+(i?Hh*.1:0),gy+1,wid,r));}
  if(W>40){const cx=X0+W*r.u(.42,.58),wid=Math.min(W*.18,Hh*.24);wh.push(pine(cx,Y0+Hh*.18,gy+1,wid,r));}
  // animal on the ground
  const A=ANIM2[kind],bw=A.x1-A.x0,bh=300-A.y0,ah=Math.min(Hh*.58,(W*.7)*bh/bw),sc=ah/bh,aw=bw*sc,cxA=flip?X0+W*.56:X0+W*.44,ax=cxA-aw/2,ay=gy+1.4-300*sc;
  const tf=flip?`translate(${fx2(ax+aw+A.x0*sc)} ${fx2(ay)}) scale(${(-sc).toFixed(4)} ${sc.toFixed(4)})`:`translate(${fx2(ax-A.x0*sc)} ${fx2(ay)}) scale(${sc.toFixed(4)})`;
  const id='ms_'+uid,hw=(2*.42/sc).toFixed(2);
  return `<clipPath id="cl_${uid}"><rect x="${X0}" y="${Y0}" width="${fx2(W)}" height="${fx2(gy-.4-Y0)}"/></clipPath><mask id="${id}" maskUnits="userSpaceOnUse" x="0" y="0" width="${fx2(w)}" height="${fx2(h)}"><rect width="${fx2(w)}" height="${fx2(h)}" fill="#fff"/><rect x="${X0}" y="${Y0}" width="${fx2(W)}" height="${fx2(Hh)}" fill="#000"/>`+
    `<path d="${wh.join('')}" fill="#fff"/><g clip-path="url(#cl_${uid})"><g transform="${tf}" fill="#000" stroke="#000" stroke-linejoin="round" style="stroke-width:${hw}px">${A.f.replace(/stroke-width="[^"]*"/g,'')}</g></g><g transform="${tf}" fill="#fff" stroke="#fff">${A.f}</g><path d="${bk.join('')}" fill="#000"/><g transform="${tf}" stroke="#000">${A.cut}</g></mask>`+
    `<rect width="${fx2(w)}" height="${fx2(h)}" ${PF} mask="url(#${id})"/>`;};
