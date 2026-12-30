/* Cenário e mascotes vivos (WebGL). Se o navegador não suportar, ficam as imagens paradas. */
const PARADO=matchMedia('(prefers-reduced-motion:reduce)').matches;
const VIVO=(()=>{
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const carrega=s=>new Promise((ok,no)=>{const i=new Image;i.onload=()=>ok(i);i.onerror=no;i.src=s});
async function monta(img,fs,fontes,dprMax,quadro){
  try{
    const ims=await Promise.all(fontes.map(f=>typeof f=='string'?carrega(f):f));
    const c=document.createElement('canvas'),gl=c.getContext('webgl',{premultipliedAlpha:true,alpha:true});if(!gl)return null;
    const p=gl.createProgram();
    for(const[t,s]of[[gl.VERTEX_SHADER,VS],[gl.FRAGMENT_SHADER,'precision highp float;varying vec2 v;'+fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS)){console.warn(gl.getShaderInfoLog(h));return null}gl.attachShader(p,h)}
    gl.linkProgram(p);gl.useProgram(p);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
    const a=gl.getAttribLocation(p,'a');gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    const sobe=(i,im,nova)=>{gl.activeTexture(gl.TEXTURE0+i);if(nova){gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());for(const[k,x]of[[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE],[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR]])gl.texParameteri(gl.TEXTURE_2D,k,x);gl.uniform1i(gl.getUniformLocation(p,'t'+i),i)}
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,im.alfa!==false&&i==0);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im)};
    ims.forEach((im,i)=>sobe(i,im,true));
    const loc={},u=(n,...x)=>{const l=loc[n]??=gl.getUniformLocation(p,n);gl['uniform'+x.length+'f'](l,...x)};
    c.id=img.id;c.className=img.className;c.setAttribute('role','img');c.setAttribute('aria-label',img.alt);
    const o={c,u,visivel:true,sujo:i=>sobe(i,ims[i])};
    const mede=()=>{const d=Math.min(devicePixelRatio||1,dprMax),w=Math.round(c.clientWidth*d),h=Math.round(c.clientHeight*d);if(w&&(c.width!=w||c.height!=h)){c.width=w;c.height=h;gl.viewport(0,0,w,h)}u('res',c.width,c.height)};
    const desenha=t=>{mede();quadro(o,t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
    img.replaceWith(c);desenha(1);
    new IntersectionObserver(e=>o.visivel=e[0].isIntersecting).observe(c);
    c.addEventListener('webglcontextlost',()=>{o.fim=true;c.replaceWith(img)});
    const laco=ms=>{if(o.fim)return;if(o.visivel)desenha(ms/1000);if(!PARADO)requestAnimationFrame(laco)};
    if(PARADO){new ResizeObserver(()=>desenha(1)).observe(c);o.redesenha=()=>desenha(1)}else requestAnimationFrame(laco);
    return o;
  }catch(e){console.warn('Animação indisponível, usando imagem',e);return null}
}
/* ---- parque: nuvens correm, folhas balançam, profundidade segue o cursor, dia vira noite ---- */
const PARQUE=`uniform sampler2D t0,t1;uniform vec2 res,foc,mouse;uniform float t,noite,tarde,vento;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){
 float a=res.x/res.y,b=1.7768;vec2 k=(a>b?vec2(1.,b/a):vec2(a/b,1.))*.95;
 vec2 uv=foc*(1.-k)+v*k;
 float dep=texture2D(t1,uv).b;uv-=mouse*dep*vec2(.016,.009);
 vec3 m=texture2D(t1,uv).rgb;float s=t*1.2;
 vec2 w=vec2(sin(s+uv.x*11.+uv.y*8.)+.55*sin(s*2.3+uv.y*31.+uv.x*9.),.6*cos(s*1.1+uv.x*17.));
 vec2 q=uv+m.r*w*.0052*(1.+vento);
 vec3 c=texture2D(t0,q).rgb;
 if(m.g>.02){vec2 d=vec2(-.055,.004);float p1=fract(t/34.),p2=fract(p1+.5);vec2 a1=uv+d*(p1-.5),a2=uv+d*(p2-.5);
  vec3 c1=texture2D(t1,a1).g>.6?texture2D(t0,a1).rgb:c,c2=texture2D(t1,a2).g>.6?texture2D(t0,a2).rgb:c;
  c=mix(c,mix(c1,c2,abs(2.*p1-1.)),smoothstep(.3,.9,m.g));}
 vec2 sol=vec2(.078,.31),ds=(uv-sol)*vec2(b,1.);float an=atan(ds.y,ds.x),r=length(ds);
 float ray=n(vec2(an*7.+t*.08,t*.12))*n(vec2(an*15.-t*.06,3.));
 c+=vec3(1.,.82,.45)*ray*smoothstep(1.1,.05,r)*.42*(1.-noite);
 c*=mix(vec3(1.),vec3(1.12,.82,.66),tarde);
 float L=dot(c,vec3(.3,.59,.11));vec3 nt=mix(c,vec3(L),.6)*vec3(.17,.27,.56)*1.05;
 float jan=smoothstep(.772,.782,uv.x)*(1.-smoothstep(.886,.893,uv.x))*smoothstep(.515,.53,uv.y)*(1.-smoothstep(.75,.757,uv.y));
 vec2 g=(uv-vec2(.83,.66))*vec2(b,1.);
 nt=mix(nt,c*vec3(1.2,1.,.72),jan)+vec3(1.,.62,.2)*exp(-dot(g,g)*16.)*.34*(1.-jan)*(1.-m.g);
 vec2 sg=uv*vec2(b,1.)*46.,ci=floor(sg);float e=h(ci);vec2 so=fract(sg)-.5-(vec2(h(ci+7.),h(ci+3.))-.5)*.6;
 nt+=step(.86,e)*smoothstep(.12*e,0.,length(so))*(.55+.45*sin(t*2.+e*90.))*smoothstep(.55,1.,m.g)*(1.-L*.6);
 vec2 lu=(uv-vec2(.7,.17))*vec2(b,1.);float ld=length(lu);
 nt=mix(nt,vec3(1.,.97,.86)*(.9+.1*n(lu*60.)),smoothstep(.062,.058,ld)*m.g)+vec3(.55,.68,1.)*exp(-ld*7.)*.3*m.g;
 for(int i=0;i<9;i++){float f=float(i);vec2 fp=vec2(fract(.13*f+.05+.03*sin(t*.4+f)+.02*sin(t*.9+f*2.)),.62+.03*f+.03*sin(t*.6+f*1.7));vec2 fd=(uv-fp)*vec2(b,1.);nt+=vec3(1.,.9,.35)*exp(-dot(fd,fd)*9000.)*max(0.,sin(t*1.4+f*2.1));}
 c=mix(c,nt,noite);gl_FragColor=vec4(c,1.);}`;
/* ---- mascotes: olham, piscam, respiram, mexem orelhas; letreiro brilha; lama opcional ---- */
const PETS=`uniform sampler2D t0,t1,t2;uniform vec2 res,olhoD,olhoG;uniform float t,piscaD,piscaG,feliz,angD,angG,orelha,lama,alt;
vec2 rot(vec2 q,vec2 piv,float a,vec2 c,float r){float w=1.-smoothstep(.45*r,r,distance(q,c));a*=w;vec2 d=q-piv;float s=sin(a),k=cos(a);return vec2(k*d.x-s*d.y,s*d.x+k*d.y)-d;}
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
vec3 olho(vec2 q,vec2 c,vec2 l,float r,vec3 a,vec3 b){vec2 o=c+l*vec2(9.,6.5),d=q-o;float D=length(d);
 vec3 k=vec3(.98,.95,.945)*mix(.74,1.,smoothstep(-28.,-8.,q.y-c.y));
 vec3 i=mix(a,b,smoothstep(-r*.7,r*.95,d.y))*(.9+.2*n(vec2(atan(d.y,d.x)*9.,D*.1)));
 i=mix(vec3(.05,.02,.02),i,smoothstep(r,r-3.,D));i=mix(vec3(.015,.01,.012),i,smoothstep(-1.,1.,D-r*(.66+.1*feliz)));
 k=mix(i,k,smoothstep(-1.,1.,D-r));
 k=mix(vec3(1.),k,smoothstep(-1.,1.,length(d-vec2(9.,-9.))-5.4));k=mix(vec3(1.),k,smoothstep(-1.,1.,length(d+vec2(8.,11.))-1.8));return k;}
void main(){
 vec2 p=vec2(160.+v.x*1260.,-40.+v.y*alt);vec2 q=p;
 q+=rot(p,vec2(600.,450.),-angD,vec2(585.,205.),335.);
 q+=rot(p,vec2(930.,500.),-angG,vec2(990.,320.),245.);
 q.y+=sin(t*2.1)*3.2*smoothstep(330.,430.,p.y)*(1.-smoothstep(470.,545.,p.y));
 q+=rot(p,vec2(470.,90.),sin(t*2.6)*.05+feliz*.1*sin(t*9.),vec2(410.,200.),125.);
 q+=rot(p,vec2(1075.,320.),orelha*.3,vec2(1140.,300.),95.);
 q+=rot(p,vec2(915.,245.),-orelha*.16,vec2(920.,175.),75.);
 q.y-=sin(t*7.)*3.*(.35+feliz)*(1.-smoothstep(25.,62.,distance(p,vec2(578.,350.))));
 vec2 u=(q-vec2(160.,-40.))/vec2(1260.,1064.);
 vec4 c=texture2D(t0,u);if(u.x<0.||u.y<0.||u.x>1.||u.y>1.)c=vec4(0.);
 vec2 e=texture2D(t1,u).rg;
 if(e.g>.004){bool cao=q.x<800.;vec2 cc;float r;vec3 lid,la,lb;
  if(q.x<650.){cc=vec2(576.,144.);r=24.5;la=vec3(.93,.55,.27);lb=vec3(.99,.76,.5);}else if(cao){cc=vec2(723.,198.);r=24.5;la=vec3(.87,.43,.14);lb=vec3(.98,.66,.37);}else if(q.x<935.){cc=vec2(884.,313.);r=22.5;la=vec3(.85,.71,.65);lb=vec3(.98,.9,.85);}else{cc=vec2(992.,367.);r=24.;la=vec3(.94,.82,.76);lb=vec3(.85,.71,.65);}
  vec3 k=cao?olho(q,cc,olhoD,r,vec3(.24,.07,.02),vec3(1.,.62,.05)):olho(q,cc,olhoG,r,vec3(.07,.2,.06),vec3(.6,.82,.24));
  c.rgb=mix(c.rgb,k,e.r);
  float bl=cao?piscaD:piscaG;if(bl>.01){float x=(q.x-cc.x)/34.,y=cc.y-40.+bl*(62.-13.*x*x*feliz)+x*x*7.*(1.-feliz);
   vec2 pe=q-cc;lid=mix(la,lb,smoothstep(-34.,30.,pe.y))*(.9+.16*n(vec2(pe.x*.42+pe.y*.12,pe.y*.07+pe.x*.03)));lid*=1.-.13*exp(-pow((pe.y+14.-x*x*9.)/5.,2.));
   float cob=smoothstep(1.,-1.,q.y-y);c.rgb=mix(c.rgb,lid,cob*e.g);
   if(bl>.8){c.rgb=mix(c.rgb,lid*1.04,e.g*smoothstep(-1.,1.,q.y-y));}
   c.rgb=mix(c.rgb,vec3(.07,.03,.03),e.g*smoothstep(3.6,1.8,abs(q.y-y)));}}
 if(lama>.5){float s=texture2D(t2,u).a;float g=n(q*.045)*.6+n(q*.13)*.4;float k=smoothstep(.25,.5,s*(.55+g))*step(q.y,600.);
  float L=dot(c.rgb,vec3(.3,.59,.11));c.rgb=mix(c.rgb,(vec3(.30,.17,.08)*(.65+.7*g)+L*.16)*c.a,k*.94);}
 else{float f=q.x+q.y*.7-mod(t*520.,5200.)+500.;float L=dot(c.rgb,vec3(.33));
  c.rgb+=c.a*step(560.,q.y)*smoothstep(.5,.85,L)*exp(-f*f*.0006)*.55;}
 if(lama>.5)c*=step(p.y,572.);
 gl_FragColor=c;}`;
/* Estado de humor: para onde olham, quando piscam, carinho */
function humor(){return{olho:[0,0],alvo:[0,0],oD:[0,0],oG:[0,0],pD:0,pG:0,bD:2,bG:3.3,feliz:0,carinho:0,ang:0,orelha:0,to:4,
 passo(o,t){const s=this,q=(b)=>{const x=t-b;return x>0&&x<.26?Math.sin(x/.26*Math.PI):0};
  if(PARADO)t=1;
  if(t>s.bD+.26)s.bD=t+1.6+Math.random()*3.5;if(t>s.bG+.26)s.bG=t+2+Math.random()*4;if(t>s.to+.6)s.to=t+2.5+Math.random()*4;
  s.carinho*=.97;s.feliz+=((s.carinho>.25?1:0)-s.feliz)*.09;
  for(const[k,v]of[['oD',.13],['oG',.08]])for(const i of[0,1])s[k][i]+=(s.alvo[i]-s[k][i])*v;
  const x=t-s.to;s.orelha=x>0&&x<.6?Math.sin(x*31)*(1-x/.6):0;
  o.u('t',t);o.u('olhoD',...s.oD);o.u('olhoG',...s.oG);o.u('feliz',s.feliz);
  o.u('piscaD',Math.max(PARADO?0:q(s.bD),s.feliz));o.u('piscaG',Math.max(PARADO?0:q(s.bG),s.feliz));
  o.u('angD',PARADO?0:Math.sin(t*.9)*.028+s.oD[0]*.045+s.feliz*Math.sin(t*5)*.03);
  o.u('angG',PARADO?0:Math.sin(t*.8+1.4)*.026+s.oG[0]*.035-s.feliz*.05);o.u('orelha',s.orelha)},
 mira(el,x,y){const r=el.getBoundingClientRect(),dx=(x-r.left-r.width*.5)/(r.width*.55),dy=(y-r.top-r.height*.24)/(r.height*.45),l=Math.hypot(dx,dy)||1,k=Math.min(1,l)/l;this.alvo=[dx*k,dy*k]}}}
return{
 parque:(img,est)=>monta(img,PARQUE,['assets/parque.jpg','assets/mapa.png'],1.25,(o,t)=>{o.u('t',t);o.u('foc',...est.foc);o.u('mouse',...est.m);o.u('noite',est.noite);o.u('tarde',est.tarde);o.u('vento',est.vento||0)}),
 pets:(img,hm,lama)=>monta(img,PETS,['assets/logo.webp','assets/olhos.png',...(lama?[lama]:[])],2,(o,t)=>{hm.passo(o,t);o.u('lama',lama?1:0);o.u('alt',lama?860:1064);if(lama&&lama.mudou){o.sujo(2);lama.mudou=false}}),
 humor};
})();
