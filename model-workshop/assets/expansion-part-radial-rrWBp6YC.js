var e={0:`float evalType(vec2 p, vec2 uv){
          // Circle: 半径P0 内径P1 羽化P2
    float d = length(p);
    float disc = 1.0 - smoothstep(P0 - P2, P0 + P2, d);
    float hole = 1.0;
    if(P1 > 0.001) hole = smoothstep(P1 - P2, P1 + P2, d);
    return disc * hole;
  
}
`,1:`float evalType(vec2 p, vec2 uv){
         // Ring: 半径P0 线宽P1 羽化P2（半径映射回 P 坐标可见范围）
    float d = abs(length(p) - P0 * 0.6) - P1 * 0.5;
    return 1.0 - smoothstep(-P2, P2, d);
  }`,2:`float evalType(vec2 p, vec2 uv){
          // RadialGradient: 半径P0 幂P1
    float d = clamp(length(p) / max(P0, 0.01), 0.0, 1.0);
    return pow(d, P1);
  
}
`,3:`float evalType(vec2 p, vec2 uv){
          // Vignette: 起点P0 强度P1
    float d = length(p);
    return clamp(1.0 - smoothstep(P0, 1.5, d) * P1, 0.0, 1.0);
  
}
`,4:`float evalType(vec2 p, vec2 uv){
          // Sunburst: 数量P0 锐度P1 旋转P2 衰减P3
    float a = atan(p.y, p.x) + P2;
    float ray = pow(abs(sin(a * P0 * 0.5)), P1);
    float fall = 1.0 - smoothstep(P3, 1.45, length(p));
    return ray * fall;
  
}
`,6:`float evalType(vec2 p, vec2 uv){
          // Spiral: 圈数P0 线宽P1 速度P2
    float a = atan(p.y, p.x);
    float d = length(p);
    float v = fract(a / PI2 + d * P0 - u_time * P2);
    float dist = abs(v - 0.5);
    return 1.0 - smoothstep(P1 * 0.5, P1 * 0.5 + 0.02, dist);
  
}
`,7:`float evalType(vec2 p, vec2 uv){
          // LensFlare: 半径P0 光条长P1 柔和P2
    float d = length(p);
    float core2 = 1.0 - smoothstep(P0 - P2, P0 + P2, d);
    float hx = 1.0 - smoothstep(0.0, P2 * 1.5, abs(p.y));
    hx *= 1.0 - smoothstep(P1, P1 + 0.05, abs(p.x));
    float hy = 1.0 - smoothstep(0.0, P2 * 1.5, abs(p.x));
    hy *= 1.0 - smoothstep(P1, P1 + 0.05, abs(p.y));
    return clamp(core2 + hx * 0.9 + hy * 0.9, 0.0, 1.0);
  
}
`,32:`float evalType(vec2 p, vec2 uv){
    float d = length(p);
    float front = k_sstepI(0.0, max(P1, 0.002), abs(d - P0));
    float tail = pow(clamp(1.0 - (d - P0) / max(P2, 0.01), 0.0, 1.0), max(P3, 0.3));
    tail *= (d >= P0) ? 1.0 : 0.0;
    return clamp(front + tail, 0.0, 1.0);
}
`,33:`float evalType(vec2 p, vec2 uv){
    vec2 q = p / vec2(max(P0, 0.01), max(P1, 0.01));
    float core = pow(clamp(1.0 - length(q), 0.0, 1.0), max(P2, 0.2));
    float g = exp(-pow(abs(p.y) / max(P1, 0.01), 1.6));
    g *= pow(clamp(1.0 - abs(p.x) / max(P0, 0.01), 0.0, 1.0), 1.5);
    return clamp(max(core, g), 0.0, 1.0);
}
`,34:`float evalType(vec2 p, vec2 uv){
    float r0 = P0 * 0.6;                 // ← 半径映射回 P 坐标可见范围
    float d = abs(length(p) - r0) - P1 * 0.5;
    float a = atan(p.y, p.x);
    return k_fillD(d, P2) * k_angWin(a, P3, P4 * 0.5);
  }`,35:`float evalType(vec2 p, vec2 uv){
    float disc = k_fillD(length(p) - P0 * 0.6, P3);   // ← 半径映射回 P 坐标可见范围
    float a = atan(p.y, p.x);
    return disc * k_angWin(a, P1, P2 * 0.5);
  }`,36:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float len = P2 * pow(abs(cos(a * floor(max(P0, 3.0)) * 0.5)), max(P1, 0.2));
    float star = k_fillD(length(p) - len, P3);
    float halo = k_fillD(length(p) - P2 * 0.2, P3 * 3.0) * 0.85;
    return clamp(star + halo, 0.0, 1.0);
}
`,37:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float r = length(p);
    float w = fract(r * P0 + (k_fbmP(vec2(a * 3.0, 7.3), 3, 0.5) * 2.0 - 1.0) * P1 * 4.0);
    float v = k_sstepW(0.5, max(P2, 0.005), w);
    return v * (1.0 - smoothstep(P3 * 0.6, P3 * 1.35, r));
}
`,38:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, -P2);
    float n = floor(max(P0, 3.0));
    float d = -10.0;
    for(int i = 0; i < 12; i++){
      if(float(i) >= n) break;
      float a = PI2 * float(i) / n + PI * 0.25;
      vec2 dir = vec2(cos(a), sin(a));
      d = max(d, dot(q, dir) - P1);
    }
    return k_fillD(d, P3);
}
`,39:`float evalType(vec2 p, vec2 uv){
    float d = clamp(1.0 - length(p) / max(P0, 0.01), 0.0, 1.0);
    return pow(d, max(P1, 0.2));
}
`,40:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float v = fract(r * P0 - u_time * P1);
    v = pow(1.0 - v, max(P2, 0.3));
    return clamp(v * (1.0 - smoothstep(P3 * 0.6, P3 * 1.35, r)), 0.0, 1.0);
}
`,41:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float v = exp(-pow((r - P0) / max(P1, 0.005), 2.0));
    return clamp(v * P2, 0.0, 1.0);
}
`,42:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float n = floor(max(P0, 4.0));
    float seg = PI2 / n;
    float ai = floor(a / seg + 0.5) * seg;
    float idx = floor(a / seg + 0.5);
    float m = mod(idx, max(floor(P1), 2.0));
    float isMain = 1.0 - step(0.5, m);
    float tickLen = P3 * mix(0.5, 1.0, isMain);
    float r0 = P2 * 0.45;                // ← 半径映射回 P 坐标可见范围
    float arc = (a - ai) * r0;
    float rr = length(p) - r0;
    float wArc = seg * r0 * 0.16;
    float d = k_sdBox(vec2(arc, rr - tickLen * 0.5), vec2(wArc, tickLen * 0.5));
    return k_fillD(d, 0.004);
  }`,43:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float t = clamp((r - P0) / max(1.2 - P0, 0.01), 0.0, 1.0);
    return clamp(pow(t, max(P1, 0.2)) * P2, 0.0, 1.0);
}
`,271:`float evalType(vec2 p, vec2 uv){
    float n = floor(max(P0, 2.0));
    float sz = max(P1, 0.02);
    float spread = mix(0.30, 0.88, clamp(P4, 0.0, 1.0));
    float v = 0.0;
    for(int i = 0; i < 14; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      vec2 rr = k_hash2(vec2(fi * 7.31 + 0.7, fi * 3.17 + 5.1));
      vec2 c = (rr * 2.0 - 1.0) * spread;
      float ri = sz * mix(0.55, 1.35, k_hash1(vec2(fi * 2.7 + 1.1, 11.3)));
      float d = length(p - c);
      // 直径盘 + 边缘略亮的「面包圈」外缘（真实散景特征）
      float disc = 1.0 - smoothstep(ri * max(0.12, 1.0 - 0.78 * P3), ri, d);
      float rim = smoothstep(ri * 0.52, ri * 0.94, d) *
                  (1.0 - smoothstep(ri * 0.94, ri * 1.05, d));
      v = max(v, disc * mix(1.0, 0.60, rr.x * clamp(P2, 0.0, 1.0)) + rim * 0.45);
    }
    return clamp(v * 1.12, 0.0, 1.0);
}
`,272:`float evalType(vec2 p, vec2 uv){
    float len = max(P0, 0.06);
    float th = max(P1, 0.003);
    float ax = abs(p.x), ay = abs(p.y);
    // 横向拉丝：沿 x 指数衰减 × 沿 y 极窄的锐利截面（变形镜头光晕）
    float streak = exp(-ax / len) * exp(-pow(ay / th, 1.35)) * 1.25;
    float core = exp(-pow(length(p) / max(P2, 0.01), 2.0));
    float v = max(streak, core);
    if(P3 > 0.02){
      v = max(v, P3 * exp(-ay / (len * 0.30)) *
                exp(-pow(ax / (th * 1.7), 1.7)));
    }
    return clamp(v, 0.0, 1.0);
}
`,273:`float evalType(vec2 p, vec2 uv){
    // 光源固定在画面下方中心 → 向上发散的光柱（丁达尔 / 神光）
    vec2 dir = p - vec2(0.0, -0.95);
    float d = length(dir);
    float a = atan(dir.x, dir.y);
    float n = floor(max(P0, 4.0));
    float ang = max(P1, 0.12);
    float win = 1.0 - smoothstep(ang * 0.55, ang, abs(a));
    // 「光柱数」按可见锥（±张角）均分 —— 若按整圈 2π 均分，锥内只剩 1~2 条，
    // 参数名与画面完全对不上（v0.12 修）
    float seg = (2.0 * ang) / max(n, 2.0);
    float k = floor(a / seg + 0.5);
    float ac = k * seg;
    float sh = pow(max(cos((a - ac) / seg * PI), 0.0), max(1.1, 3.6 * P3));
    float fade = exp(-d / max(P2, 0.15)) * smoothstep(0.0, 0.07, d);
    float brk = 1.0 - clamp(P4, 0.0, 1.0) * (1.0 - k_fbmP(p * 2.6 + vec2(0.0, 3.0), 3, 0.5));
    return clamp(sh * fade * win * brk * 2.4, 0.0, 1.0);
}
`,274:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float a = atan(p.y, p.x);
    float n = floor(max(P0, 3.0));
    // 半径被角向正弦扰动 → 同心环变成波浪环
    float rw = r - max(P1, 0.0) * 0.16 * sin(a * n + P2);
    float rings = floor(max(P4, 2.0));
    float t = rw * rings;
    float dl = abs(fract(t + 0.5) - 0.5) / rings;   // 到最近环线的径向距离
    float w = max(P3, 0.0015);
    float v = 1.0 - smoothstep(w, w * 2.2, dl);
    v *= 1.0 - smoothstep(0.90, 1.0, r);
    return clamp(v, 0.0, 1.0);
}
`,289:`float evalType(vec2 p, vec2 uv){
    // 焦外的散焦光斑 = 光圈形状（多边形）——中心区域「合焦」光斑小，
    // 越靠画面边缘散焦越严重（光斑变大），这是真实景深的视觉特征。
    float n = floor(max(P0, 4.0));
    float inFocus = clamp(P1, 0.0, 0.95);
    float gain = max(P2, 0.2);
    float blades = floor(max(P3, 3.0));
    float v = 0.0;
    for(int i = 0; i < 28; i++){
      if(float(i) >= n) break;
      float fi = float(i);
      vec2 rr = k_hash2(vec2(fi * 5.13 + 0.31, fi * 2.71 + 7.93));
      vec2 c = (rr * 2.0 - 1.0) * 0.90;
      float rc = length(c);
      // 散焦程度：离画面中心越远 → 光斑越大
      float defocus = clamp((rc - inFocus) / max(1.0 - inFocus, 0.15), 0.0, 1.0);
      float ri = 0.042 * mix(1.0, 1.0 + gain, defocus);
      float d = k_ngonDist(p - c, blades, ri);
      float disc = k_fillD(d, ri * 0.55);
      float rim  = k_strokeD(d, ri * 0.12, ri * 0.07);
      float amp  = mix(0.58, 1.0, rr.x);
      v = max(v, disc * amp + rim * 0.42);
    }
    return clamp(v * max(P4, 0.05), 0.0, 1.0);
}
`,290:`float evalType(vec2 p, vec2 uv){
    // 镜头色散在灰度域的表现：同一圈环线被错开成 3 条（R/G/B 分离）。
    // 色散量随视场（半径）线性增大 —— 真实镜头边角色散最明显。
    float r = length(p);
    float rings = floor(max(P0, 3.0));
    float rr = r * rings;
    float k  = floor(rr);
    float rc = (k + 0.5) / rings;                 // 该环所在半径
    float dr = (rr - k - 0.5) / rings;            // 到环线的径向距离
    float disp = max(P1, 0.0) * rc * 0.16;
    float w = max(P2, 0.0012);
    float a = k_strokeD(dr - disp, w,        w * 0.60);
    float b = k_strokeD(dr + disp, w,        w * 0.60);
    float m = k_strokeD(dr,        w * 1.30, w * 0.70);
    float v = max(m, max(a, b) * 0.72);
    v *= 1.0 - smoothstep(0.84, 1.00, r);          // 外圈淡出
    v *= smoothstep(max(P4, 0.0), max(P4, 0.0) + 0.06, r);   // 中心留白
    return clamp(v * max(P3, 0.05), 0.0, 1.0);
}
`};export{e as default};