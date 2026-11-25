var e={181:`float evalType(vec2 p, vec2 uv){
    float th = clamp(P1 + u_time * 0.0, 0.0, 1.0);
    float v = k_fbmP(uv * P0, int(P2), 0.5);
    float m = smoothstep(th - 0.01, th + 0.01, v);
    return mix(m, 1.0 - m, P3);
}
`,182:`float evalType(vec2 p, vec2 uv){
    float r = length(p) / max(P0, 0.01);
    float n = k_fbmP(uv * P1, 4, 0.5) * 2.0 - 1.0;
    float t = r + n * P2 * 0.5;
    return clamp(1.0 - smoothstep(1.0 - P3, 1.0 + P3, t), 0.0, 1.0);
}
`,183:`float evalType(vec2 p, vec2 uv){
    float v = k_fbmP(uv * P0, int(P3), 0.5);
    return clamp(1.0 - smoothstep(0.0, max(P2, 0.002), abs(v - P1)), 0.0, 1.0);
}
`,185:`float evalType(vec2 p, vec2 uv){
    int shape = int(floor(P0 + 0.5));
    float d;
    if(shape == 0)      d = length(p) - P1;
    else if(shape == 1) d = k_sdBox(p, vec2(P1));
    else if(shape == 2) d = k_ngonDist(p, floor(max(P2, 3.0)), P1);
    else {
      float a = atan(p.y, p.x);
      d = length(p) - P1 * (0.5 + 0.5 * abs(cos(a * 2.5)));
    }
    if(P3 > 0.5) return k_fillD(d, 0.006);
    return clamp(d / max(P1 * 2.0, 0.01) + 0.5, 0.0, 1.0);
}
`,186:`float evalType(vec2 p, vec2 uv){
    int shape = int(floor(P0 + 0.5));
    float d;
    if(shape == 0)      d = length(p) - P1;
    else if(shape == 1) d = k_sdBox(p, vec2(P1));
    else if(shape == 2) d = k_ngonDist(p, floor(max(P3, 3.0)), P1);
    else {
      float a = atan(p.y, p.x);
      d = length(p) - P1 * (0.5 + 0.5 * abs(cos(a * 2.5)));
    }
    return 1.0 - smoothstep(0.0, max(P2, 0.002), abs(d));
}
`,187:`float evalType(vec2 p, vec2 uv){
    int shape = int(floor(P0 + 0.5));
    float d;
    if(shape == 0)      d = length(p) - P1;
    else if(shape == 1) d = k_sdBox(p, vec2(P1));
    else if(shape == 2) d = k_ngonDist(p, floor(max(P3, 3.0)), P1);
    else {
      float a = atan(p.y, p.x);
      d = length(p) - P1 * (0.5 + 0.5 * abs(cos(a * 2.5)));
    }
    float t = clamp(-d / max(P1, 0.001), 0.0, 1.0);
    return pow(t, max(P2, 0.2));
}
`,188:`float evalType(vec2 p, vec2 uv){
    float R = max(P0, 0.01);
    float r = clamp(length(p) / R, 0.0, 1.0);
    float nz = sqrt(max(1.0 - r * r, 0.0));
    float f = 1.0 - nz;
    float v = smoothstep(0.0, max(P1, 0.005) + 0.001, f);
    return pow(clamp(v, 0.0, 1.0), max(P2, 0.2)) * ((r <= 1.0) ? 1.0 : 0.0);
}
`,189:`float evalType(vec2 p, vec2 uv){
    int s = int(floor(P3 + 0.5));
    float src;
    if(s == 0)      src = clamp(length(p) * 0.8, 0.0, 1.0);
    else if(s == 1) src = clamp(uv.x, 0.0, 1.0);
    else            src = k_fbmP(uv * 5.0, 4, 0.5);
    float v = clamp((src - P0) / max(P1 - P0, 0.01), 0.0, 1.0);
    return pow(v, max(P2, 0.05));
}
`};export{e as default};