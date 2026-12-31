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
 [[DZ+2.6,3.6],[DZ-2.75,3.8]].forEach(([z,w],s)=>{box(.03,.12,w,'#8b5e34',4.62,1.42,z);box(.36,.05,w,'#b07a45',4.8,.42,z);[-w/2+.2,0,w/2-.2].forEach(d=>box(.3,.4,.05,'#8b5e34',4.79,.2,z+d));const N=9;for(let i=0;i<N;i++){const zz=z-w/2+.22+i*(w-.44)/(N-1);const k=cyl(.012,.012,.09,sm,4.67,1.4,zz);k.rotation.z=Math.PI/2;if((i*7+s*3)%5<3){const m=M(['#2f6fb5','#d8452e','#e8a020','#3b8a4c','#8a4fb5','#2b8a8a'][(i+s*2)%6]);const j=add(jakke,m,4.7,1.36,zz);j.rotation.y=Math.PI/2+(i%2?.06:-.05);j.scale.y=.92+(i%3)*.07}if(i%3===1){[0,.09].forEach(q=>{box(.24,.07,.075,['#26343a','#c43d6b','#5c86c4'][i%2+s],4.83,.04,zz+q)})}}});

 /* kamera */
 const V=(x,y,z)=>new T.Vector3(x,y,z),mid=V(0,BY,-4.12);
 const dist=()=>{const t=Math.tan(C.fov*Math.PI/360);return Math.max((BH+.12)/(2*t),(BW+.12)/(2*t*C.aspect))};
 const sted=n=>n==='gang'?[V(4.6+Math.max(4.05,4.05*1.6/C.aspect),1.56,DZ),V(4.6,1.5,DZ)]:n==='tavle'?[V(0,BY,-4.12+dist()),mid.clone()]:n==='vindue'?[V(-.9,1.6,1.1),V(-4.5,1.72,-.15)]:[V(.34,1.2,2.2),V(0,1.62,-4.1)];
 let pos,look,anim=0,naeste=null;const smooth=x=>x*x*(3-2*x);
 /* stille billeder tegnes altid i fuld skarphed; kun bevægelse skrues ned */
 let skarp=false,flyt=false;const render=still=>{still=!!still;if(still!==skarp){skarp=still;if(trin_)size()}C.position.copy(pos);C.lookAt(look);R.render(S,C)};
 /* langsom computer: skru trinvist ned for opløsning og skygger, så bevægelserne bliver ved med at være flydende */
 let trin_=0,maal=[],forrige=0;const tempo=graense=>{const t=performance.now(),d=t-forrige;forrige=t;if(d>1500||trin_>2)return;maal.push(d);if(maal.length<24&&(maal.length<4||maal.reduce((a,b)=>a+b,0)<1500))return;const m=[...maal].sort((a,b)=>a-b)[maal.length>>1];maal=[];if(m>graense){trin_++;if(trin_===2){sun.castShadow=false;S.traverse(o=>{if(o.material)o.material.needsUpdate=true})}size()}};
 const size=()=>{const w=innerWidth,h=innerHeight;R.setPixelRatio(Math.min(devicePixelRatio||1,w*h>2.2e6?1:1.5)*[1,.8,.7,.5][skarp?0:trin_]);R.setSize(w,h,false);C.aspect=w/h;C.updateProjectionMatrix()};
 const rolig=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
 let nu='gang';const me={};
 /* ---------- eleverne: én figur pr. deltager. Kigger mod lokal +z. Led: hofte, knæ, skulder ---------- */
 const EL=new Map(),GUL=new T.Vector3(),has=s=>{let h=7;for(const c of s)h=(h*31+c.charCodeAt(0))>>>0;return h},vf=(a,h)=>a[h%a.length];
 const kug=new T.SphereGeometry(1,20,14),kap=(r,l,m,p,y)=>{const o=new T.Mesh(new T.CylinderGeometry(r,r*.86,l,10),m);o.position.y=y;o.castShadow=true;p.add(o);return o},kl=(r,m,p,x,y,z,sx=1,sy=1,sz=1)=>{const o=new T.Mesh(kug,m);o.scale.set(r*sx,r*sy,r*sz);o.position.set(x,y,z);o.castShadow=true;p.add(o);return o},led=(p,x,y,z)=>{const g=new T.Group();g.position.set(x,y,z);p.add(g);return g};
 const skilt=n=>{const c=document.createElement('canvas');c.width=512;c.height=112;const x=c.getContext('2d');let s=66;do{x.font=`700 ${s}px Andika,sans-serif`;s-=3}while(x.measureText(n).width>470&&s>24);const w=Math.min(508,x.measureText(n).width+42),l=(512-w)/2;x.fillStyle='#fffdf4';x.fillRect(l,4,w,104);x.fillStyle='#e0662b';x.fillRect(l,4,w,13);x.fillStyle='#1d2b66';x.textAlign='center';x.textBaseline='middle';x.fillText(n,256,66);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;const o=new T.Sprite(new T.SpriteMaterial({map:t,transparent:true,toneMapped:false}));o.scale.set(.6,.131,1);return o};
 const lavElev=(id,navn,nr)=>{const h=has(id+navn),g=new T.Group(),hud=M(vf(['#f3c9a5','#e8b48c','#f7d7bd','#b97a50','#8a5534'],h>>>3)),haar=M(vf(['#3a2418','#6b4226','#c98f3f','#e2bb62','#a4431f','#1d1a1c'],nr*5+(h>>>5)%2)),tr=M(vf(['#2f6fb5','#d8452e','#e8a020','#3b8a4c','#8a4fb5','#2b8a8a','#d9578b','#f0f0ea'],nr*3+2)),bu=M(vf(['#2b3a5a','#4a4f57','#6d4a2c','#5a3550'],h>>>11)),sko=M(vf(['#f4f4f0','#c43d3d','#26343a'],h>>>13)),moerk=M('#241a16',{roughness:.4});
  const krop=led(g,0,.6,0);kap(.125,.4,tr,krop,.21).scale.set(1.12,1,.86);kl(.115,tr,krop,0,.4,0,1.2,.5,.85);kl(.12,bu,krop,0,.02,0,1.1,.6,.85);
  const hov=led(krop,0,.45,0);kap(.045,.07,hud,hov,.01);kl(.15,hud,hov,0,.17,0,.95,1.05,.95);[-1,1].forEach(s=>{kl(.02,moerk,hov,s*.053,.185,.131,1,1.3,.6);kl(.03,hud,hov,s*.142,.16,0,.5,1,.8)});kl(.022,hud,hov,0,.15,.146);const mu=new T.Mesh(new T.TorusGeometry(.04,.0075,6,12,Math.PI),M('#9c3b34'));mu.position.set(0,.115,.133);mu.rotation.z=Math.PI;hov.add(mu);
  const st=(nr*2+(h>>>9)%2)%5,top=new T.Mesh(new T.SphereGeometry(.163,20,12,0,6.3,0,1.45),haar);top.position.set(0,.185,-.014);top.rotation.x=-.3;top.castShadow=true;hov.add(top);
  if(st===1){kl(.15,haar,hov,0,.09,-.075,1.02,1.35,.55);[-1,1].forEach(s=>kl(.05,haar,hov,s*.135,.08,.01,.7,2,1))}else if(st===2){kl(.065,haar,hov,0,.24,-.19);kl(.05,haar,hov,0,.13,-.22,.8,1.9,.8)}else if(st===3){const k=M(vf(['#d8452e','#2f6fb5','#3b8a4c'],h>>>15)),o=new T.Mesh(new T.SphereGeometry(.17,20,10,0,6.3,0,1.4),k);o.position.set(0,.2,-.005);hov.add(o);const s=new T.Mesh(new T.CylinderGeometry(.12,.12,.014,18,1,false,-1.3,2.6),k);s.position.set(0,.225,.1);s.rotation.x=.12;hov.add(s)}else if(st===4)[-1,1].forEach(s=>{kl(.055,haar,hov,s*.165,.16,-.02);kl(.04,haar,hov,s*.19,.07,-.02,.8,1.7,.8)});
  if(h>>>4&1){const r=new T.Mesh(new T.BoxGeometry(.24,.3,.12),M(vf(['#c43d6b','#474d9e','#e8a020','#2b8a8a'],h>>>17)));r.position.set(0,.23,-.165);r.castShadow=true;krop.add(r)}
  const arm=[-1,1].map(s=>{const a=led(krop,s*.165,.39,0);a.rotation.z=s*.09;kap(.04,.19,tr,a,-.09);const u=led(a,0,-.18,0);kap(.033,.17,hud,u,-.08);kl(.042,hud,u,0,-.18,0);return [a,u]});
  const ben=[-1,1].map(s=>{const a=led(krop,s*.07,0,0);kap(.058,.29,bu,a,-.145);const u=led(a,0,-.29,0);kap(.05,.27,bu,u,-.135);kl(.055,sko,u,0,-.285,.03,.95,.6,1.7);return [a,u]});
  const sk=skilt(navn);g.add(sk);const str=.84+(h%13)/90;g.scale.setScalar(str);S.add(g);return {id,navn,g,krop,hov,arm,ben,sk,h,fase:h%628/100,pos:V2(0,0),ret:0,p:{...POSE.staa}}};
 const V2=(x,z)=>({x,z});
 /* h = hoftehøjde, l = lår, k = knæ, s = spredte ben, a = arme, u = underarme */
 const POSE={staa:{h:.6,l:0,k:0,s:0,a:0,u:-.15},baenk:{h:.5,l:-1.5,k:1.45,s:.06,a:-.45,u:-.55},gulv:{h:.12,l:-1.32,k:2.1,s:.62,a:-.62,u:-.5},stol:{h:.52,l:-1.5,k:1.45,s:.05,a:-.85,u:-.75}};
 const stil=(e,t,gang=0)=>{const p=e.p,w=t*10.5+e.fase,sv=Math.sin(w)*gang,ro_=1-gang,aa=Math.sin(t*1.7+e.fase);e.g.position.set(e.pos.x,0,e.pos.z);e.g.rotation.y=e.ret;e.krop.position.y=p.h+Math.abs(Math.cos(w))*.035*gang+aa*.004*ro_;e.krop.rotation.x=.07*gang;e.krop.rotation.z=Math.sin(t*.9+e.fase*2)*.018*ro_;
  e.ben.forEach(([a,u],i)=>{const s=i?1:-1;a.rotation.x=p.l+s*sv*.62+(p.l<-1.4&&p.h>.45?0:0);a.rotation.z=s*p.s;u.rotation.x=p.k+Math.max(0,-s*sv)*.9+(p.k>1&&p.h>.45?Math.sin(t*2.1+e.fase+i*2)*.16*ro_:0);u.rotation.z=-s*p.s*1.5});
  e.arm.forEach(([a,u],i)=>{const s=i?1:-1,v=i&&e.vink>t?1:0;a.rotation.x=v?-2.75:p.a-s*sv*.6+aa*.03;a.rotation.z=v?s*.25+Math.sin(t*13)*.28:s*.09;u.rotation.x=v?-.2:p.u-gang*.5});
  e.hov.rotation.y=Math.sin(t*.55+e.fase*3)*.42*ro_;e.hov.rotation.x=Math.sin(t*.8+e.fase)*.05;e.sk.position.y=(p.h+.93+(e.op||0));e.sk.visible=e.skiltPaa!==false};
 const DØR=3.2,PL=[[5.15,4.12,'staa',1.35],[4.86,1.82,'baenk',1.57],[4.86,4.66,'baenk',1.6],[5.15,2.3,'staa',1.8],[5.2,5.18,'staa',1.4],[4.86,1.28,'baenk',1.5],[4.86,5.72,'baenk',1.65],[4.86,.74,'baenk',1.45],[5.6,4.4,'gulv',1.75],[5.6,1.98,'gulv',1.4],[5.6,4.94,'gulv',1.6],[5.6,1.44,'gulv',1.55],[5.6,5.46,'gulv',1.85],[5.6,.92,'gulv',1.3]];
 /* pladser i klassen: [kolonne, række, side]. Min egen plads er kolonne 1, række 2, højre side */
 const SAEDE=[[1,1,-1],[1,0,1],[2,1,-1],[0,1,1],[1,0,-1],[0,0,1],[2,0,-1],[1,2,-1],[1,1,1],[0,1,-1],[2,0,1],[0,0,-1],[2,1,1],[0,2,1],[2,2,-1],[0,2,-1],[2,2,1]].map(([k,r,s])=>{const X=[-2.75,0,2.55][k],z=[-1,.25,1.5][r]+.52,g=s<0?[-3.78,-1.38,1.28][k]:[-1.38,1.28,3.62][k];return {x:X+s*.34,z,gang:g,l:Math.abs(3.6-g)+(2.95-z)}});
 const mix=(a,b,k)=>{const o={};for(const n in a)o[n]=a[n]+(b[n]-a[n])*k;return o},drej=(a,b,k)=>{let d=(b-a)%(2*Math.PI);if(d>Math.PI)d-=2*Math.PI;if(d<-Math.PI)d+=2*Math.PI;return a+d*k};
 const iKoe=e=>{const [x,z,p,r]=PL[e.nr];e.pos=V2(x,z);e.ret=r;e.p={...POSE[p]};e.tur=null;e.skiltPaa=true;e.op=p==='gulv'?.02:e.nr%4===2?.06:0},iKlasse=e=>{const s=e.saede;e.pos=V2(s.x,s.z);e.ret=Math.PI;e.p={...POSE.stol};e.tur=null;e.skiltPaa=false};
 /* en tur: rejs dig, gå ad punkterne, og sæt dig. t0 = starttid i sekunder */
 const tur=(e,t0,pk,slut,ret,v)=>{const P=[{...e.pos},...pk.map(([x,z])=>V2(x,z))],L=[0];for(let i=1;i<P.length;i++)L.push(L[i-1]+Math.hypot(P[i].x-P[i-1].x,P[i].z-P[i-1].z));e.tur={t0,P,L,fra:{...e.p},slut,ret,v,op:e.p.h<.55?.32:0}};
 const gaa=(e,t)=>{const u=e.tur;if(!u)return stil(e,t);const k=t-u.t0;if(k<0)return stil(e,t);if(k<u.op){e.p=mix(u.fra,POSE.staa,smooth(k/u.op));return stil(e,t)}const len=u.L[u.L.length-1],s=(k-u.op)*u.v;
  if(s<len){let i=1;while(u.L[i]<s)i++;const f=(s-u.L[i-1])/((u.L[i]-u.L[i-1])||1),a=u.P[i-1],b=u.P[i];e.pos=V2(a.x+(b.x-a.x)*f,a.z+(b.z-a.z)*f);if(Math.hypot(b.x-a.x,b.z-a.z)>.02)e.ret=drej(e.ret,Math.atan2(b.x-a.x,b.z-a.z),.22);e.p=mix(e.p,POSE.staa,.3);if(e.pos.x<4.5&&u.ind)e.skiltPaa=false;return stil(e,t,Math.min(1,s*3,(len-s)*4+.15))}
  const q=Math.min(1,(k-u.op-len/u.v)/.38);e.pos={...u.P[u.P.length-1]};e.ret=drej(e.ret,u.ret,q<1?.25:1);e.p=mix(POSE.staa,POSE[u.slut],smooth(q));stil(e,t);if(q>=1&&Math.abs(Math.sin((e.ret-u.ret)/2))<.01)e.tur=null};
 const nu_=()=>performance.now()/1000;let loop=0,sidst=0;
 const liv=()=>{cancelAnimationFrame(loop);if(rolig())return;const f=()=>{if(nu!=='gang'||iTur)return;loop=requestAnimationFrame(f);const t=nu_();if(t-sidst<.03)return;sidst=t;EL.forEach(e=>gaa(e,t));render();tempo(62)};loop=requestAnimationFrame(f)};
 let iTur=false,foerst=true;
 const stilOp=()=>{EL.forEach(e=>{if(e.nr<PL.length)nu==='gang'?iKoe(e):iKlasse(e);e.vink=0;stil(e,nu_())})};
 /* liste = [[id, navn], ...]. Giver tilbage, hvem der ikke er plads til at vise */
 me.elever=liste=>{const vil=new Map(liste);let nyt=false;EL.forEach((e,id)=>{if(vil.get(id)!==e.navn){S.remove(e.g);e.vaek=vil.has(id);if(!e.vaek)EL.delete(id);nyt=true}});
  liste.forEach(([id,navn])=>{const g=EL.get(id);if(g&&g.navn===navn)return;const brugt=new Set([...EL.values()].filter(e=>e.id!==id).map(e=>e.nr));let nr=g?g.nr:0;if(!g)while(brugt.has(nr))nr++;if(nr>=PL.length)return;const e=lavElev(id,navn,nr);e.nr=nr;e.saede=SAEDE[nr];EL.set(id,e);nyt=true;const t=nu_();
   if(nu==='gang'&&!iTur){iKoe(e);if(!g&&!foerst&&!rolig()){const [x,z,p,r]=PL[nr],v=z>DØR,ud=v?7.4:-1.1,gx=x<5.5?Math.max(x+.5,5.55):x+.55;e.pos=V2(gx,ud);e.p={...POSE.staa};e.ret=v?Math.PI:0;tur(e,t,[[gx,z],[x,z]],p,r,2.1);e.vink=t+Math.abs(ud-z)/2.1+1.9;stil(e,t)}else stil(e,t)}else{iKlasse(e);stil(e,t)}});
  foerst=false;if(nyt&&!iTur){if(nu==='gang'&&!rolig())liv();else render(nu!=='gang'&&!flyt)}return liste.filter(([id])=>!EL.has(id)).map(x=>x[1])};
 /* alle går ind i klassen. Giver tilbage, hvor længe kameraet skal vente */
 const gaaInd=t0=>{const L=[...EL.values()];if(!L.length)return 0;const mel=Math.min(.45,3.8/L.length),S_=[...L].map(e=>e.saede).sort((a,b)=>b.l-a.l);L.sort((a,b)=>Math.hypot(a.pos.x-4.6,a.pos.z-DØR)-Math.hypot(b.pos.x-4.6,b.pos.z-DØR)).forEach((e,i)=>{e.saede=S_[i];if(e.tur)iKoe(e);const s=e.saede,x=e.pos.x,z=e.pos.z,ryk=(i%3-1)*.1;tur(e,t0+1.45+i*mel,[...(x<5.5?[[5.45,z]]:[]),[5.5,DØR+(z>DØR?.25:-.25)],[4.75,DØR],[4.1,DØR-.06],[3.6,2.98+ryk],[s.gang,2.95+ryk],[s.gang,s.z],[s.x,s.z]],'stol',Math.PI,2.9);e.tur.ind=true;e.vink=0});return .75+L.length*mel};
 me.rect=()=>{const [p,l]=sted('tavle'),c=C.clone();c.position.copy(p);c.lookAt(l);c.updateMatrixWorld();const a=V(-BW/2,BY+BH/2,-4.12).project(c),b=V(BW/2,BY-BH/2,-4.12).project(c),W=innerWidth,H=innerHeight;return {l:(a.x+1)/2*W,t:(1-a.y)/2*H,w:(b.x-a.x)/2*W,h:(a.y-b.y)/2*H}};
 const stop=()=>{cancelAnimationFrame(anim);naeste=null;iTur=false};
 me.saet=n=>{stop();flyt=false;nu=n;[pos,look]=sted(n);dg.rotation.y=n==='gang'?0:1.6;stilOp();render(n!=='gang');if(n==='gang')liv()};
 me.til=(n,ms,cb)=>{if(rolig()||document.hidden)return me.saet(n),cb&&cb();stop();const a=pos.clone(),b=look.clone(),[p,l]=sted(n);nu=n;flyt=true;dg.rotation.y=1.6;stilOp();const t0=performance.now();const f=t=>{const k=Math.max(0,Math.min(1,(t-t0)/ms)),e=smooth(k);pos.lerpVectors(a,p,e);look.lerpVectors(b,l,e);flyt=k<1;render(!flyt);if(k<1)anim=requestAnimationFrame(f);else cb&&cb()};anim=requestAnimationFrame(f)};
 /* turen: døren går op, ind i klassen, hen bagved, sætter sig, kigger ned og op, og helt hen til tavlen */
 me.ind=(lyd,cb)=>{if(rolig())return me.saet('tavle'),cb();stop();nu='gang';iTur=true;cancelAnimationFrame(loop);const vent=gaaInd(nu_());const [g0,l0]=sted('gang'),[t1,m1]=sted('tavle');
  const K=[[0,g0,l0],[1.5,g0,l0],[3.1,V(5.3,1.62,DZ),V(2,1.5,2.4)],[4.1,V(3.75,1.62,3.12),V(0,1.45,-1.4)],[5.4,V(2.1,1.62,3.02),V(-.6,1.5,-4)],[6.6,V(.6,1.62,2.86),V(-.1,1.6,-4.1)],[7.7,V(.34,1.2,2.2),V(.3,.75,1.1)],[8.7,V(.34,1.2,2.2),V(.36,.74,1.35)],[9.9,V(.34,1.2,2.2),V(0,1.66,-4.1)],[10.7,V(.34,1.2,2.2),V(0,1.7,-4.1)],[13.2,t1,m1]].map((k,i)=>i?[k[0]+vent,k[1],k[2]]:k);
  const cat=(a,b,c,d,t)=>{const o=V(0,0,0);['x','y','z'].forEach(k=>{const m0=(c[k]-a[k])/2,m1=(d[k]-b[k])/2,t2=t*t,t3=t2*t;o[k]=(2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*c[k]+(t3-t2)*m1});return o};
  const haendt={},en=(k,f)=>{if(!haendt[k]){haendt[k]=1;f()}};const t0=performance.now();const f=now=>{const t=Math.max(0,(now-t0)/1000),tk=t-vent,tn=nu_();tempo(40);EL.forEach(e=>gaa(e,tn));en('kl',lyd.klokke);if(vent&&t>1.6&&t<vent+2.5)en('e'+Math.floor(t*4.5),lyd.skridt);if(t>.95)en('d',lyd.doer);
   dg.rotation.y=1.6*smooth(Math.max(0,Math.min(1,(t-.95)/1.25)));
   let i=0;while(i<K.length-2&&t>=K[i+1][0])i++;const a=K[i],b=K[i+1],k=Math.min(1,(t-a[0])/(b[0]-a[0])),stille=i<1||i>5,q=stille?smooth(k):k;
   if(stille){pos=a[1].clone().lerp(b[1],q);look=a[2].clone().lerp(b[2],q)}else{pos=cat(K[i-1][1],a[1],b[1],K[i+2][1],k);look=cat(K[i-1][2],a[2],b[2],K[i+2][2],k)}
   if(tk>1.6&&tk<6.5){const g=(tk-1.6)*5.6;pos.y+=Math.abs(Math.sin(g))*.035*Math.min(1,(6.5-tk)*2);const s=Math.floor(g/Math.PI);en('s'+s,lyd.skridt)}
   if(tk>6.9)en('st',lyd.stol);render();if(t<K[K.length-1][0])anim=requestAnimationFrame(f);else{nu='tavle';iTur=false;stilOp();render(true);cb()}};anim=requestAnimationFrame(f)};
 me.tegn=f=>{bx.drawImage(bund,0,0);if(f)f(bx,2100,1100);bt.needsUpdate=true;if(pos)render(nu!=='gang'&&!iTur&&!flyt)};
 size();R.shadowMap.autoUpdate=true;me.tegn();me.saet('gang');
 addEventListener('resize',()=>{size();me.saet(nu);onmove()});me.nu=()=>nu;me.trin=()=>trin_;return me};
/* den grønne tavle med kridtstøv og svampestrøg, brugt både i 3D og som reserve */
self.tavleBund=(c,w,h)=>{const g=c.createRadialGradient(w*.45,h*.4,h*.1,w/2,h/2,w*.62);g.addColorStop(0,'#2f6150');g.addColorStop(1,'#21493c');c.fillStyle=g;c.fillRect(0,0,w,h);let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;c.lineCap='round';for(let i=0;i<46;i++){const x=r()*w,y=r()*h,l=200+r()*420;c.strokeStyle=`rgba(235,245,238,${.008+r()*.02})`;c.lineWidth=40+r()*70;c.beginPath();c.moveTo(x-l/2,y+r()*60);c.quadraticCurveTo(x,y-60+r()*60,x+l/2,y+r()*60);c.stroke()}for(let i=0;i<2600;i++){c.fillStyle=`rgba(255,255,255,${r()*.07})`;c.fillRect(r()*w,r()*h,2,2)}};
