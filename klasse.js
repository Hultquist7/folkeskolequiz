/* Klasseværelset i 3D. Mål i meter. Tavlen hænger på væggen ved z = -4,2, vinduerne sidder ved x = -4,5, døren ved x = 4,5. */
self.Klasse=function(cv,onmove){
 const T=self.THREE;let R;try{R=new T.WebGLRenderer({canvas:cv,antialias:true})}catch(e){return null}
 R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.12;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
 const S=new T.Scene(),C=new T.PerspectiveCamera(50,16/9,.05,60);S.background=new T.Color('#bfe0f2');
 let rs=7;const rnd=()=>(rs=(rs*16807)%2147483647)/2147483647;
 const tex=(w,h,f,rx,ry)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;if(rx){t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry)}return t};
 const M=(c,o)=>new T.MeshStandardMaterial({color:new T.Color(c).convertSRGBToLinear(),roughness:.85,...o});
 const add=(g,m,x,y,z,p)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;(p||S).add(o);return o};
 const box=(w,h,d,m,x,y,z,p)=>add(new T.BoxGeometry(w,h,d),m.isMaterial?m:M(m),x,y,z,p);
 const cyl=(r,r2,h,m,x,y,z,p,n=20)=>add(new T.CylinderGeometry(r,r2,h,n),m.isMaterial?m:M(m),x,y,z,p);
 const plane=(w,h,t,x,y,z,ry=0,o={})=>{const m=add(new T.PlaneGeometry(w,h),M('#fff',{map:t,...o}),x,y,z);m.rotation.y=ry;m.castShadow=false;return m};

 /* lys */
 S.add(new T.HemisphereLight('#fff7e8','#b59c7a',1));
 const sun=new T.DirectionalLight('#ffe8bd',1.7);sun.position.set(-11,7.2,-3.2);sun.target.position.set(.4,0,.4);S.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-8,right:8,top:8,bottom:-8,near:.5,far:30});sun.shadow.bias=-.0006;sun.shadow.normalBias=.03;
 const pl=(x,y,z,i,d)=>{const l=new T.PointLight('#fff0d2',i,d,1.6);l.position.set(x,y,z);S.add(l)};pl(6.9,2.8,3.2,.55,9);pl(0,2.9,-2,.35,9);

 /* gulv, loft, vægge */
 const gulv=tex(1024,1024,(c,w,h)=>{for(let y=0;y<8;y++)for(let x=0;x<3;x++){const l=62+rnd()*9;c.fillStyle=`hsl(${28+rnd()*5} 42% ${l*.82}%)`;const X=((x+(y%2)*.5)*w/3)%w;c.fillRect(X,y*h/8,w/3,h/8);c.fillRect(X-w,y*h/8,w/3,h/8);c.strokeStyle='rgba(80,48,20,.13)';for(let i=0;i<7;i++){c.beginPath();const yy=(y+rnd())*h/8;c.moveTo(X,yy);c.bezierCurveTo(X+100,yy+rnd()*8,X+200,yy-rnd()*8,X+w/3,yy);c.stroke()}c.strokeStyle='rgba(60,34,12,.42)';c.lineWidth=2;c.strokeRect(X,y*h/8,w/3,h/8);c.lineWidth=1}},4,4);
 const f=add(new T.PlaneGeometry(9,8.8),M('#fff',{map:gulv,roughness:.5}),0,0,0);f.rotation.x=-Math.PI/2;
 const lino=tex(256,256,(c)=>{c.fillStyle='#7d8f86';c.fillRect(0,0,256,256);for(let i=0;i<1500;i++){c.fillStyle=['#8fa198','#6c7e75','#a6b3a8'][rnd()*3|0];c.fillRect(rnd()*256,rnd()*256,2,2)}},4,10);
 const g2=add(new T.PlaneGeometry(4.2,14),M('#fff',{map:lino,roughness:.45}),6.6,.001,3.2);g2.rotation.x=-Math.PI/2;
 box(9.2,.1,8.8,'#f6f3ea',0,3.25,0);box(4.2,.1,14,'#f1ecdf',6.6,3.25,3.2);
 const vaeg=M('#f3ead3'),bryst=M('#5e8f97');
 const wall=(w,x,z,ry)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=ry;S.add(g);box(w,2.15,.1,vaeg,0,2.125,-.05,g);box(w,1.05,.1,bryst,0,.525,-.05,g);box(w,.05,.13,'#e9dfc4',0,1.05,-.045,g);box(w,.1,.14,'#6b4a2e',0,.05,-.04,g)};
 wall(9.2,0,-4.2,0);wall(9.2,0,4.4,Math.PI);
 /* vinduesvæg med tre vinduer */
 const VZ=[-2.75,.1,2.95],vw=2.15;box(.2,.95,8.8,bryst,-4.6,.475,0);box(.2,.5,8.8,vaeg,-4.6,3,0);box(.42,.05,8.7,'#e8dcc0',-4.42,.97,0);
 [[-4.4,VZ[0]-vw/2],[VZ[0]+vw/2,VZ[1]-vw/2],[VZ[1]+vw/2,VZ[2]-vw/2],[VZ[2]+vw/2,4.4]].forEach(([a,b])=>box(.2,1.82,b-a,vaeg,-4.6,1.86,(a+b)/2));
 const hv=M('#fbfaf5',{roughness:.6});VZ.forEach(z=>{[-vw/2,0,vw/2].forEach(d=>box(.08,1.82,.07,hv,-4.56,1.86,z+d));[.97,2.72].forEach(y=>box(.08,.07,vw,hv,-4.56,y,z));box(.07,.05,vw,hv,-4.56,2.2,z);
  const ga=M('#d8573a',{side:2,roughness:.95});[-1,1].forEach(s=>{for(let i=0;i<4;i++){const p=cyl(.045,.055,1.95,ga,-4.36,1.86,z+s*(vw/2+.03-i*.075+.05),S,8)}});box(.05,.05,vw+.5,'#8b5e34',-4.36,2.88,z)});
 [[-3.3,'#4f8a4c'],[-2.5,'#5d9a52'],[.3,'#3f7a48'],[3.2,'#5d9a52']].forEach(([z,k])=>{cyl(.1,.07,.17,'#c4633d',-4.38,1.08,z);for(let i=0;i<9;i++){const b=add(new T.SphereGeometry(.09,8,6),M(k),-4.36+rnd()*.12-.06,1.22+rnd()*.2,z+rnd()*.24-.12);b.scale.set(.7,1.25,.7)}});
 /* skolegården */
 const ude=tex(2048,1024,(c,w,h)=>{let g=c.createLinearGradient(0,0,0,h*.6);g.addColorStop(0,'#5fb0e4');g.addColorStop(1,'#d9f0f7');c.fillStyle=g;c.fillRect(0,0,w,h);c.fillStyle='rgba(255,255,255,.9)';[[300,170,1],[960,110,1.3],[1600,210,1]].forEach(([x,y,s])=>[[0,0,60],[70,-24,70],[150,0,58],[75,18,80]].forEach(([a,b,r])=>{c.beginPath();c.ellipse(x+a*s,y+b*s,r*s,r*.55*s,0,0,7);c.fill()}));
  const tree=(x,y,s,k)=>{c.fillStyle='#6d4a2c';c.fillRect(x-9*s,y-90*s,18*s,100*s);c.fillStyle=k;[[0,-170,80],[-60,-120,62],[60,-125,64],[0,-105,70]].forEach(([a,b,r])=>{c.beginPath();c.arc(x+a*s,y+b*s,r*s,0,7);c.fill()});c.fillStyle='rgba(255,255,200,.16)';c.beginPath();c.arc(x-30*s,y-185*s,40*s,0,7);c.fill()};
  c.fillStyle='#7fb069';c.fillRect(0,h*.5,w,h*.14);for(let i=0;i<15;i++)tree(i*150+rnd()*60,h*.53,.75+rnd()*.35,['#3f7d45','#4f9150','#5fa055'][i%3]);
  c.fillStyle='#b5533a';c.fillRect(1180,h*.3,700,h*.25);c.fillStyle='#8f3f2c';c.fillRect(1160,h*.27,740,h*.04);for(let r=0;r<2;r++)for(let i=0;i<8;i++){c.fillStyle='#fff';c.fillRect(1212+i*84,h*.335+r*110,54,68);c.fillStyle='#8cc0da';c.fillRect(1217+i*84,h*.335+5+r*110,44,58)}
  c.fillStyle='#84ae5e';c.fillRect(0,h*.57,w,h*.1);c.fillStyle='#8f979b';c.fillRect(0,h*.65,w,h*.35);for(let i=0;i<4000;i++){c.fillStyle='rgba(255,255,255,.09)';c.fillRect(rnd()*w,h*.65+rnd()*h*.35,3,2)}
  c.strokeStyle='#fff';c.lineWidth=11;c.strokeRect(210,h*.47,330,h*.2);c.lineWidth=2;c.globalAlpha=.6;for(let i=0;i<=16;i++){c.beginPath();c.moveTo(210+i*20.6,h*.47);c.lineTo(210+i*20.6,h*.67);c.stroke()}for(let i=0;i<9;i++){c.beginPath();c.moveTo(210,h*.47+i*23);c.lineTo(540,h*.47+i*23);c.stroke()}c.globalAlpha=1;
  c.strokeStyle='#e8c62f';c.lineWidth=14;c.beginPath();c.moveTo(760,h*.72);c.lineTo(840,h*.42);c.lineTo(1080,h*.42);c.lineTo(1160,h*.72);c.stroke();c.strokeStyle='#d8452e';c.lineWidth=8;for(let i=0;i<5;i++){const x=865+i*48;c.beginPath();c.moveTo(x,h*.42);c.lineTo(x,h*.6);c.stroke()}for(let i=1;i<4;i++){c.beginPath();c.moveTo(865,h*.42+i*46);c.lineTo(1057,h*.42+i*46);c.stroke()}
  tree(80,h*.72,1.5,'#4f9150');tree(1980,h*.74,1.6,'#3f7d45');
  c.strokeStyle='#fff';c.lineWidth=7;c.font='bold 44px sans-serif';c.fillStyle='#fff';[[620,0],[700,0],[780,0],[860,-1],[860,1],[940,0]].forEach(([x,k],i)=>{const y=h*.82+k*32;c.strokeRect(x,y,76,60);c.fillText(i+1,x+25,y+46)});c.fillStyle='#f4f1e8';c.beginPath();c.arc(520,h*.76,26,0,7);c.fill();c.fillStyle='#222';[[0,0],[-17,-9],[16,-10],[2,19]].forEach(([a,b])=>{c.beginPath();c.arc(520+a,h*.76+b,6,0,7);c.fill()})});
 const u=add(new T.PlaneGeometry(26,13),new T.MeshBasicMaterial({map:ude,toneMapped:false}),-13,1.9,.3);u.rotation.y=Math.PI/2;u.castShadow=u.receiveShadow=false;
 /* solstråler */
 VZ.forEach(z=>{const g=new T.BufferGeometry(),a=[-4.4,2.7,z-1,-4.4,2.7,z+1,-.6,.05,z+2.1,-.6,.05,z+.1];g.setAttribute('position',new T.Float32BufferAttribute(a,3));g.setIndex([0,1,2,0,2,3]);S.add(new T.Mesh(g,new T.MeshBasicMaterial({color:'#ffe9b8',transparent:true,opacity:.055,side:2,depthWrite:false,blending:T.AdditiveBlending})))});

 /* tavlen */
 const BW=4.2,BH=2.2,BY=1.76,bc=document.createElement('canvas');bc.width=2100;bc.height=1100;const bx=bc.getContext('2d');const bt=new T.CanvasTexture(bc);bt.encoding=T.sRGBEncoding;bt.anisotropy=8;bt.minFilter=T.LinearFilter;bt.generateMipmaps=false;
 const bund=document.createElement('canvas');bund.width=2100;bund.height=1100;self.tavleBund(bund.getContext('2d'),2100,1100);
 const bm=new T.Mesh(new T.PlaneGeometry(BW,BH),new T.MeshBasicMaterial({map:bt,toneMapped:false}));bm.position.set(0,BY,-4.12);S.add(bm);
 const eg=M('#b07a45',{roughness:.6});[[BW+.16,.08,0,BH/2+.04],[BW+.16,.08,0,-BH/2-.04]].forEach(([w,h,x,y])=>box(w,h,.08,eg,x,BY+y,-4.13));[-1,1].forEach(s=>box(.08,BH,.08,eg,s*(BW/2+.04),BY,-4.13));
 box(BW,.03,.14,eg,0,BY-BH/2-.06,-4.04);[[-1.3,'#fff'],[-1.15,'#f6dc62'],[-1.02,'#f29bb0'],[.9,'#fff'],[1.02,'#8fc7ea']].forEach(([x,k])=>{const c=cyl(.012,.012,.09,k,x,BY-BH/2-.03,-4.01);c.rotation.z=Math.PI/2;c.rotation.y=rnd()});box(.17,.06,.08,'#5a6fb0',1.5,BY-BH/2-.015,-4.01);
 /* alfabet over tavlen */
 plane(5.4,.17,tex(2160,68,(c,w,h)=>{c.fillStyle='#fffdf4';c.fillRect(0,0,w,h);const A='ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ';c.font='bold 46px Andika,sans-serif';c.textAlign='center';[...A].forEach((l,i)=>{c.fillStyle=['#d8452e','#2f6fb5','#3b8a4c','#d98a1c'][i%4];c.fillText(l,(i+.5)*w/29,51)})}),0,3.05,-4.13);
 /* plakater */
 const chart=(w,h,f,...a)=>plane(w,h,tex(512,Math.round(512*h/w),(c,W,H)=>{c.fillStyle='#fffdf6';c.fillRect(0,0,W,H);f(c,W,H)}),...a);
 chart(1.5,1,(c,W,H)=>{const k=['#f6b26b','#ffe08a','#a8d5a2','#9cc9e8','#d5b3e0','#f4a6a0'];const n=[[0],[17],[0,1,12,13,14,15,16,17]];for(let r=0;r<7;r++)for(let i=0;i<18;i++){if(r===0&&i>0&&i<17)continue;if((r===1||r===2)&&i>1&&i<12)continue;c.fillStyle=k[i<2?5:i<12?1:i<16?2:i===16?3:4];c.fillRect(18+i*26.5,40+r*36,24,33)}for(let r=0;r<2;r++)for(let i=0;i<14;i++){c.fillStyle='#f6b26b';c.fillRect(98+i*26.5,300+r*20,24,17)}},4.44,1.95,-2.7,-Math.PI/2);
 chart(1.05,1.4,(c,W,H)=>{c.fillStyle='#cfe7f2';c.fillRect(20,20,W-40,H-40);c.fillStyle='#5a9e58';[[256,470,120,30],[256,200,30,0]].forEach(()=>0);c.fillRect(246,260,20,300);[[256,220,90],[190,280,60],[322,280,60],[256,300,80]].forEach(([x,y,r])=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()});c.fillStyle='#8a5a34';c.fillRect(244,340,24,200);c.fillStyle='#b98a5a';c.fillRect(20,530,W-40,H-550);c.strokeStyle='#8a5a34';c.lineWidth=6;for(let i=0;i<7;i++){c.beginPath();c.moveTo(256,535);c.quadraticCurveTo(256+(i-3)*30,580,256+(i-3)*55,645);c.stroke()}c.fillStyle='#ffd23f';c.beginPath();c.arc(420,95,45,0,7);c.fill()},4.44,1.95,-.7,-Math.PI/2);
 for(let i=0;i<8;i++)chart(.42,.32,(c,W,H)=>{const k=['#d8452e','#2f6fb5','#3b8a4c','#e8a020','#8a4fb5'];c.fillStyle='#bfe3f4';c.fillRect(12,12,W-24,H*.62);c.fillStyle='#8cc06a';c.fillRect(12,H*.66,W-24,H*.31);c.fillStyle='#ffd23f';c.beginPath();c.arc(80+rnd()*340,85,36,0,7);c.fill();c.fillStyle=k[i%5];const x=110+rnd()*160;c.fillRect(x,H*.42,150,H*.36);c.fillStyle=k[(i+2)%5];c.beginPath();c.moveTo(x-24,H*.43);c.lineTo(x+75,H*.2);c.lineTo(x+174,H*.43);c.fill()},-3+i%4*.56,1.55+(i>3?.42:0),4.38,Math.PI);
 chart(1.7,1.05,(c,W,H)=>{c.fillStyle='#a9d3e6';c.fillRect(14,14,W-28,H-28);if(self.KORT){c.save();c.translate(W/2,H*.56);c.scale(.134,.16);c.fillStyle='#f1e3b0';c.strokeStyle='#a98c4e';c.lineWidth=6;const p=new Path2D(KORT.land);c.fill(p);c.stroke(p);c.restore()}},1.3,1.85,4.38,Math.PI);
 /* ur */
 const ur=(x,y,z,ry)=>plane(.36,.36,tex(256,256,c=>{c.fillStyle='#fff';c.beginPath();c.arc(128,128,122,0,7);c.fill();c.lineWidth=10;c.strokeStyle='#26343a';c.stroke();for(let i=0;i<12;i++){const a=i*Math.PI/6;c.lineWidth=i%3?4:9;c.beginPath();c.moveTo(128+Math.cos(a)*92,128+Math.sin(a)*92);c.lineTo(128+Math.cos(a)*108,128+Math.sin(a)*108);c.stroke()}c.lineCap='round';c.lineWidth=11;c.beginPath();c.moveTo(128,128);c.lineTo(128-52,128+30);c.stroke();c.lineWidth=7;c.beginPath();c.moveTo(128,128);c.lineTo(128,42);c.stroke()}),x,y,z,ry,{transparent:true,alphaTest:.5});
 ur(-3.2,2.6,-4.18,0);
 /* kateder med globus, æble og bøger */
 const kt=new T.Group();kt.position.set(3.25,0,-2.75);kt.rotation.y=-.5;S.add(kt);box(1.5,.05,.7,'#b98550',0,.76,0,kt);box(1.4,.5,.04,'#a87443',0,.48,.3,kt);[-.66,.66].forEach(x=>box(.05,.74,.6,'#8b5e34',x,.37,0,kt));
 cyl(.09,.11,.03,'#3a2c20',-.42,.8,0,kt);cyl(.01,.01,.14,'#3a2c20',-.42,.87,0,kt);add(new T.SphereGeometry(.17,28,20),M('#fff',{roughness:.5,map:tex(1024,512,(c,w,h)=>{c.fillStyle='#4f9fc9';c.fillRect(0,0,w,h);if(self.KORT){c.translate(w/2,h/2);c.scale(w/3600,h/1800);c.fillStyle='#e9d79a';c.fill(new Path2D(KORT.land))}})}),-.42,1.07,0,kt).rotation.y=2.6;
 add(new T.SphereGeometry(.05,14,12),M('#cf2f2a',{roughness:.35}),.05,.835,.12,kt);['#2f6fb5','#d8452e','#3b8a4c'].forEach((k,i)=>box(.3,.045,.22,k,.42,.81+i*.046,0,kt).rotation.y=i*.12);
 /* borde og stole */
 const plade=M('#d9b27a',{roughness:.45}),ben=M('#8a9299',{metalness:.5,roughness:.4}),stk=['#2f6fb5','#d8452e','#e8a020','#3b8a4c'].map(k=>M(k,{roughness:.6}));
 const stol=(x,z,m,r=0)=>{const g=new T.Group();g.position.set(x,0,z);g.rotation.y=r;S.add(g);box(.4,.035,.38,m,0,.45,0,g);box(.4,.24,.03,m,0,.74,.19,g);[[-.17,-.16],[.17,-.16],[-.17,.18],[.17,.18]].forEach(([a,b])=>box(.025,b>0?.8:.44,.025,ben,a,b>0?.4:.22,b,g))};
 const bord=(x,z,i)=>{box(1.35,.035,.55,plade,x,.72,z);[[-.62,-.22],[.62,-.22],[-.62,.22],[.62,.22]].forEach(([a,b])=>box(.03,.7,.03,ben,x+a,.35,z+b));box(1.25,.02,.42,'#b98f5a',x,.6,z);
  [-.34,.34].forEach((d,j)=>{const mit=i===7&&j===1;if(!mit)stol(x+d+(rnd()-.5)*.06,z+.55+(rnd()-.5)*.1,stk[(i+j*2)%4],(rnd()-.5)*.3);if(rnd()<.8||mit)box(.21,.012,.29,['#5c86c4','#e2674f','#f0c24b','#69a866'][(i+j)%4],x+d-.05,.744,z+.05).rotation.y=(rnd()-.5)*.4;if(rnd()<.6||mit)box(.2,.045,.07,['#c43d6b','#2b8a8a','#474d9e'][(i+j)%3],x+d+.02,.76,z-.17).rotation.y=(rnd()-.5)*.3;if(rnd()<.45||mit){box(.06,.1,.06,'#fff',x+d+.24,.79,z-.12);box(.062,.04,.062,'#3f8fd0',x+d+.24,.79,z-.12)}});
  if(i%3===0){const t=box(.3,.36,.16,['#c43d6b','#474d9e','#2b8a8a'][i/3|0],x-.85,.18,z+.3);t.rotation.y=.3;box(.22,.16,.05,'#26343a',x-.85,.14,z+.4).rotation.y=.3}};
 let n=0;[-1,.25,1.5].forEach(z=>[-2.75,0,2.55].forEach(x=>bord(x,z,n++)));
 /* loftslamper */
 [-2,2].forEach(x=>[-1.6,1.6].forEach(z=>{const l=box(1.3,.06,.28,new T.MeshBasicMaterial({color:'#fffbe9'}),x,3.17,z);l.castShadow=false}));

 /* gangen: gule mursten, orange dør, knager */
 const DZ=3.2,sten=tex(1024,1024,(c,w,h)=>{c.fillStyle='#cfc2a2';c.fillRect(0,0,w,h);const rh=h/16,rw=w/6;for(let y=0;y<16;y++)for(let x=-1;x<7;x++){c.fillStyle=`hsl(${37+rnd()*7} ${52+rnd()*14}% ${66+rnd()*9}%)`;c.fillRect((x+(y%2)*.5)*rw+4,y*rh+4,rw-8,rh-8)}});
 sten.wrapS=sten.wrapT=T.RepeatWrapping;const mur=(w,h,z,y)=>{const t=sten.clone();t.needsUpdate=true;t.repeat.set(w/1.3,h/1.15);t.offset.set(z,y/1.15);const m=add(new T.PlaneGeometry(w,h),M('#fff',{map:t}),4.605,y+h/2,z);m.rotation.y=Math.PI/2;m.castShadow=false};
 mur(5,3.2,DZ+.5+2.5,0);mur(6,3.2,DZ-.5-3,0);mur(1,1.05,DZ,2.15);
 [[4.4,DZ+.5],[DZ-.5,-4.2]].forEach(([a,b])=>{box(.1,2.15,a-b,vaeg,4.5,2.125,(a+b)/2);box(.1,1.05,a-b,bryst,4.5,.525,(a+b)/2)});box(.1,1.05,1,vaeg,4.5,2.675,DZ);
 const ka=M('#7a4a26');[-.53,.53].forEach(d=>box(.26,2.16,.07,ka,4.53,1.08,DZ+d));box(.26,.08,1.13,ka,4.53,2.17,DZ);
 const dg=new T.Group();dg.position.set(4.56,0,DZ+.49);S.add(dg);const om=M('#e0662b',{roughness:.5});box(.05,1.1,.97,om,0,.55,-.49,dg);box(.05,.34,.97,om,0,1.95,-.49,dg);[-.1,-.88].forEach(z=>box(.05,.7,.2,om,0,1.45,z,dg));add(new T.PlaneGeometry(.6,.7),M('#dff3f7',{transparent:true,opacity:.28,side:2,roughness:.1}),0,1.45,-.49,dg).rotation.y=Math.PI/2;
 const sm=M('#c9ced2',{metalness:.8,roughness:.3});[.05,-.05].forEach(x=>{const h=cyl(.013,.013,.14,sm,x,1.02,-.83,dg);h.rotation.x=Math.PI/2;box(.015,.17,.05,sm,x*.6,1,-.9,dg)});box(.06,.2,.9,'#b7bcc0',.001,.12,-.49,dg);
 const sk=plane(.42,.17,tex(420,170,c=>{c.fillStyle='#16382c';c.fillRect(0,0,420,170);c.strokeStyle='#fff';c.lineWidth=6;c.strokeRect(9,9,402,152);c.fillStyle='#fff';c.font='bold 104px Andika,sans-serif';c.textAlign='center';c.fillText('7. B',210,122)}),.028,1.93,-.49,Math.PI/2);dg.add(sk);
 ur(4.63,2.6,DZ,Math.PI/2);
 const js=new T.Shape();[[-.05,0],[.05,0],[.13,-.05],[.25,-.44],[.27,-.62],[.19,-.64],[.14,-.42],[.15,-.74],[-.15,-.74],[-.14,-.42],[-.19,-.64],[-.27,-.62],[-.25,-.44],[-.13,-.05]].forEach(([a,b],i)=>i?js.lineTo(a,b):js.moveTo(a,b));const jakke=new T.ExtrudeGeometry(js,{depth:.05,bevelEnabled:true,bevelSize:.025,bevelThickness:.035,bevelSegments:4});
 [[DZ+2.6,3.6],[DZ-2.75,3.8]].forEach(([z,w],s)=>{box(.03,.12,w,'#8b5e34',4.62,1.42,z);box(.36,.05,w,'#b07a45',4.8,.42,z);[-w/2+.2,0,w/2-.2].forEach(d=>box(.3,.4,.05,'#8b5e34',4.79,.2,z+d));const N=9;for(let i=0;i<N;i++){const zz=z-w/2+.22+i*(w-.44)/(N-1);const k=cyl(.012,.012,.09,sm,4.67,1.4,zz);k.rotation.z=Math.PI/2;if((i*7+s*3)%5<3){const m=M(['#2f6fb5','#d8452e','#e8a020','#3b8a4c','#8a4fb5','#2b8a8a'][(i+s*2)%6]);const j=add(jakke,m,4.7,1.36,zz);j.rotation.y=Math.PI/2+(i%2?.06:-.05);j.scale.y=.92+(i%3)*.07}if(i%3===1){[0,.09].forEach(q=>{box(.24,.07,.075,['#26343a','#c43d6b','#5c86c4'][i%2+s],4.83,.48,zz+q)})}}});

 /* kamera */
 const V=(x,y,z)=>new T.Vector3(x,y,z),mid=V(0,BY,-4.12);
 const dist=()=>{const t=Math.tan(C.fov*Math.PI/360);return Math.max((BH+.12)/(2*t),(BW+.12)/(2*t*C.aspect))};
 const sted=n=>n==='gang'?[V(4.6+Math.max(3.35,3.35*1.6/C.aspect),1.62,DZ),V(4.6,1.62,DZ)]:n==='tavle'?[V(0,BY,-4.12+dist()),mid.clone()]:n==='vindue'?[V(-.9,1.6,1.1),V(-4.5,1.72,-.15)]:[V(.34,1.2,2.2),V(0,1.62,-4.1)];
 let pos,look,anim=0,naeste=null;const smooth=x=>x*x*(3-2*x);
 const render=()=>{C.position.copy(pos);C.lookAt(look);R.render(S,C)};
 const size=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,w*h>2.2e6?1:1.5));R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()};
 const rolig=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 let nu='gang';const me={};
 me.rect=()=>{const [p,l]=sted('tavle'),c=C.clone();c.position.copy(p);c.lookAt(l);c.updateMatrixWorld();const a=V(-BW/2,BY+BH/2,-4.12).project(c),b=V(BW/2,BY-BH/2,-4.12).project(c),W=innerWidth,H=innerHeight;return {l:(a.x+1)/2*W,t:(1-a.y)/2*H,w:(b.x-a.x)/2*W,h:(a.y-b.y)/2*H}};
 const stop=()=>{cancelAnimationFrame(anim);naeste=null};
 me.saet=n=>{stop();nu=n;[pos,look]=sted(n);dg.rotation.y=n==='gang'?0:1.6;render()};
 me.til=(n,ms,cb)=>{if(rolig()||document.hidden)return me.saet(n),cb&&cb();stop();const a=pos.clone(),b=look.clone(),[p,l]=sted(n);nu=n;dg.rotation.y=1.6;const t0=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=smooth(k);pos.lerpVectors(a,p,e);look.lerpVectors(b,l,e);render();if(k<1)anim=requestAnimationFrame(f);else cb&&cb()};anim=requestAnimationFrame(f)};
 /* turen: døren går op, ind i klassen, hen bagved, sætter sig, kigger ned og op, og helt hen til tavlen */
 me.ind=(lyd,cb)=>{if(rolig())return me.saet('tavle'),cb();stop();const [g0,l0]=sted('gang'),[t1,m1]=sted('tavle');
  const K=[[0,g0,l0],[1.5,g0,l0],[3.1,V(5.3,1.62,DZ),V(2,1.5,2.4)],[4.1,V(3.75,1.62,3.12),V(0,1.45,-1.4)],[5.4,V(2.1,1.62,3.02),V(-.6,1.5,-4)],[6.6,V(.6,1.62,2.86),V(-.1,1.6,-4.1)],[7.7,V(.34,1.2,2.2),V(.3,.75,1.1)],[8.7,V(.34,1.2,2.2),V(.36,.74,1.35)],[9.9,V(.34,1.2,2.2),V(0,1.66,-4.1)],[10.7,V(.34,1.2,2.2),V(0,1.7,-4.1)],[13.2,t1,m1]];
  const cat=(a,b,c,d,t)=>{const o=V(0,0,0);['x','y','z'].forEach(k=>{const m0=(c[k]-a[k])/2,m1=(d[k]-b[k])/2,t2=t*t,t3=t2*t;o[k]=(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*c[k]+(t3-t2)*m1});return o};
  const haendt={},en=(k,f)=>{if(!haendt[k]){haendt[k]=1;f()}};const t0=performance.now();const f=now=>{const t=Math.max(0,(now-t0)/1000);en('kl',lyd.klokke);if(t>.95)en('d',lyd.doer);
   dg.rotation.y=1.6*smooth(Math.max(0,Math.min(1,(t-.95)/1.25)));
   let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],k=Math.min(1,(t-a[0])/(b[0]-a[0])),stille=i<1||i>5,q=stille?smooth(k):k;
   if(stille){pos=a[1].clone().lerp(b[1],q);look=a[2].clone().lerp(b[2],q)}else{pos=cat(K[i-1][1],a[1],b[1],K[i+2][1],k);look=cat(K[i-1][2],a[2],b[2],K[i+2][2],k)}
   if(t>1.6&&t<6.5){const g=(t-1.6)*5.6;pos.y+=Math.abs(Math.sin(g))*.035*Math.min(1,(6.5-t)*2);const s=Math.floor(g/Math.PI);en('s'+s,lyd.skridt)}
   if(t>6.9)en('st',lyd.stol);render();if(t<K[K.length-1][0])anim=requestAnimationFrame(f);else{nu='tavle';cb()}};anim=requestAnimationFrame(f)};
 me.tegn=f=>{bx.drawImage(bund,0,0);if(f)f(bx,2100,1100);bt.needsUpdate=true;if(pos)render()};
 size();R.shadowMap.autoUpdate=true;me.tegn();me.saet('gang');
 addEventListener('resize',()=>{size();me.saet(nu);onmove()});me.nu=()=>nu;return me};
/* den grønne tavle med kridtstøv og svampestrøg, brugt både i 3D og som reserve */
self.tavleBund=(c,w,h)=>{const g=c.createRadialGradient(w*.45,h*.4,h*.1,w/2,h/2,w*.62);g.addColorStop(0,'#2f6150');g.addColorStop(1,'#21493c');c.fillStyle=g;c.fillRect(0,0,w,h);let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;c.lineCap='round';for(let i=0;i<46;i++){const x=r()*w,y=r()*h,l=200+r()*420;c.strokeStyle=`rgba(235,245,238,${.008+r()*.02})`;c.lineWidth=40+r()*70;c.beginPath();c.moveTo(x-l/2,y+r()*60);c.quadraticCurveTo(x,y-60+r()*60,x+l/2,y+r()*60);c.stroke()}for(let i=0;i<2600;i++){c.fillStyle=`rgba(255,255,255,${r()*.07})`;c.fillRect(r()*w,r()*h,2,2)}};
