var e={5:`float evalType(vec2 p, vec2 uv){
          // Concentric: 频率P0 柔和P1 相位P2
    float d = length(p) * P0 * PI2 + P2;
    float v = 0.5 + 0.5 * sin(d);
    return k_sstepW(0.5, P1, v);
  
}
`,21:`float evalType(vec2 p, vec2 uv){
         // Ripple: 频率P0 柔和P1 速度P2
    float d = length(p);
    float v = 0.5 + 0.5 * sin(d * P0 * PI2 - u_time * P2 * PI2);
    return k_sstepW(0.5, P1, v);
  
}
`,184:`float evalType(vec2 p, vec2 uv){
    float N = max(floor(P0), 1.0);
    float M = max(floor(P1), 1.0);
    vec2 g = vec2(uv.x * N, uv.y * M);
    vec2 cell = floor(g);
    vec2 lc = fract(g);
    float idx = cell.y * N + cell.x;
    float total = max(N * M, 1.0);
    float ph = (idx + 0.5) / total;
    float rad = 0.1 + 0.34 * ph;
    float blob = k_fillD(length(lc - 0.5) - rad, 0.008);
    float n = k_fbmP(lc * 4.0 + idx * 7.0, 3, 0.5);
    float box = k_fillD(k_sdBox(lc - 0.5, vec2(0.5 - P2)), 0.004);
    return clamp(blob * (0.45 + 0.55 * n) + box * 0.22, 0.0, 1.0);
}
`,190:`float evalType(vec2 p, vec2 uv){
    float rc = k_fillD(length(p) - P0, 0.006);
    float gc = 1.0 - smoothstep(0.0, 0.03, abs(length(p) - P0 * 1.35));
    float bc = k_fbmP(uv * P1, 4, 0.5);
    float ac = (mod(floor(uv.x * P2) + floor(uv.y * P2), 2.0) < 0.5) ? 1.0 : 0.0;
    int ch = int(floor(P3 + 0.5));
    if(ch == 0) return rc;
    if(ch == 1) return gc;
    if(ch == 2) return bc;
    if(ch == 3) return ac;
    return clamp(rc * 0.34 + gc * 0.28 + bc * 0.24 + ac * 0.14, 0.0, 1.0);
}
`};export{e as default};