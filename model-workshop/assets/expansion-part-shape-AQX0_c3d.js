var e={8:`float evalType(vec2 p, vec2 uv){
          // Polygon: 边数P0 半径P1 旋转P2 羽化P3
    vec2 q = k_rot2(p, -P2);
    float d = k_ngonDist(q, max(floor(P0 + 0.5), 3.0), P1);
    return 1.0 - smoothstep(-P3, P3, d);
  
}
`,9:`float evalType(vec2 p, vec2 uv){
          // Star: 角数P0 内径比P1 半径P2 羽化P3（直线边精确星形）
    float a = atan(p.y, p.x);
    float n = max(floor(P0 + 0.5), 3.0);
    float seg = PI2 / n;
    float B = seg * 0.5;
    vec2 T1 = vec2(P2, 0.0);
    vec2 V  = P2 * P1 * vec2(cos(B), sin(B));
    vec2 T2 = P2 * vec2(cos(seg), sin(seg));
    vec2 q = k_rot2(p, -floor(a / seg) * seg);
    float aL = atan(q.y, q.x);
    float s = aL < B ? k_cross2(V - T1, q - T1) : k_cross2(T2 - V, q - V);
    return smoothstep(-P3 * 2.0, P3 * 2.0, s);
  
}
`,10:`float evalType(vec2 p, vec2 uv){
         // RoundedRect: 宽P0 高P1 圆角P2 羽化P3
    vec2 q = abs(p) - vec2(P0, P1) + vec2(P2);
    float d = length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - P2;
    return 1.0 - smoothstep(-P3, P3, d);
  
}
`,11:`float evalType(vec2 p, vec2 uv){
         // Cross: 臂宽P0 臂长P1 羽化P2
    float d = min(k_sdSeg(p, vec2(-P1, 0.0), vec2(P1, 0.0)),
                  k_sdSeg(p, vec2(0.0, -P1), vec2(0.0, P1)));
    d -= P0;
    return 1.0 - smoothstep(-P2, P2, d);
  
}
`,12:`float evalType(vec2 p, vec2 uv){
         // Crescent: 半径P0 偏移P1 羽化P2
    float d1 = length(p) - P0;
    float d2 = length(p - vec2(P1 * 0.6, 0.0)) - P0;
    float d = max(d1, -d2);
    return 1.0 - smoothstep(-P2, P2, d);
  
}
`,13:`float evalType(vec2 p, vec2 uv){
         // Gear: 齿数P0 半径P1 齿深P2 内孔P3
    float a = atan(p.y, p.x);
    float d = length(p);
    float rr = P1 + P2 * cos(a * floor(P0 + 0.5));
    float v = 1.0 - smoothstep(-0.008, 0.008, d - rr);
    if(P3 > 0.001) v *= smoothstep(P3 - 0.008, P3 + 0.008, d);
    return v;
  
}
`,44:`float evalType(vec2 p, vec2 uv){
    vec2 q = p / vec2(max(P0, 0.01), max(P1, 0.01));
    float d = (length(q) - 1.0) * min(P0, P1);
    return k_fillD(d, P2);
}
`,45:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, -P2);
    float d = k_sdSeg(q, vec2(-P0, 0.0), vec2(P0, 0.0)) - P1;
    return k_fillD(d, P3);
}
`,46:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, -P3);
    float d = k_ngonDist(q, floor(max(P0, 3.0)), max(P1, 0.01)) - P2;
    return k_fillD(d, 0.006);
}
`,47:`float evalType(vec2 p, vec2 uv){
    float n = max(P0, 2.0);
    vec2 q = abs(p) / max(P1, 0.01);
    float f = pow(pow(q.x, n) + pow(q.y, n), 1.0 / n) - 1.0;
    return k_fillD(f * max(P1, 0.01), P2);
}
`,48:`float evalType(vec2 p, vec2 uv){
    float r = length(p) / max(P0, 0.01);
    return clamp(exp(-pow(r / max(P1, 0.01), 2.0 * max(P2, 0.2))), 0.0, 1.0);
}
`,49:`float evalType(vec2 p, vec2 uv){
    float t = clamp(1.0 - length(p) / max(P0, 0.01), 0.0, 1.0);
    float e = mix(1.0, 2.0, P1) * max(P2, 0.2);
    return pow(t, e);
}
`,50:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, -P2);
    float m = max(abs(q.x), abs(q.y)) / max(P0, 0.01);
    return pow(clamp(1.0 - m, 0.0, 1.0), max(P1, 0.2));
}
`,51:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x) + P3;
    float k = max(P2, 1.0);
    float shape = (k < 1.5) ? 1.0 : (0.55 + 0.45 * abs(cos(a * k * 0.5)));
    float rr = P0 * shape;
    float t = clamp(1.0 - length(p) / max(rr, 0.001), 0.0, 1.0);
    return pow(t, max(P1, 1.0));
}
`,52:`float evalType(vec2 p, vec2 uv){
    float n = k_fbmP(p * P2, 4, 0.5) * 2.0 - 1.0;
    float rr = P0 + n * P1;
    return k_fillD(length(p) - rr, P3);
}
`,53:`float evalType(vec2 p, vec2 uv){
    float d = 1e3;
    for(int i = 0; i < 5; i++){
      float fi = float(i);
      float a = fi * 2.399 + 0.7;
      vec2 o = vec2(cos(a), sin(a)) * (P0 * 0.55);
      float rr = P0 * (0.5 + 0.42 * k_hash1(vec2(fi, 3.1)));
      d = k_smin(d, length(p - o) - rr, P1);
    }
    d = k_smin(d, length(p) - P0 * 0.78, P1);
    return k_fillD(d, P2);
}
`,54:`float evalType(vec2 p, vec2 uv){
    float d = length(p) - P0;
    float n = floor(max(P1, 3.0));
    for(int i = 0; i < 24; i++){
      if(float(i) >= n) break;
      float a = PI2 * float(i) / n + k_hash1(vec2(float(i), 9.3)) * 1.2;
      float len = P0 * (1.0 + k_hash1(vec2(float(i), 4.7)) * P2);
      vec2 tip = vec2(cos(a), sin(a)) * len;
      float w = P0 * (0.26 + 0.24 * k_hash1(vec2(float(i), 1.7)));
      d = min(d, k_sdSeg(p, vec2(0.0), tip) - w);
    }
    return k_fillD(d, P3);
}
`,55:`float evalType(vec2 p, vec2 uv){
    float base = mix(length(p), max(abs(p.x), abs(p.y)), P3);
    float j = (k_fbmP(p * P2, 3, 0.5) * 2.0 - 1.0) * P1
            + (k_turb(p * P2 * 0.55, 3) - 0.5) * P1 * 0.7;
    return k_fillD(base - P0 + j, 0.006);
}
`,56:`float evalType(vec2 p, vec2 uv){
    int mode = int(floor(P0 + 0.5));
    float s = max(P1, 0.01);
    if(mode == 0){
      vec2 q = p / s;
      float f = pow(q.x*q.x + q.y*q.y - 1.0, 3.0) - q.x*q.x*q.y*q.y*q.y;
      return k_fillD(k_sdfFromImplicit(f), P2);
    }
    if(mode == 1){
      float R = s * 0.95, off = s * 0.55;
      float d = k_smax(length(p - vec2(0.0, off)) - R,
                     length(p + vec2(0.0, off)) - R, 0.02);
      return k_fillD(d, P2);
    }
    float R = s * 0.45;
    vec2 A = vec2(0.0, s * 0.98);
    vec2 B = vec2(R * 0.95, -s * 0.18);
    vec2 Cc = vec2(-R * 0.95, -s * 0.18);
    float c1 = k_cross2(B - A, p - A) / length(B - A);
    float c2 = k_cross2(Cc - B, p - B) / length(Cc - B);
    float c3 = k_cross2(A - Cc, p - Cc) / length(A - Cc);
    float tri = max(max(-c1, -c2), -c3);
    float disc = length(p - vec2(0.0, -s * 0.34)) - R;
    return k_fillD(k_smin(disc, tri, 0.03), P2);
}
`,57:`float evalType(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, -P3);
    float d = k_ngonDist(q, floor(max(P1, 3.0)), P0);
    return clamp(-d / max(P2, 0.001), 0.0, 1.0);
}
`,58:`float evalType(vec2 p, vec2 uv){
    float d = k_ngonDist(p, floor(max(P0, 3.0)), P1);
    float cut = (k_fbmP(p * P2, 4, 0.5) - 0.5) * P3;
    return k_fillD(d - cut, 0.006);
}
`,59:`float evalType(vec2 p, vec2 uv){
    float d = abs(abs(length(p) - P0) - P1);
    float v = 1.0 - smoothstep(0.0, max(P2, 0.002), d);
    return pow(v, max(P3, 0.2));
}
`,60:`float evalType(vec2 p, vec2 uv){
    float t = clamp((p.y + P2) / (2.0 * max(P2, 0.01)), 0.0, 1.0);
    float hw = mix(P1, P0, t);
    float body = max(abs(p.x) - hw, -p.y - P2);
    if(P3 > 0.001){
      float R = (P0 * P0 + P3 * P3) / (2.0 * P3);
      float dc = length(p - vec2(0.0, P2 - P3 + R)) - R;
      body = max(body, min(p.y - P2, dc));
    }else{
      body = max(body, p.y - P2);
    }
    return k_fillD(body, P4);
}
`,61:`float evalType(vec2 p, vec2 uv){
    float d = 1e3;
    float n = floor(max(P0, 3.0));
    for(int i = 0; i < 32; i++){
      if(float(i) >= n) break;
      float a = PI2 * float(i) / n + k_hash1(vec2(float(i), 2.3)) * 0.4;
      float len = P1 * (1.0 - P2 * k_hash1(vec2(float(i), 8.1)));
      float w = P3 * (1.0 - 0.5 * k_hash1(vec2(float(i), 5.5)));
      vec2 tip = vec2(cos(a), sin(a)) * len;
      d = min(d, k_sdSeg(p, vec2(0.0), tip) - w * 0.5);
    }
    d = min(d, length(p) - P3 * 1.4);
    return k_fillD(d, P4);
}
`,275:`float evalType(vec2 p, vec2 uv){
    float n = floor(max(P0, 2.0));
    float spread = clamp(P1, 0.15, 0.95);
    float str = max(P2, 0.03);
    float f = 0.0;
    for(int i = 0; i < 10; i++){
      if(float(i) >= n) break;
      vec2 c = k_hash2(vec2(float(i) * 5.13 + 0.9, float(i) * 2.71 + 3.3)) * 2.0 - 1.0;
      c *= spread;
      float d2 = dot(p - c, p - c);
      f += str / max(d2, 0.003);      // 反平方势场：球与球自然融合（不像硬圆那样生硬相交）
    }
    float th = max(P3, 0.1);
    float so = max(P4, 0.02);
    return clamp(smoothstep(th - so, th + so, f), 0.0, 1.0);
}
`,276:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float r = length(p);
    float n = floor(max(P0, 3.0));
    // |cos(n·a/2)| 在 [0,2π) 上恰好有 n 个瓣（奇偶都成立）
    float pet = pow(max(abs(cos(n * 0.5 * a + P2)), 0.0), max(P3, 0.05));
    float R = max(P1, 0.1) * (0.30 + 0.70 * pet);
    float body = k_fillD(r - R, 0.004);
    float edge = k_strokeD(r - R, max(P4, 0.0012), 0.003);
    float core = k_fillD(r - max(P1, 0.1) * 0.16, 0.004);
    return clamp(max(max(body, edge), core), 0.0, 1.0);
}
`,277:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float r = length(p);
    float k = floor(max(P3, 3.0));
    float sharp = max(P1, 4.0);
    // 主臂：|cos(k·a/2)| 的尖峰 × 径向指数衰减
    float main = pow(max(abs(cos(k * a * 0.5)), 0.0), sharp) * exp(-r / max(P0, 0.05));
    // 副臂：角向错开半个步距、更短更细（四芒星的斜向短芒）
    float side = pow(max(abs(cos(k * (a + PI / (2.0 * k)) * 0.5)), 0.0), sharp * 1.35) *
                 exp(-r / (max(P0, 0.05) * 0.55));
    float core = exp(-pow(r / max(P2, 0.01), 2.0));
    float v = max(max(main, side), core);
    float tw = 0.70 + 0.30 * sin(u_time * max(P4, 0.0) * 2.4 + 1.2);
    return clamp(v * mix(1.0, tw, 0.9), 0.0, 1.0);
}
`,291:`float evalType(vec2 p, vec2 uv){
    // 实心箭头：等腰三角头 + 矩形杆，尖端朝上，中心偏下摆放。
    float L  = max(P0, 0.12);
    float HW = max(P1, 0.06);
    float sw = max(P2, 0.008);
    float sl = max(P3, 0.0);
    float sf = max(P4, 0.002);
    vec2 q = p - vec2(0.0, -0.16);
    // 三角头（顶点在 q.y = L，底边在 q.y = 0）
    float head = max(max(-q.y, q.y - L), abs(q.x) - HW * clamp(q.y / L, 0.0, 1.0));
    // 矩形杆
    float shaft = max(abs(q.x) - sw, max(-(q.y + sl), q.y));
    float d = min(head, shaft);
    return clamp(k_fillD(d, sf), 0.0, 1.0);
}
`,292:`float evalType(vec2 p, vec2 uv){
    // 拼图块轮廓：方形四边中点各挂一个圆凸耳，上/左凸、下/右凹，相邻块正好咬合。
    float n = floor(max(P0, 1.0));
    vec2 g = p * n;
    vec2 id = floor(g + 0.5);
    vec2 lc = (g - id) * 2.0;                       // -1..1 局部坐标
    float R = clamp(P2, 0.4, 0.96);
    float k = max(P1, 0.04) * 0.5;
    float sq = max(abs(lc.x), abs(lc.y)) - R;
    float up = length(vec2(lc.x, lc.y - R)) - k;    // 上边凸
    float lf = length(vec2(lc.x + R, lc.y)) - k;    // 左边凸
    float dn = length(vec2(lc.x, lc.y + R)) - k;    // 下边凹（挖掉）
    float rt = length(vec2(lc.x - R, lc.y)) - k;    // 右边凹（挖掉）
    float d = k_smin(k_smin(sq, up, 0.16), lf, 0.16);   // 方块 ∪ 上凸 ∪ 左凸
    d = max(d, -dn);                                 // − 下凸（变成凹口）
    d = max(d, -rt);                                 // − 右凸
    // 线宽按 p 单位给：lc 相对 p 被放大 2n 倍（lc = (g-id)*2，g = p*n），
    // 所以这里要乘回去，否则默认值下描边只有 0.1~0.3 像素 = 看不见。
    float sc = 2.0 * n;
    float w  = min(max(P3, 0.0018) * sc, 0.30);
    float sf = min(max(P4, 0.002) * sc, w * 0.9);
    float v = k_strokeD(d, w, sf);
    return clamp(v, 0.0, 1.0);
}
`};export{e as default};