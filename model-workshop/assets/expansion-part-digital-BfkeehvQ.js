var e={30:`float evalType(vec2 p, vec2 uv){
         // Scanlines: 数量P0 柔和P1 速度P2
    float v = 0.5 + 0.5 * sin(uv.y * P0 * PI2 + u_time * P2 * PI2);
    return k_sstepW(0.5, P1, v);
  
}
`,31:`float evalType(vec2 p, vec2 uv){
         // PixelGrid: 数量P0 间隙P1
    vec2 q = floor(uv * P0);
    float r = k_hash1(q);
    vec2 f = fract(uv * P0);
    float eb = min(min(f.x, 1.0 - f.x), min(f.y, 1.0 - f.y));
    float m = smoothstep(P1, P1 + 0.02, eb);
    return r * m;
  
}
`,137:`float evalType(vec2 p, vec2 uv){
    float row = floor(uv.y * P0);
    float r1 = k_hash1(vec2(row, 1.7 + floor(u_time * P3 * 0.4)));
    float on = step(1.0 - P2, r1);
    float off = (k_hash1(vec2(row, 5.3)) - 0.5) * 2.0 * P1 * on;
    vec2 q = vec2(uv.x + off, uv.y);
    float blk = step(0.72, k_hash1(floor(q * vec2(P3, P0)) + floor(u_time * P3)));
    return clamp(blk * 0.9 + on * 0.3, 0.0, 1.0);
}
`,138:`float evalType(vec2 p, vec2 uv){
    vec2 q = vec2(uv.x * P0, uv.y * P3);
    float col = floor(q.x);
    vec2 ci = vec2(col, floor(q.y));
    float speed = 0.5 + k_hash1(vec2(col, 3.1)) * 1.5;
    float head = fract(-u_time * P1 * speed * 0.35 + k_hash1(vec2(col, 7.7)));
    float y = fract(q.y - head * P3);
    float trail = pow(clamp(y, 0.0, 1.0), 1.0 / max(P2, 0.05));
    float on = step(1.0 - P2 * 0.55, trail);
    float g = k_hash1(ci + floor(u_time * P1 * 6.0));
    float glyph = k_fillD(length(fract(q) - 0.5) - 0.26 * (0.6 + 0.6 * g), 0.02);
    return clamp(glyph * on * (0.35 + 0.65 * g), 0.0, 1.0);
}
`,139:`float evalType(vec2 p, vec2 uv){
    float lines = 0.5 + 0.5 * sin(uv.y * P0 * PI2);
    float yb = fract(u_time * P2);
    float band = exp(-pow((uv.y - yb) / max(P1, 0.005), 2.0));
    float jit = (k_hash1(vec2(floor(uv.y * 260.0), floor(u_time * 14.0))) - 0.5) * P3;
    return clamp(lines * 0.5 + band * 0.9 + jit, 0.0, 1.0);
}
`,140:`float evalType(vec2 p, vec2 uv){
    vec2 q = abs(uv - 0.5);
    float m = max(q.x, q.y);
    float w = max(P0, 0.001) * 0.5;
    float rin = 0.5 - clamp(P3, 0.0, 0.45);
    float frame = k_strokeD(m - rin, w, 0.002);
    // P1 = 角括号长：原判式 step(rin - P1, m) 在边框带（m≈rin）内恒为真 ⇒ 括号长度参数永远无效。
    // 改为「沿边框离开角点的距离」：min(q)/rin 从边中点 0 走到角点 1，只有靠角的一段保留。
    float along = min(q.x, q.y);
    float corner = smoothstep(rin - clamp(P1, 0.01, 0.4), rin - clamp(P1, 0.01, 0.4) * 0.35, along);
    float bracket = frame * corner;
    vec2 t = uv * P2;
    float tw = max(P2 / 44.0, 0.5);
    float tickX = k_strokeD(abs(fract(t.x) - 0.5) / tw, 0.06, 0.002);
    float tickY = k_strokeD(abs(fract(t.y) - 0.5) / tw, 0.06, 0.002);
    float nearEdge = smoothstep(rin - 0.08, rin - 0.05, m);
    float tick = max(tickX, tickY) * nearEdge;
    return clamp(max(frame * 0.5, max(bracket, tick * 0.8)), 0.0, 1.0);
  }`,141:`float evalType(vec2 p, vec2 uv){
    float row = floor(uv.y * P0);
    float sp = 0.3 + k_hash1(vec2(row, 2.2)) * 1.4;
    float x = fract(uv.x - u_time * P3 * 0.3 * sp);
    float seg = step(1.0 - P1, k_hash1(vec2(floor(x * P2), row)));
    float on = step(0.35, k_hash1(vec2(row, 4.4)));
    return clamp(seg * on * 0.95, 0.0, 1.0);
}
`,142:`float evalType(vec2 p, vec2 uv){
    float x = uv.x * P0;
    float i = floor(x);
    float w = 0.25 + 0.55 * k_hash1(vec2(i, 1.9));
    float bar = 1.0 - smoothstep(w * P1 - 0.004, w * P1 + 0.004, fract(x));
    float guard = step(0.06, uv.y) * step(uv.y, 0.94);
    return clamp(bar * guard * P2, 0.0, 1.0);
}
`,143:`float evalType(vec2 p, vec2 uv){
    float y = uv.y - P0;
    if(y < 0.004) return 0.0;
    float hl = abs(fract(1.0 / y * P1) - 0.5) * 2.0;
    float hline = 1.0 - smoothstep(1.0 - P3, 1.0, hl);
    float vl = abs(fract((uv.x - 0.5) / y * P2) - 0.5) * 2.0;
    float vline = 1.0 - smoothstep(1.0 - P3 * 1.6, 1.0, vl);
    return clamp(max(hline, vline), 0.0, 1.0);
}
`,144:`float evalType(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    vec2 ci = floor(q);
    vec2 c = fract(q);
    float on = step(1.0 - P1, k_hash1(ci));
    float d = max(abs(c.x - 0.5), abs(c.y - 0.5)) - (0.5 - P2);
    return clamp(on * k_fillD(d, 0.006), 0.0, 1.0);
}
`,145:`float evalType(vec2 p, vec2 uv){
    vec2 q = vec2(uv.x * P0, uv.y * P0);
    vec2 ci = floor(q);
    vec2 c = fract(q) - 0.5;
    float scroll = floor(u_time * P2 * 5.0);
    float on = step(1.0 - P1, k_hash1(ci + scroll));
    float bit = k_hash1(ci + 9.9 + scroll);
    float ring = abs(length(c) - 0.3);
    float bar = abs(c.x * 1.5);
    float g = (bit < 0.5) ? (1.0 - smoothstep(0.06, 0.1, ring))
                          : (1.0 - smoothstep(0.05, 0.09, bar));
    return clamp(on * g * P3, 0.0, 1.0);
}
`,146:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float v = 0.0;
    float n = floor(max(P0, 1.0));
    for(int i = 0; i < 8; i++){
      if(float(i) >= n) break;
      float ri = 0.22 + 0.13 * float(i);
      float d = abs(r - ri);
      float w = 1.0 - smoothstep(0.006, 0.014, d);
      float g = fract(a / PI2 * max(P2, 1.0) + k_hash1(vec2(float(i), 3.3))
                      + u_time * P3 * (0.4 + float(i) * 0.2));
      float gap = step(P1 * 0.5, g) * step(g, 1.0 - P1 * 0.5);
      v = max(v, w * mix(1.0, gap, 0.9));
    }
    return clamp(v, 0.0, 1.0);
}
`,202:`float evalType(vec2 p, vec2 uv){
    vec2 g = floor(uv * max(P0, 2.0));
    float h = k_hash1(g + 7.31);
    float t = clamp(P1 + (length(uv - 0.5) * 2.0 - 0.5) * P2, 0.0, 1.0);
    return k_sstepW(t, P3, h);
}
`,203:`float evalType(vec2 p, vec2 uv){
    vec2 g = uv * max(P0, 4.0);
    vec2 id = floor(g), f = fract(g);
    float h = k_hash1(id);
    float d = length(f - 0.5);
    float dt = k_fillD(d - 0.32, 0.04);
    float on = k_sstepW(1.0 - P1, 0.12, h);
    float scan = 0.75 + 0.25 * sin(id.y * 2.0 - u_time * P2 * 6.0);
    return clamp(dt * max(on * scan, P3), 0.0, 1.0);
}
`,204:`float evalType(vec2 p, vec2 uv){
    vec2 g = uv * vec2(max(P0, 1.0), max(P1, 1.0));
    vec2 f = fract(g) - 0.5;
    float d = k_sdBox(f, vec2(0.42, 0.13)) - 0.05;
    float slat = k_fillD(d, 0.012);
    float shade = mix(1.0, 0.3, smoothstep(-0.14, 0.14, f.y) * P2);
    // P3 = 边框：原写法 k_sdBox(vec2(0.0), …) 是「原点到框的常数距离」⇒ 整屏均匀加值、参数无效。
    // 笔误修正：用格内坐标 f，才是每个滑槽自己的边框线。
    float fr = k_strokeD(k_sdBox(f, vec2(0.46)), 0.008, 0.01) * clamp(P3, 0.0, 1.0);
    return clamp(slat * shade + fr, 0.0, 1.0);
  }`,218:`float evalType(vec2 p, vec2 uv){
    float n = max(floor(P0), 6.0);
    vec2 g = uv * n;
    vec2 id = floor(g), f = fract(g);
    // P3 = 模块圆角（0 = 直角整格，原样；越大越圆，整体尺寸不变）
    float rr = clamp(P3, 0.0, 0.5);
    vec2 c = abs(f - 0.5) - vec2(0.5 - rr);
    float sdBox = length(max(c, 0.0)) + min(max(c.x, c.y), 0.0) - rr;
    float fillMask = 1.0 - smoothstep(-0.01, 0.01, sdBox);
    // P2 = 定位标大小（原实现写死 id<2。0 = 无定位标，1 = 2.2 格，接近原观感）
    float ms = clamp(P2, 0.0, 1.0) * 2.2;
    float m = (ms > 0.01 && id.x < ms && id.y < ms)
      ? step(0.25, length(f - 0.5)) * step(length(f - 0.5), 0.46) * fillMask
      : step(k_hash1(id + 11.7), P1) * fillMask;
    return clamp(m, 0.0, 1.0);
  }`,219:`float evalType(vec2 p, vec2 uv){
    float n = max(P0, 4.0);
    float row = floor(uv.y * n);
    float j = k_hash1(vec2(row, floor(u_time * P2) * 0.37));
    float tear = step(1.0 - P1, k_hash1(vec2(row * 3.1, floor(u_time * P2 * 2.0)))) * (k_hash1(vec2(row, 5.5)) - 0.5) * 0.5;
    float v = step(k_hash1(vec2(row, j * 9.0)), 0.35 + P3 * 0.3);
    float bar = step(abs(fract(uv.x * (2.0 + floor(j * 6.0)) + tear) - 0.5), 0.25);
    return clamp(v * bar * 0.9 + v * 0.1, 0.0, 1.0);
}
`,220:`float evalType(vec2 p, vec2 uv){
    vec2 c = uv - 0.5;
    float r = length(c) * 2.0;
    float a = atan(c.y, c.x);
    float sweep = fract(a / PI2 + 0.5 - u_time * P0);
    float glow = pow(1.0 - sweep, max(P1, 0.4));
    float rings = k_sstepW(0.06, 0.02, abs(fract(r * P2) - 0.5) * 2.0 - 0.6);
    float blip = step(1.0 - P3 * 0.3, k_hash1(floor(c * 24.0) + floor(u_time * 2.0))) * step(r, 0.95);
    return clamp(glow * 0.8 + rings * 0.25 + blip, 0.0, 1.0) * k_sstepI(1.0, 0.94, r);
}
`,234:`float evalType(vec2 p, vec2 uv){
    float N = max(P0, 8.0);
    vec2 g = floor(uv * N);
    float blk = step(1.0 - clamp(P1, 0.05, 0.95), k_hash1(g + 3.3));
    float nm = N - 1.0;
    float zone = 0.0, ring = 0.0;
    for(int i = 0; i < 3; i++){
      vec2 qq = g;
      if(i == 1) qq = vec2(nm - g.x, g.y);
      if(i == 2) qq = vec2(g.x, nm - g.y);
      float inb = step(max(qq.x, qq.y), 6.0) * step(0.5, P3);
      float r = max(abs(qq.x - 3.0), abs(qq.y - 3.0));
      float ok = (r > 2.5) ? 1.0 : ((r < 1.5) ? 1.0 : 0.0);
      zone = max(zone, inb);
      ring = max(ring, inb * ok);
    }
    float v = mix(blk, ring, zone);
    float quiet = step(P2, min(min(uv.x, uv.y), min(1.0 - uv.x, 1.0 - uv.y)));
    return clamp(v * quiet, 0.0, 1.0);
}
`,235:`float evalType(vec2 p, vec2 uv){
    float rows = max(P0, 8.0);
    float ph = fract(uv.y * rows - u_time * P1);
    float line = 1.0 - smoothstep(0.0, max(P2, 0.02), ph);
    float sweep = fract(uv.y - u_time * P3 * 0.25);
    float band = pow(1.0 - sweep, 6.0);
    float noise = k_hash1(vec2(floor(uv.y * rows), floor(u_time * 12.0))) * 0.30;
    return clamp(line * (0.55 + band * 0.95 + noise), 0.0, 1.0);
}
`,236:`float evalType(vec2 p, vec2 uv){
    float n = max(floor(P0), 4.0);
    float segs = max(floor(P2), 4.0);
    float col = floor(uv.x * n);
    float lvl = 0.15 + 0.80 * k_hash1(vec2(col, floor(u_time * max(P1, 0.1)) + 1.3));
    float on = 1.0 - step(lvl, uv.y);
    float gx = 1.0 - smoothstep(0.40, 0.50, abs(fract(uv.x * n) - 0.5));
    float gy = 1.0 - smoothstep(0.35, 0.50, abs(fract(uv.y * segs) - 0.5));
    return clamp(on * gx * gy * P3, 0.0, 1.0);
}
`,301:`float evalType(vec2 p, vec2 uv){
    // 音频频谱条：底对齐、高度随时间的伪随机跳动。
    // 由「低频正弦（整体律动）+ 每根条的噪声（细节）」叠加，
    // 避免纯 hash 跳动看起来像雪花噪点。
    float n = floor(max(P0, 8.0));
    float lx = fract((p.x * 0.5 + 0.5) * n) - 0.5;
    float i  = floor((p.x * 0.5 + 0.5) * n);
    float ph = u_time * max(P2, 0.1);
    float wob = 0.52 + 0.48 * sin(ph * 1.7 + i * 1.31);
    float det = (k_fbmP(vec2(i * 2.3, ph * 0.9), 2, 0.5) * 0.5 + 0.5);
    float hgt = clamp(wob * mix(1.0, det, clamp(P4, 0.0, 1.0)), 0.06, 1.0) * max(P1, 0.05);
    float bar = 1.0 - smoothstep(max(P3, 0.1) * 0.5, max(P3, 0.1) * 0.5 + 0.03, abs(lx));
    float top = -1.0 + 2.0 * hgt;
    float on  = 1.0 - smoothstep(top - 0.012, top + 0.012, p.y);
    return clamp(bar * on, 0.0, 1.0);
}
`,302:`float evalType(vec2 p, vec2 uv){
    // 像素排序（glitch）观感：部分竖列被随机上下拉伸错位，错位边界是硬边。
    float cols = floor(max(P1, 4.0));
    float ci = floor((p.x * 0.5 + 0.5) * cols);
    float h  = k_hash1(vec2(ci, 1.31));
    float on = step(max(P2, 0.0), h);
    float off = (k_hash1(vec2(ci, 7.13)) - 0.5) * 2.0 * max(P0, 0.0);
    vec2 q = vec2(p.x, p.y + off * on);
    // 底图用「分块随机亮度」（数据块），不用 fbm 云：k_fbmP 的分布整体偏亮
    // （实测 base 均值 ≈ 0.83），一阈值化几乎全变白；分块随机天然居中，
    // 二值化后黑白均衡，也更贴近「像素排序故障」的数据块观感。
    float dens = max(P4, 0.5) * 1.6;
    float lv = k_hash1(floor(q * dens) + vec2(3.7, 9.1));
    float base = 0.22 + 0.56 * lv;                  // 柔和版：0.22 ~ 0.78（居中）
    float hard = step(0.5, lv);                     // 硬边版：纯 0 / 1
    // 「硬边程度」= 在柔和块与纯黑白块之间切换（P3=0 全柔和，P3=1 全硬边）。
    // 旧实现是往 0/1 线性 mix，强度 0.55 时只走到 0.22/0.78 → 根本没有硬边。
    float v = mix(base, hard, on * clamp(P3, 0.0, 1.0));
    v *= 1.0 - 0.20 * on;                           // 被错位的列整体压暗，错位区域一眼可见
    return clamp(v, 0.0, 1.0);
}
`,303:`float evalType(vec2 p, vec2 uv){
    // 科幻数据面板：六角格外框 + 内部随机点亮的「数据位」。
    // k_hexCell 给出局部偏移 hc，则格中心 = q - hc —— 用它当哈希种子，
    // 保证每个六角格的随机图案互不相同（只用 k_hexDist 会得到全图相同的涟漪）。
    float n = max(P0, 3.0);
    vec2 q = p * n;
    vec2 hc = k_hexCell(q);
    vec2 cid = q - hc;
    float d = k_hexDist(hc);
    // 线宽按 p 单位给：k_hexDist 在 q 空间（q = p*n），六边框厚度需乘回 n
    float w = min(max(P4, 0.0018) * n, 0.16);
    float ring = k_strokeD(d - 0.5, w, w * 0.7);
    float layers = floor(max(P3, 0.0));
    float sub = 0.0;
    for(int i = 0; i < 4; i++){
      if(float(i) >= layers) break;
      float fi = float(i);
      float on = step(1.0 - clamp(P2, 0.0, 1.0), k_hash1(cid + vec2(fi * 3.3 + 0.7, fi * 1.9 + 2.1)));
      sub = max(sub, on);
    }
    float dots = (1.0 - smoothstep(0.16, 0.30, d)) * sub;
    float v = max(ring, dots * max(P1, 0.0));
    return clamp(v, 0.0, 1.0);
}
`};export{e as default};