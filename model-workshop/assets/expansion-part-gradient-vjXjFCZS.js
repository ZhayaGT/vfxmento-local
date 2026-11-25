var e={22:`float evalType(vec2 p, vec2 uv){
         // LinearGradient: 角度P0 偏移P1
    vec2 q = k_rot2(uv - 0.5, P0);
    return clamp(q.y + 0.5 + P1 * 0.5, 0.0, 1.0);
  
}
`,23:`float evalType(vec2 p, vec2 uv){
         // Sweep: 偏移P0 幂P1
    float a = atan(p.y, p.x) / PI2 + 0.5;
    return pow(fract(a - P0), P1);
  
}
`,24:`float evalType(vec2 p, vec2 uv){
         // SquareGradient: 尺寸P0 幂P1
    float m = max(abs(p.x), abs(p.y)) / max(P0, 0.01);
    return pow(clamp(1.0 - m, 0.0, 1.0), P1);
  
}
`,87:`float evalType(vec2 p, vec2 uv){
    float t = clamp((abs(p.x) + abs(p.y)) / max(P0, 0.01), 0.0, 1.0);
    return pow(t, max(P1, 0.2));
}
`,88:`float evalType(vec2 p, vec2 uv){
    int mode = int(floor(P0 + 0.5));
    float d;
    if(mode == 0){
      d = length(p);
    }else if(mode == 1){
      d = max(abs(p.x), abs(p.y));
    }else if(mode == 2){
      float a = atan(p.y, p.x);
      d = length(p) / max(pow(abs(cos(a * 2.5)), 0.45), 0.15);
    }else{
      d = abs(k_ngonDist(p, floor(max(P3, 3.0)), 0.0));
    }
    float t = clamp(d / max(P1, 0.01), 0.0, 1.0);
    return pow(1.0 - t, max(P2, 0.2));
}
`,89:`float evalType(vec2 p, vec2 uv){
    float r = length(p) / max(P0, 0.01);
    float v = 1.0 - smoothstep(P1, 1.0, r);
    return pow(clamp(v, 0.0, 1.0), max(P2, 0.2));
}
`,90:`float evalType(vec2 p, vec2 uv){
    float r = length(p);
    float t = clamp(abs(r - P0) / max(P1, 0.005), 0.0, 1.0);
    return mix(t, 1.0 - t, P2);
}
`,91:`float evalType(vec2 p, vec2 uv){
    float n = floor(max(P0, 2.0));
    float mn = 2.0, mx = -2.0, acc = 0.0, cnt = 0.0;
    for(int i = 0; i < 4; i++){
      if(float(i) >= n) break;
      vec2 q = k_rot2(uv - 0.5, P1 + float(i) * PI2 / n);
      float t = clamp(q.y + 0.5, 0.0, 1.0);
      mn = min(mn, t); mx = max(mx, t); acc += t; cnt += 1.0;
    }
    int mode = int(floor(P2 + 0.5));
    if(mode == 0) return mn;
    if(mode == 1) return mx;
    return acc / max(cnt, 1.0);
}
`,92:`float evalType(vec2 p, vec2 uv){
    float a = atan(p.y, p.x) - P0 - P2 * clamp(length(p), 0.0, 1.0);
    float t = mod(a + PI * 3.0, PI2) / PI2;
    float w = max(P1, 0.05) / PI2;
    return clamp(t / w, 0.0, 1.0);
}
`,93:`float evalType(vec2 p, vec2 uv){
    float r = clamp(length(p) / 1.3, 0.0, 1.0);
    float steps = max(floor(P0), 2.0);
    float x = r * steps;
    float q = floor(x) + smoothstep(1.0 - clamp(P1, 0.0, 0.98), 1.0, fract(x));
    float t = clamp(q / steps, 0.0, 1.0);
    return mix(t, 1.0 - t, P2);
}
`};export{e as default};