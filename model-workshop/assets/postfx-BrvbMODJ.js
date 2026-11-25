import{P as e}from"./slash-FP9Fq8WB.js";function t(e){let t=Array.isArray(e)?e.slice(0,8).filter(e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.y)).map(e=>({x:Math.min(1,Math.max(0,e.x)),y:Math.min(1,Math.max(0,e.y))})):[];return t.length>=2?t:[{x:.5,y:.08},{x:.5,y:.92}]}var n=e=>Math.max(0,Math.min(1,Number.isFinite(+e)?+e:0)),r=()=>({enabled:!0,rotation:0,points:[{u:1,v:0,mode:`auto`},{u:0,v:1,mode:`auto`}]});function i(t,r){if(!t?.enabled)return 1;if(!t.points){let e=n((r-.5)*(t.scale??1)+(t.offset??0)+.5);return e**=+Math.max(.001,t.power??1),t.invert&&(e=1-e),1+(e-1)*n(t.strength??1)}return n(e(o(t.points),n(r),0))}function a(e,t){let n=e[t],r=e[t-1],i=e[t+1],a=r?n.v-r.v:0,o=i?i.v-n.v:0,s=r?(n.u-r.u)/Math.max(a,1e-6):null,c=i?(i.u-n.u)/Math.max(o,1e-6):null,l=s??c??0;if(s!==null&&c!==null){if(s*c<=0)l=0;else{let e=2*o+a,t=o+2*a;l=(e+t)/(e/s+t/c),l=Math.sign(l)*Math.min(Math.abs(l),3*Math.abs(s),3*Math.abs(c))}}return{in:{u:n.u-l*a/3,v:n.v-a/3},out:{u:n.u+l*o/3,v:n.v+o/3}}}function o(e){return e.map((t,n)=>t.mode===`auto`||!t.mode?{...t,mode:`corner`,...a(e,n)}:t)}function s(e){e.sort((e,t)=>e.v-t.v),e[0].v=0,e.at(-1).v=1;for(let t=0;t<e.length;t++){let r=e[t];r.u=n(r.u);for(let i of[`in`,`out`])r[i]&&(r[i].u=n(r[i].u),r[i].v=Math.max(i===`in`?e[t-1]?.v??r.v:r.v,Math.min(i===`in`?r.v:e[t+1]?.v??r.v,r[i].v)))}return e}function c(e){if(!e||typeof e!=`object`)return;let t=structuredClone(e);if(!Array.isArray(e.points))return t;let i=e.points.filter(e=>e&&Number.isFinite(+e.v)&&Number.isFinite(+e.u)).map(e=>({...e,u:n(e.u),v:n(e.v)})).sort((e,t)=>e.v-t.v).filter((e,t,n)=>!t||e.v-n[t-1].v>=.001).slice(0,16);if(i.length<2)t.points=r().points;else{i[0].v=0,i.at(-1).v=1;for(let e of i){e.mode=[`auto`,`smooth`,`corner`].includes(e.mode)?e.mode:`auto`;for(let t of[`in`,`out`])e[t]&&(e[t]={u:n(e[t].u),v:Number.isFinite(+e[t].v)?n(e[t].v):e.v})}t.points=s(i)}return t.rotation=Number.isFinite(+e.rotation)?+e.rotation:0,t}var l=new Set([`noise`,`pattern`,`natural`,`digital`]),u=new Set([`PolarDots`,`FibonacciDot`,`RuneRing`,`SunburstRays`,`Fingerprint`,`Sierpinski`,`Fire`,`Flame`,`Snowflake`,`LaserBeam`,`HudFrame`,`PerspectiveGrid`,`ConcentricUI`,`RadarSweep`,`LedBar`,`WaveformBar`]),d=new Set([`Checker`,`GradientChecker`,`RoundChecker`,`DiamondChecker`,`HexGridRadial`,`Crack`,`Speckle`,`VoronoiFluid`,`VoronoiNoise`,`Cell`,`SymmetricNoise`,`Kaleido`,`DissolveNoise`,`Fireflies`,`Starfield`,`FlowMap`,`TurbulenceMap`,`DirectionalFlow`,`HeightNormal`,`VectorWarp`,`Displacement`,`ErosionMask`,`DissolveEdge`]);function f(e){return!!e&&(d.has(e.id)||l.has(e.cat)&&!u.has(e.id))}var p=new Set([`AdvancedLightning`,`ImageLayer`,`PositionGradient`,`LinearGradient`,`GradationLinear`]);function m(e){return!!e&&!p.has(e.id)}function h(e){return f(e)||!!(e?.orig&&l.has(e.cat))}function g(e){return m(e)&&!h(e)&&!e.vec}var _={Checker:[`vec2(u_p[0], u_p[1])`,`vec2(2.0)`],GradientChecker:[`vec2(u_p[0], u_p[1])`,`vec2(2.0)`],RoundChecker:[`vec2(u_p[0], u_p[1])`,`vec2(2.0)`],DiamondChecker:[`vec2(u_p[0], u_p[1])`,`vec2(2.0)`],Weave:[`vec2(u_p[0])`,`vec2(2.0)`],SquareGrid:[`vec2(u_p[0])`,`vec2(1.0)`],RandomTiles:[`vec2(u_p[0], max(u_p[2], 1.0))`,`vec2(1.0)`,null,!0],RandomBlocks:[`vec2(u_p[0])`,`vec2(1.0)`,null,!0],Grid:[`vec2(u_p[0])`,`vec2(1.0)`],HexGrid:[`vec2(u_p[0])`,`vec2(1.0, 1.7320508)`],Stripes:[`vec2(1.0, u_p[0])`,`vec2(1.0)`,`abs(sin(u_p[1])) < 1.0e-6`],Scanlines:[`vec2(1.0, u_p[0])`,`vec2(1.0)`],Brick:[`vec2(u_p[0], u_p[1])`,`vec2(1.0, 2.0)`],Herringbone:[`vec2(u_p[0] * 0.5 * max(u_p[1], 0.2), u_p[0])`,`vec2(1.0, 2.0)`],BasketWeave:[`vec2(u_p[0] * 0.5)`,`vec2(2.0)`],Parquet:[`vec2(u_p[0] * 0.5)`,`vec2(4.0)`],Scales:[`vec2(u_p[0])`,`vec2(1.0, 2.0)`],Knit:[`vec2(u_p[0])`,`vec2(2.0, 1.0)`],RoofTiles:[`vec2(u_p[0], u_p[1])`,`vec2(1.0, 2.0)`],DiamondGrid:[`vec2(u_p[0])`,`vec2(1.0)`],DotHexStagger:[`vec2(u_p[0])`,`vec2(1.0, 2.0)`],Perforated:[`vec2(u_p[0])`,`vec2(1.0, 2.0)`],ChainArmor:[`vec2(max(u_p[0], 3.0))`,`vec2(2.0, 1.0)`],ConveyorArrows:[`vec2(max(u_p[0], 2.0), u_p[1])`,`vec2(1.0)`],Plaid:[`vec2(floor(max(u_p[0], 2.0)))`,`vec2(1.0)`],ScaleKeratin:[`vec2(u_p[0])`,`vec2(1.0, 2.0)`],PixelGrid:[`vec2(u_p[0])`,`vec2(1.0)`,null,!0],Truchet:[`vec2(u_p[0])`,`vec2(1.0)`,null,!0],CelticKnot:[`vec2(u_p[0])`,`vec2(1.0)`,null,!0],PavingStone:[`vec2(u_p[0])`,`vec2(1.0)`,null,!0],VoronoiCells:[`vec2(u_p[0])`,`vec2(1.0)`,null,!0],VoronoiEdges:[`vec2(u_p[0])`,`vec2(1.0)`,null,!0],CellularNoise:[`vec2(max(u_p[0], 2.0))`,`vec2(1.0)`,null,!0],GridMosaic:[`vec2(max(u_p[0], 2.0))`,`vec2(2.0)`,null,!0]};function v(e){let t=_[e.id];return t?{frequency:t[0],unit:t[1],condition:t[2]||`true`,wrapHash:!!t[3]}:null}function y(e){return[`Checker`,`GradientChecker`,`RoundChecker`,`DiamondChecker`,`Weave`,`SquareGrid`,`RandomTiles`,`RandomBlocks`,`PixelNoise`,`CyberBlock`,`PixelDissolve`,`Splotch`,`Knit`,`Scales`,`ScaleKeratin`,`Terrazzo`,`Shatter`].includes(e.id)?`vec2(0.25 / max(abs(u_p[0]), 1.0))`:[`Mosaic`,`GlitchBlock`,`RoofTiles`].includes(e.id)?`vec2(0.25) / max(abs(vec2(u_p[0], u_p[1])), vec2(1.0))`:e.id===`AnalogGlitch`?`vec2(0.0, 0.5 / max(abs(u_p[0]), 1.0))`:e.id===`Datamosh`?`vec2(0.0, 0.25 / max(abs(u_p[0]), 1.0))`:e.id===`Stripes`?`vec2(0.25 / max(abs(u_p[0]), 1.0))`:e.id===`Glitch`?`vec2(0.25) / max(abs(vec2(u_p[3], u_p[0])), vec2(1.0))`:e.id===`DataStream`?`vec2(0.25) / max(abs(vec2(u_p[2], u_p[0])), vec2(1.0))`:e.id===`Barcode`?`vec2(0.5 / max(abs(u_p[0]), 1.0), 0.0)`:e.id===`HudFrame`?`vec2(0.25 / max(abs(u_p[2]), 1.0))`:e.id===`InkBleed`?`vec2(0.5 / 190.0)`:e.id===`LaserBeam`?`vec2(0.05, 0.25 / max(abs(u_p[0]), 1.0))`:e.id===`Arc`?`vec2(0.25 / 22.0, 0.0)`:e.id===`GradationRepeat`?`vec2(cos(u_p[0] * PI / 180.0), sin(u_p[0] * PI / 180.0)) * (0.25 / max(abs(u_p[1]), 1.0e-4))`:e.id===`Sierpinski`?`vec2(0.5 / max(abs(u_p[0]), 4.0))`:`vec2(0.0)`}var b=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D u_src;
uniform vec2  u_res;
uniform float u_time;

uniform bool  u_blurOn;      uniform float u_blur;
uniform bool u_bloomOn; uniform float u_bloom;
uniform sampler2D u_glow0, u_glow1, u_glow2, u_glow3, u_glow4;
uniform float u_glowFar; uniform float u_glowFalloff; uniform vec3 u_glowColor; uniform bool u_glowTint;
uniform bool  u_sharpenOn;   uniform float u_sharpen;
uniform bool  u_pixelOn;     uniform float u_pixelSize;
uniform bool  u_caOn;        uniform float u_ca; uniform int u_caDir;
uniform bool  u_vigOn;       uniform float u_vigStrength; uniform float u_vigSize; uniform vec3 u_vigColor;
uniform bool  u_vigTop;      uniform bool u_vigBottom; uniform bool u_vigLeft; uniform bool u_vigRight;
uniform bool  u_scanOn;      uniform float u_scanDensity; uniform float u_scanSpeed; uniform float u_scanStrength; uniform vec3 u_scanColor;
uniform bool  u_kaleidoOn;   uniform float u_kaleidoSegments; uniform float u_kaleidoRotation;
uniform bool  u_mirrorXOn;   uniform bool u_mirrorYOn;
uniform bool  u_swirlOn;     uniform float u_swirlStrength; uniform float u_swirlRadius;
uniform bool  u_edgeOn;      uniform float u_edgeThickness; uniform vec3 u_edgeColor;
uniform bool  u_toonOn;      uniform float u_toonDark; uniform float u_toonLight;
uniform bool  u_colorOn;     uniform vec3 u_colShadow; uniform vec3 u_colMid; uniform vec3 u_colHigh;
uniform bool  u_maskOn; uniform float u_maskRadius; uniform float u_maskSoftness;
uniform bool  u_unblackOn;
uniform bool  u_normalOn;    uniform float u_normalStrength; uniform float u_normalRadius; uniform bool u_normalFlipY;
uniform bool  u_blackBg;

out vec4 fragColor;

#define TAU 6.28318530718

float luma(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
mat2 rot2(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

vec4 sampleSrc(vec2 uv){
  uv = clamp(uv, vec2(0.0), vec2(1.0));
  if (u_caOn){
    float o = u_ca;
    /* 偏移方向：0=水平（R 右 B 左），1=垂直（R 上 B 下），2=径向（R 向外 B 向内） */
    vec2 d = (u_caDir == 1) ? vec2(0.0, o)
           : (u_caDir == 2) ? normalize(uv - vec2(0.5) + vec2(1.0e-4)) * o
           : vec2(o, 0.0);
    return vec4(texture(u_src, clamp(uv + d, vec2(0.0), vec2(1.0))).r,
                texture(u_src, uv).g,
                texture(u_src, clamp(uv - d, vec2(0.0), vec2(1.0))).b,
                texture(u_src, uv).a);
  }
  return texture(u_src, uv);
}

/* 几何类后处理：得到最终采样坐标 */
vec2 warpUV(vec2 uv){
  if (u_pixelOn){
    vec2 n = max(u_res / max(u_pixelSize, 1.0), vec2(1.0));
    uv = (floor(uv * n) + 0.5) / n;
  }
  if (u_kaleidoOn){
    vec2 p = uv - 0.5;
    float r = length(p);
    float a = atan(p.y, p.x) - u_kaleidoRotation;
    float seg = TAU / max(u_kaleidoSegments, 2.0);
    float k = abs(mod(a, seg) - seg * 0.5);
    uv = 0.5 + vec2(cos(k), sin(k)) * r;
  }
  if (u_mirrorXOn) uv.x = 1.0 - abs(1.0 - 2.0 * uv.x);
  if (u_mirrorYOn) uv.y = 1.0 - abs(1.0 - 2.0 * uv.y);
  if (u_swirlOn){
    vec2 p = uv - 0.5;
    float r = length(p);
    float f = max(0.0, 1.0 - r / max(u_swirlRadius, 1.0e-3));
    uv = 0.5 + rot2(u_swirlStrength * f * f) * p;
  }
  return uv;
}

/* 高斯模糊（2026-10-12 由 12 向环形采样改为真二维高斯核）：
   σ 由强度推出，窗口半径 = σ×1.5（封顶 20）——中心权重高、边缘自然衰减，
   没有环形采样的「甜甜圈」伪影。 */
vec3 blurAt(vec2 uv){
  float sigma = max(u_blur * 0.5, 0.5);
  int R = int(min(ceil(sigma * 1.5), 20.0));
  vec2 texel = 1.0 / u_res;
  vec3 acc = vec3(0.0);
  float wsum = 0.0;
  float inv2s2 = 1.0 / (2.0 * sigma * sigma);
  for (int iy = -R; iy <= R; iy++){
    for (int ix = -R; ix <= R; ix++){
      float w = exp(-float(ix * ix + iy * iy) * inv2s2);
      acc += sampleSrc(uv + vec2(float(ix), float(iy)) * texel).rgb * w;
      wsum += w;
    }
  }
  return acc / max(wsum, 1.0e-4);
}

vec4 naturalGlow(vec4 c,vec2 uv){
  // A finite Gaussian scale mixture approximates a soft, long-tailed response.
  // Width doubles per level; area compensation permits an artistic power-law tail.
  // This is optical glow shaping, not physical point-light attenuation or exposure.
  float p=2.0-u_glowFalloff;
  float w0=mix(1.0,.15,u_glowFar);
  float w1=exp2(p)*mix(.65,.3,u_glowFar);
  float w2=exp2(2.0*p)*mix(.35,.6,u_glowFar);
  float w3=exp2(3.0*p)*mix(.15,1.0,u_glowFar);
  float w4=exp2(4.0*p)*mix(.06,1.3,u_glowFar);
  vec3 light=(texture(u_glow0,uv).rgb*w0+texture(u_glow1,uv).rgb*w1+
    texture(u_glow2,uv).rgb*w2+texture(u_glow3,uv).rgb*w3+texture(u_glow4,uv).rgb*w4)
    / (w0+w1+w2+w3+w4)*max(u_bloom,0.0)*2.0;
  if(u_glowTint) light=max(light.r,max(light.g,light.b))*pow(u_glowColor,vec3(2.2));
  // Soft response instead of clipping the entire source to white.
  vec3 halo=pow(1.0-exp(-max(light,vec3(0.0))),vec3(1.0/2.2));
  vec3 base=clamp(c.rgb*c.a,0.0,1.0);
  vec3 result=base+halo*(1.0-base);
  float a=c.a+(1.0-c.a)*max(halo.r,max(halo.g,halo.b));
  return vec4(result/max(a,1.e-6),a);
}

vec3 sharpenAt(vec2 uv){
  vec2 texel = 1.0 / u_res;
  vec3 c = sampleSrc(uv).rgb;
  vec3 b = sampleSrc(uv + vec2( texel.x, 0.0)).rgb
         + sampleSrc(uv + vec2(-texel.x, 0.0)).rgb
         + sampleSrc(uv + vec2(0.0,  texel.y)).rgb
         + sampleSrc(uv + vec2(0.0, -texel.y)).rgb;
  b *= 0.25;
  return clamp(c + (c - b) * max(u_sharpen, 0.0), 0.0, 1.0);
}

vec4 edgeAt(vec2 uv){
  vec2 t = (1.0 / u_res) * max(u_edgeThickness, 0.1);
  float gx = -luma(sampleSrc(uv + vec2(-t.x, -t.y)).rgb)
           - 2.0 * luma(sampleSrc(uv + vec2(-t.x, 0.0)).rgb)
           - luma(sampleSrc(uv + vec2(-t.x, t.y)).rgb)
           + luma(sampleSrc(uv + vec2( t.x, -t.y)).rgb)
           + 2.0 * luma(sampleSrc(uv + vec2( t.x, 0.0)).rgb)
           + luma(sampleSrc(uv + vec2( t.x, t.y)).rgb);
  float gy = -luma(sampleSrc(uv + vec2(-t.x, -t.y)).rgb)
           - 2.0 * luma(sampleSrc(uv + vec2(0.0, -t.y)).rgb)
           - luma(sampleSrc(uv + vec2( t.x, -t.y)).rgb)
           + luma(sampleSrc(uv + vec2(-t.x,  t.y)).rgb)
           + 2.0 * luma(sampleSrc(uv + vec2(0.0,  t.y)).rgb)
           + luma(sampleSrc(uv + vec2( t.x,  t.y)).rgb);
  float e = clamp(sqrt(gx * gx + gy * gy) * 1.6, 0.0, 1.0);
  vec4 base = sampleSrc(uv);
  return vec4(mix(base.rgb, u_edgeColor, e), base.a);
}

vec3 toonify(vec3 c){
  float l = luma(c);
  float steps = mix(max(u_toonDark, 1.0), max(u_toonLight, 1.0), smoothstep(0.0, 1.0, l));
  steps = max(floor(steps + 0.5), 1.0);
  return floor(c * steps + 0.5) / steps;
}

vec3 threeColor(vec3 c){
  float l = luma(c);
  vec3 g = (l < 0.5)
    ? mix(u_colShadow, u_colMid, smoothstep(0.0, 0.5, l))
    : mix(u_colMid, u_colHigh, smoothstep(0.5, 1.0, l));
  return g;
}

void main(){
  vec2 uv = warpUV(vUv);
  vec4 c = sampleSrc(uv);

  if (u_blurOn)    c.rgb = blurAt(uv);

  if (u_sharpenOn) c.rgb = sharpenAt(uv);
  if (u_bloomOn && u_bloom > 0.0) c = naturalGlow(c,uv);
  if (u_edgeOn)    c = edgeAt(uv);
  if (u_toonOn)    c.rgb = toonify(c.rgb);
  if (u_colorOn)   c.rgb = threeColor(c.rgb);

  /* 转法线：把亮度当高度场做中心差分 → 切线空间法线（RGB 编码，B=朝上）。
     OpenGL +Y 约定（G 通道上亮下暗）；引擎用 DirectX 管线的话开「反转 Y」。
     alpha 置 1——法线是数据图，不是透明素材。 */
  if (u_normalOn){
    vec2 nx = u_normalRadius / u_res;
    float hl = luma(sampleSrc(uv + vec2(-nx.x, 0.0)).rgb);
    float hr = luma(sampleSrc(uv + vec2( nx.x, 0.0)).rgb);
    float hd = luma(sampleSrc(uv + vec2(0.0, -nx.y)).rgb);
    float hu = luma(sampleSrc(uv + vec2(0.0,  nx.y)).rgb);
    vec3 n = normalize(vec3(-(hr - hl) * u_normalStrength,
                            (u_normalFlipY ? (hd - hu) : (hu - hd)) * u_normalStrength,
                            1.0));
    c = vec4(n * 0.5 + 0.5, 1.0);
  }

  /* 边缘压暗（2026-10-12 由径向暗角改为四边线性压暗）：
     每条勾选的边各自做「从边往里」的平滑衰减，保留率相乘让交汇处自然融合；
     范围 = 过渡带宽（占该边方向的比例，×0.5），强度 = 边缘处的压暗程度。
     ★ vUv.y=0 是屏幕底部（GL 裁剪空间），上边 = 1-vUv.y，别写反。 */
  if (u_vigOn){
    float w = clamp(u_vigSize, 0.001, 2.0) * 0.5;
    float keep = 1.0;
    if (u_vigTop)    keep *= smoothstep(0.0, w, 1.0 - vUv.y);
    if (u_vigBottom) keep *= smoothstep(0.0, w, vUv.y);
    if (u_vigLeft)   keep *= smoothstep(0.0, w, vUv.x);
    if (u_vigRight)  keep *= smoothstep(0.0, w, 1.0 - vUv.x);
    float m = clamp((1.0 - keep) * u_vigStrength, 0.0, 1.0);
    c.rgb = mix(c.rgb, u_vigColor, m);
  }
  if (u_scanOn){
    float y = vUv.y * max(u_scanDensity, 1.0) + u_time * u_scanSpeed;
    float s = 0.5 + 0.5 * sin(y * TAU);
    c.rgb = mix(c.rgb, u_scanColor, (1.0 - s) * clamp(u_scanStrength, 0.0, 1.0));
  }
  if (u_maskOn){
    // Original circular mask: preserve both RGB and alpha attenuation.
    // Radius controls its outer boundary; transition width feathers inward.
    float radius = max(u_maskRadius, 0.0);
    float inner = max(0.0, radius - max(u_maskSoftness, 0.0));
    float distance = length(vUv - 0.5) * 1.41421356;
    float m = radius <= 0.0 ? 0.0 :
      (radius - inner > 1.0e-6 ? 1.0 - smoothstep(inner, radius, distance) : 1.0 - step(radius, distance));
    c.rgb *= m;
    c.a *= m;
  }
  /* 去黑底（UnMult 语义，参考 AE 同名插件的公开算法）：
     黑底预乘素材 → alpha := max(R,G,B)，RGB 反除 alpha（反预乘，恢复直通色）。
     ★ 关键性质：合成回黑底 = rgb'×a = 原像素 ⇒ 黑底显示模式下开关逐像素一致；
       黑白过渡处 alpha 与亮度同形，过渡自然不发灰；亮部不再被压暗。
     min(c.a, key)：对不透明黑底图取 key；对本来就有透明的层只降不升，不破坏既有透明度。 */
  if (u_unblackOn){
    float key = max(c.r, max(c.g, c.b));
    c.rgb = clamp(c.rgb / max(key, 1.0e-4), 0.0, 1.0);
    c.a = min(c.a, key);
  }
  /* 黑底：把结果合成到不透明黑上 */
  if (u_blackBg){
    c.rgb *= c.a;
    c.a = 1.0;
  }
  fragColor = c;
}
`,x=[{key:`blur`,label:`高斯模糊`,params:[{id:`strength`,label:`强度`,min:0,max:200,step:1,def:4}]},{key:`bloom`,label:`泛光bloom`,params:[{id:`strength`,label:`发光强度`,min:0,max:5,step:.1,def:.6},{id:`radius`,label:`扩散范围`,min:1,max:100,step:1,def:35},{id:`threshold`,label:`亮部阈值`,min:0,max:1,step:.01,def:.55},{id:`softness`,label:`过渡柔和度`,min:0,max:1,step:.01,def:.5},{id:`far`,label:`远光比例`,min:0,max:1,step:.01,def:.65},{id:`falloff`,label:`衰减速度`,min:.5,max:3,step:.05,def:1.5},{id:`tint`,label:`自定义光色`,type:`check`,def:!1},{id:`color`,label:`光晕颜色`,type:`color`,def:`#8090ff`}]},{key:`sharpen`,label:`锐化`,params:[{id:`strength`,label:`强度`,min:0,max:10,step:.1,def:1.5}]},{key:`pixelation`,label:`像素化`,params:[{id:`size`,label:`方块尺寸`,min:1,max:200,step:1,def:8}]},{key:`chromaticAberration`,label:`色差 RGB 偏移`,params:[{id:`strength`,label:`强度`,min:0,max:.1,step:.001,def:.004},{id:`direction`,label:`偏移方向`,type:`select`,def:`h`,options:[[`h`,`水平`],[`v`,`垂直`],[`r`,`径向`]]}]},{key:`vignette`,label:`边缘压暗`,params:[{id:`strength`,label:`强度`,min:0,max:2,step:.01,def:.6},{id:`size`,label:`范围`,min:0,max:2,step:.01,def:1},{id:`edgeTop`,label:`上边`,type:`check`,def:!0},{id:`edgeBottom`,label:`下边`,type:`check`,def:!0},{id:`edgeLeft`,label:`左边`,type:`check`,def:!0},{id:`edgeRight`,label:`右边`,type:`check`,def:!0},{id:`color`,label:`颜色`,type:`color`,def:`#000000`}]},{key:`scanline`,label:`扫描线`,params:[{id:`density`,label:`密度`,min:10,max:500,step:1,def:120},{id:`speed`,label:`速度`,min:0,max:10,step:.1,def:1},{id:`strength`,label:`强度`,min:0,max:1,step:.01,def:.25},{id:`color`,label:`颜色`,type:`color`,def:`#000000`}]},{key:`kaleidoscope`,label:`万花筒`,params:[{id:`segments`,label:`分割数`,min:2,max:24,step:1,def:6},{id:`rotation`,label:`旋转`,min:-3.14,max:3.14,step:.01,def:0}]},{key:`mirrorTile`,label:`镜像平铺`,params:[{id:`mirrorX`,label:`X 轴镜像`,type:`check`,def:!1},{id:`mirrorY`,label:`Y 轴镜像`,type:`check`,def:!1}]},{key:`swirl`,label:`漩涡`,params:[{id:`strength`,label:`强度`,min:-10,max:10,step:.1,def:3},{id:`radius`,label:`影响半径`,min:.1,max:2,step:.1,def:.7}]},{key:`edgeDetection`,label:`边缘检测`,params:[{id:`thickness`,label:`线宽`,min:.1,max:5,step:.1,def:1},{id:`color`,label:`颜色`,type:`color`,def:`#ffffff`}]},{key:`toon`,label:`阶调化`,params:[{id:`toonDark`,label:`暗部阶数`,min:1,max:16,step:1,def:4},{id:`toonLight`,label:`亮部阶数`,min:1,max:16,step:1,def:4}]},{key:`color`,label:`三色映射`,params:[{id:`colorShadow`,label:`暗部`,type:`color`,def:`#000000`},{id:`colorMidtone`,label:`中间调`,type:`color`,def:`#808080`},{id:`colorHighlight`,label:`亮部`,type:`color`,def:`#ffffff`}]},{key:`vignetteMask`,label:`径向遮罩`,params:[{id:`radius`,label:`遮罩范围`,min:0,max:2,step:.01,def:.72},{id:`softness`,label:`过渡宽度`,min:0,max:1,step:.01,def:.42}]},{key:`unblack`,label:`去黑底`,params:[]},{key:`normalMap`,label:`转法线`,params:[{id:`strength`,label:`强度`,min:.1,max:10,step:.1,def:2},{id:`radius`,label:`采样步长（px）`,min:1,max:8,step:1,def:1},{id:`flipY`,label:`反转 Y（DirectX 管线）`,type:`check`,def:!1}]}];function S(){let e={};for(let t of x){e[t.key+`Enabled`]=!1;for(let n of t.params)e[t.key+`.`+n.id]=n.def}return e}(()=>{let e=(e,t,n,r)=>{e[t]=[n,r]},t={};return e(t,`blurStrength`,`blur`,`strength`),e(t,`bloomStrength`,`bloom`,`strength`),e(t,`sharpenStrength`,`sharpen`,`strength`),e(t,`pixelSize`,`pixelation`,`size`),e(t,`chromaticAberration`,`chromaticAberration`,`strength`),e(t,`chromaticAberrationStrength`,`chromaticAberration`,`strength`),e(t,`vignetteStrength`,`vignette`,`strength`),e(t,`vignetteSize`,`vignette`,`size`),e(t,`vignetteColor`,`vignette`,`color`),e(t,`vignetteEdgeTop`,`vignette`,`edgeTop`),e(t,`vignetteEdgeBottom`,`vignette`,`edgeBottom`),e(t,`vignetteEdgeLeft`,`vignette`,`edgeLeft`),e(t,`vignetteEdgeRight`,`vignette`,`edgeRight`),e(t,`chromaticAberrationDirection`,`chromaticAberration`,`direction`),e(t,`scanlineDensity`,`scanline`,`density`),e(t,`scanlineSpeed`,`scanline`,`speed`),e(t,`scanlineStrength`,`scanline`,`strength`),e(t,`scanlineColor`,`scanline`,`color`),e(t,`kaleidoSegments`,`kaleidoscope`,`segments`),e(t,`kaleidoRotation`,`kaleidoscope`,`rotation`),e(t,`mirrorTileX`,`mirrorTile`,`mirrorX`),e(t,`mirrorTileY`,`mirrorTile`,`mirrorY`),e(t,`swirlStrength`,`swirl`,`strength`),e(t,`swirlRadius`,`swirl`,`radius`),e(t,`edgeThickness`,`edgeDetection`,`thickness`),e(t,`edgeColor`,`edgeDetection`,`color`),e(t,`toonDark`,`toon`,`toonDark`),e(t,`toonLight`,`toon`,`toonLight`),e(t,`colorShadow`,`color`,`colorShadow`),e(t,`colorMidtone`,`color`,`colorMidtone`),e(t,`colorHighlight`,`color`,`colorHighlight`),e(t,`normalStrength`,`normalMap`,`strength`),e(t,`normalRadius`,`normalMap`,`radius`),e(t,`normalFlipY`,`normalMap`,`flipY`),t})();var C=`#version 300 es
precision highp float;
in vec2 vUv;
uniform sampler2D u_src;
uniform vec2 u_step;
uniform bool u_extract;
uniform bool u_wrap;
uniform float u_threshold;
uniform float u_softness;
out vec4 fragColor;
vec4 tap(vec2 uv){
  if(u_wrap) return texture(u_src,fract(uv));
  if(any(lessThan(uv,vec2(0.0)))||any(greaterThan(uv,vec2(1.0)))) return vec4(0.0);
  return texture(u_src,uv);
}
vec3 lightAt(vec2 uv){
  vec4 c=tap(uv);
  float b=max(c.r,max(c.g,c.b));
  float k=max(u_softness*.5,.001);
  float gate=smoothstep(max(0.0,u_threshold-k),u_threshold+k,b);
  return pow(max(c.rgb,vec3(0.0)),vec3(2.2))*c.a*gate;
}
void main(){
  if(u_extract){
    vec3 c=(lightAt(vUv+u_step*vec2(-.5,-.5))+lightAt(vUv+u_step*vec2(.5,-.5))+
            lightAt(vUv+u_step*vec2(-.5,.5))+lightAt(vUv+u_step*vec2(.5,.5)))*.25;
    fragColor=vec4(c,1.0);return;
  }
  vec3 c=tap(vUv).rgb*.227027027;
  c+=(tap(vUv+u_step*1.3846153846).rgb+tap(vUv-u_step*1.3846153846).rgb)*.3162162162;
  c+=(tap(vUv+u_step*3.2307692308).rgb+tap(vUv-u_step*3.2307692308).rgb)*.0702702703;
  fragColor=vec4(c,1.0);
}`;function w(e,t,n,r,i){let a=Number(e[`bloom.`+t]??n);return Math.min(i,Math.max(r,Number.isFinite(a)?a:n))}var T=class{constructor(e,t){this.e=e,this.levels=[];let n=e.gl;this.prog=e._link(e._compile(n.VERTEX_SHADER,t,`泛光顶点`),e._compile(n.FRAGMENT_SHADER,C,`自然泛光`),`自然泛光`),this.u=e._locs(this.prog,[`u_src`,`u_step`,`u_extract`,`u_wrap`,`u_threshold`,`u_softness`]),this.float=!!n.getExtension(`EXT_color_buffer_float`)}clear(){let e=this.e.gl;for(let t of this.levels)for(let n of[t.a,t.b])e.deleteTexture(n.tex),e.deleteFramebuffer(n.fb);this.levels=[]}target(e,t){let n=this.e.gl,r=this.e._makeTarget(e,t);if(this.float&&(n.bindTexture(n.TEXTURE_2D,r.tex),n.texImage2D(n.TEXTURE_2D,0,n.RGBA16F,e,t,0,n.RGBA,n.HALF_FLOAT,null)),n.bindFramebuffer(n.FRAMEBUFFER,r.fb),n.checkFramebufferStatus(n.FRAMEBUFFER)!==n.FRAMEBUFFER_COMPLETE)throw Error(`自然泛光缓冲区不可用`);return r}render(e,t){let n=this.e,r=n.gl,i=t.postFx||{};if(!this.levels.length){let e=Math.min(.5,1024/Math.max(n.w,n.h));for(let t=0;t<5;t++){let r=Math.max(2,Math.ceil(n.w*e/2**t)),i=Math.max(2,Math.ceil(n.h*e/2**t));this.levels.push({w:r,h:i,a:this.target(r,i),b:this.target(r,i)})}}r.useProgram(this.prog),r.uniform1i(this.u.u_src,0);let a=(t.layers||[]).filter(e=>e.visible&&e.opacity>0);r.uniform1i(this.u.u_wrap,a.length>0&&a.every(e=>e.tileNoise===!0)),r.uniform1f(this.u.u_threshold,w(i,`threshold`,.55,0,1)),r.uniform1f(this.u.u_softness,w(i,`softness`,.5,0,1));let o=w(i,`radius`,35,1,100)/35,s=(e,t,i,a,o,s)=>{r.bindFramebuffer(r.FRAMEBUFFER,t.fb),r.viewport(0,0,i.w,i.h),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,e),r.uniform2f(this.u.u_step,a,o),r.uniform1i(this.u.u_extract,s),n._draw()};for(let t=0;t<this.levels.length;t++){let r=this.levels[t];t===0?s(e,r.a,r,1/n.w,1/n.h,!0):s(this.levels[t-1].b.tex,r.a,r,0,0,!1);let i=o*Math.min(r.w,r.h)/256*2**t;s(r.a.tex,r.b,r,i/r.w,0,!1),s(r.b.tex,r.a,r,0,i/r.h,!1),[r.a,r.b]=[r.b,r.a]}return this.levels.map(e=>e.b.tex)}};export{h as a,y as c,i as d,t as f,w as i,g as l,b as n,m as o,S as r,v as s,T as t,c as u};