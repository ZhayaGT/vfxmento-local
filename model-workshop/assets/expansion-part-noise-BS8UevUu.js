var e={25:`float evalType(vec2 p, vec2 uv){
         // ValueNoise: 缩放P0 八度P1
    return k_fbmG(uv * P0, int(P1), 0.5);
  
}
`,26:`float evalType(vec2 p, vec2 uv){
         // FBM: 缩放P0 八度P1 增益P2
    return k_fbmG(uv * P0, int(P1), P2);
  
}
`,27:`float evalType(vec2 p, vec2 uv){
         // Turbulence: 缩放P0 八度P1
    return k_turb(uv * P0, int(P1));
  
}
`,28:`float evalType(vec2 p, vec2 uv){
         // VoronoiCells: 缩放P0 扰动P1 反转P2
    vec3 vr = k_voro2(uv * P0, P1);
    float d = clamp(vr.x, 0.0, 1.0);
    return mix(d, 1.0 - d, P2);
  
}
`,29:`float evalType(vec2 p, vec2 uv){
         // VoronoiEdges: 缩放P0 扰动P1 边宽P2
    vec3 vr = k_voro2(uv * P0, P1);
    float e = vr.y - vr.x;
    return 1.0 - smoothstep(0.0, P2, e);
  
}
`,94:`float evalType(vec2 p, vec2 uv){
    return k_fbmP(uv * P0, int(P1), P2);
}
`,95:`float evalType(vec2 p, vec2 uv){
    return k_fbmS(uv * P0, int(P1), P2);
}
`,96:`float evalType(vec2 p, vec2 uv){
    return pow(k_ridged(uv * P0, int(P1), P2), max(P3, 0.2));
}
`,97:`float evalType(vec2 p, vec2 uv){
    return k_billow(uv * P0, int(P1), P2);
}
`,98:`vec3 getVec(vec2 p, vec2 uv){
    vec2 c = k_curlN(uv * P0, P2);
    float m = length(c);
    vec2 d = c / max(m, 1e-5);
    float s = clamp(m * P1, 0.0, 1.0);
    return vec3(mix(vec2(0.5), d * 0.5 + 0.5, s), 0.5);
}
`,99:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv - 0.5;
    float r = length(q) + 0.12;
    vec2 w = k_rot2(q, P1 / r + u_time * P3) + 0.5;
    return k_fbmP(w * P0, int(P2), 0.5);
}
`,100:`float evalType(vec2 p, vec2 uv){
    vec2 q = (uv - 0.5) * P0 * vec2(max(P1, 0.02), max(P2, 0.02));
    return k_fbmP(q, int(P3), 0.5);
}
`,101:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(uv - 0.5, P1);
    q.y *= max(P2, 0.02);
    return k_fbmP(q * P0, int(P3), 0.5);
}
`,102:`float evalType(vec2 p, vec2 uv){
    float n = k_hash1(floor(uv * P0));
    return clamp((n - 0.5) * max(P1, 0.05) + 0.5, 0.0, 1.0);
}
`,103:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    float best = 8.0;
    for(int y = -1; y <= 1; y++)
    for(int x = -1; x <= 1; x++){
      vec2 g = vec2(float(x), float(y));
      vec2 o = (k_hash2(ci + g) - 0.5) * max(P2, 0.01);
      best = min(best, length(g + o - c));
    }
    return 1.0 - smoothstep(P1 * 0.5, P1 * 0.5 + 0.03, best);
}
`,104:`float evalType(vec2 p, vec2 uv){
    vec3 vr = k_voro2(uv * P0, P1);
    float e = vr.y - vr.x;
    return pow(clamp(1.0 - e, 0.0, 1.0), max(P2, 0.2));
}
`,105:`float evalType(vec2 p, vec2 uv){
    vec3 vr = k_voro2(uv * P0, P1);
    float e = (vr.y - vr.x) / max(vr.y, 1e-4);
    return clamp(e / max(P2, 0.01), 0.0, 1.0);
}
`,106:`float evalType(vec2 p, vec2 uv){
    return k_gabor(uv * P0, max(P1, 0.05) * 6.0, floor(max(P2, 1.0)));
}
`,107:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    float a = k_hash1(ci) * PI;
    vec2 r = k_rot2(c, a);
    float band = 1.0 - smoothstep(0.0, max(P1, 0.005),
                   abs(fract(r.y * max(P2, 1.0)) - 0.5));
    float edge = smoothstep(0.5 - max(P3, 0.005), 0.5, max(abs(c.x), abs(c.y)));
    return clamp(band * (1.0 - edge), 0.0, 1.0);
}
`,108:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_warp(uv * P0, P2, 1.0);
    float v = 0.0, amp = 1.0;
    for(int i = 0; i < 4; i++){
      if(float(i) >= floor(P1)) break;
      v += abs(k_fbmP(q, 3, 0.5) - 0.5) * 2.0 * amp;
      q *= 2.03;
      amp *= 0.6;
    }
    return pow(clamp(1.0 - v * 0.5, 0.0, 1.0), max(P3, 0.3));
}
`,109:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_warp(uv * P0 + u_time * 0.05, P1, 1.0);
    float v = k_fbmP(q, int(P3), 0.5);
    return clamp((v - 0.5) * max(P2, 0.1) + 0.5, 0.0, 1.0);
}
`,110:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    float t = u_time * P1;
    float v = sin(q.x * PI2 + t)
            + sin((q.y + q.x * 0.5) * PI2 + t * 1.31)
            + sin(length(q) * PI2 * 1.5 - t * 0.87)
            + sin(sqrt(length(q) + 0.5) * PI2 * 2.0 + t * 0.53);
    v = clamp(v * 0.25 + 0.5, 0.0, 1.0);
    return pow(v, max(P2, 0.2));
}
`,111:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    float a = k_fbmP(q, 3, 0.5);
    float b = k_fbmP(q * 2.7 + 11.0, 3, 0.5);
    float c = k_fbmP(q * 5.3 + 23.0, 3, 0.5);
    float v = abs((a + b * 0.6) - c * 0.9);
    return clamp((v - P1) * max(P2, 0.5) + 0.5, 0.0, 1.0);
}
`,112:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_warp(uv * P0, P1, 1.0);
    return k_fbmP(q, int(P2), 0.5);
}
`,199:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(uv - 0.5, P2) + 0.5;
    vec2 s = q * vec2(P0 * 0.35, P0 * 3.2);
    float v = k_fbmP(k_warp(s, P1, 1.0), 4, 0.5);
    return clamp((v - 0.5) * max(P3, 0.2) * 2.2 + 0.5, 0.0, 1.0);
}
`,200:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    q.y -= u_time * P3 * 0.25;
    float r = k_ridged(k_warp(q, P1, 1.0), int(P2), 0.5);
    return pow(clamp(r, 0.0, 1.0), 1.4);
}
`,201:`float evalType(vec2 p, vec2 uv){
    vec2 q = vec2(uv.x, uv.y * 0.75) * P0;
    float v1 = k_fbmS(q + vec2(0.0, u_time * P2 * 0.12), int(P1), 0.5);
    float v2 = k_fbmS(q * 1.9 + vec2(u_time * P2 * 0.17, 7.3), 3, 0.5);
    float v = v1 * 0.65 + v2 * 0.35;
    return clamp((v * 0.5 + 0.5 - 0.38) * max(P3, 0.2) * 2.4, 0.0, 1.0);
}
`,215:`float evalType(vec2 p, vec2 uv){
    vec2 q = vec2(uv.x * P0, uv.y * P0 / max(P1 * 4.0, 0.5));
    float s = k_vnoise(q) * 0.6 + k_vnoise(q * 3.7) * 0.25 + k_vnoise(q * 11.0) * 0.15;
    float scr = smoothstep(0.97 - P3 * 0.25, 1.0, k_vnoise(q * 0.4 + 9.1));
    float v = 0.5 + (s - 0.5) * P2 * 2.0 + scr * 0.35;
    return clamp(v, 0.0, 1.0);
}
`,216:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0 * vec2(1.0, max(1.0 - P1, 0.05));
    float f = k_vnoise(q) * 0.6 + k_vnoise(q * 2.6 + 3.1) * 0.3 + k_hash1(floor(uv * 300.0)) * 0.1;
    float blotch = k_fbmP(uv * 3.5, 4, 0.5);
    float v = P3 + (f - 0.5) * 0.5 + (blotch - 0.5) * P2 * 0.6;
    return clamp(v, 0.0, 1.0);
}
`,217:`float evalType(vec2 p, vec2 uv){
    // P0 = 墨团数（原实现循环固定 6 个、从不读 P0）；改为按数量缩放采样域：
    // 默认 7 → 缩放 1.0（原观感不变），调大墨团更密更小，调小更疏更大。
    float sp = sqrt(max(P0, 1.0) / 7.0);
    vec2 q = uv * sp;
    float acc = 0.0;
    for(int i = 0; i < 6; i++){
      float fi = float(i);
      vec2 cp = vec2(k_hash1(vec2(fi, 1.3)), k_hash1(vec2(fi, 7.7)));
      float rr = 0.06 + k_hash1(vec2(fi, 3.9)) * 0.13;
      vec2 w = (vec2(k_fbmP(q * 4.0 + fi, 3, 0.5), k_fbmP(q * 4.0 + fi + 5.0, 3, 0.5)) - 0.5) * P1;
      float d = length(q - cp - w * 0.4);
      acc += smoothstep(rr + P1 * 0.18, rr * 0.4, d);
    }
    acc = clamp(acc, 0.0, 1.0);
    float fl = step(1.0 - P3 * 0.35, k_hash1(floor(uv * 190.0) + 2.2));
    return pow(acc, max(P2, 0.2)) * (1.0 - fl * 0.6);
  }`,231:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * max(P0, 8.0);
    float g1 = k_hash1(floor(q) + 0.7);
    float g2 = k_hash1(floor(q * 0.5) + 13.1);
    float grain = mix(g1, g2, clamp(P2, 0.0, 1.0));
    float modu = 0.45 + 0.55 * k_fbmP(uv * max(P3, 0.5), 3, 0.5);
    return clamp(grain * modu * P1 * 1.8, 0.0, 1.0);
}
`,232:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * max(P0, 2.0);
    vec3 vr = k_voro2(q, max(P3, 0.2));
    float v = mix(clamp(vr.x, 0.0, 1.0), clamp(vr.y - vr.x, 0.0, 1.0), clamp(P2, 0.0, 1.0));
    return clamp(pow(v, max(P1, 0.25)), 0.0, 1.0);
}
`,233:`float evalType(vec2 p, vec2 uv){
    float f = k_fbmV(uv * max(P0, 1.0), 4, 0.55);
    float sc = step(1.0 - P1, k_hash1(floor(uv * max(P2, 40.0)) + 5.1));
    return clamp((f * 0.5 + 0.5) * P3 + sc * 0.7, 0.0, 1.0);
}
`};export{e as default};