const{useRef,useEffect,useState}=React,h=React.createElement;
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true,limitCallbacks:true});
const NV=navigator,mob=matchMedia('(max-width:900px),(pointer:coarse)').matches,low=mob&&((NV.deviceMemory||4)<=3||(NV.hardwareConcurrency||4)<=4||/Android [4-8]\b/.test(NV.userAgent)),Q={mob,low,dpr:low?1:mob?1.5:2,sg:low?20:mob?28:40};
document.documentElement.classList.toggle('low',low);
const S={op:1,bz:0,b:0,fz:0,ox:0,fo:0,ex:0,lab:0,side:0,heat:0,steam:.5,camZ:7.6,camY:2.4,lookY:1.4,posY:0,rot:-.45,intro:0,px:0,py:0,sx:0,sy:0};
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),sm=t=>t*t*(3-2*t);
// [деталь, название, пояснение, точка привязки, правая колонка]
const LB=[['lid','Крышка','держит тепло',[0,.1,0],1],['upper','Верхняя камера','сюда поднимается кофе',[0,.8,0],0],['gasket','Прокладка','герметизирует стык',[.64,0,0],1],['filter','Фильтр','не пускает гущу',[-.62,0,0],0],['basket','Воронка','с молотым кофе',[.4,-.15,0],1],['valve','Клапан','сбросит лишнее давление',[.8,.7,0],0],['base','Нижняя камера','здесь греется вода',[.5,.7,0],1]];
const PR=[['Нагрев','Вода в нижней камере нагревается, над ней копится пар. Давление растёт примерно до 1–1,5 бар.'],['Подъём','Пар давит на поверхность воды и выталкивает её вверх по трубке воронки — другого пути у неё нет.'],['Экстракция','Горячая вода проходит сквозь молотый кофе и фильтр, забирая аромат, кислинку и масла.'],['Готово','Напиток собирается в верхней камере. Когда вода закончится, раздастся шипение — пора снимать с огня.']];
const DR=[
['Moka Coffee','Крепкий концентрат прямо из гейзера','50–60 мл',[['Кофе',1,'#3a1d0e']],'Плотный вкус с карамельной горчинкой. Подавайте сразу в прогретой чашке и пробуйте без сахара.',['Горячий','1 порция']],
['Американо','Мягче и длиннее','1 : 2–3',[['Горячая вода',2,'#9a6a45'],['Кофе',1,'#3a1d0e']],'Сначала горячая вода, затем кофе из мока: так сохраняются аромат и верхний слой.',['Горячий','200 мл']],
['Капучино','Три равные части','1 : 1 : 1',[['Пена',1,'#f2e6d3'],['Молоко',1,'#d2b085'],['Кофе',1,'#3a1d0e']],'Взбейте молоко в плотную пену и влейте в кофе тонкой струёй. Сверху — шапка из пены.',['Горячий','150–180 мл']],
['Латте','Много молока, мало пены','1 : 3',[['Пена',.4,'#f2e6d3'],['Молоко',3,'#dcbf96'],['Кофе',1,'#3a1d0e']],'Нежный и сливочный. Влейте горячее молоко в высокий стакан и добавьте кофе по стенке.',['Горячий','250 мл']],
['Моккачино','Кофе с шоколадом','4 слоя',[['Сливки',.6,'#fff4e4'],['Молоко',1,'#d6b88e'],['Шоколад',1,'#5a2f1b'],['Кофе',1,'#2c150a']],'Растопите шоколад с молоком, влейте кофе и украсьте взбитыми сливками.',['Горячий','200 мл']],
['Айс-кофе','Свежесть в жару','1 : 2 + лёд',[['Лёд',1.4,'rgba(165,210,255,.4)'],['Молоко',1.6,'#d2b085'],['Кофе',1,'#3a1d0e']],'Остудите кофе, налейте в стакан со льдом, добавьте холодное молоко или воду.',['Холодный','250 мл']]];
const ST=[['Налейте воду','Нижняя камера — до отметки клапана, не выше. Горячая вода сократит время нагрева и не пережарит кофе.'],['Заполните воронку','Средний помол, чуть мельче, чем для фильтра. Засыпьте вровень с краем, не утрамбовывайте.'],['Соберите кофеварку','Проверьте прокладку и фильтр, плотно закрутите верхнюю камеру. Без лишнего усилия.'],['Поставьте на огонь','Средний нагрев, крышка открыта, ручка вне пламени. Чем мягче огонь, тем чище вкус.'],['Следите за звуком','Когда кофе пошёл светлой струйкой и появилось шипение — снимайте с огня.'],['Остудите и подавайте','Подержите основание под холодной водой, чтобы остановить экстракцию. Перемешайте и разлейте.']];

const SEL={i:0,f:[]};try{SEL.i=Math.min(5,Math.max(0,(+localStorage.getItem('moka-drink')||0)|0))}catch(e){}
const setSel=i=>{SEL.i=i;try{localStorage.setItem('moka-drink',i)}catch(e){}SEL.f.forEach(f=>f(i))},BR={f:null,st:-1,fin:0},bst=b=>[b<.14?0:b<.3?1:b<.46?2:b<.62?3:b<.78?4:5,0];
const PN=['Moka Coffee','Americano','Cappuccino','Latte','Mocha','Iced Coffee'],TS=[[5,0,5,0],[3,0,3,0],[3,2,3,3],[2,3,2,5],[3,5,3,4],[3,2,3,3]];
const IG=[['Молотый кофе 15 г','Вода 150 мл'],['Кофе из мока 60 мл','Горячая вода 120–180 мл'],['Кофе из мока 50 мл','Молоко 100 мл','Молочная пена 100 мл'],['Кофе из мока 50 мл','Молоко 150–200 мл','Пена 1 см'],['Кофе из мока 50 мл','Шоколад 20 г','Молоко 120 мл','Взбитые сливки'],['Кофе из мока 60 мл','Лёд 5–6 кубиков','Холодное молоко 100 мл']];
const FT=['Насыщенный чёрный кофе наливается в маленькую чашку.','Кофе разбавляется горячей водой из чайника.','Горячее молоко вспенивается, сверху образуется плотная пена.','Молоко мягко смешивается с кофе, получаются красивые слои.','В кофе добавляются шоколад и молоко, сверху — сливки.','Сначала в стакан падает лёд, затем наливаются кофе и холодное молоко.'];
const BS=[['Вода','Налейте воду в нижнюю камеру до клапана: для трёх порций около 150 мл. Горячая вода сократит время нагрева.'],['Кофе','Засыпайте молотый кофе в воронку вровень с краем. Помол средний, как мелкая соль, без утрамбовки.'],['Сборка','Установите воронку, фильтр и прокладку, плотно закрутите верхнюю камеру.'],['Нагрев','Средний огонь, крышка открыта. Вода закипает, появляются пузырьки и пар.'],['Приготовление','Давление проталкивает воду сквозь кофе. Напиток поднимается по трубке и заполняет верхнюю камеру.'],['Готовый напиток','Снимите кофеварку с огня и наливайте.']];
const L=(p,s=8)=>new THREE.LatheGeometry(p.map(a=>new THREE.Vector2(a[0],a[1])),s);
async function scene(cv){
 const T=THREE,y=()=>new Promise(r=>setTimeout(r,30)),pg=p=>{const u=document.getElementById('lp');u&&(u.style.transform='scaleX('+p+')')},R=new T.WebGLRenderer({canvas:cv,antialias:!Q.low,alpha:true,stencil:false,powerPreference:Q.low?'low-power':'high-performance',precision:Q.low?'mediump':'highp'});
 R.toneMapping=T.ACESFilmicToneMapping;R.outputEncoding=T.sRGBEncoding;let dp=Math.min(devicePixelRatio,Q.dpr);R.setPixelRatio(dp);pg(.3);await y();
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,100),es=new T.Scene();
 // студийное окружение: софтбоксы для бликов на металле
 es.add(new T.Mesh(new T.SphereGeometry(30,16,12),new T.MeshBasicMaterial({color:0x0a0a0c,side:T.BackSide})));
 [[0,9,.5,9,9,5,0xfff0dc],[-8,2,2,2,11,9,0xdde8ff],[8,2,1,1.6,11,7,0xffc48a],[0,3,-9,12,2,6,0xffffff],[0,0,9,9,3,1.6,0xffffff]].forEach(a=>{const m=new T.Mesh(new T.PlaneGeometry(a[3],a[4]),new T.MeshBasicMaterial({color:new T.Color(a[6]).multiplyScalar(a[5]),side:T.DoubleSide}));m.position.set(a[0],a[1],a[2]);m.lookAt(0,0,0);es.add(m)});
 const pm=new T.PMREMGenerator(R);sc.environment=pm.fromScene(es,.03).texture;pm.dispose();es.traverse(o=>{o.geometry&&o.geometry.dispose();o.material&&o.material.dispose()});pg(.55);await y();
 const key=new T.DirectionalLight(0xfff1de,.8);key.position.set(3,6,5);sc.add(key);
 const heat=Q.low?{intensity:0}:new T.PointLight(0xff7a2e,0,14);if(!Q.low){heat.position.set(0,.3,2.2);sc.add(heat)}
 const root=new T.Group(),P={};sc.add(root);const potW=new T.Group();root.add(potW);const potG=new T.Group();potW.add(potG);
 const M=(g,m,y=0)=>{const o=new T.Mesh(g,m);o.rotation.y=y;return o},at=(o,x,y,z)=>(o.position.set(x,y,z),o);
 const part=(k,y,ex,win,s=0)=>{const g=new T.Group();g.position.y=y;potG.add(g);return P[k]={g,y,ex,win,s}};
 const al=new T.MeshStandardMaterial({color:0xe8eaee,metalness:1,roughness:.2,flatShading:true,side:T.DoubleSide}),as=al.clone();as.flatShading=false;{const bc=document.createElement('canvas');bc.width=256;bc.height=4;const bx=bc.getContext('2d');for(let i=0;i<256;i++){const g=(215+(((Math.sin(i*12.9898)*43758.5453)%1+1)%1)*40)|0;bx.fillStyle='rgb('+g+','+g+','+g+')';bx.fillRect(i,0,1,4)}const rm=new T.CanvasTexture(bc);rm.wrapS=rm.wrapT=T.RepeatWrapping;al.roughnessMap=as.roughnessMap=rm}
 const bk=(Q.low?new T.MeshStandardMaterial({color:0x0b0b0c,roughness:.35,metalness:.2}):new T.MeshPhysicalMaterial({color:0x0b0b0c,roughness:.4,clearcoat:1,clearcoatRoughness:.3})),rb=new T.MeshStandardMaterial({color:0x1a1a1c,roughness:.7}),br=new T.MeshStandardMaterial({color:0xd4a85a,metalness:1,roughness:.28}),O=Math.PI/8;
 let p=part('base',0,[0,-.7],[.84,1]);
 p.g.add(M(L([[0,0],[.93,0],[.96,.05],[.72,1.3],[.66,1.3],[.9,.12],[0,.12]]),al,O),M(L([[0,.7],[.78,.7]]),new T.MeshStandardMaterial({color:0x8fcfff,transparent:true,opacity:.6,roughness:.05,side:T.DoubleSide}),O));
 p=part('valve',0,[1.5,-.7],[.84,1]);const v0=M(new T.CylinderGeometry(.075,.075,.26,6),br);v0.rotation.z=Math.PI/2;p.g.add(at(v0,.82,.7,0));
 p=part('basket',1.3,[0,.5],[.66,.8],.5);
 p.g.add(M(L([[.7,.02],[.7,0],[.56,-.3],[.1,-.34],[.1,-.95],[.06,-.95],[.06,-.4],[.52,-.26],[.67,.02]],Q.sg),as),at(M(new T.CylinderGeometry(.66,.5,.28,Q.sg),new T.MeshStandardMaterial({color:0x2a160c,roughness:1})),0,-.13,0));
 const dc=document.createElement('canvas');dc.width=dc.height=64;const c2=dc.getContext('2d');c2.fillStyle='#ddd';c2.fillRect(0,0,64,64);c2.fillStyle='#222';
 for(let i=0;i<4;i++)for(let j=0;j<4;j++){c2.beginPath();c2.arc(8+i*16,8+j*16,3,0,7);c2.fill()}
 const dt=new T.CanvasTexture(dc);dt.wrapS=dt.wrapT=T.RepeatWrapping;dt.repeat.set(5,5);
 p=part('filter',1.3,[0,.9],[.52,.62],-.6);p.g.add(M(new T.CylinderGeometry(.64,.64,.015,Q.sg),new T.MeshStandardMaterial({color:0xffffff,map:dt,metalness:1,roughness:.3})));
 p=part('gasket',1.34,[0,1.3],[.38,.48],.5);const tq=M(new T.TorusGeometry(.64,.045,6,Q.sg),rb);tq.rotation.x=Math.PI/2;p.g.add(tq);
 p=part('upper',1.3,[0,1.7],[.14,.34]);
 const sp=at(M(new T.ConeGeometry(.16,.42,4),al),-.98,1.48,0);sp.rotation.z=Math.PI/2;sp.scale.z=.7;
 const hd=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[.88,1.28],[1.3,1.34],[1.62,1.2],[1.68,.8],[1.5,.38]].map(a=>new T.Vector3(a[0],a[1],0))),Q.low?16:28,.09,Q.low?6:8),bk);
 p.g.add(M(L([[.62,0],[.7,0],[.97,1.5],[.92,1.5],[.66,.06]]),al,O),at(M(new T.CylinderGeometry(.09,.09,1.4,Q.low?8:12),as),0,.7,0),sp,hd,at(M(new T.BoxGeometry(.3,.2,.16),al),.93,1.28,0));
 p=part('lid',2.8,[0,2.4],[0,.12]);const lp=new T.Group();lp.position.x=.85;p.g.add(lp);p.lp=lp;
 lp.add(at(M(L([[0,.13],[.35,.12],[.93,.02],[.96,0],[.9,-.02],[0,-.02]]),al,O),-.85,0,0),at(M(L([[0,0],[.07,0],[.06,.1],[.1,.2],[.07,.3],[0,.33]],Q.low?10:16),bk),-.85,.1,0));
 const rg=st=>{const c=document.createElement('canvas');c.width=c.height=128;const x=c.getContext('2d'),g=x.createRadialGradient(64,64,0,64,64,64);st.forEach(s=>g.addColorStop(s[0],s[1]));x.fillStyle=g;x.fillRect(0,0,128,128);return new T.CanvasTexture(c)};
 const pool=new T.Mesh(new T.PlaneGeometry(7,7),new T.MeshBasicMaterial({map:rg([[0,'rgba(255,170,100,.45)'],[.45,'rgba(255,140,70,.1)'],[1,'rgba(0,0,0,0)']]),transparent:true,depthWrite:false,blending:T.AdditiveBlending}));pool.rotation.x=-Math.PI/2;root.add(pool);
 const N=Q.low?14:Q.mob?24:40,pa=new Float32Array(N*3),aa=new Float32Array(N*2),gm=new T.BufferGeometry();gm.setAttribute('position',new T.BufferAttribute(pa,3));gm.setAttribute('a',new T.BufferAttribute(aa,2));
 const um={uS:{value:600}},stm=new T.ShaderMaterial({uniforms:um,transparent:true,depthWrite:false,vertexShader:'attribute vec2 a;varying float v;uniform float uS;void main(){vec4 m=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*m;gl_PointSize=a.x*uS/-m.z;v=a.y;}',fragmentShader:'varying float v;void main(){float d=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(1.,1.,1.,d*v);}'}),pts=new T.Points(gm,stm);pts.frustumCulled=false;potG.add(pts);
 const SM=[...Array(N)].map((_,i)=>({k:i/N,d:Math.random()*6.28}));pg(.8);await y();
 // ===== приготовление: объекты общей сцены =====
 R.localClippingEnabled=true;
 const WY=y=>root.position.y+root.scale.y*y,hs=(a,b)=>sm(cl((S.b-a)/(b-a))),hh=(i,s)=>{const x=Math.sin(i*12.9898+s*78.233)*43758.5453;return x-Math.floor(x)};
 const mkPts=(n,c)=>{const pa=new Float32Array(n*3),aa=new Float32Array(n*2),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pa,3));g.setAttribute('a',new T.BufferAttribute(aa,2));const o=new T.Points(g,new T.ShaderMaterial({uniforms:{uS:um.uS,c:{value:new T.Color(c)}},transparent:true,depthWrite:false,vertexShader:stm.vertexShader,fragmentShader:'varying float v;uniform vec3 c;void main(){float d=smoothstep(.5,0.,length(gl_PointCoord-.5));gl_FragColor=vec4(c,d*v);}'}));o.frustumCulled=false;o.visible=false;return{o,pa,aa,g,n}};
 const liq=(geo,c,par,op,two,sg)=>{const tp=new T.Plane(new T.Vector3(0,-1,0),9),bp=new T.Plane(new T.Vector3(0,1,0),-9),m=new T.MeshStandardMaterial({color:c,roughness:.16,metalness:0,envMapIntensity:.7,side:T.DoubleSide,clippingPlanes:two?[tp,bp]:[tp]}),o=new T.Mesh(geo,m);o.visible=false;par.add(o);const cap=new T.Mesh(sg==8?new T.CircleGeometry(1,8).rotateX(-Math.PI/2).rotateY(O):new T.CircleGeometry(1,Q.low?16:28).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:c,roughness:.1,metalness:0,envMapIntensity:.9,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));cap.visible=false;par.add(cap);return{o,m,tp,bp,cap}};
 const od=P.base.g.children[1],cf=P.basket.g.children[1],bw=al.clone(),uw=al.clone();bw.transparent=uw.transparent=true;P.base.g.children[0].material=bw;P.upper.g.children[0].material=uw;
 const xr=(m,x)=>{m.opacity=1-x*.78;m.depthWrite=x<.05};
 const water=liq(L([[0,.12],[.9,.12],[.66,1.3],[0,1.3]]),0x8fcfff,P.base.g,.72,false,8),ul=liq(L([[0,.06],[.66,.06],[.956,1.7],[0,1.7]]),0x3a1d0e,P.upper.g,.93,false,8);
 water.o.rotation.y=ul.o.rotation.y=O;water.o.scale.set(.97,1,.97);ul.o.scale.set(.97,1,.97);
 const col=new T.Mesh(new T.CylinderGeometry(.115,.115,1,8).translate(0,.5,0),new T.MeshStandardMaterial({color:0x4a2511,roughness:.2,transparent:true,opacity:.8,emissive:0x1a0c05}));col.visible=false;potG.add(col);
 const BN=new T.Group(),brg=M(new T.TorusGeometry(.85,.05,6,Q.sg),new T.MeshBasicMaterial({color:0xff4a10,toneMapped:false})),bdk=M(new T.CylinderGeometry(1.3,1.3,.08,Q.sg),new T.MeshStandardMaterial({color:0x1a1a1d,metalness:.25,roughness:.7}));brg.rotation.x=Math.PI/2;brg.position.y=.05;bdk.position.y=-.05;BN.add(bdk,brg);BN.visible=false;potW.add(BN);
 const bub=mkPts(Q.low?10:18,0xffffff),cpt=mkPts(Q.low?24:44,0x4a2511);P.base.g.add(bub.o);root.add(cpt.o);const cst=mkPts(Q.low?8:14,0xffffff);root.add(cst.o);
 const cup=new T.Group(),CI=L([[0,.07],[.4,.07],[.585,1.2],[0,1.2]],Q.low?14:22);root.add(cup);cup.visible=false;
 cup.add(M(L([[0,0],[.44,0],[.58,1.02],[.55,1.02],[.4,.07],[0,.07]],Q.low?14:22),new T.MeshStandardMaterial({color:0xffffff,metalness:0,roughness:.03,envMapIntensity:1.8,transparent:true,opacity:.22,side:T.DoubleSide,depthWrite:false})));
 const sau=M(L([[0,0],[.5,0],[.9,.06],[1.02,.12],[1,.14],[.88,.09],[.5,.03],[0,.03]],Q.low?16:28),new T.MeshStandardMaterial({color:0xe9e3d8,roughness:.35,metalness:.05,side:T.DoubleSide}));sau.position.y=-.05;sau.visible=false;cup.add(sau);
 const LY=[0,1,2,3].map(()=>liq(CI,0x3a1d0e,cup,.95,true)),iceMat=new T.MeshStandardMaterial({color:0xbfe3ff,transparent:true,opacity:.55,roughness:.1}),IX=[[-.15,.05],[.14,-.1],[0,.16],[-.05,-.16]];
 const ice=[0,1,2,3].map(()=>{const m=new T.Mesh(new T.BoxGeometry(.3,.3,.3),iceMat);m.visible=false;cup.add(m);return m});
 const jg=new T.Group(),jm=new T.MeshStandardMaterial({color:0xdfe2e6,metalness:1,roughness:.16,envMapIntensity:1.3,side:T.DoubleSide}),jgeo=L([[0,0],[.3,0],[.37,.03],[.42,.22],[.4,.55],[.36,.8],[.355,.84],[.34,.84],[.335,.8],[.385,.55],[.405,.22],[.35,.07],[0,.05]],28);
 {const pa=jgeo.attributes.position;for(let i=0;i<pa.count;i++){const x=pa.getX(i),y=pa.getY(i),z=pa.getZ(i);let nx=x,ny=y;if(y>.5){const t=cl((y-.5)/.34),a=Math.atan2(z,x),w=Math.exp(-a*a/.1);nx=x+t*t*.34*w;ny=y-t*t*.06*w}pa.setXYZ(i,nx,ny,z)}jgeo.computeVertexNormals()}
 const jbd=new T.Mesh(jgeo,jm),jh=new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[-1.08,-.12],[-1.36,-.1],[-1.5,-.34],[-1.42,-.58],[-1.12,-.64]].map(a=>new T.Vector3(a[0],a[1],0))),24,.036,8),jm),jl=new T.Mesh(new T.CircleGeometry(.37,24).rotateX(-Math.PI/2),new T.MeshStandardMaterial({color:0xefe6d8,roughness:.2}));
 jbd.position.set(-.7,-.78,0);jl.position.set(-.7,-.2,0);jg.add(jbd,jh,jl);jg.visible=false;root.add(jg);
 const SG=14,SR=6,mkStream=()=>{const g=new T.BufferGeometry(),pos=new Float32Array((SG+1)*SR*3),idx=[];for(let i=0;i<SG;i++)for(let j=0;j<SR;j++){const a=i*SR+j,b=i*SR+(j+1)%SR;idx.push(a,a+SR,b,b,a+SR,b+SR)}g.setIndex(idx);g.setAttribute('position',new T.BufferAttribute(pos,3));const m=new T.Mesh(g,new T.MeshStandardMaterial({color:0x3a1c0c,roughness:.08,envMapIntensity:.9,emissive:0x0a0402,side:T.DoubleSide}));m.frustumCulled=false;m.visible=false;root.add(m);return m},ss=[mkStream(),mkStream()];
 const rp=[0,1].map(()=>{const m=new T.Mesh(new T.RingGeometry(.9,1,36),new T.MeshBasicMaterial({color:0xffe9cf,transparent:true,depthWrite:false,side:T.DoubleSide,opacity:0}));m.rotation.x=-Math.PI/2;m.visible=false;cup.add(m);return m});
 let shown=0,sv0=null,cd=-1,cs=[.6,.5],CF=[],fc=1,iced=0;
 const CS=[[.85,.8],[.95,1.05],[1,.8],[.78,1.45],[.95,1.05],[.78,1.6]],CX=-1.9,KF=[[0,7.5,2.4,-.2,3],[.14,9,3.2,1.1,3.2],[.3,12,4.2,1.9,3.4],[.46,8.2,2.4,1.2,3.6],[.62,7.6,2.2,1.4,3.6],[.78,9,2.4,1.7,5.8],[1,9.6,2.6,1.9,6.2]];
 const kf=b=>{let i=0;while(i<KF.length-2&&b>KF[i+1][0])i++;const a=KF[i],c=KF[i+1],t=sm(cl((b-a[0])/(c[0]-a[0])));return a.map((x,j)=>x+(c[j]-x)*t)};
 const applyD=i=>{const d=DR[i][3].filter(l=>l[0]!=='Лёд').reverse(),sum=d.reduce((a,l)=>a+l[1],0);let c=0;CF=d.map(l=>{const f0=c/sum;c+=l[1];return{f0,f1:c/sum,col:l[2]}});LY.forEach((y,k)=>{y.o.visible=false;if(CF[k]){y.m.color.set(CF[k].col);y.cap.material.color.set(CF[k].col)}});fc=CF[0].f1;iced=i==5;ice.forEach(m=>{m.visible=false})};
 const hide=()=>{[BN,cup,jg,col,bub.o,cpt.o,ss[0],ss[1],water.o,ul.o,cst.o,water.cap,ul.cap].forEach(o=>{o.visible=false});od.visible=true;[P.filter,P.gasket,P.upper,P.lid].forEach(q=>q.g.scale.setScalar(1));potW.visible=true;potW.scale.setScalar(1);potG.position.set(0,0,0);potG.rotation.z=0;xr(bw,0);xr(uw,0);cf.scale.y=1;cf.position.y=-.13;shown=0};
 const brewPre=asp=>{if(sv0){Object.assign(S,sv0);sv0=null}if(S.bz<.001)return;sv0={ox:S.ox,ex:S.ex,rot:S.rot,side:S.side,camZ:S.camZ,camY:S.camY,lookY:S.lookY,posY:S.posY,steam:S.steam,heat:S.heat};
  const b=S.b,k=kf(b),z=Math.max(k[1],k[4]/(.63*asp)),m=S.bz,Lr=(a,c)=>a+(c-a)*m;
  S.ex=Lr(S.ex,1-hs(.3,.4));S.rot=Lr(S.rot,5.83+.4532*hs(.74,.8));S.side=Lr(S.side,0);S.ox=Lr(S.ox,(SEL.i>0?.9:.45)*hs(.74,.8));S.posY=Lr(S.posY,0);const ex6=(CS[SEL.i][1]-.8)*hs(.74,.8);S.camZ=Lr(S.camZ,z*(1+ex6*.1));S.camY=Lr(S.camY,k[2]+ex6*.6);S.lookY=Lr(S.lookY,k[3]+ex6*.9+.045*z);S.steam=Lr(S.steam,.8*hs(.5,.6)*(1-.8*hs(.8,.88)));S.heat=Lr(S.heat,hs(.46,.58)*(1-.95*hs(.78,.86)));const fz=sm(S.fz);const zf=Math.max(7,3.2/(.63*asp));S.camZ+=(zf-S.camZ)*fz;S.camY+=(1.8-S.camY)*fz;S.lookY+=((asp<.9?.85-.05*.63*zf-.7*S.fo:.73)-S.lookY)*fz;S.side*=1-fz;S.ox+=((asp<.9?0:-1.6)-S.ox)*fz;S.steam*=1-fz;S.heat*=1-fz};
 const brewPost=(dt,n)=>{
  if(!sv0){if(shown)hide();return}
  shown=1;const b=S.b,t=S.b*40,pr=sm(S.bz),di=SEL.i;if(di!==cd){cd=di;applyD(di)}
  const hb=hs(.46,.58),g=P.base.g.position.y,ex_=S.ex,rv=(a,w)=>sm(cl((a-ex_)/w));[[P.filter,.66,.04],[P.gasket,.52,.04],[P.upper,.38,.04],[P.lid,.14,.02]].forEach(q=>q[0].g.scale.setScalar(Math.max(.001,rv(q[1],q[2]))));od.visible=false;xr(bw,.8*(1-hs(.78,.84)));xr(uw,.8*hs(.58,.64)*(1-hs(.93,.96)));
  const f1=hs(.01,.105),fw=f1*(1-.92*hs(.64,.76)),ly=.12+.58*fw+Math.sin(t*9)*.012*hb*fw,jt1=hs(0,.03)*(1-hs(.11,.135));
  water.o.visible=fw>.01&&b<.77;water.tp.constant=WY(g+ly);water.cap.visible=fw>.01&&b<.77;const rw=(.9-.24*(ly-.12)/1.18)*.97;water.cap.position.y=ly;water.cap.scale.set(rw,1,rw);
  const f2=hs(.15,.27);P.basket.g.position.y+=1.9*(1-hs(.12,.17));cf.scale.y=Math.max(.001,f2);cf.position.y=-.27+.14*f2;
  const by=P.basket.g.position.y,ca=hs(.14,.16)*(1-hs(.27,.3));cpt.o.visible=ca>.01;
  if(cpt.o.visible){for(let i=0;i<cpt.n;i++){const k=(i/cpt.n+t*.8)%1,r=.5*hh(i,1),a=hh(i,2)*6.28;cpt.pa[i*3]=Math.cos(a)*r;cpt.pa[i*3+1]=by+1.5-k*1.55;cpt.pa[i*3+2]=Math.sin(a)*r;cpt.aa[i*2]=.06;cpt.aa[i*2+1]=ca*.9}cpt.g.attributes.position.needsUpdate=cpt.g.attributes.a.needsUpdate=true}
  const bs=hs(.43,.5)*pr;BN.visible=bs>.02;BN.scale.setScalar(Math.max(.01,bs));brg.material.color.setRGB(.35+hb*.65,.05+hb*.22,.02);
  const ba=hs(.47,.52)*(1-hs(.7,.78));bub.o.visible=ba>.01&&fw>.05;
  if(bub.o.visible){for(let i=0;i<bub.n;i++){const k=(i/bub.n+t*(.35+.5*hh(i,3)))%1,a=hh(i,4)*6.28,r=.5*Math.sqrt(hh(i,5));bub.pa[i*3]=Math.cos(a)*r;bub.pa[i*3+1]=.18+(ly-.18)*k;bub.pa[i*3+2]=Math.sin(a)*r;bub.aa[i*2]=.05+.05*hh(i,6);bub.aa[i*2+1]=ba*.7*Math.sin(Math.PI*k)}bub.g.attributes.position.needsUpdate=bub.g.attributes.a.needsUpdate=true}
  const f5=hs(.62,.7),fu=hs(.68,.78),pc=hs(.86,.92),pj=hs(.95,.99);
  col.visible=f5>.01&&b<.77;col.scale.set(1,Math.max(.01,2.5*f5),1);col.position.set(0,.15,0);
  const va=sm(cl(S.fz/.45)),ar=sm(cl((S.fz-.3)/.7)),fs=1+(1.7/Math.max(.6,cs[1])-1)*ar,cxx=CX*(1-ar);
  potW.visible=va<.995;potW.scale.setScalar(Math.max(.001,1-va));
  const mv=hs(.78,.83)*(1-hs(.92,.95)),th=(.2*hs(.78,.83)+.75*hs(.82,.86)+.22*hs(.88,.92))*(1-hs(.92,.95)),cz=hs(.7,.76)*pr,k8=1-Math.exp(-dt*8);
  cs[0]+=(CS[di][0]-cs[0])*k8;cs[1]+=(CS[di][1]-cs[1])*k8;cup.visible=cz>.02;cup.position.set(cxx,0,0);cup.rotation.y=ar*n/5000;cup.scale.set(cs[0]*cz*fs,cs[1]*cz*fs,cs[0]*cz*fs);sau.visible=ar>.02;sau.scale.set(Math.max(.01,ar)*.82,Math.max(.01,ar)*cs[0]/cs[1],Math.max(.01,ar)*.82);
  const cT=cs[1]*cz*fs,c=Math.cos(th),s=Math.sin(th),sx=-1.19*c-2.76*s,sy=-1.19*s+2.76*c,tE=Math.max(th,.95),ux=(CX+.5+1.19*Math.cos(tE)+2.76*Math.sin(tE))*mv,uy=(cT+1.4+1.19*Math.sin(tE)-2.76*Math.cos(tE))*mv;
  potG.position.set(ux,uy,0);potG.rotation.z=th;P.lid.lp.rotation.z=-(P.lid.t*1.05+hs(.44,.5)*1.05);
  const lu=.06+.62*fu*(1-.88*pc),uv=fu>.01,ru=(.66+.26*(lu-.06)/1.44)*.97;ul.o.visible=uv;ul.cap.visible=uv&&th<.2;ul.tp.constant=WY(uy+(1.3+lu)*c);ul.cap.position.y=lu;ul.cap.scale.set(ru,1,ru);ul.cap.rotation.z=-th;
  const F=fc*pc+(1-fc)*pj,surf=cT*(.07+.9*F);let tk=-1;CF.forEach((d,k)=>{if(cl((F-d.f0)/(d.f1-d.f0))>.001)tk=k});
  LY.forEach((y,k)=>{const d=CF[k];if(!d||cz<.05){y.o.visible=false;y.cap.visible=false;return}const top=cl((F-d.f0)/(d.f1-d.f0)),yl=.07+.9*(d.f0+top*(d.f1-d.f0));y.o.visible=top>.001;y.cap.visible=k==tk;if(y.o.visible){y.tp.constant=WY(cT*yl);y.bp.constant=-WY(cT*(.07+.9*d.f0));if(k==tk){const r=(.4+.145*(yl-.07)/.9)*.99;y.cap.position.y=yl;y.cap.scale.set(r,1,r)}}});
  const pour=(m,x0,y0,xL,ys,p,r)=>{const e=sm(cl(p/.12))*(1-sm(cl((p-.88)/.12)));m.visible=p>.002&&p<.998&&e>.01;if(!m.visible)return 0;const hp=sm(cl(p/.1)),tq=sm(cl((p-.9)/.1)),pa=m.geometry.attributes.position.array;
   for(let i=0;i<=SG;i++){const t=tq+(hp-tq)*i/SG,px=x0+(xL-x0)*t,py=y0+(ys-y0)*t*t,dx=xL-x0,dy=2*(ys-y0)*t,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,rr=r*e*Math.max(.42,Math.pow(1+Math.pow(2*(y0-ys)*t/Math.max(Math.abs(x0-xL),.05),2),-.25));for(let j=0;j<SR;j++){const a=j/SR*6.2832,k=(i*SR+j)*3;pa[k]=px+nx*Math.cos(a)*rr;pa[k+1]=py+ny*Math.cos(a)*rr;pa[k+2]=Math.sin(a)*rr}}
   m.geometry.attributes.position.needsUpdate=true;m.geometry.computeVertexNormals();return e};
  if(CF.length)ss[0].material.color.set(CF[0].col);
  const e0=pour(ss[0],ux+sx,uy+sy,CX,surf,pc,.034);
  const j6=di>0?hs(.93,.95)*(1-hs(.99,1)):0,jv=Math.max(jt1,j6);jg.visible=jv>.01;let e1=0;
  if(b<.5){jg.position.set(.55-1.2*(1-jt1),.95+.9*(1-jt1),0);jg.rotation.z=-.85*jt1;ss[1].material.color.set(0x8fcfff);pour(ss[1],jg.position.x,jg.position.y,.05,g+ly,f1,.04);if(jt1<.3)ss[1].visible=false}
  else{jg.position.set(CX-.5-1.2*(1-j6),cT+.5+.8*(1-j6),0);jg.rotation.z=-(.15+.8*sm(cl(pj/.15)))*j6;if(j6>.5&&CF.length>1){const kk=CF.findIndex((d,k)=>k>0&&F<=d.f1+1e-6);ss[1].material.color.set(CF[kk<0?CF.length-1:kk].col);e1=pour(ss[1],jg.position.x,jg.position.y,CX,surf,pj,.04)}else ss[1].visible=false}
  jl.visible=jg.visible&&Math.abs(jg.rotation.z)<.45;jl.rotation.z=-jg.rotation.z;jl.material.color.set(b<.5?0x8fcfff:(CF[1]?CF[1].col:'#efe6d8'));
  const ee=Math.max(e0,e1);rp.forEach((m,k)=>{const ph=(S.b*60+k*.5)%1;m.visible=ee>.05&&cz>.05;if(m.visible){m.position.y=.07+.9*F+.004;m.scale.setScalar(.05+.32*ph);m.material.opacity=(1-ph)*.4*ee}});
  ice.forEach((m,k)=>{m.visible=iced&&cz>.05&&b>.75;if(m.visible){const x=cl((hs(.76,.83)-k*.12)/.64),fall=1-sm(x),rest=Math.max(.17+.13*k,.07+.9*F-.05);m.position.set(IX[k][0],rest+fall*2.2,IX[k][1]);m.rotation.set(k+fall*3,k*1.3,fall*2)}});
  cst.o.visible=ar>.05&&!iced;if(cst.o.visible){for(let i=0;i<cst.n;i++){const k=(i/cst.n+n/5000)%1;cst.pa[i*3]=cxx+Math.sin(i*2.4+k*5)*.2*fs;cst.pa[i*3+1]=cT+.1+k*1.5;cst.pa[i*3+2]=Math.cos(i*1.7)*.12;cst.aa[i*2]=.4+k;cst.aa[i*2+1]=Math.sin(Math.PI*k)*.28*ar}cst.g.attributes.position.needsUpdate=cst.g.attributes.a.needsUpdate=true}
 };
 let W=0,H=0;const rs=()=>{const w=cv.clientWidth,hh=cv.clientHeight;if(!w||!hh||(w===W&&hh===H))return;W=w;H=hh;R.setSize(W,H,false);cam.aspect=W/H;cam.updateProjectionMatrix();um.uS.value=R.domElement.height/.63};
 let rt;const onR=()=>{clearTimeout(rt);rt=setTimeout(rs,150)};rs();addEventListener('resize',onR);
 const onP=e=>{S.px=e.clientX/W*2-1;S.py=e.clientY/H*2-1};if(!Q.mob)addEventListener('pointermove',onP,{passive:true});
 let vis=1;const onV=()=>{vis=!document.hidden;t0=performance.now()};document.addEventListener('visibilitychange',onV);
 const lost=e=>{e.preventDefault();cancelAnimationFrame(raf);fallback()};cv.addEventListener('webglcontextlost',lost);
 const lb=[...document.querySelectorAll('.lb')],gs=[...document.querySelectorAll('.ov g')],v=new T.Vector3();let t0=performance.now(),raf;
 const wr=cv.parentNode;let fr=0,ema=.016,ck=0,lv=0,rd=0,lo=-1;
 let bad=0;const loop=()=>{raf=requestAnimationFrame(loop);try{frame()}catch(e){console.warn('frame error',e);if(++bad>3){cancelAnimationFrame(raf);fallback()}}};
 const frame=()=>{const n=performance.now();if(!vis||n-t0<(Q.low?32:0))return;const dt=Math.min(.05,(n-t0)/1e3);t0=n;if(lo!==S.op)wr.style.opacity=lo=S.op;if(S.op<.01){if(lv){lb.forEach(e=>{e.style.opacity=0});gs.forEach(g=>{g.style.opacity=0});lv=0}return}if(S.op<.2&&++fr%3)return;
  const asp=W/H,mob=asp<.9;ema+=(dt-ema)*.05;if(++ck>90){ck=0;const nd=ema>.03?Math.max(.6,dp-.2):ema<.019?Math.min(Math.min(devicePixelRatio,Q.dpr),dp+.1):dp;if(Math.abs(nd-dp)>.01){dp=nd;R.setPixelRatio(dp);W=H=0;rs()}}
  S.sx+=(S.px-S.sx)*.06;S.sy+=(S.py-S.sy)*.06;
  brewPre(asp);for(const k in P){const q=P[k],t=sm(cl((S.ex-q.win[0])/(q.win[1]-q.win[0])));q.t=t;q.g.position.set((q.ex[0]||0)*t,q.y+q.ex[1]*t,0);q.g.rotation.y=t*q.s}
  P.lid.lp.rotation.z=-P.lid.t*1.05;
  const idle=1-S.bz;root.rotation.y=S.rot+(S.sx*.4+Math.sin(n/2200)*.12)*idle;root.rotation.x=S.sy*.06*idle;
  root.scale.setScalar(.8+.2*S.intro);root.position.set((mob?0:S.side*1.7)+S.ox,S.posY+(mob?S.side*1.3:0),0);
  pool.position.y=P.base.g.position.y-.01;R.toneMappingExposure=1.15*S.intro;heat.intensity=S.heat*2.4;pool.material.color.setScalar(.7+S.heat*.6);
  const d=Math.max(S.camZ,3.8/(2*.315*asp));cam.position.set(0,S.camY+(d-S.camZ)*.2,d);cam.lookAt(0,S.lookY,0);
  cam.updateMatrixWorld();root.updateMatrixWorld(true);
  pts.visible=S.steam>.01;if(pts.visible){const up=P.upper.g.position.y;
  SM.forEach((o,i)=>{o.k+=dt/5;if(o.k>1){o.k=0;o.d=Math.random()*6.28}const k=o.k;pa[i*3]=-.95-k*.25+Math.sin(o.d+k*5)*.18;pa[i*3+1]=up+1.5+k*2.8;pa[i*3+2]=Math.cos(o.d)*.2;aa[i*2]=.3+k*.8;aa[i*2+1]=Math.sin(Math.PI*k)*.2*S.steam});gm.attributes.position.needsUpdate=gm.attributes.a.needsUpdate=true}
  const cx=Math.min(W*.3,360),lw=S.lab>.001;
  if(lw||lv)LB.forEach((b,i)=>{const o=cl(S.lab*(1+LB.length*.2)-i*.2);P[b[0]].g.localToWorld(v.set(b[3][0],b[3][1],b[3][2]));v.project(cam);
   const x=(v.x+1)/2*W,y=(1-v.y)/2*H,ex=W/2+(b[4]?cx:-cx),e=lb[i],g=gs[i],l=g.firstChild,c=g.lastChild;
   e.style.opacity=o;e.style.transform=`translate(${ex+(b[4]?10:-10)}px,${y}px) translate(${b[4]?0:-100}%,-50%)`;g.style.opacity=o;
   l.setAttribute('x1',x);l.setAttribute('y1',y);l.setAttribute('x2',ex);l.setAttribute('y2',y);c.setAttribute('cx',x);c.setAttribute('cy',y)});
  brewPost(dt,n);lv=lw;R.render(sc,cam);if(sv0){Object.assign(S,sv0);sv0=null}if(!rd){rd=1;pg(1);ready()}};
 await y();loop();
 return()=>{cancelAnimationFrame(raf);removeEventListener('resize',onR);removeEventListener('pointermove',onP);document.removeEventListener('visibilitychange',onV);cv.removeEventListener('webglcontextlost',lost);sc.traverse(o=>{o.geometry&&o.geometry.dispose();const m=o.material;m&&(m.map&&m.map.dispose(),m.dispose())});sc.environment&&sc.environment.dispose();R.dispose()}}

const PD={lid:[0,.12,2.4],upper:[.14,.34,1.7],gasket:[.38,.48,1.3],filter:[.52,.62,.9],basket:[.66,.8,.5],valve:[.84,1,-.7,1.5],base:[.84,1,-.7]};
let go=0;
async function ready(){if(go++)return;await Promise.race([document.fonts.ready,new Promise(r=>setTimeout(r,2500))]);const l=document.getElementById('ld');l&&gsap.to(l,{opacity:0,duration:.9,onComplete:()=>l.remove()});gsap.to(S,{intro:1,duration:2.6,ease:'power3.out',delay:.3});gsap.from('.hero-in>*',{y:40,opacity:0,duration:1.2,stagger:.15,delay:.8,ease:'power3.out'})}
function fallback(){if(document.body.classList.contains('nogl'))return;document.body.classList.add('nogl');const fb=document.getElementById('fb'),gp=fb.querySelector('#fg'),ps=[...fb.querySelectorAll('[data-k]')];let lo=-1;
 gsap.ticker.add(()=>{if(S.op<.01)return;const fo=S.op*(1-sm(S.fz));if(lo!==fo)fb.style.opacity=lo=fo;const ex=S.bz>.5?1-sm(cl((S.b-.3)/.14)):S.ex;gp.setAttribute('transform','translate(0 '+(-83*(1-ex))+')');ps.forEach(e=>{const w=PD[e.dataset.k],t=sm(cl((ex-w[0])/(w[1]-w[0])));e.setAttribute('transform','translate('+(w[3]||0)*55*t+' '+-w[2]*55*t+')')})});ready()}
function Pot(){const r=useRef();useEffect(()=>{let d,x=0;const ok=(()=>{try{const c=document.createElement('canvas');return !!(c.getContext('webgl2')||c.getContext('webgl'))}catch(e){return false}})();
 if(!ok)fallback();else scene(r.current).then(f=>{x?f():d=f}).catch(e=>{console.warn('WebGL init failed',e);fallback()});return()=>{x=1;d&&d()}},[]);
 return h(React.Fragment,null,h('div',{id:'cv'},h('canvas',{ref:r})),
  h('svg',{className:'ov'},LB.map((b,i)=>h('g',{key:i},h('line',null),h('circle',{r:4})))),
  LB.map((b,i)=>h('div',{className:'lb'+(b[4]?'':' l'),key:i},b[1],h('small',null,b[2]))))}
const A=(id,t)=>h('a',{href:'#'+id},t);
const AP={tl:null,f:null,st:null},PK={f:null};
function apStop(){if(AP.tl){AP.tl.kill();AP.tl=null}if(AP.st){['wheel','touchstart','keydown','pointerdown'].forEach(t=>removeEventListener(t,AP.st));AP.st=null}AP.f&&AP.f(false)}
function apPlay(){apStop();const br=document.getElementById('brew'),fn=document.getElementById('finale');if(!br||!fn)return;
 const top=()=>br.getBoundingClientRect().top+scrollY,span=()=>br.offsetHeight-innerHeight,end=()=>fn.getBoundingClientRect().top+scrollY-innerHeight*.3,go=y=>scrollTo({top:y,behavior:'instant'}),o={y:scrollY,b:0},o2={y:0},di=SEL.i,tl=gsap.timeline({onComplete:apStop});
 AP.tl=tl;AP.f&&AP.f(true);
 AP.st=e=>{if(e.target&&e.target.closest&&e.target.closest('.play,.pgo'))return;apStop()};['wheel','touchstart','keydown','pointerdown'].forEach(t=>addEventListener(t,AP.st,{passive:true}));
 tl.to(o,{y:top(),duration:1.4,ease:'power2.inOut',onUpdate:()=>go(o.y)});
 [[.14,4],[.3,4],[.4,2.4],[.46,.8],[.62,4],[.78,5],[.86,2.5],[.92,5],[.95,1.5],[.99,di?4:1],[1,.8]].forEach(q=>tl.to(o,{b:q[0],duration:q[1],ease:'none',onUpdate:()=>go(top()+o.b*span())}));
 tl.fromTo(o2,{y:top()+span()},{y:end(),duration:3,ease:'power1.inOut',onUpdate:()=>go(o2.y)})}
function apNew(){apStop();const pk=document.getElementById('pick');if(!pk)return;const o={y:scrollY};
 AP.st=e=>{if(e.target&&e.target.closest&&e.target.closest('.btn'))return;apStop()};['wheel','touchstart','keydown','pointerdown'].forEach(t=>addEventListener(t,AP.st,{passive:true}));
 AP.tl=gsap.to(o,{y:pk.getBoundingClientRect().top+scrollY-70,duration:2.2,ease:'power2.inOut',onUpdate:()=>scrollTo({top:o.y,behavior:'instant'}),onComplete:()=>{PK.f&&PK.f();apStop()}})}
const PM=matchMedia('(max-aspect-ratio:9/10)').matches;
const PN2=[['MOKA','Classic Coffee','Santos · Brazil'],['AMERICANO','Smooth & Balanced','Huila · Colombia'],['CAPPUCCINO','Creamy & Rich','Antigua · Guatemala'],['LATTE','Soft & Delicate','Sidamo · Ethiopia'],['MOCHA','Chocolate & Coffee','Tarrazú · Costa Rica'],['ICED COFFEE','Cold & Refreshing','Nyeri AA · Kenya']];
const BP=[{bg:'#17181b',ac:'#e8904f'},{bg:'#1c2a3b',ac:'#a8c4e6'},{bg:'#d9c6a8',ac:'#7a4a2b',k:1},{bg:'#eae0d0',ac:'#b8935f',k:1},{bg:'#3b2119',ac:'#e3a46d'},{bg:'#4a5964',ac:'#d8eeff'}];
const EM=['M100 112l24 10v26l-24 10-24-10v-26z M100 122a12 12 0 1 0 .1 0','M70 126q15-14 30 0t30 0 M70 142q15-14 30 0t30 0','M100 136m-28 0a28 28 0 1 0 56 0a28 28 0 1 0-56 0 M100 136m-17 0a17 17 0 1 0 34 0a17 17 0 1 0-34 0 M100 136m-6 0a6 6 0 1 0 12 0a6 6 0 1 0-12 0','M72 148a28 28 0 0 1 56 0z M80 148a20 20 0 0 1 40 0','M74 116h52v40h-52z M74 129h52 M74 142h52 M91 116v40 M109 116v40','M100 112l22 12v24l-22 12-22-12v-24z M78 124l22 12 22-12 M100 136v24'];
const BD='M20 30Q20 20 30 20H170Q180 20 180 30V280Q180 290 170 290H30Q20 290 20 280Z';
const bagAcc=(j,a)=>[h('rect',{x:20,y:56,width:160,height:6,fill:a}),h('rect',{x:24,y:62,width:5,height:222,fill:a,opacity:.85}),h('path',{d:'M20 258Q100 226 180 258V280Q180 290 170 290H30Q20 290 20 280Z',fill:a,opacity:.9}),h('circle',{cx:150,cy:96,r:26,fill:a,opacity:.35}),h('path',{d:'M20 214L180 160V190L20 244Z',fill:a,opacity:.9}),h('path',{d:'M20 120L180 60M20 160L180 100M20 200L180 140',stroke:'#fff',strokeOpacity:.14,fill:'none'})][j];
function Bag({j}){const p=BP[j],ink=p.k?'#2a1b12':'#f5f5f7',N=PN2[j],sz=j==5?14:j==2?15:17;
 return h('svg',{viewBox:'0 0 200 290',className:'bag','aria-hidden':true},
  h('defs',null,h('linearGradient',{id:'bg'+j,x1:0,y1:0,x2:1,y2:0},h('stop',{offset:'0',stopColor:'#fff',stopOpacity:.1}),h('stop',{offset:'.4',stopColor:'#fff',stopOpacity:0}),h('stop',{offset:'.85',stopColor:'#000',stopOpacity:.25}),h('stop',{offset:'1',stopColor:'#000',stopOpacity:.5})),h('linearGradient',{id:'bv'+j,x1:0,y1:0,x2:0,y2:1},h('stop',{offset:'0',stopColor:'#000',stopOpacity:.3}),h('stop',{offset:'.12',stopColor:'#000',stopOpacity:0}),h('stop',{offset:'.85',stopColor:'#000',stopOpacity:0}),h('stop',{offset:'1',stopColor:'#000',stopOpacity:.4}))),
  h('path',{d:BD,fill:p.bg}),bagAcc(j,p.ac),h('path',{d:BD,fill:'url(#bg'+j+')'}),h('path',{d:BD,fill:'url(#bv'+j+')'}),
  h('path',{d:'M30 120q10 30 4 60M170 100q-8 40-2 80',stroke:'#fff',strokeOpacity:.06,fill:'none'}),h('path',{d:'M20 272Q100 294 180 272',stroke:'#000',strokeOpacity:.28,fill:'none'}),
  h('path',{d:'M26 50H174',stroke:ink,strokeOpacity:.35,strokeDasharray:'2 3',fill:'none'}),
  h('rect',{x:34,y:84,width:132,height:156,rx:8,fill:p.bg,fillOpacity:.86,stroke:ink,strokeOpacity:.22}),
  h('text',{x:100,y:102,textAnchor:'middle',fill:p.ac,fontSize:7.5,letterSpacing:3,fontWeight:600},'MOKA & CO.'),
  h('path',{d:EM[j],fill:'none',stroke:p.ac,strokeWidth:2,strokeLinejoin:'round',transform:'translate(0 2)'}),
  h('text',{x:100,y:192,textAnchor:'middle',fill:ink,fontSize:sz,fontWeight:800,letterSpacing:1.5},N[0]),
  h('text',{x:100,y:207,textAnchor:'middle',fill:ink,fillOpacity:.72,fontSize:8.5},N[1]),
  h('text',{x:100,y:222,textAnchor:'middle',fill:p.ac,fontSize:7,letterSpacing:1},N[2]),
  h('text',{x:100,y:234,textAnchor:'middle',fill:ink,fillOpacity:.4,fontSize:6,letterSpacing:2},'250 G · ARABICA'))}
function Pick(){const[i,s]=useState(SEL.i),[ch,sc]=useState(0),[hv,sh]=useState(-1);
 useEffect(()=>{const f=j=>s(j);SEL.f.push(f);PK.f=()=>sc(0);return()=>{PK.f=null;SEL.f=SEL.f.filter(x=>x!==f)}},[]);
 const tl=e=>{if(e.pointerType!=='mouse')return;const r=e.currentTarget.getBoundingClientRect(),st=e.currentTarget.style;st.setProperty('--ry',(((e.clientX-r.left)/r.width-.5)*22)+'deg');st.setProperty('--rx',(-((e.clientY-r.top)/r.height-.5)*16)+'deg')},tr=e=>{const st=e.currentTarget.style;st.setProperty('--ry','0deg');st.setProperty('--rx','0deg')};
 const k=hv>=0?hv:i,d=DR[k];
 return h('section',{id:'pick'},h('div',{className:'z'},h('h2',{className:'g'},'CHOOSE YOUR COFFEE'),h('p',null,'Каждый напиток — свой характер. Какой выберешь сегодня?'),
  h('div',{className:'pk'+(ch?' ch2':'')},PN2.map((n,j)=>h('button',{key:j,className:'pc'+(j==i&&ch?' on':''),'aria-pressed':j==i,'aria-label':n[0]+' — '+n[1],onClick:()=>{setSel(j);sc(1)},onPointerMove:tl,onPointerEnter:e=>{if(e.pointerType==='mouse')sh(j)},onPointerLeave:e=>{tr(e);sh(-1)},onFocus:()=>sh(j),onBlur:()=>sh(-1)},h(Bag,{j})))),
  h('div',{className:'panel pinfo',key:k},h('div',null,h('h3',null,d[0]),h('p',{style:{color:'#fff',margin:'6px 0 0'}},d[1]),h('p',{style:{marginTop:10}},d[4]),h('p',{className:'tz'},TASTE[k]),h('div',{className:'ch'},IG[k].map(x=>h('em',{key:x},x))),h('div',{className:'tags'},[d[2],...d[5]].map(t=>h('span',{key:t},t))),
    ch?h('button',{className:'btn pgo',onClick:()=>apPlay()},h('i',{className:'tri'}),'Приготовить: '+PN2[i][0]):h('p',{style:{marginTop:18,fontSize:13}},'Нажмите на упаковку, чтобы выбрать')))))}
function Brew(){const[a,sa]=useState(0),[i,si]=useState(SEL.i),[pl,sp]=useState(false);
 useEffect(()=>{BR.f=r=>sa(r);AP.f=sp;const f=j=>si(j);SEL.f.push(f);return()=>{BR.f=null;AP.f=null;apStop();SEL.f=SEL.f.filter(x=>x!==f)}},[]);
 return h('section',{id:'brew'},h('div',{className:'bstage'},
  h('div',{className:'bhd z'},h('div',{className:'dots'},BS.map((x,k)=>h('span',{key:k,className:k<=a?'on':''})))),
  h('div',{className:'bcap z',key:a},h('span',{className:'bn'},(a+1)+' / 6 · '+PN[i]+(pl?' · коснитесь, чтобы остановить':'')),h('h3',null,BS[a][0]),h('p',null,a==5?FT[i]:BS[a][1]),a==1?h('div',{className:'gr'},['Крупный','Средний','Мелкий'].map((t,k)=>h('span',{key:t,className:k==1?'on':''},t))):null)))}
const TASTE=['Плотный вкус с карамельной горчинкой.','Мягкий и чистый, с ореховым послевкусием.','Сливочный, с густой шапкой пены.','Нежный, молочный и чуть сладкий.','Шоколадный, с нотой какао и кофе.','Прохладный и бодрящий, с лёгкой кислинкой.'];
const FN={f:null};
function Finale(){const[i,si]=useState(SEL.i),[op,so]=useState(false),[vis,sv]=useState(false);useEffect(()=>{const f=j=>si(j);SEL.f.push(f);FN.f=sv;return()=>{FN.f=null;SEL.f=SEL.f.filter(x=>x!==f)}},[]);
 const d=DR[i];
 return h('section',{id:'finale'},h('div',{className:'z fcard'+(vis?' on':'')+(op?' open':'')},
  h('p',{className:'eye'},'Ваш выбор'),h('h2',{className:'g'},PN[i]),h('p',{className:'ft'},TASTE[i]),
  h('div',{className:'fdet'},h('div',{className:'fg'},
   h('div',null,h('h4',null,'Состав'),h('ul',{className:'fl'},IG[i].map(x=>h('li',{key:x},h('i',null),x)))),
   h('div',null,h('h4',null,'Пропорции'),h('p',{className:'pr'},d[2]),h('div',{className:'ratio'},d[3].map(l=>h('span',{key:l[0],style:{flex:l[1],background:l[2]}}))),h('p',{className:'lg'},d[3].map(l=>l[0]).join(' · ')+' · '+d[5].join(' · '))))),
  h('div',{className:'fb'},h('button',{className:'btn tg',onClick:()=>{gsap.to(S,{fo:op?0:1,duration:.6,ease:'power2.out'});so(!op)}},op?'Свернуть':'Состав и пропорции'),h('button',{className:'btn nb',onClick:apNew},'Новый кофе'))))}
function App(){
 useEffect(()=>{
  const ctx=gsap.context(()=>{const seg=(t,s,e,f,o)=>gsap.fromTo(S,f,Object.assign({},o,{ease:'none',immediateRender:false,scrollTrigger:{trigger:t,start:s,end:e,scrub:1}}));
  const VH=()=>document.getElementById('cv').offsetHeight,vh=k=>()=>'+='+VH()*k,at=k=>()=>'top+='+VH()*k+' top';
  
  
  gsap.to('#pb',{scaleX:1,ease:'none',scrollTrigger:{start:0,end:'max',scrub:.3}});
  gsap.to('.hero-in',{opacity:0,y:-40,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'60% top',scrub:true}});
  gsap.to('.big',{yPercent:-12,opacity:0,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom top',scrub:true}});
  gsap.to('.stage p,.stage h2',{opacity:0,ease:'none',scrollTrigger:{trigger:'#explode',start:'top top',end:vh(.7),scrub:true}});
  seg('#hero','top top','bottom top',{camZ:7.6,camY:2.4,lookY:1.4,steam:.5},{camZ:14,camY:5,lookY:2.7,steam:0});
  seg('#explode','top top',vh(2.8),{ex:0,rot:-.45},{ex:1,rot:5.83});
  seg('#explode',at(2.5),vh(.5),{lab:0},{lab:1});
  seg('#explode',at(3.85),vh(.15),{lab:1},{lab:0});
  seg('#principle','top bottom','top 25%',{ex:1,side:0,camZ:14,camY:5,lookY:2.7,rot:5.83},{ex:0,side:1,camZ:8.8,camY:2.6,lookY:Q.mob?0:1.4,rot:5.4});
  seg('#principle','top 25%','bottom 70%',{heat:0,steam:0,rot:5.4},{heat:1,steam:.8,rot:5.0});
  if(PM)gsap.fromTo(S,{op:1},{op:0,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#principle',start:'top 90%',end:'top 50%',scrub:true}});
  gsap.fromTo(S,{op:PM?0:1},{op:0,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#steps',start:'top 85%',end:'top 35%',scrub:true}});
  
  if(PM){document.querySelectorAll('#principle .card').forEach(c=>c.classList.remove('on'));gsap.utils.toArray('#principle .card').forEach(el=>ScrollTrigger.create({trigger:el,start:'top 65%',end:'bottom 35%',toggleClass:{targets:el,className:'on'}}))}else ScrollTrigger.create({trigger:'#principle',start:'top top',end:'bottom bottom',onUpdate:self=>{const cs_=document.querySelectorAll('#principle .card'),k=Math.min(cs_.length-1,Math.floor(self.progress*cs_.length));cs_.forEach((c,i)=>c.classList.toggle('on',i===k))}});
  gsap.utils.toArray('.step').forEach(el=>gsap.from(el,{opacity:0,y:50,duration:.8,scrollTrigger:{trigger:el,start:'top 88%'}}));
  {const ol=document.querySelector('.steps'),sl=document.getElementById('sl'),sts=gsap.utils.toArray('.step');gsap.fromTo(sl,{scaleY:0},{scaleY:1,ease:'none',scrollTrigger:{trigger:ol,start:'top 70%',end:'bottom 60%',scrub:.5},onUpdate:()=>{const hh=ol.offsetHeight*gsap.getProperty(sl,'scaleY');sts.forEach(el=>el.classList.toggle('done',el.offsetTop+20<=hh))}})}
  gsap.fromTo(S,{b:0},{b:1,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#brew',start:'top top',end:'bottom bottom',scrub:1},onUpdate:()=>{const r=bst(S.b);if(r[0]!==BR.st||r[1]!==BR.fin){BR.st=r[0];BR.fin=r[1];BR.f&&BR.f(r[0],r[1])}}});
  gsap.fromTo(S,{bz:0},{bz:1,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#brew',start:'top 90%',end:'top 40%',scrub:true}});
  gsap.fromTo(S,{op:0},{op:1,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#brew',start:'top 90%',end:'top 40%',scrub:true}});
  gsap.fromTo(S,{fz:0},{fz:1,ease:'none',immediateRender:false,scrollTrigger:{trigger:'#finale',start:'top bottom',end:'top 30%',scrub:1}});
  gsap.to('.bstage',{opacity:0,ease:'none',scrollTrigger:{trigger:'#finale',start:'top bottom',end:'top 72%',scrub:true}});
  ScrollTrigger.create({trigger:'#finale',start:'top 45%',onToggle:self=>{FN.f&&FN.f(self.isActive)}});
  const rf=()=>ScrollTrigger.refresh();addEventListener('load',rf,{once:true});document.fonts&&document.fonts.ready.then(rf)});return()=>ctx.revert();
 },[]);
 return h(React.Fragment,null,h(Pot),
  h('nav',null,h('b',null,'Moka Pot'),h('div',null,A('explode','Разбор'),A('principle','Принцип'),A('pick','Выбор'),A('steps','Приготовление'))),
  h('section',{id:'hero'},h('div',{className:'big','aria-hidden':true},'MOKA'),h('div',{className:'hero-in'},h('p',{className:'eye'},'Гейзерная кофеварка'),h('h1',{className:'g'},'Давление, ставшее ритуалом'),h('p',null,'Вода, огонь и молотый кофе. Конструкция, придуманная в 1933 году, до сих пор готовит лучший эспрессо без электричества.'))),
  h('section',{id:'explode'},h('div',{className:'stage'},h('p',{className:'eye'},'Устройство'),h('h2',{className:'g'},'Семь деталей.',h('br'),'Ни одной лишней.'),h('p',null,'Прокручивайте вниз: кофеварка разберётся на ваших глазах. Прокрутите вверх — и соберётся обратно.'))),
  h('section',{id:'principle'},h('div',{className:'cards z'},h('p',{className:'eye'},'Принцип работы'),h('div',{className:'st'},PR.map((c,i)=>h('div',{className:'card'+(i==0?' on':''),key:i},h('div',{className:'n'},i+1),h('h3',null,c[0]),h('p',null,c[1])))))),
  
  h('section',{id:'steps'},h('div',{className:'z'},h('p',{className:'eye'},'Инструкция'),h('h2',{className:'g'},'Шесть шагов',h('br'),'до идеальной чашки'),
   h('ol',{className:'steps'},h('div',{id:'sl'}),ST.map((s,i)=>h('li',{className:'step',key:i},h('b',null,i+1),h('h3',null,s[0]),h('p',null,s[1])))))),
  h(Pick),h(Brew),h(Finale))}
ReactDOM.createRoot(document.getElementById('root')).render(h(App));
