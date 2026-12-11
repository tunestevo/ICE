 if(v3.env&&Object.keys(N).length){
  const C=6,ENV=520,CLR=26,ex0=x0-ENV,ez0=z0-ENV,NX=Math.ceil((x1-x0+2*ENV)/C),NZ=Math.ceil((z1-z0+2*ENV)/C);
  const occ=new Uint8Array(NX*NZ);
  const mark=(px,pz,r)=>{const i0=Math.max(0,Math.floor((px-r-ex0)/C)),i1=Math.min(NX-1,Math.floor((px+r-ex0)/C)),j0=Math.max(0,Math.floor((pz-r-ez0)/C)),j1=Math.min(NZ-1,Math.floor((pz+r-ez0)/C));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++)occ[j*NX+i]=1};
  const markLine=(pts,r)=>{for(let k=0;k<pts.length-1;k++){const a=pts[k],b=pts[k+1];const n=Math.max(1,Math.ceil(Math.hypot(b.x-a.x,b.z-a.z)/C));for(let u=0;u<=n;u++)mark(a.x+(b.x-a.x)*u/n,a.z+(b.z-a.z)*u/n,r)}};
  tracks.forEach(t=>markLine(t.nodes.map(n=>{const q=P3(N[n].x,N[n].y);return{x:q.x*v3.f,z:q.z}}),CLR));
  for(const id in B){const b=B[id];const pp=b.p.map(p=>{const q=P3(p[0],p[1]);return{x:q.x*v3.f,z:q.z}});if(b.k=='s')markLine(pp,18);else{let a0=1e9,a1=-1e9,c0=1e9,c1=-1e9;pp.forEach(p=>{a0=Math.min(a0,p.x);a1=Math.max(a1,p.x);c0=Math.min(c0,p.z);c1=Math.max(c1,p.z)});for(let X=a0-14;X<=a1+14;X+=C)for(let Z=c0-14;Z<=c1+14;Z+=C)mark(X,Z,C*0.5)}}
  for(const id in T){const t=T[id];const q=P3(t.x,t.y);mark(q.x*v3.f,q.z,(t.r||200)/PXM+30)}
  const reach=new Uint8Array(NX*NZ),qu=new Int32Array(NX*NZ);let qh=0,qt=0;const push=k=>{if(!occ[k]&&!reach[k]){reach[k]=1;qu[qt++]=k}};
  for(let i=0;i<NX;i++){push(i);push((NZ-1)*NX+i)}for(let j=0;j<NZ;j++){push(j*NX);push(j*NX+NX-1)}
  while(qh<qt){const k=qu[qh++],i=k%NX,j=(k-i)/NX;if(i>0)push(k-1);if(i<NX-1)push(k+1);if(j>0)push(k-NX);if(j<NZ-1)push(k+NX)}
  const free=(X,Z)=>{const i=Math.floor((X-ex0)/C),j=Math.floor((Z-ez0)/C);return i>=0&&j>=0&&i<NX&&j<NZ&&reach[j*NX+i]==1};
  const rnd=(a,b)=>{let h=(a*374761393+b*668265263)>>>0;h=((h^(h>>>13))*1274126177)>>>0;return((h^(h>>>16))>>>0)/4294967296};
  // ---- Raster in „Rasterraum“ (g), danach sanft verbogen -> geschwungene Straßen
  const BP=84,ST=9,HF=4.5,IW=BP-ST;
  const W=(X,Z)=>[X+36*Math.sin(Z/240+1.3)+16*Math.sin((X+Z)/410+0.4),Z+32*Math.sin(X/270+2.1)+14*Math.sin((X-Z)/350)];
  const ANG=(X,Z)=>{const a=W(X,Z),b=W(X+3,Z);return Math.atan2(b[1]-a[1],b[0]-a[0])};
  const freeG=(X,Z)=>{const w=W(X,Z);return free(w[0],w[1])};
  const vs=new Set();const blocks=[];const bi0=Math.floor((ex0-90)/BP),bi1=Math.ceil((ex0+NX*C+90)/BP),bj0=Math.floor((ez0-90)/BP),bj1=Math.ceil((ez0+NZ*C+90)/BP);
  for(let bj=bj0;bj<bj1;bj++)for(let bi=bi0;bi<bi1;bi++){const bx=bi*BP,bz=bj*BP;let ok=true;for(let X=bx;X<=bx+BP&&ok;X+=C)for(let Z=bz;Z<=bz+BP;Z+=C)if(!freeG(X,Z)){ok=false;break}if(ok){blocks.push({bi,bj,bx,bz});vs.add(bi+','+bj)}}
  const vb=(i,j)=>vs.has(i+','+j);const hE=(i,j)=>vb(i,j)||vb(i,j-1),vE=(i,j)=>vb(i,j)||vb(i-1,j);
  const art=k=>((k%3)+3)%3==0;
  // Geometrie-Helfer (Rasterraum -> Welt)
  const Wy=(X,Z,y)=>{const w=W(X,Z);return[w[0],y,w[1]]};
  const quadG=(arr,X0,Z0,X1,Z1,y,nx,nz)=>{nx=nx||1;nz=nz||nx;for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){const xa=X0+(X1-X0)*a/nx,xb=X0+(X1-X0)*(a+1)/nx,za=Z0+(Z1-Z0)*b/nz,zb=Z0+(Z1-Z0)*(b+1)/nz;const p=Wy(xa,za,y),q=Wy(xb,za,y),r=Wy(xb,zb,y),s=Wy(xa,zb,y);arr.push(...p,...q,...r,...p,...r,...s)}};
  const rectU=(arr,gx,gz,ux,uz,hA,hC,y)=>{const hx=ux?hA:hC,hz=ux?hC:hA;quadG(arr,gx-hx,gz-hz,gx+hx,gz+hz,y,1)};
  const edgeG=(e,s)=>e.h?[e.i*BP+s,e.j*BP]:[e.i*BP,e.j*BP+s];
  const ribbon=(arr,e,s0,s1,l0,l1,y)=>{const n=Math.max(1,Math.ceil((s1-s0)/6));for(let k=0;k<n;k++){const sa=s0+(s1-s0)*k/n,sb=s0+(s1-s0)*(k+1)/n;const A=edgeG(e,sa),B2=edgeG(e,sb);const nx=e.h?0:1,nz=e.h?1:0;const p=Wy(A[0]+nx*l0,A[1]+nz*l0,y),q=Wy(B2[0]+nx*l0,B2[1]+nz*l0,y),r=Wy(B2[0]+nx*l1,B2[1]+nz*l1,y),s_=Wy(A[0]+nx*l1,A[1]+nz*l1,y);arr.push(...p,...q,...r,...p,...r,...s_)}};
  const edges=[];for(const b of blocks){[[b.bi,b.bj],[b.bi,b.bj+1]].forEach(([i,j])=>edges.push({h:true,i,j}));[[b.bi,b.bj],[b.bi+1,b.bj]].forEach(([i,j])=>edges.push({h:false,i,j}))}
  const es=new Set();const edgeU=edges.filter(e=>{const k=(e.h?'h':'v')+e.i+','+e.j;if(es.has(k))return false;es.add(k);return true});
  const swA=[],asA=[],wm=[];
  const nodes={};const nk=(i,j)=>i+','+j;
  edgeU.forEach(e=>{const ar=e.h?art(e.j):art(e.i);e.art=ar;ribbon(swA,e,0,BP,-HF,HF,0.045);ribbon(asA,e,0,BP,-3,3,0.055);
   if(ar){for(let s=12;s<BP-12;s+=6)ribbon(wm,e,s,s+3,-0.1,0.1,0.07);ribbon(wm,e,11,BP-11,2.7,2.88,0.07);ribbon(wm,e,11,BP-11,-2.88,-2.7,0.07)}
   [[e.i,e.j],e.h?[e.i+1,e.j]:[e.i,e.j+1]].forEach(([i,j])=>{nodes[nk(i,j)]=nodes[nk(i,j)]||{i,j}})});
  for(const k in nodes){const n=nodes[k];n.w=hE(n.i-1,n.j);n.e=hE(n.i,n.j);n.n=vE(n.i,n.j-1);n.s=vE(n.i,n.j);n.hasH=n.w||n.e;n.hasV=n.n||n.s;
   quadG(swA,n.i*BP-HF,n.j*BP-HF,n.i*BP+HF,n.j*BP+HF,0.046,1);quadG(asA,n.i*BP-3,n.j*BP-3,n.i*BP+3,n.j*BP+3,0.056,1);
   n.ctl=n.hasH&&n.hasV;if(n.ctl){const aH=art(n.j),aV=art(n.i);n.lit=aH&&aV;n.priH=n.lit?null:aH?true:aV?false:(((n.i+n.j)&1)==0)}}
  // Zebrastreifen, Haltelinien, Ampeln, Schilder
  const arms=[];for(const k in nodes){const n=nodes[k];if(!n.ctl)continue;[[1,0,n.e],[-1,0,n.w],[0,1,n.s],[0,-1,n.n]].forEach(([ux,uz,ex])=>{if(!ex)return;const gx=n.i*BP,gz=n.j*BP;const Rx=uz,Rz=-ux;const isH=ux!=0;
    const lane=isH?(n.lit||n.priH):(n.lit||!n.priH);// Achse hat Vorfahrt/Ampel?
    for(let b=-2;b<=2;b++){rectU(wm,gx+ux*7.5+Rx*b*1.0*(-1)*(ux?0:1)*0+(ux?0:b*1.0),gz+uz*7.5+(ux?b*1.0:0),ux,uz,1.5,0.25,0.07)}
    rectU(wm,gx+ux*10+Rx*1.55,gz+uz*10+Rz*1.55,ux,uz,0.25,1.3,0.07);
    const kind=n.lit?'lit':((isH?n.priH:!n.priH)?'prio':'yield');arms.push({n,ux,uz,Rx,Rz,isH,kind,gx,gz})})}
  const mkG=(arr,col,y2)=>{if(!arr.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(arr,3));g.computeVertexNormals();sc3.add(new THREE.Mesh(g,new THREE.MeshLambertMaterial({color:col,side:THREE.DoubleSide})))};
  mkG(swA,0xb7b2a6);mkG(asA,0x4b4f56);mkG(wm,0xf1efe6);
  // Blöcke: Haus/Wohnblock/Gewerbe/Garten/Park/Teich/Sport
  let sp=null,sd=1e9;blocks.forEach(b=>{const w=W(b.bx+BP/2,b.bz+BP/2);const d=Math.hypot(w[0]-cx,w[1]-cz);if(w[1]<cz&&d<sd){sd=d;sp=b}});
  const houses=[],trees=[],plots={},lawnBy={},paths=[],parks=[],chim=[];const PAL=[0xe8d9c0,0xd9a68a,0xc98d7a,0xf0e6cf,0xb8c4cf,0xd8c88a,0xe3b7a0,0xcfd8c0,0xf2efe6,0xc7b299];const ROOF=[0xa5513d,0x7c4a3a,0x5d6670,0x8a3f33,0x9a6a48,0x4e5a63];const LAW=[0x86b86f,0x7cb26a,0x92bf74,0x8ab36a];
  const addLawn=(c,a,b,c2,d,y)=>{(lawnBy[c]=lawnBy[c]||[]);quadG(lawnBy[c],a,b,c2,d,y,Math.ceil((c2-a)/12),Math.ceil((d-b)/12))};
  let churches=0;
  blocks.forEach(b=>{const {bx,bz,bi,bj}=b;const ix0=bx+HF,iz0=bz+HF,iw=IW;
   if(b===sp){b.sport=true;return}
   const w0=W(bx+BP/2,bz+BP/2);const dd=Math.max(0,Math.abs(w0[0]-cx)-(x1-x0)/2,Math.abs(w0[1]-cz)-(z1-z0)/2);const q=rnd(bi+17,bj+3);
   const type=dd<220?(q<0.22?'ind':q<0.5?'apt':q<0.74?'house':q<0.9?'park':'garden'):(q<0.56?'house':q<0.68?'apt':q<0.85?'park':q<0.95?'garden':q<0.97?'ind':'pond');
   b.type=type;const lc=LAW[Math.floor(rnd(bi*3,bj*5)*LAW.length)];
   if(type=='ind'){(plots[0x6a6f75]=plots[0x6a6f75]||[]);quadG(plots[0x6a6f75],ix0,iz0,ix0+iw,iz0+iw,0.06,6,6);
     const n=2+Math.floor(rnd(bi,bj*9)*2);for(let k=0;k<n;k++){const w=26+rnd(k,bi+bj)*14,d=16+rnd(bi,k+bj)*8,h=8+rnd(k*5,bi)*4;houses.push([ix0+w/2+4+(k%2)*(iw-w-8),iz0+d/2+4+Math.floor(k/2)*30,w,h,d,[0xb9bdc2,0xc9c3b0,0x9fb0bd][k%3],0,0.5,0x70777e])}
     if(rnd(bi,bj)<0.5)chim.push([ix0+iw-6,iz0+iw-6]);
     for(let k=0;k<4;k++)houses.push([ix0+6+k*14,iz0+iw-10,10,2.6,4,[0xd04a3a,0x3a6fd0,0xe0e0e0,0x2e8b57][k],0,0.2,0x333333]);return}
   if(type=='apt'){addLawn(lc,ix0,iz0,ix0+iw,iz0+iw,0.06);const vert=rnd(bi*7,bj)<0.5;for(let k=0;k<3;k++){const L=42+rnd(k,bi)*6,Wd=12,h=13+Math.floor(rnd(k+4,bj)*3)*3.2;const off=8+k*(iw-16)/2;const sh=(rnd(bi+k,bj)-0.5)*(iw-L-6);const col=[0xe9e6dd,0xd8d3c4,0xcfd6d9,0xe2cfc0][k%4];
       houses.push(vert?[ix0+off,iz0+iw/2+sh,Wd,h,L,col,0,0.45,0x6b7178]:[ix0+iw/2+sh,iz0+off,L,h,Wd,col,0,0.45,0x6b7178])}
     for(let k=0;k<10;k++)trees.push([ix0+3+rnd(k,bi*5)*(iw-6),iz0+3+rnd(bj*5,k)*(iw-6),0.7+rnd(k,bj)*0.5]);return}
   if(type=='garden'){addLawn(0x78a85f,ix0,iz0,ix0+iw,iz0+iw,0.06);const cols=[0x6f9c52,0xb39b5d,0x9bbb5e,0x8a6f4a,0x7cae5a];for(let gy=0;gy<5;gy++)for(let gx=0;gx<5;gx++){const pw=iw/5,c=cols[Math.floor(rnd(gx*7+bi,gy*3+bj)*cols.length)];(plots[c]=plots[c]||[]);quadG(plots[c],ix0+gx*pw+1,iz0+gy*pw+1,ix0+(gx+1)*pw-1,iz0+(gy+1)*pw-1,0.075,1);
       if(rnd(gx+bi*3,gy+bj*3)<0.7)houses.push([ix0+gx*pw+pw*0.5,iz0+gy*pw+pw*0.4,3.6,2.6,3.6,[0xc9a36a,0xb85c4a,0xa9b5a0,0xe0d6b8][(gx+gy)%4],0,1.4,0x7c4a3a])}return}
   const park=type=='park'||type=='pond';addLawn(lc,ix0,iz0,ix0+iw,iz0+iw,0.06);
   if(park){parks.push(b);const n=26+Math.floor(rnd(bi+9,bj)*20);for(let k=0;k<n;k++){const tx=ix0+4+rnd(bi*7+k,bj)*(iw-8),tz=iz0+4+rnd(bi,bj*7+k)*(iw-8);if(type=='pond'&&Math.hypot(tx-(ix0+iw/2),tz-(iz0+iw/2))<17)continue;trees.push([tx,tz,0.8+rnd(k,bi+bj)*0.7])}
     quadG(paths,ix0+iw/2-1.1,iz0,ix0+iw/2+1.1,iz0+iw,0.08,1,7);quadG(paths,ix0,iz0+iw/2-1.1,ix0+iw,iz0+iw/2+1.1,0.08,7,1);
     if(type=='pond'){const w=W(ix0+iw/2,iz0+iw/2);const pg=new THREE.CircleGeometry(15,20);pg.rotateX(-Math.PI/2);const pm=new THREE.Mesh(pg,new THREE.MeshLambertMaterial({color:0x4f8fbf}));pm.position.set(w[0],0.12,w[1]);sc3.add(pm)}return}
   const DEP=11,GAP=3;const ch=churches<3&&rnd(bi+5,bj+11)<0.05;if(ch){churches++;const px=ix0+iw/2,pz=iz0+iw/2;houses.push([px,pz,12,10,26,0xe6dccb,0,3.5,0x6b3d30]);houses.push([px,pz-16,6,26,6,0xd9cdb8,0,8,0x2f4a55])}
   for(let side=0;side<4;side++){let t=ix0+2;const L=iw-4;let k=0;while(t<ix0+L-4){const w=9+rnd(bi*31+side*5+k,bj)*6;if(t+w>ix0+iw-2)break;const h=5.5+rnd(bi+k,bj*13+side)*3.5;const col=PAL[Math.floor(rnd(k*3+side,bi*5+bj)*PAL.length)];
     let px,pz,rw,rd;const off=3+DEP/2;if(side==0){px=t+w/2;pz=iz0+off;rw=w;rd=DEP}else if(side==1){px=t+w/2;pz=iz0+iw-off;rw=w;rd=DEP}else if(side==2){px=ix0+off;pz=t+w/2;rw=DEP;rd=w}else{px=ix0+iw-off;pz=t+w/2;rw=DEP;rd=w}
     if(side>=2&&(t<ix0+DEP+6||t+w>ix0+iw-DEP-6)){t+=w+GAP;k++;continue}
     houses.push([px,pz,rw,h,rd,col,rnd(k,bi+side)*0.3+0.55,null,ROOF[Math.floor(rnd(k+side*7,bi+bj*3)*ROOF.length)]]);t+=w+GAP;k++}}
   for(let k=0;k<5;k++)trees.push([ix0+iw/2+(rnd(k,bi*3)-0.5)*iw*0.35,iz0+iw/2+(rnd(bj*3,k)-0.5)*iw*0.35,0.7+rnd(k,bj)*0.5])});
  const matL=c=>new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide});
  for(const c in lawnBy)mkG(lawnBy[c],+c);for(const c in plots)mkG(plots[c],+c);mkG(paths,0xd9cfae);
  const D=new THREE.Object3D();const upd=m=>{m.instanceMatrix.needsUpdate=true};
  if(houses.length){const bg=new THREE.BoxGeometry(1,1,1);bg.translate(0,0.5,0);const rg2=new THREE.ConeGeometry(0.7071,1,4);rg2.rotateY(Math.PI/4);rg2.translate(0,0.5,0);
   const hm=new THREE.InstancedMesh(bg,new THREE.MeshLambertMaterial({color:0xffffff}),houses.length),rm2=new THREE.InstancedMesh(rg2,new THREE.MeshLambertMaterial({color:0xffffff}),houses.length);const col=new THREE.Color();
   houses.forEach((h,i)=>{const w=W(h[0],h[1]),a=-ANG(h[0],h[1]);D.rotation.set(0,a,0);D.scale.set(h[2],h[3],h[4]);D.position.set(w[0],0.05,w[1]);D.updateMatrix();hm.setMatrixAt(i,D.matrix);col.setHex(h[5]);hm.setColorAt(i,col);
    const rh=h[7]!=null?h[7]:3+h[6]*2.5;const fl=h[7]!=null&&h[7]<1;D.scale.set(h[2]*(fl?1.02:1.12),rh,h[4]*(fl?1.02:1.12));D.position.set(w[0],0.05+h[3],w[1]);D.updateMatrix();rm2.setMatrixAt(i,D.matrix);col.setHex(h[8]!=null?h[8]:ROOF[i%ROOF.length]);rm2.setColorAt(i,col)});
   sc3.add(hm);sc3.add(rm2)}
  if(trees.length){const tg=new THREE.ConeGeometry(2.2,7,6);tg.translate(0,5,0);const tk=new THREE.CylinderGeometry(0.3,0.4,2,5);tk.translate(0,1,0);
   const tm=new THREE.InstancedMesh(tg,new THREE.MeshLambertMaterial({color:0xffffff}),trees.length),km=new THREE.InstancedMesh(tk,new THREE.MeshLambertMaterial({color:0x6b4a2f}),trees.length);const col=new THREE.Color();
   trees.forEach((t,i)=>{const w=W(t[0],t[1]);D.rotation.set(0,0,0);D.scale.set(t[2],t[2],t[2]);D.position.set(w[0],0.05,w[1]);D.updateMatrix();tm.setMatrixAt(i,D.matrix);km.setMatrixAt(i,D.matrix);col.setHex([0x3f7d3a,0x4d8c3f,0x2f6b34,0x5a9a45][i%4]);tm.setColorAt(i,col)});sc3.add(tm);sc3.add(km)}
  // Sportplatz (lokal im verbogenen Raster)
  let spC=null;
  if(sp){const gx=sp.bx+BP/2,gz=sp.bz+BP/2;const w=W(gx,gz),ang=ANG(gx,gz);spC={x:w[0],z:w[1],a:ang};const L2=[];quadG(L2,sp.bx+HF,sp.bz+HF,sp.bx+BP-HF,sp.bz+BP-HF,0.06,6,6);mkG(L2,0x86b86f);
   const grp=new THREE.Group();grp.position.set(w[0],0,w[1]);grp.rotation.y=-ang;sc3.add(grp);
   const rr=(w_,h,r)=>{const s=new THREE.Shape();const x=-w_/2,y=-h/2;s.moveTo(x+r,y);s.lineTo(x+w_-r,y);s.absarc(x+w_-r,y+r,r,-Math.PI/2,0);s.lineTo(x+w_,y+h-r);s.absarc(x+w_-r,y+h-r,r,0,Math.PI/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,Math.PI/2,Math.PI);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,Math.PI,Math.PI*1.5);return s};
   const flat=(shape,col,y)=>{const g=new THREE.ShapeGeometry(shape);g.rotateX(-Math.PI/2);g.scale(1,1,-1);const m=new THREE.Mesh(g,matL(col));m.position.y=y;grp.add(m)};
   flat(rr(64,50,22),0xb5654a,0.1);flat(rr(52,38,14),0x4c9a4c,0.14);
   const ln=[],Y=0.2,hw=20,hh=14;const Ln=(a,b,c,d)=>ln.push(new THREE.Vector3(a,Y,b),new THREE.Vector3(c,Y,d));
   Ln(-hw,-hh,hw,-hh);Ln(hw,-hh,hw,hh);Ln(hw,hh,-hw,hh);Ln(-hw,hh,-hw,-hh);Ln(0,-hh,0,hh);Ln(-hw,-6,-hw+6,-6);Ln(-hw+6,-6,-hw+6,6);Ln(-hw+6,6,-hw,6);Ln(hw,-6,hw-6,-6);Ln(hw-6,-6,hw-6,6);Ln(hw-6,6,hw,6);
   for(let k=0;k<24;k++){const a=k/24*6.2832,b2=(k+1)/24*6.2832;Ln(Math.cos(a)*4,Math.sin(a)*4,Math.cos(b2)*4,Math.sin(b2)*4)}
   grp.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ln),new THREE.LineBasicMaterial({color:0xffffff})));
   const cb=new THREE.Mesh(new THREE.BoxGeometry(14,4,7),matL(0xd8d4c8));cb.position.set(0,2,32);grp.add(cb);const cr=new THREE.Mesh(new THREE.BoxGeometry(15,0.6,8),matL(0x7c4a3a));cr.position.set(0,4.3,32);grp.add(cr)}
  // ===== Verkehr nach StVO (Rechtsverkehr) =====
  v3.anim=[];
  // Strecken (Läufe) aus Kanten
  const runs=[];const group=(h)=>{const m={};edgeU.filter(e=>e.h==h).forEach(e=>{const k=h?e.j:e.i,p=h?e.i:e.j;(m[k]=m[k]||[]).push(p)});for(const k in m){const a=m[k].sort((x,y)=>x-y);let s0=a[0],pr=a[0];for(let q=1;q<=a.length;q++){if(q==a.length||a[q]!=pr+1){runs.push({h,c:+k*BP,a:s0*BP,L:(pr+1-s0)*BP,i0:s0,i1:pr+1,k:+k,art:h?art(+k):art(+k),nodes:[],lane:{'1':[],'-1':[]}});if(q<a.length){s0=a[q]}}if(q<a.length)pr=a[q]}}};group(true);group(false);
  const findRun=(h,k,p)=>runs.find(r=>r.h==h&&r.k==k&&p>=r.i0&&p<=r.i1);
  runs.forEach(r=>{for(let p=r.i0;p<=r.i1;p++){const i=r.h?p:r.k,j=r.h?r.k:p;const n=nodes[nk(i,j)];if(!n||!n.ctl)continue;const kind=n.lit?'lit':((r.h?n.priH:!n.priH)?'prio':'yield');const nd={s:(p-r.i0)*BP,kind,i,j};if(kind=='yield'){const cr=findRun(!r.h,r.h?i:j,r.h?j:i);nd.cr=cr;nd.crS=cr?((r.h?j:i)-cr.i0)*BP:0}r.nodes.push(nd)}});
  const cars=[];let cn=0;runs.forEach((r,ri)=>{if(r.L<BP*1.5)return;const n=Math.min(r.art?5:3,Math.max(1,Math.floor(r.L/120)));[1,-1].forEach(dir=>{for(let k=0;k<n;k++){if(cn>=600)return;cn++;const c={r,dir,s:rnd(ri*3+k,dir+5)*r.L,v:0,vmax:(r.art?12:9)+rnd(k,ri)*2.5,col:[0xc0392b,0x2c6fbb,0xf2f2f2,0x222831,0xe6b422,0x2e8b57,0x8e8e93,0xff8c42][Math.floor(rnd(ri+k,7+dir)*8)],f:1};cars.push(c);r.lane[dir].push(c)}})});
  const stH=t=>{const p=t%24;return p<9?0:p<11?1:2},stV=t=>{const p=t%24;return p<12?2:p<21?0:p<23?1:2};
  if(cars.length){const cg=new THREE.BoxGeometry(1,1,1);cg.translate(0,0.5,0);const cm=new THREE.InstancedMesh(cg,new THREE.MeshLambertMaterial({color:0xffffff}),cars.length);const col=new THREE.Color();cars.forEach((c,i)=>{col.setHex(c.col);cm.setColorAt(i,col)});sc3.add(cm);
   const ca=new THREE.InstancedMesh(cg,new THREE.MeshLambertMaterial({color:0x2a3138}),cars.length);sc3.add(ca);let lastT=null;
   v3.anim.push(t=>{const dt=lastT==null?0:Math.min(0.1,t-lastT);lastT=t;const sH=stH(t),sV=stV(t);
    runs.forEach(r=>{[1,-1].forEach(dir=>{const ls=r.lane[dir];ls.sort((a,b)=>a.s*dir-b.s*dir);ls.forEach((c,k)=>{let vt=c.vmax;const ld=ls[k+1];if(ld){const g=(ld.s-c.s)*dir-5;vt=Math.min(vt,Math.sqrt(2*4*Math.max(0,g-1.5)))}
      for(const nd of r.nodes){const ds=(nd.s-c.s)*dir-10;if(ds<-0.5||ds>80)continue;let stop=false;
       if(nd.kind=='lit'){const st=r.h?sH:sV;if(st==2)stop=true;else if(st==1&&ds>c.v*c.v/9)stop=true}
       else if(nd.kind=='yield'&&nd.cr){const cr=nd.cr;for(const dd of [1,-1])for(const o of cr.lane[dd])if(Math.abs(o.s-nd.crS)<17){stop=true;break}}
       if(stop)vt=Math.min(vt,Math.sqrt(2*3.5*Math.max(0,ds-0.5)))}
      if(c.v<vt)c.v=Math.min(vt,c.v+2.6*dt);else c.v=Math.max(vt,c.v-6*dt);c.s+=dir*c.v*dt;if(c.s>r.L)c.s-=r.L;if(c.s<0)c.s+=r.L;c.f=Math.min(1,Math.min(c.s,r.L-c.s)/6)})})});
    cars.forEach((c,i)=>{const r=c.r,dir=c.dir;const hx=r.h?dir:0,hz=r.h?0:dir;const Rx=-hz,Rz=hx;const gx=(r.h?r.a+c.s:r.c)+Rx*1.5,gz=(r.h?r.c:r.a+c.s)+Rz*1.5;const p=W(gx,gz),p2=W(gx+hx*0.6,gz+hz*0.6);const a=-Math.atan2(p2[1]-p[1],p2[0]-p[0]);const f=c.f;
     D.position.set(p[0],0.06,p[1]);D.rotation.set(0,a,0);D.scale.set(4.4*f,1.2*f,1.9*f);D.updateMatrix();cm.setMatrixAt(i,D.matrix);D.position.set(p[0],1.1*f,p[1]);D.scale.set(2.2*f,0.7*f,1.7*f);D.updateMatrix();ca.setMatrixAt(i,D.matrix)});upd(cm);upd(ca)})}
  // Ampeln (nur an Kreuzungen zweier Hauptstraßen) und Vorfahrt-gewähren-Schilder
  const lits=arms.filter(a=>a.kind=='lit'),yl=arms.filter(a=>a.kind=='yield');
  const poleG=new THREE.CylinderGeometry(0.09,0.09,3.4,6);poleG.translate(0,1.7,0);
  const dirW=(gx,gz,ux,uz)=>{const a=W(gx,gz),b=W(gx+ux,gz+uz);return Math.atan2(b[0]-a[0],b[1]-a[1])};
  if(lits.length){const pm=new THREE.InstancedMesh(poleG,matL(0x3a3f45),lits.length),hb=new THREE.InstancedMesh(new THREE.BoxGeometry(0.45,1.2,0.4),matL(0x1b1f24),lits.length),lp=new THREE.InstancedMesh(new THREE.SphereGeometry(0.17,8,6),new THREE.MeshBasicMaterial({color:0xffffff}),lits.length*3);
   const lc=new THREE.Color();const axL={H:[],V:[]};
   lits.forEach((a,i)=>{const gx=a.gx+a.ux*10.5+a.Rx*3.8,gz=a.gz+a.uz*10.5+a.Rz*3.8;const w=W(gx,gz);const th=dirW(gx,gz,a.ux,a.uz);D.rotation.set(0,th,0);D.scale.set(1,1,1);D.position.set(w[0],0.05,w[1]);D.updateMatrix();pm.setMatrixAt(i,D.matrix);
     D.position.set(w[0],3.5,w[1]);D.updateMatrix();hb.setMatrixAt(i,D.matrix);
     for(let k=0;k<3;k++){D.position.set(w[0]+Math.sin(th)*0.24,3.9-k*0.4,w[1]+Math.cos(th)*0.24);D.updateMatrix();lp.setMatrixAt(i*3+k,D.matrix);lc.setHex(0x222222);lp.setColorAt(i*3+k,lc);axL[a.isH?'H':'V'].push(i*3+k)}});
   sc3.add(pm);sc3.add(hb);sc3.add(lp);let lastS={H:-1,V:-1};
   v3.anim.push(t=>{const s={H:stH(t),V:stV(t)};['H','V'].forEach(ax=>{if(lastS[ax]==s[ax])return;lastS[ax]=s[ax];axL[ax].forEach((li,q)=>{const k=q%3;let on=(k==0&&s[ax]==2)||(k==1&&s[ax]==1)||(k==2&&s[ax]==0);lc.setHex(on?[0xff2a1f,0xffc21f,0x2af04a][k]:[0x3a1210,0x3a2e10,0x103a18][k]);lp.setColorAt(li,lc)});lp.instanceColor.needsUpdate=true})})}
  if(yl.length){const pm=new THREE.InstancedMesh(poleG,matL(0x777b80),yl.length),tg=new THREE.CircleGeometry(0.6,3);tg.rotateZ(-Math.PI/2);const tr=new THREE.InstancedMesh(tg,new THREE.MeshBasicMaterial({color:0xcc1f1f,side:THREE.DoubleSide}),yl.length),tg2=new THREE.CircleGeometry(0.36,3);tg2.rotateZ(-Math.PI/2);const tw=new THREE.InstancedMesh(tg2,new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}),yl.length);
   yl.forEach((a,i)=>{const gx=a.gx+a.ux*10.5+a.Rx*3.8,gz=a.gz+a.uz*10.5+a.Rz*3.8;const w=W(gx,gz);const th=dirW(gx,gz,a.ux,a.uz);D.rotation.set(0,th,0);D.scale.set(1,1,1);D.position.set(w[0],0.05,w[1]);D.updateMatrix();pm.setMatrixAt(i,D.matrix);
     D.position.set(w[0],2.7,w[1]);D.updateMatrix();tr.setMatrixAt(i,D.matrix);D.position.set(w[0]+Math.sin(th)*0.02,2.75,w[1]+Math.cos(th)*0.02);D.updateMatrix();tw.setMatrixAt(i,D.matrix)});sc3.add(pm);sc3.add(tr);sc3.add(tw)}
  // Fußgänger: an Ampel-Zebrastreifen bei Rot, sonst in Parks
  const zp=lits.map((a,i)=>({a,p:rnd(i,3)<0.5?0:1,dir:1,done:false,col:[0xd0453a,0x3a6fd0,0xe2b43a,0x6aa84f,0xdddddd,0x8e5ea2][i%6]}));
  const peds=[];parks.forEach((b,pi)=>{const ix0=b.bx+HF,iz0=b.bz+HF;for(let k=0;k<6;k++){const al=k%2==0;peds.push({al,c:al?iz0+IW/2+(k%4<2?-0.5:0.5):ix0+IW/2+(k%4<2?-0.5:0.5),a:al?ix0:iz0,L:IW,ph:rnd(pi,k)*2*IW,sp:1.1+rnd(k,pi)*0.6,col:[0xd0453a,0x3a6fd0,0xe2b43a,0x6aa84f,0xdddddd,0x8e5ea2][Math.floor(rnd(pi+k,3)*6)]})}});
  const np=peds.length,nz=zp.length;
  if(np+nz>0){const pg=new THREE.CylinderGeometry(0.28,0.28,1.7,6);pg.translate(0,0.85,0);const pm=new THREE.InstancedMesh(pg,new THREE.MeshLambertMaterial({color:0xffffff}),np+nz);const col=new THREE.Color();peds.forEach((p,i)=>{col.setHex(p.col);pm.setColorAt(i,col)});zp.forEach((z,i)=>{col.setHex(z.col);pm.setColorAt(np+i,col)});sc3.add(pm);let lastT=null;
   v3.anim.push(t=>{const dt=lastT==null?0:Math.min(0.1,t-lastT);lastT=t;const sH=stH(t),sV=stV(t);
    peds.forEach((p,i)=>{const m2=(p.ph+p.sp*t)%(2*p.L),u=m2<p.L?m2:2*p.L-m2;const w=W(p.al?p.a+u:p.c,p.al?p.c:p.a+u);D.position.set(w[0],0.08,w[1]);D.rotation.set(0,0,0);D.scale.set(1,1,1);D.updateMatrix();pm.setMatrixAt(i,D.matrix)});
    zp.forEach((z,i)=>{const a=z.a;const st=a.isH?sH:sV;if(st!=2)z.done=false;else if(!z.done){z.p+=z.dir*dt*1.3/6.4;if(z.p>=1||z.p<=0){z.p=Math.max(0,Math.min(1,z.p));z.dir=-z.dir;z.done=true}}
     const off=-3.2+6.4*z.p;const gx=a.gx+a.ux*7.5+(a.isH?0:off),gz=a.gz+a.uz*7.5+(a.isH?off:0);const w=W(gx,gz);D.position.set(w[0],0.08,w[1]);D.updateMatrix();pm.setMatrixAt(np+i,D.matrix)});upd(pm)})}
  // Spieler und Läufer auf dem Sportplatz
  if(spC){const loc=(ox,oz)=>[spC.x+ox*Math.cos(spC.a)-oz*Math.sin(spC.a),spC.z+ox*Math.sin(spC.a)+oz*Math.cos(spC.a)];const pl=[];for(let k=0;k<22;k++)pl.push({k,col:k<11?0xd0453a:0x2f5fd0,ph:rnd(k,1)*20,w:0.25+rnd(k,2)*0.3,ax:6+rnd(k,3)*12,az:4+rnd(k,4)*8,bx:(rnd(k,5)-0.5)*24,bz:(rnd(k,6)-0.5)*14});
   const run=[];for(let k=0;k<8;k++)run.push({ph:k/8*6.2832,w:0.12+k*0.01,r:k%3});
   const pg=new THREE.CylinderGeometry(0.3,0.3,1.8,6);pg.translate(0,0.9,0);const pm=new THREE.InstancedMesh(pg,new THREE.MeshLambertMaterial({color:0xffffff}),pl.length+run.length);const col=new THREE.Color();pl.forEach((p,i)=>{col.setHex(p.col);pm.setColorAt(i,col)});run.forEach((p,i)=>{col.setHex(0xf0d030);pm.setColorAt(pl.length+i,col)});sc3.add(pm);
   const ball=new THREE.Mesh(new THREE.SphereGeometry(0.4,8,6),new THREE.MeshLambertMaterial({color:0xffffff}));sc3.add(ball);
   v3.anim.push(t=>{pl.forEach((p,i)=>{const w=loc(Math.max(-18,Math.min(18,p.bx+Math.sin(t*p.w+p.ph)*p.ax)),Math.max(-12,Math.min(12,p.bz+Math.cos(t*p.w*1.3+p.ph)*p.az)));D.position.set(w[0],0.2,w[1]);D.rotation.set(0,0,0);D.scale.set(1,1,1);D.updateMatrix();pm.setMatrixAt(i,D.matrix)});
    run.forEach((p,i)=>{const a=p.ph+t*p.w;const w=loc(Math.cos(a)*(27-p.r*1.3),Math.sin(a)*(21-p.r*1.3));D.position.set(w[0],0.2,w[1]);D.updateMatrix();pm.setMatrixAt(pl.length+i,D.matrix)});upd(pm);const bw=loc(Math.sin(t*0.7)*14,Math.cos(t*0.9)*9);ball.position.set(bw[0],0.5,bw[1])})}
  // Schornsteine mit Rauch
  const chW=chim.slice(0,10).map(c=>W(c[0],c[1]));chW.forEach(([x,z])=>{const cy=new THREE.Mesh(new THREE.CylinderGeometry(1.1,1.5,24,8),matL(0x9a5b4a));cy.position.set(x,12,z);sc3.add(cy)});
  if(chW.length){const N6=8;const sg=new THREE.InstancedMesh(new THREE.SphereGeometry(1,7,5),new THREE.MeshLambertMaterial({color:0xdadada,transparent:true,opacity:0.55}),chW.length*N6);sc3.add(sg);
   v3.anim.push(t=>{let n=0;chW.forEach(([x,z],ci)=>{for(let k=0;k<N6;k++){const ph=(t*0.12+k/N6+ci*0.13)%1;D.position.set(x+ph*14,25+ph*34,z+ph*5);const s2=(1.4+ph*6)*(ph>0.8?(1-ph)*5:1);D.scale.set(s2,s2,s2);D.rotation.set(0,0,0);D.updateMatrix();sg.setMatrixAt(n++,D.matrix)}});upd(sg)})}
  // Vögel
  if(parks.length){const nb=36;const bm=new THREE.InstancedMesh(new THREE.BoxGeometry(1.8,0.1,0.5),new THREE.MeshBasicMaterial({color:0x222222}),nb);sc3.add(bm);const bd=[];for(let k=0;k<nb;k++){const pk=parks[Math.floor(rnd(k,9)*parks.length)];const w=W(pk.bx+BP/2,pk.bz+BP/2);bd.push({x:w[0],z:w[1],r:40+rnd(k,1)*90,h:35+rnd(k,2)*40,w:(0.12+rnd(k,3)*0.12)*(k%2?1:-1),ph:rnd(k,4)*6.28})}
   v3.anim.push(t=>{bd.forEach((b,i)=>{const a=b.ph+t*b.w;D.position.set(b.x+Math.cos(a)*b.r,b.h+Math.sin(t*0.5+b.ph)*3,b.z+Math.sin(a)*b.r);D.rotation.set(Math.sin(t*9+b.ph)*0.6,-a+(b.w>0?0:Math.PI),0);D.scale.set(1,1,1);D.updateMatrix();bm.setMatrixAt(i,D.matrix)});upd(bm)})}
 }
