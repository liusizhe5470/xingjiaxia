"use strict";
const W = {};
const SKYF = "\nuniform sampler2D uSky;uniform vec3 uSkm;uniform vec2 uSn;\nvec2 skyuv(vec3 d){float az=atan(d.x,-d.z)/3.14159265;float el=degrees(asin(clamp(d.y,-1.,1.)));return vec2(az*2.25+.5,clamp((50.-el*1.6)/51.5,0.,.995));}\nvec3 untone(vec3 v){vec3 y=pow(v,vec3(2.2))*.985;vec3 a=2.51-2.43*y,b=.03-.59*y;return (-b+sqrt(b*b+4.*a*.14*y))/(2.*a)/.82;}\nvec3 nightc(vec3 c){c*=uSkm;c/=1.+c*uSn.x*.8;float l=dot(c,vec3(.3,.5,.2));return mix(c,mix(vec3(l),c,.30)*vec3(.17,.17,.42),uSn.x);}\nvec3 fogs(vec3 d,float lod){d=normalize(vec3(d.x,max(d.y,.004)+.012,d.z));vec3 c=untone(textureLod(uSky,skyuv(d),lod).rgb);return nightc(c);}\n";
const VS_SKY = HEAD + "out vec2 vP;void main(){vP=vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.);gl_Position=vec4(vP,1.,1.);}";
const FS_SKY = HEAD + LIGHT + SKYF + "in vec2 vP;out vec4 o;uniform mat4 uIV;uniform vec4 uIP;\nfloat h2(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}\nvoid main(){vec3 d=normalize(mat3(uIV)*vec3(vP.x*uIP.x+uIP.z,vP.y*uIP.y+uIP.w,-1.));float up=clamp((degrees(asin(clamp(d.y,-1.,1.)))-30.)*.35,0.,7.);vec3 c=untone(texture(uSky,skyuv(d),up).rgb);vec3 day=c;\n c=nightc(c);\n if(uSn.y>0.&&d.y>.03){vec2 g=vec2(atan(d.x,-d.z),asin(d.y))*46.;vec2 i=floor(g),f=fract(g)-.5;float r=h2(i);vec2 k=vec2(h2(i+3.1),h2(i+7.7))-.5;float s=exp(-dot(f-k*.6,f-k*.6)*260.)*step(.80,r);float cl=smoothstep(.55,.12,dot(day,vec3(.33)));c+=vec3(1.,.93,.85)*s*cl*uSn.y*smoothstep(.03,.25,d.y)*(1.2+.6*sin(uTime*3.+r*90.));}\n o=vec4(tone(c*uDim),1.);}";
const VS_GND = HEAD + "layout(location=0) in vec3 aP;layout(location=1) in vec3 aN;uniform mat4 uVP,uSM;out vec3 vW,vN;out vec4 vS;void main(){vW=aP;vN=aN;vS=uSM*vec4(aP,1.);gl_Position=uVP*vec4(aP,1.);}";
const WAVE = "uniform vec4 uWv[7];uniform float uAll;float litat(vec2 p){if(uAll>.5)return 1.;float l=0.;for(int i=0;i<7;i++){float d=distance(p,uWv[i].xy);l=max(l,smoothstep(uWv[i].z,uWv[i].z-.8,d));}return l;}";
const FS_GND = (k) => HEAD + LIGHT + WAVE + "in vec3 vW,vN;in vec4 vS;out vec4 o;uniform sampler2D uG,uN,uTx;uniform vec4 uRing;uniform vec3 uRingc;uniform vec4 uAo[2];uniform vec4 uKi;uniform vec3 uHz;\nfloat g1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}float gn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uN,(i+f+.5)*.00390625,0.).r;}\nfloat ln(float d,float w){float a=fwidth(d)*.8+1e-4;return (1.-smoothstep(w-a,w+a,d))*min(1.,w/a*1.2);}\nvec3 sheet(vec2 uv){vec3 e=textureLod(uG,uv,0.).rgb;return e*e*4.;}\nfloat star5(vec2 p,float r,float k){const vec2 a=vec2(.809017,-.587785),b=vec2(-.809017,-.587785);p.x=abs(p.x);p-=2.*max(dot(a,p),0.)*a;p-=2.*max(dot(b,p),0.)*b;p.x=abs(p.x);p.y-=r;vec2 q=k*vec2(-a.y,a.x)-vec2(0.,1.);float h=clamp(dot(p,q)/dot(q,q),0.,r);return length(p-q*h)*sign(p.y*q.x-p.x*q.y);}\n" + (k < 3 ? "void main(){vec2 p=vW.xz;vec3 v=uEye-vW;float L=length(v);v/=L;vec3 n=normalize(vN);bool top=n.y>.5;float lit=litat(p);\n vec3 E=sheet(p.y>-5.?vec2(p.x/22.+.5,min((p.y+6.4)/15.4,.996)*.7002):vec2((p.y+28.)/24.,.7031+(clamp(p.x/1.3,-1.,1.)*.5+.5)*.125));if(!top)E*=.8;E*=mix(vec3(.26,.33,.62),vec3(1.),lit);\n float nb=gn(p*1.3),nz=gn(p*vec2(17.,23.))*.6+gn(p*41.)*.4,gl=.4,ro=1.,me=0.;vec3 alb,em=vec3(0.);\n if(vW.y>.03||!top){ // pavement and kerb\n  vec2 c=vec2(p.x/.30,p.y/.22);c.x+=.5*mod(floor(c.y),2.);vec2 i=floor(c),f=abs(fract(c)-.5);float j=max(ln((.5-f.x)*.30,.006),ln((.5-f.y)*.22,.006));alb=vec3(.30,.27,.38)*(.84+.26*g1(i))*(.90+.2*nz);alb*=1.-.45*j;float kb=top?1.-smoothstep(.10,.115,min(-1.86-p.y+(abs(p.x)<.9?9.:0.),abs(abs(p.x)-.91)+(p.y>-1.9?9.:0.))):1.;float kj=ln(abs(fract((abs(p.x)<1.05&&p.y<-1.95?p.y:p.x)/.5)-.5)*.5,.007);alb=mix(alb,vec3(.44,.41,.52)*(.9+.14*nz)*(1.-.5*kj),kb);gl=.30;\n }else if(p.y<1.5){ // the road\n  float wet=smoothstep(.44,.62,gn(p*.8+3.1)*.65+gn(p*2.1)*.35);alb=vec3(.088,.080,.135)*(.72+.46*nz)*(.84+.3*nb)*mix(1.,.72,wet);gl=mix(.34,1.,wet);ro=mix(1.3,.28,wet);float ax=abs(p.x),w=0.,y=0.;\n  if(p.y>-1.86){float z=p.y+.18;float s=smoothstep(1.52,1.54,ax);y=max(ln(abs(z-.05),.014),ln(abs(z+.05),.014))*s;w=ln(abs(abs(z)-.86),.016)*s*smoothstep(-.02,.02,.15-abs(fract(p.x/.75)-.5)*.75+.05);w=max(w,ln(abs(abs(z)-1.55),.014)*s);float cw=1.-smoothstep(.20,.205,abs(ax-1.18));w=max(w,cw*ln(abs(fract(z/.26)-.5)*.26,.065)*step(abs(z),1.44));\n   for(int i=0;i<3;i++){vec2 q=p-(i==0?vec2(-4.3,.52):i==1?vec2(3.5,-.95):vec2(6.4,.9));float r=length(q);alb=mix(alb,vec3(.05,.047,.075)*(1.+.5*ln(abs(fract(q.x/.04)-.5)*.04,.006)),1.-smoothstep(.135,.14,r));alb+=vec3(.10,.095,.14)*ln(abs(r-.14),.008);}\n  }else{y=ln(ax,.014)*step(p.y,-2.75)*smoothstep(-.01,.01,.11-abs(fract(p.y/.4)-.5)*.4);w=ln(abs(fract(p.x/.19)-.5)*.19,.052)*step(ax,.78)*(1.-smoothstep(.16,.165,abs(p.y+2.2)));}\n  float wr=.72+.28*nz;alb=mix(alb,vec3(.60,.58,.66),w*wr);alb=mix(alb,vec3(.78,.47,.09),y*wr);\n }else{ // the square with the star\n  vec2 q=p-vec2(0.,4.6);float r=length(q);vec2 c=p/.42;c.x+=.5*mod(floor(c.y),2.);vec2 i=floor(c),f=abs(fract(c)-.5);float h=g1(i);alb=vec3(.235,.205,.335)*(.80+.34*h)*(.92+.16*nz);alb*=1.-.5*max(ln((.5-f.x)*.42,.007),ln((.5-f.y)*.42,.007));gl=.55+.35*h;ro=.34+.4*h;\n  float kb=1.-smoothstep(1.62,1.625,p.y);alb=mix(alb,vec3(.44,.41,.52)*(.9+.14*nz)*(1.-.5*ln(abs(fract(p.x/.5)-.5)*.5,.007)),kb);\n  if(r<2.6){float a=atan(q.x,-q.y);float e=fwidth(r)*.8;float ri=1.-smoothstep(2.42-e,2.42+e,r);vec3 rc=vec3(.42,.36,.52)*(.92+.14*nz)*(1.-.4*ln(abs(fract(a*5.092958)-.5)*.19635*r,.006));float di=1.-smoothstep(2.05-e,2.05+e,r);rc=mix(rc,mix(vec3(.050,.016,.125),vec3(.125,.030,.26),smoothstep(2.0,.3,r)),di);float gd=max(ln(abs(r-2.42),.020),ln(abs(r-2.05),.020));gd=max(gd,ln(abs(r-1.86),.008));float sd=star5(q*vec2(1.,-1.),1.62,.44);float st=1.-smoothstep(-e,e,sd);float fa=step(0.,sin(a*5.+3.14159265));float rim=1.-smoothstep(.030,.042,abs(sd+.0));gd=max(gd,st);vec3 go=vec3(.95,.50,.075)*mix(.78,1.18,mix(.5,fa,st*(1.-rim)));alb=mix(alb,rc,ri);gl=mix(gl,1.,ri);ro=mix(ro,.22,ri);alb=mix(alb,go,gd*ri);me=gd*ri*.55;\n   float ba=(fract(a*5.092958)-.5)*.19635*r;float bd=length(vec2(ba,r-2.235));float b=1.-smoothstep(.040-e,.040+e,bd);float on=lit*uKi.y;em+=vec3(1.,.62,.24)*(b*2.6+exp(-bd*bd*90.)*.35*ri)*on;alb=mix(alb,vec3(.85,.80,.72),b);}\n }\n" + (k === 1 ? " if(top){ // snow lies on everything, swept away from the star, tyres left their tracks\n  float cv=.94;vec2 q=p-vec2(0.,4.6);if(vW.y<.03&&p.y<1.5&&p.y>-1.86){float z=p.y+.18+.05*sin(p.x*1.3);float t=min(abs(abs(z-.80)-.20),abs(abs(z+.80)-.20));cv*=mix(.52,1.,smoothstep(.05,.10,t+.03*nz));}else if(p.y>1.62)cv*=smoothstep(1.95,2.55,length(q)+.35*(nb-.5)+.12*(nz-.5));float s=smoothstep(.30,.62,cv*(.80+.5*nb)+.16*(nz-.5));alb=mix(alb,vec3(.70,.78,.92)*(.88+.10*nb+.10*nz),s);gl*=1.-.93*s;me*=1.-s;float k=g1(floor(p*70.));em+=vec3(1.)*step(.9965,k)*s*(.5+.5*sin(uTime*2.+k*900.))*1.2;}\n" : k === 2 ? " if(top){float w=gn(p*2.6)*.36;float c1=abs(gn(p*1.5+w)-.5),c2=abs(gn(p*3.4+w+9.)-.5);float z=smoothstep(.50,.66,gn(p*.62+vec2(7.,2.)))*smoothstep(2.5,3.1,length(p-vec2(0.,4.6)));float k=max(1.-c1*34.,(1.-c2*30.)*.55)*z;k=clamp(k,0.,1.);float pu=.72+.28*sin(uTime*1.7+p.x*2.+p.y);alb*=1.-.65*smoothstep(0.,.35,k);em+=vec3(1.7,.36,.04)*k*k*pu+vec3(.30,.05,.01)*z*max(0.,1.-c1*9.)*pu;}\n" : "") : "// flowers: one in every cell, some cells stay empty. rgb colour, a cover\nfloat FW;vec4 flw(vec2 p,float z,float den,vec3 c1,vec3 c2,float big){vec2 c=p*z,i=floor(c);vec4 r=vec4(0.);for(int k=0;k<2;k++){vec2 ii=i+(k==0?vec2(0.):vec2(fract(c.x)<.5?-1.:1.,fract(c.y)<.5?-1.:1.)*vec2(1.,0.));float h=g1(ii+3.7),h2=g1(ii*1.7+9.1);if(h>den)continue;vec2 f=c-ii-.5-(vec2(h2,g1(ii+17.3))-.5)*.5;float a=atan(f.y,f.x),d=length(f);float R=d*(1.10-.16*cos(a*5.+h2*6.28))/((.72+.36*h2)*big);float e=min(FW*z*1.2+.01,.2);float m=1.-smoothstep(.40-e,.40+e,R);vec3 q=mix(c1,c2,step(.62,fract(h*17.3)))*(.66+.46*smoothstep(-.4,.4,-f.y-f.x*.6))*(.74+.4*h2)*mix(.55,1.,smoothstep(.04,.30,R));q=mix(q,vec3(.90,.46,.05),1.-smoothstep(.10-e,.10+e,R));r=mix(r,vec4(q,1.),m);}return r;}\nvoid main(){vec2 p=vW.xz;FW=fwidth(p.x);vec3 v=uEye-vW;float L=length(v);v/=L;vec3 n=vec3(0.,1.,0.);float lit=1.,me=0.;vec3 em=vec3(0.),alb;vec3 E=sheet(vec2(p.x/22.+.5,clamp((p.y+6.4)/15.4,.004,1.)*.7002));float nb=gn(p*.55),nm=gn(p*2.3),nz=gn(p*vec2(17.,23.))*.6+gn(p*41.)*.4;\n" + (k === 3 ? " vec3 g0=texture(uTx,p*.5625).rgb,g2=texture(uTx,vec2(-p.y,p.x)*.391+.37).rgb;vec3 g=mix(g0,g2,smoothstep(.35,.65,gn(p*1.1+5.)));float gh=g.g;g=g*g*uKi.y;g*=mix(vec3(.74,.86,.70),vec3(1.26,1.12,.96),nb*.7+nm*.3);\n float dz=abs(p.y+.24+.10*sin(p.x*.8)+.05*sin(p.x*2.7)),e1=1.55-dz,e2=(p.y<-1.5?.80:0.)-abs(p.x+.04*sin(p.y*3.));float ed=max(e1,e2)+(nm-.5)*.34-(gh-.45)*.42;float di=smoothstep(-.02,.10,ed);\n vec3 so=mix(vec3(.30,.185,.095),vec3(.50,.345,.20),nm*.55+nz*.45);float tr=min(abs(abs(p.y+.24)-.52),abs(dz-1.05));so*=mix(.80,1.,smoothstep(.02,.16,tr+(nz-.5)*.06));{vec2 c=p*5.5,i=floor(c);float h=g1(i);vec2 f=c-i-.5-(vec2(h,g1(i+5.))-.5)*.6;float s=1.-smoothstep(.10,.16,length(f*vec2(1.,1.35))/(.5+h));s*=1.-smoothstep(.14,.42,fwidth(p.y)*5.5);so=mix(so,vec3(.52,.46,.40)*(.8+.5*smoothstep(-.1,.1,-f.y)),s*step(.80,h));}\n alb=mix(g,so,di);vec2 q=p-vec2(0.,4.6);float r=length(q);\n if(p.y>1.3){float sd=star5(q*vec2(1.,-1.),1.72,.46);float in_=1.-smoothstep(2.16,2.20,r+(nz-.5)*.05);alb=mix(alb,g*vec3(.62,.70,.60),in_);float ou=in_*step(.07,sd);if(ou>0.){vec4 w=flw(p,6.0,.30,vec3(.84,.82,.78),vec3(.88,.30,.44),1.);alb=mix(alb,alb*.42,flw(p+vec2(.025,-.03),6.0,.30,vec3(1.),vec3(1.),1.).a*ou);alb=mix(alb,w.rgb,w.a*ou);}float st=1.-smoothstep(-.02,.02,sd+(nz-.5)*.05);if(st>0.){vec4 y2=flw(p*1.04+9.5,6.6,1.,vec3(.86,.42,.012),vec3(.80,.27,.012),1.5),y=flw(p*1.02+4.,5.6,1.,vec3(1.05,.60,.025),vec3(1.05,.44,.02),1.28);vec3 bed=mix(vec3(.17,.16,.022),y2.rgb*.72,y2.a);bed=mix(bed,bed*.5,flw((p+vec2(.03,-.035))*1.02+4.,5.6,1.,vec3(1.),vec3(1.),1.28).a);bed=mix(bed,y.rgb,y.a);alb=mix(alb,bed,st);}\n  float a=atan(q.x,-q.y),b=(fract(a*5.411268)-.5)*.184799*r;float so2=length(vec2(b*.92,(r-2.30)*1.1));float hh=g1(vec2(floor(a*5.411268),3.));float m=1.-smoothstep(.098,.106,so2*(.94+.2*hh));vec2 rq=vec2(b,r-2.30)*9.2;vec2 ra=q/max(r,.1);vec2 rn=ra*rq.y+vec2(-ra.y,ra.x)*rq.x;vec3 rk=vec3(.66,.61,.56)*clamp(.70+.55*dot(vec3(rn,sqrt(max(0.,1.-dot(rn,rn)))),vec3(-.42,-.50,.62)),.25,1.3)*(.80+.28*hh)*(.86+.28*nz);alb=mix(alb,alb*.5,(1.-smoothstep(.10,.17,so2))*(1.-m));alb=mix(alb,rk,m);\n  if(r>2.5){vec4 d=flw(p+31.,3.6,.08,vec3(.86,.84,.80),vec3(.95,.58,.06),.8);alb=mix(alb,d.rgb,d.a*(1.-in_));}}\n else{vec4 d=flw(p+31.,4.0,.13,vec3(.86,.84,.80),vec3(.90,.34,.50),.8);alb=mix(alb,d.rgb,d.a*(1.-di));}\n" : k === 4 ? " vec3 g0=texture(uTx,p*.42).rgb,g2=texture(uTx,vec2(-p.y,p.x)*.31+.37).rgb;vec3 g=mix(g0,g2,smoothstep(.35,.65,gn(p*.9+5.)));alb=g*g*uKi.y*mix(vec3(.80,.88,.96),vec3(1.14,1.08,1.),nb*.7+nm*.3);\n vec2 wc=p*.80+vec2(uTime*.10,uTime*.07);float c1=abs(gn(wc*1.6)-.5),c2=abs(gn(wc*2.3+4.7-uTime*.12)-.5),ca=pow(clamp(1.-min(c1,c2)*8.5,0.,1.),2.4);E*=vec3(.86,.84,.78)*(.78+1.05*ca*exp(-max(L-13.,0.)*.06));\n vec2 q=p-vec2(0.,4.6);float r=length(q);if(p.y>1.3){float a=atan(q.x,-q.y);float sd=star5(q*vec2(1.,-1.),1.66,.46);float e=fwidth(r)+.004;float fa=step(0.,sin(a*5.+3.14159265));float st=1.-smoothstep(-e,e,sd+(nz-.5)*.02);float in_=1.-smoothstep(2.06,2.12,r+(nm-.5)*.05);alb=mix(alb,alb*vec3(.66,.82,.92),in_);alb=mix(alb,vec3(.90,.36,.22)*mix(.80,1.14,fa)*(.86+.24*nz)*(1.+.25*step(.5,fract(sd*9.))),st);{vec2 c3=q*9.;vec2 i=floor(c3);float h=length(c3-i-.5);alb=mix(alb,vec3(1.,.72,.50),(1.-smoothstep(.16,.24,h))*step(sd,-.05));}\n  float b=(fract(a*3.819719)-.5)*.261799*r,k=floor(a*3.819719);float h=g1(vec2(k,3.));vec2 s=vec2(b,(r-2.32));float R=length(s*vec2(1.,1.15));float an=atan(s.x,s.y+.10);float m=(1.-smoothstep(.128,.136,R))*step(-.115,s.y);vec3 sh=mix(vec3(.86,.62,.54),mix(vec3(.90,.44,.40),vec3(.62,.58,.86),h),.5+.5*sin(an*17.))*(.62+.5*smoothstep(-.12,.12,s.y));alb=mix(alb,alb*.55,(1.-smoothstep(.12,.20,R))*(1.-m));alb=mix(alb,sh,m);}\n" : k === 5 ? " vec3 g0=texture(uTx,p*.47).rgb,g2=texture(uTx,vec2(-p.y,p.x)*.35+.37).rgb;vec3 g=mix(g0,g2,smoothstep(.35,.65,gn(p*1.1+5.)));float gh=g.g;g=g*g*uKi.y;g*=mix(vec3(.70,.84,.66),vec3(1.24,1.12,.90),nb*.7+nm*.3);\n float dz=abs(p.y+.24+.10*sin(p.x*.8)+.05*sin(p.x*2.7)),e1=1.55-dz,e2=(p.y<-1.5?.80:0.)-abs(p.x+.04*sin(p.y*3.));float ed=max(e1,e2)+(nm-.5)*.42-(gh-.45)*.44;float di=smoothstep(-.02,.10,ed);\n vec3 so=mix(vec3(.235,.120,.052),vec3(.46,.265,.125),nm*.55+nz*.45);{vec2 c=p*5.5,i=floor(c);float h=g1(i);vec2 f=c-i-.5-(vec2(h,g1(i+5.))-.5)*.6;float s=1.-smoothstep(.10,.16,length(f*vec2(1.,1.35))/(.5+h));s*=1.-smoothstep(.14,.42,fwidth(p.y)*5.5);so=mix(so,vec3(.48,.44,.36)*(.8+.5*smoothstep(-.1,.1,-f.y)),s*step(.84,h));}\n {float fi=floor(p.x/1.62);vec2 f=vec2((fract(p.x/1.62)-.5)*1.62,p.y+.24-(mod(fi,2.)<.5?.46:-.46));float t=9.;for(int i=0;i<3;i++){float a=float(i-1)*.60;vec2 d=vec2(cos(a),sin(a)),q=f+vec2(.16,0.);float u=clamp(dot(q,d),0.,.36);t=min(t,length(q-d*u)-(.105-.13*u));}so*=1.-.46*smoothstep(.02,-.03,t);so*=1.+.34*exp(-pow((t-.045)/.028,2.));}\n alb=mix(g,so,di);vec2 q=p-vec2(0.,4.6);float r=length(q);\n if(p.y>1.3){float sd=star5(q*vec2(1.,-1.),1.66,.46),e=fwidth(r)+.004,in_=1.-smoothstep(2.10,2.16,r+(nz-.5)*.06+(nm-.5)*.05),ri=floor(r/.52),cnt=max(6.,floor(ri*7.+5.)),a=atan(q.x,-q.y),an=a*.1591549+.5+ri*.137,s=fract(an*cnt),h=g1(vec2(floor(an*cnt),ri+2.)),jr=min(fract(r/.52),1.-fract(r/.52))*.52,ja=min(s,1.-s)/cnt*6.2831853*r,j=max(ln(jr,.016),ln(ja,.016));\n  vec3 sl=vec3(.42,.38,.30)*(.66+.52*h)*(.78+.40*nz);float mo=smoothstep(.44,.74,gn(p*2.4+11.)+.22*j);sl=mix(sl,vec3(.085,.170,.028)*(.7+.7*nz),mo*.85);sl*=1.-.55*j;alb=mix(alb*mix(1.,.62,1.-smoothstep(2.10,2.40,r)),sl,in_);\n  float fa=step(0.,sin(a*5.+3.14159265)),st=1.-smoothstep(-e,e,sd);vec3 go=vec3(.95,.50,.075)*mix(.70,1.16,fa)*(.80+.38*nz)*(1.-.35*j);alb=mix(alb,go,st);alb=mix(alb,vec3(.16,.085,.025),ln(abs(sd),.026)*in_);\n  float b=(fract(a*3.819719)-.5)*.261799*r,so2=length(vec2(b*.92,(r-2.30)*1.1)),hh=g1(vec2(floor(a*3.819719),3.)),m=1.-smoothstep(.140,.150,so2*(.94+.2*hh));vec2 rq=vec2(b,r-2.30)*6.6,ra=q/max(r,.1),rn=ra*rq.y+vec2(-ra.y,ra.x)*rq.x;vec3 rk=mix(vec3(.56,.52,.44),vec3(.17,.30,.06),smoothstep(.45,.62,gn(p*3.1+3.)))*clamp(.70+.55*dot(vec3(rn,sqrt(max(0.,1.-dot(rn,rn)))),vec3(-.42,-.50,.62)),.25,1.3)*(.80+.28*hh)*(.84+.32*nz);alb=mix(alb,alb*.5,(1.-smoothstep(.14,.22,so2))*(1.-m));alb=mix(alb,rk,m);\n  if(r>2.5){vec4 d=flw(p+31.,3.2,.10,vec3(.95,.30,.06),vec3(.95,.70,.06),.9);alb=mix(alb,d.rgb,d.a);}}\n else{vec4 d=flw(p+31.,3.6,.12,vec3(.95,.30,.06),vec3(.80,.24,.70),.9);alb=mix(alb,d.rgb,d.a*(1.-di));}\n" : k === 6 ? " vec3 g0=texture(uTx,p*.40).rgb,g2=texture(uTx,vec2(-p.y,p.x)*.40+vec2(.37,.61)).rgb;vec3 g=mix(g0,g2,smoothstep(.49,.51,gn(p*.9+5.)));alb=g*g*uKi.y*mix(vec3(.94,.88,.98),vec3(1.06,1.04,1.),nb*.7+nm*.3);\n float dz=abs(p.y+.24),e1=1.50-dz,e2=(p.y<-1.5?.80:-9.)-abs(p.x);float ed=max(e1,e2);bool h_=e1>e2;float al=h_?p.x:p.y;float wf=fwidth(p.y)+.004;\n {vec2 c=h_?vec2(p.x/1.25,(p.y+.24)/1.0+.5):vec2(p.x/1.6+.5,p.y/1.25),i=floor(c),f=c-i;float h=g1(i);vec2 z=h_?vec2(1.25,1.):vec2(1.6,1.25);float j=max(ln(min(f.x,1.-f.x)*z.x,.022),ln(min(f.y,1.-f.y)*z.y,.022));vec3 bi=mix(vec3(.50,.255,.090),vec3(.66,.385,.160),.5*h+.5*nm)*(.88+.22*nz);vec2 u=abs(fract(f*vec2(4.,3.))-.5)/vec2(4.,3.)*z;float ho=1.-smoothstep(.024,.024+wf,length(u));bi*=1.-.42*ho;float e_=min(min(f.x,1.-f.x)*z.x,min(f.y,1.-f.y)*z.y);bi*=1.-.20*(1.-smoothstep(.02,.12,e_));bi=mix(bi,vec3(.15,.060,.022),j);alb=mix(alb,bi,smoothstep(-wf,wf,ed));}\n {float cr=.105+.030*abs(sin(al*9.));float k=abs(ed-.02);float m=1.-smoothstep(cr-wf,cr+wf,k);vec3 cm=vec3(.95,.86,.80)*(.74+.34*smoothstep(-.10,.10,h_?-(p.y+.24>0.?1.:-1.)*(ed-.02):.02))*(.86+.18*abs(sin(al*9.)));alb*=1.-.35*(1.-smoothstep(cr,cr+.09,k))*(1.-m);alb=mix(alb,cm,m*step(-1.9,ed));}\n vec2 q=p-vec2(0.,4.6);float r=length(q);if(p.y>1.3){float a=atan(q.x,-q.y),sd=star5(q*vec2(1.,-1.),1.62,.46),e=fwidth(r)+.004,fa=step(0.,sin(a*5.+3.14159265)),st=1.-smoothstep(-e,e,sd),in_=1.-smoothstep(2.04-e,2.04+e,r);\n  vec3 ch=vec3(.150,.055,.022)*(.86+.22*nz)*(1.+.35*smoothstep(.6,2.,r));alb=mix(alb,ch,in_);me=in_*(1.-st)*.0;{vec2 c3=q*7.,i=floor(c3),f=c3-i-.5;float h=g1(i+1.),an=h*6.28,u=dot(f,vec2(cos(an),sin(an))),v=dot(f,vec2(-sin(an),cos(an)));float m=1.-smoothstep(.055,.085,length(vec2(max(abs(u)-.16,0.),v)));vec3 sc=.5+.5*cos(6.28318*(vec3(0.,.33,.67)+fract(h*7.7)));alb=mix(alb,sc*vec3(.9,.8,.9)+.06,m*step(.42,h)*in_*step(.06,sd));}\n  vec3 go=vec3(1.0,.56,.10)*mix(.84,1.10,fa)*(.93+.12*nz);float rm=smoothstep(-.10,-.02,sd);go=mix(go,vec3(1.0,.72,.26),rm*.7);alb*=1.-.45*(1.-smoothstep(0.,.09,sd))*(1.-st);alb=mix(alb,go,st);\n  float ring=1.-smoothstep(.150-e,.150+e,abs(r-2.20)),sp=fract(a*3.819719+(r-2.20)*2.4);float ss_=smoothstep(.0,.06,sp)*smoothstep(.5,.44,sp);vec3 cc=mix(vec3(.95,.90,.88),vec3(.86,.035,.080),ss_)*(.62+.50*sqrt(max(0.,1.-pow((r-2.20)/.158,2.))));alb*=1.-.40*(1.-smoothstep(.15,.27,abs(r-2.20)))*(1.-ring);alb=mix(alb,cc,ring);}\n" : k === 8 ? " vec3 g0=texture(uTx,p*.40).rgb,g2=texture(uTx,vec2(-p.y,p.x)*.29+.37).rgb;vec3 g=mix(g0,g2,smoothstep(.35,.65,gn(p*.8+5.)));alb=g*g*uKi.y*mix(vec3(.84,.90,1.04),vec3(1.10,1.06,1.04),nb*.7+nm*.3);\n  // the lane is a frozen river: skate marks, cracks, and what stands behind it mirrored\n  float dz=abs(p.y+.24+.12*sin(p.x*.7)+.05*sin(p.x*2.3)),e1=1.56-dz,e2=(p.y<-1.5?.80:-9.)-abs(p.x+.05*sin(p.y*2.));float ed=max(e1,e2)+(nm-.5)*.24+(nz-.5)*.05;float di=smoothstep(-.02,.05,ed);\n  {vec3 ic=mix(vec3(.075,.215,.42),vec3(.20,.43,.66),nb*.6+nm*.4);float w=gn(p*.9+3.)*.5;float cr=max(ln(abs(gn(p*vec2(.75,1.25)+w)-.5),.0045),ln(abs(gn(p*vec2(1.7,2.3)+w+9.)-.5),.004)*.6);float s1=ln(abs(fract(length(p-vec2(-3.6,-3.1))*.62)-.5)*1.2,.010)*step(.56,gn(p*.55+17.)),s2=ln(abs(fract(length(p-vec2(4.4,3.0))*.55)-.5)*1.2,.010)*step(.54,gn(p*.5+31.));ic=mix(ic,vec3(.70,.86,1.),clamp(cr*.55+(s1+s2)*.42,0.,.8));ic=mix(ic,vec3(.62,.78,.95),smoothstep(.60,.78,gn(p*1.3+21.))*.35);\n   vec3 nn=normalize(vec3((gn(p*5.)-.5)*.05,1.,(gn(p*5.+7.3)-.5)*.05)),r3=reflect(-v,nn);vec3 rc=uHz;if(r3.z<-.02&&vW.z>-3.){float t=(-3.15-vW.z)/r3.z;vec2 h=vW.xy+r3.xy*t;rc=sheet(vec2(h.x/28.+.5,.9951-clamp(h.y/4.6,0.,1.)*.1631));}float F=.06+.94*pow(1.-clamp(v.y,0.,1.),4.);ic=mix(ic,vec3(.02),F*.5*di);em+=rc*(F*.62*di);\n   float rim=smoothstep(.30,.0,ed)*di;ic=mix(ic,vec3(.50,.72,.95),rim*.55);alb=mix(alb,ic,di);alb*=1.-.22*smoothstep(-.16,0.,ed)*(1.-di);}\n  vec2 q=p-vec2(0.,4.6);float r=length(q);if(p.y>1.3){float a=atan(q.x,-q.y),e=fwidth(r)+.004,in_=1.-smoothstep(2.10,2.15,r+(nz-.5)*.05),sd=star5(q*vec2(1.,-1.),1.06,.46),fa=step(0.,sin(a*5.+3.14159265)),st=1.-smoothstep(-e,e,sd);\n   vec3 ic=mix(vec3(.12,.30,.56),vec3(.26,.50,.76),nb*.5+.5*smoothstep(0.,2.1,r));float sa=abs(fract(a*.9549297)-.5)*1.0471976,u=r*cos(sa),w=r*sin(sa);float fl=max(ln(w,.030)*step(r,2.0),max(ln(abs(w-(u-1.28)*.9),.024)*step(1.28,u)*step(u,1.62),ln(abs(w-(u-1.62)*.9),.020)*step(1.62,u)*step(u,1.86)));ic=mix(ic,vec3(.86,.94,1.),fl*.85);alb=mix(alb,ic,in_);\n   vec3 go=vec3(1.,.58,.10)*mix(.80,1.12,fa)*(.92+.14*nz);alb*=1.-.4*(1.-smoothstep(0.,.10,sd))*(1.-st)*in_;alb=mix(alb,go,st);\n   float b=(fract(a*2.864789)-.5)*.349066*r,so2=length(vec2(b*.94,(r-2.32))),hh=g1(vec2(floor(a*2.864789),3.)),m=1.-smoothstep(.158,.166,so2*(.95+.12*hh));vec2 rq=vec2(b,r-2.32)*5.9,ra=q/max(r,.1),rn=ra*rq.y+vec2(-ra.y,ra.x)*rq.x;vec3 rk=vec3(.80,.88,1.02)*clamp(.66+.55*dot(vec3(rn,sqrt(max(0.,1.-dot(rn,rn)))),vec3(-.42,-.50,.62)),.30,1.2)*(.92+.12*nz);alb=mix(alb,alb*.62,(1.-smoothstep(.15,.24,so2))*(1.-m));alb=mix(alb,rk,m);}\n  {float k=g1(floor(p*62.));em+=vec3(.8,.9,1.)*step(.9970,k)*(1.-di)*(.5+.5*sin(uTime*1.7+k*900.))*.9;}\n" : k === 9 ? " vec3 g0=texture(uTx,p*.45+vec2(.25,.0)).rgb;alb=g0*g0*uKi.y*mix(vec3(.94,.95,.98),vec3(1.05,1.04,1.02),nb);\n  // a wooden toy road: planks, two grooves for the wheels, a round red and white edge\n  float dz=abs(p.y+.24),e1=1.50-dz,e2=(p.y<-1.5?.80:-9.)-abs(p.x);float ed=max(e1,e2);bool h_=e1>e2;float al=h_?p.x:p.y,ac=h_?p.y+.24:p.x,wf=fwidth(p.y)+.004;\n  {float ro_=floor(ac/.375+.5);vec2 c=vec2(al/1.9+ro_*.37,ac/.375+.5),i=floor(c),f=c-i;float h=g1(i+2.);vec3 wo=mix(vec3(.62,.345,.135),vec3(.80,.50,.215),h*.7+.3*nm);float gr=gn(vec2(al*2.2+h*40.,ac*26.))*.6+gn(vec2(al*5.+h*9.,ac*60.))*.4;wo*=.80+.36*gr;float j=max(ln(min(f.x,1.-f.x)*1.9,.012),ln(min(f.y,1.-f.y)*.375,.010));wo*=1.-.52*j;vec2 nl=vec2(min(f.x,1.-f.x)*1.9-.09,abs(f.y-.5)*.375-.10);wo=mix(wo,vec3(.42,.36,.30),1.-smoothstep(.018,.018+wf,length(nl)));\n   float gv=abs(abs(ac)-(h_?.62:.40));float gm=1.-smoothstep(.075,.075+wf,gv);wo*=1.-.42*gm;wo*=1.+.22*(1.-smoothstep(0.,.035,abs(gv-.092)));alb=mix(alb,wo,smoothstep(-wf,wf,ed));}\n  {float k=abs(ed-.02),cr=.125,m=(1.-smoothstep(cr-wf,cr+wf,k))*step(-1.9,ed),sp=fract(al*1.35);float ss_=smoothstep(.0,.03,sp)*smoothstep(.5,.47,sp);vec3 cc=mix(vec3(.90,.86,.78),vec3(.80,.075,.060),ss_)*(.60+.52*sqrt(max(0.,1.-pow(k/.132,2.))));alb*=1.-.34*(1.-smoothstep(cr,cr+.10,k))*(1.-m)*step(-1.9,ed);alb=mix(alb,cc,m);}\n  vec2 q=p-vec2(0.,4.6);float r=length(q);if(p.y>1.3){float a=atan(q.x,-q.y),e=fwidth(r)+.004,in_=1.-smoothstep(2.08-e,2.08+e,r),sd=star5(q*vec2(1.,-1.),1.42,.46),fa=step(0.,sin(a*5.+3.14159265)),st=1.-smoothstep(-e,e,sd);\n   float s10=a*1.5915494,ix=mod(floor(s10),5.);vec3 pc=ix<.5?vec3(.80,.13,.10):ix<1.5?vec3(.06,.30,.72):ix<2.5?vec3(.10,.48,.16):ix<3.5?vec3(.42,.17,.66):vec3(.05,.46,.68);pc=mix(pc,vec3(.88,.84,.76),.12)*(.90+.12*nz);pc*=1.-.30*ln(min(fract(s10),1.-fract(s10))*.628318*r,.012);alb=mix(alb,pc,in_);\n   vec3 go=vec3(1.,.62,.09)*mix(.84,1.10,fa)*(.94+.10*nz);alb*=1.-.40*(1.-smoothstep(0.,.10,sd))*(1.-st)*in_;alb=mix(alb,go,st);alb=mix(alb,vec3(.92,.88,.80),ln(abs(sd+.02),.030)*in_);\n   float b=(fract(a*2.546479)-.5)*.392699*r,k=mod(floor(a*2.546479)+16.,4.),so2=length(vec2(b,r-2.30)),m=1.-smoothstep(.168,.176,so2);vec2 rq=vec2(b,r-2.30)*5.7,ra=q/max(r,.1),rn=ra*rq.y+vec2(-ra.y,ra.x)*rq.x;float dt=dot(vec3(rn,sqrt(max(0.,1.-dot(rn,rn)))),vec3(-.42,-.50,.62));vec3 bc=k<.5?vec3(.86,.12,.09):k<1.5?vec3(.98,.62,.06):k<2.5?vec3(.05,.34,.82):vec3(.09,.55,.18);bc=bc*clamp(.62+.62*dt,.25,1.25)+vec3(.55)*pow(clamp(dt,0.,1.),18.);alb=mix(alb,alb*.58,(1.-smoothstep(.16,.26,so2))*(1.-m));alb=mix(alb,bc,m);}\n" : k === 10 ? " vec3 g0=texture(uTx,p*.34).rgb,g2=texture(uTx,vec2(-p.y,p.x)*.25+vec2(.37,.61)).rgb;vec3 g=mix(g0,g2,smoothstep(.40,.60,gn(p*.8+5.)));alb=g*g*uKi.y*mix(vec3(.92,.88,1.02),vec3(1.06,1.03,1.04),nb*.7+nm*.3);\n  // the road is a piece of rainbow lying on the clouds\n  float dz=abs(p.y+.24),e1=1.56-dz,e2=(p.y<-1.5?.84:-9.)-abs(p.x);bool h_=e1>e2;float ed=max(e1,e2)-.10+(nm-.5)*.20+(g.g-.75)*.35;float di=smoothstep(-.03,.07,ed),u=h_?(p.y+1.80)/3.12:(p.x+.84)/1.68;\n  {float b=clamp(u,0.,.999)*7.,i=floor(b),f=fract(b),w=fwidth(b)+.02;vec3 C0=vec3(.90,.20,.24),C1=vec3(.96,.46,.12),C2=vec3(.96,.76,.18),C3=vec3(.30,.76,.30),C4=vec3(.20,.62,.94),C5=vec3(.32,.36,.92),C6=vec3(.66,.34,.90);vec3 A=i<.5?C0:i<1.5?C1:i<2.5?C2:i<3.5?C3:i<4.5?C4:i<5.5?C5:C6,B=i<.5?C1:i<1.5?C2:i<2.5?C3:i<3.5?C4:i<4.5?C5:C6;vec3 rb=mix(A,B,smoothstep(1.-w*.7,1.,f));rb=mix(rb,vec3(.86,.82,.92),.40)*(.90+.12*nz)*(.95+.09*sin((h_?p.x:p.y)*1.1+nm*3.));rb+=.10*exp(-pow((f-.32)/.12,2.));alb*=1.-.16*smoothstep(-.20,0.,ed)*(1.-di);alb=mix(alb,rb,di);\n   float k=g1(floor(p*46.));em+=vec3(1.,.95,.85)*step(.9945,k)*di*(.5+.5*sin(uTime*2.+k*700.))*.8;}\n  vec2 q=p-vec2(0.,4.6);float r=length(q);if(p.y>1.3){float a=atan(q.x,-q.y),e=fwidth(r)+.004,in_=1.-smoothstep(2.06,2.14,r+(nm-.5)*.10+(nz-.5)*.03),sd=star5(q*vec2(1.,-1.),1.44,.46),fa=step(0.,sin(a*5.+3.14159265)),st=1.-smoothstep(-e,e,sd);\n   vec3 sk=mix(vec3(.16,.20,.66),vec3(.36,.62,.96),smoothstep(.4,2.1,r))*(.94+.10*nm);{vec2 c3=q*3.4+.5,i=floor(c3),f=c3-i-.5-(vec2(g1(i+1.),g1(i+8.))-.5)*.5;float h=g1(i+4.);float s2=star5(f*vec2(1.,-1.),.13+.07*h,.46);sk=mix(sk,vec3(1.,.90,.62),(1.-smoothstep(-.012,.012,s2))*step(.40,h));}alb=mix(alb,sk,in_);\n   vec3 go=vec3(1.,.60,.10)*mix(.84,1.10,fa)*(.94+.10*nz);float rm=smoothstep(-.10,-.02,sd);go=mix(go,vec3(1.,.80,.40),rm*.7);alb*=1.-.35*(1.-smoothstep(0.,.10,sd))*(1.-st)*in_;alb=mix(alb,go,st);\n   float b=(fract(a*2.228169)-.5)*.448799*r,hh=g1(vec2(floor(a*2.228169),3.));vec2 rq=vec2(b,r-2.30),ra=q/max(r,.1);float d1=length(rq*vec2(.92,1.1))-.185,d2=length(rq-vec2(.17,-.02))-.125,d3=length(rq+vec2(.17,.02))-.120,d4=min(d1,min(d2,d3)),m=1.-smoothstep(-.006,.010,d4);vec2 rn=(ra*rq.y+vec2(-ra.y,ra.x)*rq.x)*5.;vec3 cw=mix(vec3(.64,.60,.92),vec3(1.02,.98,1.04),smoothstep(-.7,.5,-rn.y*.8-rn.x*.4))*(.94+.08*hh);alb=mix(alb,alb*.66,(1.-smoothstep(0.,.10,d4))*(1.-m));alb=mix(alb,cw,m);}\n" : " vec3 g0=texture(uTx,p*.30).rgb,g2=texture(uTx,p*.19+vec2(.37,.61)).rgb;vec3 g=mix(g0,g2,smoothstep(.35,.65,gn(p*.8+5.)));alb=g*g*uKi.y*mix(vec3(.78,.76,.92),vec3(1.14,1.06,1.10),nb*.7+nm*.3);\n {float z=p.y+.24+.08*sin(p.x*.7),tz=abs(abs(z)-.56),bd=1.-smoothstep(.17,.20,tz),cv=smoothstep(.30,.42,abs(fract(p.x*4.6+tz*3.4)-.5)*2.);cv*=1.-smoothstep(.25,.6,fwidth(p.x)*4.6);alb*=1.-bd*(.20+.26*cv);alb*=1.+.16*exp(-pow((tz-.215)/.030,2.));float ax=abs(p.x);if(p.y<-1.5){float t2=abs(ax-.52);float b2=1.-smoothstep(.13,.16,t2);alb*=1.-b2*.30;}}\n vec2 q=p-vec2(0.,4.6);float r=length(q);if(p.y>1.3){float a=atan(q.x,-q.y),sd=star5(q*vec2(1.,-1.),1.60,.45),e=fwidth(r)+.004,in_=1.-smoothstep(2.46-e,2.46+e,r),st=1.-smoothstep(-e,e,sd),fa=step(0.,sin(a*5.+3.14159265));\n  float pl=max(ln(abs(fract(a*1.2732395)-.5)*.7853982*r,.010),max(ln(abs(r-1.02),.010),ln(abs(r-1.86),.012)));vec3 pt=mix(vec3(.105,.110,.235),vec3(.165,.170,.320),.5+.5*g1(vec2(floor(a*1.2732395+.5),floor(r*1.1))))*(.88+.22*nz);pt*=1.-.55*pl;alb=mix(alb*mix(1.,.60,1.-smoothstep(2.46,2.72,r)),pt,in_);\n  float hz_=(1.-smoothstep(.155-e,.155+e,abs(r-2.07)))*in_,sp=fract(a*3.819719+(r-2.07)*1.6);alb=mix(alb,mix(vec3(.72,.72,.80),vec3(.95,.32,.045),smoothstep(0.,.05,sp)*smoothstep(.5,.45,sp))*(.86+.18*nz),hz_);\n  vec3 go=vec3(1.,.62,.14)*mix(.80,1.12,fa);alb=mix(alb,go,st);em+=go*st*(.20+.08*sin(uTime*1.6))*uKi.x*2.;em+=vec3(.16,.75,1.)*ln(abs(sd-.045),.020)*in_*(.75+.25*sin(uTime*1.6));\n  float n16=2.546479,ba=(fract(a*n16)-.5)/n16*r,bd=length(vec2(ba,r-2.34)),b=1.-smoothstep(.050-e,.050+e,bd),k2=floor(a*n16),on=.45+.55*step(.5,fract(uTime*.55+mod(k2,2.)*.5));vec3 lc=mod(k2,2.)<.5?vec3(.20,.80,1.):vec3(1.,.55,.18);em+=lc*(b*1.8+exp(-bd*bd*85.)*.34*in_)*on;alb=mix(alb,vec3(.8),b);}\n {vec2 c=p*2.1+9.,i=floor(c);float h=g1(i);vec2 f=c-i-.5-(vec2(h,g1(i+5.))-.5)*.6;float d=length(f),s=step(.965,h)*step(2.8,r+step(p.y,1.3)*9.);vec3 lc=fract(h*57.)<.5?vec3(.20,.80,1.):vec3(.95,.30,.95);em+=lc*s*((1.-smoothstep(.05,.08,d))*.9+exp(-d*d*26.)*.16);}\n")) + (k === 1 || k > 2 ? " E*=mix(vec3(1.),vec3(.50,.56,.86),uNight);" : "") + " float ao=1.;for(int i=0;i<2;i++){vec2 d=(p-uAo[i].xy)/uAo[i].z;ao*=1.-uAo[i].w*exp(-dot(d,d)*1.6);}\n float sh=shad(vS);vec3 c=alb*(1.-me*.5)*((E*mix(uKi.x,1.,sh)+uLc*(uL.y*uKi.z*sh))*ao+plight(vW,n)*1.4);\n" + (k < 3 ? " vec3 nn=n;nn.xz+=(vec2(gn(p*7.),gn(p*7.+7.3))-.5)*ro*.05;nn=normalize(nn);vec3 r3=reflect(-v,nn);vec3 rc=uHz;if(r3.z<-.02&&vW.z>-3.){float t=(-3.15-vW.z)/r3.z;vec2 h=vW.xy+r3.xy*t;rc=sheet(vec2(h.x/28.+.5,.9951-clamp(h.y/4.6,0.,1.)*.1631));rc*=mix(vec3(.30,.33,.55),vec3(1.),lit);}\n float F=.04+.96*pow(1.-clamp(dot(v,nn),0.,1.),5.);F=mix(F,1.,me*.4);c+=rc*mix(vec3(1.),alb*1.3,me)*(F*gl*(.45+.55*sh)*mix(.6,1.,ao));\n" : "") + " c+=em;\n float d=length(p-uRing.xy);float w=uRing.z*.10+.12;float k=exp(-pow((d-uRing.z)/w,2.))+.25*exp(-pow((d-uRing.z*.75)/(w*2.),2.));c+=uRingc*(k*uRing.w);\n c=mix(uHz*mix(vec3(.4,.45,.7),vec3(1.),lit),c,exp(-max(L-16.,0.)*uKi.w));o=vec4(tone(c*mix(uDim,1.,.25)),1.);}";
const VS_RIV = HEAD + "layout(location=0) in vec2 aP;uniform mat4 uVP,uSM;out vec3 vW;out vec4 vS;void main(){vW=vec3(aP.x*3.3+.1,.03,mix(-13.,13.,aP.y*.5+.5));vS=uSM*vec4(vW,1.);gl_Position=uVP*vec4(vW,1.);}";
const FS_RIV = HEAD + LIGHT + "in vec3 vW;in vec4 vS;out vec4 o;uniform sampler2D uN;uniform vec2 uGo;\nfloat gn(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);return textureLod(uN,(i+f+.5)*.00390625,0.).r;}\nvoid main(){vec2 p=vW.xz;float t=uTime,W=mix(.50,2.34,smoothstep(-3.7,-.9,p.y))*uGo.x,cx=.1+.30*sin(p.y*.55+1.)*smoothstep(-2.,-6.,p.y);\n float d=W-abs(p.x-cx)+(gn(p*1.5)-.5)*.44+(gn(p*4.6)-.5)*.15;if(d<-.30||uGo.x<.02)discard;\n vec3 v=normalize(uEye-vW),c;float sh=shad(vS),aa=fwidth(d)+.004,in_=smoothstep(-aa,aa,d),wet=smoothstep(-.28,-.03,d)*(1.-in_)*.50,a;\n vec3 lit=uLc*(.34+.46*sh)+mix(uSkyG,uSkyT,.85);\n if(uGo.y<.5||uGo.y>1.5&&uGo.y<2.5){\n  vec2 q1=p*vec2(1.7,1.05)+vec2(0.,-t*.75),q2=p*vec2(3.7,2.1)+vec2(t*.12,-t*1.25);const float e=.35;\n  float h0=gn(q1)+.45*gn(q2),hx=gn(q1+vec2(e,0.))+.45*gn(q2+vec2(e,0.)),hz=gn(q1+vec2(0.,e))+.45*gn(q2+vec2(0.,e));\n  vec3 n=normalize(vec3((h0-hx)*.62,1.,(h0-hz)*.62));float dep=smoothstep(.02,.95,d);\n  c=(uGo.y>1.5?mix(vec3(.46,.22,.09),vec3(.17,.062,.022),dep):mix(vec3(.17,.42,.38),vec3(.010,.150,.330),dep))*(.80+.55*smoothstep(.45,1.05,h0))*lit;\n  vec3 r=reflect(-v,n);r.y=abs(r.y);float F=.05+.95*pow(1.-clamp(dot(v,n),0.,1.),5.);c+=envf(r,.06)*(F*1.3+.06);c+=uLc*(pow(max(dot(r,uL),0.),160.)*4.*sh);\n  float fo=smoothstep(.17,.02,abs(d-.12-.05*sin(t*1.2+gn(p*2.)*9.)))*smoothstep(.34,.62,gn(p*vec2(7.,5.)+vec2(0.,-t*.8)))+smoothstep(.60,.92,gn(vec2(p.x*4.4+h0*1.2,p.y*1.05-t*1.05))*.8+gn(p*vec2(9.,4.)+vec2(0.,-t*1.6))*.25)*.50*dep;\n  c=mix(c,(uGo.y>1.5?vec3(.95,.86,.76):vec3(.80,.88,.92))*lit,clamp(fo,0.,1.)*(uGo.y>1.5?.55:.80));a=mix(.66,.97,smoothstep(0.,.5,d));\n }else{\n  float k=smoothstep(0.,.55,d+(gn(p*3.)-.5)*.25);c=mix(vec3(.16,.19,.15),vec3(.003,.036,.095),k)*lit;\n  float s=gn(vec2(p.x*2.7+gn(p*1.3+t*.2)*1.6,p.y*.50-t*.85)),s2=gn(vec2(p.x*6.1+s*2.,p.y*1.1-t*1.5));c+=(uGo.y>2.5?vec3(.42,.16,.95):vec3(.03,.34,.46))*(smoothstep(.50,.92,s)*.55+smoothstep(.72,.95,s2)*.40)*k*(uGo.y>2.5?1.7:1.);a=mix(.75,1.,k);\n }\n c=tone(c*uDim);a*=in_;o=vec4(c*a+vec3(.055,.040,.030)*wet,a+wet);}";
const VS_LAY = HEAD + "layout(location=0) in vec2 aP;uniform mat4 uVP;uniform vec4 uLy;uniform vec3 uRw;out vec2 vU,vX;void main(){float x=aP.x*uLy.y*3.;vU=vec2(aP.x*1.5+.5,mix(uRw.y,uRw.x,aP.y*.5+.5));vX=vec2(x,uLy.x);gl_Position=uVP*vec4(x,mix(uLy.z,uLy.w,aP.y*.5+.5),uLy.x,1.);if(uRw.z>.5)gl_Position.z=gl_Position.w;}";
const LAMPS = "float litl(vec2 p){if(uAll>.5)return 1.;float l=0.;for(int i=0;i<7;i++){float d=distance(p,uWv[i].xy)*(i<6?1.55:1.);l=max(l,smoothstep(uWv[i].z,uWv[i].z-1.1,d));}return l;}\nvec3 lamps(vec4 t,vec2 x,vec4 d){float a=max(t.a,.02),m=max(t.r,max(t.g,t.b))/a,f=floor(d.y*.5+.001),n=d.y-2.*f,k=smoothstep(.50,.80,m),l=litl(vec2(x.x*15.65/(12.5-x.y),max(x.y,-4.3)));if(f>.5)k*=f>1.5?0.:smoothstep(.10,.26,(t.r-t.b)/a/max(m,.1));vec3 off=f>.5?t.rgb*mix(vec3(.84,.88,.97),vec3(.66,.70,.92),n):mix(t.rgb*vec3(.50,.55,.94)+vec3(.004,.006,.022)*t.a,vec3(.080,.092,.225)*t.a,k);vec3 c=mix(off,t.rgb,l);k*=l;return c*mix(vec3(d.x),vec3(sqrt(d.x)),k)*mix(mix(vec3(1.),vec3(.55,.58,.86),n),vec3(1.),k*.8);}";
const FS_LAY = HEAD + WAVE + LAMPS + "in vec2 vU,vX;out vec4 o;uniform sampler2D uT;uniform vec4 uK;uniform vec3 uHc;void main(){vec4 t=texture(uT,vU);o=vec4(mix(lamps(t,vX,uK),uHc*t.a,uK.z),t.a)*uK.w;}";
const VS_SPR = HEAD + "layout(location=0) in vec2 aP;uniform mat4 uVP,uM;uniform vec4 uUv;out vec2 vU,vX;void main(){vU=mix(uUv.xy,uUv.zw,vec2(aP.x*.5+.5,.5-aP.y*.5));vec4 w=uM*vec4(aP,0.,1.);vX=w.xz;gl_Position=uVP*w;gl_Position.z=gl_Position.w;}";
const FS_SIGN = HEAD + "in vec2 vU;in vec3 vW;out vec4 o;uniform sampler2D uT;uniform vec2 uOn;void main(){vec3 t=texture(uT,vec2(vU.x,1.-vU.y)).rgb;vec2 e=min(vU,1.-vU)*vec2(1.53,1.);float v=.72+.28*smoothstep(0.,.18,min(e.x,e.y));o=vec4(t*v*uOn.x*uOn.y,1.);}";
const VS_QUAD = HEAD + "layout(location=0) in vec2 aP;uniform mat4 uVP,uM;out vec2 vU;out vec3 vW;void main(){vU=aP*.5+.5;vec4 w=uM*vec4(aP,0.,1.);vW=w.xyz;gl_Position=uVP*w;}";
const FS_BEAM = HEAD + "in vec2 vU;in vec3 vW;out vec4 o;uniform vec4 uCol;uniform float uT2;uniform int uK;\nfloat n1(float x){return fract(sin(x*127.1)*43758.5453);}float ns(float x){float i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(n1(i),n1(i+1.),f);}\nvoid main(){float a=0.;vec3 c=uCol.rgb;if(uK==0){float x=abs(vU.x*2.-1.);float st=ns(vU.x*26.+3.)*.6+ns(vU.x*60.-uT2*3.)*.4;float core=exp(-x*x*9.);a=(core*1.1+exp(-x*x*2.6)*(.25+.55*st))*smoothstep(0.,.06,vU.y)*(1.-.55*vU.y)*(1.-smoothstep(.85,1.,x));c=mix(c,vec3(1.,.97,.88),core*.85);float up=fract(vU.y*3.-uT2*2.6+st*2.);a*=.8+.5*smoothstep(.6,1.,up);}\n if(uK==1){vec2 p=vU*2.-1.;float r=length(p),th=atan(p.y,p.x);float ray=ns(th*7.+uT2*.6)*.6+ns(th*17.-uT2*.9)*.4;a=pow(max(1.-r,0.),1.6)*(.35+1.1*ray*ray);}\n if(uK==2){vec2 p=vU*2.-1.;float th=atan(p.y,p.x),r=length(p);float k=ns(th*38.+floor(uT2*18.)*7.3);a=smoothstep(.62,.95,k)*smoothstep(.45,1.15,r);}\n a*=uCol.a;o=vec4(c*a,0.);}";
const THEMES = {
  dusk: { w: "dusk", lamp: 1, day: 0, hz: [0.27, 0.135, 0.33], haz: 0.054, sky: "sky.webp", skm: [0.8, 0.76, 0.92], stars: 0.5, night: 0.22, key: [1.14, 1.04, 0.94], fill: [0.24, 0.21, 0.24], l: [0.26, 0.66, 1.5], r: [1.55, 0.62, 0.2], up: [0.17, 0.19, 0.44], dn: [0.3, 0.17, 0.25], city: 1 },
  snow: { w: "snow", kind: 1, day: 1, bulb: 0, hz: [0.5, 0.68, 1.02], haz: 0.03, sky: "sky_day.webp", skm: [0.9, 0.96, 1.06], night: 0, snow: 1, key: [1.45, 1.38, 1.26], fill: [0.2, 0.22, 0.26], l: [0.4, 0.75, 1.35], r: [0.95, 0.8, 0.7], up: [0.38, 0.52, 0.86], dn: [0.42, 0.48, 0.6] },
  lava: { w: "lava", kind: 2, lamp: 1, day: 0, hz: [0.32, 0.085, 0.105], haz: 0.045, sky: "sky_lava.webp", skm: [0.74, 0.66, 0.8], stars: 0.3, night: 0.14, key: [1.16, 0.98, 0.82], fill: [0.24, 0.18, 0.18], l: [0.75, 0.3, 1.15], r: [1.9, 0.55, 0.12], up: [0.24, 0.14, 0.28], dn: [0.44, 0.17, 0.1], city: 1 },
  farm: { w: "farm", kind: 3, tile: "t_grass.webp", land: 1, bulb: 0.8, sha: 0.42, gk: 0, hz: [0.3, 0.46, 0.4], haz: 0.012, sky: "sky_farm.webp", skm: [1, 1.02, 1.04], night: 0, key: [1.42, 1.28, 1.02], fill: [0.2, 0.21, 0.2], l: [0.45, 0.8, 1.2], r: [1.15, 0.92, 0.5], up: [0.36, 0.52, 0.8], dn: [0.36, 0.44, 0.2] },
  sea: { w: "sea", kind: 4, tile: "t_sand.webp", land: 2, bulb: 0.6, sha: 0.5, gk: 0, hz: [0.012, 0.235, 0.4], haz: 0.068, sky: "sky_sea.webp", skm: [0.78, 0.92, 0.98], night: 0, key: [1.02, 1.18, 1.2], fill: [0.16, 0.22, 0.24], l: [0.2, 0.9, 1.3], r: [0.95, 0.55, 1.1], up: [0.18, 0.46, 0.7], dn: [0.4, 0.42, 0.34] },
  jungle: { w: "jungle", kind: 5, tile: "t_leaf.webp", land: 3, bulb: 0.8, sha: 0.42, gk: 0, hz: [0.4, 0.54, 0.36], haz: 0.013, sky: "sky_jungle.webp", skm: [1, 1.03, 1], night: 0, key: [1.42, 1.26, 0.96], fill: [0.2, 0.22, 0.17], l: [0.35, 1, 0.72], r: [1.3, 0.82, 0.32], up: [0.34, 0.56, 0.54], dn: [0.32, 0.44, 0.16] },
  candy: { w: "candy", kind: 6, tile: "t_icing.webp", land: 4, bulb: 0.92, sha: 0.46, gk: 0, hz: [0.74, 0.46, 0.66], haz: 0.011, sky: "sky_candy.webp", skm: [1, 0.98, 1.02], night: 0, key: [1.4, 1.24, 1.16], fill: [0.23, 0.19, 0.23], l: [0.72, 0.62, 1.4], r: [1.4, 0.66, 0.8], up: [0.52, 0.46, 0.8], dn: [0.62, 0.32, 0.42] },
  space: { w: "space", kind: 7, tile: "t_moon.webp", land: 5, bulb: 0.78, sha: 0.46, gk: 0, hz: [0.085, 0.062, 0.22], haz: 0.02, sky: "sky_space.webp", skm: [0.98, 0.98, 1.04], stars: 0.55, night: 0, key: [1.12, 1.12, 1.24], fill: [0.2, 0.18, 0.28], l: [0.22, 0.75, 1.75], r: [1.4, 0.4, 1.35], up: [0.17, 0.15, 0.46], dn: [0.34, 0.27, 0.46] },
  night: { w: "night", lamp: 1, day: 0, hz: [0.08, 0.08, 0.26], haz: 0.054, sky: "sky_night.webp", skm: [0.84, 0.84, 1], stars: 1, night: 0.8, key: [1.02, 1, 1.08], fill: [0.18, 0.18, 0.26], l: [0.2, 0.62, 1.7], r: [1.35, 0.35, 1], up: [0.12, 0.15, 0.42], dn: [0.2, 0.13, 0.27], city: 1 }
};
Object.assign(THEMES, {
  ice: { w: "ice", dust: [0.86, 0.92, 1], kind: 8, tile: "t_ice.webp", land: 6, bulb: 0.92, sha: 0.46, gk: 0, hz: [0.33, 0.34, 0.64], haz: 0.012, sky: "sky_ice.webp", skm: [0.96, 0.97, 1.02], stars: 0.35, night: 0, snow: 0.45, key: [1.26, 1.18, 1.26], fill: [0.21, 0.21, 0.29], l: [0.3, 0.72, 1.6], r: [1.35, 0.6, 0.92], up: [0.26, 0.3, 0.74], dn: [0.44, 0.46, 0.66] },
  toy: { w: "toy", dust: [0.97, 0.9, 0.76], kind: 9, tile: "t_toy.webp", land: 7, bulb: 0.9, sha: 0.44, gk: 0, hz: [0.56, 0.64, 0.8], haz: 0.01, sky: "sky_toy.webp", skm: [1, 1.01, 1.01], night: 0, key: [1.42, 1.28, 1.06], fill: [0.22, 0.21, 0.2], l: [0.45, 0.74, 1.35], r: [1.3, 0.82, 0.4], up: [0.4, 0.54, 0.84], dn: [0.46, 0.42, 0.26] },
  cloud: { w: "cloud", dust: [0.96, 0.91, 1], kind: 10, tile: "t_cloud.webp", land: 8, bulb: 0.96, sha: 0.48, gk: 0, hz: [0.62, 0.5, 0.84], haz: 0.01, sky: "sky_cloud.webp", skm: [1, 0.98, 1.02], night: 0, key: [1.36, 1.2, 1.16], fill: [0.23, 0.2, 0.26], l: [0.5, 0.66, 1.55], r: [1.4, 0.72, 0.62], up: [0.46, 0.48, 0.92], dn: [0.6, 0.48, 0.72] }
});
const PANELS = (t) => [[[-3.8, 3.5, 6.6], 0.23, 0.23, t.key.map((v) => v * 7.6)], [[3.6, 2.7, 7.4], 0.11, 0.27, t.key.map((v) => v * 2.4)], [[0, 6.3, 0.6], 0.3, 0.16, [2.4 + t.up[0], 2.7 + t.up[1], 3.4 + t.up[2]].map((v) => v * (0.5 + t.up[2]))], [[-5.2, 1.1, -4], 0.17, 0.44, t.l.map((v) => v * 8)], [[5, 1.3, -3.4], 0.19, 0.44, t.r.map((v) => v * 6.5)]].map(([d, w, h, c]) => {
  const n = norm3(d), u = norm3([n[2], 0, -n[0]]), v = [u[1] * n[2] - u[2] * n[1], u[2] * n[0] - u[0] * n[2], u[0] * n[1] - u[1] * n[0]];
  return [n, u, v, w, h, c];
});
const envOf = (t) => {
  const P = PANELS(t), dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], hz = t.hz || t.dn.map((v, i) => (v + t.up[i]) * 0.8), h1 = (a, b) => {
    const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return x - Math.floor(x);
  };
  return (d, b) => {
    const w = 0.1 + b, y = d[1], a = smooth(-0.22 - w, 0.06 + w, y), c = smooth(-w, 0.62 + w, y), o = [0, 1, 2].map((i) => lerp(lerp(t.dn[i] * 0.55, hz[i] * 1.5, a), t.up[i] * 0.8, c));
    for (const [n, u, v, pw, ph, q] of P) {
      const z = dot(d, n);
      if (z <= 0.05) continue;
      const e = Math.max(b, 0.02), k = smooth(pw + e, pw - e, Math.abs(dot(d, u) / z)) * smooth(ph + e, ph - e, Math.abs(dot(d, v) / z)) * Math.min(1, pw / e * 0.9) * Math.min(1, ph / e * 0.9);
      if (k > 0) for (let i = 0; i < 3; i++) o[i] += q[i] * k;
    }
    if (t.city && b < 0.07 && y > -0.05 && y < 0.2) for (let i = 0; i < 9; i++) {
      const a2 = -2.7 + i * 0.68 + 0.12 * Math.sin(i * 5), q = Math.hypot(Math.atan2(d[0], -d[2]) - a2, (y - 0.07 - 0.03 * (i % 2)) * 1.05), g = 4.2 * smooth(0.03 + b, 0.012, q) * Math.min(1, 0.03 / Math.max(b, 0.03));
      if (g > 0) {
        o[0] += g;
        o[1] += g * 0.62;
        o[2] += g * 0.26;
      }
    }
    return o;
  };
};
W.skies = {};
W.P = {};
W.lru = [];
const LAY = [[-21, 25, -0.2, 10.8, 3, 454], [-10.9, 17.2, -0.1, 6.4, 464, 851], [-7.6, 14.6, -0.1, 5.1, 861, 1226], [-4.85, 12.2, -0.05, 3.1, 1236, 1500], [-3.15, 11, -0.05, 3.05, 1510, 1799], [-2.15, 10.2, -0.02, 1.05, 1809, 1916], [2.9, 7.8, -0.02, 0.8, 1926, 2034]].map((l) => [...l.slice(0, 4), l[4] / 2048, l[5] / 2048]);
W.raw = {};
const raw = (f) => W.raw[f] || (W.raw[f] = grab(f).catch((x) => {
  delete W.raw[f];
  throw x;
})), pull = async (f) => createImageBitmap(new Blob([await raw(f)], { type: "image/webp" }));
const up = (i, o) => {
  const t = E.tex(i, o);
  if (i.close) i.close();
  return t;
};
W.warm = async (n) => {
  const t = THEMES[n];
  for (const f of [t.sky, "w_".concat(t.w, ".webp"), "g_".concat(t.w, ".webp"), ...t.tile ? [t.tile] : []]) await raw(f).catch(() => {
  });
};
W.theme = (name) => {
  const t = THEMES[name], e = E.env;
  W.th = name;
  W.dust = t.dust;
  e.Lc = t.key;
  e.Fi = t.fill;
  e.R0 = t.l;
  e.R1 = t.r;
  e.skyT = t.up;
  e.skyG = t.dn;
  e.snow = t.snow || 0;
  e.skm = t.skm || [1, 1, 1];
  W.baseNight = E.night0 = t.night;
  E.cube = t.cu || (t.cu = E.makeCube(envOf(t)));
  if (W.skies[t.sky]) W.sky = W.skies[t.sky];
  const p = W.P[name];
  if (p) {
    W.pl = p;
    W.lru = [...W.lru.filter((n) => n !== name), name];
    W.trim();
  } else if (t.w) W.need(name).then((ok) => {
    if (ok && W.th === name) W.theme(name);
  });
};
W.trim = () => {
  while (W.lru.length > 3) {
    const n = W.lru.shift(), p = W.P[n];
    if (p && p !== W.pl) {
      for (const k in p) if (p[k]) E.gl.deleteTexture(p[k]);
      delete W.P[n];
      const s = THEMES[n].sky, q = W.skies[s];
      if (q && q !== W.sky && !W.lru.some((z) => THEMES[z].sky === s)) {
        E.gl.deleteTexture(q);
        delete W.skies[s];
      }
    }
  }
};
W.need = async (name) => {
  const t = THEMES[name];
  try {
    await Promise.all([W.skies[t.sky] || pull(t.sky).then((i) => {
      if (!W.skies[t.sky]) W.addSky(t.sky, i);
    }), t.w && !W.P[name] ? t.job = t.job || Promise.all([pull("w_".concat(t.w, ".webp")), pull("g_".concat(t.w, ".webp")), t.tile ? pull(t.tile) : 0]).then(([a, b, c]) => {
      const gl = E.gl, m = gl.MIRRORED_REPEAT, k = t.kind || 0;
      W.pGnd[k] = W.pGnd[k] || E.prog(VS_GND, FS_GND(k));
      if (t.land) W.pRiv = W.pRiv || E.prog(VS_RIV, FS_RIV);
      W.P[name] = { w: up(a, { mip: true, pre: true, ws: m }), g: up(b, { ws: m }), t: c ? up(c, { mip: true, ws: gl.REPEAT, wt: gl.REPEAT }) : null };
    }).finally(() => {
      t.job = null;
    }) : 0, W.ex(W.sheet(t))]);
    return true;
  } catch (x) {
    console.error(x);
    return false;
  }
};
W.has = (name) => W.skies[THEMES[name].sky] && W.P[name] && W.xt[W.sheet(THEMES[name])];
W.sheet = (t) => t.land > 5 ? "w_v" : t.land > 2 ? "w_z" : t.land ? "w_y" : "w_x";
W.xt = {};
W.xj = {};
W.ex = (n) => W.xt[n] || W.xj[n] || (W.xj[n] = pull(n + ".webp").then((i) => {
  W.xt[n] = up(i, { mip: true, pre: true });
}).finally(() => {
  W.xj[n] = null;
}));
W.addSky = (file, img) => {
  W.skies[file] = up(img, { mip: true, ws: E.gl.MIRRORED_REPEAT });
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
  W.plates = [];
  W.pSky = E.prog(VS_SKY, FS_SKY);
  W.pGnd = {};
  W.pLay = E.prog(VS_LAY, FS_LAY);
  W.pSpr = E.prog(VS_SPR, FS_LAY);
  W.river = null;
  W.pSign = E.prog(VS_QUAD, FS_SIGN);
  W.pBeam = E.prog(VS_QUAD, FS_BEAM);
  W.pTor = E.prog(VS_TOR, FS_TOR);
  W.pPlate = E.prog(VS_QUAD, FS_PLATE);
  W.torn = [];
  W.vSky = gl.createVertexArray();
  W._m = new Float32Array(16);
  W.ring = [0, 0, 0, 0];
  W.ringc = [1, 0.8, 0.4];
  W.waves = Array.from({ length: 7 }, () => [0, 0, -5, 0]);
  W.ao = [[-2.5, 0, 1, 0], [2.5, 0, 1, 0]];
  W.build();
  W.beams = [];
  const q = gl.createBuffer();
  W.vq = gl.createVertexArray();
  gl.bindVertexArray(W.vq);
  gl.bindBuffer(gl.ARRAY_BUFFER, q);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);
  W.theme("dusk");
};
W.build = () => {
  const gl = E.gl, V = [], N = [], quad = (a, b2, c2, d, n) => {
    for (const p of [a, b2, c2, a, c2, d]) V.push(...p, ...n);
  }, up2 = [0, 1, 0], flat = (x0, x1, z0, z1, y) => quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], up2), end = () => N.push(V.length / 6);
  flat(-140, 140, -1.86, 40, 0);
  end();
  flat(-150, 150, -170, -3.25, 0);
  flat(-0.95, 0.95, -28, -1.86, 0);
  for (const s of [-1, 1]) {
    const x2 = (a, b2) => s < 0 ? [-b2, -a] : [a, b2];
    flat(...x2(0.91, 1.4), -28, -3.2, 0.069);
    flat(...x2(0.91, 140), -3.3, -1.86, 0.069);
    const c2 = [[s * 0.91, 0, -28], [s * 0.91, 0, -1.86], [s * 0.91, 0.069, -1.86], [s * 0.91, 0.069, -28]];
    quad(...s < 0 ? [c2[1], c2[0], c2[3], c2[2]] : c2, [-s, 0, 0]);
    const [l, r] = x2(0.91, 140);
    quad([l, 0, -1.86], [r, 0, -1.86], [r, 0.069, -1.86], [l, 0.069, -1.86], [0, 0, 1]);
  }
  end();
  flat(-150, 150, -170, -1.86, 0);
  end();
  const b = gl.createBuffer();
  W.vg = gl.createVertexArray();
  gl.bindVertexArray(W.vg);
  gl.bindBuffer(gl.ARRAY_BUFFER, b);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(V), gl.STATIC_DRAW);
  for (let i = 0; i < 2; i++) {
    gl.enableVertexAttribArray(i);
    gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12);
  }
  gl.bindVertexArray(null);
  W.gn = N;
  {
    const r = rng(41), a = new Uint8Array(65536 * 4);
    for (let i = 0; i < a.length; i++) a[i] = r() * 256;
    W.noise = E.tex({ raw: a, w: 256, h: 256 }, { ws: gl.REPEAT, wt: gl.REPEAT });
  }
  W.signs = [[-41.4, 20.2, 4.62, 3.02], [42.6, 20.6, 4.62, 3.02], [-14.6, 16.8, 4.02, 2.62], [14.9, 17, 4.02, 2.62], [-57.6, 22.9, 4.62, 3.02], [58.8, 23.1, 4.62, 3.02]].map(([x2, y, w, h], i) => ({ p: [x2 / 9, y / 9, -3.15], w: w / 9, h: h / 9, on: 0, i }));
  const c = document.createElement("canvas");
  c.width = 384;
  c.height = 251;
  const x = c.getContext("2d");
  x.fillStyle = "#120d33";
  x.fillRect(0, 0, 384, 251);
  x.font = '900 150px "GameLatin","GameHan",sans-serif';
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.fillStyle = "#4a3f9a";
  x.fillText("?", 192, 134);
  W.blank = E.tex(c, { mip: true });
  W.lamps = [];
  for (let i = 0; i < 36; i += 3) {
    const x2 = -101.85 + i * 5.82;
    if (Math.abs(x2) > 9.5) W.lamps.push([x2 / 9, 0.725, -2.08]);
  }
  W.foot = [[-1.7, -3.15, 1, 1, 1.2]];
  W.star = [0, 9.35, -21];
};
W.setSign = (i, text, color, latin) => {
  const s = W.signs[i], c = document.createElement("canvas");
  c.width = 384;
  c.height = 251;
  const x = c.getContext("2d"), p = rgbOf(color[0]);
  x.fillStyle = color[1];
  x.fillRect(0, 0, 384, 251);
  const g = x.createRadialGradient(192, 126, 20, 192, 126, 220);
  g.addColorStop(0, "rgba(".concat(p, ",.62)"));
  g.addColorStop(0.55, "rgba(".concat(p, ",.24)"));
  g.addColorStop(1, "rgba(".concat(p, ",0)"));
  x.fillStyle = g;
  x.fillRect(0, 0, 384, 251);
  let fs = 186;
  const f = () => x.font = "900 ".concat(fs, "px ").concat(latin ? '"GameLatin"' : '"GameZi","GameHan"', ',"Noto Sans SC",sans-serif');
  f();
  while (x.measureText(text).width > 322 && fs > 40) {
    fs -= 6;
    f();
  }
  x.textAlign = "center";
  x.textBaseline = "middle";
  x.shadowColor = color[0];
  x.shadowBlur = 30;
  x.fillStyle = "#fff";
  for (let k = 0; k < 3; k++) {
    if (k === 2) x.shadowBlur = 0;
    x.fillText(text, 192, latin ? 128 : 134);
  }
  const gl = E.gl;
  if (s.tex) gl.deleteTexture(s.tex);
  s.tex = E.tex(c, { mip: true });
  s.target = 1;
  s.t0 = E.time;
  s.c = p.map((v) => v / 255);
};
W.resetSigns = () => W.signs.forEach((s) => {
  s.on = 0;
  s.target = 0;
});
W.wheelA = 0;
W.step = (dt) => {
  W.wheelA = (W.wheelA + dt * 0.1) % 6.2831853;
  for (const s of W.signs) if (s.target && s.on < 1) s.on = Math.min(1, s.on + dt * 1.4);
};
W.beam = (p, w, h, col, k = 0, o = {}) => {
  const b = Object.assign({ p, w, h, col, k, a: 1, t: 0 }, o);
  W.beams.push(b);
  return b;
};
W.floor = (k) => {
  var _a, _b, _c, _d;
  const gl = E.gl, th = THEMES[W.th], u = W.pGnd[th.kind || 0], all = W.waves[6][2] > 45;
  E.useLight(u);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, W.pl.g);
  gl.uniform1i(u.uG, 0);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, W.noise);
  gl.uniform1i(u.uN, 1);
  if (W.pl.t) {
    gl.activeTexture(gl.TEXTURE2);
    gl.bindTexture(gl.TEXTURE_2D, W.pl.t);
    gl.uniform1i(u.uTx, 2);
  }
  gl.uniform4fv(u.uRing, W.ring);
  gl.uniform3fv(u.uRingc, W.ringc);
  gl.uniform4fv(u["uAo[0]"], W.ao.flat());
  gl.uniform4f(u.uKi, (_a = th.sha) != null ? _a : 0.46, (_b = th.bulb) != null ? _b : 1, (_c = th.gk) != null ? _c : 0.2, (_d = th.haz) != null ? _d : 0.033);
  gl.uniform3fv(u.uHz, th.hz || [0.5, 0.6, 0.7]);
  gl.uniform4fv(u["uWv[0]"], W.waves.flatMap((w) => w.slice(0, 4)));
  gl.uniform1f(u.uAll, all ? 1 : 0);
  gl.bindVertexArray(W.vg);
  const N = W.gn;
  if (!k) gl.drawArrays(gl.TRIANGLES, 0, N[0]);
  else if (th.land) gl.drawArrays(gl.TRIANGLES, N[1], N[2] - N[1]);
  else gl.drawArrays(gl.TRIANGLES, N[0], N[1] - N[0]);
};
W.drawRiver = () => {
  const gl = E.gl, u = W.pRiv || (W.pRiv = E.prog(VS_RIV, FS_RIV));
  E.useLight(u);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, W.noise);
  gl.uniform1i(u.uN, 1);
  gl.uniform2f(u.uGo, W.river.k, W.th === "sea" ? 1 : W.th === "candy" ? 2 : W.th === "space" ? 3 : 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.disable(gl.CULL_FACE);
  gl.bindVertexArray(W.vq);
  gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  gl.disable(gl.BLEND);
  gl.enable(gl.CULL_FACE);
};
W.draw = () => {
  const gl = E.gl;
  gl.enable(gl.CULL_FACE);
  gl.enable(gl.DEPTH_TEST);
  gl.frontFace(gl.CCW);
  if (!W.pl) return;
  W.floor(0);
  for (const s of W.signs) if (s.on > 0.02 && s.target) E.immediate.push({ p: [s.p[0], s.p[1], s.p[2] + 0.1], s: 1.5, c: s.c || [1, 0.8, 0.5], a: 0.26 * s.on });
  if (THEMES[W.th].lamp) for (const l of W.lamps) {
    let k = 0;
    for (const w of W.waves) k = Math.max(k, smooth(w[2], w[2] - 1, Math.hypot(l[0] - w[0], l[2] - w[1])));
    if (k > 0.02) E.immediate.push({ p: l, s: 0.3, c: [1, 0.7, 0.34], a: k * (0.42 + 0.05 * Math.sin(E.time * 2.1 + l[0] * 5)) });
  }
};
const XC = (x, y, w, h, H = 768) => [x / 1024, y / H, (x + w) / 1024, (y + h) / H];
W.spr = [
  (t, D) => {
    const o = [], x = -6.667, y = 2.611, z = -8, R = 2, A = W.wheelA, X = D * 1024;
    o.push([XC(X, 0, 512, 512), 0, x, y, z, R / 0.9, R / 0.9, A, 1, 1]);
    for (let i = 0; i < 14; i++) {
      const a = A + i * Math.PI / 7;
      o.push([XC(X + i % 5 * 100, 512, 100, 128), 0, x + Math.cos(a) * R, y + Math.sin(a) * R - 0.211, z + 1e-3, 0.244, 0.311, 0, 1, 1]);
    }
    const car = (q, x2, z2, a) => o.push([XC(X + q * 128, 640, 128, 128), 0, x2, q === 2 ? 0.193 : 0.167, z2, 0.3056, 0.3056, 0, a]);
    car(3, 0.66, -4.9, 1);
    for (const [q, x2, b, s] of [[0, 0.4, 0, 1], [3, 0.4, 11, 1], [1, -0.4, 4, -1], [2, -0.4, 15, -1]]) {
      const k = (t * 0.42 + b) % 21;
      car(q, x2, s > 0 ? -7 - k : -28 + k, smooth(0, 1.4, k) * smooth(21, 19.6, k));
    }
    return o;
  },
  (t) => {
    const o = [[XC(0, 0, 512, 512), 0, 0, 5.633, -20.95, 2.722, 2.722, -t * 0.32]];
    [[-7.4, 7, -20.5, 1.7, 0], [9.6, 8.2, -23, 1.9, 1], [4.6, 6.1, -20.8, 1.1, 2]].forEach(([x, y, z, s, c], i) => o.push([XC(c * 148, 512, 147, 256), 0, x + Math.sin(t * 0.05 + i * 2) * 1.4, y + Math.sin(t * 0.35 + i * 1.7) * 0.16, z, 0.344 * s, 0.6 * s, Math.sin(t * 0.4 + i) * 0.03]));
    return o;
  },
  (t) => {
    const o = [], F = (c, x, y, z, s, f, r) => o.push([f > 0 ? XC(512 + c % 3 * 170, (c / 3 | 0) * 228, 170, 227) : XC(682 + c % 3 * 170, (c / 3 | 0) * 228, -170, 227), 0, x, y, z, 0.2667 * s, 0.3556 * s, r]);
    [[0, 3.1, -9.6, 0.55, 1.5, 4], [1, 4.4, -13.5, -0.42, 1.9, 3], [2, 2.2, -6.2, 0.38, 1.2, 3], [3, 5.6, -17, -0.6, 2.2, 5], [0, 1.6, -4, -0.3, 0.8, 2]].forEach(([c, y, z, v, s, N], g) => {
      const W_ = 9 - z * 0.75;
      for (let i = 0; i < N; i++) {
        const p = (t * Math.abs(v) + g * 7.3 + i * 0.55 * s + W_ * 9) % (W_ * 2) - W_, w = Math.sin(t * 2.4 + i * 1.9 + g);
        F(c, (v > 0 ? 1 : -1) * p, y + i % 2 * 0.34 * s + Math.sin(t * 0.8 + i * 1.3 + g * 2) * 0.16, z - i * 0.02, s * (1 - 0.1 * (i % 3)), v, w * 0.05);
      }
    });
    {
      const W_ = 18, p = (t * 0.26 + 30) % (W_ * 2) - W_;
      F(5, -p, 4.7 + Math.sin(t * 0.5) * 0.3, -12, 2.6, 1, Math.sin(t * 0.9) * 0.06);
    }
    [[4, -9.2, 3.9, -11.5, 2], [4, 8.6, 4.8, -14, 2.5], [4, 3.6, 5.9, -19, 2.2]].forEach(([c, x, y, z, s], i) => {
      const b = Math.sin(t * 0.9 + i * 2);
      const e = [XC(682, 228, 170, 227), 0, x + Math.sin(t * 0.13 + i) * 0.8, y + b * 0.28, z, 0.2667 * s * (1 + 0.06 * b), 0.3556 * s * (1 - 0.05 * b), Math.sin(t * 0.3 + i) * 0.08, 0.92];
      o.push(e);
    });
    return o;
  },
  (t) => {
    const o = [], Z = (x, y, w, h) => XC(x, y, w, h, 1024);
    for (let i = 0; i < 7; i++) {
      const k = (t * 0.075 + i / 7) % 1, s = 0.42 + 1.9 * k;
      o.push([Z(514, 0, 192, 192), 0, 0.1 + Math.sin(i * 2.4 + k * 3) * 0.3 + k * 1.5, 7.75 + k * 4.4, -21.6 - i * 0.01, s, s, i * 1.3 + k * 0.8, smooth(0, 0.12, k) * smooth(1, 0.45, k) * 0.92, 1]);
    }
    [[8.6, -17, 0.62, 1.05, 0], [7.4, -14, -0.46, 0.85, 9], [9.8, -20, 0.52, 1.25, 21]].forEach(([y, z, v, s, b], i) => {
      const W_ = 11 - z * 0.8, p = (t * Math.abs(v) + b) % (W_ * 2) - W_, g = (t * 1.1 + i * 1.7) % 6, f = g < 3.2 ? [0, 1, 2, 1][Math.floor(t * 6 + i) % 4] : 1;
      o.push([Z(514 + f * 170, 194, 168, 168), 0, v > 0 ? p : -p, y + Math.sin(t * 0.6 + i * 2) * 0.35, z, 1.15 * s, 1.15 * s, Math.sin(t * 0.5 + i) * 0.1]);
    });
    [[-3.1, 2.5, -4.6, 0], [3.4, 2.1, -3.9, 1], [-6.4, 3, -7, 2], [6.2, 3.3, -7.3, 0], [1, 3.6, -9.5, 1]].forEach(([x, y, z, c], i) => {
      const w = 0.3 + 0.7 * Math.abs(Math.sin(t * 7 + i * 1.9));
      o.push([Z(514 + c * 130, 364, 128, 128), 0, x + Math.sin(t * 0.42 + i * 2.1) * 1.3, y + Math.sin(t * 1.15 + i) * 0.34 + Math.sin(t * 2.9 + i) * 0.08, z, 0.19 * w, 0.19, Math.sin(t * 0.8 + i) * 0.35]);
    });
    return o;
  },
  (t) => {
    const o = [], Z = (x, y, w, h) => XC(x, y, w, h, 1024);
    o.push([Z(0, 0, 512, 512), 0, 0, 7, -21.5, 4.7, 4.7, -t * 0.12, 1]);
    [[-6.7, 6.9, -20.4, 1.7, 0], [7.4, 7.9, -20.6, 1.9, 1], [3.9, 5.3, -16, 1.15, 2], [-10.8, 8.4, -20.8, 1.5, 2]].forEach(([x, y, z, s, c], i) => o.push([Z(c * 149, 514, 147, 256), 0, x + Math.sin(t * 0.06 + i * 2) * 1.3, y + Math.sin(t * 0.4 + i * 1.7) * 0.2, z, 0.4 * s, 0.7 * s, Math.sin(t * 0.45 + i) * 0.05]));
    return o;
  },
  (t) => {
    const o = [], Z = (x, y, w, h) => XC(x, y, w, h, 1024), S = (c, x, y, z, s, r) => o.push([Z(450 + c * 192, 514, 190, 160), 0, x, y, z, 0.95 * s, 0.8 * s, r, 1, 1]);
    o.push([Z(450, 676, 360, 224), 0, -7.6, 9.3, -24, 2.1, 1.31, Math.sin(t * 0.1) * 0.04, 1, 1]);
    S(0, 5.6 + Math.sin(t * 0.31) * 2.2, 6.9 + Math.sin(t * 0.9) * 0.3, -17, 1.15, Math.sin(t * 0.62) * 0.16);
    S(1, -4.6 + Math.sin(t * 0.17) * 0.7, 6.3 + Math.sin(t * 0.37) * 0.45, -14, 0.95, Math.sin(t * 0.23) * 0.5);
    {
      const W_ = 24, p = (t * 0.34 + 9) % (W_ * 2) - W_;
      S(2, p, 9.9 + Math.sin(t * 0.1) * 0.3, -22, 1.05, 0.2 + t * 0.05);
    }
    return o;
  },
  (t) => {
    const o = [], Z = (x, y, w, h) => XC(x, y, w, h, 1024);
    for (let i = 0; i < 4; i++) {
      const k = t * 0.05 + i * 1.7;
      o.push([Z(0, 640, 512, 256), 0, -9 + i * 6.2 + Math.sin(k) * 2.2, 8.7 + Math.sin(k * 1.3 + 1) * 0.5, -23 - i * 0.02, 5.4, 2.3 + 0.4 * Math.sin(k * 1.7), Math.sin(k * 0.8) * 0.1, 0.34 + 0.16 * Math.sin(k * 2.1), 1]);
    }
    [[0, -0.34, 0], [1, 0.36, 8.6], [2, -0.02, 16.4]].forEach(([c, x, b], i) => {
      const k = (t * 0.62 + b) % 25, z = -26 + k * 0.82, w = Math.sin(t * 2.1 + i * 2);
      o.push([Z(c * 172, 0, 170, 212), 0, x * (1 + 0.5 * smooth(-26, -8, z)) + w * 0.05, 0.335 + Math.abs(w) * 0.012, z, 0.27, 0.337, w * 0.13, smooth(0, 2, k) * smooth(25, 22.6, k)]);
    });
    return o;
  },
  (t) => {
    const o = [], Z = (x, y, w, h) => XC(x, y, w, h, 1024);
    {
      const W_ = 15, p = (t * 0.55 + 11) % (W_ * 2) - W_, b = Math.abs(Math.sin(t * 5)) * 0.01;
      o.push([Z(0, 214, 768, 192), 0, p, 0.585 + b, -6.1, 2.35, 0.5875, 0]);
    }
    [[-3.45, 3.02, -9.75, 1.15, -0.55], [4.1, 3.46, -9.98, 1.28, 0.42]].forEach(([x, y, z, r, v]) => o.push([Z(512, 408, 256, 256), 0, x, y, z, r, r, t * v, 1]));
    {
      const W_ = 21, p = (t * 0.5 + 25) % (W_ * 2) - W_;
      o.push([Z(516, 0, 168, 212), 0, p, 8.4 + Math.sin(t * 0.7) * 0.35, -20.6, 1.05, 1.32, Math.cos(t * 0.7) * 0.07, 1]);
    }
    o.push([Z(686, 0, 168, 212), 0, 5.3 + Math.sin(t * 0.23) * 1.2, 7.4 + Math.sin(t * 0.51) * 0.55, -19.4, 0.92, 1.16, 0.2 + Math.sin(t * 0.62) * 0.18, 1]);
    [[-1.9, 7.9, -20.2, 1], [9.4, 9.2, -20.8, 0.85]].forEach(([x, y, z, s], i) => o.push([Z(856, 0, 168, 212), 0, x + Math.sin(t * 0.09 + i * 2) * 1.6, y + Math.sin(t * 0.33 + i) * 0.35, z, 0.95 * s, 1.2 * s, Math.sin(t * 0.5 + i) * 0.06, 1]));
    return o;
  },
  (t) => {
    const o = [], Z = (x, y, w, h) => XC(x, y, w, h, 1024);
    {
      const W_ = 25, p = (t * 0.3 + 21) % (W_ * 2) - W_;
      o.push([Z(770, 214, 254, 181), 0, p, 8.3 + Math.sin(t * 0.42) * 0.45, -20.6, 2.5, 1.78, Math.cos(t * 0.42) * 0.06, 1]);
    }
    [[-3.6, 7.6, -19.5, 1.15], [8.9, 6.7, -16.5, 0.9]].forEach(([x, y, z, s], i) => o.push([Z(0, 408, 168, 230), 0, x + Math.sin(t * 0.07 + i * 2) * 1.5, y + Math.sin(t * 0.37 + i * 1.7) * 0.28, z, 0.82 * s, 1.12 * s, Math.sin(t * 0.4 + i) * 0.05]));
    [[7.2, -13, 0.62, 0.52, 3], [6.5, -13.2, 0.62, 0.44, 0.8], [9.3, -18, -0.5, 0.62, 17]].forEach(([y, z, v, s, b], i) => {
      const W_ = 10 - z * 0.8, p = (t * Math.abs(v) + b) % (W_ * 2) - W_, f = Math.sin(t * 5.2 + i * 1.9);
      o.push([v > 0 ? Z(170, 408, 168, 230) : Z(338, 408, -168, 230), 0, v > 0 ? p : -p, y + Math.sin(t * 0.8 + i * 2) * 0.22, z, 1 * s, 1.37 * s * (0.8 + 0.2 * f), 0.06 * Math.sin(t * 0.8 + i), 0.95]);
    });
    {
      const W_ = 16, p = (t * 0.24 + 13) % (W_ * 2) - W_;
      o.push([Z(340, 408, 168, 230), 0, -p, 1.62 + Math.sin(t * 0.7) * 0.07, -9.6, 1.02, 1.4, Math.sin(t * 0.7 + 1) * 0.05]);
    }
    return o;
  }
];
W.drawLay = () => {
  var _a;
  const gl = E.gl, e = E.env, p = W.pl, th = THEMES[W.th];
  if (!p) return;
  if (W.th === "sea" && Math.random() < 0.1) {
    const x = rand(-9, 9), z = rand(-9, 2);
    E.spawn({ p: [x, 0.1, z], v: [rand(-0.1, 0.1), rand(0.7, 1.4), 0], img: 3, s: rand(0.05, 0.16), life: rand(2.5, 4), c: [0.85, 1, 1], a: 0.7, add: 0.3 });
  }
  gl.depthFunc(gl.LEQUAL);
  gl.depthMask(false);
  W.floor(1);
  if (W.river) W.drawRiver();
  const d = Math.pow(clamp((_a = e.dim) != null ? _a : 1, 1e-3, 1), 0.4545), b = W.baseNight, n = clamp((e.night - b) / Math.max(1 - b, 0.05)) + (th.land ? 4 : th.day ? 2 : 0), all = W.waves[6][2] > 45 ? 1 : 0;
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.disable(gl.CULL_FACE);
  gl.bindVertexArray(W.vq);
  gl.activeTexture(gl.TEXTURE0);
  const u = W.pLay, s = W.pSign, m = W._m;
  const wv = W.waves.flatMap((w) => w.slice(0, 4)), hc = th.hz.map((x) => Math.pow(x * 0.78 / (x * 0.55 + 0.42), 0.4545)), on = (q) => {
    gl.useProgram(q.p);
    gl.uniformMatrix4fv(q.uVP, false, E.VP);
    gl.uniform1i(q.uT, 0);
  };
  for (const q of [u, W.pSpr]) {
    on(q);
    gl.uniform4fv(q["uWv[0]"], wv);
    gl.uniform1f(q.uAll, all);
    gl.uniform4f(q.uK, d, n, 0, 1);
    gl.uniform3fv(q.uHc, hc);
  }
  const S = W.spr[th.land || 0](E.time, th.day * 0.5).sort((a, b2) => a[4] - b2[4]), xt = W.xt[W.sheet(th)];
  let k = 0;
  const some = (z1) => {
    var _a2;
    if (!xt || k >= S.length || S[k][4] >= z1) return;
    const v = W.pSpr;
    gl.useProgram(v.p);
    gl.bindTexture(gl.TEXTURE_2D, xt);
    for (; k < S.length && S[k][4] < z1; k++) {
      const [c, , x, y, z, hw, hh, r = 0, a = 1, cl] = S[k];
      gl.uniform4f(v.uK, d, n, cl ? 0 : 1 - Math.exp(Math.min(0, z + 3.7) * ((_a2 = th.haz) != null ? _a2 : 0.033)), a);
      gl.uniform4f(v.uUv, c[0], c[1], c[2], c[3]);
      M4.trs(m, x, y, z, 0, 0, r, hw, hh, 1);
      gl.uniformMatrix4fv(v.uM, false, m);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    }
  };
  LAY.forEach((l, i) => {
    some(l[0]);
    if (i === 5 && !(W.bare && th.land)) {
      on(s);
      for (const q of W.signs) {
        const live = q.tex && q.target, fl = q.on < 1 && q.on > 0 ? Math.sin(E.time * 60) > -0.2 ? q.on : 0.1 : q.on;
        gl.bindTexture(gl.TEXTURE_2D, live ? q.tex : W.blank);
        gl.uniform2f(s.uOn, live ? 0.25 + 0.75 * fl : 1, live ? lerp(1, d, 0.5) : d);
        M4.trs(m, q.p[0], q.p[1], q.p[2], 0, 0, 0, q.w, q.h, 1);
        gl.uniformMatrix4fv(s.uM, false, m);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      }
    }
    if (i === 4 && W.bare && th.land) return;
    gl.useProgram(u.p);
    gl.bindTexture(gl.TEXTURE_2D, p.w);
    gl.uniform4f(u.uLy, l[0], l[1], l[2], l[3]);
    gl.uniform3f(u.uRw, l[4], l[5], i < 6 ? 1 : 0);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  });
  gl.disable(gl.BLEND);
  gl.enable(gl.CULL_FACE);
  gl.depthMask(true);
  gl.depthFunc(gl.LESS);
  gl.bindVertexArray(null);
};
W.drawSky = () => {
  const gl = E.gl, u = W.pSky;
  E.useLight(u);
  gl.activeTexture(gl.TEXTURE1);
  gl.bindTexture(gl.TEXTURE_2D, W.sky);
  gl.uniform1i(u.uSky, 1);
  gl.uniform3fv(u.uSkm, E.env.skm);
  {
    const b = W.baseNight, n = clamp((E.env.night - b) / Math.max(1 - b, 0.05)) * (THEMES[W.th].lamp ? 1 : 0.58);
    gl.uniform2f(u.uSn, n, Math.max(n, THEMES[W.th].stars || 0));
  }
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
  W.drawLay();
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
