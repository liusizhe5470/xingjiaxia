"use strict";
const PAL6 = "hwkafsq";
const VXC = {
  // 烟暗处、烟亮处、光的三段颜色
  h: [[0.16, 0.05, 0.1], [1, 0.62, 0.42], [1, 0.22, 0.02], [1, 0.62, 0.1], [1, 0.97, 0.72]],
  w: [[0.05, 0.22, 0.62], [0.62, 0.88, 1], [0.05, 0.38, 1], [0.3, 0.8, 1], [0.95, 1, 1]],
  k: [[0.26, 0.17, 0.16], [0.93, 0.8, 0.66], [1, 0.42, 0.1], [1, 0.75, 0.3], [1, 1, 0.85]],
  a: [[0.22, 0.5, 0.58], [0.95, 1, 1], [0.1, 0.7, 0.75], [0.55, 1, 0.92], [1, 1, 1]],
  f: [[0.75, 0.22, 0.52], [1, 0.86, 0.8], [1, 0.3, 0.62], [1, 0.8, 0.25], [1, 1, 0.85]],
  s: [[0.4, 0.16, 0.6], [1, 0.84, 0.62], [1, 0.45, 0.12], [1, 0.8, 0.22], [1, 1, 0.86]],
  q: [[0.055, 0.016, 8e-3], [0.3, 0.12, 0.05], [0.42, 0.2, 0.1], [0.8, 0.5, 0.3], [1, 0.86, 0.7]]
};
const VXS = {
  // 大招的背景：最外面、中间、一道道的光
  h: [[0.2, 0.02, 0.08], [0.93, 0.2, 0.05], [1, 0.74, 0.26]],
  w: [[0.02, 0.05, 0.26], [0.04, 0.36, 0.86], [0.55, 0.92, 1]],
  k: [[0.12, 0.06, 0.12], [0.6, 0.34, 0.2], [1, 0.82, 0.5]],
  a: [[0.02, 0.14, 0.24], [0.05, 0.56, 0.6], [0.75, 1, 0.95]],
  f: [[0.26, 0.03, 0.24], [0.95, 0.32, 0.58], [1, 0.88, 0.45]],
  s: [[0.09, 0.03, 0.28], [0.42, 0.16, 0.78], [1, 0.84, 0.36]]
};
const VX = {
  ok: false,
  job: null,
  L: [],
  R: [],
  st: { k: 0, on: false, pal: "s", c: [0, 0], t: 0, v: 1, al: 1 },
  MAX: 220,
  // 名字：左、上、一格宽、一格高、一行几格、一共几格
  A: Object.assign({ boom: [0, 0, 160, 160, 8, 64], wash: [0, 1280, 160, 160, 8, 32], fire: [1280, 0, 96, 192, 8, 32] }, Object.fromEntries(["glint", "rays", "wave", "bolt0", "bolt1", "bolt2", "crack", "blade", "pool", "scorch", "glow", "streak", "feather", "circle", "hex"].map((n, i) => [n, [1280 + i % 3 * 256, 768 + (i / 3 | 0) * 256, 256, 256, 1, 1]]))),
  load() {
    return VX.job || (VX.job = (async () => {
      try {
        const gl = E.gl, I = await Promise.all([0, 1, 2].map(async (i) => createImageBitmap(new Blob([await grab("fx".concat(i, ".webp"))], { type: "image/webp" }))));
        if (!VX.pq) VX.make();
        VX.T = I.map((im) => {
          const t = gl.createTexture();
          gl.bindTexture(gl.TEXTURE_2D, t);
          gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
          gl.texImage2D(gl.TEXTURE_2D, 0, gl.R8, gl.RED, gl.UNSIGNED_BYTE, im);
          gl.generateMipmap(gl.TEXTURE_2D);
          for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MAX_LEVEL, 4]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
          if (im.close) im.close();
          return t;
        });
        return VX.ok = true;
      } catch (x) {
        console.error(x);
        VX.job = null;
        return false;
      }
    })());
  },
  make() {
    const gl = E.gl, RAMP = "uniform vec3 uC[35];vec3 ramp(float R,int p){float a=clamp(R*2.2,0.,1.),b=clamp(R*1.9-.55,0.,1.),d=clamp(R*1.9-1.05,0.,1.);return (mix(uC[p*5+2],uC[p*5+3],b)*(1.-d)+uC[p*5+4]*d)*a;}";
    VX.pq = E.prog(
      HEAD + "layout(location=0) in vec2 aQ;layout(location=1) in vec4 iP;layout(location=2) in vec4 iS;layout(location=3) in vec4 iU;layout(location=4) in vec4 iW;layout(location=5) in vec4 iM;uniform mat4 uV,uP;out vec2 vA,vB;out vec4 vK;out float vY;flat out int vPal;\nvoid main(){float c=cos(iS.x),s=sin(iS.x);vec2 q=vec2(aQ.x*iS.y,aQ.y+iM.x)*iP.w;q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);vec4 p;if(iM.y>.5)p=uV*vec4(iP.x+q.x,iP.y,iP.z-q.y,1.);else{p=uV*vec4(iP.xyz,1.);p.xy+=q;p.z+=iW.w;}gl_Position=uP*p;vec2 u=vec2(aQ.x*.5+.5,.5-aQ.y*.5)*iW.xy;vA=iU.xy+u;vB=iU.zw+u;vK=vec4(iW.z,iS.w,iM.z,iM.w);vY=.5-aQ.y*.5;vPal=int(iS.z+.5);}",
      HEAD + RAMP + "in vec2 vA,vB;in vec4 vK;in float vY;flat in int vPal;uniform sampler2D uR,uG,uA;out vec4 o;vec3 look(vec2 u){return vec3(texture(uR,u).r,texture(uG,u).r,texture(uA,u).r);}\nvoid main(){vec3 t=look(vA);if(vK.x>.001)t=mix(t,look(vB),vK.x);float A=t.b*vK.w,k=clamp(t.g/max(t.b,.01),0.,1.);vec3 c=mix(uC[vPal*5],uC[vPal*5+1],k)*A+ramp(t.r*vK.z,vPal);o=vec4(c*vK.y,A*vK.y)*(1.-smoothstep(.86,1.,vY));}"
    );
    VX.pr = E.prog(
      HEAD + "layout(location=0) in vec3 aP;layout(location=1) in vec4 aU;uniform mat4 uVP;out vec4 vU;void main(){vU=aU;gl_Position=uVP*vec4(aP,1.);}",
      HEAD + RAMP + "in vec4 vU;uniform sampler2D uN;uniform float uT;uniform vec4 uK;uniform int uPal;out vec4 o;\nvoid main(){float u=vU.x,v=vU.y,e=1.-abs(v);float n=texture(uN,vec2(u*uK.x-uT*uK.y,v*.33+vU.z)).r,m=texture(uN,vec2(u*uK.x*2.6-uT*uK.y*1.8,v*.8+vU.z*1.7+.31)).g;float k=smoothstep(.02,.95,e*(.62+.85*n)+(m-.5)*.75)*vU.w;\n if(uK.w>.5){float A=clamp(k*1.5,0.,1.)*uK.z;float h=smoothstep(.66,.80,m*.6+n*.55)*.9+pow(clamp(1.-abs(v+.42)*2.6,0.,1.),2.)*.55;vec3 c=mix(uC[uPal*5],uC[uPal*5+1],clamp(.25+.75*n+.25*v,0.,1.))*A*.82+ramp(h*k,uPal);o=vec4(c,A*.80);}\n else{vec3 c=ramp(k*(.40+.75*m)*1.25,uPal);o=vec4(c*uK.z,0.);}}"
    );
    VX.pb = E.prog(
      HEAD + "layout(location=0) in vec2 aQ;out vec2 vP;void main(){vP=aQ;gl_Position=vec4(aQ,uZ,1.);}".replace("uZ", "0."),
      HEAD + "in vec2 vP;uniform sampler2D uN;uniform vec4 uC;uniform vec3 uA,uB,uD;uniform float uT,uV,uAl;out vec4 o;\nvoid main(){vec2 d=(vP-uC.xy)*vec2(uC.z,1.);float r=length(d),a=atan(d.y,d.x)*.1591549;if(r>uC.w)discard;\n float s=textureLod(uN,vec2(a*7.,r*.055-uT*.62),0.).r*.6+textureLod(uN,vec2(a*13.+.4,r*.09-uT*.95),0.).g*.4;float l=smoothstep(.50,.76,s)*smoothstep(.22,1.05,r);\n float w=textureLod(uN,vec2(a*3.+r*.35,r*.42-uT*.33),0.).g;vec3 c=mix(uB*1.12,uA,smoothstep(.05,1.45,r+(w-.5)*.35));c+=uD*pow(max(0.,1.-r*1.25),2.)*.55;c=mix(c,uD,l*uV);c+=uD*smoothstep(.10,0.,abs(uC.w-r))*.8;o=vec4(c*(1.-.22*smoothstep(.9,2.1,length(vP))),uAl);}"
    );
    {
      const N = 128, r = rng(77), a = new Uint8Array(N * N * 4), g = [0, 1, 2, 3].map(() => {
        let L = new Float32Array(N * N);
        let amp = 1, sum = 0;
        for (const f of [8, 16, 32, 64]) {
          const G = Array.from({ length: f * f }, () => r());
          for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
            const u = x / N * f, v = y / N * f, i = u | 0, j = v | 0, s = (z) => z * z * (3 - 2 * z), p = s(u - i), q2 = s(v - j), A = (m, n) => G[(i + m) % f + (j + n) % f * f];
            L[y * N + x] += amp * lerp(lerp(A(0, 0), A(1, 0), p), lerp(A(0, 1), A(1, 1), p), q2);
          }
          sum += amp;
          amp *= 0.55;
        }
        let lo = 9, hi = -9;
        for (const v of L) {
          lo = Math.min(lo, v);
          hi = Math.max(hi, v);
        }
        return L.map((v) => (v - lo) / (hi - lo));
      });
      for (let i = 0; i < N * N; i++) for (let c = 0; c < 4; c++) a[i * 4 + c] = g[c][i] * 255;
      const t = VX.noi = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, N, N, 0, gl.RGBA, gl.UNSIGNED_BYTE, a);
      gl.generateMipmap(gl.TEXTURE_2D);
      for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.REPEAT], [gl.TEXTURE_WRAP_T, gl.REPEAT]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    }
    VX.cols = new Float32Array([...PAL6].flatMap((p) => VXC[p].flat()));
    const q = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, q);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    VX.va = gl.createVertexArray();
    gl.bindVertexArray(VX.va);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    VX.ib = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, VX.ib);
    VX.d = new Float32Array(VX.MAX * 20);
    gl.bufferData(gl.ARRAY_BUFFER, VX.d.byteLength, gl.DYNAMIC_DRAW);
    for (let i = 0; i < 5; i++) {
      gl.enableVertexAttribArray(1 + i);
      gl.vertexAttribPointer(1 + i, 4, gl.FLOAT, false, 80, i * 16);
      gl.vertexAttribDivisor(1 + i, 1);
    }
    VX.vb = gl.createVertexArray();
    gl.bindVertexArray(VX.vb);
    gl.bindBuffer(gl.ARRAY_BUFFER, q);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    VX.vr = gl.createVertexArray();
    gl.bindVertexArray(VX.vr);
    VX.rb = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, VX.rb);
    VX.rd = new Float32Array(16 * 64 * 2 * 7);
    gl.bufferData(gl.ARRAY_BUFFER, VX.rd.byteLength, gl.DYNAMIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 28, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 28, 12);
    gl.bindVertexArray(null);
  },
  /* 放一张图。n 名字 p 位置 s 半个高 s2 最后的大小 life 多久 pal 颜色 rot 转角 vr 转多快 v 速度 g 往下掉 drag 慢下来
     a 多浓 glow 多亮 smoke 烟多浓 loop 一直循环、一秒几张 ph 从第几张开始 an 往上挪（1 就是从底边长出来） flat 平铺在地上 asp 拉宽 dir 顺着飞的方向 fade 怎么消失 t 负数就是晚一点再出来 */
  add(n, o) {
    if (!VX.ok || VX.L.length > VX.MAX - 10) return {};
    const q = Object.assign({ n, t: 0, p: [0, 0, 0], s: 1, life: 1, pal: "s", rot: 0, vr: 0, v: null, g: 0, drag: 0, a: 1, glow: 1, smoke: 1, loop: 0, ph: 0, an: 0, flat: 0, asp: 1, z: 0 }, o);
    q.p = [...q.p];
    if (q.v) q.v = [...q.v];
    VX.L.push(q);
    return q;
  },
  // 放一条光带。f(u, t) 给出 u 处的位置（0 是尾巴，1 是头），w(u) 多宽
  rib(o) {
    if (!VX.ok || VX.R.length > 15) return {};
    const q = Object.assign({ t: 0, n: 30, life: 1, pal: "s", w: (u) => 0.3 * Math.sin(u * Math.PI), a: 1, k: 1.2, sp: 1.5, wet: 0, sd: Math.random() * 7, fade: null }, o);
    VX.R.push(q);
    return q;
  },
  clear() {
    VX.L.length = 0;
    VX.R.length = 0;
    VX.st.k = 0;
    VX.st.on = false;
  },
  busy: () => VX.L.length + VX.R.length > 0 || VX.st.k > 0,
  step(dt) {
    if (VX.st.on) VX.st.t += dt * (E.soft ? 0.6 : 1);
    let n = 0;
    const L = VX.L;
    for (const q of L) {
      if (q.dead) continue;
      q.t += dt;
      if (q.t >= q.life) {
        if (q.end) q.end(q);
        continue;
      }
      if (q.t > 0) {
        if (q.fn) q.fn(q, dt);
        if (q.v) {
          const k = Math.exp(-q.drag * dt);
          for (let i = 0; i < 3; i++) {
            q.v[i] *= k;
            if (i === 1) q.v[1] -= q.g * dt;
            q.p[i] += q.v[i] * dt;
          }
        }
        q.rot += q.vr * dt;
      }
      L[n++] = q;
    }
    L.length = n;
    n = 0;
    for (const r of VX.R) {
      if (r.dead) continue;
      r.t += dt;
      if (r.t < r.life) VX.R[n++] = r;
    }
    VX.R.length = n;
  },
  // 大招的背景：人物后面、城市前面
  stage(asp) {
    const s = VX.st, gl = E.gl, u = VX.pb, P = VXS[s.pal];
    if (!s.on || !VX.ok || s.k <= 0) return;
    gl.useProgram(u.p);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, VX.noi);
    gl.uniform1i(u.uN, 0);
    const c = s.at ? E.project(s.at) : null, x = c ? c[0] / E.w * 2 - 1 : s.c[0], y = c ? 1 - c[1] / E.h * 2 : s.c[1];
    gl.uniform4f(u.uC, x, y, E.asp, s.k >= 1 ? 99 : ease.io(s.k) * (E.asp + 1.6));
    gl.uniform3fv(u.uA, P[0]);
    gl.uniform3fv(u.uB, P[1]);
    gl.uniform3fv(u.uD, P[2]);
    gl.uniform1f(u.uT, s.t);
    gl.uniform1f(u.uV, (E.soft ? 0.55 : 0.85) * s.v);
    gl.uniform1f(u.uAl, s.al);
    if (s.al < 1) {
      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    } else gl.disable(gl.BLEND);
    gl.depthMask(false);
    gl.depthFunc(gl.LESS);
    gl.disable(gl.CULL_FACE);
    gl.bindVertexArray(VX.vb);
    gl.depthRange(0.5, 0.5);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.depthRange(0, 1);
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
    gl.bindVertexArray(null);
  },
  pack(q, o) {
    const d = VX.d, c = VX.A[q.n], k = q.t / q.life, f = q.fade ? q.fade(k) : Math.min(1, k * 14) * Math.min(1, (1 - k) * 3), F = c[5];
    let i = 0, j = 0, m = 0;
    if (F > 1) {
      const z = q.loop ? (q.t * q.loop + q.ph) % F : clamp(q.fr ? q.fr(k) : k, 0, 0.999) * (F - 1);
      i = z | 0;
      j = q.loop ? (i + 1) % F : Math.min(F - 1, i + 1);
      m = z - i;
    }
    const s = q.s2 !== void 0 ? lerp(q.s, q.s2, q.es ? q.es(k) : ease.out(k)) : q.s;
    let rot = q.rot;
    if (q.dir) {
      const V = E.V, v = q.dir, x = V[0] * v[0] + V[4] * v[1] + V[8] * v[2], y = V[1] * v[0] + V[5] * v[1] + V[9] * v[2];
      rot = Math.atan2(y, x) - Math.PI / 2;
    }
    const N = 2048, X = (z) => (c[0] + z % c[4] * c[2]) / N, Y = (z) => (c[1] + (z / c[4] | 0) * c[3]) / N;
    d.set([q.p[0], q.p[1], q.p[2], s, rot, q.asp * c[2] / c[3], PAL6.indexOf(q.pal), q.a * f, X(i), Y(i), X(j), Y(j), c[2] / N, c[3] / N, m, q.z, q.an, q.flat, q.glow * (E.soft ? 0.78 : 1), q.smoke], o);
  },
  quads(L) {
    if (!L.length) return;
    const gl = E.gl, u = VX.pq, n = Math.min(L.length, VX.MAX);
    for (let i = 0; i < n; i++) VX.pack(L[i], i * 20);
    gl.useProgram(u.p);
    gl.uniformMatrix4fv(u.uV, false, E.V);
    gl.uniformMatrix4fv(u.uP, false, E.P);
    gl.uniform3fv(u["uC[0]"], VX.cols);
    ["uR", "uG", "uA"].forEach((k, i) => {
      gl.activeTexture(gl.TEXTURE0 + i);
      gl.bindTexture(gl.TEXTURE_2D, VX.T[i]);
      gl.uniform1i(u[k], i);
    });
    gl.bindVertexArray(VX.va);
    gl.bindBuffer(gl.ARRAY_BUFFER, VX.ib);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, VX.d.subarray(0, n * 20));
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n);
    gl.activeTexture(gl.TEXTURE0);
  },
  // 分三次画：0 平铺在地上的，1 在字和图后面的，2 前面的烟火和光带
  draw(lay) {
    if (!VX.ok) return;
    const gl = E.gl, V = E.V, A = VX.L.filter((q) => q.t > 0 && (q.flat ? 0 : q.z < 0 ? 1 : 2) === lay), low = lay === 0;
    if (!A.length && (lay < 2 || !VX.R.length)) return;
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);
    gl.disable(gl.CULL_FACE);
    if (low) {
      gl.enable(gl.POLYGON_OFFSET_FILL);
      gl.polygonOffset(-2, -4);
      VX.quads(A);
      gl.disable(gl.POLYGON_OFFSET_FILL);
    } else {
      for (const q of A) q._z = V[2] * q.p[0] + V[6] * q.p[1] + V[10] * q.p[2] + q.z;
      A.sort((a, b) => a._z - b._z);
      if (lay === 2) VX.ribs();
      VX.quads(A);
    }
    gl.depthMask(true);
    gl.disable(gl.BLEND);
    gl.enable(gl.CULL_FACE);
    gl.bindVertexArray(null);
  },
  ribs() {
    const R = VX.R.filter((r) => r.t > 0);
    if (!R.length) return;
    const gl = E.gl, u = VX.pr, d = VX.rd, S = [];
    let o = 0;
    for (const r of R) {
      const n = r.n, k = r.t / r.life, fa = r.fade ? r.fade(k) : Math.min(1, k * 8) * Math.min(1, (1 - k) * 4), P = [];
      for (let i = 0; i <= n; i++) P.push(r.f(i / n, r.t));
      const s0 = o;
      for (let i = 0; i <= n; i++) {
        const a = P[Math.max(0, i - 1)], b = P[Math.min(n, i + 1)], p = P[i], tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2], ex = E.eye[0] - p[0], ey = E.eye[1] - p[1], ez = E.eye[2] - p[2];
        let x = ty * ez - tz * ey, y = tz * ex - tx * ez, z = tx * ey - ty * ex;
        const l = r.w(i / n, k) / (Math.hypot(x, y, z) || 1);
        x *= l;
        y *= l;
        z *= l;
        const ed = fa * Math.min(1, i / n * 5) * Math.min(1, (1 - i / n) * 9 + (r.head ? 1 : 0)) * (r.al ? r.al(i / n) : 1);
        for (const sd of [-1, 1]) {
          d[o++] = p[0] + x * sd;
          d[o++] = p[1] + y * sd;
          d[o++] = p[2] + z * sd;
          d[o++] = i / n;
          d[o++] = sd;
          d[o++] = r.sd;
          d[o++] = ed;
        }
      }
      S.push([s0 / 7, (o - s0) / 7, r]);
      if (o > d.length - 62 * 14) break;
    }
    gl.useProgram(u.p);
    gl.uniformMatrix4fv(u.uVP, false, E.VP);
    gl.uniform3fv(u["uC[0]"], VX.cols);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, VX.noi);
    gl.uniform1i(u.uN, 0);
    gl.uniform1f(u.uT, E.time);
    gl.bindVertexArray(VX.vr);
    gl.bindBuffer(gl.ARRAY_BUFFER, VX.rb);
    gl.bufferSubData(gl.ARRAY_BUFFER, 0, d.subarray(0, o));
    for (const [a, n, r] of S) {
      gl.uniform1i(u.uPal, PAL6.indexOf(r.pal));
      gl.uniform4f(u.uK, r.k, r.sp, r.a * (E.soft && !r.wet ? 0.8 : 1), r.wet);
      gl.drawArrays(gl.TRIANGLE_STRIP, a, n);
    }
  }
};
