// Gramm'Clash 3D : parvis de cathédrale, la nuit. Façade, vitraux et toits sont dessinés en code.
function buildCathedral(X) {
  const { T, scene, LU, LIGHTS, END, FOGC, canvasTex, softTex } = X, TW = 2048, TH = 1536;
  let sd = 9; const R = () => (sd = sd * 16807 % 2147483647) / 2147483647;
  const S1 = '#4b4688', S2 = '#38336c', S3 = '#231f4d', S4 = '#141130', HI = '#8a84c4';
  const arch = (g, x, y, w, h, k = 1.1) => { g.beginPath(); g.moveTo(x - w / 2, y); g.lineTo(x - w / 2, y - h + w * k * .8); g.quadraticCurveTo(x - w / 2, y - h + w * .22, x, y - h); g.quadraticCurveTo(x + w / 2, y - h + w * .22, x + w / 2, y - h + w * k * .8); g.lineTo(x + w / 2, y); g.closePath(); };
  const glass = ['#ffb43c', '#ff6a3c', '#e0365a', '#4f7dff', '#36c2b0', '#ffd873', '#8a5cff'];
  const rose = (g, cx, cy, r) => {
    g.fillStyle = '#fff'; g.save(); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.clip(); g.fillStyle = '#08061a'; g.fillRect(cx - r, cy - r, 2 * r, 2 * r);
    const petal = (n, r0, r1, wd, c, off = 0) => { for (let k = 0; k < n; k++) { g.save(); g.translate(cx, cy); g.rotate((k + off) / n * 6.2832); g.beginPath(); g.moveTo(0, -r0); g.bezierCurveTo(wd, -r0 - (r1 - r0) * .35, wd, -r1, 0, -r1); g.bezierCurveTo(-wd, -r1, -wd, -r0 - (r1 - r0) * .35, 0, -r0); const q = g.createLinearGradient(0, -r0, 0, -r1); q.addColorStop(0, '#fff0b8'); q.addColorStop(1, c[k % c.length]); g.fillStyle = q; g.fill(); g.restore(); } };
    petal(12, r * .2, r * .56, r * .105, ['#ffb43c', '#ff7a3c']); petal(24, r * .6, r * .86, r * .072, ['#e0365a', '#4f7dff', '#ffd060'], .5);
    for (let k = 0; k < 24; k++) { const a = k / 24 * 6.2832; g.fillStyle = glass[k % 2 ? 4 : 0]; g.beginPath(); g.arc(cx + Math.cos(a) * r * .92, cy + Math.sin(a) * r * .92, r * .042, 0, 7); g.fill(); }
    for (let k = 0; k < 12; k++) { const a = (k + .5) / 12 * 6.2832; g.fillStyle = glass[k % 2 ? 3 : 5]; g.beginPath(); g.arc(cx + Math.cos(a) * r * .5, cy + Math.sin(a) * r * .5, r * .05, 0, 7); g.fill(); }
    g.fillStyle = '#fff3c4'; g.beginPath(); g.arc(cx, cy, r * .15, 0, 7); g.fill(); g.restore(); };
  // la pierre, puis la lumière (vitraux) dans une seconde image de même cadrage
  const CX = TW / 2, G0 = TH, U = 48; // 48 px = 1 unité
  const RY = G0 - 9.3 * U, RR = 4.0 * U;
  function front(g, lum) {
    const st = (x, y, w, h, c) => { if (!lum) { g.fillStyle = c; g.fillRect(x, y, w, h); } };
    const win = (x, y, w, h, k = 1.1) => { arch(g, x, y, w, h, k); if (lum) { const q = g.createLinearGradient(0, y - h, 0, y); q.addColorStop(0, '#ffcf7a'); q.addColorStop(.5, '#ff8d3a'); q.addColorStop(1, '#7a2d5a'); g.fillStyle = q; g.fill(); g.save(); g.clip(); for (let yy = y - h; yy < y; yy += 15) for (let xx = x - w / 2; xx < x + w / 2; xx += 13) { g.fillStyle = glass[Math.floor(R() * 7)]; g.globalAlpha = .55; g.fillRect(xx, yy, 11, 13); } g.globalAlpha = 1; g.fillStyle = '#000'; g.fillRect(x - 2.5, y - h, 5, h); for (let yy = y - h * .72; yy < y; yy += h * .24) g.fillRect(x - w / 2, yy, w, 4); g.restore(); } else { g.fillStyle = '#05040f'; g.fill(); g.lineWidth = 9; g.strokeStyle = S4; g.stroke(); g.lineWidth = 3; g.strokeStyle = HI; g.stroke(); } };
    if (!lum) g.clearRect(0, 0, TW, TH); else { g.fillStyle = '#000'; g.fillRect(0, 0, TW, TH); }
    const half = 12.6 * U, tw = 7.0 * U;
    if (!lum) { // bas-côtés et arcs-boutants
      g.fillStyle = S3; g.fillRect(CX - 17 * U, G0 - 8 * U, 34 * U, 8 * U); g.strokeStyle = S2; g.lineWidth = 26; for (const s of [-1, 1]) { for (const q of [0, 2.6]) { g.beginPath(); g.moveTo(CX + s * 12.4 * U, G0 - (15 - q) * U); g.quadraticCurveTo(CX + s * 17 * U, G0 - (13.6 - q) * U, CX + s * 18.4 * U, G0 - 7 * U); g.stroke(); } g.fillStyle = S2; g.fillRect(CX + s * 18.3 * U - 26, G0 - 11 * U, 52, 11 * U); g.beginPath(); g.moveTo(CX + s * 18.3 * U - 30, G0 - 11 * U); g.lineTo(CX + s * 18.3 * U, G0 - 14 * U); g.lineTo(CX + s * 18.3 * U + 30, G0 - 11 * U); g.fill(); } }
    const q = g.createLinearGradient(0, 0, 0, TH); q.addColorStop(0, '#544f96'); q.addColorStop(.55, '#3c3775'); q.addColorStop(1, '#262154'); if (!lum) { g.fillStyle = q; g.fillRect(CX - half, G0 - 17 * U, half * 2, 17 * U); for (const s of [-1, 1]) g.fillRect(CX + (s < 0 ? -half : half - tw), 0, tw, TH);
      // pierres
      for (let y = 0, r = 0; y < TH; y += 17, r++) for (let x = CX - half - (r % 2) * 22; x < CX + half; x += 44) { if (y < G0 - 17 * U && Math.abs(x + 22 - CX) < half - tw) continue; g.fillStyle = R() < .5 ? `rgba(150,140,220,${R() * .13})` : `rgba(8,5,30,${R() * .22})`; g.fillRect(x + 1, y + 1, 42, 15); }
      // contreforts
      for (const x of [-half, -half + tw - 34, half - tw, half - 34]) { const l = g.createLinearGradient(CX + x, 0, CX + x + 34, 0); l.addColorStop(0, HI); l.addColorStop(.25, S1); l.addColorStop(1, S4); g.fillStyle = l; g.fillRect(CX + x, 0, 34, TH); for (let y = 120; y < TH; y += 260) { g.fillStyle = S4; g.fillRect(CX + x - 7, y, 48, 12); g.fillStyle = HI; g.fillRect(CX + x - 7, y - 5, 48, 5); } }
      // corniches
      for (const y of [5.6, 13.9, 17]) { g.fillStyle = S4; g.fillRect(CX - half - 10, G0 - y * U, half * 2 + 20, 16); g.fillStyle = HI; g.fillRect(CX - half - 10, G0 - y * U - 6, half * 2 + 20, 6); }
      // galerie des rois
      for (let x = CX - half + 60; x < CX + half - 40; x += 47) { arch(g, x, G0 - 5.75 * U - 2, 34, 66); g.fillStyle = '#0b0920'; g.fill(); g.strokeStyle = HI; g.lineWidth = 2; g.stroke(); g.fillStyle = '#6660a6'; g.fillRect(x - 7, G0 - 5.75 * U - 40, 14, 38); g.beginPath(); g.arc(x, G0 - 5.75 * U - 46, 6, 0, 7); g.fill(); }
      // balustrade haute
      for (let x = CX - half + tw + 10; x < CX + half - tw; x += 28) { arch(g, x, G0 - 17 * U + 0, 20, 46); g.fillStyle = S1; g.fill(); g.fillStyle = '#0b0920'; arch(g, x, G0 - 17 * U, 10, 34); g.fill(); }
      // rosace : cadre de pierre
      for (const [k, c] of [[1.2, S4], [1.16, HI], [1.12, S2], [1.05, S4], [1.03, HI]]) { g.fillStyle = c; g.beginPath(); g.arc(CX, RY, RR * k, 0, 7); g.fill(); }
    }
    rose(g, CX, RY, RR);
    if (!lum) { g.strokeStyle = '#1a163c'; g.lineWidth = 7; for (const k of [.17, .58, .87]) { g.beginPath(); g.arc(CX, RY, RR * k, 0, 7); g.stroke(); } }
    for (const s of [-1, 1]) { const tx = CX + s * (half - tw / 2); for (const o of [-1, 1]) { win(tx + o * 1.45 * U, G0 - 7.9 * U, 1.7 * U, 5 * U); win(tx + o * 1.45 * U, G0 - 18.4 * U, 1.9 * U, 9.5 * U); } }
    // portails
    for (const [x, w, h] of [[0, 3.6, 5.1], [-9.1, 2.7, 4.3], [9.1, 2.7, 4.3]]) { const px = CX + x * U; if (!lum) { for (let k = 5; k >= 0; k--) { arch(g, px, G0, (w + k * .42) * U, (h + k * .24) * U, .9); g.fillStyle = [S4, HI, S3, S1, S4, '#6a64ac'][k]; g.fill(); } arch(g, px, G0, w * U * .92, h * U * .96, .9); g.fillStyle = '#1b0f18'; g.fill(); }
      else { arch(g, px, G0, w * U * .92, h * U * .96, .9); const q = g.createLinearGradient(0, G0 - h * U, 0, G0); q.addColorStop(0, '#3a1408'); q.addColorStop(1, '#c9782a'); g.fillStyle = q; g.fill(); g.fillStyle = '#000'; g.fillRect(px - 4, G0 - h * U, 8, h * U); for (let yy = G0 - h * U * .6; yy < G0; yy += 44) g.fillRect(px - w * U / 2, yy, w * U, 7); } }
  }
  const stone = canvasTex(TW, TH, g => front(g, false)), light = canvasTex(TW, TH, g => front(g, true)); stone.generateMipmaps = light.generateMipmaps = true;
  const FW = TW / U, FH = TH / U, FZ = -29, uni = { ...LU, a: { value: stone }, b: { value: light }, rb: { value: 1 } };
  // ciel, lune, nuages et toits de Paris
  const sky = new T.Mesh(new T.PlaneGeometry(150, 70), new T.ShaderMaterial({ uniforms: LU, depthWrite: false, vertexShader: 'varying vec2 u; void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: `${LIGHTS} varying vec2 u; float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);} float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*n(p);p*=2.1;a*=.5;}return s;}
     void main(){ vec2 p=(u-.5)*vec2(150.,70.); vec3 c=mix(vec3(.13,.09,.30),vec3(.018,.018,.075),smoothstep(-18.,16.,p.y)); vec2 m=p-vec2(-24.5,2.5); float d=length(m); float cl=fb(p*.09+vec2(uT*.01,0.)); 
      float st=step(.9975,h(floor(p*4.)))*smoothstep(-4.,12.,p.y); c+=st*.7; c+=vec3(1.,.93,.75)*(smoothstep(4.3,4.2,d)*(.95-.22*fb(m*.8+3.))+exp(-d*.17)*.35); c=mix(c,vec3(.17,.14,.36)+vec3(.8,.7,.6)*exp(-d*.16)*.6,smoothstep(.48,.85,cl)*.8); gl_FragColor=vec4(c,1.); ${END} }` }));
  sky.position.set(0, 12, -46); sky.renderOrder = -5; scene.add(sky);
  const roofs = canvasTex(2048, 512, (g, w, h) => { for (const [n, c, l, H] of [[26, '#191541', '#b0702a', 330], [22, '#0e0b28', '#ffb24d', 240]]) for (let k = 0; k < n; k++) { const x = k / n * w + R() * 30, ww = 70 + R() * 70, hh = H * (.55 + R() * .4), y = h - hh; g.fillStyle = c; g.fillRect(x, y, ww, hh); g.beginPath(); g.moveTo(x - 8, y); g.lineTo(x + ww * .22, y - 60); g.lineTo(x + ww * .78, y - 60); g.lineTo(x + ww + 8, y); g.fill(); g.fillRect(x + ww * .65, y - 95, 14, 50); for (let yy = y + 22; yy < h - 20; yy += 38) for (let xx = x + 12; xx < x + ww - 14; xx += 26) if (R() < .33) { g.fillStyle = l; g.fillRect(xx, yy, 10, 17); } } });
  const rf = new T.Mesh(new T.PlaneGeometry(84, 15), new T.MeshBasicMaterial({ map: roofs, transparent: true, depthWrite: false })); rf.position.set(0, 6.4, -38); rf.renderOrder = -4; scene.add(rf);
  const fac = new T.Mesh(new T.PlaneGeometry(FW, FH), new T.ShaderMaterial({ uniforms: uni, transparent: true, depthWrite: false, vertexShader: 'varying vec2 u;varying vec3 w; void main(){u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `${LIGHTS} uniform sampler2D a; uniform sampler2D b; uniform float rb; varying vec2 u; varying vec3 w; void main(){ vec4 s=texture2D(a,u); vec3 l=texture2D(b,u).rgb; float d=length(w.xy-vec2(0.,9.3)); vec3 c=s.rgb*(.30+.45*smoothstep(1.,16.,w.y))*vec3(.9,.92,1.1); c+=s.rgb*vec3(1.,.55,.25)*(exp(-max(d-4.,0.)*.35)*.8+exp(-w.y*.55)*1.3); c+=l*(1.05+.12*sin(uT*1.3+w.x))*rb; for(int i=0;i<4;i++){vec3 q=uLP[i]-w;c+=s.rgb*uLC[i]/(1.+dot(q,q)*.02)*.35;} c=mix(c,${FOGC}*1.7,.13); gl_FragColor=vec4(c,s.a); ${END} }` }));
  fac.position.set(0, FH / 2 - .05, FZ); fac.renderOrder = -3; scene.add(fac);
  // halo devant la rosace et rayons colorés
  const add = (geo, frag, o = {}) => { const m = new T.Mesh(geo, new T.ShaderMaterial({ uniforms: { uT: LU.uT, k: { value: o.k || 0 }, c: { value: new T.Color(o.c || 0xffb060) } }, transparent: true, depthWrite: false, side: T.DoubleSide, blending: T.AdditiveBlending, vertexShader: 'varying vec2 u; uniform float k; void main(){u=uv;vec3 p=position;p.x*=mix(2.4,1.,uv.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}', fragmentShader: `uniform float uT;uniform float k;uniform vec3 c;varying vec2 u;void main(){float a=${frag};gl_FragColor=vec4(c*a,1.);${END}}` })); m.renderOrder = -1; scene.add(m); return m; };
  const cs = [0xffc070, 0xff5a70, 0x6a8cff, 0xffd070, 0x46d8c0, 0xff8050]; for (let k = 0; k < 6; k++) { const m = add(new T.PlaneGeometry(1.5, 17), `sin(u.x*3.1416)*pow(u.y,1.5)*(.7+.3*sin(uT*.6+k))*.16`, { k, c: cs[k] }); const a = (k - 2.5) * .2; m.position.set(Math.sin(a) * 8.4, 9.3 - Math.cos(a) * 7.4, -20 + k * .2); m.rotation.z = a; }
  for (const s of [-1, 1]) { const m = add(new T.PlaneGeometry(2.4, 26), 'sin(u.x*3.1416)*pow(u.y,.5)*.10*smoothstep(0.,.25,u.y)', { c: 0xffd98a }); m.position.set(s * 6.2, 11, -6); m.rotation.z = -s * .42; }
  // dalles mouillées : elles reflètent vraiment la façade
  const floor = new T.Mesh(new T.PlaneGeometry(90, 60).rotateX(-Math.PI / 2), new T.ShaderMaterial({ uniforms: uni, vertexShader: 'varying vec3 w; void main(){vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',
    fragmentShader: `${LIGHTS} uniform sampler2D a; uniform sampler2D b; varying vec3 w; float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);} float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
      void main(){ vec2 q=w.xz*vec2(.62,.85); float row=floor(q.y); q.x+=mod(row,2.)*.5+h(vec2(row,3.))*.3; vec2 id=vec2(floor(q.x),row),f=fract(q); vec2 e=min(f,1.-f)/vec2(.62,.85); float jt=smoothstep(.018,.05,min(e.x,e.y)); float t=h(id); float wear=n(w.xz*3.)*.5+n(w.xz*11.)*.25;
       vec3 col=mix(vec3(.05,.045,.12),vec3(.13,.115,.27),t*.6+wear*.4)*mix(.25,1.,jt); float pool=exp(-dot(w.xz*vec2(.16,.24),w.xz*vec2(.16,.24))); col*=.22+.62*pool; col+=vec3(.20,.12,.04)*pool*jt*.5;
       vec3 v=normalize(cameraPosition-w); vec2 rp=vec2(n(w.xz*5.+t*9.)-.5,n(w.xz*5.+30.)-.5); vec3 r=reflect(-v,normalize(vec3(rp.x*.07+(t-.5)*.02,1.,rp.y*.05))); float d=(${FZ.toFixed(1)}-w.z)/min(r.z,-.05); vec3 hp=w+r*d; vec2 fu=vec2(hp.x/${FW.toFixed(2)}+.5,hp.y/${FH.toFixed(2)}); float wet=smoothstep(.35,.62,n(w.xz*.55+4.))*.75+.3; wet*=mix(.3,1.,jt);
       float fr=pow(1.-max(v.y,0.),3.); vec3 rf=vec3(.03,.028,.08); if(fu.x>0.&&fu.x<1.&&fu.y>0.&&fu.y<1.){vec3 L=textureLod(b,fu,2.5).rgb+textureLod(b,fu+vec2(0.,.03),3.5).rgb*.6;rf=mix(rf,textureLod(a,fu,2.).rgb*.35,textureLod(a,fu,2.).a)+L*1.0;} col+=rf*wet*(.22+fr*1.05);
       for(int i=0;i<4;i++){vec3 l=uLP[i]-w;float A=1./(1.+dot(l,l)*.35);vec3 hv=normalize(normalize(l)+v);col+=uLC[i]*(A*.22*jt+pow(max(hv.y,0.),70.)*A*2.*wet);}
       float fg=clamp((length(cameraPosition-w)-20.)/40.,0.,1.);col=mix(col,${FOGC}*1.5,fg);gl_FragColor=vec4(col,1.);${END}}` }));
  scene.add(floor);
  // réverbères
  const iron = new T.MeshBasicMaterial({ color: 0x0b0920 }); for (const [x, z] of [[-6.6, -3.6], [6.6, -3.6], [-9.4, -11], [9.4, -11]]) { const g = new T.Group(); const p = new T.Mesh(new T.CylinderGeometry(.07, .11, 4.2, 10), iron); p.position.y = 2.1; const b = new T.Mesh(new T.CylinderGeometry(.26, .34, .35, 10), iron); b.position.y = .17; const c = new T.Mesh(new T.CylinderGeometry(.04, .32, .28, 6), iron); c.position.y = 4.92; const l = new T.Mesh(new T.CylinderGeometry(.27, .17, .55, 6), new T.MeshBasicMaterial({ color: new T.Color(2.2, 1.35, .55) })); l.position.y = 4.5; g.add(p, b, c, l); const s = new T.Mesh(new T.PlaneGeometry(4.6, 4.6), new T.MeshBasicMaterial({ map: softTex(), color: 0xff9a3c, transparent: true, opacity: .3, blending: T.AdditiveBlending, depthWrite: false })); s.position.set(0, 4.5, .2); g.add(s); g.position.set(x, 0, z); scene.add(g); }
  // pages qui volent
  const pg = canvasTex(128, 176, g => { g.fillStyle = '#efe3c2'; g.fillRect(0, 0, 128, 176); g.fillStyle = '#6a5a48'; for (let y = 20; y < 160; y += 13) g.fillRect(14, y, 60 + R() * 40, 4); }), pm = new T.MeshBasicMaterial({ map: pg, side: T.DoubleSide, color: 0x8078a4 });
  for (let k = 0; k < 34; k++) { const m = new T.Mesh(new T.PlaneGeometry(.34, .47, 4, 4), pm); const at = m.geometry.attributes.position; for (let i = 0; i < at.count; i++) at.setZ(i, Math.sin(at.getX(i) * 7) * .07); m.position.set((R() - .5) * 17, .8 + R() * 6.4, -7 + R() * 5); m.rotation.set(R() * 6, R() * 6, R() * 6); m.scale.setScalar(.6 + R() * .6); scene.add(m); }
}
// la cloche de bronze de Quasimodo
function buildBell(T, scene, LU) {
  const pf=[[0,2.05],[.35,2.03],[.62,1.88],[.74,1.6],[.8,1.2],[.88,.8],[1.02,.45],[1.24,.18],[1.36,.05],[1.34,-.02],[1.2,0]],N=56,P=[],U=[],I=[],Nn=[];pf.forEach((p,j)=>{const a=pf[Math.max(0,j-1)],b=pf[Math.min(pf.length-1,j+1)],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);for(let k=0;k<=N;k++){const t=k/N*6.2832;P.push(Math.cos(t)*p[0],p[1],Math.sin(t)*p[0]);Nn.push(Math.cos(t)*-dy/l,dx/l,Math.sin(t)*-dy/l);U.push(k/N,p[1]);if(j<pf.length-1&&k<N){const i=j*(N+1)+k;I.push(i,i+1,i+N+1,i+1,i+N+2,i+N+1)}}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(P),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(Nn),3));g.setAttribute('uv',new T.BufferAttribute(new Float32Array(U),2));g.setIndex(I);
 const m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:LU,vertexShader:'varying vec3 n;varying vec2 u;varying vec3 w;void main(){n=normalize(mat3(modelMatrix)*normal);u=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:`varying vec3 n;varying vec2 u;varying vec3 w;void main(){vec3 N=normalize(n);vec3 v=normalize(cameraPosition-w);if(!gl_FrontFacing){gl_FragColor=vec4(.05,.025,.02,1.);}else{vec3 r=reflect(-v,N);float k=.5+.5*r.y;vec3 c=mix(vec3(.10,.045,.03),vec3(.72,.42,.10),smoothstep(.2,.8,k));c+=vec3(1.4,1.05,.5)*pow(max(dot(r,normalize(vec3(-.5,.6,.7))),0.),22.);c+=vec3(1.,.5,.2)*pow(1.-max(dot(N,v),0.),3.)*.7;float b=smoothstep(.02,.0,abs(u.y-.52))+smoothstep(.02,.0,abs(u.y-.62))+smoothstep(.02,.0,abs(u.y-1.62))+smoothstep(.02,.0,abs(u.y-1.72));c+=vec3(.7,.45,.15)*b*.7;float o=step(.55,sin(u.x*6.2832*14.))*step(.9,u.y)*step(u.y,1.35);c*=1.-.25*o;gl_FragColor=vec4(c,1.);}
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});const G=new T.Group(),b=new T.Mesh(g,m);G.add(b);const cl=new T.Mesh(new T.CylinderGeometry(.2,.26,.42,18),new T.MeshBasicMaterial({color:0x8a5a1c}));cl.position.set(.35,-.12,0);G.add(cl);const y=new T.Mesh(new T.BoxGeometry(2.7,.3,.4),new T.MeshBasicMaterial({color:0x2a1710}));y.position.y=2.28;G.add(y);G.visible = false; scene.add(G); return G;
}
