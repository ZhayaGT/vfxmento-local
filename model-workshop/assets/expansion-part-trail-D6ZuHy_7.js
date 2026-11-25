var e={239:`float evalType(vec2 p, vec2 uv){
    float y = clamp(uv.y, 0.0, 1.0);
    float hold = clamp(P2, 0.0, 0.85);
    float base = clamp(y / max(hold + 0.02, 0.03), 0.0, 1.0);
    float along = mix(pow(base, max(P0, 0.05)), 1.0, smoothstep(hold - 0.02, hold + 0.09, y));
    float hw = max(P3, 0.02);
    float lat = 1.0 - smoothstep(hw, hw + max(P1, 0.01), abs(uv.x - 0.5));
    return clamp(lat * along, 0.0, 1.0);
}
`,240:`float evalType(vec2 p, vec2 uv){
    float y = clamp(uv.y, 0.0, 1.0);
    float w = mix(max(P1, 0.004), max(P0, 0.004), pow(y, max(P2, 0.05)));
    float so = max(P3, 0.01);
    float lat = 1.0 - smoothstep(max(w - so * 0.9, 0.001), w + so, abs(uv.x - 0.5));
    return clamp(lat, 0.0, 1.0);
}
`,241:`float evalType(vec2 p, vec2 uv){
    float x = abs(uv.x - 0.5);
    float cw = max(P0, 0.008);
    float gw = max(P1, cw + 0.02);
    float core = 1.0 - smoothstep(cw * 0.45, cw, x);
    float glow = 1.0 - smoothstep(gw * 0.28, gw, x);
    float y = clamp(uv.y, 0.0, 1.0);
    float hold = clamp(P3, 0.0, 0.85);
    float base = clamp(y / max(hold + 0.02, 0.03), 0.0, 1.0);
    float along = mix(pow(base, max(P2, 0.05)), 1.0, smoothstep(hold - 0.02, hold + 0.09, y));
    return clamp((core + glow * 0.55) * along, 0.0, 1.0);
}
`,242:`float evalType(vec2 p, vec2 uv){
    float n = max(P0, 2.0);
    float lane = fract(uv.x * n) - 0.5;
    float w = max(P1, 0.02);
    float line = 1.0 - smoothstep(w * 0.45, w, abs(lane));
    float pulse = 0.5 + 0.5 * sin((uv.y * 3.2 - u_time * max(P2, 0.05) * 0.85) * PI2);
    float along = pow(clamp(uv.y, 0.0, 1.0), max(P3, 0.05));
    return clamp(line * (0.45 + 0.75 * pulse) * along * 1.25, 0.0, 1.0);
}
`,243:`float evalType(vec2 p, vec2 uv){
    float y = clamp(uv.y, 0.0, 1.0);
    float n = clamp(floor(P0), 1.0, 12.0);
    float x = uv.x - 0.5;
    float w = max(P2, 0.008);
    float acc = 0.0;
    for(int i = 0; i < 12; i++){
      if(float(i) >= n) break;
      float k = float(i) + 1.0;
      float off = (k_hash1(vec2(k, 3.1)) - 0.5) * 0.44;
      float wob = (k_fbmV(vec2(y * 2.4 + k * 7.3,
                             k * 3.7 - u_time * max(P3, 0.05) * 0.4), 3, 0.5) - 0.5) * 2.0;
      float d = abs(x - (off + wob * max(P1, 0.0)));
      acc = max(acc, 1.0 - smoothstep(w * 0.4, w, d));
    }
    return clamp(acc * pow(y, 0.8) * 1.3, 0.0, 1.0);
}
`,244:`float evalType(vec2 p, vec2 uv){
    float y = clamp(uv.y, 0.0, 1.0);
    float x = uv.x - 0.5;
    float cd = max(P0, 0.01);
    float core = 1.0 - smoothstep(cd * 0.5, cd, length(vec2(x, (y - 1.0) * 1.4)));
    float spread = max(P1, 0.05) * (1.0 - y) * 0.5;
    float cone = 1.0 - smoothstep(0.0, max(spread, 0.02), abs(x));
    float dust = k_fbmV(vec2(x * 8.0, y * 5.0), 4, 0.55);
    float emit = pow(y, max(P3, 0.05) * 2.4);
    float grain = step(0.80, k_hash1(floor(vec2(uv.x, uv.y) * 150.0)));
    return clamp(core + cone * emit * (dust * 0.85 + grain * 1.1) * max(P2, 0.0) * 2.0,
                 0.0, 1.0);
}
`,245:`float evalType(vec2 p, vec2 uv){
    float x = abs(uv.x - 0.5);
    float y = clamp(uv.y, 0.0, 1.0);
    float bw = max(P0, 0.008);
    float gw = max(P1, bw + 0.02);
    float blade = 1.0 - smoothstep(bw * 0.4, bw, x);
    float glow = 1.0 - smoothstep(gw * 0.25, gw, x);
    float cap = max(P2, 0.01);
    float ends = smoothstep(0.0, cap, min(y, 1.0 - y));
    return clamp((blade + glow * 0.5) * ends * max(P3, 0.05), 0.0, 1.0);
}
`,246:`float evalType(vec2 p, vec2 uv){
    float y = clamp(uv.y, 0.0, 1.0);
    float x = uv.x - 0.5;
    /* 头宽尾窄：宽度沿长度收窄，避免整条等宽的死板感 */
    float hw = max(P2, 0.02) * mix(0.35, 1.0, pow(y, 0.7));
    float lat = 1.0 - smoothstep(hw * 0.35, hw, abs(x));
    /* 纵向拉伸的火焰噪声，向上流动；亮度沿长度加权（头热尾冷） */
    vec2 q = vec2(x * 5.5, y * max(P0, 1.0) - u_time * max(P1, 0.05) * 0.55);
    float n = k_fbmV(q, 4, 0.55);
    float flame = pow(clamp(n * 1.45, 0.0, 1.0), max(P3, 0.3));
    return clamp(flame * lat * pow(y, 1.15) * 2.1, 0.0, 1.0);
}
`,247:`float evalType(vec2 p, vec2 uv){
    float y = clamp(uv.y, 0.0, 1.0);
    float grow = 1.0 + (1.0 - y) * 1.5;
    vec2 q = vec2((uv.x - 0.5) * 3.4 * grow,
                  y * max(P0, 1.0) - u_time * max(P1, 0.05) * 0.3);
    float n = k_fbmV(q, 5, 0.55);
    float body = smoothstep(0.60 - max(P2, 0.1) * 0.22, 0.72, n);
    float along = pow(max(y, 0.02), mix(2.0, 0.5, clamp(P3, 0.0, 1.0)));
    /* 横向羽化：左右各留约 18% 渐隐，避免 Ribbon 拉伸后出现硬边 */
    float lat = 1.0 - smoothstep(0.32, 0.50, abs(uv.x - 0.5));
    return clamp(body * along * lat * 1.5, 0.0, 1.0);
}
`,248:`float evalType(vec2 p, vec2 uv){
    vec2 q = vec2(uv.x, uv.y * 2.2) * max(P0, 8.0);
    q.y += u_time * max(P2, 0.05) * 0.6;
    vec2 id = floor(q);
    vec2 f = fract(q) - 0.5;
    float on = step(0.80, k_hash1(id + 6.1));
    float r = max(P1, 0.03);
    float d = length(f - (k_hash2(id + 3.3) - 0.5) * 0.62);
    float sp = (1.0 - smoothstep(r * 0.45, r, d)) * on;
    return clamp(sp * pow(clamp(uv.y, 0.0, 1.0), max(P3, 0.05)) * 3.4, 0.0, 1.0);
}
`,249:`float evalType(vec2 p, vec2 uv){
    /* 弧冠朝上、横贯画布的浅弧：圆心放在画布下方，弧带扫过中下部 */
    vec2 c = uv - vec2(0.5, -0.08);
    float r = length(c);
    float a = atan(c.x, c.y);
    float halfA = max(P1, 0.05) * 0.5;
    float e0 = max(halfA * (1.0 - clamp(P3, 0.0, 0.95)), 0.002);
    float e1 = max(halfA, e0 + 0.002);
    float ang = 1.0 - smoothstep(e0, e1, abs(a));
    float w = max(P2, 0.008);
    float band = 1.0 - smoothstep(w * 0.4, w, abs(r - max(P0, 0.02)));
    return clamp(ang * band, 0.0, 1.0);
}
`,250:`float evalType(vec2 p, vec2 uv){
    float n = clamp(floor(P0), 1.0, 7.0);
    float y = clamp(uv.y, 0.0, 1.0);
    float x = uv.x - 0.5;
    float acc = 0.0;
    for(int i = 0; i < 7; i++){
      if(float(i) >= n) break;
      float k = float(i);
      float cen = (k - (n - 1.0) * 0.5) * 0.145;
      float bend = (1.0 - y) * (1.0 - y) * max(P2, 0.0) * (0.5 + k_hash1(vec2(k, 5.1)));
      float d = abs(x - cen - bend);
      float w = max(P1, 0.004) * mix(1.0, 0.10, clamp((1.0 - y) * (1.0 + P3), 0.0, 1.0));
      acc = max(acc, 1.0 - smoothstep(max(w * 0.45, 0.001), max(w, 0.005), d));
    }
    return clamp(acc, 0.0, 1.0);
}
`,251:`float evalType(vec2 p, vec2 uv){
    float y = clamp(uv.y, 0.0, 1.0);
    float x = abs(uv.x - 0.5);
    float hw = max(P2, 0.02);
    float lat = 1.0 - smoothstep(hw * 0.4, hw, x);
    float core = 1.0 - smoothstep(0.0, max(hw * 0.35, 0.01), x);
    float ph = fract(y * max(P0, 1.0) - u_time * max(P1, 0.05) * 0.35);
    float wave = 0.5 + 0.5 * sin(ph * PI2);
    float modu = mix(1.0, wave, clamp(P3, 0.0, 1.0));
    return clamp((core + lat * 0.5) * modu * pow(y, 0.9) * 1.35, 0.0, 1.0);
}
`,252:`float evalType(vec2 p, vec2 uv){
    float y = clamp(uv.y, 0.0, 1.0);
    float x = abs(uv.x - 0.5);
    float sp = max(P0, 0.05) * 0.5;
    float d = abs(x - sp * y);
    float w = max(P2, 0.01);
    float band = 1.0 - smoothstep(w * 0.4, w, d);
    float ripple = 0.5 + 0.5 * cos(d * max(P1, 2.0) * 24.0);
    return clamp(band * mix(1.0, ripple, 0.55) * pow(y, max(P3, 0.05)) * 1.7, 0.0, 1.0);
}
`,253:`float evalType(vec2 p, vec2 uv){
    float n = max(P0, 3.0);
    float gx = uv.x * n;
    float col = floor(gx);
    float lane = fract(gx) - 0.5;
    float w = max(P2, 0.01);
    float line = 1.0 - smoothstep(w * 0.4, w, abs(lane));
    float seed = k_hash1(vec2(col, 3.7));
    float len = clamp(P1, 0.05, 1.0);
    float start = seed * (1.0 - len);
    float endY = start + len;
    float inSpan = smoothstep(start, start + 0.06, uv.y)
                 * (1.0 - smoothstep(endY - 0.06, endY, uv.y));
    return clamp(line * inSpan * pow(clamp(uv.y, 0.0, 1.0), max(P3, 0.05)) * 1.6, 0.0, 1.0);
}
`,254:`float evalType(vec2 p, vec2 uv){
    float dens = max(P0, 8.0);
    vec2 q = vec2(uv.x, uv.y * 2.0) * dens;
    vec2 id = floor(q);
    vec2 f = fract(q) - 0.5;
    float on = step(0.70, k_hash1(id + 9.3));
    float flick = step(0.5, k_hash1(id + floor(u_time * max(P1, 0.1)) * 1.7 + 4.9));
    float r = max(P2, 0.03);
    float d = length(f - (k_hash2(id + 2.1) - 0.5) * 0.55);
    float sp = (1.0 - smoothstep(r * 0.4, r, d)) * on;
    return clamp(sp * mix(1.0, flick, 0.55)
                 * pow(clamp(uv.y, 0.0, 1.0), max(P3, 0.05)) * 2.6, 0.0, 1.0);
}
`};export{e as default};