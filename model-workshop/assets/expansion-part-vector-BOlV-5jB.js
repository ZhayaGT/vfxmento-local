var e={171:`vec3 getVec(vec2 p, vec2 uv){
    vec2 dir = k_curlN(uv * P0, 0.02);
    float m = length(dir);
    vec2 d = dir / max(m, 1e-5);
    return vec3(d * 0.5 + 0.5, clamp(m * P1, 0.0, 1.0));
}
`,172:`vec3 getVec(vec2 p, vec2 uv){
    vec2 dir = vec2(0.0);
    vec2 q = uv * P0;
    float amp = 1.0;
    for(int i = 0; i < 4; i++){
      if(float(i) >= floor(P2)) break;
      dir += k_curlN(q, 0.02) * amp;
      q *= 2.1;
      amp *= 0.55;
    }
    float m = length(dir);
    vec2 d = dir / max(m, 1e-5);
    return vec3(d * 0.5 + 0.5, clamp(m * P1, 0.0, 1.0));
}
`,173:`vec3 getVec(vec2 p, vec2 uv){
    vec2 dir = normalize(p + vec2(1e-5));
    dir *= mix(1.0, -1.0, P1);
    float fade = clamp(1.0 - length(p) / max(P2, 0.01), 0.0, 1.0);
    return vec3(dir * 0.5 * P0 * fade + 0.5, fade);
}
`,174:`vec3 getVec(vec2 p, vec2 uv){
    vec2 q = k_rot2(p, P2);
    vec2 dir = vec2(-q.y, q.x) / max(length(q), 1e-4);
    float fade = clamp(1.0 - length(p) / max(P1, 0.01), 0.0, 1.0);
    return vec3(dir * 0.5 * P0 * fade + 0.5, fade);
}
`,175:`vec3 getVec(vec2 p, vec2 uv){
    vec2 base = vec2(cos(P0), sin(P0));
    float w = (k_fbmP(uv * P2, 4, 0.5) * 2.0 - 1.0) * P1;
    float s = k_fbmP(uv * P2 + vec2(7.7, 3.1), 4, 0.5);
    vec2 dir = vec2(cos(P0 + w), sin(P0 + w));
    return vec3(dir * 0.5 + 0.5, clamp(s, 0.0, 1.0));
}
`,176:`vec3 getVec(vec2 p, vec2 uv){
    float a = atan(p.y, p.x);
    float r = length(p);
    vec2 radial = vec2(cos(a), sin(a));
    vec2 tang = vec2(-sin(a), cos(a));
    vec2 dir = normalize(mix(radial, tang, P0) + vec2(1e-5));
    float mod_ = clamp(0.5 + 0.5 * sin(r * P1 * 6.0) * P2, 0.0, 1.0);
    return vec3(dir * 0.5 * P2 * 0.5 + 0.5, mod_);
}
`,177:`vec3 getVec(vec2 p, vec2 uv){
    float e = 2.0 / min(u_res.x, u_res.y);
    vec2 q = uv * P0;
    float h  = k_fbmP(q, int(P1), 0.5);
    float hx = k_fbmP(q + vec2(e, 0.0), int(P1), 0.5);
    float hy = k_fbmP(q + vec2(0.0, e), int(P1), 0.5);
    float dx = (hx - h) * P2 * 60.0;
    float dy = (hy - h) * P2 * 60.0;
    vec3 n = normalize(vec3(-dx, -dy, 1.0));
    return n * 0.5 + 0.5;
}
`,178:`vec3 getVec(vec2 p, vec2 uv){
    vec2 q = k_warp(uv * P0, P1, 1.0);
    vec2 g = abs(fract(q * P2 / max(P0, 0.5)) - 0.5);
    float grid = 1.0 - smoothstep(0.42, 0.5, max(g.x, g.y));
    vec2 dv = q - uv * P0;
    vec2 dir = dv / max(length(dv), 1e-5);
    return vec3(dir * 0.5 * 0.5 + 0.5, grid);
}
`,179:`vec3 getVec(vec2 p, vec2 uv){
    vec2 q = uv * P0;
    float n1 = k_fbmP(q, 4, 0.5) * 2.0 - 1.0;
    float n2 = k_fbmP(q + vec2(7.7), 4, 0.5) * 2.0 - 1.0;
    float n3 = k_fbmP(q + vec2(13.3), 4, 0.5) * 2.0 - 1.0;
    vec3 d = vec3(n1, n2, n3 * P2);
    return clamp(d * 0.5 * P1 + vec3(0.5), 0.0, 1.0);
}
`,180:`vec3 getVec(vec2 p, vec2 uv){
    vec2 q = (P0 < 0.5) ? uv : (p * 0.5 + 0.5);
    vec2 v = clamp(q * P1 + (1.0 - P1) * 0.5, 0.0, 1.0);
    return vec3(v, clamp(length(p), 0.0, 1.0));
}
`};export{e as default};