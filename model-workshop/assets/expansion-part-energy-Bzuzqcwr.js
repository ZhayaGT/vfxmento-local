var e={147:`float evalType(vec2 p, vec2 uv){
    float off = (k_fbmP(vec2(uv.y * P1, P3 + u_time * P4), 4, 0.5) * 2.0 - 1.0) * P0;
    float d = abs((uv.x - 0.5) + off);
    return 1.0 - smoothstep(P2 - 0.004, P2 + 0.004, d);
}
`,148:`float evalType(vec2 p, vec2 uv){
    // 主干：中心 uv.x = 0.5 - off(y)
    float off = (k_fbmP(vec2(uv.y * P1, 3.1), 4, 0.5) * 2.0 - 1.0) * P0;
    float v = 1.0 - smoothstep(P2 - 0.004, P2 + 0.004, abs((uv.x - 0.5) + off));
    float nb = floor(max(P3, 1.0));
    for(int i = 0; i < 10; i++){
      if(float(i) >= nb) break;
      float fi = float(i);
      float y0 = 0.12 + 0.76 * k_hash1(vec2(fi, 2.2));
      float dir = (k_hash1(vec2(fi, 5.5)) - 0.5) * 2.0;
      float y = uv.y - y0;
      if(y > 0.0 && y < 0.38){
        float along = y / 0.38;
        // 根部必须落在主干上：与主干同式（0.5 - off），修复原 +off 反向 bug
        float x0 = 0.5 - (k_fbmP(vec2(y0 * P1, 3.1), 4, 0.5) * 2.0 - 1.0) * P0;
        // 抛物线弯出（根部先贴主干走）+ fbm 抖动随 along 增强，去除僵硬直线感
        float bend = k_fbmP(vec2(along * 2.6 + fi * 11.0, fi * 7.0), 3, 0.5) * 2.0 - 1.0;
        float bx = x0 + dir * along * along * 0.15 + dir * along * 0.05
                 + bend * P0 * 1.2 * along;
        float w = P2 * 0.62 * (1.0 - along * 0.55);
        v = max(v, (1.0 - smoothstep(w - 0.0035, w + 0.0035, abs(uv.x - bx))) * (1.0 - along * along));
      }
    }
    return clamp(v, 0.0, 1.0);
  }`,149:`float evalType(vec2 p, vec2 uv){
    float x = uv.x - 0.5;
    float conf = 1.0 - abs(x) * 2.0;
    float off = (k_fbmP(vec2(uv.x * P1, 4.7 + u_time * 0.6), 4, 0.5) * 2.0 - 1.0) * P0 * max(conf, 0.0);
    float bow = 0.055 * (1.0 - (x * 2.0) * (x * 2.0));
    float d = abs(uv.y - 0.5 - bow - off);
    float v = 1.0 - smoothstep(P2 - 0.004, P2 + 0.004, d);
    float brk = step(P3, k_hash1(vec2(floor(uv.x * 22.0), floor(u_time * 9.0))));
    return clamp(v * mix(1.0, brk, 0.8), 0.0, 1.0);
}
`,150:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float r = length(p);
    float n = floor(max(P0, 2.0));
    float seg = PI2 / n;
    float ai = floor(a / seg + 0.5) * seg;
    float idx = floor(a / seg + 0.5);
    float jit = (k_fbmP(vec2(r * 3.0, idx * 3.7 + u_time * 0.5), 4, 0.5) * 2.0 - 1.0) * seg * 0.5 * P1;
    float arc = (a - ai) * r - jit * r;
    float d = abs(arc) - P2;
    float len = P3 * (0.45 + 0.55 * k_hash1(vec2(idx, 2.2)));
    return clamp(k_fillD(d, 0.004) * (1.0 - smoothstep(len * 0.65, len, r)), 0.0, 1.0);
}
`,151:`float evalType(vec2 p, vec2 uv){
    float y = abs(p.y);
    float core = 1.0 - smoothstep(P0 * P1, P0 * P1 + 0.006, y);
    float glow = exp(-pow(y / max(P0, 0.005), 2.0));
    float outer = 1.0 - smoothstep(P0 * (1.0 + P2), P0 * (1.0 + P2) + P3, y);
    return clamp(max(max(core, glow * 0.9), outer * 0.55), 0.0, 1.0);
}
`,152:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, -P3);
    q.x += P0 * 0.0;
    float t = clamp((q.x + P0) / (2.0 * max(P0, 0.01)), 0.0, 1.0);
    float w = P1 * (1.0 - P2 * (1.0 - t));
    float body = 1.0 - smoothstep(max(w, 0.001), max(w, 0.001) + 0.012, abs(q.y));
    return clamp(body * (0.2 + 0.8 * t) * step(abs(q.x), P0), 0.0, 1.0);
}
`,153:`float evalType(vec2 p, vec2 uv){
    float row = floor(uv.y * P0);
    float r = k_hash1(vec2(row, 3.3));
    float len = 0.12 + 0.88 * k_hash1(vec2(row, 6.6)) * P1;
    float x0 = fract(k_hash1(vec2(row, 9.9)) + u_time * P3 * 0.35);
    float x = fract(uv.x - x0);
    float on = step(x, len) * step(0.55, r);
    float th = max(P2, 0.01) / max(P0, 1.0) * 0.5;
    float line = 1.0 - smoothstep(th, th + 0.006, abs(fract(uv.y * P0) - 0.5) / max(P0, 1.0));
    return clamp(on * line * (0.4 + 0.6 * r), 0.0, 1.0);
}
`,154:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float r = length(p);
    float n = floor(max(P0, 2.0));
    float seg = PI2 / n;
    float ai = floor(a / seg + 0.5) * seg;
    float idx = floor(a / seg + 0.5);
    float jit = (k_fbmP(vec2(r * 7.0, idx * 4.4), 3, 0.5) * 2.0 - 1.0) * P2;
    float arc = (a - ai + jit * 2.0) * r;
    float len = P1 * (0.35 + 0.65 * k_hash1(vec2(idx, 5.5)));
    float d = abs(arc) - P3;
    return clamp(k_fillD(d, 0.004) * (1.0 - smoothstep(len * 0.55, len, r)), 0.0, 1.0);
}
`,155:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    float r = length(p);
    vec3 vr = k_voro2(q, P2);
    float cell = k_hash1(floor(q));
    float edge = vr.y - vr.x;                    // cell 边界处 → 0
    float block = smoothstep(0.0, 0.05, edge);   // 板块实心，边界留裂缝
    float g = clamp(1.0 - r / 0.95, 0.0, 1.0);   // 中心径向衰减
    float fly = clamp(g * g * (2.4 + cell) * P1 - cell, 0.0, 1.0); // 每 cell 随机飞散缺块（g² 加速：外圈渐稀）
    return clamp(block * fly * (0.55 + 0.45 * cell), 0.0, 1.0);
  }`,156:`float evalType(vec2 p, vec2 uv){
    float off = (k_fbmP(uv * 6.0, 3, 0.5) - 0.5) * P3;
    float x = uv.x + off;
    float v = exp(-pow((x - P0) / max(P1, 0.005), 2.0));
    float tail = clamp(1.0 - (x - P0) / max(P1 * 7.0, 0.01), 0.0, 1.0) * ((x > P0) ? 1.0 : 0.0) * 0.35;
    float edge = smoothstep(0.0, 0.08, uv.y) * smoothstep(1.0, 0.9, uv.y);
    return clamp((v + tail) * P2 * edge, 0.0, 1.0);
}
`,157:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x) + u_time * P4;
    float r = length(p);
    float w = max(P3, 0.001);
    float R = P0 * 0.55;                 // ← 半径映射回 P 坐标可见范围（外框/符文/多边形一并收进来）
    float v = 0.0;
    v = max(v, 1.0 - smoothstep(w, w + 0.004, abs(r - R)));
    v = max(v, 1.0 - smoothstep(w, w + 0.004, abs(r - R * 0.76)));
    v = max(v, 1.0 - smoothstep(w, w + 0.004, abs(r - R * 0.58)));
    vec2 q = vec2(cos(a), sin(a)) * r;
    float poly = abs(k_ngonDist(q, floor(max(P1, 3.0)), R * 0.76));
    v = max(v, 1.0 - smoothstep(w, w + 0.004, poly));
    float nn = floor(max(P2, 4.0));
    float seg = PI2 / nn;
    float arcT = abs(mod(a, seg) - seg * 0.5) * r;
    v = max(v, k_fillD(k_sdBox(vec2(arcT, r - (R + 0.05)), vec2(w * 0.9, 0.03)), 0.004));
    float seg2 = PI2 / (nn * 2.0);
    float arc2 = abs(mod(a, seg2) - seg2 * 0.5) * r;
    float rune = k_fillD(k_sdBox(vec2(arc2, r - R * 0.88), vec2(w * 0.8, 0.032)), 0.004) * step(0.45, k_hash1(vec2(floor(a / seg2), 2.2)));
    v = max(v, rune);
    return clamp(v, 0.0, 1.0);
  }`,158:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, -P3);
    float t = clamp(abs(q.x) / max(P2, 0.01), 0.0, 1.0);
    float w = P1 * (1.0 - t * t);
    float d = abs(q.y - P0 * q.x * q.x * 0.45) - w;
    return k_fillD(d, 0.005);
}
`,159:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(uv - 0.5, P2);
    float x = q.x + 0.5;
    float v = exp(-pow((x - P0) / max(P1 * P3, 0.005), 2.0));
    return clamp(v, 0.0, 1.0);
}
`,160:`float evalType(vec2 p, vec2 uv){
    float d = 1e3;
    float n = floor(max(P0, 3.0));
    for(int i = 0; i < 40; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      float a = PI2 * fi / n + (k_hash1(vec2(fi, 2.3)) - 0.5) * 1.5;
      float len = P1 * (1.0 - P2 * k_hash1(vec2(fi, 8.1)));
      float w = P3 * (0.35 + 0.65 * k_hash1(vec2(fi, 3.7)));
      vec2 tip = vec2(cos(a), sin(a)) * len;
      d = min(d, k_sdSeg(p, vec2(0.0), tip) - w);
    }
    d = min(d, length(p) - P3 * 1.7);
    return k_fillD(d, 0.006);
}
`,161:`float evalType(vec2 p, vec2 uv){
    float rr = P0 + (k_fbmP(p * P2, 4, 0.5) * 2.0 - 1.0) * P1;
    float shape = k_fillD(length(p) - rr, 0.012);
    float dens = k_fbmP(p * P2 * 1.7 + 7.0, 4, 0.5);
    return clamp(shape * mix(1.0, dens, P3) * 1.25, 0.0, 1.0);
}
`,162:`float evalType(vec2 p, vec2 uv){
    float y = uv.y;
    float h = max(P0, 0.05);
    float w = P1 * pow(clamp(1.0 - y / h, 0.0, 1.0), 0.62);
    float tear = (k_fbmP(vec2(uv.x * P3, y * P3 * 1.4 - u_time * 1.1), 4, 0.5) - 0.5) * P2;
    float d = abs(uv.x - 0.5) - w + tear * (y / h) * 0.9;
    float v = k_fillD(d, 0.02) * ((y <= h) ? 1.0 : 0.0);
    return clamp(v * (1.0 - smoothstep(h * 0.55, h, y) * 0.6), 0.0, 1.0);
}
`,163:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float R = P0;
    float v = k_fillD(r - R, 0.01) * 0.22;
    float n = floor(max(P1, 3.0));
    for(int i = 0; i < 24; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      float a0 = PI2 * fi / n + u_time * 0.3 * (k_hash1(vec2(fi, 1.1)) - 0.5);
      float jit = (k_fbmP(vec2(r * 4.0, fi * 5.5 + u_time * 0.4), 3, 0.5) * 2.0 - 1.0) * P2;
      float d = abs((a - a0 + jit) * max(r, 0.02)) - P3;
      v = max(v, k_fillD(d, 0.004) * ((r <= R) ? 1.0 : 0.0) * (0.3 + 0.7 * r / R));
    }
    float glow = exp(-pow(r / (R * 0.55), 2.0)) * 0.85;
    return clamp(max(v, glow), 0.0, 1.0);
}
`,164:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float R = max(P0, 0.05);
    float ang = a + (1.0 - clamp(r / R, 0.0, 1.0)) * P1 + u_time * P2;
    float n = k_fbmP(vec2(cos(ang), sin(ang)) * 1.6 + r * 3.0, 4, 0.5);
    float inside = k_fillD(r - R, 0.008) * (0.25 + 0.75 * n);
    float ring = k_fillD(abs(r - R) - P3 * 0.5, 0.006);
    return clamp(max(inside, ring), 0.0, 1.0);
}
`,165:`float evalType(vec2 p, vec2 uv){
    float th = clamp(P1 + (u_time * 0.0), -0.4, 1.4);
    float v = k_fbmP(uv * P0, int(P3), 0.5);
    float body = smoothstep(th - 0.002, th + 0.002, v);
    float edge = 1.0 - smoothstep(0.0, max(P2, 0.004), abs(v - th));
    return clamp(max(body * 0.7, edge), 0.0, 1.0);
}
`,166:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    float d = 1e3;
    for(int y = -1; y <= 1; y++)
    for(int x = -1; x <= 1; x++){
      vec2 g = vec2(float(x), float(y));
      vec2 ci2 = ci + g;
      vec2 o = (k_hash2(ci2) - 0.5) * 1.0;
      float rr = P1 * (1.0 - P2 + P2 * k_hash1(ci2 + 4.4));
      d = min(d, length(g + o - c) - rr);
    }
    float flick = 0.5 + 0.5 * sin(u_time * P3 * 3.0 + k_hash1(ci) * PI2);
    return clamp(k_fillD(d, 0.008) * mix(1.0, flick, 0.7), 0.0, 1.0);
}
`,167:`float evalType(vec2 p, vec2 uv){
    float v = 0.0;
    float nl = floor(max(P3, 1.0));
    for(int i = 0; i < 3; i++){
      if(float(i) >= nl) break;
      float fi = float(i);
      float sc = 8.0 + fi * 14.0;
      vec2 q = uv * sc;
      vec2 ci = floor(q);
      vec2 c = fract(q) - 0.5;
      vec2 o = (k_hash2(ci + fi * 17.0) - 0.5) * 0.85;
      float on = step(1.0 - P0 / (1.0 + fi), k_hash1(ci + fi * 5.0));
      float d = length(c - o) - P1 * (1.0 - fi * 0.22);
      float flick = 0.55 + 0.45 * sin(u_time * 2.2 + k_hash1(ci) * PI2);
      v = max(v, k_fillD(d, 0.006) * on * mix(1.0, flick, P2));
    }
    return clamp(v, 0.0, 1.0);
}
`,168:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float R = P0 * 0.6;                  // ← 半径映射回 P 坐标可见范围
    float ring = k_fillD(abs(r - R) - P1 * 0.5, 0.006);
    float n = floor(max(P2, 1.0));
    float gap = 1.0;
    if(n > 1.0){
      float g = fract(a / PI2 * n + u_time * P3);
      gap = step(0.3, g);
    }
    return clamp(ring * mix(1.0, gap, 0.9), 0.0, 1.0);
  }`,169:`float evalType(vec2 p, vec2 uv){
    float r = max(length(p), 0.02);
    float a = atan(p.y, p.x);
    float ph = a / PI2 + P0 * log(r) / PI2 - u_time * P3;
    float v = fract(ph);
    float w = P1 * (0.3 + 0.7 * clamp(r, 0.0, 1.0));
    float line = 1.0 - smoothstep(w * 0.5, w * 0.5 + 0.012, abs(v - 0.5));
    return clamp(line * (1.0 - smoothstep(0.45, 1.25, r)) * P2, 0.0, 1.0);
}
`,170:`float evalType(vec2 p, vec2 uv){
    float rr = length(p);
    float core = k_fillD(rr - P0, 0.01);
    float a = atan(p.y, p.x);
    float spike = pow(abs(cos(a * floor(max(P1, 3.0)) * 0.5)), 2.2);
    float sl = P0 * (0.7 + P2 * spike);
    float star = k_fillD(rr - sl, 0.008);
    float glow = exp(-pow(rr / (P0 * 1.7), 2.0)) * P3;
    return clamp(max(max(core, star), glow), 0.0, 1.0);
}
`,205:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float r = length(c) * 2.0;
    float a = atan(c.y, c.x);
    float st = k_snoise(vec2(cos(a), sin(a)) * P1 + vec2(0.0, r * 3.0 - u_time * P2 * 2.0));
    st = pow(clamp(st * 0.5 + 0.5, 0.0, 1.0), 2.0);
    float core = k_sstepI(0.0, max(P3, 0.05), r);
    float halo = pow(clamp(1.0 - r, 0.0, 1.0), 1.5) * 0.3;
    return clamp((st * pow(clamp(1.0 - r, 0.0, 1.0), 1.2) * 1.5 + core * 0.9 + halo) * P0 * 0.7, 0.0, 1.0);
}
`,206:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float r = length(c) * 2.0;
    float ph = fract(r * P1 * 0.5 - u_time * P2);
    float ring = pow(1.0 - ph, max(P3, 0.3));
    float damp = exp(-r * P0);
    return clamp(ring * damp, 0.0, 1.0);
}
`,221:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    q += vec2(k_fbmP(q * 0.6 + u_time * 0.3, 3, 0.5), k_fbmP(q * 0.6 + 4.4 - u_time * 0.25, 3, 0.5));
    float n = k_ridged(q * P2 * 0.4, 4, 0.55);
    float flick = 0.55 + 0.45 * sin(u_time * P1 * 6.2832 + n * 9.0);
    return pow(clamp(n * flick, 0.0, 1.0), max(P3 * 0.5, 0.2));
}
`,222:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float cyc = fract(u_time / max(P0, 0.3) + 0.25);
    float burst = smoothstep(0.0, 0.12, cyc) * (1.0 - smoothstep(0.6, 1.0, cyc));
    float h = cyc * 1.6;
    float col = 1.0 - smoothstep(P1 * 0.5, P1 * 0.5 + 0.05 + P3 * 0.15, abs(c.x));
    col *= smoothstep(h + 0.3, h - 0.25, uv.y);
    float part = 0.0;
    for(int i = 0; i < 5; i++){
      float fi = float(i);
      float py = fract(k_hash1(vec2(fi, 2.9)) + cyc * P2 * 0.5);
      vec2 pp = vec2((k_hash1(vec2(fi, 6.1)) - 0.5) * P3 * 0.8 * py, 0.55 + py * 0.5);
      part += (1.0 - smoothstep(0.0, 0.05 + P3 * 0.08, length(uv - pp - vec2(0.0, -0.5)))) * (1.0 - py);
    }
    return clamp((col * burst + part * burst * 0.8), 0.0, 1.0);
}
`,237:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * vec2(max(P0, 1.0) * 1.6, max(P0, 1.0) * 0.5);
    q.x += u_time * P1 * 0.35;
    float n1 = k_fbmS(q, 4, 0.55);
    float n2 = k_fbmS(q * 1.7 + 3.3, 3, 0.55);
    float curtain = 0.5 + 0.5 * sin((uv.y * P2 + n1 * 3.0 + n2 * 1.5) * PI2);
    float v = pow(clamp(curtain, 0.0, 1.0), max(P3, 0.4));
    return clamp(v * (0.55 + 0.45 * n1) * 1.5, 0.0, 1.0);
}
`,238:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float r = length(c) * 2.0;
    float rings = max(P0, 1.0);
    float t = fract(u_time * P1);
    float ph = fract(r * rings - t * 2.0);
    float ring = 1.0 - smoothstep(0.0, max(P2, 0.015), abs(ph - 0.5));
    float fade = 1.0 - smoothstep(0.20, 1.0, r);
    float core = 1.0 - smoothstep(0.0, 0.10, r);
    return clamp((ring * fade + core * 0.9) * P3, 0.0, 1.0);
}
`,287:`float evalType(vec2 p, vec2 uv){
    float dens = max(P0, 2.0);
    vec2 q = p * dens * 0.9;
    vec2 hc = k_hexCell(q);
    float d = k_hexDist(hc);                    // 0 = 格心，0.5 = 六边边界
    float w = max(P1, 0.008);
    float edge = k_strokeD(d - 0.5, w, 0.012);
    float fill = clamp((0.5 - d) / 0.5, 0.0, 1.0);
    float v = max(edge, 0.22 * fill * fill);
    // 全息能量波纹（由中心向外扩散）
    float pulse = 0.55 + 0.45 * sin(u_time * max(P3, 0.0) * 2.6 - length(p) * 7.0);
    v *= mix(1.0, pulse, clamp(P4, 0.0, 1.0));
    float R = max(P2, 0.3);
    return clamp(v * (1.0 - smoothstep(R - 0.10, R, length(p))), 0.0, 1.0);
}
`,288:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float r = length(p);
    float n = floor(max(P0, 6.0));
    float seg = PI2 / n;
    float k = floor(a / seg + 0.5);
    float ac = k * seg;
    float lane = k_hash1(vec2(k * 1.7 + 0.3, 7.3));
    // 循环扩张：+0.35 相位让 t=0 时已处于爆开状态（缩略图不是全黑）
    float t = fract(u_time * max(P3, 0.05) * 0.22 + 0.35);
    float R = t * max(P2, 0.2) * mix(0.72, 1.0, lane);
    float wid = max(P1, 0.008);
    float along = exp(-pow((r - R) / wid, 2.0));
    float across = pow(max(cos((a - ac) / seg * PI), 0.0), 12.0);
    float v = along * across;
    // 向内拖出的尾迹（彗尾）
    float tl = max(P4, 0.05) * 0.9;
    v = max(v, across * exp(-pow((r - R * (1.0 - tl)) / (wid * 2.6 + 0.02), 2.0)) * 0.55);
    v = max(v, exp(-pow(r / 0.06, 2.0)) * (1.0 - t) * 0.9);
    return clamp(v * (1.0 - smoothstep(0.96, 1.0, r)), 0.0, 1.0);
}
`,304:`float evalType(vec2 p, vec2 uv){
    // 特斯拉电弧：从底部中心向上随机游走的折线。
    // 时间取 floor() 量化 → 每帧跳一次（电流的爆闪感），而不是平滑蠕动。
    float n = floor(max(P0, 1.0));
    float len = max(P1, 0.12);
    float stepT = max(P2, 0.4);
    float w = max(P3, 0.0012);
    float y0 = -0.95 + max(P4, 0.0);
    float tick = floor(u_time * stepT * 2.0);
    float v = 0.0;
    for(int i = 0; i < 6; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      vec2 pp = vec2(0.0, y0);
      for(int k = 0; k < 8; k++){
        float fk = float(k);
        float hx = k_hash1(vec2(fi * 7.13 + fk * 3.71, tick * 1.37 + fi * 2.11));
        float hy = k_hash1(vec2(fi * 2.33 + fk * 5.17, tick * 2.71 + fi * 1.73));
        vec2 nx = pp + vec2((hx - 0.5) * (0.30 + 0.34 * len), len * 0.115 * (0.7 + 0.6 * hy));
        v = max(v, k_strokeD(k_sdSeg(p, pp, nx), w, w * 0.8));
        pp = nx;
      }
    }
    return clamp(v, 0.0, 1.0);
}
`,305:`float evalType(vec2 p, vec2 uv){
    // 等离子球（辉光球）：中心内核 + 玻璃球壳 + 从内核甩向球壳的等离子触须。
    float n = floor(max(P0, 4.0));
    float R = max(P1, 0.06);
    float sp = max(P2, 0.0);
    float w = max(P3, 0.0012);
    float r = length(p);
    float v = k_strokeD(r - R, w * 0.9, w * 0.7);                 // 球壳
    v = max(v, k_fillD(r - R * 0.20, 0.006) * max(P4, 0.0));      // 内核
    v = max(v, (1.0 - smoothstep(R * 0.22, R * 0.30, r)) * max(P4, 0.0) * 0.55);
    for(int i = 0; i < 20; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      float a0 = fi * (PI2 / max(n, 1.0));
      float wob = sin(u_time * sp * 1.6 + fi * 2.13) * 0.34;
      vec2 tip = vec2(cos(a0 + wob), sin(a0 + wob)) * R;
      vec2 root = vec2(cos(a0), sin(a0)) * R * 0.26;
      v = max(v, k_strokeD(k_sdSeg(p, root, tip), w, w * 0.8));
    }
    return clamp(v, 0.0, 1.0);
}
`,306:`float evalType(vec2 p, vec2 uv){
    // 奇点（黑洞）：暗事件视界 + 亮环 + 被引力弯折的扁吸积盘。
    float R = max(P0, 0.04);
    float sp = max(P1, 0.0);
    float r = length(p);
    float a = atan(p.y, p.x);
    // 吸积盘：竖向压扁的椭圆环，倾斜度可调（flat 是 GLSL 保留字，变量名避开）
    float flatk = mix(1.0, 0.14, clamp(P3, 0.0, 1.0));
    float de = length(vec2(p.x, p.y / max(flatk, 0.08)));
    float Rdisk = R * max(P4, 0.5);
    float disk = k_strokeD(de - Rdisk, Rdisk * 0.34, Rdisk * 0.22);
    // 盘面旋纹
    float sw = 0.5 + 0.5 * sin(a * floor(max(P2, 3.0)) + u_time * sp * 2.0 - r * 7.0);
    float v = disk * (0.30 + 0.70 * sw);
    // 事件视界亮环
    v = max(v, k_strokeD(r - R, R * 0.20, R * 0.10));
    // 视界内部压黑
    v *= 1.0 - (1.0 - smoothstep(R * 0.92, R * 1.02, r)) * 0.94;
    v *= 1.0 - smoothstep(0.90, 1.05, r);
    return clamp(v, 0.0, 1.0);
}
`};export{e as default};