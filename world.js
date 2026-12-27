"use strict";
const W = {};
const SKYF = "\nuniform sampler2D uSky;uniform vec3 uSkm;\nvec2 skyuv(vec3 d){float az=atan(d.x,-d.z)/3.14159265;float el=degrees(asin(clamp(d.y,-1.,1.)));return vec2(az*2.25+.5,clamp((50.-el*1.6)/51.5,0.,.995));}\nvec3 untone(vec3 v){vec3 y=pow(v,vec3(2.2))*.985;vec3 a=2.51-2.43*y,b=.03-.59*y;return (-b+sqrt(b*b+4.*a*.14*y))/(2.*a)/.82;}\nvec3 nightc(vec3 c){c*=uSkm;float l=dot(c,vec3(.3,.5,.2));return mix(c,mix(vec3(l),c,.30)*vec3(.17,.17,.42),uNight);}\nvec3 fogs(vec3 d,float lod){d=normalize(vec3(d.x,max(d.y,.004)+.012,d.z));vec3 c=untone(textureLod(uSky,skyuv(d),lod).rgb);return nightc(c);}\n";
const VS_SKY = HEAD + "out vec2 vP;void main(){vP=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(vP,1.,1.);}";
const FS_SKY = HEAD + LIGHT + SKYF + "in vec2 vP;out vec4 o;uniform mat4 uIV;uniform vec4 uIP;\nfloat h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\nvoid main(){vec3 d=normalize(mat3(uIV)*vec3(vP.x*uIP.x+uIP.z,vP.y*uIP.y+uIP.w,-1.));vec3 c=untone(texture(uSky,skyuv(d)).rgb);vec3 day=c;\n c=nightc(c);\n if(uNight>0.&&d.y>.03){vec2 g=vec2(atan(d.x,-d.z),asin(d.y))*46.;vec2 i=floor(g),f=fract(g)-.5;float r=h2(i);vec2 k=vec2(h2(i+3.1),h2(i+7.7))-.5;float s=exp(-dot(f-k*.6,f-k*.6)*260.)*step(.80,r);float cl=smoothstep(.55,.12,dot(day,vec3(.33)));c+=vec3(1.,.93,.85)*s*cl*uNight*smoothstep(.03,.25,d.y)*(1.2+.6*sin(uTime*3.+r*90.));}\n o=vec4(tone(c*uDim),1.);}";
const VS_GND = HEAD + "layout(location=0) in vec2 aP;uniform mat4 uVP,uSM;out vec3 vW;out vec4 vS;void main(){vW=vec3(aP.x,0.,aP.y);vS=uSM*vec4(vW,1.);gl_Position=uVP*vec4(vW,1.);}";
const FS_GND = HEAD + LIGHT + SKYF + "in vec3 vW;in vec4 vS;out vec4 o;uniform sampler2D uG;uniform vec4 uRect;uniform vec4 uRing;uniform vec3 uRingc;uniform vec4 uAo[2];uniform vec4 uLd;uniform vec3 uLd2,uLd3;\nfloat g1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float gn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(g1(i),g1(i+vec2(1.,0.)),f.x),mix(g1(i+vec2(0.,1.)),g1(i+vec2(1.,1.)),f.x),f.y);}\nvoid main(){vec2 u=(vW.xz-uRect.xy)/uRect.zw;vec4 t=texture(uG,u);vec2 e=abs(u-.5);float in_=1.-smoothstep(.47,.5,max(e.x,e.y));vec3 far=pow(vec3(.36,.32,.45),vec3(2.2));vec3 alb=mix(far,pow(t.rgb,vec3(2.2)),in_);float lamp=t.a*in_;if(uLd.a>0.){float a=gn(vW.xz*.9)*.6+gn(vW.xz*2.7)*.4,b=gn(vW.xz*vec2(7.,11.));float rd=smoothstep(2.05,1.45,abs(vW.z+.1+.22*sin(vW.x*.7)+.10*sin(vW.x*2.3)));vec3 g=mix(uLd.rgb,uLd2,smoothstep(.25,.75,a));g*=.86+.28*b;vec3 p=uLd3*(.88+.20*gn(vW.xz*vec2(3.,9.))+.10*b);alb=mix(g,p,rd*.92);if(uLd.a>1.5){vec2 q=vW.xz*.8+vec2(uTime*.10,uTime*.07);float c1=abs(gn(q*1.6)-.5),c2=abs(gn(q*2.3+4.7-uTime*.12)-.5);alb*=1.+1.5*pow(clamp(1.-min(c1,c2)*7.,0.,1.),2.2);}lamp=1.;in_=0.;}if(uSnow>0.){float lum=dot(t.rgb,vec3(.33));float nz=sin(vW.x*3.1+sin(vW.z*2.3))*sin(vW.z*2.7+1.3)*.5+.5;alb=mix(alb,vec3(.52,.64,.88),uSnow*mix(1.,mix(.42+.38*nz,.96,smoothstep(.26,.40,lum)),in_));}\n vec3 v=normalize(uEye-vW);float ao=1.;for(int i=0;i<2;i++){vec2 d=(vW.xz-uAo[i].xy)/uAo[i].z;ao*=1.-uAo[i].w*exp(-dot(d,d)*1.6);}\n float sh=shad(vS);vec3 n=vec3(0.,1.,0.);vec3 c=alb*(uLc*(uL.y*mix(.10,.86,sh)*mix(.45,1.,ao))+uBc*uB.y*.6*ao+mix(uSkyG,uSkyT,1.)*.62*ao+plight(vW,n)*1.4);\n c+=alb*vec3(1.,.66,.30)*((1.-lamp)*2.6*uPow*(.5+.5*uNight));\n float fr=pow(1.-max(v.y,0.),5.);vec3 r=reflect(-v,n);c+=mix(uEh*.9,vec3(.16,.14,.42),uNight)*(fr*.34*in_*(.35+.65*sh)*ao);\n float d=length(vW.xz-uRing.xy);float w=uRing.z*.10+.12;float k=exp(-pow((d-uRing.z)/w,2.))+.35*smoothstep(uRing.z,uRing.z*.4,d)*0.+.25*exp(-pow((d-uRing.z*.75)/(w*2.),2.));c+=uRingc*(k*uRing.w);\n float l=length(uEye-vW);c=mix(fogs(-v,3.),c,exp(-max(l-12.,0.)*.030));o=vec4(tone(c*mix(uDim,1.,.25)),1.);}";
const VS_BLD = HEAD + "\nlayout(location=0) in vec3 aS;layout(location=1) in vec3 aN;layout(location=2) in vec4 iA;layout(location=3) in vec4 iB;layout(location=4) in vec4 iC;layout(location=5) in vec4 iD;\nuniform mat4 uVP,uSM;uniform vec4 uWv[7];out vec3 vW,vN,vQ;flat out vec3 vH;flat out vec4 vC,vD;flat out float vLit;out vec4 vS;\nvoid main(){vec3 h=iB.xyz;vec3 p=aS*h-(aS-aN)*iB.w;p.y+=h.y;vQ=p;vH=h;vC=iC;vD=iD;float c=cos(iA.w),s=sin(iA.w);vec3 w=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z)+iA.xyz;vN=vec3(c*aN.x+s*aN.z,aN.y,-s*aN.x+c*aN.z);vW=w;vS=uSM*vec4(w+vN*.02,1.);\n float l=0.;for(int i=0;i<7;i++){float d=distance(iA.xz,uWv[i].xy);l=max(l,smoothstep(uWv[i].z,uWv[i].z-.8,d));}vLit=l;gl_Position=uVP*vec4(w,1.);}";
const FS_BLD = HEAD + LIGHT + SKYF + "\nin vec3 vW,vN,vQ;flat in vec3 vH;flat in vec4 vC,vD;flat in float vLit;in vec4 vS;out vec4 o;\nfloat h1(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}\nvoid main(){vec3 n=normalize(vN),v=normalize(uEye-vW);vec3 alb=vC.rgb;int st=int(vC.a+.5);float ro=.6;vec3 em=vec3(0.),spec=vec3(0.);vec3 an=abs(n);bool side=an.y<.5;float gl=0.;\n float gy=vQ.y+0.;if(side&&st<3){float hw;float U;vec2 f=vec2(0.);bool xf=abs(vQ.x)/vH.x<abs(vQ.z)/vH.z;U=xf?vQ.x:vQ.z;hw=xf?vH.x:vH.z;float cw=vD.y,fh=vD.z,g=.24;float nc=max(1.,floor(hw*2./cw));float nr=max(1.,floor((vH.y*2.-g-.10)/fh));vec2 c=vec2((U+hw)/(hw*2.)*nc,(gy-g)/((vH.y*2.-g-.10)/nr));vec2 id=floor(c);vec2 q=fract(c)-.5;vec2 aw=fwidth(c)+1e-4;float lod=clamp((max(aw.x,aw.y)-.30)*2.4,0.,1.);\n  vec2 wz=st==0?vec2(.27,.31):st==1?vec2(.46,.27):vec2(.42,.43);vec2 m2=1.-smoothstep(wz-aw*.7,wz+aw*.7,abs(q));float m=m2.x*m2.y;float cov=wz.x*wz.y*4.;m=mix(m,cov,lod);float inr=step(0.,c.y)*step(c.y,nr)*step(0.,c.x)*step(c.x,nc);m*=inr;\n  // recessed window shading, sill highlight\n  float ed=smoothstep(wz.y,wz.y-.12,q.y)*.55+.45;float r=h1(vec3(id,vD.x+(xf?3.:9.)+(n.z+n.x>0.?1.:5.)));float r2=h1(vec3(id.yx+7.,vD.x*1.7));\n  vec3 glass=mix(vec3(.05,.07,.16),vec3(.10,.13,.28),q.y+.5);gl=m*(1.-.0*lod);\n  float on=step(r,.66)*vLit;on=max(on,step(r,.035)*.8);on=mix(on,.62*vLit+.03,lod);vec3 lc=r2<.72?mix(vec3(1.,.48,.13),vec3(1.,.70,.32),r2/.72):r2<.86?vec3(.55,.85,1.):vec3(1.,.55,.62);lc=mix(lc,vec3(1.,.72,.38),lod);\n  alb=mix(alb*(1.-.22*inr*(1.-lod)*(1.-smoothstep(.0,.16,abs(abs(q.y)-wz.y-.05)))*0.),glass,m*ed);em=lc*(m*on*(1.15+.55*uNight)*(.55+.45*ed)*(.7+.6*r2));\n  // floor lines\n  if(st==0){float ln=1.-smoothstep(.0,aw.y*1.2+.03,abs(q.y+.46));alb*=1.-.18*ln*(1.-lod);}\n  // shopfront\n  if(gy<g){float s=fract(U/.34+vD.x);float a2=fwidth(U/.34);float dm=smoothstep(.0,a2,s-.06)*smoothstep(.0,a2,.94-s);float w=dm*step(.02,gy)*step(gy,.15);alb=mix(vC.rgb*.62,vec3(.06,.07,.14),w);em=vec3(1.,.74,.42)*w*vLit*1.6;float aw2=step(.155,gy)*step(gy,.205);vec3 ac=vD.x<.33?vec3(.86,.16,.16):vD.x<.66?vec3(.08,.46,.55):vec3(.95,.55,.10);ac=mix(ac,vec3(.95,.9,.85),step(.5,fract(U/.085)));alb=mix(alb,ac,aw2);gl=w;}\n }\n if(st==5){em=vC.rgb*(.12+2.4*vLit);alb=vC.rgb*.3;}\n if(!side&&n.y>0.&&st<3){vec2 e=vH.xz-abs(vQ.xz);float d=min(e.x,e.y);alb=mix(alb*1.02,mix(vec3(.30,.27,.38),alb,.35),smoothstep(.05,.07,d));alb*=mix(.72,1.,smoothstep(.06,.26,d)*.6+.4);}\n float ao=side?mix(.30,1.,smoothstep(0.,1.5,vW.y)):1.;float sh=shad(vS);float dl=max(dot(n,uL),0.)*sh;float db=max(dot(n,uB),0.);\n alb*=.86;if(uSnow>0.){alb=mix(alb,vec3(.70,.80,1.),uSnow*smoothstep(.30,.70,n.y));if(side&&st<3){float sl=fract((gy-.24)/vD.z);alb=mix(alb,vec3(.74,.84,1.),uSnow*.75*(1.-smoothstep(.04,.10,sl)));}}vec3 c=alb*(uLc*dl*.92+uBc*db*1.35+mix(uSkyG,uSkyT,n.y*.5+.5)*(.66*ao)+plight(vW,n));\n vec3 r=reflect(-v,n);float fr=.05+.95*pow(1.-max(dot(n,v),0.),5.);c+=fogs(vec3(r.x,abs(r.y),r.z),3.)*(fr*mix(.10,.85,gl)*ao);c+=em;\n float l=length(uEye-vW);c=mix(fogs(-v,3.5),c,exp(-max(l-13.,0.)*.026));o=vec4(tone(c*uDim),1.);}";
const VS_INST = VS_MESH.replace("uniform mat4 uM,uVP,uSM;", "layout(location=5) in vec4 i0;layout(location=6) in vec4 i1;layout(location=7) in vec4 i2;layout(location=8) in vec4 iT;uniform mat4 uVP,uSM;").replace("void main(){", "void main(){mat4 uM=mat4(vec4(i0.x,i1.x,i2.x,0.),vec4(i0.y,i1.y,i2.y,0.),vec4(i0.z,i1.z,i2.z,0.),vec4(i0.w,i1.w,i2.w,1.));").replace("vC=vec4(pow(aC.rgb,vec3(2.2)),aC.a)", "vC=vec4(pow(aC.rgb,vec3(2.2))*iT.rgb,aC.a)");
const VS_QUAD = HEAD + "layout(location=0) in vec2 aP;uniform mat4 uVP,uM;out vec2 vU;out vec3 vW;void main(){vU=aP*.5+.5;vec4 w=uM*vec4(aP,0.,1.);vW=w.xyz;gl_Position=uVP*w;}";
const FS_SIGN = HEAD + LIGHT + "in vec2 vU;in vec3 vW;out vec4 o;uniform sampler2D uT;uniform float uOn;void main(){vec4 t=texture(uT,vec2(vU.x,1.-vU.y));vec3 off=vec3(.055,.05,.10);vec3 c=mix(off*(1.+envf(vec3(0.,.3,.95),.4)*.6),pow(t.rgb,vec3(2.2))*(1.6+.5*uNight),uOn*t.a);c+=pow(t.rgb,vec3(2.2))*uOn*.10;float l=length(uEye-vW);c=mix(vec3(.9,.5,.5)*mix(1.,.2,uNight),c,exp(-max(l-10.,0.)*.018));o=vec4(tone(c*uDim),1.);}";
const FS_BEAM = HEAD + "in vec2 vU;in vec3 vW;out vec4 o;uniform vec4 uCol;uniform float uT2;uniform int uK;\nfloat n1(float x){return fract(sin(x*127.1)*43758.5453);}float ns(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(n1(i),n1(i+1.),f);}\nvoid main(){float a=0.;vec3 c=uCol.rgb;if(uK==0){float x=abs(vU.x*2.-1.);float st=ns(vU.x*26.+3.)*.6+ns(vU.x*60.-uT2*3.)*.4;float core=exp(-x*x*9.);a=(core*1.1+exp(-x*x*2.6)*(.25+.55*st))*smoothstep(0.,.06,vU.y)*(1.-.55*vU.y)*(1.-smoothstep(.85,1.,x));c=mix(c,vec3(1.,.97,.88),core*.85);float up=fract(vU.y*3.-uT2*2.6+st*2.);a*=.8+.5*smoothstep(.6,1.,up);}\n if(uK==1){vec2 p=vU*2.-1.;float r=length(p),th=atan(p.y,p.x);float ray=ns(th*7.+uT2*.6)*.6+ns(th*17.-uT2*.9)*.4;a=pow(max(1.-r,0.),1.6)*(.35+1.1*ray*ray);}\n if(uK==2){vec2 p=vU*2.-1.;float th=atan(p.y,p.x),r=length(p);float k=ns(th*38.+floor(uT2*18.)*7.3);a=smoothstep(.62,.95,k)*smoothstep(.45,1.15,r);}\n a*=uCol.a;o=vec4(c*a,0.);}";
const THEMES = {
  dusk: { sky: "sky.webp", Lc: [2.5, 2.32, 2.1], Bc: [1.55, 0.74, 0.58], skyT: [0.52, 0.58, 1.05], skyG: [0.5, 0.3, 0.34], night: 0.22, snow: 0, eh: [1.05, 0.55, 0.48], es: [0.2, 0.3, 0.8], eg: [0.16, 0.11, 0.24], skm: [0.92, 0.86, 0.96] },
  snow: { sky: "sky_day.webp", Lc: [1.95, 1.95, 2.05], Bc: [0.8, 0.95, 1.35], skyT: [0.42, 0.6, 1.05], skyG: [0.34, 0.44, 0.66], night: 0, snow: 1, eh: [0.62, 0.78, 1.05], es: [0.18, 0.4, 0.98], eg: [0.3, 0.38, 0.58], skm: [0.46, 0.62, 0.92] },
  lava: { sky: "sky_lava.webp", Lc: [2.35, 1.85, 1.55], Bc: [2.2, 0.8, 0.3], skyT: [0.62, 0.38, 0.48], skyG: [0.64, 0.27, 0.16], night: 0.14, snow: 0, eh: [1.15, 0.46, 0.2], es: [0.34, 0.12, 0.2], eg: [0.3, 0.09, 0.07], skm: [0.95, 0.8, 0.8] },
  // 新地方：没有楼房和街道，换成草地或者海底，远近摆上景物
  farm: { land: 1, sky: "sky_farm.webp", Lc: [2.75, 2.55, 2.1], Bc: [1.2, 1.05, 0.72], skyT: [0.5, 0.72, 1.05], skyG: [0.46, 0.56, 0.3], night: 0, snow: 0, eh: [0.8, 0.95, 1], es: [0.2, 0.46, 1], eg: [0.24, 0.4, 0.16], skm: [1, 1.04, 1.06], g: [[0.24, 0.5, 0.13, 1], [0.42, 0.68, 0.2], [0.72, 0.52, 0.32]], post: 10512442, amb: [1.02, 1, 0.96] },
  sea: { land: 2, sky: "sky_sea.webp", Lc: [1.85, 2.15, 2.2], Bc: [0.55, 1.05, 1.35], skyT: [0.24, 0.56, 0.9], skyG: [0.5, 0.52, 0.4], night: 0, snow: 0, eh: [0.4, 0.92, 1], es: [0.08, 0.42, 0.9], eg: [0.4, 0.46, 0.36], skm: [0.78, 0.92, 0.98], g: [[0.62, 0.47, 0.22, 2], [0.8, 0.62, 0.32], [0.86, 0.7, 0.4]], post: 15922943, amb: [0.9, 1, 1.04] },
  night: { sky: "sky.webp", Lc: [2.75, 2.65, 2.75], Bc: [1.25, 0.9, 1.55], skyT: [0.56, 0.62, 1.22], skyG: [0.44, 0.34, 0.6], night: 0.8, snow: 0, eh: [0.75, 0.5, 0.85], es: [0.2, 0.24, 0.8], eg: [0.18, 0.12, 0.34] }
};
W.skies = {};
W.theme = (name) => {
  const t = THEMES[name], e = E.env;
  W.th = name;
  for (const k of ["Lc", "Bc", "skyT", "skyG", "eh", "es", "eg", "snow"]) e[k] = t[k];
  e.skm = t.skm || [1, 1, 1];
  W.baseNight = t.night;
  if (W.skies[t.sky]) W.sky = W.skies[t.sky];
};
W.need = async (name) => {
  const t = THEMES[name];
  try {
    await Promise.all([W.skies[t.sky] || grab(t.sky).then((b) => createImageBitmap(new Blob([b], { type: "image/webp" }))).then((i) => {
      if (!W.skies[t.sky]) W.addSky(t.sky, i);
    }), ...LAND[name] ? [...new Set(LAND[name].map((e) => e[0]))].map((n) => W.pic(n)) : []]);
    return true;
  } catch (x) {
    console.error(x);
    return false;
  }
}, W.has = (name) => W.skies[THEMES[name].sky] && (!LAND[name] || LAND[name].every((e) => W.pt[e[0]]));
W.pt = {};
W.pic = async (n) => {
  if (W.pt[n]) return W.pt[n];
  if (n[0] === "~") return W.pt[n] = E.tex(hillArt(n), { mip: true, pre: true });
  const b = await grab("pic/d_".concat(n, ".webp")), i = await createImageBitmap(new Blob([b], { type: "image/webp" }));
  return W.pt[n] = E.tex(i, { mip: true, pre: true });
};
const LAND = {
  farm: [["~hill1", -9, -26, 5.2, 1.2], ["~hill2", 8, -23, 4.6, 0.6], ["~hill1", 1, -19, 3.4, -0.2], ["tree", -10.5, -12, 2.7], ["tree", 10.8, -12.5, 2.9], ["tree", 7.6, -10, 2.1], ["barn", -6.4, -8.6, 2.5], ["tree", -2.9, -11, 1.9], ["tractor", 3.3, -7.4, 1.15], ["corn", 8.3, -6.6, 1, 0, 0, 0.05], ["corn", 9.4, -6.8, 1.1, 0, 0, 0.05], ["corn", 7.3, -6.9, 0.95, 0, 0, 0.05], ["cow", -8.6, -5.4, 0.95], ["sheep", 5.6, -4.2, 0.62], ["sheep", 6.6, -4.6, 0.55], ["chick", -5, -3.3, 0.36], ["chick", -5.7, -3.5, 0.3], ["sunflower", -7.2, -3.6, 0.85, 0, 0, 0.06], ["sunflower", -8, -3.9, 0.95, 0, 0, 0.06], ["sunflower", 7.4, -3.5, 0.85, 0, 0, 0.06], ["sunflower", 8.3, -3.8, 0.95, 0, 0, 0.06], ["wheat", -0.9, -6.4, 0.75, 0, 0, 0.07], ["wheat", 0.3, -6.8, 0.8, 0, 0, 0.07], ["wheat", -9.2, 2.6, 1, 0, 0, 0.07], ["sunflower", 9, 2.4, 1.05, 0, 0, 0.06]],
  sea: [["~rays", -5, -14, 8.8, 0.3], ["~rays", 6.5, -17, 10.2, 0.5], ["~reef1", -8, -22, 5, 1.2], ["~reef2", 9, -20, 4.6, 0.8], ["weed", -9.4, -9, 2.5, 0, 0, 0.12], ["weed", 9.8, -9.5, 2.7, 0, 0, 0.12], ["coral", -6.4, -7, 1.6], ["coral", 6.7, -7.4, 1.8], ["stone", -3.4, -7.8, 1.3], ["weed", 2.6, -8.4, 1.5, 0, 0, 0.14], ["weed", -2, -9.2, 1.7, 0, 0, 0.14], ["octo", 8.4, -5.2, 0.85], ["shell", -5.4, -3.6, 0.45], ["shell", 5.9, -3.5, 0.42], ["coral", -8.4, -3.9, 1.05], ["coral", 8.3, -3.4, 0.8], ["weed", -9.4, 2.4, 1.6, 0, 0, 0.12], ["coral", 9.3, 2.5, 1.1], ["dolphin", 0, -13, 1.2, 5.6, 0.55], ["turtle", 9, -10.5, 0.95, 4.4, -0.32], ["tropic", 3, -8.5, 0.5, 3.7, 0.7], ["fish", 6, -9, 0.45, 3.2, 0.62], ["tropic", -6, -11, 0.55, 5, -0.6], ["puffer", 12, -7.6, 0.5, 4.7, -0.38], ["fish", -3, -12, 0.5, 6.2, 0.5]]
};
const hillArt = (n) => {
  const c = document.createElement("canvas");
  c.width = 1024;
  c.height = 512;
  const x = c.getContext("2d");
  if (n === "~rays") {
    for (let i = 0; i < 7; i++) {
      const a = 90 + i * 125 + i * 53 % 40, w = 26 + i * 37 % 46, g = x.createLinearGradient(0, 0, 0, 512);
      g.addColorStop(0, "rgba(225,255,255,.42)");
      g.addColorStop(0.7, "rgba(200,245,255,.12)");
      g.addColorStop(1, "rgba(200,245,255,0)");
      x.fillStyle = g;
      x.beginPath();
      x.moveTo(a, 0);
      x.lineTo(a + w, 0);
      x.lineTo(a + w * 2 - 120, 512);
      x.lineTo(a - 150, 512);
      x.fill();
    }
    return c;
  }
  const r = rng(n === "~hill1" ? 3 : n === "~hill2" ? 8 : n === "~reef1" ? 5 : 12), sea = n[1] === "r", C = sea ? [["#2f7fb4", "#1c5f98"], ["#3a93b8", "#2473a0"]] : [["#8fd06a", "#4f9c46"], ["#a8dc74", "#63ae4c"]];
  [0, 1].forEach((k) => {
    const g = x.createLinearGradient(0, 120 + k * 90, 0, 512);
    g.addColorStop(0, C[k][0]);
    g.addColorStop(1, C[k][1]);
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(0, 512);
    const a = r() * 6;
    for (let i = 0; i <= 64; i++) {
      const u = i / 64, h = Math.sin(u * Math.PI) ** 0.7 * (sea ? 330 - k * 110 : 300 - k * 100) * (0.8 + 0.2 * Math.sin(u * (sea ? 11 : 5) + a + k * 2));
      x.lineTo(u * 1024, 512 - h);
    }
    x.lineTo(1024, 512);
    x.fill();
  });
  if (!sea) {
    x.fillStyle = "rgba(40,110,50,.75)";
    for (let i = 0; i < 26; i++) {
      const u = 0.12 + r() * 0.76, y = 512 - Math.sin(u * Math.PI) ** 0.7 * (110 + r() * 130), s = 10 + r() * 14;
      x.beginPath();
      x.arc(u * 1024, y, s, 0, 7);
      x.arc(u * 1024 + s, y + 4, s * 0.8, 0, 7);
      x.fill();
    }
  }
  return c;
};
W.addSky = (file, img) => {
  W.skies[file] = E.tex(img, { mip: true, ws: E.gl.MIRRORED_REPEAT });
};
const VS_TOR = HEAD + "uniform mat4 uVP;uniform vec4 uC;uniform float uT2,uH;out vec2 vU;out float vF;void main(){int seg=32;int row=gl_VertexID/66,k=gl_VertexID%66;float a=float(k/2)/32.*6.2831853;float h=(float(row)+float(k&1))/12.;float R=uC.w*(.22+1.0*pow(h,1.35));vec2 w=vec2(sin(uT2*3.1+h*5.),cos(uT2*2.7+h*4.3))*.20*uC.w*h;vec3 p=vec3(uC.x+cos(a)*R+w.x,uC.y+h*uH,uC.z+sin(a)*R+w.y);vU=vec2(a,h);vF=sin(a);gl_Position=uVP*vec4(p,1.);}";
const FS_TOR = HEAD + "in vec2 vU;in float vF;out vec4 o;uniform float uT2,uA;uniform vec3 uK;float n1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n1(i),n1(i+vec2(1.,0.)),f.x),mix(n1(i+vec2(0.,1.)),n1(i+vec2(1.,1.)),f.x),f.y);}\nvoid main(){float s=vU.y*13.-vU.x*.95+uT2*7.;float a=ns(vec2(s,floor(vU.x*0.)+vU.y*3.))*.65+ns(vec2(s*2.7,vU.y*9.))*.35;a=smoothstep(.38,.80,a);a*=smoothstep(0.,.08,vU.y)*(1.-smoothstep(.80,1.,vU.y))*(.55+.45*vF);vec3 c=mix(uK,vec3(1.),a*.55);float al=min(1.,a*uA*1.55);o=vec4(c*al,al*.72);}";
const FS_PLATE = HEAD + "in vec2 vU;in vec3 vW;out vec4 o;uniform sampler2D uT;uniform vec4 uF;uniform float uA;uniform vec3 uTn;void main(){vec4 t=texture(uT,vec2(vU.x,1.-vU.y));t.rgb=mix(t.rgb*uTn,uF.rgb*t.a,uF.a);o=t*uA;}";
W.plate = (cv, o) => {
  const q = Object.assign({ p: [0, 0, 0], ry: 0, rz: 0, w: 1, h: 1, s: 1, f: [1, 1, 1, 0] }, o);
  W.setPlate(q, cv);
  W.plates.push(q);
  return q;
};
W.setPlate = (q, cv) => {
  if (q.tex) E.gl.deleteTexture(q.tex);
  q.tex = E.tex(cv, { mip: true, pre: true });
};
W.drawGlassy = () => {
  const gl = E.gl, m = W._m;
  W.plates = W.plates.filter((q) => {
    if (q.dead) {
      gl.deleteTexture(q.tex);
      return false;
    }
    return true;
  });
  W.torn = W.torn.filter((t) => !t.dead);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  gl.disable(gl.CULL_FACE);
  const ST = Stk.list(), all = [...W.plates.filter((q) => q.s >= 0.01).map((q) => [q.p[2], q]), ...ST.map((q) => [q.p[2], q])].sort((p, q) => p[0] - q[0]);
  if (all.length) {
    const u = W.pPlate;
    gl.useProgram(u.p);
    gl.uniformMatrix4fv(u.uVP, false, E.VP);
    gl.activeTexture(gl.TEXTURE0);
    gl.uniform1i(u.uT, 0);
    gl.bindVertexArray(W.vq);
    gl.uniform4f(u.uF, 1, 1, 1, 0);
    gl.uniform3f(u.uTn, 1, 1, 1);
    if (ST.length) {
      gl.bindTexture(gl.TEXTURE_2D, Stk.shadow());
      for (const q of ST) {
        const y = q.p[1] - q.s, k = clamp(1 - y * 0.22) * q.a;
        if (q.nosh || k < 0.05) continue;
        const z = q.s * Props.z(q) * (1.05 + Math.max(0, y) * 0.12);
        M4.trs(m, q.p[0], 0.03, q.p[2], -Math.PI / 2, 0, 0, z * q.w, z * 0.42, 1);
        gl.uniformMatrix4fv(u.uM, false, m);
        gl.uniform1f(u.uA, k * 0.8);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }
    for (const [, q] of all) {
      gl.bindTexture(gl.TEXTURE_2D, q.tex);
      if (q.set === "stk") {
        const k = clamp(q.sq, -0.4, 0.5), z = Props.z(q);
        M4.trs(m, q.p[0], q.p[1] + q.s * (z - 1), q.p[2], q.r[0], q.r[1], q.r[2], q.w * q.s * z * (1 - k * 0.5) * (q.fx || 1), q.s * z * (1 + k), 1);
        gl.uniform4fv(u.uF, q.f || [1, 1, 1, 0]);
        gl.uniform1f(u.uA, q.a);
      } else {
        M4.trs(m, q.p[0], q.p[1], q.p[2], 0, q.ry, q.rz, q.w * q.s, q.h * q.s, 1);
        gl.uniform4fv(u.uF, q.f);
        gl.uniform1f(u.uA, 1);
      }
      gl.uniformMatrix4fv(u.uM, false, m);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  }
  if (W.torn.length) {
    const u = W.pTor;
    gl.useProgram(u.p);
    gl.uniformMatrix4fv(u.uVP, false, E.VP);
    gl.bindVertexArray(W.vSky);
    for (const t of W.torn) {
      gl.uniform1f(u.uT2, E.time);
      gl.uniform3fv(u.uK, t.c || [0.62, 0.86, 1]);
      for (const [k, a] of [[0.72, 0.8], [1, 1]]) {
        gl.uniform4f(u.uC, t.p[0], t.p[1], t.p[2], t.r * k * E.big);
        gl.uniform1f(u.uH, t.h * (0.6 + 0.4 * E.big));
        gl.uniform1f(u.uA, t.a * a);
        for (let r = 0; r < 12; r++) gl.drawArrays(gl.TRIANGLE_STRIP, r * 66, 66);
      }
    }
  }
  gl.depthMask(true);
  gl.disable(gl.BLEND);
  gl.enable(gl.CULL_FACE);
  gl.bindVertexArray(null);
};
W.init = (skyImg) => {
  const gl = E.gl;
  W.addSky("sky.webp", skyImg);
  W.sky = W.skies["sky.webp"];
  W.theme("dusk");
  W.plates = [];
  W.pSky = E.prog(VS_SKY, FS_SKY);
  W.pGnd = E.prog(VS_GND, FS_GND);
  W.pBld = E.prog(VS_BLD, FS_BLD);
  W.pInst = E.prog(VS_INST, FS_MESH);
  W.pSign = E.prog(VS_QUAD, FS_SIGN);
  W.pBeam = E.prog(VS_QUAD, FS_BEAM);
  W.pTor = E.prog(VS_TOR, FS_TOR);
  W.pPlate = E.prog(VS_QUAD, FS_PLATE);
  W.torn = [];
  W.vSky = gl.createVertexArray();
  W.ring = [0, 0, 0, 0];
  W.ringc = [1, 0.8, 0.4];
  W.waves = Array.from({ length: 7 }, () => [0, 0, -5, 0]);
  W.ao = [[-2.5, 0, 1, 0], [2.5, 0, 1, 0]];
  W.build();
  W.ground();
  W.beams = [];
  const q = gl.createBuffer();
  W.vq = gl.createVertexArray();
  gl.bindVertexArray(W.vq);
  gl.bindBuffer(gl.ARRAY_BUFFER, q);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
};
const BCOL = [16178368, 15372152, 14255263, 5086640, 5531832, 10193622, 15118940, 15986680, 13199183, 7321542, 15770732].map(srgb);
W.build = () => {
  const r = rng(77), B = [], foot = [], T = [], C = [], L = [];
  W.lamps = L;
  const add = (x, y, z, w, h, d, col, st, o = {}) => {
    var _a;
    return B.push([x, y, z, o.ry || 0, w / 2, h / 2, d / 2, (_a = o.b) != null ? _a : 0.025, col[0], col[1], col[2], st, r(), o.cw || lerp(0.11, 0.17, r()), o.fh || lerp(0.13, 0.18, r()), 0]);
  };
  const tower = (x, z, w, d, h, near) => {
    const col = BCOL[r() * BCOL.length | 0], st = r() < 0.45 ? 0 : r() < 0.6 ? 1 : 2;
    foot.push([x, z, w, d, h]);
    const c2 = st === 2 ? srgb([3426703, 3108748, 5916566][r() * 3 | 0]) : col;
    const tier = h > 1.6 && r() < 0.5;
    if (tier) {
      const k = lerp(0.45, 0.72, r());
      add(x, 0, z, w, h * k, d, c2, st);
      add(x, h * k, z, w + 0.05, 0.05, d + 0.05, c2.map((v) => v * 0.8), 3);
      add(x, h * k, z, w * 0.72, h * (1 - k), d * 0.72, c2, st);
      add(x, h, z, w * 0.72 + 0.04, 0.05, d * 0.72 + 0.04, c2.map((v) => v * 0.85), 3);
      w *= 0.72;
      d *= 0.72;
    } else {
      add(x, 0, z, w, h, d, c2, st);
      add(x, h - 0.01, z, w + 0.045, 0.06, d + 0.045, c2.map((v) => v * 0.85), 3, { b: 0.015 });
    }
    const n = 1 + r() * 3 | 0;
    for (let i = 0; i < n; i++) {
      const s = lerp(0.1, 0.22, r());
      add(x + (r() - 0.5) * (w - 0.3), h, z + (r() - 0.5) * (d - 0.3), s, s * lerp(0.6, 1.3, r()) + 0.05, s * lerp(0.8, 1.3, r()), [0.55, 0.52, 0.62], 3, { b: 0.015 });
    }
    if (!near && r() < 0.35) {
      const a = lerp(0.4, 0.9, r());
      add(x, h, z, 0.028, a, 0.028, [0.75, 0.72, 0.8], 3, { b: 4e-3 });
      L.push([x, h + a, z, 2]);
    }
    return h;
  };
  const xs = [[0.95, 6.4], [7.6, 13], [14.2, 20], [21, 28]], zs = [[-2.5, -5], [-6, -8.8], [-9.9, -13.2], [-14.6, -19], [-21, -28], [-31, -42]];
  zs.forEach(([z0, z1], row) => {
    for (const sx of [-1, 1]) xs.forEach(([a, b], col) => {
      let x = a;
      while (x < b - 0.5) {
        const w = Math.min(b - x, lerp(0.85, 1.6, r()) * (1 + row * 0.12));
        let z = z0;
        const nz = row < 2 ? 2 : 1;
        for (let k = 0; k < nz; k++) {
          const d = (z0 - z1) / nz;
          const zc = z0 - d * (k + 0.5);
          const fz = Math.abs(zc);
          let h = row === 0 ? lerp(0.7, 1.55, r()) + k * 0.35 : row === 1 ? lerp(1.2, 2.5, r()) : row === 2 ? lerp(1.8, 3.7, r()) : row === 3 ? lerp(2.2, 5, r()) : lerp(3, 8, r() * r() + 0.1);
          if (row === 0 && k === 0 && r() < 0.16) {
            for (let i = 0; i < 3; i++) T.push([sx * (x + w * r()), zc + (r() - 0.5) * d * 0.7, lerp(0.45, 0.75, r()), r() < 0.6 ? 0 : 1]);
          } else if (!(sx < 0 && row === 2 && col === 0 && x < 5.2 && x > 1.6)) tower(sx * (x + w / 2), zc, w - 0.12, d - 0.12, h);
        }
        x += w;
      }
    });
  });
  for (const sx of [-1, 1]) {
    for (const [x, z, h] of [[7.4, 3.6, 1.25], [8.9, 3.3, 1.7], [10.6, 3.5, 1.4], [9.2, 5.2, 2.2], [11.4, 5.4, 2.6], [12.6, 3.4, 1.9]]) tower(sx * x, z, 1.25, 1.2, h, true);
  }
  for (let i = -13; i <= 13; i++) {
    if (Math.abs(i) < 1) continue;
    const x = i * 0.98;
    T.push([x + r() * 0.2, -2.16, lerp(0.42, 0.6, r()), r() < 0.75 ? 0 : 1]);
    if (Math.abs(x) > 5.2 || i % 2) T.push([x + 0.3 + r() * 0.2, 2.25, lerp(0.42, 0.6, r()), r() < 0.75 ? 0 : 1]);
  }
  for (let i = -6; i <= 6; i++) {
    const x = i * 2.1 + 1.05;
    for (const z of [-1.95, 2]) {
      add(x, 0, z, 0.03, 0.74, 0.03, [0.2, 0.2, 0.32], 3, { b: 6e-3 });
      add(x, 0.73, z + (z < 0 ? 0.06 : -0.06), 0.05, 0.03, 0.17, [0.2, 0.2, 0.32], 3, { b: 0.01 });
      L.push([x, 0.72, z + (z < 0 ? 0.11 : -0.11), 1]);
    }
  }
  for (let z = -4; z > -26; z -= 2.4) for (const s of [-1, 1]) L.push([s * 0.85, 0.7, z, 1]);
  const tc = srgb(16773596), or = srgb(16747068);
  add(0, 0, -27, 2.4, 1.6, 2.4, tc, 1);
  add(0, 1.6, -27, 1.7, 3.2, 1.7, tc, 2);
  add(0, 4.8, -27, 2, 0.22, 2, or, 5);
  add(0, 5, -27, 1.1, 2.3, 1.1, tc, 2);
  add(0, 7.3, -27, 1.35, 0.16, 1.35, or, 5);
  add(0, 7.4, -27, 0.36, 1.5, 0.36, tc, 3);
  W.star = [0, 9.6, -27];
  for (let i = 0; i < 22; i++) {
    const x = lerp(-13, 13, r());
    if (Math.abs(x) < 5.4) continue;
    const lane = r() < 0.5;
    C.push([x, lane ? -0.95 : 0.95, lane ? Math.PI / 2 : -Math.PI / 2, pick2(r)]);
  }
  for (let i = 0; i < 9; i++) C.push([r() < 0.5 ? -0.38 : 0.38, lerp(-3, -24, r()), 0, pick2(r)]);
  function pick2(q) {
    return [16734780, 16761405, 4962536, 16777215, 8115055, 11832575].map(srgb)[q() * 6 | 0];
  }
  W.signs = [[-4.55, 2.62, -5.25], [4.7, 2.62, -5.2], [-1.62, 2.02, -4.7], [1.66, 2.1, -4.75], [-6.9, 2.95, -5.4], [7, 2.95, -5.4]].map((p, i) => ({ p, w: 0.66, h: 0.42, on: 0, ry: -p[0] * 0.045, i }));
  W.signs.forEach((s) => {
    const c = document.createElement("canvas");
    c.width = 384;
    c.height = 242;
    const x = c.getContext("2d");
    x.fillStyle = "#1d1838";
    x.fillRect(0, 0, 384, 242);
    x.setLineDash([16, 14]);
    x.strokeStyle = "#7a6fc0";
    x.lineWidth = 6;
    x.beginPath();
    x.roundRect(18, 18, 348, 206, 26);
    x.stroke();
    x.font = '900 150px "GameLatin","GameHan",sans-serif';
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.fillStyle = "#7a6fc0";
    x.fillText("?", 192, 128);
    s.blank = E.tex(c, { mip: true });
  });
  W.signs.forEach((s) => {
    const [x, y, z] = s.p;
    add(x, y - s.h - 0.06, z - 0.05, s.w * 2 + 0.14, s.h * 2 + 0.12, 0.1, srgb(2893904), 3, { ry: s.ry, b: 0.03 });
    for (const k of [-0.6, 0.6]) add(x + k * s.w, 0, z - 0.16, 0.07, y - s.h + 0.1, 0.07, srgb(2893904), 3, { b: 0.01 });
  });
  W.B = B;
  W.T = T;
  W.C = C;
  W.foot = foot;
  W.set = { 0: W.boxes(B) };
  for (const k in THEMES) if (THEMES[k].land) {
    B.length = 0;
    const w = srgb(THEMES[k].post), P = B.slice();
    W.signs.forEach((s) => {
      const [x, y, z] = s.p;
      add(x, y - s.h - 0.07, z - 0.05, s.w * 2 + 0.2, s.h * 2 + 0.16, 0.1, w, 3, { ry: s.ry, b: 0.04 });
      for (const q of [-0.6, 0.6]) add(x + q * s.w, 0, z - 0.16, 0.13, y - s.h + 0.1, 0.13, w.map((v) => v * 0.8), 3, { b: 0.03 });
    });
    W.set[THEMES[k].land] = W.boxes(B);
    void P;
  }
  W.inst();
};
W.boxes = (B) => {
  const gl = E.gl, S = [], I = [], ix = {};
  const cs = [];
  for (let i = 0; i < 8; i++) cs.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]);
  cs.forEach((s, i) => {
    for (let a = 0; a < 3; a++) {
      ix[i + "_" + a] = S.length / 6;
      const n = [0, 0, 0];
      n[a] = s[a];
      S.push(...s, ...n);
    }
  });
  const V = (k) => ({ s: S.slice(k * 6, k * 6 + 3), n: S.slice(k * 6 + 3, k * 6 + 6) }), P = (k) => {
    const v = V(k);
    return v.s.map((q, i) => q - (q - v.n[i]) * 0.2);
  };
  const tri = (a, b2, c) => {
    const p = P(a), q = P(b2), r = P(c), u = q.map((x, i) => x - p[i]), v = r.map((x, i) => x - p[i]), n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const m = p.map((x, i) => x + q[i] + r[i]);
    n[0] * m[0] + n[1] * m[1] + n[2] * m[2] > 0 ? I.push(a, b2, c) : I.push(a, c, b2);
  };
  for (let a = 0; a < 3; a++) for (const s of [0, 1]) {
    const f = [0, 1, 2, 3, 4, 5, 6, 7].filter((i) => (i >> a & 1) === s).map((i) => ix[i + "_" + a]);
    tri(f[0], f[1], f[2]);
    tri(f[1], f[3], f[2]);
  }
  for (let a = 0; a < 3; a++) for (let i = 0; i < 8; i++) {
    if (i >> a & 1) continue;
    const j = i | 1 << a, b2 = (a + 1) % 3, c = (a + 2) % 3;
    const p = ix[i + "_" + b2], q = ix[j + "_" + b2], u = ix[i + "_" + c], v = ix[j + "_" + c];
    tri(p, q, u);
    tri(q, v, u);
  }
  for (let i = 0; i < 8; i++) tri(ix[i + "_0"], ix[i + "_1"], ix[i + "_2"]);
  const va = gl.createVertexArray();
  gl.bindVertexArray(va);
  let b = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(S), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  b = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  B.sort((p, q) => q[2] - p[2]);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(B.flat()), gl.STATIC_DRAW);
  for (let i = 0; i < 4; i++) {
    gl.enableVertexAttribArray(2 + i);
    gl.vertexAttribPointer(2 + i, 4, gl.FLOAT, false, 64, i * 16);
    gl.vertexAttribDivisor(2 + i, 1);
  }
  b = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(I), gl.STATIC_DRAW);
  W.ni = I.length;
  gl.bindVertexArray(null);
  return { va, n: B.length };
};
W.inst = () => {
  const gl = E.gl, M = E.models.prop;
  W.I = [];
  const mk = (part, list, mat) => {
    if (!list.length) return;
    const p = M.part[part], a = gl.createVertexArray(), old = p.vao;
    gl.bindVertexArray(old);
    const vb = gl.getVertexAttrib(0, gl.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING), off = gl.getVertexAttribOffset(0, gl.VERTEX_ATTRIB_ARRAY_POINTER), ib = gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING);
    gl.bindVertexArray(a);
    gl.bindBuffer(gl.ARRAY_BUFFER, vb);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, true, 16, off);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.BYTE, true, 16, off + 8);
    gl.enableVertexAttribArray(2);
    gl.vertexAttribPointer(2, 1, gl.UNSIGNED_BYTE, true, 16, off + 11);
    gl.enableVertexAttribArray(3);
    gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 16, off + 12);
    const d = new Float32Array(list.length * 16);
    list.forEach(([m2, t], i) => d.set([m2[0], m2[4], m2[8], m2[12], m2[1], m2[5], m2[9], m2[13], m2[2], m2[6], m2[10], m2[14], t[0], t[1], t[2], 1], i * 16));
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, d, gl.STATIC_DRAW);
    for (let i = 0; i < 4; i++) {
      gl.enableVertexAttribArray(5 + i);
      gl.vertexAttribPointer(5 + i, 4, gl.FLOAT, false, 64, i * 16);
      gl.vertexAttribDivisor(5 + i, 1);
    }
    gl.bindVertexArray(null);
    W.I.push({ p, vao: a, n: list.length, mat: MAT[mat != null ? mat : p.mat] });
  };
  const m = (x, y, z, ry, s) => M4.trs(new Float32Array(16), x, y, z, 0, ry, 0, s, s, s), r = rng(5), one = [1, 1, 1];
  const tr = W.T.map((t) => [m(t[0], 0, t[1], r() * 6, t[2]), [lerp(0.85, 1.15, r()), lerp(0.9, 1.1, r()), 1], t[3]]);
  mk("treeA", tr.filter((t) => !t[2]));
  mk("treeB", tr.filter((t) => t[2]));
  mk("trunk", tr.map((t) => [t[0], one]));
  const c = W.C.map((k) => [m(k[0], 0, k[1], k[2], 0.62), k[3]]);
  mk("carb", c, 0);
  mk("carg", c.map((k) => [k[0], one]), 0);
  mk("carw", c.map((k) => [k[0], one]));
};
W.ground = () => {
  const S = 2048, R = [-11, -13, 22, 22], k = S / 22, c = document.createElement("canvas");
  c.width = c.height = S;
  const x = c.getContext("2d");
  const X = (v) => (v - R[0]) * k, Z = (v) => (v - R[1]) * k;
  const rect = (a, b2, w, h, col) => {
    x.fillStyle = col;
    x.fillRect(X(a), Z(b2), w * k, h * k);
  };
  const r = rng(3);
  rect(-11, -13, 22, 22, "#7d7499");
  x.globalAlpha = 0.1;
  x.strokeStyle = "#2b2450";
  x.lineWidth = 2;
  for (let i = -11; i < 11; i += 0.25) {
    x.beginPath();
    x.moveTo(X(i), 0);
    x.lineTo(X(i), S);
    x.moveTo(0, Z(i - 2));
    x.lineTo(S, Z(i - 2));
    x.stroke();
  }
  x.globalAlpha = 1;
  const road = (a, b2, w, h) => {
    rect(a - 0.05, b2 - 0.05, w + 0.1, h + 0.1, "#c9c2d8");
    rect(a, b2, w, h, "#3b3759");
  };
  for (const cx of [0, -7, 7]) road(cx - 0.72, -13, 1.44, cx ? 22 : 14.8);
  for (const z of [-5.5, -9.35]) road(-11, z - 0.42, 22, 0.84);
  road(-11, -1.65, 22, 3.3);
  for (const cx of [0, -7, 7]) rect(cx - 0.72, -13, 1.44, cx ? 22 : 14.6, "#3b3759");
  for (const z of [-5.5, -9.35]) rect(-11, z - 0.42, 22, 0.84, "#3b3759");
  rect(-11, -1.65, 22, 3.3, "#3b3759");
  for (let i = 0; i < 9e3; i++) {
    x.fillStyle = r() < 0.5 ? "rgba(255,255,255,.028)" : "rgba(10,0,30,.05)";
    const q = r() * 5 + 1;
    x.fillRect(r() * S, r() * S, q, q);
  }
  const dash = (x0, z0, x1, z1, col, w, d) => {
    x.strokeStyle = col;
    x.lineWidth = w;
    x.setLineDash(d || []);
    x.beginPath();
    x.moveTo(X(x0), Z(z0));
    x.lineTo(X(x1), Z(z1));
    x.stroke();
    x.setLineDash([]);
  };
  for (const [a, b2] of [[-11, -7.9], [-6.1, -1.1], [1.1, 6.1], [7.9, 11]]) {
    dash(a, -0.04, b2, -0.04, "#ffc95c", 4);
    dash(a, 0.04, b2, 0.04, "#ffc95c", 4);
    dash(a, -0.82, b2, -0.82, "#e9e4f5", 4, [44, 34]);
    dash(a, 0.82, b2, 0.82, "#e9e4f5", 4, [44, 34]);
  }
  for (const cx of [0, -7, 7]) {
    dash(cx, -13, cx, -2.4, "#ffc95c", 4, [40, 30]);
  }
  const zebra = (cx, z, w, n, vert) => {
    for (let i = 0; i < n; i++) {
      const o = (i - (n - 1) / 2) * 0.2;
      vert ? rect(cx - w / 2, z + o - 0.05, w, 0.1, "#f1edf8") : rect(cx + o - 0.05, z - w / 2, 0.1, w, "#f1edf8");
    }
  };
  for (const cx of [0, -7, 7]) {
    zebra(cx, -1.98, 0.42, 7);
    zebra(cx - 0.98, 0, 0.36, 15, true);
    zebra(cx + 0.98, 0, 0.36, 15, true);
  }
  for (const [mx, mz] of [[-4.1, 0.5], [3.6, -0.4], [5.2, 1.2], [-3, -1.2], [-9.2, 0.4], [9.4, -0.5]]) {
    x.fillStyle = "#3a3554";
    x.beginPath();
    x.arc(X(mx), Z(mz), 11, 0, 7);
    x.fill();
    x.strokeStyle = "#6a6488";
    x.lineWidth = 2;
    x.stroke();
  }
  for (const z of [-2.16, 2.24]) for (const [a, b2] of [[-11, -8.1], [-5.9, -1.15], [1.15, 5.9], [8.1, 11]]) {
    x.fillStyle = "#4f9b6a";
    x.beginPath();
    x.roundRect(X(a), Z(z - 0.1), (b2 - a) * k, 0.2 * k, 9);
    x.fill();
  }
  x.save();
  x.translate(X(0), Z(4.6));
  for (const [q, col] of [[2.2, "#a69cc0"], [2.05, "#776d98"], [1.95, "#a69cc0"]]) {
    x.fillStyle = col;
    x.beginPath();
    x.arc(0, 0, q * k, 0, 7);
    x.fill();
  }
  x.fillStyle = "#ffb648";
  x.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5, q = (i % 2 ? 0.75 : 1.6) * k;
    x.lineTo(Math.cos(a) * q, Math.sin(a) * q);
  }
  x.fill();
  x.restore();
  const sh = (f, blur, off, al) => {
    x.save();
    x.shadowColor = "rgba(16,8,48,".concat(al, ")");
    x.shadowBlur = blur;
    x.shadowOffsetX = 5e3;
    x.fillStyle = "#000";
    for (const b2 of W.foot) {
      if (b2[0] < -13 || b2[0] > 13 || b2[1] < -15) continue;
      x.beginPath();
      f(b2, off);
      x.fill();
    }
    x.restore();
  };
  sh((b2) => x.rect(X(b2[0] - b2[2] / 2) - 5e3, Z(b2[1] - b2[3] / 2), b2[2] * k, b2[3] * k), 46, 0, 0.75);
  sh((b2) => {
    const dx = 0.6 * b2[4], dz = -0.83 * b2[4], a = X(b2[0] - b2[2] / 2) - 5e3, e = X(b2[0] + b2[2] / 2) - 5e3, t2 = Z(b2[1] - b2[3] / 2), u = Z(b2[1] + b2[3] / 2), p = dx * k, q = dz * k;
    x.moveTo(a, u);
    x.lineTo(a, t2);
    x.lineTo(a + p, t2 + q);
    x.lineTo(e + p, t2 + q);
    x.lineTo(e + p, u + q);
    x.lineTo(e, u);
    x.closePath();
  }, 18, 0, 0.42);
  const im = x.getImageData(0, 0, S, S), c2 = document.createElement("canvas");
  c2.width = c2.height = 256;
  const y = c2.getContext("2d");
  y.fillStyle = "#000";
  y.fillRect(0, 0, 256, 256);
  y.globalCompositeOperation = "lighter";
  const k2 = 256 / 22;
  for (const l of W.lamps) if (l[3] === 1) {
    const a = (l[0] - R[0]) * k2, b2 = (l[2] - R[1]) * k2, g = y.createRadialGradient(a, b2, 0, a, b2, 1.5 * k2);
    g.addColorStop(0, "rgba(255,255,255,.75)");
    g.addColorStop(0.4, "rgba(255,255,255,.25)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    y.fillStyle = g;
    y.fillRect(0, 0, 256, 256);
  }
  const L = y.getImageData(0, 0, 256, 256).data;
  const D = im.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) D[(j * S + i) * 4 + 3] = 255 - L[((j >> 3) * 256 + (i >> 3)) * 4];
  const gl = E.gl, t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, S, S, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array(D.buffer));
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  if (E.aniso) gl.texParameterf(gl.TEXTURE_2D, E.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 8);
  W.gt = t;
  W.rect = R;
  W.vg = gl.createVertexArray();
  gl.bindVertexArray(W.vg);
  const b = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-140, 40, 140, 40, -140, -160, 140, -160]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
};
W.setSign = (i, text, color, latin) => {
  const s = W.signs[i], c = document.createElement("canvas");
  c.width = 384;
  c.height = 242;
  const x = c.getContext("2d");
  x.fillStyle = color[1];
  x.fillRect(0, 0, 384, 242);
  x.strokeStyle = color[0];
  x.lineWidth = 9;
  x.beginPath();
  x.roundRect(16, 16, 352, 210, 26);
  x.stroke();
  x.shadowColor = color[0];
  x.shadowBlur = 26;
  x.stroke();
  let fs = 170;
  const f = () => x.font = "900 ".concat(fs, "px ").concat(latin ? '"GameLatin"' : '"GameHan"', ',"Noto Sans SC",sans-serif');
  f();
  while (x.measureText(text).width > 310 && fs > 40) {
    fs -= 6;
    f();
  }
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = "#fff";
  x.fillText(text, 192, latin ? 122 : 128);
  x.fillText(text, 192, latin ? 122 : 128);
  const gl = E.gl;
  if (s.tex) gl.deleteTexture(s.tex);
  s.tex = E.tex(c, { mip: true });
  s.target = 1;
  s.t0 = E.time;
};
W.resetSigns = () => W.signs.forEach((s) => {
  s.on = 0;
  s.target = 0;
});
W.step = (dt) => {
  for (const s of W.signs) {
    if (s.target && s.on < 1) {
      s.on = Math.min(1, s.on + dt * 1.4);
    }
  }
  W.wheelA = (W.wheelA || 0) + dt * 0.25 * (0.15 + E.env.pow);
};
W.beam = (p, w, h, col, k = 0, o = {}) => {
  const b = Object.assign({ p, w, h, col, k, a: 1, t: 0 }, o);
  W.beams.push(b);
  return b;
};
W.draw = () => {
  const gl = E.gl, e = E.env;
  gl.enable(gl.CULL_FACE);
  gl.enable(gl.DEPTH_TEST);
  gl.frontFace(gl.CCW);
  const sky = (u2) => {
    gl.activeTexture(gl.TEXTURE1);
    gl.bindTexture(gl.TEXTURE_2D, W.sky);
    gl.uniform1i(u2.uSky, 1);
    gl.uniform3fv(u2.uSkm, e.skm);
  };
  const th = THEMES[W.th], land = th.land || 0, bx = W.set[land];
  let u = W.pBld;
  E.useLight(u);
  sky(u);
  gl.uniform4fv(u["uWv[0]"], W.waves.flatMap((w) => w.slice(0, 4)));
  const bare = W.bare && land;
  if (!bare) {
    gl.bindVertexArray(bx.va);
    gl.drawElementsInstanced(gl.TRIANGLES, W.ni, gl.UNSIGNED_SHORT, 0, bx.n);
  }
  u = W.pGnd;
  E.useLight(u);
  sky(u);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, W.gt);
  gl.uniform1i(u.uG, 0);
  gl.uniform4fv(u.uRect, W.rect);
  gl.uniform4fv(u.uRing, W.ring);
  gl.uniform3fv(u.uRingc, W.ringc);
  gl.uniform4fv(u["uAo[0]"], W.ao.flat());
  gl.uniform4fv(u.uLd, land ? th.g[0] : ZERO4);
  gl.uniform3fv(u.uLd2, land ? th.g[1] : [0, 0, 0]);
  gl.uniform3fv(u.uLd3, land ? th.g[2] : [0, 0, 0]);
  gl.bindVertexArray(W.vg);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  const m = W._m || (W._m = new Float32Array(16)), lit = e.pow;
  if (!land) {
    u = W.pInst;
    E.useLight(u);
    gl.uniform4fv(u.uFlash, ZERO4);
    gl.uniform4fv(u.uTint, ZERO4);
    gl.uniform1f(u.uGood, 0);
    gl.uniform1f(u.uHue, 0);
    gl.uniform1f(u.uBelly, 0);
    gl.uniform4fv(u.uCut, ZERO4);
    gl.uniform1i(u.uKind, 0);
    for (const i of W.I) {
      gl.uniform4f(u.uMa, i.mat[0], i.mat[1], i.mat[2], i.mat[3]);
      gl.uniform4f(u.uMb, 0, 0, 0, 0);
      gl.uniform3fv(u.uLo, i.p.lo);
      gl.uniform3fv(u.uSz, i.p.sz);
      gl.bindVertexArray(i.vao);
      gl.drawElementsInstanced(gl.TRIANGLES, i.p.ic, gl.UNSIGNED_SHORT, i.p.io, i.n);
    }
    u = E.mesh;
    E.useLight(u);
    const P = E.models.prop.part, wx = -3.45, wy = 2.45, wz = -11.6, ws = 1.75, wr = 0.28;
    const dp = (p, x, y, z, ry, rz, s, o) => E.drawPart(u, p, M4.trs(m, x, y, z, 0, ry, rz, s, s, s), o);
    dp(P.wheel, wx, wy, wz, wr, W.wheelA, ws, { emi: 1, mat: 1, tint: [1, 0.8, 0.62, 0.35] });
    dp(P.wstand, wx, wy, wz, wr, 0, ws, { mat: 1 });
    for (let i = 0; i < 12; i++) {
      const a = W.wheelA + i * Math.PI / 6, cx = Math.cos(a) * ws, cy = Math.sin(a) * ws;
      const x = wx + cx * Math.cos(wr), z = wz - cx * Math.sin(wr);
      dp(P.gond, x, wy + cy, z, wr, 0, ws * 0.95, { mat: 0, tint: [...[[1, 0.25, 0.2], [1, 0.68, 0.12], [0.15, 0.62, 0.85], [0.55, 0.35, 0.95]][i % 4], 1] });
      if (lit > 0.05) E.immediate.push({ p: [x, wy + cy, z + 0.2], s: 0.3, c: [[1, 0.5, 0.4], [1, 0.8, 0.35], [0.4, 0.85, 1], [0.75, 0.6, 1]][i % 4], a: lit * 0.85 });
    }
    dp(P.star, W.star[0], W.star[1], W.star[2], E.time * 0.6, 0, 1.5, { emi: 1, flash: [1, 0.72, 0.25, 0.25 + lit * 0.35] });
    if (lit > 0.02) E.immediate.push({ p: [W.star[0], W.star[1], W.star[2] + 0.5], s: 2.6, c: [1, 0.75, 0.35], a: lit * 0.8 });
  }
  u = W.pSign;
  E.useLight(u);
  gl.disable(gl.CULL_FACE);
  gl.bindVertexArray(W.vq);
  gl.activeTexture(gl.TEXTURE0);
  if (!bare) for (const s of W.signs) {
    const fl = s.on < 1 && s.on > 0 ? Math.sin(E.time * 60) > -0.2 ? s.on : 0.1 : s.on;
    M4.trs(m, s.p[0], s.p[1], s.p[2] + 0.012, 0, s.ry, 0, s.w, s.h, 1);
    const live = s.tex && s.target;
    gl.bindTexture(gl.TEXTURE_2D, live ? s.tex : s.blank);
    gl.uniform1i(u.uT, 0);
    gl.uniform1f(u.uOn, live ? fl : 0.42);
    gl.uniformMatrix4fv(u.uM, false, m);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  gl.enable(gl.CULL_FACE);
  if (!land) for (const l of W.lamps) {
    if (l[3] === 2) {
      E.immediate.push({ p: [l[0], l[1], l[2]], s: 0.16, c: [1, 0.25, 0.2], a: 0.5 + 0.5 * Math.sin(E.time * 2.4 + l[0] * 3) });
    } else {
      let k = 0;
      for (const w of W.waves) k = Math.max(k, smooth(w[2], w[2] - 1, Math.hypot(l[0] - w[0], l[2] - w[1])));
      if (k > 0.02) E.immediate.push({ p: [l[0], l[1], l[2]], s: 0.24, c: [1, 0.72, 0.36], a: k * 0.9 });
    }
  }
};
W.drawSky = () => {
  const gl = E.gl, u = W.pSky;
  E.useLight(u);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, W.sky);
  gl.uniform1i(u.uSky, 1);
  gl.uniform3fv(u.uSkm, E.env.skm);
  const V = E.V;
  gl.uniformMatrix4fv(u.uIV, false, new Float32Array([V[0], V[4], V[8], 0, V[1], V[5], V[9], 0, V[2], V[6], V[10], 0, 0, 0, 0, 1]));
  const P = E.P;
  gl.uniform4f(u.uIP, 1 / P[0], 1 / P[5], P[8] / P[0], P[9] / P[5]);
  gl.depthFunc(gl.LEQUAL);
  gl.depthMask(false);
  gl.bindVertexArray(W.vSky);
  gl.disable(gl.CULL_FACE);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
  gl.enable(gl.CULL_FACE);
  gl.depthMask(true);
  gl.depthFunc(gl.LESS);
  W.drawLand();
};
W.drawLand = () => {
  var _a;
  const L = LAND[W.th];
  if (!L) return;
  const gl = E.gl, u = W.pPlate, m = W._m, t = E.time, A = THEMES[W.th].amb, d = lerp(1, (_a = E.env.dim) != null ? _a : 1, 0.9) * lerp(1, 0.45, E.env.night);
  gl.useProgram(u.p);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  gl.disable(gl.CULL_FACE);
  gl.uniformMatrix4fv(u.uVP, false, E.VP);
  gl.activeTexture(gl.TEXTURE0);
  gl.uniform1i(u.uT, 0);
  gl.uniform4f(u.uF, 1, 1, 1, 0);
  gl.uniform1f(u.uA, 1);
  gl.bindVertexArray(W.vq);
  const S = W._ls && W._ls.k === W.th ? W._ls.L : (W._ls = { k: W.th, L: L.slice().sort((a, b) => a[2] - b[2]) }).L;
  gl.bindTexture(gl.TEXTURE_2D, Stk.shadow());
  gl.uniform3f(u.uTn, 1, 1, 1);
  for (const [n, x, z, s, y, mv] of S) if (n[0] !== "~" && !mv) {
    M4.trs(m, x, 0.03, z, -Math.PI / 2, 0, 0, s * 1.1, s * 0.34, 1);
    gl.uniformMatrix4fv(u.uM, false, m);
    gl.uniform1f(u.uA, 0.55);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  gl.uniform1f(u.uA, 1);
  for (const [n, x, z, s, y = 0, mv, sw] of S) {
    const q = W.pt[n];
    if (!q) continue;
    const far = clamp((-z - 8) / 30), k = d * (1 - far * 0.12), hz = E.env.eh;
    gl.uniform3f(u.uTn, A[0] * k, A[1] * k, A[2] * k);
    gl.uniform4f(u.uF, hz[0], hz[1], hz[2], n === "~rays" ? 0 : W.th === "sea" ? 0.1 + far * 0.55 : far * 0.3);
    gl.uniform1f(u.uA, n === "~rays" ? 0.55 + 0.25 * Math.sin(t * 0.7 + x) : 1);
    let X = x, Y = y + s * (n[0] === "~" ? 0.55 : 0.93), f = 1, r = 0;
    if (mv) {
      const W_ = 16 - z * 0.5, p = ((t * mv + x + 400) % (W_ * 2) + W_ * 2) % (W_ * 2);
      X = p - W_;
      Y = y + Math.sin(t * 0.9 + x) * 0.25;
      f = mv > 0 ? -1 : 1;
      r = Math.sin(t * 2 + x) * 0.05;
    }
    if (sw) r = Math.sin(t * 1.3 + x) * sw;
    M4.trs(m, X + (sw ? r * -s : 0), Y, z, 0, 0, r, s * (n === "~rays" ? 1.5 : n[0] === "~" ? 3.4 : 1) * f, s, 1);
    gl.bindTexture(gl.TEXTURE_2D, q);
    gl.uniformMatrix4fv(u.uM, false, m);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }
  gl.uniform3f(u.uTn, 1, 1, 1);
  gl.bindVertexArray(null);
  gl.depthMask(true);
  gl.disable(gl.BLEND);
  gl.enable(gl.CULL_FACE);
  if (W.th === "sea" && Math.random() < 0.1) {
    const x = rand(-9, 9), z = rand(-9, 2);
    E.spawn({ p: [x, 0.1, z], v: [rand(-0.1, 0.1), rand(0.7, 1.4), 0], img: 3, s: rand(0.05, 0.16), life: rand(2.5, 4), c: [0.85, 1, 1], a: 0.7, add: 0.3 });
  }
};
W.drawBeams = (dt) => {
  if (!W.beams.length) return;
  const gl = E.gl, u = W.pBeam, m = W._m;
  gl.useProgram(u.p);
  gl.uniformMatrix4fv(u.uVP, false, E.VP);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.depthMask(false);
  gl.disable(gl.CULL_FACE);
  gl.bindVertexArray(W.vq);
  const V = E.V;
  W.beams = W.beams.filter((b) => !b.dead);
  for (const b of W.beams) {
    b.t += dt;
    if (b.step) b.step(b, dt);
    if (b.a <= 2e-3) continue;
    gl.uniform4f(u.uCol, b.col[0], b.col[1], b.col[2], b.a);
    gl.uniform1f(u.uT2, b.t);
    gl.uniform1i(u.uK, b.k);
    if (b.k === 0) {
      const a = Math.atan2(E.eye[0] - b.p[0], E.eye[2] - b.p[2]);
      M4.trs(m, b.p[0], b.p[1] + b.h / 2, b.p[2], 0, a, 0, b.w, b.h / 2, 1);
    } else if (b.k === 1) {
      m[0] = V[0] * b.w;
      m[1] = V[4] * b.w;
      m[2] = V[8] * b.w;
      m[3] = 0;
      m[4] = V[1] * b.w;
      m[5] = V[5] * b.w;
      m[6] = V[9] * b.w;
      m[7] = 0;
      m[8] = V[2];
      m[9] = V[6];
      m[10] = V[10];
      m[11] = 0;
      m[12] = b.p[0];
      m[13] = b.p[1];
      m[14] = b.p[2];
      m[15] = 1;
    } else {
      gl.uniformMatrix4fv(u.uVP, false, M4.id());
      gl.disable(gl.DEPTH_TEST);
      M4.trs(m, 0, 0, 0, 0, 0, 0);
    }
    gl.uniformMatrix4fv(u.uM, false, m);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    if (b.k === 2) {
      gl.uniformMatrix4fv(u.uVP, false, E.VP);
      gl.enable(gl.DEPTH_TEST);
    }
  }
  gl.depthMask(true);
  gl.disable(gl.BLEND);
  gl.enable(gl.CULL_FACE);
  gl.bindVertexArray(null);
};
