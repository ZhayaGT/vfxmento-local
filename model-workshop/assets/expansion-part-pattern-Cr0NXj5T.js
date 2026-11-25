var e={14:`float evalType(vec2 p, vec2 uv){
         // Stripes: 数量P0 角度P1 柔和P2
    vec2 q = k_rot2(uv - 0.5, P1);
    float v = 0.5 + 0.5 * sin(q.y * P0 * PI2);
    return k_sstepW(0.5, P2, v);
  
}
`,15:`float evalType(vec2 p, vec2 uv){
         // Checker: 数量P0 柔和P1
    vec2 q = uv * P0;
    float hard = mod(floor(q.x) + floor(q.y), 2.0);
    float sm = 0.5 + 0.5 * sin(3.14159265 * (q.x + q.y));
    return mix(hard, sm, P1);
  
}
`,16:`float evalType(vec2 p, vec2 uv){
         // Dots: 数量P0 半径P1 羽化P2
    vec2 q = uv * P0;
    vec2 f = fract(q) - 0.5;
    float d = length(f) - P1 * 0.5;
    return 1.0 - smoothstep(-P2, P2, d);
  
}
`,17:`float evalType(vec2 p, vec2 uv){
         // Grid: 数量P0 线宽P1(全宽·画面单位) 柔和P2
    vec2 q = uv * P0;
    vec2 f = abs(fract(q) - 0.5);
    float d = (0.5 - max(f.x, f.y)) / P0;
    return 1.0 - smoothstep(P1 * 0.5 - P2, P1 * 0.5 + P2, d);
  
}
`,18:`float evalType(vec2 p, vec2 uv){
         // HexGrid: 数量P0 缝宽P1(全宽·画面单位) 柔和P2
    float n = max(P0, 1.0);          // 除零保护（参数下限本就是 2，顺手加 max 更稳）
    vec2 q = uv * n;
    vec2 cell = k_hexCell(q);
    float d = k_hexDist(cell) / n;
    float edge = 0.5 / n - P1 * 0.5;
    return 1.0 - smoothstep(edge - P2, edge + P2, d);
  }`,19:`float evalType(vec2 p, vec2 uv){
         // Waves: 频率P0 振幅P1 速度P2 线宽P3
    float y = uv.y - 0.5 + P1 * 0.5 * sin(uv.x * P0 * PI2 + u_time * P2 * PI2);
    return 1.0 - smoothstep(P3, P3 + 0.012, abs(y));
  
}
`,20:`float evalType(vec2 p, vec2 uv){
         // Zigzag: 频率P0 振幅P1 线宽P2 速度P3
    float x = uv.x * P0 + u_time * P3;
    float tri = abs(fract(x) - 0.5) * 2.0 - 0.5;
    float y = uv.y - 0.5 + tri * P1;
    return 1.0 - smoothstep(P2, P2 + 0.012, abs(y));
  
}
`,62:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * vec2(P0, P1);
    q.x += mod(floor(q.y), 2.0) * P3;
    vec2 f = abs(fract(q) - 0.5);
    float d = (0.5 - max(f.x, f.y)) / max(P0, 1.0);
    float sw = clamp(P2, 0.004, 0.5) * 0.5 / max(P0, 1.0);
    return 1.0 - smoothstep(sw - 0.002, sw + 0.002, d);
}
`,63:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    float row = floor(q.y);
    float fy = fract(q.y);
    float zig = (mod(row, 2.0) < 0.5) ? fy : 1.0 - fy;   // 相邻行镜像 -> 人字
    float v = fract(q.x * 0.5 * max(P1, 0.2) + zig * 0.5);
    float sw = clamp(P2, 0.02, 0.5) * 0.5;
    return 1.0 - smoothstep(sw - 0.01, sw + 0.01, abs(v - 0.5));
}
`,64:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0 * 0.5;
    vec2 blk = floor(q);
    vec2 lf = fract(q);
    float dir = mod(blk.x + blk.y, 2.0);
    float band = (dir < 0.5) ? lf.x : lf.y;
    float s = abs(fract(band * max(P1, 1.0)) - 0.5) * 2.0;
    float w = clamp(P2, 0.05, 0.95);
    float inner = 1.0 - smoothstep(w - 0.04, w + 0.04, s);
    float edge = min(min(lf.x, 1.0 - lf.x), min(lf.y, 1.0 - lf.y));
    return clamp(inner * smoothstep(0.0, 0.03, edge), 0.0, 1.0);
}
`,65:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q * 0.5);
    vec2 lf = fract(q * 0.5) - 0.5;
    float idx = mod(ci.x + ci.y * 3.0, 4.0);
    float a = idx * PI * 0.5 * P2;
    vec2 r = k_rot2(lf, a);
    float d = (0.5 - max(abs(r.x), abs(r.y))) / max(P0, 1.0);
    float sw = clamp(P1, 0.004, 0.5) * 0.5 / max(P0, 1.0);
    return 1.0 - smoothstep(sw - 0.002, sw + 0.002, d);
}
`,66:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    q.x += mod(floor(q.y), 2.0) * P3;
    vec2 c = fract(q);
    float rr = length(c - vec2(0.5, 0.0));
    float d = max(rr - P1, -c.y);
    float inner = k_fillD(d, 0.004);
    float edge = 1.0 - smoothstep(max(P2, 0.002), max(P2, 0.002) * 1.8, abs(rr - P1));
    return clamp(inner * (1.0 - edge * 0.9), 0.0, 1.0);
}
`,67:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * vec2(P0, P0);
    q.y += mod(floor(q.x), 2.0) * P2;
    vec2 c = fract(q) - vec2(0.0, 0.5);
    vec2 a = vec2(-0.36, 0.42), b = vec2(0.0, -0.12), e = vec2(0.36, 0.42);
    float d = min(k_sdSeg(c, a, b), k_sdSeg(c, b, e)) - P1;
    return k_fillD(d, 0.006);
}
`,68:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    q.x += mod(floor(q.y), 2.0) * P3;
    vec2 c = fract(q) - 0.5;
    float d = abs(length(c) - P1) - P2;
    return k_fillD(d, 0.004);
}
`,69:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 c = fract(q) - 0.5;
    float over = mod(floor(q.x) + floor(q.y), 2.0);
    float w = max(P1, 0.01) * 0.5;
    float hx = 1.0 - smoothstep(w, w + 0.006, abs(c.y));
    float vy = 1.0 - smoothstep(w, w + 0.006, abs(c.x));
    float a = (over < 0.5) ? hx : vy;
    float b = (over < 0.5) ? vy : hx;
    return clamp(a * (1.0 - b * 0.85) + a * 0.12, 0.0, 1.0);
}
`,70:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    float sel = step(0.5, k_hash1(ci));
    vec2 c1 = mix(vec2(-0.5, -0.5), vec2(0.5, -0.5), sel);
    vec2 c2 = mix(vec2(0.5, 0.5), vec2(-0.5, 0.5), sel);
    float d = min(abs(length(c - c1) - 0.5), abs(length(c - c2) - 0.5));
    return k_strokeD(d, P1, P2);
}
`,71:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * vec2(P0, P0 * 0.866);
    vec2 c = fract(q);
    float e = min(min(c.x, 1.0 - c.x), min(c.y, 1.0 - c.y));
    float diag = (mod(floor(q.x) + floor(q.y), 2.0) < 0.5) ? abs(c.x - c.y) : abs(c.x + c.y - 1.0);
    float d = min(e, diag * 0.7071) / max(P0, 1.0);
    float sw = clamp(P1, 0.004, 0.5) * 0.5 / max(P0, 1.0);
    float fw = max(P2 / max(P0, 1.0), 0.0004);
    return 1.0 - smoothstep(sw - fw, sw + fw, d);
}
`,72:`float evalType(vec2 p, vec2 uv){
    vec2 q = abs(fract(uv * P0) - 0.5);
    float d = (q.x + q.y) / max(P0, 1.0);
    float sw = clamp(P1, 0.004, 0.5) * 0.5 / max(P0, 1.0);
    float fw = max(P2 / max(P0, 1.0), 0.0004);
    return 1.0 - smoothstep(sw - fw, sw + fw, d);
}
`,73:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * vec2(P0, P1);
    q.x += mod(floor(q.y), 2.0) * 0.5;
    vec2 c = fract(q);
    float rect = k_sdBox(vec2(c.x - 0.5, c.y - 0.75), vec2(0.47, 0.25));
    float cap = length(vec2(c.x - 0.5, c.y - 0.5)) - 0.47;
    float d = (min(rect, cap) - clamp(P2, 0.004, 0.1)) / max(min(P0, P1), 1.0);
    return k_fillD(d, 0.003);
}
`,74:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec3 vr = k_voro2(q, P2);
    float d = (vr.y - vr.x) / max(P0, 1.0);
    return 1.0 - smoothstep(P1 * 0.5 - 0.002, P1 * 0.5 + 0.002, d);
}
`,75:`float evalType(vec2 p, vec2 uv){
    float v = 0.0;
    float n = max(floor(P0), 1.0);
    for(int i = 0; i < 6; i++){
      if(float(i) >= n) break;
      vec2 q = k_rot2(uv - 0.5, PI * 0.25 + float(i) * PI * 0.5 / n);
      float s = abs(fract(q.y * P1) - 0.5) * 2.0;
      v = max(v, smoothstep(1.0 - min(P2, 0.99), 1.0, s));
    }
    return v;
}
`,76:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(uv - 0.5, P2) * P0;
    vec2 c = fract(q) - 0.5;
    float src = clamp(1.0 - length(p) / max(P3, 0.01), 0.0, 1.0);
    float r = P1 * sqrt(src);
    return k_fillD(length(c) - r, 0.006);
}
`,77:`float evalType(vec2 p, vec2 uv){
    float w = P1 / max(P0, 1.0) * 0.5;
    float v = 0.0;
    for(int i = 0; i < 3; i++){
      vec2 r = k_rot2(uv * P0, float(i) * PI / 6.0);
      vec2 c = abs(fract(r) - 0.5);
      float dSq  = (0.5 - max(c.x, c.y)) / max(P0, 1.0);
      float dDia = (0.5 - (c.x + c.y)) / max(P0, 1.0);
      v = max(v, 1.0 - smoothstep(w - 0.002, w + 0.002, dSq));
      v = max(v, 1.0 - smoothstep(w - 0.002, w + 0.002, dDia));
    }
    return v;
}
`,78:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    float h1 = step(0.5, k_hash1(ci));
    float h2 = step(0.5, k_hash1(ci + 31.7));
    vec2 c1 = mix(vec2(-0.5, -0.5), vec2(0.5, -0.5), h1);
    vec2 c2 = mix(vec2(0.5, 0.5), vec2(-0.5, 0.5), h1);
    float w = max(P1, 0.01) * 0.5;
    float d1 = abs(length(c - c1) - 0.5) - w;
    float d2 = abs(length(c - c2) - 0.5) - w;
    float A = k_fillD((h2 > 0.5) ? d1 : d2, 0.004);
    float B = k_fillD((h2 > 0.5) ? d2 : d1, 0.004);
    return clamp(max(A, B * (1.0 - A * 0.92)), 0.0, 1.0);
}
`,79:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q);
    float w = clamp(P1, 0.02, 0.48) * 0.5;
    float soft = max(w * 0.5, 0.006);
    vec2 dc = abs(c - 0.5);
    float horiz = 1.0 - smoothstep(w, w + soft, dc.y);
    float vert  = 1.0 - smoothstep(w, w + soft, dc.x);
    float alt = step(0.5, k_hash1(ci));
    float line = mix(horiz, vert, alt);
    line = max(line, mix(vert, horiz, alt) * step(1.0 - P2, k_hash1(ci + 4.7)));
    float node = k_fillD(max(dc.x, dc.y) - w * 1.8, soft)
               * step(1.0 - P2 * 0.7, k_hash1(ci + 9.1));
    return clamp(max(line, node), 0.0, 1.0);
}
`,80:`float evalType(vec2 p, vec2 uv){
    float v = 0.0;
    float n = floor(max(P0, 6.0));
    for(int i = 0; i < 64; i++){
      if(float(i) >= n) break;
      float fi = float(i) + 0.5;
      float r = sqrt(fi / n) * P1;
      float a = fi * 2.399963;
      vec2 c = vec2(cos(a), sin(a)) * r;
      v = max(v, k_fillD(length(p - c) - P2, 0.004));
    }
    return v;
}
`,81:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 c = fract(q);
    float e = min(min(c.x, 1.0 - c.x), min(c.y, 1.0 - c.y));
    float k_warp = (k_fbmP(q * P2, 3, 0.5) - 0.5) * P3;
    float d = (e + k_warp) / max(P0, 1.0);
    float sw = clamp(P1, 0.004, 0.5) * 0.5 / max(P0, 1.0);
    return 1.0 - smoothstep(sw - 0.002, sw + 0.002, d);
}
`,82:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    q.x += mod(floor(q.y), 2.0) * P2;
    vec2 c = fract(q) - 0.5;
    float dl = length(c);
    float dh = k_hexDist(c * 1.1547);
    float d = mix(dl, dh, P3) - P1;
    return k_fillD(d, 0.006);
}
`,83:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(max(P1, 4.0));
    float seg = PI2 / n;
    float ai = floor(a / seg + 0.5) * seg;
    float idx = floor(a / seg + 0.5);
    float r0 = P0 * 0.6;                 // ← 半径映射回 P 坐标可见范围
    float arc = (a - ai) * r0;
    vec2 lc = vec2(arc, r - r0);
    float seg2 = seg * r0 * 0.5;
    float h1 = k_hash1(vec2(idx, 1.3)) - 0.5;
    float h2 = k_hash1(vec2(idx, 5.9)) - 0.5;
    float h3 = k_hash1(vec2(idx, 9.1)) - 0.5;
    float s1 = k_sdSeg(lc, vec2(-seg2 * 0.75, h1 * P2), vec2(seg2 * 0.75, h1 * P2));
    float s2 = k_sdSeg(lc, vec2(h2 * seg2, -P2 * 0.9), vec2(h2 * seg2, P2 * 0.9));
    float s3 = k_sdSeg(lc, vec2(-seg2 * 0.6, h3 * P2 * 0.7), vec2(seg2 * 0.6, -h3 * P2 * 0.7));
    float d = min(min(s1, s2), s3) - P3;
    return k_fillD(d, 0.004);
  }`,84:`float evalType(vec2 p, vec2 uv){
    float v = 0.0;
    for(int i = 0; i < 3; i++){
      vec2 q = k_rot2(uv - 0.5, float(i) * PI / 3.0);
      float s = abs(fract(q.y * P0) - 0.5) * 2.0;
      v = max(v, smoothstep(1.0 - min(P1, 0.99), 1.0, s));
    }
    return v;
}
`,85:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    q.x += mod(floor(q.y), 2.0) * P3;
    vec2 c = fract(q) - 0.5;
    float d = length(c) - P1;
    float hole = k_fillD(d, 0.004);
    float bevel = 1.0 - smoothstep(0.0, max(P2, 0.002), abs(d));
    return clamp(hole * (1.0 - bevel * 0.75), 0.0, 1.0);
}
`,86:`float evalType(vec2 p, vec2 uv){
    vec2 q = vec2(uv.x * P3, uv.y * P0);
    q.x += sin(q.y * 1.1) * P2;
    vec2 c = fract(q) - 0.5;
    float d = length(vec2(c.x * 0.7, c.y)) - P1;
    return k_fillD(d, 0.006);
}
`,191:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(uv - 0.5, P1) + 0.5;
    float g1 = 0.5 + 0.5 * sin(uv.x * P0 * PI2);
    float g2 = 0.5 + 0.5 * sin(q.x * P0 * (1.0 + P2) * PI2);
    return clamp(pow(max(g1 * g2 * 4.0 - 0.15, 0.0), max(P3, 0.2)) * 1.05, 0.0, 1.0);
}
`,192:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float r = length(c);
    float w = (k_fbmP(uv * P0, 3, 0.5) - 0.5) * P1;
    float v = fract((r + w) * P2);
    return pow(clamp(abs(v * 2.0 - 1.0), 0.0, 1.0), max(1.0 - P3 * 0.95, 0.05))
         * k_sstepI(0.47, 0.52, r);
}
`,193:`float evalType(vec2 p, vec2 uv){
    vec2 g = uv * vec2(P0, max(P0 * 0.85, 1.0));
    vec2 id = floor(g), f = fract(g);
    float yo = sin(id.x * 0.7 + u_time * P3 * 2.0) * P1;
    float d = length(f - 0.5 - vec2(0.0, yo * 0.3));
    return k_fillD(d - P2 * 0.5, 0.02);
}
`,194:`float evalType(vec2 p, vec2 uv){
    float tri = abs(fract(uv.x * P0) - 0.5) * 2.0;
    float v = fract((uv.y + (tri - 0.5) * P1) * P2);
    return 1.0 - k_sstepW(0.5, P3, abs(v * 2.0 - 1.0));
}
`,207:`float evalType(vec2 p, vec2 uv){
    float n = max(P0, 2.0);
    vec2 g = uv * vec2(n, n * 0.866);
    g.x += mod(floor(g.y), 2.0) * 0.5 * P3;
    vec2 f = fract(g) - 0.5;
    f.x = abs(f.x) * 1.1547;
    float d = max(abs(f.y) * 0.866 + f.x * 0.5 - 0.433, f.x - 0.5) * 0.9;
    d += (k_fbmP(g * 0.6, 3, 0.5) - 0.5) * P2 * 0.3;
    return 1.0 - k_sstepW(P1 * 0.5, 0.03, abs(d));
}
`,208:`float evalType(vec2 p, vec2 uv){
    float n = max(P0, 4.0);
    vec2 g = uv * n;
    vec2 id = floor(g), f = fract(g) - 0.5;
    float lum = k_fbmP(id * 0.23 + 4.7, 4, 0.5);
    lum = mix(lum, 1.0 - length(uv - vec2(P1, 0.5)) * 1.4, P2);
    float rad = clamp(sqrt(max(lum, 0.0)), 0.0, 1.0) * 0.45;
    return k_fillD(length(f) - rad, P3);
}
`,209:`float evalType(vec2 p, vec2 uv){
    float n = max(P0, 3.0);
    vec2 g = uv * n;
    // P3 = 错行幅度（原实现写死 0.5，拨滑杆无反应）；默认 1 → 0.5，保持原观感
    g.y += mod(floor(g.x), 2.0) * 0.5 * clamp(P3, 0.0, 1.0);
    vec2 f = fract(g) - 0.5;
    vec2 c1 = f - vec2(-0.25, 0.0), c2 = f - vec2(0.25, 0.0);
    float d = min(abs(length(c1) - P1), abs(length(c2) - P1));
    return k_strokeD(d, P2 * 0.5, 0.02);
  }`,210:`float evalType(vec2 p, vec2 uv){
    float n = max(P0, 2.0);
    vec2 g = vec2(uv.x * n, uv.y * P1 + u_time * P2 * P1);
    vec2 id = floor(g), f = fract(g);
    float tri = abs(abs(f.x - 0.5) * 2.0 - 1.0);
    float body = max(tri - 0.5, abs(f.y - 0.5) - P3 * 0.35);
    return k_fillD(body * 0.5, 0.03);
}
`,223:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float a = atan(c.y, c.x) / PI2 + 0.5;
    float r = length(c) * 2.0;
    float n = max(P0, 3.0);
    float s1 = 0.5 + 0.5 * cos(a * n * PI2);
    float s2 = 0.5 + 0.5 * cos(a * (n * (1.0 + P1)) * PI2);
    float rays = pow(clamp(s1 * mix(1.0, s2, 0.55), 0.0, 1.0), max(P3, 0.3));
    float fade = 1.0 - smoothstep(P2 * 0.35, max(P2, 0.05), r);
    float core = 1.0 - smoothstep(0.0, 0.14, r);
    return clamp(rays * fade + core * 0.95, 0.0, 1.0);
}
`,224:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float a = atan(c.y, c.x);
    float r = length(c);
    float teeth = max(floor(P0), 4.0);
    float ph = fract(a / PI2 * teeth + 0.5);
    float prof = pow(0.5 + 0.5 * cos(ph * PI2), max(P3, 0.3));
    float rOut = P1 * (0.80 + 0.20 * prof);
    float body = k_fillD(r - rOut, 0.008);
    float bore = k_fillD(r - P2, 0.008);
    return clamp(body - bore, 0.0, 1.0);
}
`,225:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * max(P0, 1.0);
    float h = k_fbmP(k_warp(q, P2, 0.6), 4, 0.5);
    float d = abs(fract(h * P1) - 0.5) * 2.0;
    return clamp(1.0 - smoothstep(0.0, max(P3, 0.01), d), 0.0, 1.0);
}
`,226:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * max(P0, 2.0);
    q += vec2(k_fbmP(q * 0.5, 2, 0.5), k_fbmP(q * 0.5 + 7.7, 2, 0.5)) * P2 * 2.0;
    vec3 vr = k_voro2(q, 0.55);
    float e = vr.y - vr.x;
    float grout = 1.0 - smoothstep(0.0, max(P1, 0.02), e);
    float tone = mix(0.35, 1.0, k_hash1(floor(q) + 0.31));
    return clamp(grout + (1.0 - grout) * tone * P3, 0.0, 1.0);
}
`,278:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float r = length(p);
    float m = floor(max(P0, 3.0));
    float seg = PI2 / m;
    // 折进 1/m 楔形 → 天然镜像对称
    float af = abs(mod(a + seg * 0.5, seg) - seg * 0.5);
    vec2 q = vec2(cos(af), sin(af)) * r;
    q = k_rot2(q, P2) * max(P1, 0.2);
    float v = k_fbmP(q + vec2(3.1, 1.7), 4, 0.5);
    v = clamp((v - 0.5) * max(P3, 0.2) + 0.5, 0.0, 1.0);
    return v;
}
`,279:`float evalType(vec2 p, vec2 uv){
    float dens = max(P0, 2.0);
    vec2 q = p * dens;
    vec3 vr = k_voro2(q, 0.92);
    float edge = vr.y - vr.x;                      // 到细胞边界的近似距离
    float w = max(P1, 0.005);
    float lead = 1.0 - smoothstep(w, w * (1.0 + max(P3, 0.2) * 1.4), edge);
    float glass = 1.0 - lead;                      // 铅条压黑、玻璃留白
    float tex = 0.72 + 0.28 * k_vnoise(q * 2.4 + vec2(1.3, 4.7));
    return clamp(glass * mix(1.0, tex, clamp(P2, 0.0, 1.0)), 0.0, 1.0);
}
`,280:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, P3) * max(P0, 0.3);
    vec2 wp = k_warp(q * 1.2, clamp(P1, 0.0, 1.0) * 0.6, 1.0);
    float n = k_fbmP(wp + vec2(2.3, 5.1), 4, 0.5);
    float c = clamp(P2, 0.02, 0.6);
    float t = smoothstep(0.5 - c, 0.5 + c, n);
    float lv = floor(max(P4, 2.0));
    float band = floor(t * lv) / max(lv - 1.0, 1.0);
    // P2 = 边缘硬度：原实现量化后只剩硬阶跃，软化区间被整个吃掉（参数无响应）。
    // 量化结果与原软值按硬度混合 ⇒ P2 越大越柔，P2→0.02 基本回到纯量化。
    return clamp(mix(band, t, clamp(P2, 0.0, 0.6) * 1.1), 0.0, 1.0);
  }`,281:`float evalType(vec2 p, vec2 uv){
    float cells = floor(max(P0, 4.0));
    vec2 q = (p * 0.5 + 0.5) * cells;
    ivec2 c = ivec2(floor(q));
    // 位与为 0 的格点集合 = 离散版谢尔宾斯基三角（帕斯卡三角 mod 2）
    float m = float(c.x & c.y);
    float v = (m < 0.5) ? 1.0 : 0.0;
    if(P2 > 0.01){
      v = max(v, P2 * 0.5 * k_vnoise(q * 2.6 + vec2(0.7, 2.1)));
    }
    float rr = max(P1, 0.3);
    return clamp(v * (1.0 - smoothstep(rr - 0.06, rr, length(p))), 0.0, 1.0);
}
`,282:`float evalType(vec2 p, vec2 uv){
    float dens = max(P0, 3.0);
    vec2 q = p * dens * 0.5 + 0.5;
    vec2 id = floor(q);
    vec2 f = fract(q) - 0.5;
    float v = 0.0;
    for(int y = -1; y <= 1; y++)
    for(int x = -1; x <= 1; x++){
      vec2 g = vec2(float(x), float(y));
      vec2 rr = k_hash2(id + g);
      if(rr.x > P2) continue;                        // 出现概率：rr.x ≤ P2 的格子才有碎块
      vec2 c = g + (rr - 0.5) * 0.62;
      float sz = max(P1, 0.02) * (0.55 + 0.75 * k_hash1(rr * 4.3 + 1.1));
      vec2 d = k_rot2(f - c, rr.y * PI);
      float dd = k_ngonDist(d, 3.0 + floor(k_hash1(rr * 7.7 + 2.3) * 4.0), sz);
      v = max(v, k_fillD(dd, max(P3, 0.002)));
      if(P4 > 0.002){
        v = max(v, k_strokeD(dd, max(P4, 0.002), 0.004) * 0.9);
      }
    }
    return clamp(v, 0.0, 1.0);
}
`,293:`float evalType(vec2 p, vec2 uv){
    // 苏格兰格纹：两组正交条纹叠加，细条贴在主条两侧，交叠处按「交织对比」加强。
    // 注意：GLSL 不允许嵌套函数定义，所以 x / y 两组条纹必须展开各写一遍。
    float n = floor(max(P0, 2.0));
    float wa = clamp(P1, 0.03, 0.48);
    float wb = clamp(P2, 0.005, 0.22);
    float m  = floor(max(P3, 1.0));
    vec2 t = p * n;
    float ax = abs(fract(t.x) - 0.5);
    float ay = abs(fract(t.y) - 0.5);
    float hx = 1.0 - smoothstep(wa * 0.5, wa * 0.5 + 0.02, ax);
    float hy = 1.0 - smoothstep(wa * 0.5, wa * 0.5 + 0.02, ay);
    for(int i = 0; i < 4; i++){
      if(float(i) >= m) break;
      float off = wa * 0.5 + wb * 0.5 + float(i) * (wb * 1.35);
      hx = max(hx, (1.0 - smoothstep(wb * 0.5, wb * 0.5 + 0.012, abs(ax - off))) * 0.82);
      hy = max(hy, (1.0 - smoothstep(wb * 0.5, wb * 0.5 + 0.012, abs(ay - off))) * 0.82);
    }
    // 交织：亮线取并集，交叠处按对比加强
    float v = max(hx, hy);
    v = mix(v, v * 0.62 + min(hx, hy) * 0.55, clamp(P4, 0.0, 1.0));
    return clamp(v, 0.0, 1.0);
}
`,294:`float evalType(vec2 p, vec2 uv){
    // 青海波（日本传统鱼鳞纹）：交错半圆格，每格圆心在格子下边中点，
    // 只保留上半圆 → 一圈圈同心弧叠加成鱼鳞。
    float n = floor(max(P0, 3.0));
    vec2 gp = p * (n * 0.5);
    gp.x += mod(floor(gp.y + 0.5) + 1.0, 2.0) * clamp(P4, 0.0, 0.5);
    vec2 lc = fract(gp + 0.5) - 0.5;
    vec2 rel = vec2(lc.x, lc.y - 0.5);          // 圆心 → 格子下边中点
    float rr = length(rel);
    float rings = floor(max(P1, 1.0));
    float t = rr * rings;
    float dl = abs(fract(t) - 0.5) / rings;     // 到最近弧线的径向距离
    // 线宽按 p 单位给：gp = p*(n*0.5)，即局部空间相对 p 放大 n/2 倍
    float w = min(max(P2, 0.0015) * (n * 0.5), 0.30);
    float v = 1.0 - smoothstep(w, w * (1.0 + max(P3, 0.2) * 1.6), dl);
    v *= smoothstep(0.46, 0.40, -rel.y);        // 只保留上半圆
    return clamp(v, 0.0, 1.0);
}
`,295:`float evalType(vec2 p, vec2 uv){
    // 迷宫平面图：格线按「边自身」的随机值决定留/去。
    // 关键：右边界用右邻居的 id、上边界用上邻居的 id 取随机，
    // 否则同一条边被两格各画一次会互相打架（也无法平铺）。
    float n = floor(max(P0, 3.0));
    vec2 g = p * n;
    vec2 id = floor(g);
    vec2 lc = fract(g) - 0.5;
    // 线宽按 p 单位给：lc 相对 p 被放大 n 倍（lc = fract(g)-0.5，g = p*n）
    float w = min(max(P2, 0.0015) * n, 0.30);
    float soft = max(P3, 0.2) * w * 1.4;
    float keep = clamp(P1, 0.0, 0.95);
    float see = max(P4, 0.0);
    float sx = k_hash1(vec2(see * 13.7 + 1.3, see * 5.1 + 9.7));
    float sy = k_hash1(vec2(see * 7.9 + 4.1, see * 2.3 + 3.3));
    float eL = k_strokeD(abs(lc.x + 0.5), w, soft);
    float eR = k_strokeD(abs(lc.x - 0.5), w, soft);
    float eT = k_strokeD(abs(lc.y + 0.5), w, soft);
    float eB = k_strokeD(abs(lc.y - 0.5), w, soft);
    float kL = step(keep, k_hash1(id + vec2(sx, sy)));
    float kR = step(keep, k_hash1(id + vec2(1.0 + sx, sy)));
    float kT = step(keep, k_hash1(id + vec2(sx * 1.7, sy * 1.3)));
    float kB = step(keep, k_hash1(id + vec2(sx * 1.7, 1.0 + sy * 1.3)));
    float v = max(max(eL * kL, eR * kR), max(eT * kT, eB * kB));
    return clamp(v, 0.0, 1.0);
}
`,296:`float evalType(vec2 p, vec2 uv){
    // 扭索底纹（钞票 / 证书 / 护照）：两组正弦细线互相被对方调制相位，
    // 形成编织状的精细网格。距离用 |sin(phase)| 对空间频率归一化近似。
    float kx = max(P0, 1.0);
    float ky = max(P1, 1.0);
    float amp = max(P2, 0.0);
    float fr = max(P3, 0.5);
    float w = max(P4, 0.0012);
    float wf = fr * PI;
    float px = p.x * wf + amp * sin(p.y * kx);
    float py = p.y * wf + amp * sin(p.x * ky);
    float dx = abs(sin(px)) / wf;
    float dy = abs(sin(py)) / wf;
    float lx = 1.0 - smoothstep(w, w * 2.0, dx);
    float ly = 1.0 - smoothstep(w, w * 2.0, dy);
    float v = max(lx, ly) * 0.92 + min(lx, ly) * 0.20;
    float rad = length(p);
    v *= 1.0 - smoothstep(0.86, 1.02, rad);
    return clamp(v, 0.0, 1.0);
}
`};export{e as default};