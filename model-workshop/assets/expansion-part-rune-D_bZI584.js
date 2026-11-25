var e={255:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float n = floor(max(P1, 1.0));
    float gap = max(P2, 0.02);
    float w = max(P3, 0.0015);
    float R = max(P0, 0.05) * 0.5;        // ← 半径映射回 P 坐标可见范围
    float v = 0.0;
    for(int i = 0; i < 6; i++){
      if(float(i) >= n) break;
      float ri = R - float(i) * gap;
      if(ri <= 0.03) break;
      v = max(v, 1.0 - smoothstep(w, w * 2.2, abs(r - ri)));
      // 最外环做双线（法阵典型的「双圈」描边）
      if(i == 0){
        v = max(v, 1.0 - smoothstep(w * 0.8, w * 1.8,
                      abs(r - (ri - max(w * 4.5, 0.022)))));
      }
    }
    return clamp(v, 0.0, 1.0);
  }`,256:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(max(P1, 6.0));
    float seg = PI2 / n;
    float k = floor(a / seg + 0.5);
    float ac = k * seg;
    float rr = max(P0, 0.08) * 0.45;     // ← 半径映射回 P 坐标可见范围（刻度向外伸，故比字环收得更紧）
    float w = max(P3, 0.0015);
    float mk = fract(k / max(P4, 1.0));
    float longT = 1.0 - step(0.001, mk);
    float len = max(P2, 0.01) * mix(0.48, 1.0, longT);
    float ang = (a - ac) * rr;
    float rad = r - rr;
    float d = length(vec2(max(abs(ang) - w, 0.0),
                          max(abs(rad - len * 0.5) - len * 0.5, 0.0)));
    return clamp(1.0 - smoothstep(0.0, 0.004, d - 0.0018), 0.0, 1.0);
  }`,257:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(max(P0, 3.0));
    float seg = PI2 / n;
    float k = floor(a / seg + 0.5);
    float ac = k * seg;
    float r0 = max(P1, 0.01);
    float r1 = max(P2, r0 + 0.03);
    float rmid = (r0 + r1) * 0.5;
    float halfLen = (r1 - r0) * 0.5;
    float ang = (a - ac) * max(rmid, 0.06);
    float w = max(P3, 0.0015);
    float d = length(vec2(max(abs(ang) - w, 0.0),
                          max(abs(r - rmid) - halfLen, 0.0)));
    return clamp(1.0 - smoothstep(0.0, 0.005, d - 0.002), 0.0, 1.0);
}
`,258:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(max(P0, 4.0));
    float seg = PI2 / n;
    float k = floor(a / seg + 0.5);
    float ac = k * seg;
    // 乘以 r 使线条在内外圈等宽（否则越靠外越细）
    float ang = abs(a - ac) * max(r, 0.14);
    float w = max(P1, 0.003);
    float v = 1.0 - smoothstep(w * 0.35, w, ang);
    float r0 = max(P2, 0.0);
    float r1 = max(P3, r0 + 0.05);
    v *= smoothstep(r0, r0 + 0.06, r);
    v *= 1.0 - smoothstep(r1 - 0.10, r1, r);
    return clamp(v, 0.0, 1.0);
}
`,259:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x) + P3;
    float n = floor(max(P0, 3.0));
    float seg = PI2 / n;
    float rr = max(P1, 0.05);
    float w = max(P4, 0.0018);
    // 正多边形边
    float v = k_strokeD(cos(floor(0.5 + a / seg) * seg - a) * r - rr, w, 0.003);
    // 顶点之间的弦（跨度 1 = 画回多边形本身，2 以上 = 星形连线）
    float st = floor(clamp(P2, 1.0, max(n - 1.0, 1.0)));
    for(int i = 0; i < 12; i++){
      if(float(i) >= n) break;
      float a0 = seg * float(i) + P3;
      float a1 = seg * (float(i) + st) + P3;
      vec2 A = vec2(cos(a0), sin(a0)) * rr;
      vec2 B = vec2(cos(a1), sin(a1)) * rr;
      v = max(v, k_strokeD(k_sdSeg(p, A, B), w, 0.003));
    }
    return clamp(v, 0.0, 1.0);
}
`,260:`float evalType(vec2 p, vec2 uv){
    float n = floor(max(P0, 3.0));
    float seg = PI / n;                  // 2n 个顶点，内外半径交替
    float rIn = max(P1, 0.05);
    float rOut = max(P2, rIn + 0.05);
    float w = max(P3, 0.0018);
    // 真·星形：相邻顶点（外/内交替）直连成 2n 条边
    float v = 0.0;
    for(int i = 0; i < 20; i++){
      if(float(i) >= n * 2.0) break;
      float a0 = seg * float(i) + P3;
      float a1 = seg * (float(i) + 1.0) + P3;
      float q0 = mod(float(i), 2.0);
      float q1 = mod(float(i) + 1.0, 2.0);
      vec2 A = vec2(cos(a0), sin(a0)) * mix(rIn, rOut, q0);
      vec2 B = vec2(cos(a1), sin(a1)) * mix(rIn, rOut, q1);
      v = max(v, k_strokeD(k_sdSeg(p, A, B), w, 0.003));
    }
    if(P4 > 0.02){
      v = max(v, k_strokeD(length(p) - P4, w, 0.003));
    }
    return clamp(v, 0.0, 1.0);
}
`,261:`float evalType(vec2 p, vec2 uv){
    vec2 q = abs(p);
    float r0 = max(P0, 0.06);
    float w = max(P3, 0.0018);
    // 方形环
    float v = k_strokeD(k_sdBox(p, vec2(r0)), w, 0.003);
    // 中央十字（长度按方环半径比例）
    float len = r0 * max(P1, 0.05);
    float inRange = 1.0 - smoothstep(len, len + 0.03, max(q.x, q.y));
    v = max(v, k_strokeD(min(q.x, q.y), w * max(P2, 0.15), 0.003) * inRange);
    // 四角结点
    v = max(v, 1.0 - smoothstep(w * 2.2, w * 4.6, length(q - vec2(r0))));
    return clamp(v, 0.0, 1.0);
}
`,262:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(max(P0, 4.0));
    float seg = PI2 / n;
    float k = floor(a / seg + 0.5);
    float ac = k * seg;
    float w = max(P3, 0.0015);
    float rmax = max(P2, 0.12);
    float v = 1.0 - smoothstep(w * 0.5, w, abs(a - ac) * max(r, 0.10));
    float ringN = floor(max(P1, 1.0));
    for(int i = 0; i < 10; i++){
      if(float(i) >= ringN) break;
      float ri = rmax * (float(i) + 1.0) / ringN;
      v = max(v, 1.0 - smoothstep(w * 0.4, w * 0.9, abs(r - ri)));
    }
    return clamp(v * (1.0 - smoothstep(rmax, rmax + 0.03, r)), 0.0, 1.0);
}
`,263:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x) + u_time * P4;
    float n = floor(max(P1, 4.0));
    float seg = PI2 / n;
    float ash = a + PI * 4.0;
    float k = floor(ash / seg);
    float ac = (k + 0.5) * seg;
    float rr = max(P0, 0.10) * 0.5;       // ← 半径映射回 P 坐标可见范围
    float wid = seg * rr * max(P2, 0.1) * 0.5;
    float hgt = max(P3, 0.02);
    vec2 lc = vec2((ash - ac) * rr, r - rr);
    float h1 = k_hash1(vec2(k, 2.7));
    float h2 = k_hash1(vec2(k, 5.1));
    float h3 = k_hash1(vec2(k, 8.3));
    // 方框字形 + 3 条随机笔画（方块字式的「符文」观感）
    float v = k_strokeD(k_sdBox(lc, vec2(wid, hgt)), 0.004, 0.003);
    v = max(v, k_strokeD(k_sdSeg(lc, vec2(-wid, (h1 - 0.5) * hgt * 1.2),
                             vec2(wid, (h1 - 0.5) * hgt * 1.2)), 0.005, 0.003));
    v = max(v, k_strokeD(k_sdSeg(lc, vec2((h2 - 0.5) * wid * 1.6, -hgt),
                             vec2((h2 - 0.5) * wid * 1.6, hgt)), 0.005, 0.003));
    v = max(v, k_strokeD(k_sdSeg(lc, vec2(-wid * 0.8, (h3 - 0.5) * hgt),
                             vec2(0.0, 0.0)), 0.005, 0.003));
    return clamp(v, 0.0, 1.0);
  }`,264:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x) + u_time * P4;
    float r0 = max(P1, 0.05) * 0.5;                       // ← 半径映射回 P 坐标可见范围
    float r1 = max(max(P2, 0.15) * 0.5, r0 + 0.05);
    float rmid = (r0 + r1) * 0.5;
    float band = smoothstep(r0, r0 + 0.02, r) * (1.0 - smoothstep(r1 - 0.02, r1, r));
    float cell = max(P3, 0.01);
    float arc = a * rmid;
    float ci = floor(arc / cell);
    float lc = fract(arc / cell) - 0.5;
    float bh = max(P0, 0.006);
    float bw = cell * 0.42;
    float h1 = k_hash1(vec2(ci, 1.7));
    float h2 = k_hash1(vec2(ci, 4.3));
    float on = step(0.30, k_hash1(vec2(ci, 9.7)));
    vec2 g = vec2(lc * cell, r - rmid);
    float v = k_strokeD(k_sdSeg(g, vec2(-bw, (h1 - 0.5) * bh * 2.0),
                            vec2(bw, (h1 - 0.5) * bh * 2.0)), 0.004, 0.003);
    v = max(v, k_strokeD(k_sdSeg(g, vec2((h2 - 0.5) * bw * 2.0, -bh),
                             vec2((h2 - 0.5) * bw * 2.0, bh)), 0.004, 0.003));
    v = max(v, k_strokeD(k_sdSeg(g, vec2(-bw * 0.8, -bh),
                             vec2(bw * 0.8, (h1 - 0.5) * bh)), 0.0035, 0.003));
    return clamp(v * on * band, 0.0, 1.0);
  }`,265:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x) + u_time * P4;
    float n = floor(max(P1, 4.0));
    float seg = PI2 / n;
    float k = floor(a / seg);
    float ac = (k + 0.5) * seg;
    float rr = max(P0, 0.10) * 0.5;       // ← 半径映射回 P 坐标可见范围
    vec2 lc = vec2((a - ac) * rr, r - rr);
    float cw = seg * rr * 0.5 * max(P2, 0.1);
    float ch = max(P3, 0.02);
    float hb = k_hash1(vec2(k, 3.3));
    // 3×3 点阵字符（数字滚屏式的符文）
    float v = 0.0;
    for(int iy = 0; iy < 3; iy++){
      for(int ix = 0; ix < 3; ix++){
        float bit = k_hash1(vec2(float(ix) * 7.13 + float(iy) * 3.7 + hb * 5.0, k));
        float on = step(0.46, bit);
        vec2 c = vec2((float(ix) - 1.0) * cw, (float(iy) - 1.0) * ch);
        v = max(v, on * (1.0 - smoothstep(cw * 0.15, cw * 0.42, length(lc - c))));
      }
    }
    // 外围细环
    v = max(v, 1.0 - smoothstep(0.0025, 0.007, abs(r - (rr + ch * 1.05))));
    return clamp(v, 0.0, 1.0);
  }`,266:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float r0 = max(P0, 0.10) * 0.6;      // ← 半径映射回 P 坐标可见范围
    float w = max(P3, 0.002);
    float v = 1.0 - smoothstep(w * 0.6, w * 1.4, abs(r - r0));
    float n = floor(max(P1, 6.0));
    float seg = PI2 / n;
    float k = floor(a / seg);
    float ac = (k + 0.5) * seg;
    float h = k_hash1(vec2(k, 7.7));
    float flick = 0.62 + 0.38 * sin(u_time * max(P4, 0.05) * 3.0 + h * PI2);
    float len = max(P2, 0.02) * (0.45 + h) * flick;
    float ang = abs(a - ac) * r0;
    float d = length(vec2(max(ang - w * 1.5, 0.0),
                          max(abs(r - (r0 - len * 0.5)) - len * 0.5, 0.0)));
    v = max(v, 1.0 - smoothstep(0.004, 0.011, d));
    return clamp(v, 0.0, 1.0);
  }`,267:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, -P3);
    float r = length(q);
    float a = atan(q.y, q.x);
    float rr = max(P0, 0.15) * 0.6;      // ← 半径映射回 P 坐标可见范围（冰刺才会出现在画面内）
    float w = max(P2, 0.0018);
    float v = 1.0 - smoothstep(w * 0.5, w * 1.2, abs(r - rr));
    for(int i = 0; i < 3; i++){
      float aa = PI * float(i) / 3.0;
      vec2 d = vec2(cos(aa), sin(aa));
      float dist = abs(k_cross2(q, d));
      float inb = 1.0 - smoothstep(rr * 0.86, rr * 1.04, r);
      v = max(v, (1.0 - smoothstep(w * 0.5, w * 1.1, dist)) * inb);
    }
    float n = floor(max(P1, 6.0));
    float seg = PI2 / n;
    float k = floor(a / seg + 0.5);
    float ac = k * seg;
    float len = rr * 0.24 * (0.55 + k_hash1(vec2(k, 3.1)));
    float dd = length(vec2(max(abs(a - ac) * rr - w, 0.0),
                           max(abs(r - (rr + len * 0.5)) - len * 0.5, 0.0)));
    v = max(v, 1.0 - smoothstep(0.004, 0.010, dd));
    return clamp(v, 0.0, 1.0);
  }`,268:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(max(P1, 1.0));
    float w = max(P3, 0.002);
    float rmax = max(P0, 0.15);
    float seg = PI2 / max(P2, 2.0);
    float v = 0.0;
    for(int i = 0; i < 8; i++){
      if(float(i) >= n) break;
      float fi = float(i) + 1.0;
      float ri = rmax * fi / n;
      float dir = mod(fi, 2.0) > 0.5 ? 1.0 : -1.0;
      float aa = a + u_time * P4 * dir * (0.6 + fi * 0.3) + k_hash1(vec2(fi, 2.2)) * PI2;
      float g = fract(aa / seg);
      float arc = smoothstep(0.07, 0.18, g) * (1.0 - smoothstep(0.82, 0.93, g));
      v = max(v, (1.0 - smoothstep(w * 0.6, w * 1.3, abs(r - ri))) * arc);
    }
    return clamp(v, 0.0, 1.0);
}
`,269:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x) + u_time * P5;
    float w = max(P4, 0.0018);
    float r0 = max(P0, 0.20);
    float r1 = r0 * 0.74;
    float v = 1.0 - smoothstep(w * 0.6, w * 1.4, abs(r - r0));
    v = max(v, 1.0 - smoothstep(w * 0.6, w * 1.4, abs(r - r1)));
    // 双环之间的刻度
    float nt = floor(max(P2, 4.0));
    float sert = PI2 / nt;
    float kt = floor(a / sert + 0.5);
    float act = kt * sert;
    float len1 = (r0 - r1) * 0.70;
    float dd = length(vec2(max(abs(a - act) * r0 - w * 0.9, 0.0),
                           max(abs(r - (r1 + len1 * 0.5)) - len1 * 0.5, 0.0)));
    v = max(v, 1.0 - smoothstep(0.004, 0.010, dd));
    // 内接多边形
    float np = floor(max(P1, 3.0));
    float segp = PI2 / np;
    float rp = r1 * 0.84;
    v = max(v, k_strokeD(cos(floor(0.5 + a / segp) * segp - a) * r - rp, w * 0.9, 0.003));
    // 内层符文带
    float nr = floor(max(P3, 6.0));
    float serr = PI2 / nr;
    float kr = floor(a / serr);
    float acr = (kr + 0.5) * serr;
    float rmid = r1 * 0.52;
    vec2 lc = vec2((a - acr) * rmid, r - rmid);
    float bw = serr * rmid * 0.40;
    float bh = r1 * 0.17;
    float h1 = k_hash1(vec2(kr, 2.7));
    float h2 = k_hash1(vec2(kr, 5.1));
    v = max(v, k_strokeD(k_sdSeg(lc, vec2(-bw, (h1 - 0.5) * bh * 2.0),
                             vec2(bw, (h1 - 0.5) * bh * 2.0)), 0.004, 0.003));
    v = max(v, k_strokeD(k_sdSeg(lc, vec2((h2 - 0.5) * bw * 2.0, -bh),
                             vec2((h2 - 0.5) * bw * 2.0, bh)), 0.004, 0.003));
    return clamp(v, 0.0, 1.0);
}
`,270:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float arms = floor(max(P0, 1.0));
    float rc = max(P4, 0.02);
    float s = (a / PI2) * arms + log(max(r, rc * 0.4)) * max(P2, 0.5)
              - u_time * max(P3, 0.05);
    float ph = fract(s);
    float edge = min(ph, 1.0 - ph);
    float band = 1.0 - smoothstep(0.0, max(P1, 0.01), edge);
    float rad = smoothstep(0.02, rc * 0.7, r) * (1.0 - smoothstep(0.86, 1.0, r));
    float core = 1.0 - smoothstep(0.0, rc * 1.5, r);
    return clamp(max(band * rad, core), 0.0, 1.0);
}
`};export{e as default};