"use strict";
const rgbOf = (c) => c[0] === "#" ? [0, 1, 2].map((i) => parseInt(c.length < 6 ? c[i + 1] + c[i + 1] : c.slice(i * 2 + 1, i * 2 + 3), 16)) : c.match(/[\d.]+/g).slice(0, 3).map(Number);
const cmix = (a, k, b) => {
  const A = rgbOf(a), B = rgbOf(b);
  return "rgb(".concat(A.map((v, i) => Math.round(v * k + B[i] * (1 - k))), ")");
};
const shades = (e, n, c) => {
  const s = e.style, p = rgbOf(c), o = { "": c, w: cmix(c, 0.27, "#ffffff"), l: cmix(c, 0.75, "#ffffff"), k: cmix(c, 0.65, "#201050"), a: "rgba(".concat(p, ",.22)"), g: "rgba(".concat(p, ",.7)") };
  for (const k in o) s.setProperty(n + k, o[k]);
};
const E = {};
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, x) => {
  x = clamp((x - a) / (b - a));
  return x * x * (3 - 2 * x);
};
const damp = (a, b, k, dt) => lerp(a, b, 1 - Math.exp(-k * dt));
const rand = (a = 1, b) => b === void 0 ? Math.random() * a : a + Math.random() * (b - a);
const pick = (a) => a[Math.random() * a.length | 0];
function rng(seed) {
  return () => {
    seed |= 0;
    seed = seed + 1831565813 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
}
const srgb = (h) => [(h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255].map((v) => v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4));
const M4 = {
  id: () => {
    const m = new Float32Array(16);
    m[0] = m[5] = m[10] = m[15] = 1;
    return m;
  },
  mul(o, a, b) {
    for (let c = 0; c < 4; c++) {
      const x = b[c * 4], y = b[c * 4 + 1], z = b[c * 4 + 2], w = b[c * 4 + 3];
      for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * x + a[4 + r] * y + a[8 + r] * z + a[12 + r] * w;
    }
    return o;
  },
  // rotation order Ry*Rx*Rz, same as the modelling tool
  trs(o, x, y, z, rx, ry, rz, sx = 1, sy = 1, sz = 1) {
    const a = Math.cos(rx), b = Math.sin(rx), c = Math.cos(ry), d = Math.sin(ry), e = Math.cos(rz), f = Math.sin(rz);
    o[0] = (c * e + d * b * f) * sx;
    o[1] = a * f * sx;
    o[2] = (-d * e + c * b * f) * sx;
    o[3] = 0;
    o[4] = (-c * f + d * b * e) * sy;
    o[5] = a * e * sy;
    o[6] = (d * f + c * b * e) * sy;
    o[7] = 0;
    o[8] = d * a * sz;
    o[9] = -b * sz;
    o[10] = c * a * sz;
    o[11] = 0;
    o[12] = x;
    o[13] = y;
    o[14] = z;
    o[15] = 1;
    return o;
  },
  persp(o, fy, asp, n, f, sx = 0, sy = 0) {
    const t = 1 / Math.tan(fy / 2);
    o.fill(0);
    o[0] = t / asp;
    o[5] = t;
    o[8] = -sx;
    o[9] = -sy;
    o[10] = (f + n) / (n - f);
    o[11] = -1;
    o[14] = 2 * f * n / (n - f);
    return o;
  },
  ortho(o, w, h, n, f) {
    o.fill(0);
    o[0] = 1 / w;
    o[5] = 1 / h;
    o[10] = 2 / (n - f);
    o[14] = (f + n) / (n - f);
    o[15] = 1;
    return o;
  },
  look(o, e, c, roll = 0) {
    let zx = e[0] - c[0], zy = e[1] - c[1], zz = e[2] - c[2], l = 1 / Math.hypot(zx, zy, zz);
    zx *= l;
    zy *= l;
    zz *= l;
    let ux = Math.sin(roll), uy = Math.cos(roll), xx = uy * zz, xy = -ux * zz, xz = ux * zy - uy * zx;
    l = 1 / Math.hypot(xx, xy, xz);
    xx *= l;
    xy *= l;
    xz *= l;
    const yx = zy * xz - zz * xy, yy = zz * xx - zx * xz, yz = zx * xy - zy * xx;
    o[0] = xx;
    o[1] = yx;
    o[2] = zx;
    o[3] = 0;
    o[4] = xy;
    o[5] = yy;
    o[6] = zy;
    o[7] = 0;
    o[8] = xz;
    o[9] = yz;
    o[10] = zz;
    o[11] = 0;
    o[12] = -(xx * e[0] + xy * e[1] + xz * e[2]);
    o[13] = -(yx * e[0] + yy * e[1] + yz * e[2]);
    o[14] = -(zx * e[0] + zy * e[1] + zz * e[2]);
    o[15] = 1;
    return o;
  },
  pt(m, x, y, z) {
    return [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]];
  }
};
const norm3 = (v) => {
  const l = 1 / Math.hypot(...v);
  return v.map((x) => x * l);
};
const HEAD = "#version 300 es\nprecision highp float; precision highp int; precision highp sampler2DShadow;\n";
const LIGHT = "\nprecision mediump samplerCube;\nuniform vec3 uEye,uL,uLc,uFi,uR0,uR1,uSkyT,uSkyG; uniform vec4 uPl; uniform vec3 uPlc; uniform float uNight,uPow,uTime; uniform sampler2DShadow uSh; uniform samplerCube uCu; uniform float uShOn,uDim,uSnow;\nvec3 envf(vec3 r,float ro){return textureLod(uCu,r,ro*7.).rgb;}\nvec3 tone(vec3 c){c*=.82;c=clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);c=pow(c,vec3(.4545));c=mix(c,c*c*(3.-2.*c),.30);float l=dot(c,vec3(.3,.59,.11));return clamp(mix(vec3(l),c,1.13),0.,1.);}\nfloat shad(vec4 s){if(uShOn<.5)return 1.;vec3 p=s.xyz/s.w*.5+.5;if(p.x<.01||p.x>.99||p.y<.01||p.y>.99||p.z>1.)return 1.;p.z-=.0012;float t=1.3/1024.,a=0.;\n a+=texture(uSh,p+vec3(-t,-t*.4,0.));a+=texture(uSh,p+vec3(t*.4,-t,0.));a+=texture(uSh,p+vec3(t,t*.4,0.));a+=texture(uSh,p+vec3(-t*.4,t,0.));a+=texture(uSh,p);return a*.2;}\nvec3 plight(vec3 w,vec3 n){vec3 d=uPl.xyz-w;float r=length(d);return uPlc*(max(dot(n,d/r)*.75+.25,0.)/(1.+r*r*uPl.w));}\n";
const VS_MESH = HEAD + "\nlayout(location=0) in vec3 aP; layout(location=1) in vec2 aN; layout(location=2) in vec2 aA; layout(location=3) in vec4 aC;\nuniform mat4 uM,uVP,uSM; uniform vec3 uLo,uSz; out vec3 vW,vN,vQ; out vec4 vC,vS; out vec2 vA;\nvoid main(){vQ=uLo+aP*uSz;vec4 w=uM*vec4(vQ,1.);vW=w.xyz;vec2 e=aN*2.-1.;vec3 k=vec3(e,1.-abs(e.x)-abs(e.y));if(k.z<0.)k.xy=(1.-abs(k.yx))*vec2(k.x<0.?-1.:1.,k.y<0.?-1.:1.);vN=mat3(uM)*normalize(k);vC=vec4(pow(aC.rgb,vec3(2.2)),aC.a);vA=aA;vS=uSM*vec4(w.xyz+normalize(vN)*.03,1.);gl_Position=uVP*w;}";
const FS_MESH = HEAD + LIGHT + "\nin vec3 vW,vN,vQ; in vec4 vC,vS; in vec2 vA; out vec4 o;\nuniform vec4 uMa,uMb,uDt; uniform mat4 uM; uniform sampler2D uDn; uniform int uKind; uniform vec4 uFace; uniform vec3 uGaze; uniform vec4 uFlash,uTint; uniform float uGood,uBelly,uHue,uCd;uniform vec3 uIa,uIb; uniform vec4 uCut;\nfloat bx(vec2 p,vec2 b,float r){p=abs(p)-b+r;return length(max(p,0.))+min(max(p.x,p.y),0.)-r;}\nvoid main(){\n if(uCut.w>0.){float e=vW.y-uCut.x;if(e>0.)discard;}\n vec3 n=normalize(vN),v=normalize(uEye-vW);if(!gl_FrontFacing)n=-n;vec3 alb=vC.rgb;float ro=uMa.x,me=uMa.y,co=uMa.z,sss=uMa.w,emi=uMb.x,ao=vA.y,ed=smoothstep(.36,.66,vA.x),cr=smoothstep(.235,.06,vA.x);vec3 em=vec3(0.);\n // fine relief: fur, rock, cloth\n if(uDt.w>0.){vec3 no=normalize(transpose(mat3(uM))*n),w=no*no,p=vQ*uDt.xyz,a=texture(uDn,p.zy).rgb-.5,b=texture(uDn,p.xz).rgb-.5,c=texture(uDn,p.xy).rgb-.5;n=normalize(n-mat3(uM)*vec3(b.r*w.y+c.r*w.z,a.g*w.x+c.g*w.z,a.r*w.x+b.g*w.y)*uDt.w*2.);float h=a.b*w.x+b.b*w.y+c.b*w.z;alb*=1.+h*min(uDt.w*1.3,.7);ro=min(1.,ro+uDt.w*.25);co*=1.-min(.8,uDt.w*1.1);if(uDt.x>6.){co*=.10;ro=.74;}}\n alb=mix(alb,uTint.rgb,uTint.a>1.?(uTint.a-1.)*smoothstep(.02,.16,dot(alb,vec3(.3,.6,.1))):uTint.a);if(uSnow>0.)alb=mix(alb,vec3(.72,.82,1.),uSnow*smoothstep(.10,.75,n.y));if(uHue!=0.){float cs=cos(uHue),sn=sin(uHue);vec3 k=vec3(.57735);alb=max(alb*cs+cross(k,alb)*sn+k*dot(k,alb)*(1.-cs),0.);}\n if(uKind==1){ // visor: two friendly light-eyes, drawn as crisp shapes\n  vec2 k=vQ.xy-vec2(0.,.52);k.x-=uFace.w;float sx=abs(k.x)-.185,ey=k.y+.02;float op=uFace.x,sm=uFace.y,an=uFace.z;float s=sign(k.x);\n  ey-=.10*sx-an*sx*1.1;float d=bx(vec2(sx,ey),vec2(.066,.012+.105*op),.05);\n  float arc=abs(length(vec2(sx,ey+.045))-.085)-.026;arc=max(arc,-(ey+.030));d=mix(d,arc,sm);\n  float aa=fwidth(d)+.001;float m=1.-smoothstep(-aa,aa,d);float gl=exp(-max(d,0.)*22.)*.35;em+=vec3(1.,.80,.30)*(m*2.6+gl)*step(.1,vQ.z);\n  float scan=.92+.08*sin(vQ.y*170.);em*=scan*1.5;alb=vec3(.008,.012,.05);co*=.42;\n }\n if(uKind==2){ // monster eye\n  vec3 k=normalize(vQ),g=normalize(uGaze);float a=acos(clamp(dot(k,g),-1.,1.));float R=mix(.60,.80,uGood),P=mix(.30,.54,uGood);float w=fwidth(a)+.004;vec3 c=vec3(.97,.94,.88);\n  vec3 iris=mix(uIa,uIb,smoothstep(P,R,a));iris=mix(iris,mix(vec3(.45,.95,1.),vec3(.02,.36,.70),smoothstep(P,R,a)),uGood);\n  c=mix(c,iris,1.-smoothstep(R-w,R+w,a));c=mix(c,vec3(.16,.05,.02),(1.-smoothstep(R-w,R+w,a))*smoothstep(R-.07,R-.03,a));c=mix(c,vec3(.02,.01,.04),1.-smoothstep(P-w,P+w,a));\n  vec3 h1=normalize(g+vec3(-.26,.34,.0)),h2=normalize(g+vec3(.20,-.24,.0));float d1=length(k-h1),d2=length(k-h2);c=mix(c,vec3(1.6),1.-smoothstep(.15-w,.15+w,d1));c=mix(c,vec3(1.3),(1.-smoothstep(.075-w,.075+w,d2)));alb=c;ao=mix(1.,ao,.6);\n }\n alb=mix(alb,vec3(1.,.30,.36),vC.a*uGood*.75);\n alb*=1.+.16*ed-.30*cr;\n // one main lamp with a shadow, a little from the front, two coloured lamps behind that draw the outline\n float sh=shad(vS);float w=sss*.45;float dl=clamp((dot(n,uL)+w)/(1.+w),0.,1.)*mix(sh,1.,sss*.10);\n vec3 ma=max(vec3(ao),((ao*(2.0404*alb-.3324)-(4.7951*alb-.6417))*ao+(2.7552*alb+.6903))*ao);ma=mix(vec3(ao),ma,.5);float ar=ao*(.35+.65*ao);\n vec3 dif=uLc*dl+uFi*(max(dot(n,vec3(.40,.28,.872)),0.)*ar)+(uR0*clamp((dot(n,vec3(-.730,.330,-.598))+w*.5)/(1.+w*.5),0.,1.)+uR1*clamp((dot(n,vec3(.755,.330,-.567))+w*.5)/(1.+w*.5),0.,1.))*ar+mix(uSkyG,uSkyT,n.y*.5+.5)*ma+plight(vW,n);\n vec3 c=alb*(1.-me)*dif;c+=alb*alb*dif*(sss*.30);\n float nv=clamp(dot(n,v),0.,1.),fr=pow(1.-nv,5.);vec3 r=reflect(-v,n);float so=clamp(pow(nv+ao,2.)-1.+ao,0.,1.);\n vec3 f0=mix(vec3(.04),alb,me),F=f0+(max(vec3(1.-ro),f0)-f0)*fr;c+=envf(r,ro*.62)*F*so*(1.+me*.35);c+=envf(r,.055)*((.04+.96*fr)*co*so);\n c+=alb*emi+em;\n if(uBelly>0.){vec3 q=vQ-vec3(0.,1.13,.76);float in_=1.-smoothstep(.62,.70,length(q/vec3(1.,1.,.68)));c+=vec3(1.,.62,.22)*in_*uBelly*(.05+.16*smoothstep(.2,-.6,q.y));}\n c*=uCd;c=mix(c,uFlash.rgb*(.62+1.7*pow(1.-nv,2.)),uFlash.a);\n o=vec4(tone(c),1.);}";
const FS_GLASS = HEAD + LIGHT + "\nin vec3 vW,vN,vQ; in vec4 vC,vS; in vec2 vA; out vec4 o; uniform float uA;uniform vec4 uGc;\nvoid main(){vec3 n=normalize(vN),v=normalize(uEye-vW);float nv=clamp(dot(n,v),0.,1.),fr=.05+.95*pow(1.-nv,4.);vec3 r=reflect(-v,n);vec3 c=envf(r,.03)*fr*1.25+vec3(1.,.8,.45)*.05*pow(1.-nv,2.);\nfloat a=clamp(fr*.8+.06,0.,1.);vec3 k=tone(c);float w=uGc.a*(.55+.45*pow(1.-nv,1.5));o=vec4((k*(1.-w*.5)+uGc.rgb*w)*uA,clamp(a*.55+w,0.,1.)*uA);}";
const VS_DEPTH = HEAD + "layout(location=0) in vec3 aP;uniform mat4 uM,uVP;uniform vec3 uLo,uSz;void main(){gl_Position=uVP*(uM*vec4(uLo+aP*uSz,1.));}";
const FS_DEPTH = HEAD + "void main(){}";
E.init = (canvas) => {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false, powerPreference: "high-performance", preserveDrawingBuffer: !!window.__shot });
  if (!gl) return null;
  E.gl = gl;
  E.cv = canvas;
  E.aniso = gl.getExtension("EXT_texture_filter_anisotropic");
  E.u = {};
  E.dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  E.q = 1;
  E.mesh = E.prog(VS_MESH, FS_MESH);
  E.glass = E.prog(VS_MESH, FS_GLASS);
  E.depth = E.prog(VS_DEPTH, FS_DEPTH);
  {
    const N = 256, r = rng(23), H = new Float32Array(N * N);
    let am = 1;
    for (let o = 0, f = 8; o < 5; o++, f *= 2, am *= 0.56) {
      const g = Array.from({ length: f * f }, () => r() - 0.5), q = N / f;
      for (let y = 0; y < N; y++) {
        const v = y / q, j = v | 0;
        let b = v - j;
        b = b * b * (3 - 2 * b);
        const j0 = j % f * f, j1 = (j + 1) % f * f;
        for (let x = 0; x < N; x++) {
          const u = x / q, i = u | 0;
          let a = u - i;
          a = a * a * (3 - 2 * a);
          const i1 = (i + 1) % f;
          H[y * N + x] += am * lerp(lerp(g[j0 + i], g[j0 + i1], a), lerp(g[j1 + i], g[j1 + i1], a), b);
        }
      }
    }
    const A = new Uint8Array(N * N * 4), k = (v) => clamp(127.5 + v * 127, 0, 255);
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
      const o = (y * N + x) * 4, h = H[y * N + x];
      A[o] = k((H[y * N + (x + 1) % N] - H[y * N + (x + N - 1) % N]) * 5);
      A[o + 1] = k((H[(y + 1) % N * N + x] - H[(y + N - 1) % N * N + x]) * 5);
      A[o + 2] = k(h * 1.5);
      A[o + 3] = 255;
    }
    E.dn = E.tex({ raw: A, w: N, h: N }, { mip: true, ws: gl.REPEAT, wt: gl.REPEAT });
  }
  const S = 1024;
  E.shT = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, E.shT);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, S, S);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_COMPARE_FUNC, gl.LEQUAL]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  E.shF = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, E.shF);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, E.shT, 0);
  gl.drawBuffers([gl.NONE]);
  gl.readBuffer(gl.NONE);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  E.V = M4.id();
  E.P = M4.id();
  E.VP = M4.id();
  E.SV = M4.id();
  E.SP = M4.id();
  E.SM = M4.id();
  E.env = { L: norm3([-0.45, 0.75, 0.62]), Lc: [1.1, 1, 0.9], Fi: [0.2, 0.2, 0.2], R0: [0.2, 0.6, 1.4], R1: [1.5, 0.6, 0.2], skyT: [0.2, 0.2, 0.45], skyG: [0.3, 0.17, 0.25], pl: [0, 0, 0, 1], plc: [0, 0, 0], night: 0, pow: 0, snow: 0 };
  return gl;
};
E.prog = (vs, fs) => {
  const gl = E.gl, p = gl.createProgram();
  for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
    const h = gl.createShader(t);
    gl.shaderSource(h, s);
    gl.compileShader(h);
    if (!gl.getShaderParameter(h, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(h));
    gl.attachShader(p, h);
  }
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p));
  const u = { p }, n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS) || 0;
  for (let i = 0; i < n; i++) {
    const a = gl.getActiveUniform(p, i);
    u[a.name] = gl.getUniformLocation(p, a.name);
  }
  return u;
};
E.tex = (img, o = {}) => {
  const gl = E.gl, t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!o.pre);
  if (img.raw) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, img.w, img.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, img.raw);
  else gl.texImage2D(gl.TEXTURE_2D, 0, o.srgb ? gl.SRGB8_ALPHA8 : gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, img);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, o.ws || gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, o.wt || gl.CLAMP_TO_EDGE);
  if (o.mip) {
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    if (E.aniso) gl.texParameterf(gl.TEXTURE_2D, E.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4);
  } else gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  return t;
};
E.makeCube = (f) => {
  const gl = E.gl, t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_CUBE_MAP, t);
  const D = [(a, b) => [1, -b, -a], (a, b) => [-1, -b, a], (a, b) => [a, 1, b], (a, b) => [a, -1, -b], (a, b) => [a, -b, 1], (a, b) => [-a, -b, -1]];
  for (let l = 0, s = 64; s >= 1; l++, s >>= 1) for (let i = 0; i < 6; i++) {
    const A = new Float32Array(s * s * 4);
    for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
      const c = f(norm3(D[i]((x + 0.5) / s * 2 - 1, (y + 0.5) / s * 2 - 1)), 1.05 / s), o = (y * s + x) * 4;
      A[o] = c[0];
      A[o + 1] = c[1];
      A[o + 2] = c[2];
      A[o + 3] = 1;
    }
    gl.texImage2D(gl.TEXTURE_CUBE_MAP_POSITIVE_X + i, l, gl.RGBA16F, s, s, 0, gl.RGBA, gl.FLOAT, A);
  }
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  gl.texParameteri(gl.TEXTURE_CUBE_MAP, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  return t;
};
const MAT = [[0.32, 0, 0.9, 0, 0], [0.42, 0, 0.55, 0, 0], [0.62, 0, 0.12, 0, 0], [0.26, 0.75, 0.6, 0, 0], [0.85, 0, 0, 0.4, 0], [0.08, 0, 1, 0, 0], [0.4, 0, 0, 0, 1.6], [0.5, 0, 0.3, 0.6, 0], [0.38, 0, 0.45, 0.3, 0], [0.16, 0, 0.9, 0.5, 0.35], [0.35, 0, 0.5, 0.3, 0], [0.1, 0, 1, 0, 0], [0.3, 0, 0.5, 0.7, 0], [0.05, 0, 1, 0, 0], [0.5, 0, 0.3, 0.6, 0], [0.5, 0, 0.2, 0.2, 1.5], [0.85, 0, 0.04, 0, 0], [0.16, 0, 0.85, 0.75, 0], [0.7, 0, 0.1, 0.2, 0], [0.9, 0, 0.05, 0.6, 0]];
E.unpack = async (ab) => {
  const g = new Uint8Array(ab), z = g[0] !== 31 || g[1] !== 139 ? g : window.DecompressionStream && Blob.prototype.stream ? new Uint8Array(await new Response(new Blob([ab]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()) : gunzip(g);
  if (z[0] !== 80 || z[1] !== 65 || z[2] !== 75) return z.buffer;
  const h = new Uint32Array(z.buffer, 0, 4), nv = h[2], ni = h[3], vo = 16 + h[1], io = vo + nv * 16, o = new Uint8Array(io + ni * 2);
  o.set(z.subarray(0, vo));
  let p = vo;
  for (let c = 0; c < 3; c++) {
    let v2 = 0, lo = p + c * nv, hi = p + (3 + c) * nv;
    for (let i = 0, k = vo + c * 2; i < nv; i++, k += 16) {
      v2 = v2 + (z[lo++] | z[hi++] << 8) & 65535;
      o[k] = v2 & 255;
      o[k + 1] = v2 >> 8;
    }
  }
  p += nv * 6;
  for (let c = 6; c < 16; c++) {
    let v2 = 0;
    for (let i = 0, k = vo + c; i < nv; i++, k += 16) {
      v2 = v2 + z[p++] & 255;
      o[k] = v2;
    }
  }
  let v = 0;
  for (let i = 0, k = io, hi = p + ni; i < ni; i++, k += 2) {
    v = v + (z[p++] | z[hi++] << 8) & 65535;
    o[k] = v & 255;
    o[k + 1] = v >> 8;
  }
  return o.buffer;
};
E.loadModels = (buf, as) => {
  const gl = E.gl, h = new Uint32Array(buf, 0, 4), js = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 16, h[1])));
  const vo = 16 + h[1], io = vo + h[2] * 16, vb = gl.createBuffer(), ib = gl.createBuffer();
  gl.bindVertexArray(null);
  gl.bindBuffer(gl.ARRAY_BUFFER, vb);
  gl.bufferData(gl.ARRAY_BUFFER, new Uint8Array(buf, vo, h[2] * 16), gl.STATIC_DRAW);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint8Array(buf, io, h[3] * 2), gl.STATIC_DRAW);
  E.models = E.models || {};
  for (const k in js) {
    const m = js[k];
    m.joints = m.J.map((j) => ({ n: j[0], p: j[1], pos: j.slice(2, 5), rot: j.slice(5, 8) }));
    m.ix = {};
    m.joints.forEach((j, i) => m.ix[j.n] = i);
    m.part = {};
    m.parts = m.P.map((p) => {
      const a = gl.createVertexArray();
      gl.bindVertexArray(a);
      gl.bindBuffer(gl.ARRAY_BUFFER, vb);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      const b = p[4] * 16;
      gl.enableVertexAttribArray(0);
      gl.vertexAttribPointer(0, 3, gl.UNSIGNED_SHORT, true, 16, b);
      gl.enableVertexAttribArray(1);
      gl.vertexAttribPointer(1, 2, gl.UNSIGNED_SHORT, true, 16, b + 6);
      gl.enableVertexAttribArray(2);
      gl.vertexAttribPointer(2, 2, gl.UNSIGNED_BYTE, true, 16, b + 10);
      gl.enableVertexAttribArray(3);
      gl.vertexAttribPointer(3, 4, gl.UNSIGNED_BYTE, true, 16, b + 12);
      const q = { n: p[0], j: p[1], jm: p[2], mat: p[3], vao: a, io: p[6] * 2, ic: p[7], lo: p.slice(8, 11), sz: p.slice(11, 14) };
      q.sm = Math.max(...q.sz) < 0.42;
      m.part[q.n] = q;
      return q;
    });
    E.models[as || k] = m;
  }
  gl.bindVertexArray(null);
};
E.useLight = (u) => {
  var _a, _b, _c;
  const gl = E.gl, e = E.env;
  gl.useProgram(u.p);
  const n = clamp((e.night - (E.night0 || 0)) / Math.max(0.05, 1 - (E.night0 || 0))), k = (a, z) => a.map((x, i) => x * lerp(1, z.length ? z[i] : z, n));
  gl.uniform3fv(u.uEye, E.eye);
  gl.uniform3fv(u.uL, e.L);
  gl.uniform3fv(u.uLc, k(e.Lc, [0.5, 0.54, 0.66]));
  if (u.uFi) {
    gl.uniform3fv(u.uFi, k(e.Fi, 0.6));
    gl.uniform3fv(u.uR0, k(e.R0, 0.9));
    gl.uniform3fv(u.uR1, k(e.R1, 0.75));
    gl.uniform3fv(u.uSkyG, k(e.skyG, 0.7));
    gl.uniform3fv(u.uSkyT, k(e.skyT, 0.8));
  }
  gl.uniform4fv(u.uPl, e.pl);
  gl.uniform3fv(u.uPlc, e.plc);
  gl.uniform1f(u.uNight, e.night);
  gl.uniform1f(u.uPow, e.pow);
  gl.uniform1f(u.uTime, E.time || 0);
  gl.uniform1f(u.uShOn, E.shadows === false ? 0 : 1);
  gl.uniform1f(u.uDim, (_a = e.dim) != null ? _a : 1);
  if (u.uCd) gl.uniform1f(u.uCd, u === E.mesh ? (_b = e.cdim) != null ? _b : 1 : lerp((_c = e.dim) != null ? _c : 1, 1, 0.15));
  if (u.uSnow) gl.uniform1f(u.uSnow, u === E.mesh ? 0 : e.snow || 0);
  if (u.uDn) {
    gl.activeTexture(gl.TEXTURE5);
    gl.bindTexture(gl.TEXTURE_2D, E.dn);
    gl.uniform1i(u.uDn, 5);
  }
  if (u.uCu && E.cube) {
    gl.activeTexture(gl.TEXTURE6);
    gl.bindTexture(gl.TEXTURE_CUBE_MAP, E.cube);
    gl.uniform1i(u.uCu, 6);
  }
  gl.activeTexture(gl.TEXTURE7);
  gl.bindTexture(gl.TEXTURE_2D, E.shT);
  gl.uniform1i(u.uSh, 7);
  if (u.uVP) gl.uniformMatrix4fv(u.uVP, false, E.VP);
  if (u.uSM) gl.uniformMatrix4fv(u.uSM, false, E.SM);
};
const ZERO4 = [0, 0, 0, 0];
E.drawPart = (u, p, m, o = {}) => {
  var _a, _b, _c;
  const gl = E.gl, a = MAT[(_a = o.mat) != null ? _a : p.mat];
  gl.uniformMatrix4fv(u.uM, false, m);
  gl.uniform3fv(u.uLo, p.lo);
  gl.uniform3fv(u.uSz, p.sz);
  if (u.uMa) {
    gl.uniform4f(u.uMa, a[0], a[1], a[2], a[3]);
    gl.uniform4f(u.uMb, a[4] * ((_b = o.emi) != null ? _b : 1), 0, 0, 0);
    gl.uniform1i(u.uKind, p.mat === 5 && p.n === "visor" ? 1 : p.mat === 11 ? 2 : 0);
    gl.uniform4fv(u.uFace, o.face || ZERO4);
    gl.uniform3fv(u.uGaze, o.gaze || [0, 0, 1]);
    gl.uniform4fv(u.uFlash, o.flash || ZERO4);
    gl.uniform4fv(u.uTint, o.tint || ZERO4);
    gl.uniform1f(u.uGood, o.good || 0);
    gl.uniform1f(u.uHue, o.hue || 0);
    if (p.mat === 11) {
      gl.uniform3fv(u.uIa, o.ia || [1, 0.8, 0.16]);
      gl.uniform3fv(u.uIb, o.ib || [0.95, 0.38, 0.02]);
    }
    gl.uniform1f(u.uBelly, p.n === "body" ? o.belly || 0 : 0);
    gl.uniform4fv(u.uCut, o.cut || ZERO4);
    gl.uniform4fv(u.uDt, o.dt || ZERO4);
  }
  if (u.uA) {
    gl.uniform1f(u.uA, (_c = o.a) != null ? _c : 1);
    gl.uniform4fv(u.uGc, o.gc || ZERO4);
  }
  const flip = m[0] * (m[5] * m[10] - m[6] * m[9]) - m[4] * (m[1] * m[10] - m[2] * m[9]) + m[8] * (m[1] * m[6] - m[2] * m[5]) < 0;
  gl.frontFace(flip ? gl.CW : gl.CCW);
  gl.bindVertexArray(p.vao);
  gl.drawElements(gl.TRIANGLES, p.ic, gl.UNSIGNED_SHORT, p.io);
};
E.shadowPass = (cx, cy, cz, r, draw) => {
  const gl = E.gl, L = E.env.L;
  M4.look(E.SV, [cx + L[0] * 12, cy + L[1] * 12, cz + L[2] * 12], [cx, cy, cz]);
  M4.ortho(E.SP, r, r * 0.72, 0.5, 26);
  M4.mul(E.SM, E.SP, E.SV);
  gl.bindFramebuffer(gl.FRAMEBUFFER, E.shF);
  gl.viewport(0, 0, 1024, 1024);
  gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.POLYGON_OFFSET_FILL);
  gl.polygonOffset(1.5, 3);
  gl.useProgram(E.depth.p);
  gl.uniformMatrix4fv(E.depth.uVP, false, E.SM);
  draw(E.depth);
  gl.disable(gl.POLYGON_OFFSET_FILL);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);
};
E.size = () => {
  const c = E.cv, w = Math.max(1, Math.round(c.clientWidth * E.dpr * E.q)), h = Math.max(1, Math.round(c.clientHeight * E.dpr * E.q));
  if (c.width !== w || c.height !== h) {
    c.width = w;
    c.height = h;
  }
  E.w = c.clientWidth || 1;
  E.h = c.clientHeight || 1;
  E.asp = E.w / E.h;
};
E.project = (p) => {
  const m = E.VP, x = p[0], y = p[1], z = p[2], w = m[3] * x + m[7] * y + m[11] * z + m[15];
  return [((m[0] * x + m[4] * y + m[8] * z + m[12]) / w * 0.5 + 0.5) * E.w, (0.5 - (m[1] * x + m[5] * y + m[9] * z + m[13]) / w * 0.5) * E.h, w];
};
E.unproject = (x, y, z0 = 0) => {
  const P = E.P, V = E.V, a = (x / E.w * 2 - 1 + P[8]) / P[0], b = (1 - y / E.h * 2 + P[9]) / P[5], d = [V[0] * a + V[1] * b - V[2], V[4] * a + V[5] * b - V[6], V[8] * a + V[9] * b - V[10]], t = (z0 - E.eye[2]) / d[2];
  return [E.eye[0] + d[0] * t, E.eye[1] + d[1] * t, z0];
};
const VS_PART = HEAD + "\nlayout(location=0) in vec2 aQ; layout(location=1) in vec4 iP; layout(location=2) in vec4 iC; layout(location=3) in vec4 iR; uniform mat4 uV,uP; out vec2 vU; out vec4 vC; out float vAdd;\nvoid main(){vec4 p=uV*vec4(iP.xyz,1.);float c=cos(iR.x),s=sin(iR.x);vec2 q=aQ*vec2(iP.w,iP.w*iR.z);p.xy+=vec2(c*q.x-s*q.y,s*q.x+c*q.y);p.z+=iR.w>=2.?iR.w-2.:0.;gl_Position=uP*p;\n float i=iR.y;vec2 cell=vec2(mod(i,8.),floor(i/8.));vU=(cell+vec2(aQ.x*.5+.5,.5-aQ.y*.5)*.96+.02)/8.;vC=iC;vAdd=min(iR.w,1.);}";
const FS_PART = HEAD + "in vec2 vU;in vec4 vC;in float vAdd;uniform sampler2D uT;out vec4 o;void main(){vec4 t=texture(uT,vU);o=vec4(t.rgb*vC.rgb*vC.a,t.a*vC.a*(1.-vAdd));}";
const GLYPHS = "ABCDEFGHabcdefgh山水火日月人口大小木12345678";
E.PN = 1500;
E.initParticles = () => {
  const gl = E.gl, c = document.createElement("canvas");
  c.width = c.height = 1024;
  const x = c.getContext("2d");
  const S = 128;
  const cell = (i, f) => {
    x.save();
    x.translate(i % 8 * S + 64, (i >> 3) * S + 64);
    x.beginPath();
    x.rect(-63, -63, 126, 126);
    x.clip();
    f();
    x.restore();
  };
  const rad = (st, r = 62) => {
    const g = x.createRadialGradient(0, 0, 0, 0, 0, r);
    st.forEach(([a, b]) => g.addColorStop(a, b));
    return g;
  };
  cell(0, () => {
    x.fillStyle = rad([[0, "#fff"], [0.18, "rgba(255,255,255,.72)"], [0.45, "rgba(255,255,255,.20)"], [1, "rgba(255,255,255,0)"]]);
    x.fillRect(-64, -64, 128, 128);
  });
  cell(1, () => {
    x.fillStyle = rad([[0, "rgba(255,255,255,.9)"], [0.25, "rgba(255,255,255,.25)"], [1, "rgba(255,255,255,0)"]], 40);
    x.fillRect(-64, -64, 128, 128);
    x.fillStyle = "#fff";
    x.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4, r = i % 2 ? 7 : 60;
      x.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    x.fill();
  });
  const star = (R, k) => {
    x.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? R * k : R;
      x.lineTo(Math.cos(a) * r, Math.sin(a) * r);
    }
    x.closePath();
  };
  cell(2, () => {
    x.lineJoin = "round";
    x.fillStyle = x.strokeStyle = "#fff";
    x.lineWidth = 14;
    star(46, 0.5);
    x.stroke();
    x.fill();
    const g = x.createLinearGradient(0, -50, 0, 50);
    g.addColorStop(0, "rgba(0,0,0,0)");
    g.addColorStop(1, "rgba(120,40,0,.28)");
    x.fillStyle = g;
    x.fill();
  });
  cell(3, () => {
    x.fillStyle = rad([[0, "rgba(255,255,255,0)"], [0.62, "rgba(255,255,255,0)"], [0.84, "rgba(255,255,255,.95)"], [0.9, "rgba(255,255,255,.5)"], [1, "rgba(255,255,255,0)"]]);
    x.fillRect(-64, -64, 128, 128);
  });
  cell(4, () => {
    const r = rng(5);
    for (let i = 0; i < 26; i++) {
      const a = r() * 6.28, d = Math.sqrt(r()) * 32, R = 14 + r() * 16;
      x.save();
      x.translate(Math.cos(a) * d, Math.sin(a) * d);
      x.fillStyle = rad([[0, "rgba(255,255,255,.34)"], [0.6, "rgba(255,255,255,.18)"], [1, "rgba(255,255,255,0)"]], R);
      x.fillRect(-R, -R, 2 * R, 2 * R);
      x.restore();
    }
  });
  cell(5, () => {
    const g = x.createLinearGradient(0, 60, 0, -60);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(0.85, "rgba(255,255,255,1)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(0, 60);
    x.quadraticCurveTo(-14, -40, 0, -60);
    x.quadraticCurveTo(14, -40, 0, 60);
    x.fill();
  });
  cell(6, () => {
    x.fillStyle = "#fff";
    x.fillRect(-26, -44, 52, 88);
    x.fillStyle = "rgba(0,0,0,.18)";
    x.fillRect(-26, 0, 52, 44);
  });
  cell(7, () => {
    x.fillStyle = "#fff";
    x.beginPath();
    x.moveTo(0, 44);
    x.bezierCurveTo(-70, -4, -44, -56, 0, -22);
    x.bezierCurveTo(44, -56, 70, -4, 0, 44);
    x.fill();
  });
  cell(8, () => {
    x.fillStyle = rad([[0, "rgba(255,255,255,1)"], [0.8, "rgba(255,255,255,1)"], [0.86, "rgba(255,255,255,0)"]]);
    x.fillRect(-64, -64, 128, 128);
  });
  cell(9, () => {
    const g = x.createRadialGradient(0, 22, 4, 0, 10, 62);
    g.addColorStop(0, "#fff");
    g.addColorStop(0.35, "rgba(255,255,255,.85)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = g;
    x.beginPath();
    x.moveTo(0, -60);
    x.bezierCurveTo(12, -26, 46, -8, 40, 24);
    x.bezierCurveTo(36, 54, -36, 54, -40, 24);
    x.bezierCurveTo(-44, 0, -16, -14, 0, -60);
    x.fill();
  });
  cell(10, () => {
    x.fillStyle = "#fff";
    x.beginPath();
    x.moveTo(0, -54);
    x.bezierCurveTo(10, -22, 34, -2, 34, 20);
    x.arc(0, 20, 34, 0, Math.PI);
    x.bezierCurveTo(-34, -2, -10, -22, 0, -54);
    x.fill();
    x.fillStyle = "rgba(0,60,160,.20)";
    x.beginPath();
    x.arc(4, 24, 25, -0.4, 2.2);
    x.fill();
    x.fillStyle = "#fff";
    x.beginPath();
    x.ellipse(-13, 14, 6, 11, 0.4, 0, 7);
    x.fill();
  });
  cell(11, () => {
    x.strokeStyle = "#fff";
    x.lineCap = "round";
    x.lineWidth = 8;
    for (let i = 0; i < 6; i++) {
      x.save();
      x.rotate(i * Math.PI / 3);
      x.beginPath();
      x.moveTo(0, 0);
      x.lineTo(0, -52);
      x.moveTo(-14, -42);
      x.lineTo(0, -28);
      x.lineTo(14, -42);
      x.stroke();
      x.restore();
    }
  });
  cell(12, () => {
    x.fillStyle = x.strokeStyle = "#fff";
    x.lineWidth = 9;
    x.beginPath();
    x.ellipse(-16, 34, 18, 14, -0.4, 0, 7);
    x.fill();
    x.beginPath();
    x.moveTo(0, 32);
    x.lineTo(0, -44);
    x.quadraticCurveTo(26, -36, 30, -12);
    x.stroke();
  });
  cell(13, () => {
    x.font = '900 96px "GameLatin",sans-serif';
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.lineJoin = "round";
    x.lineWidth = 16;
    x.strokeStyle = "rgba(40,30,110,.9)";
    x.strokeText("Z", 0, 4);
    x.fillStyle = "#fff";
    x.fillText("Z", 0, 4);
  });
  cell(14, () => {
    x.fillStyle = "#fff";
    for (let i = -1; i < 2; i++) {
      x.beginPath();
      x.moveTo(-44 + i * 6, -50 + i * 26);
      x.quadraticCurveTo(10, -14 + i * 30, 50 + i * 4, 34 + i * 22);
      x.quadraticCurveTo(-4, 4 + i * 30, -44 + i * 6, -50 + i * 26);
      x.fill();
    }
  });
  cell(15, () => {
    x.fillStyle = "#fff";
    x.beginPath();
    x.moveTo(0, -54);
    x.quadraticCurveTo(46, -10, 0, 54);
    x.quadraticCurveTo(-46, -10, 0, -54);
    x.fill();
    x.strokeStyle = "rgba(0,0,0,.18)";
    x.lineWidth = 5;
    x.beginPath();
    x.moveTo(0, -40);
    x.lineTo(0, 46);
    x.stroke();
  });
  const cols = ["#ff5a6e", "#ffb224", "#28c3a0", "#3d9bff", "#b566ff", "#ff7a2f"];
  [...GLYPHS].forEach((g, i) => cell(16 + i, () => {
    x.font = '900 88px "GameHan","GameLatin","Noto Sans SC",sans-serif';
    x.textAlign = "center";
    x.textBaseline = "middle";
    x.lineJoin = "round";
    x.strokeStyle = "#fff";
    x.lineWidth = 20;
    x.strokeText(g, 0, 6);
    x.fillStyle = cols[i % 6];
    x.fillText(g, 0, 6);
    const l = x.createLinearGradient(0, -40, 0, 10);
    l.addColorStop(0, "rgba(255,255,255,.45)");
    l.addColorStop(1, "rgba(255,255,255,0)");
    x.fillStyle = l;
    x.fillText(g, 0, 6);
  }));
  E.atlas = E.tex(c, { mip: true, pre: true });
  E.pp = E.prog(VS_PART, FS_PART);
  E.pa = gl.createVertexArray();
  gl.bindVertexArray(E.pa);
  const q = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, q);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  E.pb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, E.pb);
  E.pd = new Float32Array(E.PN * 12);
  gl.bufferData(gl.ARRAY_BUFFER, E.pd.byteLength, gl.DYNAMIC_DRAW);
  for (let i = 0; i < 3; i++) {
    gl.enableVertexAttribArray(1 + i);
    gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 48, i * 16);
    gl.vertexAttribDivisor(1 + i, 1);
  }
  gl.bindVertexArray(null);
  E.ps = [];
};
E.big = 1;
E.spawn = (o) => {
  if (E.ps.length > E.PN - 60) return;
  const p = Object.assign({ t: 0, life: 1, s: 0.2, a: 1, img: 0, add: 1, g: 0, drag: 0, rot: 0, vr: 0, st: 1, v: [0, 0, 0], c: [1, 1, 1] }, o);
  if (E.big !== 1) {
    p.s *= E.big;
    if (p.s2 !== void 0) p.s2 *= E.big;
  }
  E.ps.push(p);
};
E.stepParticles = (dt) => {
  const a = E.ps;
  let n = 0;
  for (let i = 0; i < a.length; i++) {
    const p = a[i];
    p.t += dt;
    if (p.t >= p.life) {
      p.end && p.end(p);
      continue;
    }
    if (p.t > 0) {
      if (p.fn) p.fn(p, dt);
      const k = Math.exp(-p.drag * dt);
      p.v[0] *= k;
      p.v[1] = p.v[1] * k - p.g * dt;
      p.v[2] *= k;
      p.p[0] += p.v[0] * dt;
      p.p[1] += p.v[1] * dt;
      p.p[2] += p.v[2] * dt;
      p.rot += p.vr * dt;
      if (p.floor !== void 0 && p.p[1] < p.floor) {
        p.p[1] = p.floor;
        p.v[1] *= -0.45;
        p.v[0] *= 0.7;
        p.v[2] *= 0.7;
      }
    }
    a[n++] = p;
  }
  a.length = n;
};
E.immediate = [];
E.soft = false;
E.drawParticles = () => {
  var _a, _b, _c;
  const gl = E.gl, d = E.pd, V = E.V;
  let n = 0;
  const all = E.immediate.concat(E.ps.filter((p) => p.t > 0));
  for (const p of all) {
    p._z = V[2] * p.p[0] + V[6] * p.p[1] + V[10] * p.p[2];
  }
  all.sort((a, b) => a._z - b._z);
  for (const p of all) {
    if (n >= E.PN) break;
    const k = p.life ? p.t / p.life : 0, o = n * 12;
    const f = p.life ? p.fade ? p.fade(k) : (1 - k) * Math.min(1, p.t * 14) : 1;
    const s = p.s2 !== void 0 ? lerp(p.s, p.s2, p.es ? p.es(k) : 1 - (1 - k) * (1 - k)) : p.s;
    let rot = p.rot || 0, st = p.st || 1;
    if (p.dir) {
      const v = p.v, vx = V[0] * v[0] + V[4] * v[1] + V[8] * v[2], vy = V[1] * v[0] + V[5] * v[1] + V[9] * v[2];
      rot = Math.atan2(vy, vx) - Math.PI / 2;
      st = p.st * (1 + Math.min(6, Math.hypot(vx, vy) * (p.dl || 0.25)));
    }
    d[o] = p.p[0];
    d[o + 1] = p.p[1];
    d[o + 2] = p.p[2];
    d[o + 3] = s;
    d[o + 4] = p.c[0];
    d[o + 5] = p.c[1];
    d[o + 6] = p.c[2];
    d[o + 7] = ((_a = p.a) != null ? _a : 1) * f * (E.soft && (p.img || 0) < 16 && ((_b = p.add) != null ? _b : 1) > 0.3 ? 0.7 : 1);
    d[o + 8] = rot;
    d[o + 9] = p.img || 0;
    d[o + 10] = st;
    d[o + 11] = (_c = p.add) != null ? _c : 1;
    n++;
  }
  E.immediate.length = 0;
  if (!n) return;
  gl.useProgram(E.pp.p);
  gl.uniformMatrix4fv(E.pp.uV, false, E.V);
  gl.uniformMatrix4fv(E.pp.uP, false, E.P);
  gl.activeTexture(gl.TEXTURE0);
  gl.bindTexture(gl.TEXTURE_2D, E.atlas);
  gl.uniform1i(E.pp.uT, 0);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  gl.depthMask(false);
  gl.disable(gl.CULL_FACE);
  gl.bindVertexArray(E.pa);
  gl.bindBuffer(gl.ARRAY_BUFFER, E.pb);
  gl.bufferSubData(gl.ARRAY_BUFFER, 0, d.subarray(0, n * 12));
  gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
  gl.bindVertexArray(null);
  gl.depthMask(true);
  gl.disable(gl.BLEND);
  gl.enable(gl.CULL_FACE);
};
