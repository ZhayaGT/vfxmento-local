var e={113:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_warp(uv * P0 + vec2(0.0, u_time * 0.02), P4, 1.0);
    float v = k_billow(q, int(P1), 0.5);
    float y0 = clamp(P2, 0.0, 0.85);
    float y1 = max(y0 + 0.3, 0.9);
    float mask = min(smoothstep(y0, y0 + 0.25, uv.y),
                     1.0 - smoothstep(y1 - 0.25, y1, uv.y));
    return clamp((v * mask - 0.18) * max(P3, 0.2) * 2.4, 0.0, 1.0);
}
`,114:`float evalType(vec2 p, vec2 uv){
    vec2 q = vec2(uv.x, uv.y * max(P1, 0.05)) * P0 + vec2(0.0, -u_time * 0.12);
    float v = k_fbmP(k_warp(q, 0.35, 1.0), int(P3), 0.5);
    float rad = 1.0 - smoothstep(0.05, max(P2, 0.05), length(uv - 0.5));
    float up = smoothstep(1.0, 0.3, uv.y);
    return clamp(v * rad * up * 2.0, 0.0, 1.0);
}
`,115:`float evalType(vec2 p, vec2 uv){
    vec2 q = vec2(uv.x, uv.y * max(P1, 0.05)) * P0;
    q.y += u_time * 0.35;
    float v = k_fbmP(k_warp(q, 0.4, 1.0), int(P2), 0.5);
    float shape = pow(clamp(1.0 - uv.y, 0.0, 1.0), 1.5);
    float vv = pow(clamp(v, 0.0, 1.0), 1.0 + shape * 2.5);
    return clamp(vv * shape * max(P3, 0.2) * 3.2, 0.0, 1.0);
}
`,116:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    float t = u_time * P1;
    float w = sin((q.x + q.y * 0.6) * 1.7 + t) * P2;
    float v = 0.5 + 0.5 * sin(q.y * PI2 * 1.1 + w * PI2 + t * 1.2);
    float v2 = 0.5 + 0.5 * sin(q.x * PI2 * 1.6 - w * PI2 + t * 0.9);
    return clamp(pow(max(v, v2), max(P3, 0.2)), 0.0, 1.0);
}
`,117:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0 + vec2(u_time * P2 * 0.6, u_time * P2 * 0.35);
    vec3 vr = k_voro2(q, 1.0);
    float e = vr.y - vr.x;
    return pow(clamp(1.0 - e * 2.6, 0.0, 1.0), max(P1, 0.3));
}
`,118:`float evalType(vec2 p, vec2 uv){
    float t = length((uv - 0.5) * vec2(1.0, 0.22)) ;
    float w = (k_fbmP(uv * P0, 4, 0.5) * 2.0 - 1.0) * P2;
    float v = fract(t * P1 + w);
    return pow(clamp(abs(v * 2.0 - 1.0), 0.0, 1.0), max(P3, 0.2));
}
`,119:`float evalType(vec2 p, vec2 uv){
    float w = k_fbmP(uv * P0, 5, 0.5) * 2.0 - 1.0;
    float t = fract((uv.x * 1.3 + uv.y * 0.4 + w * P2) * P1);
    return pow(clamp(abs(t * 2.0 - 1.0), 0.0, 1.0), 0.65);
}
`,120:`float evalType(vec2 p, vec2 uv){
    float v = k_fbmP(uv * P0, int(P2), 0.5);
    float v2 = k_fbmP(uv * P0 * 3.7 + 13.0, 4, 0.5);
    float m = clamp((v * 0.7 + v2 * 0.3 - P1) * 3.2, 0.0, 1.0);
    return clamp(m * (0.55 + 0.45 * v2), 0.0, 1.0);
}
`,121:`float evalType(vec2 p, vec2 uv){
    float v = k_fbmP(uv * P0, int(P1), 0.5);
    float v2 = k_fbmP(uv * P0 * 4.3 + 7.0, 3, 0.5);
    float m = v * 0.65 + v2 * 0.35;
    return clamp((m - P2) * max(P3, 0.3) + 0.5, 0.0, 1.0);
}
`,122:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    float r = P1 * (0.35 + 0.65 * k_hash1(ci + 5.1));
    vec2 o = (k_hash2(ci + 9.7) - 0.5) * 0.45;
    float n = (k_fbmP(c * 5.0 + ci * 3.0, 3, 0.5) - 0.5) * P2;
    float d = length(c - o) - r * (1.0 + n * 1.6);
    return k_fillD(d, 0.006) * step(1.0 - max(P3, 0.02), k_hash1(ci));
}
`,123:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec3 vr = k_voro2(q, 0.9);
    float clump = pow(clamp(1.0 - vr.x * P1, 0.0, 1.0), 2.0);
    float mask = smoothstep(1.0 - P2 - 0.25, 1.0 - P2, k_fbmP(uv * 2.6, 4, 0.5));
    return clamp(clump * mask * 1.7, 0.0, 1.0);
}
`,124:`float evalType(vec2 p, vec2 uv){
    float v = k_ridged(uv * P0, int(P1), 0.5);
    float v2 = k_fbmP(uv * P0 * 2.3, 3, 0.5);
    float m = v * 0.75 + v2 * 0.25;
    return clamp((m - P3) * max(P2, 0.3) + 0.5, 0.0, 1.0);
}
`,125:`float evalType(vec2 p, vec2 uv){
    vec3 vr = k_voro2(uv * P0, P2);
    float h = 1.0 - clamp(vr.x * 1.7, 0.0, 1.0);
    return pow(h, max(P1, 0.2));
}
`,126:`float evalType(vec2 p, vec2 uv){
    float grain = k_hash1(floor(uv * P1));
    float wave = k_fbmP(k_warp(uv * P0, 0.18, 1.0), 4, 0.5);
    return clamp(mix(0.5, wave, P2) * 0.72 + grain * 0.28, 0.0, 1.0);
}
`,127:`float evalType(vec2 p, vec2 uv){
    float sc = max(P1, 0.5);
    if(P0 < 0.5){
      float v = k_fbmS(uv * sc, int(P2), 0.5);
      return clamp((v - 0.45) * 3.0 * max(P3, 0.2) + 0.5, 0.0, 1.0);
    }
    vec2 q = uv * sc;
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    vec2 r = k_rot2(c, k_hash1(ci) * PI);
    float band = 1.0 - smoothstep(0.0, 0.085, abs(fract(r.y * 3.0) - 0.5));
    float edge = smoothstep(0.42, 0.5, max(abs(c.x), abs(c.y)));
    return clamp(band * (1.0 - edge) * max(P3, 0.2) * 1.5, 0.0, 1.0);
}
`,128:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(uv - 0.5, P1);
    q *= vec2(max(P0, 0.5), max(P2, 0.02) * max(P0, 0.5));
    float v = k_fbmP(q, 4, 0.5);
    float root = mix(1.0, smoothstep(0.0, 1.0, uv.y), P3);
    return clamp(v * mix(0.3, 1.0, root) * 1.9, 0.0, 1.0);
}
`,129:`float evalType(vec2 p, vec2 uv){
    float v = 0.0;
    for(int i = 0; i < 3; i++){
      vec2 q = k_rot2(uv - 0.5, float(i) * PI / 3.0) * P0;
      q.x *= max(P1, 0.002);
      v = max(v, k_fbmP(q, 3, 0.5));
    }
    return clamp((v - 0.5) * max(P2, 0.2) + 0.5, 0.0, 1.0);
}
`,130:`float evalType(vec2 p, vec2 uv){
    vec3 vr = k_voro2(uv * P0, 1.0);
    float cells = clamp(1.0 - vr.x * 1.45, 0.0, 1.0);
    float grain = k_fbmP(uv * P0 * 7.0, 3, 0.5);
    return clamp((cells * 0.62 + grain * 0.38 * P1) * max(P2, 0.2) * 1.4, 0.0, 1.0);
}
`,131:`float evalType(vec2 p, vec2 uv){
    float fib = k_fbmP(uv * P0 * vec2(1.0, 14.0), 4, 0.5);
    float bump = k_fbmP(uv * P0 * 0.45, 3, 0.5);
    return clamp(0.58 + (fib - 0.5) * max(P1, 0.02) * 2.0
                      + (bump - 0.5) * max(P2, 0.02) * 1.6, 0.0, 1.0);
}
`,132:`float evalType(vec2 p, vec2 uv){
    float acc = 0.0;
    float n = floor(max(P0, 1.0));
    for(int i = 0; i < 24; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      float a = k_hash1(vec2(fi, 1.1)) * PI;
      float off = (k_hash1(vec2(fi, 6.3)) - 0.5) * 1.8;
      float len = P1 * (0.35 + 0.65 * k_hash1(vec2(fi, 2.7)));
      vec2 q = k_rot2(uv - 0.5, a);
      float d = k_sdSeg(q, vec2(off, 0.0) - vec2(len, 0.0), vec2(off, 0.0) + vec2(len, 0.0)) - P2;
      acc = max(acc, k_fillD(d, 0.003) * (0.45 + 0.55 * k_hash1(vec2(fi, 4.9))));
    }
    return clamp(acc * P3, 0.0, 1.0);
}
`,133:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    float n = k_hash1(floor(q));
    float dot_ = 1.0 - smoothstep(0.0, max(P2, 0.01), length(fract(q) - 0.5));
    return clamp(step(1.0 - max(P1, 0.001), n) * dot_, 0.0, 1.0);
}
`,134:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    float d = 1e3;
    for(int y = -1; y <= 1; y++)
    for(int x = -1; x <= 1; x++){
      vec2 g = vec2(float(x), float(y));
      vec2 ci2 = ci + g;
      if(k_hash1(ci2) > 1.0 - P1){
        float r = P2 * (0.18 + 0.82 * k_hash1(ci2 + 3.3));
        vec2 o = (k_hash2(ci2 + 7.7) - 0.5) * 1.3;
        d = k_smin(d, length(g + o - c) - r, P3);
      }
    }
    return k_fillD(d, 0.006);
}
`,135:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    q.x += mod(floor(q.y), 2.0) * P3;
    vec2 c = fract(q);
    float rr = length(c - vec2(0.5, 0.0));
    float d = max(rr - 0.72, -c.y);
    float inner = k_fillD(d, 0.004);
    float edge = 1.0 - smoothstep(max(P2, 0.002), max(P2, 0.002) * 2.0, abs(rr - 0.72));
    float shade = mix(1.0, 0.42 + 0.58 * (1.0 - clamp(rr / 0.72, 0.0, 1.0)), P1);
    return clamp(inner * (1.0 - edge * 0.92) * shade, 0.0, 1.0);
}
`,136:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_warp(uv * P0, P3, 1.0);
    float v = k_ridged(q, int(P1), 0.5);
    return smoothstep(1.0 - max(P2, 0.01), 1.0, v);
}
`,195:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    q += vec2(k_fbmP(q * 0.7, 3, 0.5), k_fbmP(q * 0.7 + 9.3, 3, 0.5)) * P3;
    vec3 vr = k_voro2(q, 0.9);
    float e = vr.y - vr.x;
    float crack = 1.0 - smoothstep(0.0, max(P1, 0.015), e);
    float cell = k_hash1(floor(q) + 3.71);
    float surf = 0.45 + 0.55 * cell;
    return clamp(crack + surf * (1.0 - crack) * P2, 0.0, 1.0);
}
`,196:`float evalType(vec2 p, vec2 uv){
    float r = k_ridged(uv * P0, int(P1), 0.55);
    float pores = smoothstep(P2, P2 + 0.18, r);
    return pow(clamp(pores, 0.0, 1.0), max(P3, 0.2));
}
`,197:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * vec2(P0 * 0.6, P0);
    float w = (k_fbmP(uv * P0 * 0.6, 3, 0.5) - 0.5) * P1;
    float v = 0.5 + 0.5 * sin((q.y + w) * PI2 * 0.5 * P2);
    return pow(v, max(P3, 0.2));
}
`,198:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * vec2(P0 * 0.55, P0 * 2.4);
    float r1 = k_ridged(q, int(P1), 0.55);
    float r2 = k_ridged(k_warp(q, P2, 0.8), int(P1), 0.55);
    return clamp(pow(max(r1 * 0.5 + r2 * 0.5, 0.0), max(P3, 0.2)) * 1.15, 0.0, 1.0);
}
`,211:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P1 / 100.0;
    float g = k_hash1(floor(uv * P1) + 0.37);
    float k_warp = (k_fbmP(uv * 3.0 + 7.1, 4, 0.5) - 0.5) * P3;
    float rust = k_fbmP(vec2(uv.x + k_warp, uv.y * 0.6) * 5.0, 5, 0.55);
    float pits = smoothstep(0.35, 0.75, rust) * P0 + g * 0.12 * P0;
    float base = 1.0 - P2 * smoothstep(0.5, 0.9, k_fbmP(uv * P1 * 0.05, 3, 0.5));
    return clamp(base - pits, 0.0, 1.0);
}
`,212:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P1;
    q += vec2(k_fbmP(q * 0.5, 3, 0.5), k_fbmP(q * 0.5 + 3.3, 3, 0.5)) * 0.6;
    float f = k_fbmP(q, 5, 0.52);
    float chip = smoothstep(0.62 - P0 * 0.35, 0.62 - P0 * 0.35 + P2, f);
    float gr = k_hash1(floor(uv * 220.0)) * P3;
    return clamp(chip + gr + 0.06, 0.0, 1.0);
}
`,213:`float evalType(vec2 p, vec2 uv){
    float w = (k_fbmP(uv * vec2(2.0, P0 * 0.4), 4, 0.5) - 0.5) * P1;
    float b = uv.y * P0 + w * P0 * 0.5;
    float layer = fract(b);
    float shade = 0.35 + 0.65 * k_hash1(vec2(floor(b), 1.7));
    float edge = abs(layer - 0.5) * 2.0;
    shade *= 0.7 + 0.3 * smoothstep(0.9, 1.0, edge);
    shade += (k_hash1(floor(uv * 260.0)) - 0.5) * P3;
    return pow(clamp(shade, 0.0, 1.0), 1.0 / max(P2, 0.2));
}
`,214:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float ang = atan(c.y, c.x);
    float r = length(c) * 2.0;
    float arm = fract((ang / PI2 + 0.5) * P2);
    float spine = 1.0 - abs(arm * 2.0 - 1.0);
    float side = k_fbmP(vec2(spine * P0 * 3.0, r * P0), 4, 0.55);
    // 生长度：原写法 smoothstep(P1, P1*0.4, r) 的 edge0 > edge1，属 GLSL 未定义行为；
    // 这里换成正序 + 取反，语义不变（内部 1 → 边缘 0），结果在各驱动上确定。
    float grow = 1.0 - smoothstep(P1 * 0.4, P1, r);
    float v = (spine * 0.7 + side * 0.5) * grow;
    // ★ 原写作 k_sstepI(0.05, 0.12, r)：k_sstepI 是「x < e0 时取 1」的内侧遮罩，
    //   等于只保留中心 r<0.05 的一个点、外面全清零 ⇒ 四个参数怎么调都没反应（生长度 0.0%）。
    //   这里本意是「中心挖空、向外铺开」，用正序 smoothstep。
    return pow(clamp(v, 0.0, 1.0), max(P3, 0.2)) * smoothstep(0.05, 0.12, r);
  }`,227:`float evalType(vec2 p, vec2 uv){
    vec2 g = uv * max(P0, 3.0);
    g.x += mod(floor(g.y), 2.0) * 0.5;
    vec2 id = floor(g), f = fract(g) - 0.5;
    float dia = abs(f.x) * 0.80 + abs(f.y);
    float sc = 1.0 - smoothstep(P2 - max(P1, 0.02), P2 + max(P1, 0.02), dia);
    float bright = mix(1.0 - P3, 1.0, k_hash1(id + 2.3));
    return clamp(sc * bright, 0.0, 1.0);
}
`,228:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * max(P0, 2.0);
    vec3 vr = k_voro2(q, 0.85);
    float peb = 1.0 - smoothstep(P2 - max(P1, 0.02), P2 + max(P1, 0.02), vr.x);
    float shade = 1.0 - vr.x * P3;
    return clamp(peb * clamp(shade, 0.0, 1.0), 0.0, 1.0);
}
`,229:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * max(P0, 2.0);
    float n = k_fbmV(q, 4, 0.55);
    float blk = k_turb(q * 0.6, 3);
    float crack = 1.0 - smoothstep(0.0, max(P1, 0.015), abs(n - P2));
    float body = smoothstep(0.22, 0.78, blk) * P3;
    return clamp(body * 0.75 + crack * 0.7, 0.0, 1.0);
}
`,230:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * max(P0, 1.0);
    q.y += u_time * P3 * 0.15;
    float drift = k_fbmV(q * 0.7, 3, 0.5);
    float n = k_fbmV(q + vec2(0.0, drift * 1.2), 4, 0.6);
    float band = 0.5 + 0.5 * sin((uv.y * P1 + n * 2.2) * PI2);
    float dust = pow(clamp(band, 0.0, 1.0), max(P2, 0.3));
    float spec = step(1.0 - 0.06, k_hash1(floor(uv * 90.0) + floor(u_time * 1.5)));
    return clamp(dust * 0.7 + spec * 0.5, 0.0, 1.0);
}
`,283:`float evalType(vec2 p, vec2 uv){
    float R = max(P0, 0.15);
    float w = max(P2, 0.0015);
    float arms = floor(max(P4, 3.0));
    float nb = floor(max(P1, 1.0));
    float v = 0.0;
    // 六（N）重对称：把点旋转到每一根主臂的局部队标里作图（保证枝条是直线）
    for(int i = 0; i < 8; i++){
      if(float(i) >= arms) break;
      vec2 q = k_rot2(p, -PI2 * float(i) / arms);
      float along = (1.0 - smoothstep(R * 0.92, R, q.y)) * step(-R * 0.05, q.y);
      v = max(v, k_strokeD(q.x, w, 0.003) * along);
      for(int j = 0; j < 6; j++){
        if(float(j) >= nb) break;
        float tt = (float(j) + 0.6) / (nb + 0.2);
        float y0 = R * mix(0.22, 0.88, tt);
        float l = R * max(P3, 0.05) * mix(0.55, 0.22, tt);
        vec2 A = vec2(0.0, y0);
        // 左右各一根 ±60° 侧枝（对称 = 晶体）
        v = max(v, k_strokeD(k_sdSeg(q, A, A + vec2(-l * 0.866, l * 0.5)), w * 0.8, 0.003));
        v = max(v, k_strokeD(k_sdSeg(q, A, A + vec2(l * 0.866, l * 0.5)), w * 0.8, 0.003));
      }
    }
    // 中心冰核
    v = max(v, k_strokeD(length(p) - R * 0.14, w, 0.003));
    return clamp(v, 0.0, 1.0);
}
`,284:`float evalType(vec2 p, vec2 uv){
    // 横向拉伸的噪声 = 镜头上的抹痕（用于叠加在光晕上，模拟脏镜头）
    vec2 q = vec2(p.x * max(P0, 0.3), p.y * 3.0);
    float n1 = k_fbmP(q * 1.3 + vec2(1.7, 3.9), 4, 0.5);
    float cov = clamp(P1, 0.02, 1.0);
    float v = smoothstep(0.48 - cov * 0.35, 0.60 + cov * 0.35, n1) * 0.85;
    for(int i = 0; i < 6; i++){
      if(float(i) >= floor(max(P2, 0.0))) break;
      vec2 rr = k_hash2(vec2(float(i) * 3.7 + 0.3, 9.1));
      float y = (rr.x * 2.0 - 1.0) * 0.9;
      float aa = (rr.y - 0.5) * 0.22;
      float d = k_sdSeg(p, vec2(-1.15, y - aa), vec2(1.15, y + aa));
      v = max(v, k_strokeD(d, 0.005, 0.004) * (0.45 + 0.45 * rr.x));
    }
    for(int i = 0; i < 12; i++){
      if(float(i) >= floor(max(P3, 0.0))) break;
      vec2 rr = k_hash2(vec2(float(i) * 2.9 + 1.3, 4.7));
      vec2 c = (rr * 2.0 - 1.0) * 0.92;
      float d = length(p - c);
      v = max(v, (1.0 - smoothstep(0.005, 0.014 + 0.012 * rr.y, d)) * 0.75);
    }
    return clamp(v * (1.0 - smoothstep(0.72, 1.02, length(p) * max(P4, 0.5))), 0.0, 1.0);
}
`,285:`float evalType(vec2 p, vec2 uv){
    float n = floor(max(P0, 4.0));
    float sz = max(P1, 0.008);
    float v = 0.0;
    for(int i = 0; i < 24; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      vec2 rr = k_hash2(vec2(fi * 4.7 + 0.5, fi * 2.3 + 1.7));
      // 循环下落：+0.35 相位让 t=0 时雨滴已铺满画面（不是全挤在顶部）
      float fall = fract(rr.y + u_time * max(P3, 0.0) * 0.25 + 0.35);
      vec2 c = vec2((rr.x * 2.0 - 1.0) * 0.92, mix(0.98, -0.98, fall));
      float ri = sz * (0.6 + 0.85 * rr.x);
      float d = length(p - c);
      float drop = (1.0 - smoothstep(ri * 0.30, ri, d)) * 0.30;
      float rim = smoothstep(ri * 0.55, ri * 0.86, d) *
                  (1.0 - smoothstep(ri * 0.86, ri * 1.05, d)) * max(P4, 0.2);
      v = max(v, drop + rim);
      // 下方拖出的水痕
      float ty = c.y - p.y;
      float tail = k_strokeD(p.x - c.x, ri * 0.30, 0.003) * step(0.0, ty) *
                   (1.0 - smoothstep(0.0, ri * max(P2, 0.5) * 4.0, ty));
      v = max(v, tail * 0.55);
    }
    return clamp(v, 0.0, 1.0);
}
`,286:`float evalType(vec2 p, vec2 uv){
    float dens = max(P0, 2.0);
    vec2 q = p * dens * 0.9;
    vec2 hc = k_hexCell(q);
    float d = length(hc);
    // 六边格上的半球凹坑：格心最暗、格边最亮（浮雕式手工锤打金属）
    float t = clamp(d / (max(P1, 0.1) * 0.90), 0.0, 1.0);
    float v = mix(1.0, pow(t, 0.65), clamp(P2, 0.05, 1.0));
    v = clamp(v + max(P3, 0.0) * (k_vnoise(p * 18.0) - 0.5), 0.0, 1.0);
    return clamp(v * (1.0 - smoothstep(0.94, 1.0, length(p))), 0.0, 1.0);
}
`,297:`float evalType(vec2 p, vec2 uv){
    // 盐壳：多边形晶粒 + 晶界亮纹。k_voro2 返回 (最近距, 次近距, 0)，
    // 两者之差就是「到晶界的距离」，比单纯取 f1 更贴近真实裂纹。
    float n = max(P0, 2.0);
    vec2 q = p * n;
    vec3 vo = k_voro2(q, clamp(P4, 0.0, 1.0));
    float d = vo.y - vo.x;
    float w = max(P1, 0.003);
    float crack = 1.0 - smoothstep(w * n, w * n * 2.6, d);
    float grain = 1.0 - smoothstep(0.0, 0.85, vo.x);      // 晶粒中心略亮
    float v = max(crack * max(P2, 0.0), grain * max(P3, 0.0));
    return clamp(v, 0.0, 1.0);
}
`,298:`float evalType(vec2 p, vec2 uv){
    // 羽毛：一根中轴 + 两侧周期性斜向羽枝（用有限长线段 k_sdSeg 画，
    // 长度 / 角度连续可调 → 比用条纹裁剪更好控制观感）。
    float n = floor(max(P0, 4.0));
    float len = max(P1, 0.08);
    float sw = max(P2, 0.0015);
    float sway = max(P3, 0.0);
    float w = max(P4, 0.0012);
    float v = k_strokeD(p.x, sw, sw * 1.6);                 // 中轴
    for(int i = 0; i < 16; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      float y0 = -0.92 + (fi + 0.5) * (1.84 / max(n, 1.0));
      float ph = sin(fi * 1.37) * sway * 0.20;
      // 羽枝越靠近两端越短（真实羽毛的轮廓）
      float leni = len * (0.55 + 0.45 * sin((fi + 0.5) / max(n, 1.0) * PI));
      v = max(v, k_strokeD(k_sdSeg(p, vec2(0.0, y0), vec2( leni, y0 + leni * 0.52 + ph)), w, w * 0.7));
      v = max(v, k_strokeD(k_sdSeg(p, vec2(0.0, y0), vec2(-leni, y0 + leni * 0.52 - ph)), w, w * 0.7));
    }
    return clamp(v, 0.0, 1.0);
}
`,299:`float evalType(vec2 p, vec2 uv){
    // 沥青路面：不规则石粒散布 + 细砂底噪。
    float n = floor(max(P0, 4.0));
    vec2 q = p * n;
    vec2 id = floor(q + 0.5);
    vec2 lc = q - id;
    float r0 = max(P1, 0.04) * 0.5;
    float v = 0.0;
    for(int y = -1; y <= 1; y++)
    for(int x = -1; x <= 1; x++){
      vec2 g = vec2(float(x), float(y));
      float h = k_hash1(id + g);
      vec2 c = g + (k_hash2(id + g + vec2(7.3, 2.9)) - 0.5) * 0.9;
      float r = r0 * (0.45 + 1.05 * h);
      float d = length(lc - c) - r;
      float base = mix(1.0 - max(P2, 0.0), 1.0, h);
      v = max(v, k_fillD(d, max(P3, 0.002)) * base);
    }
    float sand = k_fbmP(q * 2.4, 3, 0.5) * 0.5 + 0.5;
    return clamp(max(v, sand * max(P4, 0.0)), 0.0, 1.0);
}
`,300:`float evalType(vec2 p, vec2 uv){
    // 洞石（石灰华）：水平层理 + 顺层方向被拉长的溶蚀孔洞。
    float ly = p.y * max(P0, 2.0) + k_fbmP(p * 1.7, 2, 0.5) * 0.9;
    float band = 0.5 + 0.5 * sin(ly * PI2 * 0.33);
    float base = mix(0.52, 0.20 + 0.80 * band, clamp(P4, 0.0, 1.0));
    float n = floor(max(P1, 2.0));
    float sz = max(P2, 0.012);
    float holes = 0.0;
    for(int i = 0; i < 18; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      vec2 rr = k_hash2(vec2(fi * 3.71 + 0.23, fi * 6.13 + 4.41));
      vec2 c = (rr * 2.0 - 1.0) * 0.92;
      // 顺层拉长：x 方向 2.6 倍
      float d = length(vec2((p.x - c.x) / (sz * 2.6), (p.y - c.y) / sz)) - 1.0;
      holes = max(holes, 1.0 - smoothstep(0.0, 0.55, d));
    }
    float v = base * (1.0 - holes * max(P3, 0.0));
    return clamp(v, 0.0, 1.0);
}
`};export{e as default};