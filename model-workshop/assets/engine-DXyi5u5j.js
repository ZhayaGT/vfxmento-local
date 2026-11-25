import{a as e,c as t,d as n,f as r,i,l as a,n as o,o as s,s as c,t as l}from"./postfx-BrvbMODJ.js";import{A as u,B as d,C as f,E as p,S as m,T as h,W as g,X as _,h as v,k as y,v as b}from"./slash-FP9Fq8WB.js";import{_ as x,g as S,h as C,i as w,l as T,m as E,p as D,r as O}from"./generators-CFrLm8uj.js";function k(e){let t=e.compId,n=`#undef p0
#undef p1
#undef p2
#undef p3
#undef p4
#undef p5
#undef p6
#undef p7
#define PI2 6.28318530718
#define P0 u_p[0]
#define P1 u_p[1]
#define P2 u_p[2]
#define P3 u_p[3]
#define P4 u_p[4]
#define P5 u_p[5]
#define P6 u_p[6]
#define P7 u_p[7]
`+E.core;for(let e of E.deps[t]||[])n+=`
`+(E.help[e]||``);if(n+=`
`+E.src[t],c(e)?.wrapHash&&(n=`vec2 o_latticeHashPeriod = vec2(0.0);
`+n.replace(`float k_hash1(vec2 p){`,`float k_hash1(vec2 p){
  if (all(greaterThan(o_latticeHashPeriod, vec2(0.0)))) p = mod(p, o_latticeHashPeriod);`),e.id===`GridMosaic`)){let e=E.src[t];n=n.slice(0,n.length-e.length)+`
float o_tileFbmP(vec2 p, int octaves, float gain){
  if (any(lessThanEqual(o_latticeHashPeriod, vec2(0.0)))) return k_fbmP(p, octaves, gain);
  vec2 saved = o_latticeHashPeriod;
  vec2 period = saved * 0.5;
  float value = 0.0, amplitude = 0.5, total = 0.0;
  for(int i = 0; i < 8; i++){
    if(i >= octaves) break;
    o_latticeHashPeriod = period;
    value += k_perlin(p) * amplitude;
    total += amplitude;
    p *= 2.0; period *= 2.0; amplitude *= gain;
  }
  o_latticeHashPeriod = saved;
  return value / max(total, 1.0e-5);
}
`+e.replaceAll(`k_fbmP(`,`o_tileFbmP(`)}return n}var A=`
uniform float o_params[8];
/* ★ 种子偏移（2026-10-08 追加）：原版公式无 seed 概念，本工程在哈希输入端注入一个
   由 layer.seed 哈希而来的二维偏移 —— seed=0 ⇒ 偏移为零 ⇒ 与原版逐像素一致；
   seed≠0 ⇒ 等效采样域平移 ⇒ 噪声/元胞族换一副图案（几何图形类不用哈希，天然不受影响）。 */
uniform vec2 o_seedOff;

// ============================
// ユーティリティ関数
// ============================
float o_hash1(float p) {
    p += o_seedOff.x + o_seedOff.y;
    p = fract(p * 0.1031);
    p *= p + 33.33;
    p *= p + p;
    return fract(p);
}

float o_hash1v2(vec2 p) {
    p += o_seedOff;
    vec3 p3v = fract(vec3(p.xyx) * 0.13);
    p3v += dot(p3v, p3v.yzx + 3.333);
    return fract((p3v.x + p3v.y) * p3v.z);
}

vec2 o_hash2v2(vec2 p) {
    p += o_seedOff;
    return fract(sin(vec2(dot(p, vec2(127.1, 311.7)),
                          dot(p, vec2(269.5, 183.3)))) * 43758.5453);
}

// ============================
// ノイズ関数群
// ============================

// Value Noise
float o_valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(o_hash1v2(i + vec2(0,0)), o_hash1v2(i + vec2(1,0)), u.x),
               mix(o_hash1v2(i + vec2(0,1)), o_hash1v2(i + vec2(1,1)), u.x), u.y);
}

// Gradient Noise (Perlin-like)
float o_perlin(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = o_hash1v2(i + vec2(0,0)) * 6.2831853;
    float b = o_hash1v2(i + vec2(1,0)) * 6.2831853;
    float c = o_hash1v2(i + vec2(0,1)) * 6.2831853;
    float d = o_hash1v2(i + vec2(1,1)) * 6.2831853;
    float va = dot(vec2(cos(a), sin(a)), f - vec2(0,0));
    float vb = dot(vec2(cos(b), sin(b)), f - vec2(1,0));
    float vc = dot(vec2(cos(c), sin(c)), f - vec2(0,1));
    float vd = dot(vec2(cos(d), sin(d)), f - vec2(1,1));
    return mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y) * 0.5 + 0.5;
}

// FBM (Fractal Brownian Motion)
float o_fbm(vec2 p, int octaves, float lacunarity, float gain) {
    float value = 0.0;
    float amplitude = 0.5;
    float frequency = 1.0;
    for (int i = 0; i < 12; i++) {
        if (i >= octaves) break;
        value += amplitude * o_perlin(p * frequency);
        frequency *= lacunarity;
        amplitude *= gain;
    }
    return value;
}

// Simplex Noise 2D
vec3 o_mod289v3(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec2 o_mod289v2(vec2 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec3 o_permute3(vec3 x) { return o_mod289v3(((x * 34.0) + 10.0) * x); }

float o_snoise(vec2 v) {
    const vec4 C = vec4(0.211324865405187, 0.366025403784439, -0.577350269189626, 0.024390243902439);
    vec2 i  = floor(v + dot(v, C.yy));
    vec2 x0 = v - i + dot(i, C.xx);
    vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
    vec4 x12 = x0.xyxy + C.xxzz;
    x12.xy -= i1;
    i = o_mod289v2(i);
    vec3 p = o_permute3(o_permute3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
    vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
    m = m * m * m * m;
    vec3 x2 = 2.0 * fract(p * C.www) - 1.0;
    vec3 h = abs(x2) - 0.5;
    vec3 ox = floor(x2 + 0.5);
    vec3 a0 = x2 - ox;
    m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
    vec3 g;
    g.x  = a0.x  * x0.x  + h.x  * x0.y;
    g.yz = a0.yz * x12.xz + h.yz * x12.yw;
    return 130.0 * dot(m, g) * 0.5 + 0.5;
}

// Voronoi Distance
float o_voronoiDist(vec2 p, float jitter) {
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float minDist = 8.0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 nb = vec2(float(x), float(y));
            vec2 pt = o_hash2v2(pi + nb) * jitter;
            vec2 diff = nb + pt - pf;
            minDist = min(minDist, dot(diff, diff));
        }
    }
    return sqrt(minDist);
}

// Voronoi Cell
float o_voronoiCell(vec2 p, float jitter) {
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float minDist = 8.0;
    vec2 minPt;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 nb = vec2(float(x), float(y));
            vec2 pt = o_hash2v2(pi + nb) * jitter;
            vec2 diff = nb + pt - pf;
            float d = dot(diff, diff);
            if (d < minDist) {
                minDist = d;
                minPt = o_hash2v2(pi + nb);
            }
        }
    }
    return o_hash1v2(minPt);
}

// ============================
// 各 Type 実装
// ============================

// 0: Circle (統合型 - subMode で 6 種類の円形エフェクトを切り替え)
// subMode: 0=Circle, 1=RadialGradient, 2=Vignette, 3=LensFlare, 4=Sun, 5=Solar
float o_typeCircle(vec2 uv, float mode) {
    int subMode = int(mode);
    float radius, softness, power, roundness, coronaSize, intensity;
    if (subMode == 0) {
        radius = o_params[0];
        softness = o_params[1];
        power = o_params[2];
    }
    else if (subMode == 1) {
        softness = o_params[0];
        power = o_params[1];
    }
    else if (subMode == 2) {
        radius = o_params[0];
        softness = o_params[1];
        power = o_params[2];
        roundness = o_params[3];
    }
    else if (subMode == 3) {
        radius = o_params[0];
        power = o_params[1];
        coronaSize = o_params[2];
    }
    else if (subMode == 4) {
        radius = o_params[0];
        coronaSize = o_params[1];
    }
    else if (subMode == 5) {
        power = o_params[0];
        intensity = o_params[1];
    }

    vec2  centered = uv - 0.5;
    float dist = length(centered) * 2.0;
    float val  = 0.0;

    if (subMode == 0) {
        // 〔Circle〕シンプルな円（旧 o_typeCircle）
        val = 1.0 - smoothstep(radius - softness * 0.3, radius + softness * 0.3, dist);
        val = pow(clamp(val, 0.0, 1.0), max(0.001, power));

    } else if (subMode == 1) {
        // 〔RadialGradient〕放射グラデーション（旧 typeRadialGradient）
        float offset = softness; // softness を offset として流用
        val = pow(clamp(1.0 - dist * 0.5 + offset * 0.5, 0.0, 1.0), max(0.001, power));

    } else if (subMode == 2) {
        // 〔Vignette〕ビネット（旧 o_typeVignette）
        // roundness: 1.0=真円, 0.0=画面端まで均等
        float aspect = mix(1.0, 0.0, 1.0 - roundness);
        vec2 p = centered * vec2(1.0, 1.0 + aspect * 0.5);
        float d2 = length(p) * 2.0;
        val = 1.0 - smoothstep(radius - softness * 0.5, radius + softness * 0.5, d2);
        val = pow(clamp(val, 0.0, 1.0), max(0.001, power));

    } else if (subMode == 3) {
        // 〔LensFlare〕レンズフレア（旧 o_typeLensFlare）
        float core = 1.0 - smoothstep(0.0, radius, dist);
        float glow = exp(-dist * coronaSize);
        val = pow(clamp(max(core, glow), 0.0, 1.0), max(0.001, power));

    } else if (subMode == 4) {
        // 〔Sun〕太陽（コア＋コロナ）（旧 o_typeSun）
        float core   = 1.0 - smoothstep(0.0, radius, dist);
        float corona = exp(-dist * coronaSize) * 0.8;
        val = clamp(max(core, corona), 0.0, 1.0);

    } else {
        // 〔Solar〕指数的減衰グロー（旧 o_typeSolar、subMode == 5）
        val = pow(max(0.0, 1.0 - dist), max(0.001, power)) * intensity;
        val = clamp(val, 0.0, 1.0);
    }
    return val;
}

// 1: Ring
float o_typeRing(vec2 uv) {
    float radius = o_params[0];
    float width  = o_params[1];
    float softness = o_params[2];
    float power  = o_params[3];
    float dist = length(uv - 0.5) * 2.0;
    float inner = smoothstep(radius - width - softness * 0.1, radius - width, dist);
    float outer = 1.0 - smoothstep(radius + softness * 0.1, radius + width + softness * 0.1, dist);
    return pow(clamp(inner * outer, 0.0, 1.0), max(0.001, power));
}

// 2: WaveRing (統合型 - subMode で波の形状を切り替え)
// subMode: 0=Sine波(従来), 1=ノイジー波, 2=角波(矩形), 3=二重リング
float o_typeWaveRing(vec2 uv, float mode) {
    int subMode = int(mode);
    float radius, width, frequency, amplitude, power, noiseScale;
    if (subMode == 0) {
        radius = o_params[0];
        width = o_params[1];
        frequency = o_params[2];
        amplitude = o_params[3];
        power = o_params[4];
    }
    else if (subMode == 1) {
        radius = o_params[0];
        width = o_params[1];
        amplitude = o_params[2];
        power = o_params[3];
        noiseScale = o_params[4];
    }
    else if (subMode == 2) {
        radius = o_params[0];
        width = o_params[1];
        frequency = o_params[2];
        amplitude = o_params[3];
        power = o_params[4];
    }
    else if (subMode == 3) {
        radius = o_params[0];
        width = o_params[1];
        frequency = o_params[2];
        amplitude = o_params[3];
        power = o_params[4];
    }
    vec2  centered   = uv - 0.5;
    float angle = atan(centered.y, centered.x);
    float dist  = length(centered) * 2.0;
    float val   = 0.0;

    if (subMode == 0) {
        // 〔Sine波〕従来のWaveRing
        // frequency を整数に丸めてシームレス化
        float freq = max(1.0, floor(frequency + 0.5));
        float waveR = radius + sin(angle * freq + u_time * 2.0) * amplitude;
        val = 1.0 - smoothstep(waveR - width * 0.5, waveR + width * 0.5, dist);

    } else if (subMode == 1) {
        // 〔ノイジー波〕シームレスノイズで変形
        // atan の -π/+π 境界不連続を避けるため sin/cos の円周座標でサンプリング
        // → 角度が一周したとき同じ座標に戻るため完全にシームレス
        vec2 circCoord = vec2(sin(angle), cos(angle)) * noiseScale;
        float n = o_snoise(circCoord + vec2(0.0, u_time * 0.5)) * amplitude;
        float waveR = radius + n;
        val = 1.0 - smoothstep(waveR - width * 0.5, waveR + width * 0.5, dist);

    } else if (subMode == 2) {
        // 〔角波（矩形波）〕ステップ状の波
        // frequency を整数に丸めてシームレス化
        float freq = max(1.0, floor(frequency + 0.5));
        float phase = fract(angle / (2.0 * 3.14159) * freq + u_time * 0.3);
        float stepWave = step(0.5, phase);
        float waveR = radius + (stepWave * 2.0 - 1.0) * amplitude;
        val = 1.0 - smoothstep(waveR - width * 0.5, waveR + width * 0.5, dist);

    } else {
        // 〔二重リング〕内外2本のリング
        // frequency を整数に丸めてシームレス化（-π/+π境界で連続になる）
        float freq1 = max(1.0, floor(frequency + 0.5));
        float freq2 = max(1.0, floor(frequency * 0.7 + 0.5));
        float w1 = radius + sin(angle * freq1 + u_time * 2.0) * amplitude;
        float w2 = radius * 1.4 + sin(angle * freq2 + u_time * 1.5) * amplitude;
        float v1 = 1.0 - smoothstep(w1 - width * 0.5, w1 + width * 0.5, dist);
        float v2 = 1.0 - smoothstep(w2 - width * 0.5, w2 + width * 0.5, dist);
        val = max(v1, v2);
    }
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 3: Gradation
float o_typeGradation(vec2 uv, float mode) {
    int subMode = int(mode);
    float angle, scale, offset, power;
    if (subMode == 0) {
        angle = o_params[0] * 3.14159265 / 180.0;
        scale = o_params[1];
        offset = o_params[2];
        power = o_params[3];
    }
    else if (subMode == 1) {
        angle = o_params[0] * 3.14159265 / 180.0;
        scale = o_params[1];
        offset = o_params[2];
        power = o_params[3];
    }
    else if (subMode == 2) {
        angle = o_params[0] * 3.14159265 / 180.0;
        scale = o_params[1];
        offset = o_params[2];
        power = o_params[3];
    }

    // 方向ベクトルの設定（angleによる回転）
    vec2 dir = vec2(cos(angle), sin(angle));

    // 内積でローカルな1D座標(v)を作る（-0.5 ～ 0.5 のuvと仮定した基準）
    // scaleを掛け、offsetを足す
    float v = dot(uv, dir) * scale + offset;

    float val = 0.0;
    if (subMode == 0) {
        // 0: Linear (clamp)
        val = clamp(v + 0.5, 0.0, 1.0);
    } else if (subMode == 1) {
        // 1: Reflect (PingPong: 0->1->0)
        // Triangle wave
        val = abs(fract(v) * 2.0 - 1.0);
    } else {
        // 2: Repeat (Sawtooth: 0->1, 0->1)
        val = fract(v);
    }
    
    return pow(val, max(0.001, power));
}

// 5: Wood
float o_typeWood(vec2 uv) {
    float frequency = o_params[0];
    float power     = o_params[1];
    float turbulence = o_params[2];
    float noise = o_fbm(uv * 3.0 + u_time * 0.05, 5, 2.0, 0.5) * turbulence;
    float dist  = length(uv - 0.5) * frequency;
    float val   = fract(dist + noise);
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 6: Checker (統合型 - subMode でスタイルを切り替え)
// subMode: 0=標準(従来), 1=グラデーションChecker, 2=丸みChecker, 3=ダイヤChecker
float o_typeChecker(vec2 uv, float mode) {
    int subMode = int(mode);
    float wX, wY, roundness;
    if (subMode == 0) {
        wX = o_params[0];
        wY = o_params[1];
    }
    else if (subMode == 1) {
        wX = o_params[0];
        wY = o_params[1];
    }
    else if (subMode == 2) {
        wX = o_params[0];
        wY = o_params[1];
        roundness = o_params[2];
    }
    else if (subMode == 3) {
        wX = o_params[0];
        wY = o_params[1];
        roundness = o_params[2];
    }
    vec2  grid     = floor(uv * vec2(wX, wY));
    float checker  = mod(grid.x + grid.y, 2.0); // 0.0 or 1.0

    if (subMode == 0) {
        // 〔標準〕バイナリチェッカー（従来）
        return checker;

    } else if (subMode == 1) {
        // 〔グラデーション〕セル内で距離グラデーション
        vec2 cell  = fract(uv * vec2(wX, wY));
        float dist = length(cell - 0.5) * 2.0;
        float grad = 1.0 - dist;
        return checker > 0.5 ? grad : 1.0 - grad;

    } else if (subMode == 2) {
        // 〔丸みChecker〕セル内に円を描画
        vec2  cell = fract(uv * vec2(wX, wY));
        float dist = length(cell - 0.5) * 2.0;
        float r    = mix(0.5, 1.0, roundness);
        float circle = 1.0 - smoothstep(r - 0.05, r, dist);
        return checker > 0.5 ? circle : 1.0 - circle;

    } else {
        // 〔ダイヤChecker〕45度回転したダイヤ形状
        vec2  cell = fract(uv * vec2(wX, wY)) - 0.5;
        float dist = abs(cell.x) + abs(cell.y); // L1距離
        float r    = mix(0.3, 0.5, roundness);
        float diamond = 1.0 - smoothstep(r - 0.02, r, dist);
        return checker > 0.5 ? diamond : 1.0 - diamond;
    }
}

// 7: Solar
float o_typeSolar(vec2 uv) {
    float intensity = o_params[0];
    float power     = o_params[1];
    float dist = length(uv - 0.5) * 2.0;
    float val  = pow(max(0.0, 1.0 - dist), max(0.001, power)) * intensity;
    return clamp(val, 0.0, 1.0);
}

// 8: Spark
float o_typeSpark(vec2 uv) {
    float intensity = o_params[0];
    float power     = o_params[1];
    float arms      = o_params[2];
    vec2  centered  = uv - 0.5;
    float angle = atan(centered.y, centered.x);
    float dist  = length(centered) * 2.0;
    float spark = pow(abs(cos(angle * arms)), power);
    float radial = max(0.0, 1.0 - dist);
    return clamp(spark * radial * intensity, 0.0, 1.0);
}

// 9: Flare
float o_typeFlare(vec2 uv) {
    float intensity = o_params[0];
    float power     = o_params[1];
    vec2  centered  = uv - 0.5;
    float dist = length(centered) * 2.0;
    float radial = max(0.0, 1.0 - dist);
    float l = length(centered) + 0.001;
    float streaksH = pow(max(0.0, 1.0 - abs(centered.y) / l * 2.0), power);
    float streaksV = pow(max(0.0, 1.0 - abs(centered.x) / l * 2.0), power);
    float val = max(streaksH, streaksV) * radial * intensity;
    return clamp(val, 0.0, 1.0);
}

// 10: Cross
float o_typeCross(vec2 uv) {
    float intensity = o_params[0];
    float power     = o_params[1];
    float width     = o_params[2];
    vec2  centered  = uv - 0.5;
    float crossH = exp(-abs(centered.y) / max(0.001, width * 0.1));
    float crossV = exp(-abs(centered.x) / max(0.001, width * 0.1));
    float dist = length(centered) * 2.0;
    float val  = max(crossH, crossV) * (1.0 - dist * 0.5) * intensity;
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 11: LensFlare
float o_typeLensFlare(vec2 uv) {
    float radius = o_params[0];
    float range  = o_params[1];
    float power  = o_params[2];
    vec2  centered = uv - 0.5;
    float dist = length(centered) * 2.0;
    float core = 1.0 - smoothstep(0.0, radius, dist);
    float glow = exp(-dist * range);
    float val  = max(core, glow);
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 12: Sun
float o_typeSun(vec2 uv) {
    float radius = o_params[0];
    float coronaSize = o_params[1];
    vec2  centered = uv - 0.5;
    float dist  = length(centered) * 2.0;
    float core  = 1.0 - smoothstep(0.0, radius, dist);
    float corona = exp(-dist * coronaSize) * 0.8;
    return clamp(max(core, corona), 0.0, 1.0);
}

// 13: Flower (FlowerFunのoffsetパラメータを統合)
float o_typeFlower(vec2 uv) {
    float petals    = o_params[0];
    float radius    = o_params[1];
    float offset    = o_params[2];
    float intensity = o_params[3];
    float power     = o_params[4];
    vec2  centered  = uv - 0.5;
    float angle = atan(centered.y, centered.x);
    float dist  = length(centered) * 2.0;
    // offsetによる捻り処理 (FlowerFun相当) を統合。offset=0なら従来のFlowerと同じ動作
    float petal = cos(angle * petals + offset * 3.14159) * 0.5 + 0.5;
    float val   = petal * (1.0 - smoothstep(0.0, radius, dist)) * intensity;
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 15: PerlinNoise
float o_typePerlinNoise(vec2 uv) {
    float frequency   = o_params[0];
    float octaves     = o_params[1];
    float persistence = o_params[2];
    float amplitude   = o_params[3];
    float val = o_fbm(uv * frequency + u_time * 0.1, int(octaves), 2.0, persistence) * amplitude;
    return clamp(val, 0.0, 1.0);
}

// 16: FbmNoise
float o_typeFbmNoise(vec2 uv) {
    float frequency  = o_params[0];
    float octaves    = o_params[1];
    float lacunarity = o_params[2];
    float gain       = o_params[3];
    float val = o_fbm(uv * frequency + u_time * 0.1, int(octaves), lacunarity, gain);
    return clamp(val, 0.0, 1.0);
}

// 17: VoronoiNoise
float o_typeVoronoiNoise(vec2 uv) {
    float scale  = o_params[0];
    float jitter = o_params[1];
    float power  = o_params[2];
    float val = o_voronoiDist(uv * scale + u_time * 0.1, jitter);
    val = clamp(val, 0.0, 1.0);
    return pow(val, max(0.001, power));
}

// 18: VoronoiCell
float o_typeVoronoiCell(vec2 uv) {
    float scale  = o_params[0];
    float jitter = o_params[1];
    return o_voronoiCell(uv * scale, jitter);
}

// 19: SimplexNoise
float o_typeSimplexNoise(vec2 uv) {
    float frequency = o_params[0];
    float octaves   = o_params[1];
    float val = 0.0;
    float amp  = 0.5;
    float freq = frequency;
    int oct = int(octaves);
    for (int i = 0; i < 8; i++) {
        if (i >= oct) break;
        val  += o_snoise(uv * freq + u_time * 0.05) * amp;
        freq *= 2.0;
        amp  *= 0.5;
    }
    return clamp(val, 0.0, 1.0);
}

// 20: MarbleNoise
float o_typeMarbleNoise(vec2 uv) {
    float scale      = o_params[0];
    float frequency  = o_params[1];
    float turbulence = o_params[2];
    float noise = o_fbm(uv * scale + u_time * 0.05, 6, 2.0, 0.5) * turbulence;
    float val   = sin((uv.x * frequency + noise) * 3.14159) * 0.5 + 0.5;
    return clamp(val, 0.0, 1.0);
}

// 21: Cell
float o_typeCell(vec2 uv) {
    float intensity = o_params[0];
    float size      = o_params[1];
    float power     = o_params[2];
    float v   = o_voronoiDist(uv * size + u_time * 0.05, 1.0);
    float val = (1.0 - clamp(v, 0.0, 1.0)) * intensity;
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 22: Lightning
float o_typeLightning(vec2 uv) {
    float intensity = o_params[0];
    float frequency = o_params[1];
    float width     = o_params[2];
    float xOffset = (o_fbm(vec2(uv.y * frequency, u_time), 5, 2.0, 0.5) - 0.5) * 0.4;
    float dist = abs(uv.x - 0.5 - xOffset);
    float bolt = 1.0 - smoothstep(0.0, width * 0.05, dist);
    return clamp(bolt * intensity, 0.0, 1.0);
}

// 23: Smoke
float o_typeSmoke(vec2 uv) {
    float volume = o_params[0];
    float beta   = o_params[1];
    float delta  = o_params[2];
    vec2 p = uv * volume;
    float n = o_fbm(p + u_time * 0.2, 6, 2.0, 0.5);
    float val = pow(n, beta) * delta * 10.0;
    return clamp(val, 0.0, 1.0);
}

// 24: Fire
float o_typeFire(vec2 uv) {
    float intensity = o_params[0];
    float strength  = o_params[1];
    float power     = o_params[2];
    float range     = o_params[3];
    float width     = o_params[4];
    vec2 p = (uv - vec2(0.5, 0.0)) * vec2(range / max(0.1, width), 1.0);
    float noise    = o_fbm(p * 3.0 + vec2(0.0, -u_time * 2.0), 6, 2.0, 0.5);
    float gradient = 1.0 - uv.y;
    float val = noise * gradient * strength * intensity;
    return clamp(pow(val, max(0.001, power)), 0.0, 1.0);
}

// 25: Flame
float o_typeFlame(vec2 uv) {
    float intensity = o_params[0];
    float width     = o_params[1];
    float scale     = o_params[2];
    vec2 p = (uv - 0.5) * vec2(1.0 / max(0.01, width), 1.0);
    float noise = o_fbm(p * scale + vec2(0.0, -u_time * 1.5), 4, 2.0, 0.5);
    float shape = max(0.0, 1.0 - length(p) * 2.0);
    return clamp(noise * shape * intensity, 0.0, 1.0);
}

// 26: Flash
float o_typeFlash(vec2 uv) {
    float frequency = o_params[0];
    float power     = o_params[1];
    float dist = length(uv - 0.5) * 2.0;
    float val  = sin(dist * frequency - u_time * 5.0) * 0.5 + 0.5;
    val *= (1.0 - dist);
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 27: Cloud
float o_typeCloud(vec2 uv) {
    float width      = o_params[0];
    float height     = o_params[1];
    float intensity  = o_params[2];
    float ambient    = o_params[3];
    float smoothness = o_params[4];
    vec2 p = (uv - 0.5) * vec2(1.0 / max(0.01, width), 1.0 / max(0.01, height));
    float n   = o_fbm(p * 3.0 + u_time * 0.05, 6, 2.0, 0.5);
    float val = smoothstep(1.0 - smoothness, 1.0, n) * intensity + ambient;
    return clamp(val, 0.0, 1.0);
}

// 28: Caustics
float o_typeCaustics(vec2 uv) {
    float scale = o_params[0];
    float speed = o_params[1];
    vec2 p = uv * scale;
    float t  = u_time * speed;
    float n1 = o_snoise(p + vec2(t * 0.7, t * 0.3));
    float n2 = o_snoise(p * 1.3 + vec2(-t * 0.4, t * 0.6));
    float n3 = o_snoise(p * 0.8 + vec2(t * 0.2, -t * 0.5));
    float val = (n1 * n2 * n3);
    return clamp(pow(val, 3.0), 0.0, 1.0);
}

// 29: WaterTurbulence
float o_typeWaterTurbulence(vec2 uv) {
    float scale     = o_params[0];
    float intensity = o_params[1];
    vec2 p  = uv * scale;
    float t = u_time * 0.3;
    float n = o_fbm(p + vec2(sin(t), cos(t)) * 0.5, 5, 2.0, 0.5);
    n += o_fbm(p * 2.1 + vec2(cos(t * 0.7), sin(t * 0.8)) * 0.3, 4, 2.0, 0.5) * 0.5;
    return clamp(n * intensity, 0.0, 1.0);
}

// 30: Electric
float o_typeElectric(vec2 uv) {
    float frequency = o_params[0];
    float scale     = o_params[1];
    float power     = o_params[2];
    vec2 p = uv * scale;
    float n   = o_fbm(p * frequency + u_time * 0.5, 4, 2.0, 0.5);
    float val = abs(n * 2.0 - 1.0);
    val = 1.0 - smoothstep(0.0, 0.1, val);
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 31: Energy
float o_typeEnergy(vec2 uv) {
    float power     = o_params[0];
    float density   = o_params[1];
    float thickness = o_params[2];
    float scale     = o_params[3];
    vec2 p    = (uv - 0.5) * scale;
    float dist  = length(p);
    float angle = atan(p.y, p.x);
    float wave  = sin(dist * density - u_time * 2.0 + angle * 3.0) * 0.5 + 0.5;
    float env   = 1.0 - smoothstep(0.0, 0.5, dist);
    float val   = pow(wave, max(0.001, thickness)) * env;
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}

// 32: Squiggles
float o_typeSquiggles(vec2 uv) {
    float size    = o_params[0];
    float scale   = o_params[1];
    float density = o_params[2];
    vec2 p  = uv * scale;
    float n = o_fbm(p * size + u_time * 0.1, 4, 2.0, 0.5);
    float val = abs(sin(n * density * 6.2831853));
    val = 1.0 - smoothstep(0.4, 0.5, val);
    return clamp(val, 0.0, 1.0);
}

// 33: Speckle
float o_typeSpeckle(vec2 uv) {
    float radius  = o_params[0];
    float scale   = o_params[1];
    float density = o_params[2];
    vec2 p  = uv * scale;
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float val = 0.0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 nb = vec2(float(x), float(y));
            float cellHash = o_hash1v2(pi + nb + 999.0);
            if (cellHash > (1.0 - density)) {
                vec2 pt   = o_hash2v2(pi + nb);
                vec2 diff = pf - nb - pt;
                float d   = length(diff);
                val = max(val, 1.0 - smoothstep(0.0, radius * 0.3, d));
            }
        }
    }
    return clamp(val, 0.0, 1.0);
}

// 34: Grunge
float o_typeGrunge(vec2 uv) {
    float scale = o_params[0];
    float width = o_params[1];
    float alpha = o_params[2];
    vec2  p  = uv * scale;
    float n  = o_fbm(p, 8, 2.0, 0.5);
    float n2 = o_fbm(p * 1.7 + 5.3, 8, 2.0, 0.5);
    float val = abs(n - n2) * alpha;
    val = 1.0 - smoothstep(0.0, width * 0.1, val);
    return clamp(val, 0.0, 1.0);
}

// 35: HexGrid (統合型 - subMode: 0=通常グリッド, 1=RadialHex)
float o_typeHexGrid(vec2 uv, float mode) {
    int subMode = int(mode);
    float scale, lineWidth, smoothness;
    if (subMode == 0) {
        scale = o_params[0];
        lineWidth = o_params[1];
        smoothness = clamp(o_params[2], 0.0, 1.0);
    }
    else if (subMode == 1) {
        scale = o_params[0];
        lineWidth = o_params[1];
        smoothness = clamp(o_params[2], 0.0, 1.0);
    }

    if (subMode == 0) {
        // 〔通常のHexGrid〕
        vec2 p = uv * scale;
        const float sq3 = 1.7320508;
        vec2 r = vec2(1.0, sq3);
        vec2 h = r * 0.5;
        vec2 a = mod(p, r) - h;
        vec2 b = mod(p - h, r) - h;
        float dist = sqrt(min(dot(a, a), dot(b, b)));
        float val  = 1.0 - smoothstep(lineWidth * 0.3 - smoothness * 0.02,
                                        lineWidth * 0.3 + smoothness * 0.02,
                                        dist / 0.866);
        return clamp(val, 0.0, 1.0);
    } else {
        // 〔同心円状・RadialHex〕 旧RadialHex
        float rings = scale;
        vec2 p = uv - 0.5;
        float r = length(p);
        float a = atan(p.y, p.x);
        float hexA = mod(a, 3.14159265 / 3.0) - 3.14159265 / 6.0;
        float dist = r * cos(hexA);
        float lineDist = abs(fract(dist * rings) - 0.5) * 2.0;
        float val = 1.0 - smoothstep(lineWidth - smoothness * 0.1, lineWidth + smoothness * 0.1, lineDist);
        return clamp(val, 0.0, 1.0);
    }
}

// 36: DiamondPattern
// 37: Spiral
float o_typeSpiral(vec2 uv) {
    float arms      = o_params[0];
    float tightness = o_params[1];
    float radius    = o_params[2];
    float width     = o_params[3];
    vec2  centered  = uv - 0.5;
    float dist  = length(centered);
    float angle = atan(centered.y, centered.x);
    float spiral = mod(angle / (2.0 * 3.14159) + dist * tightness - u_time * 0.3, 1.0 / arms);
    float val = 1.0 - smoothstep(0.0, width / arms, spiral);
    float env = 1.0 - smoothstep(0.0, radius, dist * 2.0);
    return clamp(val * env, 0.0, 1.0);
}

// 38: Ripple
float o_typeRipple(vec2 uv) {
    float ripRadius  = o_params[0];
    float frequency  = o_params[1];
    float amplitude  = o_params[2];
    float cx         = o_params[3];
    float cy         = o_params[4];
    vec2  center = vec2(cx, cy);
    float dist = length(uv - center);
    float val  = sin(dist * frequency - u_time * 3.0) * 0.5 + 0.5;
    float env  = 1.0 - smoothstep(0.0, ripRadius, dist);
    return clamp(val * env * amplitude, 0.0, 1.0);
}

// 39: Plasma
float o_typePlasma(vec2 uv) {
    float frequency  = o_params[0];
    float colorShift = o_params[1];
    float t = u_time * 0.5;
    float v = sin(uv.x * frequency + t);
    v += sin(uv.y * frequency + t);
    v += sin((uv.x + uv.y) * frequency * 0.7 + t * 1.3);
    v += sin(sqrt(dot(uv - 0.5, uv - 0.5)) * frequency + t);
    return sin(v * 3.14159 + colorShift) * 0.5 + 0.5;
}

// 40: Concentric
float o_typeConcentric(vec2 uv) {
    float frequency = o_params[0];
    float offset    = o_params[1];
    float softness  = o_params[2];
    float dist = length(uv - 0.5) * 2.0;
    float raw  = sin((dist + offset - u_time * 0.3) * frequency * 3.14159) * 0.5 + 0.5;
    float val  = smoothstep(0.5 - softness, 0.5 + softness, raw);
    float env  = 1.0 - dist * 0.5;
    return clamp(val * env, 0.0, 1.0);
}

// 41: StarBurst
float o_typeStarBurst(vec2 uv) {
    float points    = o_params[0];
    float radius    = o_params[1];
    float sharpness = o_params[2];
    vec2  centered  = uv - 0.5;
    float angle = atan(centered.y, centered.x);
    float dist  = length(centered) * 2.0;
    float star  = pow(abs(cos(angle * points * 0.5)), sharpness);
    return clamp(star * (1.0 - smoothstep(0.0, radius, dist)), 0.0, 1.0);
}

// 42: MetaBalls
float o_typeMetaBalls(vec2 uv) {
    float count     = o_params[0];
    float threshold = o_params[1];
    float radius    = o_params[2];
    float potential = 0.0;
    float n = min(count, 8.0);
    for (int i = 0; i < 8; i++) {
        if (float(i) >= n) break;
        float angle  = float(i) * 6.2831853 / n + u_time * 0.5;
        vec2  center = vec2(cos(angle), sin(angle)) * 0.3 + 0.5;
        float d = length(uv - center);
        potential += radius * radius / max(0.0001, d * d);
    }
    return clamp((potential - threshold) / threshold, 0.0, 1.0);
}

// 44: Wrinkle
float o_typeWrinkle(vec2 uv) {
    float scale    = o_params[0];
    float octaves  = o_params[1];
    float roughness= o_params[2];
    vec2  p = uv * scale;
    float n   = 0.0;
    float amp = 1.0;
    float freq= 1.0;
    int   oct = int(octaves);
    for (int i = 0; i < 10; i++) {
        if (i >= oct) break;
        float pn = o_perlin(p * freq);
        n   += abs(pn * 2.0 - 1.0) * amp;
        freq *= 2.0;
        amp  *= roughness;
    }
    return clamp(1.0 - n, 0.0, 1.0);
}

// 45: Fabric
float o_typeFabric(vec2 uv) {
    float warpFreq = o_params[0];
    float weftFreq = o_params[1];
    float mixRatio = o_params[2];
    float warp = sin(uv.y * warpFreq * 6.2831853) * 0.5 + 0.5;
    float weft = sin(uv.x * weftFreq * 6.2831853) * 0.5 + 0.5;
    return clamp(warp * (1.0 - mixRatio) + weft * mixRatio, 0.0, 1.0);
}

// 46: Crack
float o_typeCrack(vec2 uv) {
    float scale     = o_params[0];
    float threshold = o_params[1];
    float depth     = o_params[2];
    vec2  p = uv * scale;
    float v = o_voronoiDist(p, 1.0);
    float border = smoothstep(threshold - 0.05, threshold, v);
    return clamp(1.0 - border * depth, 0.0, 1.0);
}

// 48: Lava
float o_typeLava(vec2 uv) {
    float scale     = o_params[0];
    float threshold = o_params[1];
    float sharpness = o_params[2];
    vec2  p = uv * scale + u_time * 0.05;
    float n = o_fbm(p, 6, 2.0, 0.5);
    float lava = smoothstep(threshold - 0.05, threshold + 0.05, n);
    return clamp(pow(lava, max(0.001, sharpness)), 0.0, 1.0);
}

// 49: Matrix
float o_typeMatrix(vec2 uv) {
    float speed         = o_params[0];
    float density       = o_params[1];
    float glowIntensity = o_params[2];
    float colW  = 1.0 / max(1.0, density);
    float col   = floor(uv.x / colW);
    float phase = o_hash1(col) * 10.0;
    float dropY = fract(u_time * speed * 0.3 + phase);
    float headDist = abs(uv.y - dropY);
    float trail = max(0.0, 1.0 - (uv.y - dropY) * 5.0) * step(uv.y, dropY);
    float glow  = 1.0 - smoothstep(0.0, 0.04, headDist);
    return clamp(glow * glowIntensity + trail * 0.4, 0.0, 1.0);
}

// ============================
// メイン関数
// ============================
// 50: Star (SDF + Roundness + subMode)
// subMode: 0=塗りつぶし(従来), 1=減衰グロー, 2=アウトラインのみ
float o_typeStar(vec2 uv, float mode) {
    float points = max(3.0, floor(o_params[0]));
    float innerR = o_params[1];
    float outerR = max(o_params[2], innerR + 0.01);
    float innerRound = max(0.0, o_params[3]);
    float outerRound = max(0.0, o_params[4]);
    float angle = o_params[5] * 3.14159265 / 180.0;
    float glowPower = o_params[6];
    float outlineWidth = o_params[7];

    vec2 p = uv * 2.0 - 1.0;
    
    float armLength = outerR - innerR;
    float totalRequestedRound = innerRound + outerRound;
    float sc = 1.0;
    if (totalRequestedRound > armLength * 0.99) {
        sc = (armLength * 0.99) / totalRequestedRound;
    }
    
    float safeOuterRound = outerRound * sc;
    float safeInnerRound = innerRound * sc;
    
    float c = cos(angle), s = sin(angle);
    p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);
    
    float seg = 6.2831853 / points;
    float halfSeg = seg * 0.5;
    
    float a = atan(p.x, -p.y);
    float local_a = mod(a + halfSeg, seg) - halfSeg;
    
    vec2 q = length(p) * vec2(sin(local_a), cos(local_a));
    q.x = abs(q.x);
    
    float delta = safeInnerRound - safeOuterRound;
    float baseOuterR = max(0.01, outerR + delta);
    float baseInnerR = max(0.005, innerR + delta);
    
    vec2 p1v = vec2(0.0, baseOuterR);
    vec2 p2v = vec2(sin(halfSeg) * baseInnerR, cos(halfSeg) * baseInnerR);
    
    vec2 v = p2v - p1v;
    vec2 w = q - p1v;
    float h = clamp(dot(w, v) / dot(v, v), 0.0, 1.0);
    float dLine = length(w - v * h);
    float signVal = sign(v.x * w.y - v.y * w.x);
    float dSharp = dLine * signVal;
    float d = dSharp - safeOuterRound + safeInnerRound;
    
    float softness = 0.005; 
    
    float fill = 0.0;
    if (outlineWidth > 0.0) {
        float edge = abs(d);
        fill = clamp(1.0 - smoothstep(0.0, outlineWidth, edge), 0.0, 1.0);
    } else {
        fill = clamp(1.0 - smoothstep(-softness, softness, d), 0.0, 1.0);
    }
    
    float glow = 0.0;
    if (glowPower > 0.0) {
        glow = exp(-max(0.0, d) * glowPower * 8.0);
    }
    
    return clamp(fill + glow * 0.7, 0.0, 1.0);
}


// 51: Polygon (統合型 - subMode で塗りスタイルを切り替え)
// subMode: 0=塗りつぶし(従来), 1=アウトラインのみ, 2=グロー
float o_typePolygon(vec2 uv, float mode) {
    float sides = max(3.0, floor(o_params[0]));
    float radius = o_params[1];
    float softness = o_params[2];
    float rotAngle = o_params[3] * 3.14159265 / 180.0;
    float glowPower = o_params[4];
    float outlineWidth = o_params[5];

    vec2 p = uv * 2.0 - 1.0;
    float c = cos(rotAngle), s = sin(rotAngle);
    p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);

    float a = atan(p.x, p.y);
    float b = 6.2831853 / sides;
    float dist = cos(floor(0.5 + a / b) * b - a) * length(p);

    float fill = 0.0;
    if (outlineWidth > 0.0) {
        float edge = abs(dist - radius);
        fill = clamp(1.0 - smoothstep(0.0, outlineWidth, edge), 0.0, 1.0);
    } else {
        if (softness < 0.001) fill = dist > radius ? 0.0 : 1.0;
        else fill = clamp(1.0 - smoothstep(radius - softness, radius, dist), 0.0, 1.0);
    }

    float glow = 0.0;
    if (glowPower > 0.0) {
        glow = exp(-max(0.0, dist - radius) * glowPower * 5.0);
    }
    
    return clamp(fill + glow * 0.6, 0.0, 1.0);
}


// 52: Rectangle (統合型 - subMode で塗りスタイルを切り替え)
// subMode: 0=塗りつぶし(従来), 1=アウトラインのみ, 2=グロー, 3=ソフトグロー
float o_typeRectangle(vec2 uv, float mode) {
    float width = o_params[0];
    float height = o_params[1];
    float softness = o_params[2];
    float rotAngle = o_params[3] * 3.14159265 / 180.0;
    float cornerRadius = o_params[4];
    float glowPower = o_params[5];
    float outlineWidth = o_params[6];

    vec2 p = uv * 2.0 - 1.0;
    float c = cos(rotAngle), s = sin(rotAngle);
    p = vec2(c * p.x - s * p.y, s * p.x + c * p.y);

    vec2  halfSize = vec2(width * 0.5, height * 0.5);
    float cr  = min(cornerRadius * 0.5, min(halfSize.x, halfSize.y));
    vec2  q   = abs(p) - halfSize + cr;
    float dist = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - cr;

    float fill = 0.0;
    if (outlineWidth > 0.0) {
        float edge = abs(dist);
        fill = clamp(1.0 - smoothstep(0.0, outlineWidth, edge), 0.0, 1.0);
    } else {
        if (softness < 0.001) fill = dist > 0.0 ? 0.0 : 1.0;
        else fill = clamp(1.0 - smoothstep(-softness, 0.0, dist), 0.0, 1.0);
    }

    float glow = 0.0;
    if (glowPower > 0.0) {
        float glowDist = max(0.0, dist);
        glow = exp(-glowDist * glowPower * 5.0);
    }
    
    return clamp(fill + glow * 0.6, 0.0, 1.0);
}


// 53: Halo (後光 - リング状グロー)
float o_typeHalo(vec2 uv) {
    float ringRadius = o_params[0]; // リングの半径
    float ringWidth  = o_params[1]; // リングの太さ
    float glow       = o_params[2]; // 内側のコアグロー
    float power      = o_params[3]; // 山の髸さ
    float dist = length(uv - 0.5) * 2.0;
    // リング部分
    float ringVal = 1.0 - abs(dist - ringRadius) / max(0.001, ringWidth);
    ringVal = clamp(ringVal, 0.0, 1.0);
    ringVal = pow(ringVal, max(0.1, power));
    // 中心コアグロー
    float coreGlow = max(0.0, 1.0 - dist / max(0.001, ringRadius)) * glow;
    return clamp(ringVal + coreGlow, 0.0, 1.0);
}

// 54: RayBurst (放射光線)
float o_typeRayBurst(vec2 uv) {
    float rays     = o_params[0]; // 光線の本数
    float sharpness = o_params[1]; // 光線の锐さ
    float falloff  = o_params[2]; // 中心からの減衰
    float spin     = o_params[3]; // 回転角度
    float power    = o_params[4]; // 全体の強度
    vec2 centered = uv - 0.5;
    float dist  = length(centered);
    float angle = atan(centered.y, centered.x) + spin * 3.14159265 / 180.0;
    float rayVal = abs(sin(angle * rays * 0.5));
    rayVal = pow(rayVal, max(0.1, sharpness));
    float radial = pow(max(0.0, 1.0 - dist * 2.0 * falloff), 0.5);
    return clamp(pow(rayVal * radial, max(0.1, power)), 0.0, 1.0);
}

// 55: GodRay (ゴッドレイ - 方向性ビーム群)
float o_typeGodRay(vec2 uv) {
    float beams    = o_params[0]; // ビーム本数
    float angle    = o_params[1]; // 全体の角度（度）
    float spread   = o_params[2]; // 拡散幅
    float falloff  = o_params[3]; // 色褱
    float noise    = o_params[4]; // ノイズ量
    vec2 centered = uv - 0.5;
    float rad = angle * 3.14159265 / 180.0;
    vec2 dir = vec2(cos(rad), sin(rad));
    float along = dot(centered, dir);
    float perp  = abs(dot(centered, vec2(-dir.y, dir.x)));
    // ノイズでビームを分割
    float n = o_snoise(uv * (noise * 5.0 + 2.0) + u_time * 0.2) * 0.5 + 0.5;
    float beamWidth = spread / max(1.0, beams);
    float beamAngle = atan(perp, max(0.001, along + 0.5));
    float beamVal = 1.0 - smoothstep(0.0, beamWidth * (1.0 + n * 0.3), perp / max(0.001, along + 0.5));
    float beam = 0.0;
    for (int i = 0; i < 8; i++) {
        if (float(i) >= beams) break;
        float bAngle = float(i) * 3.14159265 * 2.0 / beams + rad;
        vec2 bDir = vec2(cos(bAngle), sin(bAngle));
        float bAlong = dot(centered, bDir);
        float bPerp  = abs(dot(centered, vec2(-bDir.y, bDir.x)));
        float w = spread * (1.0 + n * 0.2);
        float b = max(0.0, bAlong + 0.5) * clamp(1.0 - bPerp / max(0.001, w), 0.0, 1.0);
        beam = max(beam, b);
    }
    return clamp(beam * pow(max(0.0, 1.0 - length(centered) * 2.0), max(0.1, falloff)), 0.0, 1.0);
}

// 56: Bokeh (ボケ玉)
float o_typeBokeh(vec2 uv) {
    float count    = o_params[0]; // ボケ玉の数
    float radius   = o_params[1]; // 1つのボケ玉の半径
    float softness = o_params[2]; // ゼワさ
    float seed     = o_params[3]; // ランダムシード
    float glow     = o_params[4]; // 全体グロー
    float val = 0.0;
    for (int i = 0; i < 20; i++) {
        if (float(i) >= count) break;
        vec2 center = o_hash2v2(vec2(float(i), seed + 1.0)) * 0.8 + 0.1;
        float d = length(uv - center);
        float b = 1.0 - smoothstep(radius * 0.5 - softness * radius, radius * 0.5, d);
        // リング輝きのボケ玉
        float ring = 1.0 - abs(d - radius * 0.45) / (radius * 0.15 + 0.001);
        ring = clamp(ring, 0.0, 1.0) * 0.5;
        val = max(val, b + ring);
        // グロー
        float g = max(0.0, 1.0 - d / (radius * 2.0)) * glow;
        val = max(val, g);
    }
    return clamp(val, 0.0, 1.0);
}

// 57: Aurora (オーロラ)
float o_typeAurora(vec2 uv) {
    float bands    = o_params[0]; // 帯の数
    float height   = o_params[1]; // Y中心位置
    float width    = o_params[2]; // 帯の幅
    float speed    = o_params[3]; // アニメ速度
    float turbulence = o_params[4]; // うねり幅
    float val = 0.0;
    for (int i = 0; i < 6; i++) {
        if (float(i) >= bands) break;
        float fi = float(i);
        float yOff = height + fi * 0.12 - 0.06;
        float phase = fi * 1.7 + u_time * speed;
        float wave = o_snoise(vec2(uv.x * 3.0 + phase, fi * 2.0)) * turbulence * 0.3;
        float yDist = abs(uv.y - yOff - wave);
        float b = 1.0 - smoothstep(0.0, width * 0.12, yDist);
        b *= (sin(uv.x * 8.0 + fi * 2.3 + u_time * speed * 0.7) * 0.5 + 0.5);
        b *= (o_snoise(vec2(uv.x * 4.0, fi + u_time * 0.3)) * 0.5 + 0.5);
        val = max(val, b);
    }
    return clamp(val, 0.0, 1.0);
}

// 58: Shimmer (キラキラしたきめき)
float o_typeShimmer(vec2 uv) {
    float count  = o_params[0]; // 点の数
    float size   = o_params[1]; // 点の大きさ
    float speed  = o_params[2]; // 点滅の速度
    float power  = o_params[3]; // 輝腑強度
    float scale  = o_params[4]; // 全体分布
    float val = 0.0;
    for (int i = 0; i < 30; i++) {
        if (float(i) >= count) break;
        float fi = float(i);
        vec2 center = o_hash2v2(vec2(fi, 42.0)) * scale + (1.0 - scale) * 0.5;
        float flicker = sin(u_time * speed + fi * 3.7) * 0.5 + 0.5;
        flicker = pow(flicker, 3.0);
        float d = length(uv - center);
        float s = 1.0 - smoothstep(0.0, size * 0.04, d);
        // 十字形の輝き（Spark的）
        vec2 p = uv - center;
        float sparkH = exp(-abs(p.y) / max(0.001, size * 0.02)) * exp(-abs(p.x) / max(0.001, size * 0.1));
        float sparkV = exp(-abs(p.x) / max(0.001, size * 0.02)) * exp(-abs(p.y) / max(0.001, size * 0.1));
        float spark = max(sparkH, sparkV);
        val = max(val, (s + spark) * flicker * power);
    }
    return clamp(val, 0.0, 1.0);
}


// 59: SquareGrid (統合型 - subMode でグリッドスタイルを切り替え)
// subMode: 0=グリッド(従来), 1=ドット, 2=クロス, 3=ダッシュライン, 4=ランダムタイル, 5=水玉, 6=マトリクス
float o_typeSquareGrid(vec2 uv, float mode) {
    int subMode = int(mode);
    float scale, lineWidth, softness, dotRadius, intensity, power, width, scaleY, varNoise;
    if (subMode == 0) {
        scale = o_params[0];
        lineWidth = o_params[1];
        softness = clamp(o_params[2], 0.0, 1.0);
    }
    else if (subMode == 1) {
        scale = o_params[0];
        softness = clamp(o_params[1], 0.0, 1.0);
        dotRadius = o_params[2];
    }
    else if (subMode == 2) {
        scale = o_params[0];
        lineWidth = o_params[1];
        softness = clamp(o_params[2], 0.0, 1.0);
    }
    else if (subMode == 3) {
        scale = o_params[0];
        lineWidth = o_params[1];
        softness = clamp(o_params[2], 0.0, 1.0);
    }
    else if (subMode == 4) {
        scale = o_params[0];
        lineWidth = o_params[1];
        scaleY = max(1.0, o_params[2]);
        varNoise = o_params[3];
    }
    else if (subMode == 5) {
        scale = o_params[0];
        softness = clamp(o_params[1], 0.0, 1.0);
        dotRadius = o_params[2];
    }
    else if (subMode == 6) {
        scale = o_params[0];
        dotRadius = o_params[1];
        scaleY = max(1.0, o_params[2]);
        varNoise = o_params[3];
    }

    vec2  p = fract(uv * scale) - 0.5;
    vec2  d = abs(p);

    if (subMode == 0) {
        // 〔グリッド〕従来のSquareGrid（セルの辺ライン）
        float dist = max(d.x, d.y);
        return clamp(1.0 - smoothstep(0.5 - lineWidth - softness * 0.1, 0.5 - lineWidth + softness * 0.1, dist), 0.0, 1.0);

    } else if (subMode == 1) {
        // 〔ドット〕各セル中心に円を配置
        float dist = length(p);
        return clamp(1.0 - smoothstep(dotRadius - softness * 0.1, dotRadius + softness * 0.1, dist), 0.0, 1.0);

    } else if (subMode == 2) {
        // 〔クロス〕小さな十字
        float hLine = 1.0 - smoothstep(lineWidth - softness * 0.05, lineWidth + softness * 0.05, d.y);
        float vLine = 1.0 - smoothstep(lineWidth - softness * 0.05, lineWidth + softness * 0.05, d.x);
        return clamp(max(hLine, vLine), 0.0, 1.0);

    } else if (subMode == 3) {
        // 〔ダッシュライン〕断続線
        float t = fract(uv.x * scale * 2.0); // 中間点でON/OFF
        float hLine = 1.0 - smoothstep(lineWidth - softness * 0.05, lineWidth + softness * 0.05, d.y);
        hLine *= step(0.5, t); // 交互に点滅
        float vLine = 1.0 - smoothstep(lineWidth - softness * 0.05, lineWidth + softness * 0.05, d.x);
        return clamp(max(hLine, vLine), 0.0, 1.0);

    } else if (subMode == 4) {
        // 〔ランダムタイル〕旧TilePattern (scaleY, varNoise, lineWidth=borderを利用)
        vec2 tileUV = fract(uv * vec2(scale, scaleY));
        vec2 tileID = floor(uv * vec2(scale, scaleY));
        float v  = o_hash1v2(tileID) * varNoise;
        float edge = max(abs(tileUV.x - 0.5), abs(tileUV.y - 0.5));
        float val  = 1.0 - smoothstep(0.5 - lineWidth - v * 0.1, 0.5 - lineWidth * 0.5, edge);
        return clamp(val, 0.0, 1.0);

    } else if (subMode == 5) {
        // 〔水玉（千鳥配置）〕旧Polka
        vec2 pv = uv * scale;
        vec2 g1 = fract(pv) - 0.5;
        vec2 g2 = fract(pv - 0.5) - 0.5;
        float dist = min(length(g1), length(g2));
        float val = 1.0 - smoothstep(dotRadius - softness * 0.1, dotRadius + softness * 0.1, dist);
        return clamp(val, 0.0, 1.0);

    } else {
        // 〔ドットマトリクス〕旧DotMatrix (scale, scaleY, dotRadius, varNoiseを利用)
        vec2 pv = uv * vec2(scale, scaleY);
        vec2 pos = floor(pv);
        vec2 fractPos = fract(pv) - 0.5;
        float n = o_hash1v2(pos + vec2(u_time * 0.2, 0.0));
        float alpha = step(varNoise, n);
        float val = 1.0 - smoothstep(dotRadius - max(0.001, softness * 0.1), dotRadius + max(0.001, softness * 0.1), length(fractPos));
        return clamp(val * alpha, 0.0, 1.0);
    }
}

// 60: Lines (統合型 - subMode: 0=直線, 1=ジグザグ, 2=クロスハッチ)
float o_typeLines(vec2 uv, float mode) {
    int subMode = int(mode);
    float freq, angle1, lineWidth, softness, amp, angle2;
    if (subMode == 0) {
        freq = o_params[0];
        angle1 = o_params[1] * 3.14159265 / 180.0;
        lineWidth = o_params[2];
        softness = clamp(o_params[3], 0.0, 1.0);
    }
    else if (subMode == 1) {
        freq = o_params[0];
        angle1 = o_params[1] * 3.14159265 / 180.0;
        lineWidth = o_params[2];
        softness = clamp(o_params[3], 0.0, 1.0);
        amp = o_params[4];
    }
    else if (subMode == 2) {
        freq = o_params[0];
        angle1 = o_params[1] * 3.14159265 / 180.0;
        lineWidth = o_params[2];
        angle2 = o_params[3] * 3.14159265 / 180.0;
    }

    if (subMode == 0) {
        // 〔直線〕旧Lines
        float c = cos(angle1), s = sin(angle1);
        vec2 p = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);
        float dist = abs(fract(p.x * freq) - 0.5) * 2.0;
        return clamp(1.0 - smoothstep(lineWidth - softness * 0.1, lineWidth + softness * 0.1, dist), 0.0, 1.0);
    } else if (subMode == 1) {
        // 〔ジグザグ〕旧Zigzag
        float c = cos(angle1), s = sin(angle1);
        vec2 uvRot = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);
        float y = uvRot.y * freq;
        float z = abs(fract(uvRot.x * freq) - 0.5) * 2.0 * amp;
        float d = abs(fract(y) - 0.5 - z + amp*0.5) * 2.0;
        return clamp(1.0 - smoothstep(lineWidth - softness * 0.1, lineWidth + softness * 0.1, d), 0.0, 1.0);
    } else {
        // 〔クロスハッチ〕旧Crosshatch
        vec2 dir1 = vec2(cos(angle1), sin(angle1));
        vec2 dir2 = vec2(cos(angle2), sin(angle2));
        float l1 = abs(fract(dot(uv, dir1) * freq) - 0.5) * 2.0;
        float l2 = abs(fract(dot(uv, dir2) * freq) - 0.5) * 2.0;
        float v1 = 1.0 - smoothstep(lineWidth - softness * 0.1, lineWidth + softness * 0.1, l1);
        float v2 = 1.0 - smoothstep(lineWidth - softness * 0.1, lineWidth + softness * 0.1, l2);
        return clamp(max(v1, v2), 0.0, 1.0);
    }
}

// 62: TriGrid
float o_typeTriGrid(vec2 uv) {
    float scale = o_params[0];
    float lineWidth = o_params[1];
    vec2 p = uv * scale;
    const float sq3 = 1.7320508;
    vec2 p1v = p;
    vec2 p2v = vec2(p.x + p.y / sq3, p.y - p.x * sq3) * 0.5;
    vec2 p3v = vec2(p.x - p.y / sq3, p.y + p.x * sq3) * 0.5;
    float d1 = abs(fract(p1v.y) - 0.5) * 2.0;
    float d2 = abs(fract(p2v.y) - 0.5) * 2.0;
    float d3 = abs(fract(p3v.y) - 0.5) * 2.0;
    float val1 = 1.0 - smoothstep(lineWidth, lineWidth + 0.05, d1);
    float val2 = 1.0 - smoothstep(lineWidth, lineWidth + 0.05, d2);
    float val3 = 1.0 - smoothstep(lineWidth, lineWidth + 0.05, d3);
    return clamp(max(max(val1, val2), val3), 0.0, 1.0);
}

// 63: RadialLines
float o_typeRadialLines(vec2 uv) {
    float rays = o_params[0];
    float width = o_params[1];
    float softness = o_params[2];
    float spin = o_params[3];
    vec2 centered = uv - 0.5;
    float angle = atan(centered.y, centered.x) + u_time * spin;
    float rayVal = abs(fract(angle * rays / 6.2831853) - 0.5) * 2.0;
    float val = 1.0 - smoothstep(width - softness * 0.1, width + softness * 0.1, rayVal);
    return clamp(val, 0.0, 1.0);
}

// 64: Swirl
float o_typeSwirl(vec2 uv) {
    float arms = o_params[0];
    float twist = o_params[1];
    float centerFocus = o_params[2];
    vec2 centered = uv - 0.5;
    float dist = length(centered);
    float angle = atan(centered.y, centered.x);
    float t = angle * arms + dist * twist * 10.0 - u_time * 2.0;
    float val = sin(t) * 0.5 + 0.5;
    float mask = pow(dist * 2.0, centerFocus);
    return clamp(val * mask, 0.0, 1.0);
}

// 65: PixelNoise
float o_typePixelNoise(vec2 uv) {
    float scale = o_params[0];
    float speed = o_params[1];
    vec2 p = floor(uv * scale);
    float val = o_hash1v2(p + floor(u_time * speed * 10.0));
    return clamp(val, 0.0, 1.0);
}

// 66: StripeNoise
float o_typeStripeNoise(vec2 uv) {
    float scaleX = o_params[0];
    float scaleY = o_params[1];
    float angle = o_params[2] * 3.14159265 / 180.0;
    float contrast = o_params[3];
    float c = cos(angle), s = sin(angle);
    vec2 p = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);
    p *= vec2(scaleX, scaleY);
    float val = o_fbm(p + u_time * 0.1, 4, 2.0, 0.5);
    return clamp((val - 0.5) * contrast + 0.5, 0.0, 1.0);
}

// 68: FlowLines
float o_typeFlowLines(vec2 uv) {
    float scale = o_params[0];
    float density = o_params[1];
    float speed = o_params[2];
    vec2 p = uv * scale;
    float n = o_fbm(p + u_time * speed, 4, 2.0, 0.5);
    float val = sin((uv.y * density + n) * 6.2831853) * 0.5 + 0.5;
    return clamp(pow(val, 2.0), 0.0, 1.0);
}

// 69: SymmetricNoise
float o_typeSymmetricNoise(vec2 uv) {
    float scale = o_params[0];
    float axes = max(1.0, o_params[1]);
    float speed = o_params[2];
    vec2 p = uv - 0.5;
    float r = length(p);
    float a = atan(p.y, p.x);
    float sector = 3.14159265 / axes;
    a = abs(fract(a / sector + 0.5) * sector - sector * 0.5);
    p = vec2(cos(a), sin(a)) * r;
    float n = o_fbm(p * scale + u_time * speed, 5, 2.0, 0.5);
    return clamp(n, 0.0, 1.0);
}

// 70: BevelSquare
float o_typeBevelSquare(vec2 uv) {
    float size = o_params[0];
    float bevel = o_params[1];
    float lightDir = o_params[2] * 3.14159265 / 180.0;
    vec2 p = uv * 2.0 - 1.0;
    vec2 d = abs(p) - vec2(size);
    float dist = max(d.x, d.y);
    float mask = 1.0 - smoothstep(0.0, 0.05, dist);
    
    vec2 normal;
    if (dist > -bevel) {
        normal = normalize(sign(p) * max(vec2(0.0), d + bevel));
    } else {
        normal = vec2(0.0, 0.0);
    }
    vec2 light = vec2(cos(lightDir), sin(lightDir));
    float lighting = dot(normal, light) * 0.5 + 0.5;
    return clamp(mix(1.0, lighting, smoothstep(-bevel, 0.0, dist)) * mask, 0.0, 1.0);
}

// 71: PyramidPattern
float o_typePyramidPattern(vec2 uv) {
    float scale = o_params[0];
    float depth = o_params[1];
    vec2 p = fract(uv * scale) - 0.5;
    float d = max(abs(p.x), abs(p.y));
    float val = 1.0 - d * 2.0 * depth;
    return clamp(val, 0.0, 1.0);
}

// 73: CellularEdge
float o_typeCellularEdge(vec2 uv) {
    float scale = o_params[0];
    float jitter = o_params[1];
    float thickness = o_params[2];
    vec2 p = uv * scale;
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 nb = vec2(float(x), float(y));
            vec2 pt = o_hash2v2(pi + nb) * jitter;
            vec2 diff = nb + pt - pf;
            float d = dot(diff, diff);
            if (d < d1) {
                d2 = d1;
                d1 = d;
            } else if (d < d2) {
                d2 = d;
            }
        }
    }
    float dist = sqrt(d2) - sqrt(d1);
    float val = 1.0 - smoothstep(thickness, thickness + 0.05, dist);
    return clamp(val, 0.0, 1.0);
}

// 74: Weave
float o_typeWeave(vec2 uv) {
    float scale = o_params[0];
    float width = o_params[1];
    float shadow = o_params[2];
    vec2 p = uv * scale;
    vec2 f = fract(p);
    vec2 i = floor(p);
    
    float parity = mod(i.x + i.y, 2.0);
    float v = 0.0;
    if (parity < 0.5) {
        float dx = abs(f.y - 0.5) * 2.0;
        float dy = abs(f.x - 0.5) * 2.0;
        if (dx < width) {
            v = 1.0 - dx * shadow;
        } else if (dy < width) {
            v = 0.5 - dy * shadow;
        }
    } else {
        float dx = abs(f.y - 0.5) * 2.0;
        float dy = abs(f.x - 0.5) * 2.0;
        if (dy < width) {
            v = 1.0 - dy * shadow;
        } else if (dx < width) {
            v = 0.5 - dx * shadow;
        }
    }
    return clamp(v, 0.0, 1.0);
}

// 75: SpiralV2
float o_typeSpiralV2(vec2 uv) {
    float arms = o_params[0];
    float power = o_params[1];
    float speed = o_params[2];
    vec2 centered = uv - 0.5;
    float r = length(centered);
    float a = atan(centered.y, centered.x);
    float v = sin(arms * a + log(r) * 10.0 * power + u_time * speed);
    return clamp(v * 0.5 + 0.5, 0.0, 1.0);
}

// 76: Scanline
float o_typeScanline(vec2 uv) {
    float count = o_params[0];
    float speed = o_params[1];
    float brightness = o_params[2];
    float y = uv.y * count + u_time * speed;
    float val = sin(y) * 0.5 + 0.5;
    return clamp(val * brightness, 0.0, 1.0);
}

// 78: Kaleido
float o_typeKaleido(vec2 uv) {
    float sides = o_params[0];
    float scale = o_params[1];
    float speed = o_params[2];
    vec2 p = uv - 0.5;
    float r = length(p);
    float a = atan(p.y, p.x);
    float pi2 = 6.2831853;
    float segment = pi2 / sides;
    a = mod(a, segment);
    a = abs(a - segment / 2.0);
    p = r * vec2(cos(a), sin(a));
    p *= scale;
    float val = o_snoise(p + u_time * speed) * 0.5 + 0.5;
    return clamp(val, 0.0, 1.0);
}

// 79: FractalCamo
float o_typeFractalCamo(vec2 uv) {
    float scale = o_params[0];
    float levels = o_params[1];
    float smoothness = o_params[2];
    vec2 p = uv * scale;
    float n = o_fbm(p, 6, 2.0, 0.5);
    n = n * levels;
    float level = floor(n);
    float f = smoothstep(0.0, smoothness, fract(n));
    float val = (level + f) / levels;
    return clamp(val, 0.0, 1.0);
}

// 81: SweepGradient
float o_typeSweepGradient(vec2 uv) {
    float turns = o_params[0];
    float offset = o_params[1] * 3.14159265 / 180.0;
    vec2 p = uv - 0.5;
    float a = atan(p.y, p.x) + offset;
    a = a / (2.0 * 3.14159265) + 0.5;
    float val = fract(a * turns);
    return clamp(val, 0.0, 1.0);
}

// 82: DiamondGrid (統合型 - subMode: 0=アウトライン, 1=塗りつぶし)
float o_typeDiamondGrid(vec2 uv, float mode) {
    int subMode = int(mode);
    float scale, lineWidth, softness;
    if (subMode == 0) {
        scale = o_params[0];
        lineWidth = o_params[1];
        softness = clamp(o_params[2], 0.0, 1.0);
    }
    else if (subMode == 1) {
        scale = o_params[0];
        lineWidth = o_params[1];
        softness = clamp(o_params[2], 0.0, 1.0);
    }

    if (subMode == 0) {
        // 〔アウトライン〕旧DiamondGrid
        vec2 p = uv * scale;
        vec2 p2v = vec2(p.x - p.y, p.x + p.y);
        float d1 = abs(fract(p2v.x) - 0.5) * 2.0;
        float d2 = abs(fract(p2v.y) - 0.5) * 2.0;
        float v1 = 1.0 - smoothstep(lineWidth - softness * 0.1, lineWidth + softness * 0.1, d1);
        float v2 = 1.0 - smoothstep(lineWidth - softness * 0.1, lineWidth + softness * 0.1, d2);
        return clamp(max(v1, v2), 0.0, 1.0);
    } else {
        // 〔塗りつぶし〕旧DiamondPattern
        vec2  p = uv * scale;
        vec2  a = abs(fract(p) - 0.5);
        float d = a.x + a.y;
        float val = 1.0 - smoothstep(lineWidth * 0.4 - softness * 0.1,
                                       lineWidth * 0.4 + softness * 0.1, d);
        return clamp(val, 0.0, 1.0);
    }
}

// 83: Bricks
float o_typeBricks(vec2 uv) {
    float cols = o_params[0];
    float rows = o_params[1];
    float mortar = o_params[2];
    float shift = o_params[3];
    vec2 p = uv * vec2(cols, rows);
    float yi = floor(p.y);
    float offset = mod(yi, 2.0) * shift;
    float x = p.x + offset;
    vec2 b = fract(vec2(x, p.y));
    vec2 d = min(b, 1.0 - b);
    float dist = min(d.x * rows / cols, d.y);
    float val = smoothstep(0.0, mortar, dist);
    return clamp(val, 0.0, 1.0);
}

// 84: ChainLink
float o_typeChainLink(vec2 uv) {
    float scale = o_params[0];
    float thickness = o_params[1];
    vec2 p = uv * scale;
    vec2 i = floor(p);
    vec2 f = fract(p) - 0.5;
    float dist = length(f) * 2.0;
    float hole = 1.0 - smoothstep(thickness, thickness + 0.1, dist);
    return clamp(hole, 0.0, 1.0);
}

// 85: PlasmaV2
float o_typePlasmaV2(vec2 uv) {
    float scale = o_params[0];
    float speed = o_params[1];
    float complexity = o_params[2];
    vec2 p = uv * scale;
    float t = u_time * speed;
    float v = 0.0;
    for(int i=0; i<5; i++) {
        if (float(i) >= complexity) break;
        v += sin(p.x + t);
        v += sin(p.y + t);
        t += 1.0;
        p = p * vec2(0.8, 1.2) + vec2(v);
    }
    v = sin(v * 3.14159) * 0.5 + 0.5;
    return clamp(v, 0.0, 1.0);
}

// 86: GrungeV2
float o_typeGrungeV2(vec2 uv) {
    float scale = o_params[0];
    float scratches = o_params[1];
    float spots = o_params[2];
    vec2 p = uv * scale;
    float np = o_fbm(p * 5.0, 6, 2.0, 0.5);
    float ns = o_snoise(p * vec2(10.0, 0.5));
    float scratchVal = smoothstep(1.0 - scratches, 1.0, abs(ns));
    float spotVal = smoothstep(1.0 - spots, 1.0, np);
    return clamp(max(scratchVal, spotVal), 0.0, 1.0);
}

// 87: Pulse
float o_typePulse(vec2 uv) {
    float freq = o_params[0];
    float width = o_params[1];
    float count = o_params[2];
    vec2 p = uv - 0.5;
    float t = u_time * freq;
    float r = length(p) * 2.0;
    float rings = fract(r * count - t);
    float val = 1.0 - abs(rings - 0.5) * 2.0;
    val = smoothstep(1.0 - width * 2.0, 1.0, val);
    return clamp(val, 0.0, 1.0);
}

// 88: Burst
float o_typeBurst(vec2 uv) {
    float rays = o_params[0];
    float noiseFreq = o_params[1];
    float power = o_params[2];
    vec2 p = uv - 0.5;
    float a = atan(p.y, p.x);
    float n = o_snoise(vec2(a * noiseFreq, u_time)) * 0.5 + 0.5;
    float val = abs(sin(a * rays/2.0 + n));
    val = pow(val, power);
    float r = length(p) * 2.0;
    return clamp(val * max(0.0, 1.0 - r + n*0.2), 0.0, 1.0);
}

// 89: Twirl
float o_typeTwirl(vec2 uv) {
    float strength = o_params[0];
    float radius = o_params[1];
    float baseScale = o_params[2];
    vec2 p = uv - 0.5;
    float dist = length(p);
    float angle = atan(p.y, p.x);
    float twirlAmount = strength * max(0.0, radius - dist) / radius;
    float newAngle = angle + twirlAmount;
    vec2 newP = vec2(cos(newAngle), sin(newAngle)) * dist;
    float val = o_fbm((newP + 0.5) * baseScale + u_time * 0.5, 4, 2.0, 0.5);
    return clamp(val, 0.0, 1.0);
}

// 90: Vignette
float o_typeVignette(vec2 uv) {
    float radius = o_params[0];
    float softness = o_params[1];
    float roundness = o_params[2];
    vec2 p = uv - 0.5;
    float lg = length(p);
    float bx = max(abs(p.x), abs(p.y));
    float dist = mix(bx, lg, roundness) * 2.0;
    float val = 1.0 - smoothstep(radius - softness, radius, dist);
    return clamp(val, 0.0, 1.0);
}

// 91: Halftone
float o_typeHalftone(vec2 uv) {
    float scale = o_params[0];
    float angle = o_params[1] * 3.14159265 / 180.0;
    float contrast = o_params[2];
    float c = cos(angle), s = sin(angle);
    vec2 p = vec2(c * uv.x - s * uv.y, s * uv.x + c * uv.y);
    p *= scale;
    float dotSize = (sin(p.x) * sin(p.y)) * 0.5 + 0.5;
    float img = uv.x * 0.5 + uv.y * 0.5;
    float val = smoothstep(img - contrast * 0.1, img + contrast * 0.1, dotSize);
    return clamp(val, 0.0, 1.0);
}

// 92: Mosaic
float o_typeMosaic(vec2 uv) {
    float blocksX = o_params[0];
    float blocksY = o_params[1];
    float scale = o_params[2];
    vec2 p = floor(uv * vec2(blocksX, blocksY)) / vec2(blocksX, blocksY);
    float val = o_fbm(p * scale + u_time * 0.1, 4, 2.0, 0.5);
    return clamp(val, 0.0, 1.0);
}

// 93: VoronoiFluid
float o_typeVoronoiFluid(vec2 uv) {
    float scale = o_params[0];
    float speed = o_params[1];
    float smoothness = o_params[2];
    vec2 p = uv * scale;
    float t = u_time * speed;
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float res = 8.0;
    for(int j=-1; j<=1; j++) {
        for(int i=-1; i<=1; i++) {
            vec2 b = vec2(float(i), float(j));
            vec2 pt = o_hash2v2(pi + b);
            pt = 0.5 + 0.5 * sin(t + 6.2831 * pt);
            vec2 r = vec2(b) - pf + pt;
            float d = dot(r, r);
            res = min(res, d);
        }
    }
    float val = smoothstep(0.0, smoothness, res);
    return clamp(1.0 - val, 0.0, 1.0);
}

// 94: Grain
float o_typeGrain(vec2 uv) {
    float strength = o_params[0];
    float speed = o_params[1];
    float n = o_hash1v2(uv + floor(u_time * speed * 10.0) * 0.1);
    float val = mix(0.5, n, strength);
    return clamp(val, 0.0, 1.0);
}

// 95: DistortionWave
float o_typeDistortionWave(vec2 uv) {
    float freq = o_params[0];
    float amp = o_params[1];
    float baseScale = o_params[2];
    vec2 p = uv;
    p.x += sin(p.y * freq + u_time * 2.0) * amp;
    p.y += cos(p.x * freq + u_time * 2.0) * amp;
    float val = o_fbm(p * baseScale, 5, 2.0, 0.5);
    return clamp(val, 0.0, 1.0);
}

// 96: PolarDots
float o_typePolarDots(vec2 uv) {
    float rings = o_params[0];
    float dots = o_params[1];
    float radius = o_params[2];
    vec2 p = uv - 0.5;
    float r = length(p);
    float a = atan(p.y, p.x);
    float ringIdx = floor(r * rings);
    float ringR = (ringIdx + 0.5) / rings;
    float dotSpacing = 3.14159265 * 2.0 / dots;
    float aIdx = floor(a / dotSpacing);
    float dotA = (aIdx + 0.5) * dotSpacing;
    vec2 center = vec2(cos(dotA), sin(dotA)) * ringR;
    float dist = length(p - center);
    float dotRad = radius / rings * 0.5;
    float val = 1.0 - smoothstep(dotRad - 0.01, dotRad, dist);
    val *= step(r, 0.5);
    return clamp(val, 0.0, 1.0);
}

// 98: Crystal
float o_typeCrystal(vec2 uv) {
    float scale = o_params[0];
    float jagged = o_params[1];
    float layers = o_params[2];
    vec2 p = uv * scale;
    float val = 0.0;
    float amp = 1.0;
    for(int i=0; i<5; i++) {
        if (float(i) >= layers) break;
        vec2 pi = floor(p);
        vec2 pf = fract(p);
        float d1 = 8.0;
        for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
                vec2 nb = vec2(float(x), float(y));
                vec2 pt = o_hash2v2(pi + nb) * jagged;
                vec2 diff = nb + pt - pf;
                d1 = min(d1, max(abs(diff.x), abs(diff.y)));
            }
        }
        val += d1 * amp;
        p *= 2.0;
        amp *= 0.5;
    }
    return clamp(val, 0.0, 1.0);
}

// 99: AbsNoise
float o_typeAbsNoise(vec2 uv) {
    float scale = o_params[0];
    float power = o_params[1];
    float octaves = o_params[2];
    vec2 p = uv * scale + u_time * 0.5;
    float n = 0.0;
    float amp = 1.0;
    float freq = 1.0;
    for(int i=0; i<8; i++) {
        if(float(i) >= octaves) break;
        n += abs(o_snoise(p * freq)) * amp;
        freq *= 2.0;
        amp *= 0.5;
    }
    return clamp(pow(n, power), 0.0, 1.0);
}

// 100: EnergyRing
float o_typeEnergyRing(vec2 uv) {
    float radius = o_params[0];
    float thickness = o_params[1];
    float noiseScale = o_params[2];
    float power = o_params[3];
    vec2 p = uv - 0.5;
    float angle = atan(p.y, p.x);
    // 円周上のノイズ
    float n = o_snoise(vec2(cos(angle), sin(angle)) * noiseScale + u_time * 2.0) * 0.5 + 0.5;
    float dist = length(p);
    // 半径をノイズで揺らす
    float r = radius + n * thickness;
    float lineDist = abs(dist - r);
    float val = thickness / (lineDist * 10.0 + thickness);
    return clamp(pow(val, power), 0.0, 1.0);
}

// 101: SparkBurst
float o_typeSparkBurst(vec2 uv) {
    float count = o_params[0];
    float speed = o_params[1];
    float len = o_params[2];
    float width = o_params[3];
    vec2 p = uv - 0.5;
    float angle = atan(p.y, p.x);
    float dist = length(p);
    
    // 角度を分割してパーティクルを配置
    float segment = floor(angle * count / 6.2831853);
    float segmentAngle = (segment + 0.5) * 6.2831853 / count;
    
    // 各パーティクルのランダムプロパティ
    float hash = o_hash1(segment);
    float timeOffset = hash * 10.0;
    float pSpeed = speed * (0.5 + hash * 0.5);
    
    // 進行度 (0.0 から 1.0 でループ)
    float progress = fract(u_time * pSpeed + timeOffset);
    // 中心から外へ移動
    float pRadius = progress * 1.5;
    
    // 角度のズレ (線の太さ)
    float angleDist = abs(angle - segmentAngle);
    // 距離のズレ (線の長さ)
    float radDist = abs(dist - pRadius);
    
    // 描画
    float val = smoothstep(width / dist, 0.0, angleDist); // 外側ほど太くならないように補正
    val *= smoothstep(len, 0.0, radDist);
    // フェードアウト
    val *= (1.0 - progress);
    
    // 中心付近の除外
    val *= smoothstep(0.0, 0.1, dist);

    return clamp(val, 0.0, 1.0);
}

// 102: Wormhole
// Wrap gradient lattice indices, not the interpolated value: the angular
// boundary then shares both noise values and slopes, including seeded animation.
float o_wormholePerlin(vec2 p, float period) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    // Snap wrapped integer cells before hashing: some GPUs approximate mod
    // for negative coordinates, and tiny hash-input errors become visible.
    float y0 = floor(mod(i.y, period) + 0.5);
    if (y0 >= period) y0 = 0.0;
    float y1 = y0 + 1.0;
    if (y1 >= period) y1 = 0.0;
    float a = o_hash1v2(vec2(i.x, y0)) * 6.2831853;
    float b = o_hash1v2(vec2(i.x + 1.0, y0)) * 6.2831853;
    float c = o_hash1v2(vec2(i.x, y1)) * 6.2831853;
    float d = o_hash1v2(vec2(i.x + 1.0, y1)) * 6.2831853;
    float va = dot(vec2(cos(a), sin(a)), f);
    float vb = dot(vec2(cos(b), sin(b)), f - vec2(1,0));
    float vc = dot(vec2(cos(c), sin(c)), f - vec2(0,1));
    float vd = dot(vec2(cos(d), sin(d)), f - vec2(1,1));
    return mix(mix(va, vb, u.x), mix(vc, vd, u.x), u.y) * 0.5 + 0.5;
}

float o_typeWormhole(vec2 uv) {
    float scale = o_params[0];
    float speed = o_params[1];
    float voidSize = o_params[2];
    float contrast = o_params[3];
    vec2 p = uv - 0.5;
    float dist = length(p);
    float angle = atan(p.y, p.x);

    // 吸い込まれるようなUV座標変形
    // 中心に近いほどスケールが大きくなり、角度がねじれる
    float twirl = 1.0 / (dist * 2.0 + 0.1);
    vec2 polarUv = vec2(
        1.0 / (dist + 0.01) * scale - u_time * speed * 2.0,
        // 13 lattice cells per turn is close to the original 4*PI density.
        angle * (13.0 / 6.28318530718) + twirl - u_time * speed
    );

    float n = 0.0;
    float frequency = 1.0;
    float amplitude = 0.5;
    for (int i = 0; i < 4; i++) {
        n += amplitude * o_wormholePerlin(polarUv * frequency, 13.0 * frequency);
        frequency *= 2.0;
        amplitude *= 0.5;
    }
    float val = pow(n, contrast);
    
    // 中心部分（ブラックホール）をくり抜く
    float mask = smoothstep(voidSize - 0.1, voidSize + 0.1, dist);
    
    return clamp(val * mask, 0.0, 1.0);
}

// 103: StarFlare
float o_typeStarFlare(vec2 uv) {
    float intensity = o_params[0];
    float spikeWidth = o_params[1];
    float spikeLen = o_params[2];
    float haloSize = o_params[3];
    
    vec2 p = uv - 0.5;
    float dist = length(p);
    
    // コアの光
    // A multiplier of one preserves existing presets; zero removes the core.
    float coreSize = max(o_params[4], 0.0);
    float core = coreSize > 0.0 ? clamp(0.02 / (dist * dist / (coreSize * coreSize) + 0.001), 0.0, 1.0) : 0.0;
    
    // 十字の光の筋 (スパイク)
    // x軸とy軸に沿った距離
    float dx = abs(p.x);
    float dy = abs(p.y);
    
    float spikeX = (spikeWidth / (dy * 50.0 + spikeWidth)) * max(0.0, 1.0 - dx / spikeLen);
    float spikeY = (spikeWidth / (dx * 50.0 + spikeWidth)) * max(0.0, 1.0 - dy / spikeLen);
    float spikes = spikeX + spikeY;

    // ハロ (周囲のぼやっとした光)
    float halo = smoothstep(haloSize, 0.0, dist) * 0.3;

    // またたき (フリッカー)
    float flicker = o_snoise(vec2(u_time * 5.0, 0.0)) * 0.1 + 0.9;

    float val = (core + spikes * 2.0 + halo) * intensity * flicker;
    return clamp(val, 0.0, 1.0);
}

// 104: ImpactLines
float o_typeImpactLines(vec2 uv) {
    float density = o_params[0];
    float len = o_params[1];
    float sharpness = o_params[2];
    float centerClear = o_params[3];

    vec2 p = uv - 0.5;
    float angle = atan(p.y, p.x);
    float dist = length(p);

    // 放射状の線 (1Dノイズっぽいもの)
    float n = o_hash1(floor(angle * density) / density);
    
    // ランダムなアニメーション（チカチカ入れ替わる）
    float t = floor(u_time * 15.0);
    float anim = o_hash1(n + t);

    // 線の太さ
    float line = smoothstep(sharpness * 0.1, 0.0, abs(fract(angle * density) - 0.5));

    // 各線の長さ (ランダム)
    float innerEdge = centerClear + anim * len;
    float mask = smoothstep(innerEdge - 0.05, innerEdge + 0.05, dist);

    float val = line * mask * (0.5 + anim * 0.5);
    return clamp(val, 0.0, 1.0);
}

// 105: AuraRing
float o_typeAuraRing(vec2 uv) {
    float radius = o_params[0];
    float thickness = o_params[1];
    float flameScale = o_params[2];
    float rayIntensity = o_params[3];

    vec2 p = uv - 0.5;
    float dist = length(p);
    float angle = atan(p.y, p.x);

    // リング本体の形（少し歪ませる）
    float distort = o_snoise(vec2(cos(angle), sin(angle)) * flameScale * 0.5 + u_time) * 0.1;
    float r = radius + distort * thickness;
    
    // ベースとなるリング
    float ring = thickness / (abs(dist - r) * 10.0 + thickness);

    // 炎状のモヤ
    vec2 noiseUv = vec2(angle * flameScale, dist * flameScale - u_time * 2.0);
    float flame = o_fbm(noiseUv, 3, 2.0, 0.5);
    
    // 放射状の光 (Ray)
    float rayNoise = o_hash1(floor(angle * 30.0) / 30.0);
    float ray = smoothstep(0.5, 1.0, flame) * (1.0 - dist) * rayIntensity * rayNoise;

    float val = ring * flame * 2.0 + ray;
    return clamp(val, 0.0, 1.0);
}

// 106: Crescent (統合型 - subMode でスタイルを切り替え)
// subMode: 0=従来, 1=内側グロー, 2=クレセント+リング
float o_typeCrescent(vec2 uv, float mode) {
    float radius = o_params[0];
    float innerRadius = o_params[1];
    float angle = o_params[2] * 3.14159265 / 180.0;
    float softness = o_params[3];
    float glowPower = o_params[4];
    float ringWidth = o_params[5];

    vec2 p = uv - 0.5;
    
    float dist1 = length(p);
    float val1 = 1.0 - smoothstep(radius - softness, radius, dist1);
    
    vec2 offset = vec2(cos(angle), sin(angle)) * (radius - innerRadius) * 0.5;
    float dist2 = length(p - offset);
    float val2  = smoothstep(innerRadius - softness, innerRadius, dist2);
    float fill  = val1 * val2;

    float glow = 0.0;
    if (glowPower > 0.0) {
        float innerEdgeDist = abs(dist2 - innerRadius);
        glow = exp(-innerEdgeDist * glowPower * 10.0) * val1;
    }

    float ring = 0.0;
    if (ringWidth > 0.0) {
        ring = 1.0 - smoothstep(radius - ringWidth, radius, dist1);
        ring -= 1.0 - smoothstep(radius - ringWidth * 2.0, radius - ringWidth, dist1);
    }

    return clamp(fill + glow * 0.8 + max(0.0, ring), 0.0, 1.0);
}


// 107: Glare
float o_typeGlare(vec2 uv) {
    float rays = o_params[0];
    float width = o_params[1];
    float len = o_params[2];
    float coreInt = o_params[3];

    vec2 p = uv - 0.5;
    float dist = length(p);
    float a = atan(p.y, p.x);
    
    // 中心点
    float core = clamp(0.1 / (dist * (20.0 - coreInt * 10.0) + 0.1), 0.0, 1.0);

    // スパイク
    float val = 0.0;
    for(float i=0.0; i<8.0; i++) {
        if(i >= rays) break;
        // 角度の設定
        float ang = a + i * 3.14159265 / rays;
        // 横にする
        float spikeDist = abs(sin(ang)) * dist;
        float spike = (width / (spikeDist * 100.0 + width)) * max(0.0, 1.0 - dist / len);
        val += spike;
    }
    
    val += core * coreInt;
    return clamp(val, 0.0, 1.0);
}

// 108: LaserBeam
float o_typeLaserBeam(vec2 uv) {
    float density = o_params[0];
    float speed = o_params[1];
    float heightVar = o_params[2];
    float glow = o_params[3];

    // 水平方向
    vec2 p = uv;
    
    // y軸ベースにノイズを生成し、直線を引く
    float yGrid = floor(p.y * density) / density;
    
    // その位置でのランダムジェネレータ
    float hash = o_hash1(yGrid);
    
    // 描画される線幅のバリエーション
    float h = mix(0.1, 1.0, hash) * heightVar;
    
    // 線の位置
    float lineDist = abs(fract(p.y * density) - 0.5);
    
    // 水平方向の動き
    float xMove = fract(p.x - u_time * speed * (hash - 0.5) * 2.0);
    // ランダムな破線にするためのX座標マスク
    float xMask = smoothstep(0.4, 0.6, o_hash1v2(vec2(floor(xMove * 5.0), yGrid)));

    float line = (0.01 / (lineDist * 5.0 / h + 0.01)) * xMask;
    
    // グロー
    float lGlow = smoothstep(0.5, 0.0, lineDist) * glow * xMask;

    return clamp(line + lGlow, 0.0, 1.0);
}

// 109: GlitchBlock
float o_typeGlitchBlock(vec2 uv) {
    float scaleX = o_params[0];
    float scaleY = o_params[1];
    float speed = o_params[2];
    float density = o_params[3];

    vec2 p = uv;
    // タイミングを離散的にする（カクカク動く）
    float t = floor(u_time * speed * 10.0) / 10.0;
    
    // ブロック単位の座標
    vec2 grid = vec2(
        floor(p.x * scaleX),
        floor(p.y * scaleY)
    );
    
    // 横方向に引き伸ばされたランダムノイズ
    float n = o_hash1v2(grid + vec2(t * 0.1, t));
    
    // しきい値でブロックをON/OFF
    float val = step(1.0 - density, n);
    
    // 薄いノイズも混ぜる
    val += smoothstep(1.0 - density * 1.5, 1.0, n) * 0.5;

    return clamp(val, 0.0, 1.0);
}

// -------------------------
// 110: AnalogGlitch (アナログ・VHS風横ノイズ)
// params: [0]lines, [1]speed, [2]glitchWidth, [3]sharpness
// -------------------------
float o_typeAnalogGlitch(vec2 uv) {
    float lines = max(1.0, o_params[0]);  // 走査線数
    float speed = o_params[1];
    float gWidth = o_params[2];
    float sharpness = max(0.1, o_params[3]);

    vec2 p = vec2(uv.x, floor(uv.y * lines) / lines);
    float t = u_time * speed + 1.0; // +1.0 でtime=0でもてきときにならない
    float r1 = o_hash1v2(vec2(p.y * 1.3, floor(t * 5.0) * 0.1));
    float r2 = o_hash1v2(vec2(p.y * 2.7, floor(t * 3.1) * 0.3));

    // 各行のランダムなXズレ
    float shift = (r1 - 0.5) * gWidth;
    // ノイズ値（snoiseは-1ひ1なのので渔標化）
    float noiseVal = o_snoise(vec2((uv.x + shift) * 3.0, p.y * 5.0 + t * 0.3)) * 0.5 + 0.5;
    // 毎行に別のノイズのブレンド
    float lineNoise = o_hash1v2(vec2(p.y * 5.0, t * 0.05)) * 0.5 + 0.3;
    
    float v = mix(lineNoise, noiseVal, 0.7);
    v = clamp(v, 0.0, 1.0);
    v = pow(v, 1.0 / sharpness);

    return clamp(v, 0.0, 1.0);
}

// -------------------------
// 111: CosmicPortal (宇宙の渦/ブラックホール)
// params: [0]zoom, [1]twist, [2]evoSpeed, [3]detail
// -------------------------
float o_typeCosmicPortal(vec2 uv) {
    float zoom = max(0.1, o_params[0]);
    float twist = o_params[1];
    float speed = o_params[2];
    float detail = max(0.1, o_params[3]);

    vec2 p = uv - 0.5;
    float r = length(p);
    float a = atan(p.y, p.x);

    // 渦巻き表現
    float warpAngle = twist * exp(-r * 4.0);
    float ta = a + warpAngle;
    vec2 vortexUv = vec2(cos(ta), sin(ta)) * r * zoom;
    
    // FBMで星雲モヤ
    float t = u_time * speed;
    float n1 = o_fbm(vortexUv * 2.0 + vec2(0.3, 0.7) + t * 0.3, 4, 2.0, 0.5);
    float n2 = o_fbm(vortexUv * 3.5 + vec2(1.1, 2.3) - t * 0.2, 4, 2.0, 0.5);
    float n3 = o_fbm(vortexUv * 7.0 + vec2(3.7, 0.9) + t * 0.1, 4, 2.0, 0.5);

    float val = (n1 + n2 * 0.5 + n3 * 0.25) / 1.75;
    val = clamp(val, 0.0, 1.0);
    val = pow(val, 1.0 / detail);

    // 中心を少し陰にする
    float centerDark = 1.0 - smoothstep(0.0, 0.1, r);
    val = max(0.0, val - centerDark * 0.5);

    return clamp(val, 0.0, 1.0);
}

// -------------------------
// 112: CyberBlock (四角い集合ノイズ)
// params: [0]grid, [1]flashSpeed, [2]density, [3]blur
// -------------------------
float o_typeCyberBlock(vec2 uv) {
    float grid = max(1.0, o_params[0]);
    float speed = o_params[1];
    float density = o_params[2];
    float blur = o_params[3];

    vec2 p = uv * grid;
    vec2 id = floor(p);
    vec2 lp = fract(p);

    // 各セルにランダムな値
    float r = o_hash1v2(id);
    float t = u_time * speed;
    
    // ランダムな位相でサイン波（time=0でも各セルがバラバラな値を持つ）
    float appear = sin(t + r * 6.28318) * 0.5 + 0.5;
    
    // 出現率の閾値処理
    float v = smoothstep(1.0 - density, 1.0, appear);
    
    // エッジの処理（blur > 0 なら円滑な境界、それ以外はベタ層り）
    float blurAmt = max(blur, 0.01); // 少なくとも2pxのソフトエッジ
    float edgeD = min(min(lp.x, 1.0-lp.x), min(lp.y, 1.0-lp.y));
    v *= smoothstep(0.0, blurAmt, edgeD);
    
    return clamp(v, 0.0, 1.0);
}

// -------------------------
// 113: ToxicCloud (毒の雲・煙)
// params: [0]scale, [1]speed, [2]octaves, [3]softness
// -------------------------
float o_typeToxicCloud(vec2 uv) {
    float scale = max(0.1, o_params[0]);
    float speed = o_params[1];
    float octavesParam = o_params[2];
    float soft = max(0.01, o_params[3]);

    vec2 p = uv * scale;
    float t = u_time * speed;

    // octavesが0や未初期化のときも安全に動だす
    int oct = max(1, int(octavesParam));
    
    // Domain Warping
    vec2 q = vec2(
        o_fbm(p + vec2(1.7, 9.2), oct, 2.0, 0.5),
        o_fbm(p + vec2(8.3, 2.8), oct, 2.0, 0.5)
    );
    vec2 r = vec2(
        o_fbm(p + 4.0 * q + vec2(0.0, t * 0.5), oct, 2.0, 0.5),
        o_fbm(p + 4.0 * q + vec2(5.2, t * 0.3), oct, 2.0, 0.5)
    );
    float n = o_fbm(p + r * 3.0 + vec2(t * 0.2, 0.0), oct, 2.0, 0.5);
    n = clamp(n, 0.0, 1.0);
    
    float v = smoothstep(0.2, 0.9, n);
    v = pow(v, 1.0 / soft);
    
    return clamp(v, 0.0, 1.0);
}

// -------------------------
// 114: GeoRelief (地形・レリーフ風ノイズ)
// params: [0]scale, [1]elevation, [2]detail, [3]sharpness
// -------------------------
float o_typeGeoRelief(vec2 uv) {
    float scale = max(0.1, o_params[0]);
    float elev = max(0.01, o_params[1]);
    float detail = max(0.1, o_params[2]);
    float sharp = max(0.01, o_params[3]);

    vec2 p = uv * scale;
    float n = 0.0;
    float amp = 1.0;
    float freq = 1.0;
    float maxAmp = 0.0;
    
    for (int i = 0; i < 5; i++) {
        // o_snoise は-1～1返すので、絕対値後に0～1になる
        float s = abs(o_snoise(p * freq + vec2(3.7, 1.3))); // 基準座標をオフセット
        s = 1.0 - s; // 谷を1、山をを0にリッジ化
        s = pow(s, detail);
        
        n += s * amp;
        maxAmp += amp;
        amp *= 0.5;
        freq *= 2.0;
    }
    n /= maxAmp;
    
    // 陰影（X方向のグラディエント近似）
    float eps = 0.01;
    float nR = 0.0; float amp2 = 1.0; float freq2 = 1.0; float maxA2 = 0.0;
    for (int i = 0; i < 5; i++) {
        float sx = abs(o_snoise((p + vec2(eps, 0.0)) * freq2 + vec2(3.7, 1.3))); sx = 1.0 - sx; sx = pow(sx, detail);
        nR += sx * amp2; maxA2 += amp2; amp2 *= 0.5; freq2 *= 2.0;
    }
    nR /= maxA2;
    float shadow = clamp((nR - n) * 8.0, -1.0, 1.0);
    
    float v = clamp(pow(n * elev, sharp) + shadow * 0.3, 0.0, 1.0);
    return v;
}

float o_getVal0(vec2 uv, int type) {
    float val = -1.0;
    if      (type == 0) val = o_typeCircle(uv, 0.0);
    else if (type == 201) val = o_typeCircle(uv, 2.0);
    else if (type == 202) val = o_typeCircle(uv, 3.0);
    else if (type == 203) val = o_typeCircle(uv, 4.0);
    else if (type == 204) val = o_typeCircle(uv, 5.0);
    else if (type == 232) val = o_typeRing(uv);
    else if (type == 233) val = o_typeWaveRing(uv, 0.0);
    else if (type == 205) val = o_typeWaveRing(uv, 1.0);
    else if (type == 206) val = o_typeWaveRing(uv, 2.0);
    else if (type == 207) val = o_typeWaveRing(uv, 3.0);
    else if (type == 3) val = o_typeGradation(uv, 0.0);
    else if (type == 208) val = o_typeGradation(uv, 1.0);
    else if (type == 209) val = o_typeGradation(uv, 2.0);
    else if (type == 234) val = o_typeWood(uv);
    else if (type == 235) val = o_typeChecker(uv, 0.0);
    else if (type == 210) val = o_typeChecker(uv, 1.0);
    else if (type == 211) val = o_typeChecker(uv, 2.0);
    else if (type == 212) val = o_typeChecker(uv, 3.0);
    else if (type == 236) val = o_typeSpark(uv);
    else if (type == 237) val = o_typeFlare(uv);
    else if (type == 10) val = o_typeCross(uv);
    else if (type == 222) val = o_typeSquareGrid(uv, 2.0);
    else if (type == 238) val = o_typeFlower(uv);
    else if (type == 15) val = o_typePerlinNoise(uv);
    else if (type == 239) val = o_typeFbmNoise(uv);
    else if (type == 240) val = o_typeVoronoiNoise(uv);
    else if (type == 241) val = o_typeVoronoiCell(uv);
    else if (type == 242) val = o_typeSimplexNoise(uv);
    else if (type == 243) val = o_typeMarbleNoise(uv);
    else if (type == 244) val = o_typeCell(uv);
    else if (type == 245) val = o_typeLightning(uv);
    else if (type == 246) val = o_typeSmoke(uv);
    else if (type == 247) val = o_typeFire(uv);
    else if (type == 248) val = o_typeFlame(uv);
    return val;
}

float o_getVal1(vec2 uv, int type) {
    float val = -1.0;
    if (type == 249) val = o_typeFlash(uv);
    else if (type == 27) val = o_typeCloud(uv);
    else if (type == 250) val = o_typeCaustics(uv);
    else if (type == 251) val = o_typeWaterTurbulence(uv);
    else if (type == 252) val = o_typeElectric(uv);
    else if (type == 253) val = o_typeEnergy(uv);
    else if (type == 254) val = o_typeSquiggles(uv);
    else if (type == 255) val = o_typeSpeckle(uv);
    else if (type == 256) val = o_typeGrunge(uv);
    else if (type == 213) val = o_typeHexGrid(uv, 1.0);
    else if (type == 258) val = o_typeSpiral(uv);
    else if (type == 38) val = o_typeRipple(uv);
    else if (type == 259) val = o_typePlasma(uv);
    else if (type == 260) val = o_typeConcentric(uv);
    else if (type == 261) val = o_typeStarBurst(uv);
    else if (type == 262) val = o_typeMetaBalls(uv);
    else if (type == 263) val = o_typeWrinkle(uv);
    else if (type == 264) val = o_typeFabric(uv);
    else if (type == 265) val = o_typeCrack(uv);
    else if (type == 266) val = o_typeLava(uv);
    else if (type == 267) val = o_typeMatrix(uv);
    else if (type == 50) val = o_typeStar(uv, 0.0);
    else if (type == 51) val = o_typePolygon(uv, 0.0);
    else if (type == 268) val = o_typeRectangle(uv, 0.0);
    else if (type == 269) val = o_typeHalo(uv);
    else if (type == 270) val = o_typeRayBurst(uv);
    return val;
}

float o_getVal2(vec2 uv, int type) {
    float val = -1.0;
    if (type == 271) val = o_typeGodRay(uv);
    else if (type == 272) val = o_typeBokeh(uv);
    else if (type == 273) val = o_typeAurora(uv);
    else if (type == 274) val = o_typeShimmer(uv);
    else if (type == 59) val = o_typeSquareGrid(uv, 0.0);
    else if (type == 221) val = o_typeSquareGrid(uv, 1.0);
    else if (type == 222) val = o_typeSquareGrid(uv, 2.0);
    else if (type == 223) val = o_typeSquareGrid(uv, 3.0);
    else if (type == 224) val = o_typeSquareGrid(uv, 4.0);
    else if (type == 225) val = o_typeSquareGrid(uv, 5.0);
    else if (type == 226) val = o_typeSquareGrid(uv, 6.0);
    else if (type == 227) val = o_typeLines(uv, 1.0);
    else if (type == 228) val = o_typeLines(uv, 2.0);
    else if (type == 276) val = o_typeTriGrid(uv);
    else if (type == 277) val = o_typeRadialLines(uv);
    else if (type == 278) val = o_typeSwirl(uv);
    else if (type == 279) val = o_typePixelNoise(uv);
    else if (type == 280) val = o_typeStripeNoise(uv);
    else if (type == 281) val = o_typeFlowLines(uv);
    else if (type == 282) val = o_typeSymmetricNoise(uv);
    else if (type == 283) val = o_typeBevelSquare(uv);
    else if (type == 284) val = o_typePyramidPattern(uv);
    else if (type == 285) val = o_typeCellularEdge(uv);
    else if (type == 286) val = o_typeWeave(uv);
    else if (type == 287) val = o_typeSpiralV2(uv);
    else if (type == 288) val = o_typeScanline(uv);
    else if (type == 289) val = o_typeKaleido(uv);
    else if (type == 290) val = o_typeFractalCamo(uv);
    else if (type == 291) val = o_typeSweepGradient(uv);
    else if (type == 293) val = o_typeBricks(uv);
    return val;
}

float o_getVal3(vec2 uv, int type) {
    float val = -1.0;
    if      (type == 295) val = o_typePlasmaV2(uv);
    else if (type == 296) val = o_typeGrungeV2(uv);
    else if (type == 297) val = o_typePulse(uv);
    else if (type == 298) val = o_typeBurst(uv);
    else if (type == 299) val = o_typeTwirl(uv);
    else if (type == 201) val = o_typeCircle(uv, 2.0);
    else if (type == 300) val = o_typeHalftone(uv);
    else if (type == 301) val = o_typeMosaic(uv);
    else if (type == 302) val = o_typeVoronoiFluid(uv);
    else if (type == 303) val = o_typeGrain(uv);
    else if (type == 304) val = o_typeDistortionWave(uv);
    else if (type == 305) val = o_typePolarDots(uv);
    else if (type == 306) val = o_typeCrystal(uv);
    else if (type == 307) val = o_typeAbsNoise(uv);
    else if (type == 308) val = o_typeEnergyRing(uv);
    else if (type == 309) val = o_typeSparkBurst(uv);
    else if (type == 310) val = o_typeWormhole(uv);
    else if (type == 311) val = o_typeStarFlare(uv);
    else if (type == 312) val = o_typeImpactLines(uv);
    else if (type == 313) val = o_typeAuraRing(uv);
    else if (type == 314) val = o_typeCrescent(uv, 0.0);
    else if (type == 315) val = o_typeGlare(uv);
    else if (type == 316) val = o_typeLaserBeam(uv);
    else if (type == 317) val = o_typeGlitchBlock(uv);
    else if (type == 110) val = o_typeAnalogGlitch(uv);
    else if (type == 318) val = o_typeCosmicPortal(uv);
    else if (type == 319) val = o_typeCyberBlock(uv);
    else if (type == 320) val = o_typeToxicCloud(uv);
    else if (type == 321) val = o_typeGeoRelief(uv);
    return val;
}

`,j=`#version 300 es
layout(location = 0) in vec2 a_pos;
out vec2 vUv;
void main(){
  vUv = a_pos * 0.5 + 0.5;
  gl_Position = vec4(a_pos, 0.0, 1.0);
}
`,M=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D u_base;
uniform sampler2D u_top;
uniform float u_opacity;
uniform int u_blend;
out vec4 fragColor;

float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }

vec3 bmode(vec3 b, vec3 s, int m){
  if (m == 0)  return s;                                        // 正常
  if (m == 1)  return min(b + s, vec3(1.0));                    // 加算
  if (m == 2)  return b * s;                                    // 乘算
  if (m == 3)  return 1.0 - (1.0 - b) * (1.0 - s);              // 滤色
  if (m == 4)  return b;                                        // 遮罩（在 main 里单独处理）
  if (m == 5)  return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, b));   // 叠加
  if (m == 6)  return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, s));   // 柔光
  if (m == 7)  return mix(2.0 * b * s, 1.0 - 2.0 * (1.0 - b) * (1.0 - s), step(0.5, b));   // 强光
  if (m == 8)  return abs(b - s);                                                          // 差值
  if (m == 9)  return b + s - 2.0 * b * s;                                                 // 排除
  if (m == 10) return min(b + s, vec3(1.0));                                               // 线性减淡
  if (m == 11) return max(b, s);                                                           // 变亮
  if (m == 12) return min(b, s);                                                           // 变暗
  if (m == 13) return clamp(b / max(1.0 - s, vec3(1.0e-4)), 0.0, 1.0);                     // 颜色减淡
  if (m == 14) return 1.0 - clamp((1.0 - b) / max(s, vec3(1.0e-4)), 0.0, 1.0);             // 颜色加深
  return s;
}

void main(){
  vec4 b = texture(u_base, vUv);
  vec4 s = texture(u_top, vUv);
  if (u_blend == 4){
    /* 遮罩：用上层的明度当底图的不透明度，实现型抜き */
    float m = clamp(luma(s.rgb) * s.a, 0.0, 1.0);
    fragColor = vec4(b.rgb, clamp(b.a * m, 0.0, 1.0));
    return;
  }
  vec3 blended = bmode(b.rgb, s.rgb, u_blend);
  float o = clamp(u_opacity * s.a, 0.0, 1.0);
  if (b.a < 0.001){
    /* 第一层（空底）：直接落下，保持直通 alpha */
    fragColor = vec4(s.rgb, o);
    return;
  }
  if (b.a >= 0.999){
    /* 底已不透明（黑底/白底文档）：把层 alpha 烧进 rgb、输出保持不透明。
       ★ 这正是原版 main() 的行为——黑底文档直出 fg_pre.rgb（=col·val），
         白底文档 = fg_pre + 白·(1−val)。层 alpha 若继续留在输出里，
         显示端会再预乘一次，黑底会暗成 val³。 */
    fragColor = vec4(mix(b.rgb, blended, o), 1.0);
    return;
  }
  fragColor = vec4(mix(b.rgb, blended, o), clamp(b.a + o, 0.0, 1.0));
}
`,N=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D u_tex;
uniform vec2 u_res;
uniform vec3 u_ring;
out vec4 fragColor;
void main(){
  if (u_ring.x < 0.5){ vec4 c=texture(u_tex,vUv); fragColor=vec4(c.rgb*c.a,c.a); return; }
  vec2 p = (vUv - 0.5) * u_res / min(u_res.x, u_res.y);
  float r = length(p);
  float outer = 0.46;
  float inner = outer * u_ring.y;
  float angle = atan(p.x, p.y);
  float sweep = u_ring.z;
  vec2 uv = vec2(angle / sweep + 0.5, (r - inner) / (outer - inner));
  float aa = 1.25 / min(u_res.x, u_res.y);
  float mask = smoothstep(inner - aa, inner + aa, r) * (1.0 - smoothstep(outer - aa, outer + aa, r));
  if (sweep < 6.28) mask *= 1.0 - smoothstep(sweep * 0.5 - aa / max(r, aa), sweep * 0.5 + aa / max(r, aa), abs(angle));
  // Keep polar sampling within edge texel centers, including partial sweeps.
  vec2 halfTexel = 0.5 / vec2(textureSize(u_tex, 0));
  vec4 c = texture(u_tex, clamp(uv, halfTexel, 1.0 - halfTexel));
  // The preview framebuffer must contain no source RGB outside its coverage,
  // even when a consumer inspects RGB without compositing the alpha channel.
  fragColor = vec4(c.rgb*c.a*mask,c.a*mask);
}
`,P=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D u_tex;
uniform vec2 u_tiles;
out vec4 fragColor;
void main(){
  vec4 c = texture(u_tex, vUv * u_tiles);
  fragColor = vec4(c.rgb * c.a, c.a);
}
`,F=[[0,`#000000`],[.5,`#808080`],[1,`#ffffff`]];function I(e){return e===`black`?[0,0,0,1]:e===`white`?[1,1,1,1]:[0,0,0,0]}function L(e,t){let n=e.slice().sort((e,t)=>e.p-t.p),r=new Uint8Array(t*4),i=n.map(e=>R(e.c));for(let e=0;e<t;e++){let a=e/(t-1),o=0,s=n.length-1;for(let e=0;e<n.length-1;e++)if(a>=n[e].p&&a<=n[e+1].p){o=e,s=e+1;break}let c=Math.max(n[s].p-n[o].p,1e-6),l=Math.min(Math.max((a-n[o].p)/c,0),1),u=i[o],d=i[s];r[e*4+0]=Math.round((u[0]+(d[0]-u[0])*l)*255),r[e*4+1]=Math.round((u[1]+(d[1]-u[1])*l)*255),r[e*4+2]=Math.round((u[2]+(d[2]-u[2])*l)*255),r[e*4+3]=255}return r}function R(e){let t=String(e).replace(`#`,``);return(t.length===3?t.split(``).map(e=>parseInt(e+e,16)):[parseInt(t.slice(0,2),16),parseInt(t.slice(2,4),16),parseInt(t.slice(4,6),16)]).map(e=>(isFinite(e)?e:0)/255)}var z=class z{constructor(e,{recoverContext:t=!0}={}){this.canvas=e;let n=e.getContext(`webgl2`,{alpha:!0,antialias:!1,premultipliedAlpha:!0,preserveDrawingBuffer:!0,depth:!1,stencil:!1});if(!n)throw Error(`当前浏览器不支持 WebGL2，无法运行贴图工坊。请换用较新版本的 Chrome / Edge / Firefox。`);this.gl=n,e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.slashToneTextures?.clear(),this.slashLayerTextures?.clear(),this._slashTextureFrame=null,t&&(console.warn(`[engine] WebGL 上下文丢失，2 秒后自动刷新恢复`),typeof toast==`function`&&toast(`检测到显卡渲染上下文丢失，2 秒后自动刷新页面恢复`,!0),setTimeout(()=>location.reload(),2e3))}),this.w=0,this.h=0,this.programs=new Map,this.parallelCompile=n.getExtension(`KHR_parallel_shader_compile`),this.programPreparations=new Map,this.rampCache=new Map,this.dotTexCache=new Map,this.slashLayerTextures=new Map,this.curveCache=new Map,this.trailCache=new Map,this.onDotImageReady=null,this.errors=[],this.tileOn=!1,this.ringPreview=!1,this.ringInner=.5,this.ringSweep=270,this.tileCols=3,this.tileRows=3,this._initQuad(),this._initPrograms()}setTile(e,t,n){this.tileOn=!!e,t&&(this.tileCols=t),n&&(this.tileRows=n)}_syncTileTexture(){let e=this.gl,t=this.w,n=this.h;if(!this.tileTex||this.tileW!==t||this.tileH!==n){this.tileTex&&e.deleteTexture(this.tileTex);let r=e.createTexture();e.bindTexture(e.TEXTURE_2D,r),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,t,n,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.REPEAT),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.REPEAT),this.tileTex=r,this.tileW=t,this.tileH=n}e.bindTexture(e.TEXTURE_2D,this.tileTex),e.copyTexSubImage2D(e.TEXTURE_2D,0,0,0,0,0,t,n)}_initQuad(){let e=this.gl,t=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,t),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let n=e.createVertexArray();e.bindVertexArray(n),e.enableVertexAttribArray(0),e.vertexAttribPointer(0,2,e.FLOAT,!1,0,0),e.bindVertexArray(null),this.vao=n,e.disable(e.DEPTH_TEST),e.disable(e.BLEND)}_compile(e,t,n,r=!1){let i=this.gl,a=i.createShader(e);if(i.shaderSource(a,t),i.compileShader(a),!r&&!i.getShaderParameter(a,i.COMPILE_STATUS)){let e=i.getShaderInfoLog(a)||``;i.deleteShader(a);let t=Error(`[着色器编译失败 · `+n+`]
`+e);throw this.errors.push(t.message),t}return a}_link(e,t,n,r=!1){let i=this.gl,a=i.createProgram();if(i.attachShader(a,e),i.attachShader(a,t),i.linkProgram(a),i.deleteShader(e),i.deleteShader(t),!r&&!i.getProgramParameter(a,i.LINK_STATUS)){let e=i.getProgramInfoLog(a)||``;i.deleteProgram(a);let t=Error(`[着色器链接失败 · `+n+`]
`+e);throw this.errors.push(t.message),t}return a}_locs(e,t){let n={};for(let r of t)n[r]=this.gl.getUniformLocation(e,r);return n}_initPrograms(){let e=this._compile(this.gl.VERTEX_SHADER,j,`公共顶点`),t=this._compile(this.gl.FRAGMENT_SHADER,M,`图层合成`);this.progComposite=this._link(e,t,`图层合成`),this.uComposite=this._locs(this.progComposite,[`u_base`,`u_top`,`u_opacity`,`u_blend`]);let n=this._compile(this.gl.VERTEX_SHADER,j,`公共顶点`),r=this._compile(this.gl.FRAGMENT_SHADER,o,`后处理`);this.progPost=this._link(n,r,`后处理`),this.uPost=this._locs(this.progPost,`u_src.u_res.u_time.u_glow0.u_glow1.u_glow2.u_glow3.u_glow4.u_glowFar.u_glowFalloff.u_glowColor.u_glowTint.u_blurOn.u_blur.u_bloomOn.u_bloom.u_sharpenOn.u_sharpen.u_pixelOn.u_pixelSize.u_caOn.u_ca.u_caDir.u_vigOn.u_vigStrength.u_vigSize.u_vigColor.u_vigTop.u_vigBottom.u_vigLeft.u_vigRight.u_scanOn.u_scanDensity.u_scanSpeed.u_scanStrength.u_scanColor.u_kaleidoOn.u_kaleidoSegments.u_kaleidoRotation.u_mirrorXOn.u_mirrorYOn.u_swirlOn.u_swirlStrength.u_swirlRadius.u_edgeOn.u_edgeThickness.u_edgeColor.u_toonOn.u_toonDark.u_toonLight.u_colorOn.u_colShadow.u_colMid.u_colHigh.u_maskOn.u_maskRadius.u_maskSoftness.u_unblackOn.u_normalOn.u_normalStrength.u_normalRadius.u_normalFlipY.u_blackBg`.split(`.`));let i=this._compile(this.gl.VERTEX_SHADER,j,`公共顶点`),a=this._compile(this.gl.FRAGMENT_SHADER,N,`输出`);this.progBlit=this._link(i,a,`输出`),this.uBlit=this._locs(this.progBlit,[`u_tex`,`u_res`,`u_ring`]);let s=this._compile(this.gl.VERTEX_SHADER,j,`公共顶点`),c=this._compile(this.gl.FRAGMENT_SHADER,P,`四方连续预览`);this.progTile=this._link(s,c,`四方连续预览`),this.uTile=this._locs(this.progTile,[`u_tex`,`u_tiles`])}static TILE_VORO_IDS=new Set([`VoronoiNoise`,`Cell`,`VoronoiCell`,`CellularEdge`,`Crack`,`Speckle`,`Crystal`]);static TILE_CATS=new Set([`noise`,`natural`,`digital`,`pattern`]);static TILE_EXTRA_IDS=new Set;static TILE_VORO_GLSL=`
vec2 o_voroN;
/* k = 该型自己的尺度参数（scale/size）：画面在元胞空间的跨度 = u_tilePer × k，
   N = 取整元胞数，返回值把坐标重缩放 ⇒ 画面恰好横跨 N 个整元胞 */
vec2 o_tileFit(float k){
  vec2 span = max(u_tilePer * k, vec2(1.0e-4));
  vec2 N = max(floor(span + 0.5), vec2(1.0));
  o_voroN = N;
  return N / span;
}
float o_whash1(vec2 p) {
    /* ★ 先 mod 再加 seed：整数格点上 mod 精确 ⇒ 同余格子哈希入参逐位相同，
       周期性位精确（先加后 mod 会被 sin 哈希的 43758 放大 ~1e-6 的浮点误差） */
    p = mod(p, o_voroN) + o_seedOff;
    vec3 p3v = fract(vec3(p.xyx) * 0.13);
    p3v += dot(p3v, p3v.yzx + 3.333);
    return fract((p3v.x + p3v.y) * p3v.z);
}
vec2 o_whash2(vec2 p) {
    p = mod(p, o_voroN) + o_seedOff;
    return fract(sin(vec2(dot(p, vec2(127.1, 311.7)),
                          dot(p, vec2(269.5, 183.3)))) * 43758.5453);
}
float o_voronoiDist_t(vec2 p, float jitter) {
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float minDist = 8.0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 nb = vec2(float(x), float(y));
            vec2 pt = o_whash2(pi + nb) * jitter;
            vec2 diff = nb + pt - pf;
            minDist = min(minDist, dot(diff, diff));
        }
    }
    return sqrt(minDist);
}
float o_voronoiCell_t(vec2 p, float jitter) {
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float minDist = 8.0;
    vec2 minPt = vec2(0.0);
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 nb = vec2(float(x), float(y));
            vec2 pt = o_whash2(pi + nb) * jitter;
            vec2 diff = nb + pt - pf;
            float d = dot(diff, diff);
            if (d < minDist) {
                minDist = d;
                minPt = o_whash2(pi + nb);
            }
        }
    }
    return o_whash1(minPt);
}
float o_typeVoronoiNoise_tile(vec2 uv) {
    float scale  = o_params[0];
    float jitter = o_params[1];
    float power  = o_params[2];
    float val = o_voronoiDist_t(uv * scale * o_tileFit(scale) + u_time * 0.1, jitter);
    val = clamp(val, 0.0, 1.0);
    return pow(val, max(0.001, power));
}
float o_typeVoronoiCell_tile(vec2 uv) {
    float scale  = o_params[0];
    float jitter = o_params[1];
    return o_voronoiCell_t(uv * scale * o_tileFit(scale), jitter);
}
float o_typeCell_tile(vec2 uv) {
    float intensity = o_params[0];
    float size      = o_params[1];
    float power     = o_params[2];
    float v   = o_voronoiDist_t(uv * size * o_tileFit(size) + u_time * 0.05, 1.0);
    float val = (1.0 - clamp(v, 0.0, 1.0)) * intensity;
    return pow(clamp(val, 0.0, 1.0), max(0.001, power));
}
float o_typeCellularEdge_tile(vec2 uv) {
    float scale = o_params[0];
    float jitter = o_params[1];
    float thickness = o_params[2];
    vec2 p = uv * scale * o_tileFit(scale);
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float d1 = 8.0;
    float d2 = 8.0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 nb = vec2(float(x), float(y));
            vec2 pt = o_whash2(pi + nb) * jitter;
            vec2 diff = nb + pt - pf;
            float d = dot(diff, diff);
            if (d < d1) {
                d2 = d1;
                d1 = d;
            } else if (d < d2) {
                d2 = d;
            }
        }
    }
    float dist = sqrt(d2) - sqrt(d1);
    float val = 1.0 - smoothstep(thickness, thickness + 0.05, dist);
    return clamp(val, 0.0, 1.0);
}
float o_typeCrack_tile(vec2 uv) {
    float scale     = o_params[0];
    float threshold = o_params[1];
    float depth     = o_params[2];
    float v = o_voronoiDist_t(uv * scale * o_tileFit(scale), 1.0);
    float border = smoothstep(threshold - 0.05, threshold, v);
    return clamp(1.0 - border * depth, 0.0, 1.0);
}
float o_typeSpeckle_tile(vec2 uv) {
    float radius  = o_params[0];
    float scale   = o_params[1];
    float density = o_params[2];
    vec2 p  = uv * scale * o_tileFit(scale);
    vec2 pi = floor(p);
    vec2 pf = fract(p);
    float val = 0.0;
    for (int y = -1; y <= 1; y++) {
        for (int x = -1; x <= 1; x++) {
            vec2 nb = vec2(float(x), float(y));
            float cellHash = o_whash1(pi + nb + 999.0);
            if (cellHash > (1.0 - density)) {
                vec2 pt   = o_whash2(pi + nb);
                vec2 diff = pf - nb - pt;
                float d   = length(diff);
                val = max(val, 1.0 - smoothstep(0.0, radius * 0.3, d));
            }
        }
    }
    return clamp(val, 0.0, 1.0);
}
float o_typeCrystal_tile(vec2 uv) {
    float scale = o_params[0];
    float jagged = o_params[1];
    float layers = o_params[2];
    vec2 p = uv * scale * o_tileFit(scale);
    float val = 0.0;
    float amp = 1.0;
    for(int i=0; i<5; i++) {
        if (float(i) >= layers) break;
        vec2 pi = floor(p);
        vec2 pf = fract(p);
        float d1 = 8.0;
        for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
                vec2 nb = vec2(float(x), float(y));
                vec2 pt = o_whash2(pi + nb) * jagged;
                vec2 diff = nb + pt - pf;
                d1 = min(d1, max(abs(diff.x), abs(diff.y)));
            }
        }
        val += d1 * amp;
        p *= 2.0;
        amp *= 0.5;
    }
    return clamp(val, 0.0, 1.0);
}`;_genSource(e){let n=s(e),r=c(e),i=t(e),o=r?`
vec2 o_nativePoint(){
  vec2 span = max(u_tilePer, vec2(1.0e-4));
  vec2 frequency = max(abs(${r.frequency}), vec2(1.0e-4));
  vec2 unit = ${r.unit};
  vec2 count = max(floor(span * frequency / unit + 0.5), vec2(1.0)) * unit;
  ${r.wrapHash?`o_latticeHashPeriod = count;`:``}
  return T * count / (span * frequency) - 0.5 + ${i};
}
`:``,l=`abs(sin(u_rot)) < 1.0e-6 && cos(u_rot) > 0.0 && u_polar < 0.5 && (${r?.condition||`false`})`,u=z.TILE_CATS.has(e.cat)||z.TILE_EXTRA_IDS.has(e.id),d=(t,n=`float`)=>{let r=a(e)&&n!==`vec3`;return`
${n} o_screenSample(vec2 uv){
  ${r?`
  // Repeat the finite source canvas, never the generator's unbounded domain.
  // Test the support before polar conversion; it must also follow transforms.
  vec2 support = (uv * u_res - 0.5 * u_res) / min(u_res.x, u_res.y);
  support = rot2(u_rot) * support / max(u_scaleXY, vec2(0.01)) + u_offset + u_scroll * u_time;
  vec2 halfCanvas = 0.5 * u_res / min(u_res.x, u_res.y);
  if(any(lessThan(support, -halfCanvas)) || any(greaterThanEqual(support, halfCanvas))) return ${n}(0.0);
  `:``}
  vec2 p = layerCoords(uv * u_res) + ${r?`vec2(0.0)`:i};
  return clamp(${t}, 0.0, 1.0);
}
${n} o_screenTile(){
  vec2 uv = gl_FragCoord.xy / u_res;
  ${r?`
  // Standalone stamps are periodic copies, not four fading texture fields.
  // Max-union preserves each stamp's own intensity and soft edges. Multiplying
  // by corner weights and clamping their denominator produced a diagonal shadow.
  ${n} stampUnion = ${n}(0.0);
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
    stampUnion=max(stampUnion,o_screenSample(uv+vec2(float(x),float(y))));
  }
  return stampUnion;
  `:``}
  vec2 w = smoothstep(vec2(0.0), vec2(1.0), uv);
  ${n} sum = ${n}(0.0);
  ${r?`float supportWeight = 0.0;`:``}
  /* Uniform loop bound keeps large nested FBM helpers from being inlined four
     times by the driver. GEN only calls this with tiling on: samples == 4. */
  int samples = int(clamp(u_tileOn * 4.0, 0.0, 4.0));
  for (int i = 0; i < samples; i++){
    vec2 corner = vec2(float(i & 1), float((i >> 1) & 1));
    vec2 weight = mix(vec2(1.0) - w, w, corner);
    ${n} sampleValue = o_screenSample(uv - corner);
    float amount = weight.x * weight.y;
    ${r?`amount *= ${n===`vec4`?`sampleValue.a`:`sampleValue`}; supportWeight += amount;`:``}
    sum += sampleValue * amount;
  }
  /* Four-copy support is never normalized below 1/4: dividing by a vanishing
     edge weight would amplify an off-screen shape into a new visible seam. */
  return ${r?`sum / max(supportWeight, 0.25)`:`sum`};
}
`},f=e.body,p=()=>`
vec4 o_tileBody(vec2 gP, vec2 gT){
${f}
}
`+o+d(`o_tileBody(p, p + 0.5)`,`vec4`)+`
vec4 GEN(){
  ${r?`if (u_tileOn > 0.5 && ${l}){ vec2 p = o_nativePoint(); return o_tileBody(p, p + 0.5); }`:``}
  if (u_tileOn > 0.5) return o_screenTile();
${e.body}
}
`;if(e.compId!=null){if(e.vec){if(!n)return`
vec4 GEN(){
  return vec4(clamp(getVec(P, T), 0.0, 1.0), 1.0);
}
`;let t=e.id===`HeightNormal`?`vec4(normalize(o_screenTile() * 2.0 - 1.0) * 0.5 + 0.5, 1.0)`:`vec4(o_screenTile(), 1.0)`;return d(`getVec(p, p + 0.5)`,`vec3`)+`
vec4 GEN(){
  if (u_tileOn > 0.5) return ${t};
  return vec4(clamp(getVec(P, T), 0.0, 1.0), 1.0);
}
`}if(!n)return`
vec4 GEN(){
  return SOLID(clamp(evalType(P, T), 0.0, 1.0));
}
`;let t={WhiteNoise:`max(P0, 1.0)`,GrainNoise:`max(P0, 8.0)`,PowderNoise:`max(P2, 40.0)`}[e.id];return o+d(`evalType(p, ${t?`p + 0.5 + vec2(0.5 / ${t})`:`p + 0.5`})`)+`
vec4 GEN(){
  ${r?`if (u_tileOn > 0.5 && ${l}){ vec2 p = o_nativePoint(); return SOLID(clamp(evalType(p, p + 0.5), 0.0, 1.0)); }`:``}
  if (u_tileOn > 0.5) return SOLID(o_screenTile());
  return SOLID(clamp(evalType(P, T), 0.0, 1.0));
}
`}let m=()=>`
vec4 GEN(){
`+e.body+`
}
`;if(!e.orig)return n?p():m();let h=e.body.match(/o_type(\w+)\(T([^)]*)\)/);if(!h)return n?p():m();let g=`o_type`+h[1],_=h[2],v=z.TILE_VORO_IDS.has(e.id);if(!v&&!n&&!u)return m();let y=``;v?(y=`
`+z.TILE_VORO_GLSL+`
`,y+=d(g+`(p + 0.5`+_+`)`)):y=n?d(g+`(p + 0.5`+_+`)`):`
float ${g}_tile(vec2 p){
  vec2 per = max(u_tilePer, vec2(1.0e-4));
  float tu = fract(p.x / per.x), tv = fract(p.y / per.y);
  return mix(mix(${g}(p),              ${g}(p - vec2(per.x, 0.0)), tu),
             mix(${g}(p - vec2(0.0, per.y)), ${g}(p - vec2(per.x, per.y)), tu), tv);
}
`;let b=n?v?`(abs(sin(u_rot)) < 1.0e-6 && cos(u_rot) > 0.0 && u_polar < 0.5
         ? ${g}_tile(T) : o_screenTile())`:`o_screenTile()`:`${g}_tile(T)`;return y+o+`
vec4 GEN(){
  ${r?`if (u_tileOn > 0.5 && ${l}){ vec2 p = o_nativePoint(); return SOLID(clamp(${g}(p + 0.5${_}), 0.0, 1.0)); }`:``}
  if (u_tileOn > 0.5) return SOLID(clamp(${b}, 0.0, 1.0));
${e.body}
}
`}prepareProgram(e){if(this.programPreparations.has(e))return this.programPreparations.get(e);let t=C(T(e).compId).then(()=>{let t=this.genProgram(e,!!this.parallelCompile);return t.pending?new Promise(e=>{let n=()=>{this.gl.isContextLost()?(t.pending=!1,t.prog=null,t.error=`WebGL 上下文已丢失`,e(t)):!t.pending||this.gl.getProgramParameter(t.prog,this.parallelCompile.COMPLETION_STATUS_KHR)?e(this._finishProgram(t)):setTimeout(n,16)};setTimeout(n,0)}):t}).finally(()=>this.programPreparations.delete(e));return this.programPreparations.set(e,t),t}_finishProgram(e){return e.pending&&(e.pending=!1,this.gl.getProgramParameter(e.prog,this.gl.LINK_STATUS)?e.u=this._generatorLocations(e.prog):(e.error=`[着色器链接失败 · `+e.tag+`]
`+(this.gl.getProgramInfoLog(e.prog)||``),this.errors.push(e.error),this.gl.deleteProgram(e.prog),e.prog=null)),e}genProgram(e,t=!1){if(this.programs.has(e)){let n=this.programs.get(e);return t?n:this._finishProgram(n)}let n=T(e);if(n.compId!=null&&E.src[n.compId]===void 0)throw Error(`贴图正在加载，请稍后再试`);let r=n.orig?A:``;n.id===`AdvancedLightning`&&(r+=`
uniform vec2 u_lightningPoints[8];
uniform int u_lightningCount;
`),n.id===`RandomTiles`&&(r=`vec2 o_latticeHashPeriod = vec2(0.0);
`+r.replace(`float v  = o_hash1v2(tileID) * varNoise;`,`float v  = o_hash1v2(o_latticeHashPeriod.x > 0.0 ? mod(tileID, o_latticeHashPeriod) : tileID) * varNoise;`));let i=w+r+(h(n.id)?(n.id===`SlashBody`?`#define SLASH_BODY
`:``)+v:``)+(n.compId==null?``:k(n))+`
`+this._genSource(n)+`
`+O,a;try{let e=this._compile(this.gl.FRAGMENT_SHADER,i,n.name,t),r=this._compile(this.gl.VERTEX_SHADER,j,`公共顶点`,t),o=this._link(r,e,n.name,t);a={prog:o,tag:n.name,pending:t,u:t?null:this._generatorLocations(o)}}catch(e){a={prog:null,error:e.message}}return this.programs.set(e,a),a}_generatorLocations(e){return this._locs(e,`u_res.u_time.u_seed.u_scaleXY.u_offset.u_scroll.u_rot.u_polar.u_p.o_params.o_seedOff.u_trailTex.u_curves.u_curvesOn.u_valueCurveOn.u_alphaCurveOn.u_grayGenerator.u_contrast.u_brightness.u_invert.u_rampMode.u_color.u_ramp.u_tileOn.u_noiseTileOn.u_tilePer.u_gamma.u_inMin.u_inMax.u_outMin.u_outMax.u_toneLegacy.u_exposure.u_hsl.u_grayscale.u_dotTex.u_dotImageOn.u_dotImgAspect.u_slashMaskFeather.u_slashBladeOffset.u_slashBladeSettings.u_slashShapeSettings.u_slashBladeCurve.u_slashTrailLengthFalloff.u_slashProfileSettings.u_slashDetailLayerOpacity.u_slashEdgeImageTex.u_slashEdgeImageControl.u_slashEdgeImageUV.u_slashEdgeImageSource.u_slashMaskTopOrigin.u_slashGradientA.u_slashGradientB.u_slashEdge.u_slashEdgeBlend.u_slashCutCount.u_slashCutGeometry.u_slashCutTone.u_slashContourEdge.u_slashContourSwitch.u_slashContourFalloff.u_slashContourSide.u_slashContourBlend.u_slashDetailTone.u_slashDetailShape.u_slashAuthoringOn.u_slashContourLeft.u_slashContourRight.u_slashContourHandleLeft.u_slashContourHandleRight.u_slashContourCount.u_slashBladeProfiles.u_slashProfileCounts.u_slashThicknessPoints.u_slashBrightnessPoints.u_slashThicknessHandles.u_slashBrightnessHandles.u_slashSimpleHighlight.u_slashAlignGeometry.u_slashAlignStyle.u_slashHorizontalOffset.u_slashBulgeOffset.u_slashBodyEdgePass.u_slashToneStrength.u_slashToneLUT.u_slashToneMask.u_slashToneShape.u_slashDetailTex.u_slashDetailImageControl.u_slashDetailImageUV.u_slashEdgeBreakupSeed.u_slashEdgeBreakup.u_slashEdgeBreakupSides.u_slashBottomInset.u_slashBodyFeather.u_slashHighlightEnds.u_slashFogGeometry.u_slashFogTone.u_slashBandGeometry.u_slashBandTone.u_slashBandExtra`.split(`.`))}ensureSize(e,t){this.w===e&&this.h===t&&this.buf||(this.freeTargets(),this.w=e,this.h=t,this.canvas.width=e,this.canvas.height=t,this.buf=[this._makeTarget(e,t),this._makeTarget(e,t)],this.layerTarget=this._makeTarget(e,t),this.postTarget=this._makeTarget(e,t))}syncDisplayAspect(){let e=this.canvas;e&&e.style&&this.w>0&&this.h>0&&(e.style.aspectRatio=this.w+` / `+this.h)}_makeTarget(e,t){let n=this.gl,r=n.createTexture();n.bindTexture(n.TEXTURE_2D,r),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,e,t,0,n.RGBA,n.UNSIGNED_BYTE,null),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE);let i=n.createFramebuffer();return n.bindFramebuffer(n.FRAMEBUFFER,i),n.framebufferTexture2D(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,r,0),n.bindFramebuffer(n.FRAMEBUFFER,null),{tex:r,fb:i}}freeTargets(){this._clearSlashTextureCache(),this.glowPyramid?.clear();let e=this.gl;for(let t of[`buf`,`layerTarget`,`postTarget`,`thumbTarget`]){let n=this[t];n&&(Array.isArray(n)?n.forEach(t=>{e.deleteTexture(t.tex),e.deleteFramebuffer(t.fb)}):(e.deleteTexture(n.tex),e.deleteFramebuffer(n.fb)),this[t]=null)}for(let t of this.rampCache.values())e.deleteTexture(t);this.rampCache.clear();for(let t of this.curveCache.values())e.deleteTexture(t);this.curveCache.clear();for(let t of this.trailCache.values())e.deleteTexture(t.tex);if(this.trailCache.clear(),this.slashToneTextures){for(let t of this.slashToneTextures.values())e.deleteTexture(t.tex);this.slashToneTextures.clear()}}_draw(){let e=this.gl;e.bindVertexArray(this.vao),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindVertexArray(null)}rampTex(e){let t=this.gl,n=e.map(e=>e.p.toFixed(3)+e.c).join(`|`);if(this.rampCache.has(n))return this.rampCache.get(n);let r=L(e,256),i=t.createTexture();if(t.bindTexture(t.TEXTURE_2D,i),t.pixelStorei(t.UNPACK_ALIGNMENT,1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,256,1,0,t.RGBA,t.UNSIGNED_BYTE,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE),this.rampCache.size>64){let e=this.rampCache.keys().next().value;t.deleteTexture(this.rampCache.get(e)),this.rampCache.delete(e)}return this.rampCache.set(n,i),i}curvesTex(e){let t=this.gl,n=JSON.stringify(e||{});if(this.curveCache.has(n))return this.curveCache.get(n);let r=t.createTexture();t.bindTexture(t.TEXTURE_2D,r),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,256,2,0,t.RGBA,t.UNSIGNED_BYTE,_(e));for(let[e,n]of[[t.TEXTURE_MIN_FILTER,t.LINEAR],[t.TEXTURE_MAG_FILTER,t.LINEAR],[t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE],[t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE]])t.texParameteri(t.TEXTURE_2D,e,n);if(this.curveCache.size>=32){let e=this.curveCache.keys().next().value;t.deleteTexture(this.curveCache.get(e)),this.curveCache.delete(e)}return this.curveCache.set(n,r),r}trailTex(e,t){let n=this.gl,r=x(e,t),i=e.id||e.type,a=JSON.stringify([this.w,this.h,r]),o=this.trailCache.get(i);if(o?.sig===a)return o.tex;let s=document.createElement(`canvas`);if(s.width=this.w,s.height=this.h,S(s,r),!o){if(o={tex:n.createTexture()},this.trailCache.size>=32){let e=this.trailCache.keys().next().value;n.deleteTexture(this.trailCache.get(e).tex),this.trailCache.delete(e)}this.trailCache.set(i,o)}n.bindTexture(n.TEXTURE_2D,o.tex),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!0),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,s),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1);for(let[e,t]of[[n.TEXTURE_MIN_FILTER,n.LINEAR],[n.TEXTURE_MAG_FILTER,n.LINEAR],[n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE],[n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE]])n.texParameteri(n.TEXTURE_2D,e,t);return o.sig=a,o.tex}_freeSlashTextureEntry(e){for(let t of[e.target,...e.aux||[]])this.gl.deleteTexture(t.tex),this.gl.deleteFramebuffer(t.fb)}_clearSlashTextureCache(){for(let e of this.slashLayerTextures?.values()||[])this._freeSlashTextureEntry(e);this.slashLayerTextures?.clear()}_beginSlashTextureFrame(e,t){this._slashTextureFrame={doc:e,time:t,results:new Map,stack:new Set,used:new Set}}_endSlashTextureFrame(){let e=this._slashTextureFrame?.used||new Set;for(let[t,n]of this.slashLayerTextures||[])e.has(t)||(this._freeSlashTextureEntry(n),this.slashLayerTextures.delete(t));this._slashTextureFrame=null}_slashTextureFor(e,t,n,r){if(t?.source!==`layer`||!f(r,e.id,t.layerId).ok)return null;let i=this._slashTextureFrame,a=t.layerId;if(!i||i.stack.has(a))return null;if(i.results.has(a))return i.results.get(a);let o=r.layers.find(e=>e.id===a),s=this.slashLayerTextures.get(a);s&&(s.w!==this.w||s.h!==this.h)&&(this._freeSlashTextureEntry(s),this.slashLayerTextures.delete(a),s=null),s||(s={target:this._makeTarget(this.w,this.h),w:this.w,h:this.h},this.slashLayerTextures.set(a,s)),i.stack.add(a);let c=!1;try{let e={...o,visible:!0};if(delete e._slashBodyEdgePass,e.type===`SlashBody`&&!e.solidColorEnabled&&B(e.slashContourLeftIntensity,0)>0){if(s.aux??=[this._makeTarget(this.w,this.h),this._makeTarget(this.w,this.h)],c=this.renderLayer({...e,_slashBodyEdgePass:1},n,s.aux[0],r)&&this.renderLayer({...e,_slashBodyEdgePass:2},n,s.aux[1],r),c){let e=this.gl;e.bindFramebuffer(e.FRAMEBUFFER,s.target.fb),e.viewport(0,0,this.w,this.h),e.useProgram(this.progComposite),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,s.aux[0].tex),e.uniform1i(this.uComposite.u_base,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,s.aux[1].tex),e.uniform1i(this.uComposite.u_top,1),e.uniform1f(this.uComposite.u_opacity,1),e.uniform1i(this.uComposite.u_blend,1),this._draw()}}else{if(s.aux){for(let e of s.aux)this.gl.deleteTexture(e.tex),this.gl.deleteFramebuffer(e.fb);delete s.aux}c=this.renderLayer(e,n,s.target,r)}}finally{i.stack.delete(a)}return c?(s.opacity=Math.max(0,Math.min(1,B(o.opacity,1))),i.used.add(a),i.results.set(a,s),s):(this._freeSlashTextureEntry(s),this.slashLayerTextures.delete(a),i.results.set(a,null),null)}renderLayer(e,t,n,r=this.slashCurrentDoc){let i=!this._slashTextureFrame;i&&this._beginSlashTextureFrame(r,t);try{return this._renderLayer(e,t,n,r)}finally{i&&this._endSlashTextureFrame()}}_renderLayer(e,t,i,o=this.slashCurrentDoc){let s=e.type===`SlashHighlight`&&e.slashHighlightFollow?.enabled?o?.layers.find(t=>t.id===e.slashHighlightFollow.sourceId&&t.type===`SlashBody`):null;if(s){let t=e.slashHighlightFollow;e={...e,slashTopPosition:s.slashTopPosition+(e.slashTopPosition-t.top),params:{...e.params,length:s.params.length*e.params.length/Math.max(.001,t.length)}};for(let t of[`offsetX`,`offsetY`,`scaleX`,`scaleY`,`rotation`,`scrollX`,`scrollY`,`polarConversion`])e[t]=s[t]}let c=e.slashDetailMapping?.source===`layer`&&e.slashAuthoring?.detail?.enabled!==!1&&B(e.slashAuthoring?.detail?.amount,0)>0?this._slashTextureFor(e,e.slashDetailMapping,t,o):null,l=s||e,f=l.slashEdgeBreakupMapping,_=f?.source===`layer`&&B(l.slashEdgeBreakup?.strength,l.params?.breakup??0)>0?this._slashTextureFor(l,f,t,o):null,v=this.gl,x=i||this.layerTarget;if(e.solidColorEnabled){let t=R(e.solidColor||`#ffffff`);return v.bindFramebuffer(v.FRAMEBUFFER,x.fb),v.viewport(0,0,this.w,this.h),v.clearColor(t[0],t[1],t[2],1),v.clear(v.COLOR_BUFFER_BIT),!0}let S=this.genProgram(e.type);if(!S.prog)return!1;let C=T(e.type),w=S.u;if(v.bindFramebuffer(v.FRAMEBUFFER,x.fb),v.viewport(0,0,this.w,this.h),v.useProgram(S.prog),e.type===`AdvancedLightning`){let t=r(e.lightningPath),n=new Float32Array(16);t.forEach((e,t)=>{n[t*2]=e.x,n[t*2+1]=e.y}),S.lightningUniforms??={points:v.getUniformLocation(S.prog,`u_lightningPoints[0]`),count:v.getUniformLocation(S.prog,`u_lightningCount`)},v.uniform2fv(S.lightningUniforms.points,n),v.uniform1i(S.lightningUniforms.count,t.length)}if(w.u_res&&v.uniform2f(w.u_res,this.w,this.h),w.u_time&&v.uniform1f(w.u_time,t),w.u_seed&&v.uniform1f(w.u_seed,e.seed||0),w.u_scaleXY&&v.uniform2f(w.u_scaleXY,B(e.scaleX,1),B(e.scaleY,1)),w.u_scroll&&v.uniform2f(w.u_scroll,B(e.scrollX,0),B(e.scrollY,0)),w.u_polar&&v.uniform1f(w.u_polar,+!!e.polarConversion),w.u_tileOn&&v.uniform1f(w.u_tileOn,e.type===`AdvancedLightning`||e.tileNoise===!1?0:1),w.u_noiseTileOn&&v.uniform1f(w.u_noiseTileOn,e.type===`AdvancedLightning`||e.tileNoise===!1||a(C)?0:1),w.u_tilePer){let t=Math.max(B(e.scaleX,1),.001),n=Math.max(B(e.scaleY,1),.001),r=this.w/Math.max(this.h,1),i=1/t*(r>1?r:1),a=1/n*(r>1?1:1/r),o=C.id===`Dots`&&e.polarConversion?1:i;v.uniform2f(w.u_tilePer,Math.max(o,.001),Math.max(a,.001))}w.u_offset&&v.uniform2f(w.u_offset,B(e.offsetX,0),B(e.offsetY,0)),w.u_rot&&v.uniform1f(w.u_rot,B(e.rotation,0)*Math.PI/180);let E=!!C.vec;if(w.u_curves&&(v.activeTexture(v.TEXTURE2),v.bindTexture(v.TEXTURE_2D,this.curvesTex(e.curves)),v.uniform1i(w.u_curves,2)),w.u_curvesOn&&v.uniform1f(w.u_curvesOn,e.curvesEnabled!==!1&&Object.values(e.curves||{}).some(e=>e.some(([e,t])=>e!==t))?1:0),w.u_valueCurveOn&&v.uniform1f(w.u_valueCurveOn,+!!e.curves?.value),w.u_alphaCurveOn&&v.uniform1f(w.u_alphaCurveOn,+!!e.curves?.alpha),w.u_grayGenerator&&v.uniform1f(w.u_grayGenerator,C.id===`ImageLayer`||C.trail||C.vec?0:1),C.trail&&w.u_trailTex&&(v.activeTexture(v.TEXTURE3),v.bindTexture(v.TEXTURE_2D,this.trailTex(e,t)),v.uniform1i(w.u_trailTex,3)),w.u_contrast&&v.uniform1f(w.u_contrast,E?1:e.contrast),w.u_brightness&&v.uniform1f(w.u_brightness,E?0:e.brightness),w.u_toneLegacy&&v.uniform1f(w.u_toneLegacy,!E&&e.toneLegacy?1:0),w.u_exposure&&v.uniform3f(w.u_exposure,E?0:B(e.exposure,0),E?0:B(e.exposureOffset,0),E?1:B(e.exposureGamma,1)),w.u_hsl&&v.uniform3f(w.u_hsl,E?0:B(e.hue,0),E?0:B(e.saturation,0),E?0:B(e.lightness,0)),w.u_grayscale&&v.uniform1f(w.u_grayscale,!E&&e.grayscale?1:0),w.u_gamma&&v.uniform1f(w.u_gamma,E?1:e.gamma??1),w.u_inMin&&v.uniform1f(w.u_inMin,E?0:e.inMin??0),w.u_inMax&&v.uniform1f(w.u_inMax,E?1:e.inMax??1),w.u_outMin&&v.uniform1f(w.u_outMin,E?0:e.outMin??0),w.u_outMax&&v.uniform1f(w.u_outMax,E?1:e.outMax??1),w.u_invert&&v.uniform1f(w.u_invert,!E&&e.invertEnable?1:0),w.u_rampMode&&v.uniform1i(w.u_rampMode,E?2:e.rampMode|0),w.u_color&&v.uniform3fv(w.u_color,R(e.color)),w.u_p&&v.uniform1fv(w.u_p,D(C,p(C.id)?Object.fromEntries(C.params.map(t=>[t.k,d(t.k===`softness`?`edgeSoftness`:t.k,e.params?.[t.k],t.def)])):e.params||{})),w.u_slashGradientA&&v.uniform4f(w.u_slashGradientA,d(`slashGradientAngle`,e.slashGradientAngle,0),d(`slashGradientIntensity`,e.slashGradientIntensity,.7),d(`slashGradientStart`,e.slashGradientStart,1.6),d(`slashGradientEnd`,e.slashGradientEnd,.15)),w.u_slashGradientB&&v.uniform3f(w.u_slashGradientB,d(`slashGradientFrom`,e.slashGradientFrom,0),d(`slashGradientTo`,e.slashGradientTo,1),d(`slashGradientCurve`,e.slashGradientCurve,1)),w.u_slashEdge&&v.uniform3f(w.u_slashEdge,d(`slashEdgeIntensity`,e.slashEdgeIntensity,1.5),d(`slashEdgeWidth`,e.slashEdgeWidth,.006),d(`slashEdgeFade`,e.slashEdgeFade,.045)),w.u_slashEdgeBlend&&v.uniform4f(w.u_slashEdgeBlend,+(e.slashEdgeBlendMode===1),d(`slashEdgeSoftness`,e.slashEdgeSoftness,.35),d(`slashEdgeOuterSoftness`,e.slashEdgeOuterSoftness,0),d(`slashEdgeBlendCurve`,e.slashEdgeBlendCurve,.45)),w.u_slashContourEdge&&v.uniform4f(w.u_slashContourEdge,0,0,0,d(`slashContourEdgeLength`,e.slashContourEdgeLength,1)),w.u_slashContourFalloff&&v.uniform1f(w.u_slashContourFalloff,d(`slashContourEdgeFalloff`,e.slashContourEdgeFalloff,1.4)),w.u_slashContourSwitch&&v.uniform4f(w.u_slashContourSwitch,e.slashContourLeftOn===!1?0:1,+(e.slashContourRightOn===!0),e.slashContourTopOn===!1?0:1,0),w.u_slashContourSide&&v.uniform4fv(w.u_slashContourSide,new Float32Array([`Left`,`Right`,`Top`].flatMap(t=>[`Width`,`Intensity`,`Fade`,`Softness`].map((n,r)=>d(`slashContour`+t+n,e[`slashContour`+t+n],[.006,t===`Top`?1.5:C.id===`SlashBody`?0:2,.07,.35][r]))))),w.u_slashContourBlend&&v.uniform2fv(w.u_slashContourBlend,new Float32Array([`Left`,`Right`,`Top`].flatMap(t=>[`OuterSoftness`,`Curve`].map((n,r)=>d(`slashContour`+t+n,e[`slashContour`+t+n],[0,.45][r]))))),w.u_slashMaskFeather&&v.uniform1f(w.u_slashMaskFeather,p(C.id)?d(`slashMaskFeather`,e.slashMaskFeather,0):Math.max(0,Math.min(1,B(e.slashMaskFeather,0)))),w.u_slashBladeOffset&&v.uniform1f(w.u_slashBladeOffset,p(C.id)?d(`slashBladeOffset`,e.slashBladeOffset,0):Math.max(-.25,Math.min(.75,B(e.slashBladeOffset,0)))),w.u_slashBladeSettings&&v.uniform4f(w.u_slashBladeSettings,p(C.id)?d(`slashBladeIntensity`,e.slashBladeIntensity,1):Math.max(0,Math.min(8,B(e.slashBladeIntensity,1))),p(C.id)?d(`slashBladeLength`,e.slashBladeLength,1):Math.max(.05,Math.min(1,B(e.slashBladeLength,1))),p(C.id)?d(`slashBladeFeather`,e.slashBladeFeather,.35):Math.max(0,Math.min(1,B(e.slashBladeFeather,.35))),p(C.id)?d(`slashBladeTaper`,e.slashBladeTaper,.6):Math.max(0,Math.min(4,B(e.slashBladeTaper,.6)))),w.u_slashBladeCurve&&v.uniform1f(w.u_slashBladeCurve,p(C.id)?d(`slashBladeCurve`,e.slashBladeCurve,0):Math.max(-.12,Math.min(.12,B(e.slashBladeCurve,0)))),w.u_slashTrailLengthFalloff&&v.uniform1f(w.u_slashTrailLengthFalloff,p(C.id)?d(`slashTrailLengthFalloff`,e.slashTrailLengthFalloff,0):Math.max(0,Math.min(6,B(e.slashTrailLengthFalloff,0)))),w.u_slashMaskTopOrigin&&(e.type===`SlashBody`&&!Number.isFinite(e.slashMaskTopOrigin)&&(e.slashMaskTopOrigin=d(`slashTopPosition`,e.slashTopPosition,.055)),v.uniform1f(w.u_slashMaskTopOrigin,d(`slashTopPosition`,e.slashMaskTopOrigin,e.slashTopPosition??.055))),w.u_slashProfileSettings&&v.uniform3f(w.u_slashProfileSettings,p(C.id)?d(`slashTopPosition`,e.slashTopPosition,.055):Math.max(0,Math.min(.8,B(e.slashTopPosition,.055))),p(C.id)?d(`slashContourCurve`,e.slashContourCurve,.65):Math.max(0,Math.min(1,B(e.slashContourCurve,.65))),p(C.id)?d(`slashBladeLengthFalloff`,e.slashBladeLengthFalloff,0):Math.max(0,Math.min(8,B(e.slashBladeLengthFalloff,0)))),w.u_slashAuthoringOn&&v.uniform1f(w.u_slashAuthoringOn,e.slashAuthoring&&e.slashReference===!1?1:0),w.u_slashCutCount&&v.uniform1i(w.u_slashCutCount,0),w.u_slashProfileCounts&&v.uniform2f(w.u_slashProfileCounts,0,0),e.slashAuthoring){let t=y({...e.slashAuthoring,...p(C.id)?{artRange:1}:{}}),n=p(C.id)&&t.cuts||[];w.u_slashCutCount&&v.uniform1i(w.u_slashCutCount,n.length),n.length&&(w.u_slashCutGeometry&&v.uniform4fv(w.u_slashCutGeometry,new Float32Array(Array.from({length:6},(e,t)=>n[t]?[n[t].x,n[t].y,n[t].radiusX,n[t].radiusY]:[0,0,0,0]).flat())),w.u_slashCutTone&&v.uniform4fv(w.u_slashCutTone,new Float32Array(Array.from({length:6},(e,t)=>n[t]?[n[t].rotation,n[t].strength,n[t].feather,+!!n[t].enabled]:[0,0,0,0]).flat())));let r=s?y(s.slashAuthoring):t;for(let e of[`Left`,`Right`]){let t=r[e.toLowerCase()],n=w[`u_slashContour`+e];n&&v.uniform2fv(n,new Float32Array(Array.from({length:16},(e,n)=>t[Math.min(n,t.length-1)]).flatMap(e=>[e.u,e.v])))}for(let t of[`Left`,`Right`]){let n=r[t.toLowerCase()],i=w[`u_slashContourHandle`+t];i&&v.uniform4fv(i,new Float32Array(Array.from({length:16},(t,r)=>m(n,Math.min(r,n.length-1),s?.slashContourCurve??e.slashContourCurve??.65)).flatMap(e=>[e.in.u,e.in.v,e.out.u,e.out.v])))}w.u_slashContourCount&&v.uniform2f(w.u_slashContourCount,r.left.length,r.right.length),w.u_slashBladeProfiles&&v.uniform2fv(w.u_slashBladeProfiles,new Float32Array(t.thickness.flatMap((e,n)=>[e,t.brightness[n]]))),w.u_slashProfileCounts&&v.uniform2f(w.u_slashProfileCounts,t.profiles?.thickness?.length||0,t.profiles?.brightness?.length||0);for(let[e,n]of[[`thickness`,`Thickness`],[`brightness`,`Brightness`]])if(t.profiles?.[e]){let r=g(t,e);w[`u_slash`+n+`Points`]&&v.uniform2fv(w[`u_slash`+n+`Points`],r.points),w[`u_slash`+n+`Handles`]&&v.uniform4fv(w[`u_slash`+n+`Handles`],r.handles)}let i=t.detail;w.u_slashDetailTone&&v.uniform4f(w.u_slashDetailTone,i.enabled===!1?0:i.amount,i.stretch,i.density,i.contrast),w.u_slashDetailShape&&v.uniform2f(w.u_slashDetailShape,i.distortion,i.breakup);let a=t.fog;w.u_slashFogGeometry&&v.uniform4f(w.u_slashFogGeometry,a.x,a.y,a.spreadX,a.spreadY),w.u_slashFogTone&&v.uniform4f(w.u_slashFogTone,a.intensity,a.falloff,a.density,a.noise);let o=Array.from({length:6},(e,n)=>t.bands[n]);w.u_slashBandGeometry&&v.uniform4fv(w.u_slashBandGeometry,new Float32Array(o.flatMap(e=>e?[e.x,e.y,e.length,e.width]:[0,0,1,.01]))),w.u_slashBandTone&&v.uniform4fv(w.u_slashBandTone,new Float32Array(o.flatMap(e=>e?[e.intensity,e.falloff,e.curve,e.softness]:[0,0,0,0]))),w.u_slashBandExtra&&v.uniform3fv(w.u_slashBandExtra,new Float32Array(o.flatMap(e=>e?[e.rotation,e.tear,+!!e.enabled]:[0,0,0])))}if(w.u_slashShapeSettings&&v.uniform4f(w.u_slashShapeSettings,p(C.id)?d(`slashStyle`,e.slashStyle,0):Math.max(0,Math.min(6,B(e.slashStyle,0))),p(C.id)?d(`slashTrailIntensity`,e.slashTrailIntensity,1):Math.max(0,Math.min(2,B(e.slashTrailIntensity,1))),p(C.id)?d(`slashTrailFalloff`,e.slashTrailFalloff,.4):Math.max(.1,Math.min(6,B(e.slashTrailFalloff,.4))),p(C.id)?d(`slashNotch`,e.slashNotch,0):Math.max(0,Math.min(1,B(e.slashNotch,0)))),w.o_params&&v.uniform1fv(w.o_params,D(C,e.params||{})),w.o_seedOff){let t=Math.abs(B(e.seed,0)|0);if(t===0)v.uniform2f(w.o_seedOff,0,0);else{let e=1+Math.abs(Math.sin(t*12.9898)*43758.5453)%1*63.7,n=1+Math.abs(Math.sin(t*78.233+3.7)*24634.6345)%1*63.7;v.uniform2f(w.o_seedOff,e,n)}}if(v.activeTexture(v.TEXTURE0),v.bindTexture(v.TEXTURE_2D,this.rampTex(e.ramp)),w.u_ramp&&v.uniform1i(w.u_ramp,0),w.u_slashSimpleHighlight&&v.uniform1f(w.u_slashSimpleHighlight,+!!e.slashSimpleHighlight),w.u_slashAlignGeometry&&(v.uniform4f(w.u_slashAlignGeometry,+!!s,s?.params.length??1,s?.params.width??1,s?.slashTopPosition??0),v.uniform4f(w.u_slashAlignStyle,s?.params.taper??2.6,s?.slashBodyFeather?.left??s?.params.softness??0,s?.params.breakup??0,s?.seed??0)),w.u_slashHorizontalOffset&&v.uniform1f(w.u_slashHorizontalOffset,d(`slashHorizontalOffset`,e.slashHorizontalOffset,0)),w.u_slashBulgeOffset&&v.uniform1f(w.u_slashBulgeOffset,B(e.slashBulgeOffset,0)),w.u_slashBodyEdgePass&&v.uniform1f(w.u_slashBodyEdgePass,B(e._slashBodyEdgePass,0)),w.u_slashToneMask){let t=e.slashToneMask;v.uniform1f(w.u_slashToneStrength,B(t?.strength,1)),v.uniform4f(w.u_slashToneMask,+!!t,t?.enabled===!1?0:1,+!!t?.points,+!!t?.invert),v.uniform4f(w.u_slashToneShape,B(t?.points?t.rotation:t?.angle,0),B(t?.scale,1),B(t?.offset,0),B(t?.power,1)),v.activeTexture(v.TEXTURE5),this.slashToneTextures??=new Map;let r=JSON.stringify(t||{}),i=this.slashToneTextures.get(e.id);if(!i&&(i={tex:v.createTexture()},this.slashToneTextures.set(e.id,i),this.slashToneTextures.size>128)){let e=this.slashToneTextures.keys().next().value;v.deleteTexture(this.slashToneTextures.get(e).tex),this.slashToneTextures.delete(e)}if(v.bindTexture(v.TEXTURE_2D,i.tex),i.key!==r){let e=new Uint8Array(4096);for(let r=0;r<1024;r++){let i=Math.round(n(t,r/1023)*255);e.set([i,i,i,255],r*4)}v.texImage2D(v.TEXTURE_2D,0,v.RGBA,1024,1,0,v.RGBA,v.UNSIGNED_BYTE,e),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MIN_FILTER,v.LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_MAG_FILTER,v.LINEAR),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_S,v.CLAMP_TO_EDGE),v.texParameteri(v.TEXTURE_2D,v.TEXTURE_WRAP_T,v.CLAMP_TO_EDGE),i.key=r}v.uniform1i(w.u_slashToneLUT,5)}if(w.u_slashDetailTex){let t=e.slashDetailMapping||{},n={dotImage:e.slashDetailImage||``},r=t.source===`layer`;v.activeTexture(v.TEXTURE4);let i=r?c?.target.tex||this._whiteTex():n.dotImage?this._dotTexFor(n):this._whiteTex();v.bindTexture(v.TEXTURE_2D,i),v.uniform1i(w.u_slashDetailTex,4),v.uniform4f(w.u_slashDetailImageControl,r?2:+(t.source===`custom`),r?+!!c:+!!n.dotImageReady,B(t.rotation,0),+!!t.invert),v.uniform4f(w.u_slashDetailImageUV,B(t.scaleX,1),B(t.scaleY,1),B(t.offsetX,0),B(t.offsetY,0)),w.u_slashDetailLayerOpacity&&v.uniform1f(w.u_slashDetailLayerOpacity,c?.opacity??1)}if(w.u_slashEdgeImageTex){let e=f||{};v.activeTexture(v.TEXTURE6),v.bindTexture(v.TEXTURE_2D,_?.target.tex||this._whiteTex()),v.uniform1i(w.u_slashEdgeImageTex,6),v.uniform4f(w.u_slashEdgeImageControl,+(e.source===`layer`),+!!_,B(e.rotation,0),+!!e.invert),v.uniform4f(w.u_slashEdgeImageUV,B(e.scaleX,1),B(e.scaleY,1),B(e.offsetX,0),B(e.offsetY,0)),v.uniform2f(w.u_slashEdgeImageSource,_?.opacity??1,B(l.params?.length,1))}if(w.u_slashEdgeBreakup){let e=l,t=u(e.slashEdgeBreakup||(f?.source===`layer`?{strength:e.params?.breakup}:{}));v.uniform1f(w.u_slashEdgeBreakupSeed,B(e.seed,0)),v.uniform4f(w.u_slashEdgeBreakup,f?.source===`layer`&&(!_||_.opacity<=0)?0:t.strength,t.size,t.density,e.slashEdgeBreakup||f?.source===`layer`?1:0),v.uniform2f(w.u_slashEdgeBreakupSides,t.left,t.right)}if(w.u_slashBottomInset&&v.uniform1f(w.u_slashBottomInset,+!!Number.isFinite(e.slashBodyFeather?.bottom)),w.u_slashBodyFeather){let t=e.slashBodyFeather||{},n=B(e.params.softness,.045);v.uniform3f(w.u_slashBodyFeather,Math.max(0,B(t.left,n)),Math.max(0,B(t.right,n)),Math.max(0,B(t.bottom,n)))}if(w.u_slashHighlightEnds){let t=e.slashHighlightEnds||{};v.uniform2f(w.u_slashHighlightEnds,Math.max(0,B(t.left,0)),Math.max(0,B(t.right,0)))}if(w.u_dotTex||w.u_dotImageOn){let t=h(C.id)?{...e,dotImage:e.slashReference===!1?``:b}:e,n=!!t.dotImage;v.activeTexture(v.TEXTURE1);let r=n?this._dotTexFor(t):this._whiteTex();v.bindTexture(v.TEXTURE_2D,r),w.u_dotTex&&v.uniform1i(w.u_dotTex,1),w.u_dotImageOn&&v.uniform1f(w.u_dotImageOn,n&&t.dotImageReady?1:0),w.u_dotImgAspect&&v.uniform1f(w.u_dotImgAspect,B(t.dotImageAspect,1))}return this._draw(),!0}_whiteTex(){if(this.whiteTex)return this.whiteTex;let e=this.gl,t=e.createTexture();return e.bindTexture(e.TEXTURE_2D,t),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,new Uint8Array([255,255,255,255])),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),this.whiteTex=t,t}_dotTexFor(e){let t=e.dotImage;if(!t)return this._whiteTex();let n=this.dotTexCache.get(t);if(n)return e.dotImageReady=n.ready,e.dotImageAspect=n.aspect,n.tex;let r=this.gl,i=r.createTexture(),a={tex:i,ready:!1,aspect:1};e.dotImageReady=!1,e.dotImageAspect=1,r.bindTexture(r.TEXTURE_2D,i),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([255,255,255,255])),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.REPEAT),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.REPEAT);let o=new Image;if(o.onload=()=>{r.bindTexture(r.TEXTURE_2D,i),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,o),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),a.ready=!0,a.aspect=o.width/Math.max(o.height,1),e.dotImage===t&&(e.dotImageReady=a.ready,e.dotImageAspect=a.aspect),this.onDotImageReady&&this.onDotImageReady()},o.onerror=()=>{e.dotImage===t&&(e.dotImageReady=!1)},o.src=t,this.dotTexCache.size>16){let e=this.dotTexCache.keys().next().value;r.deleteTexture(this.dotTexCache.get(e).tex),this.dotTexCache.delete(e)}return this.dotTexCache.set(t,a),i}updateDotTexFromCanvas(e,t){let n=this._dotTexFor(e),r=this.gl;r.bindTexture(r.TEXTURE_2D,n),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),e.dotImageReady=!0,e.dotImageAspect=t.width/Math.max(t.height,1)}cacheDotTexCanvas(e,t,n=16){if(this.dotTexCache.has(e))return;let r=this.gl,i=r.createTexture();if(r.bindTexture(r.TEXTURE_2D,i),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.REPEAT),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.REPEAT),this.dotTexCache.size>=n){let e=this.dotTexCache.keys().next().value;r.deleteTexture(this.dotTexCache.get(e).tex),this.dotTexCache.delete(e)}this.dotTexCache.set(e,{tex:i,ready:!0,aspect:t.width/Math.max(t.height,1)})}_setupPost(e,t){let n=this.gl,r=e.postFx||{},a=this.uPost,o=e=>!!r[e+`Enabled`],s=(e,t)=>Number(r[e+`.`+t])||0,c=(e,t,n)=>R(r[e+`.`+t]||n);n.useProgram(this.progPost),n.uniform1i(a.u_src,0),n.uniform2f(a.u_res,this.w,this.h),n.uniform1f(a.u_time,t),n.uniform1i(a.u_blurOn,o(`blur`)),n.uniform1f(a.u_blur,s(`blur`,`strength`)),n.uniform1i(a.u_bloomOn,o(`bloom`)),n.uniform1f(a.u_bloom,i(r,`strength`,.6,0,5)),n.uniform1f(a.u_glowFar,i(r,`far`,.65,0,1)),n.uniform1f(a.u_glowFalloff,i(r,`falloff`,1.5,.5,3)),n.uniform1i(a.u_glowTint,!!r[`bloom.tint`]),n.uniform3fv(a.u_glowColor,c(`bloom`,`color`,`#8090ff`));for(let e=0;e<5;e++)n.uniform1i(a[`u_glow`+e],e+1);n.uniform1i(a.u_sharpenOn,o(`sharpen`)),n.uniform1f(a.u_sharpen,s(`sharpen`,`strength`)),n.uniform1i(a.u_pixelOn,o(`pixelation`)),n.uniform1f(a.u_pixelSize,Math.max(s(`pixelation`,`size`),1)),n.uniform1i(a.u_caOn,o(`chromaticAberration`)),n.uniform1f(a.u_ca,s(`chromaticAberration`,`strength`)),n.uniform1i(a.u_caDir,{h:0,v:1,r:2}[String(r[`chromaticAberration.direction`]||`h`)]||0),n.uniform1i(a.u_vigOn,o(`vignette`)),n.uniform1f(a.u_vigStrength,s(`vignette`,`strength`)),n.uniform1f(a.u_vigSize,Math.max(s(`vignette`,`size`),.001)),n.uniform3fv(a.u_vigColor,c(`vignette`,`color`,`#000000`)),n.uniform1i(a.u_vigTop,o(`vignette`)&&r[`vignette.edgeTop`]!==!1),n.uniform1i(a.u_vigBottom,o(`vignette`)&&r[`vignette.edgeBottom`]!==!1),n.uniform1i(a.u_vigLeft,o(`vignette`)&&r[`vignette.edgeLeft`]!==!1),n.uniform1i(a.u_vigRight,o(`vignette`)&&r[`vignette.edgeRight`]!==!1),n.uniform1i(a.u_scanOn,o(`scanline`)),n.uniform1f(a.u_scanDensity,Math.max(s(`scanline`,`density`),1)),n.uniform1f(a.u_scanSpeed,s(`scanline`,`speed`)),n.uniform1f(a.u_scanStrength,s(`scanline`,`strength`)),n.uniform3fv(a.u_scanColor,c(`scanline`,`color`,`#000000`)),n.uniform1i(a.u_kaleidoOn,o(`kaleidoscope`)),n.uniform1f(a.u_kaleidoSegments,Math.max(s(`kaleidoscope`,`segments`),2)),n.uniform1f(a.u_kaleidoRotation,s(`kaleidoscope`,`rotation`)),n.uniform1i(a.u_mirrorXOn,o(`mirrorTile`)&&!!r[`mirrorTile.mirrorX`]),n.uniform1i(a.u_mirrorYOn,o(`mirrorTile`)&&!!r[`mirrorTile.mirrorY`]),n.uniform1i(a.u_swirlOn,o(`swirl`)),n.uniform1f(a.u_swirlStrength,s(`swirl`,`strength`)),n.uniform1f(a.u_swirlRadius,Math.max(s(`swirl`,`radius`),.001)),n.uniform1i(a.u_edgeOn,o(`edgeDetection`)),n.uniform1f(a.u_edgeThickness,Math.max(s(`edgeDetection`,`thickness`),.1)),n.uniform3fv(a.u_edgeColor,c(`edgeDetection`,`color`,`#ffffff`)),n.uniform1i(a.u_toonOn,o(`toon`)),n.uniform1f(a.u_toonDark,Math.max(s(`toon`,`toonDark`),1)),n.uniform1f(a.u_toonLight,Math.max(s(`toon`,`toonLight`),1)),n.uniform1i(a.u_colorOn,o(`color`)),n.uniform3fv(a.u_colShadow,c(`color`,`colorShadow`,`#000000`)),n.uniform3fv(a.u_colMid,c(`color`,`colorMidtone`,`#808080`)),n.uniform3fv(a.u_colHigh,c(`color`,`colorHighlight`,`#ffffff`)),n.uniform1i(a.u_maskOn,o(`vignetteMask`)),n.uniform1f(a.u_maskRadius,Math.max(B(r[`vignetteMask.radius`],.72),0)),n.uniform1f(a.u_maskSoftness,Math.max(B(r[`vignetteMask.softness`],.42),0)),n.uniform1i(a.u_unblackOn,o(`unblack`)),n.uniform1i(a.u_normalOn,o(`normalMap`)),n.uniform1f(a.u_normalStrength,Math.max(s(`normalMap`,`strength`),.01)),n.uniform1f(a.u_normalRadius,Math.max(s(`normalMap`,`radius`),1)),n.uniform1i(a.u_normalFlipY,!!r[`normalMap.flipY`]),n.uniform1i(a.u_blackBg,+!!e.blackBackground)}render(e,t,n={}){this.ensureSize(e.width,e.height),this._beginSlashTextureFrame(e,t);try{return this._renderDocument(e,t,n)}finally{this._endSlashTextureFrame()}}_renderDocument(e,t,n={}){this.slashCurrentDoc=e,n.slashEdgePreview&&this.slashEdgePreviewId&&(e.layers[e.active]?.id!==this.slashEdgePreviewId||e.layers[e.active]?.type!==`SlashBody`)&&(this.slashEdgePreviewId=null);let r=n.slashEdgePreview?this.slashEdgePreviewId:null;if(this.slashToneTextures){let t=new Set(e.layers.map(e=>e.id));for(let[e,n]of this.slashToneTextures)t.has(e)||(this.gl.deleteTexture(n.tex),this.slashToneTextures.delete(e))}let a=this.gl;this.ensureSize(e.width,e.height),this.syncDisplayAspect();let o=this.buf[0],s=this.buf[1],c=I(r?`black`:e.background);a.bindFramebuffer(a.FRAMEBUFFER,o.fb),a.viewport(0,0,this.w,this.h),a.clearColor(c[0],c[1],c[2],c[3]),a.clear(a.COLOR_BUFFER_BIT);let u=0;for(let n of e.layers){if(r&&n.id!==r)continue;let e=r?[{...n,_slashBodyEdgePass:2,blend:1}]:n.type===`SlashBody`&&!n.solidColorEnabled&&B(n.slashContourLeftIntensity,0)>0?[{...n,_slashBodyEdgePass:1},{...n,_slashBodyEdgePass:2,blend:1}]:[n];for(let n of e){if(!n.visible||n.opacity<=0||!this.renderLayer(n,t))continue;a.bindFramebuffer(a.FRAMEBUFFER,s.fb),a.viewport(0,0,this.w,this.h),a.useProgram(this.progComposite),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,o.tex),a.uniform1i(this.uComposite.u_base,0),a.activeTexture(a.TEXTURE1),a.bindTexture(a.TEXTURE_2D,this.layerTarget.tex),a.uniform1i(this.uComposite.u_top,1),a.uniform1f(this.uComposite.u_opacity,n.opacity),a.uniform1i(this.uComposite.u_blend,n.blend|0),this._draw();let e=o;o=s,s=e}n.visible&&n.opacity>0&&u++}this.finalTarget=o;let d=null;e.postFx?.bloomEnabled&&i(e.postFx,`strength`,.6,0,5)>0&&(this.glowPyramid??=new l(this,j),d=this.glowPyramid.render(o.tex,e));for(let e=0;e<5;e++)a.activeTexture(a.TEXTURE1+e),a.bindTexture(a.TEXTURE_2D,d?.[e]||o.tex);return a.bindFramebuffer(a.FRAMEBUFFER,this.postTarget.fb),a.viewport(0,0,this.w,this.h),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D,o.tex),this._setupPost(e,t),this._draw(),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,this.w,this.h),a.clearColor(0,0,0,0),a.clear(a.COLOR_BUFFER_BIT),a.activeTexture(a.TEXTURE0),this.tileOn?(a.bindFramebuffer(a.FRAMEBUFFER,this.postTarget.fb),this._syncTileTexture(),a.bindFramebuffer(a.FRAMEBUFFER,null),a.viewport(0,0,this.w,this.h),a.bindTexture(a.TEXTURE_2D,this.tileTex),a.useProgram(this.progTile),a.uniform1i(this.uTile.u_tex,0),a.uniform2f(this.uTile.u_tiles,this.tileCols||3,this.tileRows||3)):(a.bindTexture(a.TEXTURE_2D,this.postTarget.tex),a.useProgram(this.progBlit),a.uniform1i(this.uBlit.u_tex,0),a.uniform2f(this.uBlit.u_res,this.w,this.h),a.uniform3f(this.uBlit.u_ring,+!!this.ringPreview,this.ringInner,this.ringSweep*Math.PI/180)),this._draw(),u}readFlipped(e){let t=this.gl,n=this.w,r=this.h,i=e||this.postTarget;t.bindFramebuffer(t.FRAMEBUFFER,i.fb);let a=new Uint8Array(n*r*4);return t.readPixels(0,0,n,r,t.RGBA,t.UNSIGNED_BYTE,a),V(a,n,r)}thumb(t,n){let r=this.gl;this.thumbTarget&&this.thumbSize===n||(this.thumbTarget&&(r.deleteTexture(this.thumbTarget.tex),r.deleteFramebuffer(this.thumbTarget.fb)),this.thumbTarget=this._makeTarget(n,n),this.thumbSize=n);let i=T(t);if(!this.genProgram(t).prog)return null;let a={};for(let e of i.params)a[e.k]=e.def;let o={type:t,seed:3,offsetX:0,offsetY:0,rotation:0,contrast:1.12,brightness:0,invertEnable:!1,rampMode:0,color:`#ffffff`,ramp:F.map(([e,t])=>({p:e,c:t})),tileNoise:e(i),params:a},s=this.w,c=this.h;this.w=n,this.h=n,r.viewport(0,0,n,n);let l=this.renderLayer(o,.7,this.thumbTarget);if(this.w=s,this.h=c,!l)return null;r.bindFramebuffer(r.FRAMEBUFFER,this.thumbTarget.fb);let u=new Uint8Array(n*n*4);r.readPixels(0,0,n,n,r.RGBA,r.UNSIGNED_BYTE,u);let d=V(u,n,n),f=document.createElement(`canvas`);return f.width=n,f.height=n,f.getContext(`2d`).putImageData(new ImageData(d,n,n),0,0),f.toDataURL(`image/png`)}};function B(e,t){return typeof e==`number`&&isFinite(e)?e:t}function V(e,t,n){let r=new Uint8ClampedArray(t*n*4),i=t*4;for(let t=0;t<n;t++){let a=(n-1-t)*i;r.set(e.subarray(a,a+i),t*i)}return r}var H=null;function U(){if(H)return H;let e=new Uint32Array(256);for(let t=0;t<256;t++){let n=t;for(let e=0;e<8;e++)n=n&1?3988292384^n>>>1:n>>>1;e[t]=n>>>0}return H=e,e}function W(e){let t=U(),n=4294967295;for(let r=0;r<e.length;r++)n=t[(n^e[r])&255]^n>>>8;return(n^4294967295)>>>0}function G(e){return new Uint8Array([e>>>24&255,e>>>16&255,e>>>8&255,e&255])}function K(e,t){let n=new Uint8Array(12+t.length);n.set(G(t.length),0);for(let t=0;t<4;t++)n[4+t]=e.charCodeAt(t);return n.set(t,8),n.set(G(W(n.subarray(4,8+t.length))),8+t.length),n}async function q(e){if(typeof CompressionStream>`u`)return null;try{let t=new CompressionStream(`deflate`),n=t.writable.getWriter();n.write(e),n.close();let r=await new Response(t.readable).arrayBuffer();return new Uint8Array(r)}catch{return null}}function J(e,t){let n=[];for(let t=0;t<e.length&&t<79;t++)n.push(e.charCodeAt(t)&127);let r=new TextEncoder().encode(String(t)),i=new Uint8Array(n.length+5+r.length);return i.set(n,0),i[n.length]=0,i[n.length+1]=0,i[n.length+2]=0,i[n.length+3]=0,i[n.length+4]=0,i.set(r,n.length+5),i}async function Y(e,t,n,r){let i=t*4,a=new Uint8Array(n*(i+1));for(let t=0;t<n;t++){let n=t*(i+1);a[n]=0,a.set(e.subarray(t*i,t*i+i),n+1)}let o=await q(a);if(!o)return null;let s=new Uint8Array([...G(t),...G(n),8,6,0,0,0]),c=[new Uint8Array([137,80,78,71,13,10,26,10]),K(`IHDR`,s)];if(r&&r.length)for(let[e,t]of r)c.push(K(`iTXt`,J(e,t)));c.push(K(`IDAT`,o)),c.push(K(`IEND`,new Uint8Array));let l=c.reduce((e,t)=>e+t.length,0),u=new Uint8Array(l),d=0;for(let e of c)u.set(e,d),d+=e.length;return u}async function X(e,t,n,r){let i=await Y(e,t,n,r);if(i)return new Blob([i],{type:`image/png`});let a=document.createElement(`canvas`);return a.width=t,a.height=n,a.getContext(`2d`).putImageData(new ImageData(e,t,n),0,0),await new Promise(e=>a.toBlob(e,`image/png`))}function Z(e,t){if(!e)return;let n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=t,document.body.appendChild(r),r.click(),r.remove(),setTimeout(()=>URL.revokeObjectURL(n),2e4)}async function ee(e,t,n){e.render(t,n,{ignoreSlashEdgePreview:!0});let r=e.readFlipped(),i=t.layers[t.active],a=[[`Software`,`贴图工坊 Texture Forge`]];return i&&a.push([`Layer`,i.name||i.type],[`Generator`,i.type]),X(r,e.w,e.h,a)}async function te(e,t,n,r){e.render(t,n,{ignoreSlashEdgePreview:!0});let i=e.readFlipped(),a=e.w,o=e.h,s=new Float32Array(a*o);for(let e=0,t=a*o;e<t;e++)s[e]=(i[e*4]*.299+i[e*4+1]*.587+i[e*4+2]*.114)/255;let c=new Uint8ClampedArray(a*o*4),l=(e,t)=>s[(t%o+o)%o*a+(e%a+a)%a];for(let e=0;e<o;e++)for(let t=0;t<a;t++){let n=(l(t+1,e)-l(t-1,e))*.5,i=(l(t,e+1)-l(t,e-1))*.5,o=-n*r,s=i*r,u=1,d=Math.sqrt(o*o+s*s+u*u)||1;o/=d,s/=d,u/=d;let f=(e*a+t)*4;c[f]=(o*.5+.5)*255,c[f+1]=(s*.5+.5)*255,c[f+2]=(u*.5+.5)*255,c[f+3]=255}return X(c,a,o)}async function ne(e,t,n,r){let i=t.width,a=t.height,o=e.w,s=e.h,c=Math.max(1,n.frames|0),l=Math.max(1,Math.min(n.columns|0,c)),u=Math.ceil(c/l),d=Math.max(1,n.cellSize|0),f=Math.max(0,n.padding|0),p=d+f*2,m=l*p,h=u*p;if(m>8192||h>8192)throw Error(`序列图尺寸 `+m+`×`+h+`px 超过 8192 px 上限，请减小单元格尺寸、列数或帧数。`);if(m*h*4>536870912)throw Error(`序列图像素总量过大，请减小尺寸或帧数。`);let g=new Uint8ClampedArray(m*h*4),_=[],v=Math.max(Number(t.gifFps)||24,1),y=Math.max(Number(t.gifDuration)||2,.05),b=Math.max(Number(t.animSpeed)||1,0),x=Number(t.time)||0;for(let o=0;o<c;o++){if(n.mode===`colors`)e.render(t,x,{ignoreSlashEdgePreview:!0}),_.push(Q(e.readFlipped(),i,a,o/Math.max(c,1)));else if(t.gifSeamless){let n=x+o/c*y*b;e.render(t,n,{ignoreSlashEdgePreview:!0}),_.push(e.readFlipped())}else{let n=x+o/v*b;e.render(t,n,{ignoreSlashEdgePreview:!0}),_.push(e.readFlipped())}r&&r(o+1,c),await Promise.resolve()}for(let e=0;e<c;e++){let t=await $(_[e],i,a,d,d),n=e%l*p+f,r=Math.floor(e/l)*p+f;for(let e=0;e<d;e++){let i=((r+e)*m+n)*4;g.set(t.subarray(e*d*4,e*d*4+d*4),i)}}return e.ensureSize(o,s),{blob:await X(g,m,h,n.metadata?[[`Software`,`贴图工坊 Texture Forge`],[`Frames`,String(c)],[`Grid`,l+`x`+u],[`CellSize`,String(d)],[`Padding`,String(f)],[`Fps`,String(t.gifFps||``)],[`Mode`,n.mode===`colors`?`hue-wheel`:`animation`]]:null),width:m,height:h,frames:c,cols:l,rows:u}}function Q(e,t,n,r){let i=new Uint8ClampedArray(e.length);for(let a=0;a<t*n;a++){let t=e[a*4]/255,n=e[a*4+1]/255,o=e[a*4+2]/255,s=Math.max(t,n,o),c=Math.min(t,n,o),l=(s+c)/2,u=0,d=0,f=s-c;f>1e-6&&(d=l>.5?f/(2-s-c):f/(s+c),u=s===t?((n-o)/f+(n<o?6:0))/6:s===n?((o-t)/f+2)/6:((t-n)/f+4)/6),u=(u+r)%1;let[p,m,h]=re(u,d,l);i[a*4]=p*255,i[a*4+1]=m*255,i[a*4+2]=h*255,i[a*4+3]=e[a*4+3]}return i}function re(e,t,n){if(t<1e-6)return[n,n,n];let r=n<.5?n*(1+t):n+t-n*t,i=2*n-r,a=e=>(e<0&&(e+=1),e>1&&--e,e<1/6?i+(r-i)*6*e:e<1/2?r:e<2/3?i+(r-i)*(2/3-e)*6:i);return[a(e+1/3),a(e),a(e-1/3)]}async function $(e,t,n,r,i){if(t===r&&n===i)return e;let a=document.createElement(`canvas`);a.width=t,a.height=n,a.getContext(`2d`).putImageData(new ImageData(new Uint8ClampedArray(e),t,n),0,0);let o=document.createElement(`canvas`);o.width=r,o.height=i;let s=o.getContext(`2d`);s.imageSmoothingEnabled=!0,s.imageSmoothingQuality=`high`,s.drawImage(a,0,0,r,i);let c=s.getImageData(0,0,r,i).data;for(let e=0;e<r*i;e++){let t=c[e*4+3]/255;t>0&&t<1&&(c[e*4]=Math.min(255,c[e*4]/t),c[e*4+1]=Math.min(255,c[e*4+1]/t),c[e*4+2]=Math.min(255,c[e*4+2]/t))}return new Uint8ClampedArray(c.buffer.slice(0))}async function ie(e,t,n,r){let i=e.gl;e.ensureSize(t.width,t.height);let a=e.w,o=e.h,s=a*o;e.render(t,r,{ignoreSlashEdgePreview:!0});let c=e.readFlipped(),l=[],u=[];t.layers.forEach((t,n)=>{if(!t.visible){l[n]=null;return}let c=e._makeTarget(a,o);u.push(c),e.renderLayer(t,r,c),i.bindFramebuffer(i.FRAMEBUFFER,c.fb);let d=new Uint8Array(s*4);i.readPixels(0,0,a,o,i.RGBA,i.UNSIGNED_BYTE,d),l[n]=V(d,a,o)});let d=new Uint8ClampedArray(s*4),f=new Uint8ClampedArray(s*4),p=new Uint8ClampedArray(s*4).fill(255);for(let e=0;e<4;e++){let t=n[e]||{kind:`zero`},r,i=`chan`,a=0;if(t.kind===`one`)r=p;else if(t.kind===`zero`)r=f;else if(t.kind===`finalLuma`)r=c,i=`luma`;else if(t.kind===`layerLuma`){let e=l[t.index];e?(r=e,i=`luma`):r=f}else r=c,a=t.channel|0;for(let t=0;t<s;t++)d[t*4+e]=i===`luma`?r[t*4]*.299+r[t*4+1]*.587+r[t*4+2]*.114:r[t*4+a]}return u.forEach(e=>{i.deleteTexture(e.tex),i.deleteFramebuffer(e.fb)}),X(d,a,o)}export{z as Engine,F as THUMB_RAMP,I as bgColor,L as buildRampPixels,Z as downloadBlob,$ as downscale,Y as encodePNG,ie as exportChannelPack,te as exportNormal,ee as exportPNG,ne as exportSheet,R as hex2rgb,Q as hueShift};