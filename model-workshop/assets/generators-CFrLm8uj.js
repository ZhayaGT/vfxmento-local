import{t as e}from"./preload-helper-CJFEDCxq.js";import{G as t,J as n,K as r,U as i,Y as a,q as o}from"./slash-FP9Fq8WB.js";var s={id:`AdvancedLightning`,name:`高级闪电`,zh:`高级闪电`,cat:`other`,desc:`从上往下的细亮主干；可拖动起点、终点和途经点，多级分叉与末端衰减`,params:[n(`turbulence`,`湍流幅度`,0,1,.65),n(`detail`,`细节密度`,.5,12,4,.1),n(`core`,`核心粗细`,.15,4,1.1,.05),n(`branches`,`分叉数量`,0,12,7,1),n(`spread`,`分叉散开`,0,1,.65),n(`decay`,`末端衰减`,0,1,.65),n(`glow`,`辉光强度`,0,1,.12),n(`evolution`,`演化速度`,0,3,.7,.05)],body:`
    // Use local coordinates so rotation, scaling and polar transforms remain
    // consistent with every other generator. Endpoints stay pinned in time.
    vec2 pathPoint = P / (u_res / min(u_res.x, u_res.y));
    float combined = 0.0;
    for(int segment = 0; segment < 7; segment++) {
    if(segment >= u_lightningCount - 1) break;
    vec2 a = u_lightningPoints[segment];
    vec2 b = u_lightningPoints[segment + 1];
    a = vec2(a.x - 0.5, 0.5 - a.y);
    b = vec2(b.x - 0.5, 0.5 - b.y);
    vec2 delta = b - a;
    float segmentLength = length(delta);
    if(segmentLength < 0.0001) continue;
    vec2 axis = delta / segmentLength;
    float along = dot(pathPoint - a, axis);
    float localT = clamp(along / segmentLength, 0.0, 1.0);
    float x = 0.035 + localT * 0.93;
    float y = dot(pathPoint - a, vec2(-axis.y, axis.x));
    float cap = max(max(-along, along - segmentLength), 0.0);
    float seed = u_seed * 0.137 + 19.31 + float(segment) * 37.17;
    float tm = u_time * p7;
    float freq = max(p1, 0.5);
    float trunk = 0.0;
    float amp = p0 * 0.6 * min(segmentLength, 1.0);
    for (int octave = 0; octave < 6; octave++) {
      float f = freq * exp2(float(octave));
      float n = vnoise(vec2(x * f + seed, seed + tm * 0.8 + float(octave) * 17.0));
      trunk += (n - 0.5) * amp;
      amp *= 0.56;
    }
    float envelope = smoothstep(0.035, 0.18, x) * (1.0 - smoothstep(0.82, 0.965, x));
    trunk *= envelope;
    float field = y - trunk;
    // Convert the vertical field to local perpendicular distance. Derivatives
    // also make a subpixel core stable in thumbnails and high-res PNG exports.
    float pixel = max(length(vec2(dFdx(y), dFdy(y))), 0.00001);
    float slope = max(length(vec2(dFdx(field), dFdy(field))) / pixel, 1.0);
    float dist = length(vec2(field / slope, cap));
    float radius = p2 * 0.0022;
    float tip = mix(1.0, 0.3 + 0.7 * pow(max(1.0 - x, 0.0), 0.45), p5);
    float w = radius * tip;
    float aa = pixel * 0.65;
    float value = (1.0 - smoothstep(max(w - aa, 0.0), w + aa, dist)) * min(w / aa, 1.0);
    value += p6 * 0.24 * exp(-dist / max(radius * 7.0, 0.0001));
    // Round caps remain visible at the exact control points, including corners.
    // Each fork shares the trunk at its root, then progressively diverges.
    // Alternating sides and seeded lengths avoid a regular comb silhouette.
    for (int i = 0; i < 12; i++) {
      if (float(i) >= p3) break;
      float id = float(i) + 1.0;
      float h = h11(seed + id * 31.73);
      float start = 0.09 + h11(seed + id * 13.91) * 0.59;
      float len = min(0.13 + h * 0.43, 0.95 - start);
      float t = (x - start) / len;
      float q = clamp(t, 0.0, 1.0);
      float side = mod(id, 2.0) * 2.0 - 1.0;
      float noise = (vnoise(vec2(x * freq * 3.0 + id * 9.0, seed + tm)) - 0.5)
                  + (vnoise(vec2(x * freq * 11.0, seed + id * 7.0 + tm)) - 0.5) * 0.3;
      float divergence = side * p4 * (0.12 + h * 0.34) * q;
      float offset = (divergence + noise * p0 * 0.32 * smoothstep(0.0, 0.22, q)) * min(segmentLength, 1.0);
      float branchField = y - trunk * (1.0 - q * 0.65) - offset;
      float branchSlope = max(length(vec2(dFdx(branchField), dFdy(branchField))) / pixel, 1.0);
      float bd = length(vec2(branchField / branchSlope, cap));
      float fade = pow(max(1.0 - q, 0.0), mix(0.3, 1.6, p5));
      float bw = radius * (0.55 + h * 0.25) * mix(1.0, 0.12, q);
      float mask = step(0.0, t) * (1.0 - step(1.0, t));
      float branch = (1.0 - smoothstep(max(bw - aa, 0.0), bw + aa, bd)) * min(bw / aa, 1.0);
      branch += p6 * 0.12 * exp(-bd / max(radius * 4.0, 0.0001));
      value = max(value, branch * fade * mask * 0.8);
      // A finer secondary fork grows from this branch, with the exact same root.
      float r = clamp((q - 0.43) / 0.57, 0.0, 1.0);
      float twigField = branchField + side * p4 * (0.06 + h * 0.13) * r;
      float twigSlope = max(length(vec2(dFdx(twigField), dFdy(twigField))) / pixel, 1.0);
      float td = length(vec2(twigField / twigSlope, cap));
      float tw = bw * 0.48;
      float twig = (1.0 - smoothstep(max(tw - aa, 0.0), tw + aa, td)) * min(tw / aa, 1.0);
      value = max(value, twig * fade * mask * step(0.43, q) * 0.42);
    }
    combined = max(combined, value);
    }
    return SOLID(sqrt(clamp(combined, 0.0, 1.0)));`},c=new Float64Array(8193);for(let e=0;e<c.length;e++){let t=e/1024-4,n=1/(1+.3275911*Math.abs(t)/Math.SQRT2),r=1-((((1.061405429*n-1.453152027)*n+1.421413741)*n-.284496736)*n+.254829592)*n*Math.exp(-t*t/2),i=.5*(1+Math.sign(t)*r);c[e]=t*i+Math.exp(-t*t/2)/Math.sqrt(2*Math.PI)}function l(e){let t=(e+4)*1024;if(t<=0)return 0;if(t>=8192)return e;let n=t|0;return c[n]+(c[n+1]-c[n])*(t-n)}function u(e,t,n,{filter:r=.55,taper:i=0,seamless:a=!1}={}){let o=new Float32Array(t*n),s=t/1024,c=Number.isFinite(r)?Math.max(.05,r):.55;for(let r of e){let e=r.pts.length-1,u=r.width*s,d=Math.min(1,Math.max(0,r.alpha));if(!(e<1||!(u>0)||!Number.isFinite(u)||!(d>0)))for(let s=0;s<t;s++){let f=(s+.5)/t,p=f*e,m=Math.min(e-1,p|0),h=r.pts[m][1]*n,g=r.pts[m+1][1]*n,_=h+(g-h)*(p-m),v=(g-h)*e/t;if(!Number.isFinite(_)||!Number.isFinite(v))continue;let y=Math.hypot(1,v),b=u*y*.5,x=c*y,S=b+x*4+.5,C=Math.max(0,Math.ceil(_-S-.5)),w=Math.min(n-1,Math.floor(_+S-.5)),T=a||!(i>0)?1:Math.min(1,f/i,(1-f)/i);for(let e=C;e<=w;e++){let n=e+.5-_,r=x*(l((n+.5+b)/x)-l((n-.5+b)/x)-l((n+.5-b)/x)+l((n-.5-b)/x));o[e*t+s]+=d*T*Math.max(0,r)}}}return o}var d=[s,{id:`SparkBurst`,name:`SparkBurst`,cat:`other`,desc:`向外飞散的火花，做打击与爆破`,params:[n(`count`,`火花数`,5,100,30,1),n(`speed`,`速度`,.1,5,1,.1),n(`len`,`火花长度`,.01,.5,.1),n(`width`,`火花粗细`,.001,.05,.01,.001)],orig:309,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSparkBurst(T), 0.0, 1.0));`},{id:`VoronoiNoise`,name:`VoronoiNoise`,cat:`other`,desc:`元胞距离场噪波，做鹅卵石与泡泡`,params:[n(`scale`,`尺度`,.5,50,6,.5),n(`jitter`,`随机性`,0,1,1),n(`power`,`对比度`,.1,5,1,.1)],orig:240,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：元胞格点按整周期卷绕（真·无缝无重影），由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeVoronoiNoise(T), 0.0, 1.0));`},{id:`Cell`,name:`Cell`,cat:`other`,desc:`每个元胞中心亮起的细胞球`,params:[n(`intensity`,`亮度`,0,2,1),n(`size`,`尺寸`,.5,40,5,.5),n(`power`,`衰减力`,.1,10,1,.1)],orig:244,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：元胞格点按整周期卷绕（真·无缝无重影），由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCell(T), 0.0, 1.0));`},{id:`Lightning`,name:`Lightning`,cat:`other`,desc:`竖向主雷电 + 分叉，做雷击与电弧`,params:[n(`intensity`,`亮度`,0,2,1),n(`frequency`,`波折度`,.5,20,3,.5),n(`width`,`粗细`,.1,5,1,.1)],orig:245,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeLightning(T), 0.0, 1.0));`},{id:`Kaleido`,name:`Kaleido`,cat:`other`,desc:`镜像折叠加噪声的万花筒底纹`,params:[n(`sides`,`分割数`,3,20,6,1),n(`scale`,`尺度`,.5,5,1,.1),n(`speed`,`速度`,0,2,.5,.1)],orig:289,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeKaleido(T), 0.0, 1.0));`},{id:`SymmetricNoise`,name:`SymmetricNoise`,cat:`other`,desc:`按对称轴镜像的噪声，做法阵与纹章`,params:[n(`scale`,`尺度`,.5,20,3,.5),n(`axes`,`对称轴数`,1,8,4,1),n(`speed`,`速度`,0,5,1,.1)],orig:282,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSymmetricNoise(T), 0.0, 1.0));`},{id:`ImageLayer`,name:`自定义图片`,cat:`other`,desc:`导入本地图片当图层：可混合叠加、加后处理、随文档保存分享`,params:[r(`fitMode`,`适配`,[`拉伸填满`,`等比包含（留边）`,`等比覆盖（裁切）`],0),o(`image`,`图片`)],body:`
    /* 未上传图片：淡棋盘格占位（缩略图与空态都能看出来「这里是张图片层」） */
    if (u_dotImageOn < 0.5){
      vec2 g = floor(T * 8.0);
      float ck = mod(g.x + g.y, 2.0);
      return SOLID(0.12 + 0.10 * ck);
    }
    /* T - 0.5 以画布短边为单位：先除以图片实际显示的宽高，
       再移回 [0,1]。直接使用 T 会让横图/竖图重复采样并偏移半张图。 */
    vec2 canvasSpan = u_res / max(min(u_res.x, u_res.y), 1.0);
    vec2 displaySpan = canvasSpan;            /* 拉伸填满：整图覆盖整个画布 */
    if (p0 > 0.5){
      vec2 imageSpan = vec2(max(u_dotImgAspect, 0.01), 1.0);
      vec2 fitScale = canvasSpan / imageSpan;
      float fit = (p0 < 1.5) ? min(fitScale.x, fitScale.y) : max(fitScale.x, fitScale.y);
      displaySpan = imageSpan * fit;          /* 包含留边 / 覆盖裁切均保持原比例 */
    }
    vec2 uv = (T - 0.5) / max(displaySpan, vec2(1e-4)) + 0.5;
    if (p0 > 0.5 && p0 < 1.5 && (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0)) return vec4(0.0);
    vec4 img = texture(u_dotTex, uv);
    return vec4(img.rgb, img.a);`}],f=Math.PI*2;function p(e,t,n){let r=Math.imul(e,374761393)^Math.imul(t,668265263)^Math.imul(n,1274126177);return r=Math.imul(r^r>>>13,1274126177),((r^r>>>16)>>>0)/4294967295*2-1}function m(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=e-r,o=t-i;a=a*a*(3-2*a),o=o*o*(3-2*o);let s=p(r,i,n),c=p(r+1,i,n),l=p(r,i+1,n),u=p(r+1,i+1,n);return(s+(c-s)*a)*(1-o)+(l+(u-l)*a)*o}function h(e){return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function g(e,t,n,r,i,a,o=0){if(e-=o/100,a){let a=e*f;return m(Math.cos(a)*n/f+11+i*.35,Math.sin(a)*n/f+t,r)}return m(e*n+i*.35,t,r)}function _(e,t){let n=[],r=Math.max(1,Math.min(12,Math.round(t.membraneLayers))),i=t.seamless?Math.round(t.waves):t.waves,a=1,o=0;for(let s=0;s<r;s++){let c=[],l=t.seed+s*101,u=s*1.73;for(let n=0;n<e;n++){let d=e===1?0:n/(e-1),p=d*f*i+t.phase+u,m=d+.055*g(d,2,t.frequency*.55,l+151,t.phase,t.seamless,t.noiseOffset??0),h=(e,n,r)=>g(m,n,e,l+r,t.phase,t.seamless,t.noiseOffset??0),_=.5+t.amplitude*(Math.sin(p)*.65+h(t.frequency*.65,1,11)*.65)+(s-(r-1)/2)*.012,v=Math.max(.003,t.width*(.31+.08*Math.sin(p+1.3)+.24*h(t.frequency*.8,5,43))*(1-s/r*.28)),y=_-v+t.noise*.66*h(t.frequency,3,31)+t.detail*h(t.frequency*3,8,37),b=_+v+t.noise*.66*h(t.frequency,7,71)+t.detail*h(t.frequency*3,2,89);if(b-y<.008){let e=(y+b)*.5;y=e-.004,b=e+.004}let x=.5+.31*Math.sin(p*.5+u)+.12*h(t.frequency*.7,4,97),S=t.seamless?.5+.31*Math.sin(p+u)+.12*h(t.frequency*.7,4,97):x,C=y+(b-y)*Math.max(.08,Math.min(.92,S)),w=.22+.78*(.5+.5*h(t.frequency*.9,3,137))**.7,T=.65+1.6*(.5+.5*h(t.frequency*1.3,2,173));c.push({top:y,bottom:b,fold:C,light:w,edgeScale:T,fade:t.seamless||t.taper===0?1:Math.min(1,d/t.taper,(1-d)/t.taper)}),a=Math.min(a,y),o=Math.max(o,b)}t.seamless&&e>1&&(c[e-1]={...c[0]}),n.push(c)}if(a<.06||o>.94){let e=.88/(o-a),t=(a+o)/2;for(let r of n)for(let n of r)n.top=.5+(n.top-t)*e,n.bottom=.5+(n.bottom-t)*e,n.fold=.5+(n.fold-t)*e}return n}function v(e,t,n,r=`color`){let i=_(e,n),a=new Uint8ClampedArray(e*t*4),o=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),s=r===`color`?o(n.color):[1,1,1],c=r===`color`?o(n.edgeColor):[1,1,1],l=Math.max(.35/t,n.edgeWidth*e/1024/t),u=l*3.5,d=s.map((e,t)=>(e+c[t])*.5),f=e=>Math.exp(-.5*e*e),p=e=>(e=Math.max(0,Math.min(1,e)),e*e*(3-2*e));for(let r=0;r<e;r++){let o=1,m=0;for(let e of i)o=Math.min(o,e[r].top),m=Math.max(m,e[r].bottom);let h=Math.max(0,Math.floor((o-u*4)*t)),g=Math.min(t-1,Math.ceil((m+u*4)*t));for(let o=h;o<=g;o++){let m=(o+.5)/t,h=0,g=0,_=0,v=0;for(let e=0;e<i.length;e++){let t=i[e][r],a=l*t.edgeScale,o=t.bottom-t.top,y=p(Math.min(m-t.top,t.bottom-m)/Math.max(l*2,1e-4)),b=.76**e*t.fade*n.brightness,x=n.edgeBrightness*t.light*(.65*f((m-t.top)/a)+.07*f((m-t.top)/u)),S=n.edgeBrightness*t.light*(.65*f((m-t.bottom)/a)+.07*f((m-t.bottom)/u)),C=n.foldBrightness*t.light*y*(.55*f((m-t.fold)/(l*.8))+.035*f((m-t.fold)/u)),w=n.interiorOpacity*y*(.65+.35*Math.sin((m-t.top)/o*Math.PI)),T=n.edgeBrightness*t.light*.17*y*f((m-t.top-a*2.4)/(a*1.8)),E=n.edgeBrightness*t.light*.11*y*f((m-t.bottom+a*3.2)/(a*2.2)),D=(x+S+C+w+T+E)*b;h+=D,g+=((x+E)*c[0]+(S+C+T)*s[0]+w*d[0])*b,_+=((x+E)*c[1]+(S+C+T)*s[1]+w*d[1])*b,v+=((x+E)*c[2]+(S+C+T)*s[2]+w*d[2])*b}if(h>0){let t=(o*e+r)*4;a[t]=255*g/h,a[t+1]=255*_/h,a[t+2]=255*v/h,a[t+3]=255*(1-Math.exp(-h))}}}return a}function y(e,t){let n=Math.max(1,Math.min(12,Math.round(t.membraneLayers))),r=Math.max(2,Math.ceil(t.particles/n)),i=[],a=t.seamless?Math.round(t.waves):t.waves,o=1,s=0;for(let c=0;c<n;c++){let n=[],l=t.seed+c*149,u=h(l)()*f+c*1.3;for(let i=0;i<e;i++){let d=e===1?0:i/(e-1),p=(d+.08*g(d,6,t.frequency*.8,l+83,t.phase,t.seamless,t.noiseOffset??0))*f*a+t.phase+u,m=(e,n,r)=>g(d,n,e,l+r,t.phase,t.seamless,t.noiseOffset??0),h=.5+t.amplitude*.82**c*Math.sin(p)+t.noise*.5*m(t.frequency,3,19),_=t.width*(c===0?1.1:.7*.88**c)*(1+.3*m(t.frequency*.8,2,31)),v=p+t.sheetTwist*1.6*m(t.frequency*.6,4,43)+u,y=.48*Math.cos(v),b=t.sheetTwist*(.22+.14*m(t.frequency,7,59)),x=u+.55*Math.sin(p)+t.noise*2*m(t.frequency,8,79),S=new Float64Array((r+1)*2);for(let e=0;e<=r;e++){let n=e/r*2-1,i=Math.PI*n+x,a=h+_*(n*y+b*Math.sin(i))+t.detail*.5*Math.sin(n*9+p*2),c=_*(n*.55+t.sheetTwist*.22*Math.cos(i));S[e*2]=a,S[e*2+1]=c,o=Math.min(o,a),s=Math.max(s,a)}n.push({pts:S,fade:t.seamless||t.taper===0?1:Math.min(1,d/t.taper,(1-d)/t.taper),light:.65+.35*(.5+.5*m(t.frequency,5,97))})}t.seamless&&e>1&&(n[e-1]=n[0]),i.push(n)}if(o<.055||s>.945){let n=.89/(s-o),r=(o+s)/2;for(let a of i)for(let i=0;i<a.length;i++){if(t.seamless&&i===e-1&&e>1)continue;let o=a[i].pts;for(let e=0;e<o.length;e+=2)o[e]=.5+(o[e]-r)*n,o[e+1]*=n}}return i}function b(e,t){let n=y(t+1,e),r=[];for(let i of n)for(let n=0;n<i[0].pts.length;n+=2)r.push({pts:i.map((e,r)=>[r/t,e.pts[n]]),alpha:e.lineOpacity*e.brightness,width:e.lineWidth});return r}function x(e,t){let n=h(e.seed),r=[],i=e.seamless?Math.round(e.waves):e.waves;for(let a=0;a<e.particles;a++){let o=n(),s=a%3==0?(o-.5)*2:o**3*.32-.12,c=n(),l=n(),u=[],d=0,p=0;for(let n=0;n<=t;n++){let r=n/t,a=r*f*i+e.phase,o=Math.sin(a+.5*Math.sin(a)),c=.12+.88*Math.sin(a+.65)**2,l=s*e.width*c+s*.045*Math.sin(a*2),m=g(r,s*1.3+4,e.frequency,e.seed,e.phase,e.seamless,e.noiseOffset??0),h=g(r,s*3+8,e.frequency*3,e.seed+31,e.phase,e.seamless,e.noiseOffset??0),_=.5-e.amplitude*o+l+e.noise*m+e.detail*h*(.2+.8*Math.abs(s));n===0?d=_:d+=_-p,p=_,u.push([r,d])}r.push({pts:u,alpha:(.028+.073*(1-Math.abs(s))**3)*(.55+l)*e.brightness,width:.32+c*.48})}let a=1,o=0;for(let e of r)for(let t of e.pts)a=Math.min(a,t[1]),o=Math.max(o,t[1]);if(a<.045||o>.955){let e=(a+o)/2,t=.91/(o-a);for(let n of r)for(let r of n.pts)r[1]=.5+(r[1]-e)*t}return r}function S(e,t,n=`color`){let r=e.getContext(`2d`),i=e.width,a=e.height,o=i/1024;r.clearRect(0,0,i,a);let s=document.createElement(`canvas`);s.width=i,s.height=a;let c=s.getContext(`2d`),l=Math.max(320,Math.round(i/2)),d=t.renderMode===`surface`?b(t,l):t.renderMode===`membrane`?[]:x(t,l),f=n===`color`?t.color:`#ffffff`;c.globalCompositeOperation=`lighter`,c.lineCap=`round`,c.lineJoin=`round`;let p=c.createLinearGradient(0,0,i,0),m=t.seamless?0:t.taper;if(m>0?(p.addColorStop(0,f+`00`),p.addColorStop(m,f),p.addColorStop(1-m,f),p.addColorStop(1,f+`00`)):(p.addColorStop(0,f),p.addColorStop(1,f)),c.strokeStyle=p,d.length&&(t.antialias??.55)>0){let e=u(d,i,a,{filter:t.antialias??.55,taper:m,seamless:t.seamless}),n=c.createImageData(i,a),r=[1,3,5].map(e=>parseInt(f.slice(e,e+2),16));for(let t=0;t<e.length;t++){let i=Math.min(1,e[t]);if(i<=0)continue;let a=t*4;n.data[a]=r[0],n.data[a+1]=r[1],n.data[a+2]=r[2],n.data[a+3]=i*255}c.putImageData(n,0,0)}else for(let e of d){c.globalAlpha=Math.min(1,e.alpha),c.lineWidth=e.width*o,c.beginPath();for(let t=0;t<e.pts.length;t++){let[n,r]=e.pts[t];t===0?c.moveTo(n*i,r*a):c.lineTo(n*i,r*a)}c.stroke()}if(t.renderMode===`membrane`){let e=c.createImageData(i,a);e.data.set(v(i,a,t,n)),c.putImageData(e,0,0)}t.softness>0&&(r.globalAlpha=Math.min(.7,t.softness*.48),r.filter=`blur(${(1.3+t.softness*2.3)*o}px)`,r.drawImage(s,0,0),r.filter=`none`,r.globalAlpha=1),r.drawImage(s,0,0);let h=(t.blur||0)*o;if(h>0){let n=t.seamless?Math.ceil(h*3):0,o=document.createElement(`canvas`);o.width=i+2*n,o.height=a;let s=o.getContext(`2d`);if(s.drawImage(e,n,0),n)for(let t=i;t<i+n;t+=i)s.drawImage(e,n-t,0),s.drawImage(e,n+t,0);r.clearRect(0,0,i,a),r.filter=`blur(${h}px)`,r.drawImage(o,-n,0),r.filter=`none`}if(n===`white`&&(r.globalCompositeOperation=`source-in`,r.fillStyle=`#fff`,r.fillRect(0,0,i,a),r.globalCompositeOperation=`source-over`),n===`mask`){let e=r.getImageData(0,0,i,a),t=e.data;for(let e=0;e<t.length;e+=4){let n=Math.round(.2126*t[e]+.7152*t[e+1]+.0722*t[e+2]);t[e]=t[e+1]=t[e+2]=n}r.putImageData(e,0,0),r.globalCompositeOperation=`destination-over`,r.fillStyle=`#000`,r.fillRect(0,0,i,a),r.globalCompositeOperation=`source-over`}if(t.seamless){let e=r.getImageData(0,0,1,a);r.putImageData(e,i-1,0)}}var C={amplitude:.27,waves:2.3,width:.3,particles:340,noise:.085,frequency:3.4,detail:.035,brightness:1.05,softness:.65,blur:0,taper:.13,color:`#e5edbc`,seed:2147,seamless:!1,phase:0,noiseOffset:0,outputWidth:1024,outputHeight:256,renderMode:`strands`,edgeBrightness:1.7,edgeWidth:1.4,interiorOpacity:.1,foldBrightness:.6,membraneLayers:3,edgeColor:`#94b6ed`,sheetTwist:1,sheetGrain:.12,sheetScatter:0,lineWidth:.45,lineOpacity:.12,antialias:.55},w={surface:{renderMode:`surface`,amplitude:.105,waves:1.65,width:.36,particles:420,noise:.14,frequency:4.8,detail:.008,brightness:1,softness:0,blur:0,taper:0,color:`#ffffff`,edgeColor:`#ffffff`,seed:8923,outputWidth:1024,outputHeight:256,edgeBrightness:0,edgeWidth:1,interiorOpacity:0,foldBrightness:0,membraneLayers:4,sheetTwist:1.35,sheetGrain:0,sheetScatter:0,lineWidth:.45,lineOpacity:.12},membrane:{renderMode:`membrane`,amplitude:.055,waves:1.2,width:.36,noise:.14,frequency:13.2,detail:.032,brightness:1.6,softness:.25,blur:0,taper:0,color:`#d5d49b`,seed:7391,outputWidth:2048,outputHeight:256,edgeBrightness:1.7,edgeWidth:.85,interiorOpacity:.13,foldBrightness:.45,membraneLayers:2},strands:{...C}};function T(e,t=0){let n=e.type===`TrailMembrane`?`membrane`:e.type===`TrailStrands`?`strands`:`surface`,r={...C,...w[n],...e.params,renderMode:n,seed:e.seed??8923,phase:t*(e.params?.speed??0),color:e.color||`#ffffff`,edgeColor:e.trailEdgeColor||`#94b6ed`};return r.seamless=!!r.seamless,r.particles=Math.max(1,Math.round(r.particles)),r.membraneLayers=Math.max(1,Math.min(12,Math.round(r.membraneLayers))),r}var E=[[`amplitude`,`波形振幅`,0,.42,.01],[`waves`,`波形数量`,0,6,.1],[`width`,`带宽`,.01,.65,.01],[`particles`,`轨迹数量`,1,900,1],[`membraneLayers`,`叠加层数`,1,12,1],[`lineWidth`,`基础线宽 px`,.1,3,.05],[`lineOpacity`,`线条不透明度`,0,1,.01],[`sheetTwist`,`扭转折叠`,0,2,.05],[`noise`,`Noise 强度`,0,.3,.005],[`frequency`,`Noise 频率`,.01,12,.1],[`detail`,`高频细节`,0,.15,.005],[`noiseOffset`,`Noise 扰动偏移 U %`,-100,100,.1],[`brightness`,`叠加亮度`,0,3,.05],[`softness`,`柔光`,0,1.5,.05],[`blur`,`高斯模糊 px`,0,12,.1],[`taper`,`两端淡出`,0,.5,.01],[`edgeBrightness`,`边缘亮度`,0,4,.05],[`edgeWidth`,`边缘宽度 px`,.2,8,.1],[`interiorOpacity`,`内部透明度`,0,1,.01],[`foldBrightness`,`折痕亮度`,0,3,.05]],D=[[`TrailSurface`,`折叠线条`,`surface`],[`TrailMembrane`,`折光薄膜`,`membrane`],[`TrailStrands`,`粒子细丝`,`strands`]].map(([e,r,i])=>{let a={...C,...w[i]};return{id:e,name:r,zh:r,cat:`particleTrail`,trail:!0,desc:`粒子拖尾 · `+r+`，连续 Noise 扰动，透明 PNG`,params:E.filter(([e])=>i===`membrane`?![`particles`,`lineWidth`,`lineOpacity`,`sheetTwist`].includes(e):![`edgeBrightness`,`edgeWidth`,`interiorOpacity`,`foldBrightness`].includes(e)&&(i===`surface`||![`membraneLayers`,`lineWidth`,`lineOpacity`,`sheetTwist`].includes(e))).map(([e,t,r,i,o])=>n(e,t,r,i,a[e],o)).concat([t(`seamless`,`U 方向二方连续`,!1),n(`speed`,`形态演变速度`,0,2,0,.01)],i===`membrane`?[]:[n(`antialias`,`抗摩尔纹`,0,1,.55,.05)]),body:`vec2 span=u_res/max(min(u_res.x,u_res.y),1.0);vec2 uv=(T-0.5)/span+0.5;if(any(lessThan(uv,vec2(0.0)))||any(greaterThan(uv,vec2(1.0))))return vec4(0.0);return texture(u_trailTex,uv);`}});w.surface,w.membrane,{...C},{...C};var O=[{id:`Glow`,name:`Glow`,cat:`radial`,desc:`中心亮核＋可调光晕，圆形方形衰减可调，可当遮罩用（原圆形/暗角/镜头光晕/太阳/日辉合并）`,params:[n(`radius`,`半径`,0,2,.5),n(`corePower`,`核心衰减力`,.1,10,1.6,.1),n(`coronaRange`,`光晕范围`,.5,20,3,.5),n(`coronaGlow`,`光晕强度`,0,2,.8,.05),n(`roundness`,`圆度`,0,1,1),n(`softness`,`柔边`,0,2,.2),r(`outMode`,`输出`,[`发光`,`遮罩`],0)],body:`
    float dc = length(P);
    float bx = max(abs(P.x), abs(P.y)) * 1.35;
    float d = mix(bx, dc, clamp(p4, 0.0, 1.0));
    float r = max(p0, 1.0e-4);
    if (floor(p6 + 0.5) > 0.5){
      /* 遮罩模式（原 Vignette）：内部平坦，边缘柔性过渡到 0 */
      float s = max(p5, 1.0e-4);
      float v = 1.0 - sstep(max(r - s, 0.0), r, d);
      return SOLID(v);
    }
    /* 发光模式（原 Circle / Sun / LensFlare / SolarGlow）：
       实心核（带柔边）× 径向衰减 + 大范围光晕 */
    float m = 1.0 - sstep(max(r * (1.0 - min(p5, 1.0)), 0.0), r, d);
    float core = m * pow(clamp(1.0 - d / r, 0.0, 1.0), max(p1, 0.05));
    float cw = max(p2 * 0.08, 1.0e-4);
    float corona = pow(clamp(1.0 - d / cw, 0.0, 1.0), 3.0) * p3;
    return GLOW(clamp(core + corona, 0.0, 1.0));
  `},{id:`Rings`,name:`Rings`,cat:`radial`,desc:`同心环纹统一模块（原波纹环/等距同心圆/水波/爆闪/脉冲五合一）：一组同心环按 1/环数 自动均分，波形可扰动，时间流速控制向外扩/向内缩`,params:[r(`wave`,`波形`,[`平环`,`正弦`,`噪声`],0),n(`count`,`环数`,1,20,1,1),n(`width`,`环宽`,.005,.5,.08,.005),n(`softness`,`柔边`,0,1,.1,.01),n(`radius`,`基础半径`,0,2,.5,.01),n(`speed`,`时间流速`,-3,3,0,.1),n(`waveFreq`,`波数`,1,30,6,1),n(`waveAmp`,`波幅`,0,.5,0,.005)],body:`
    float mode = floor(p0 + 0.5);
    float d = length(T - 0.5) * 2.0;
    float a = atan(T.y - 0.5, T.x - 0.5);
    /* 角向扰动（原 WaveRingSine/Noisy）：正弦或噪声，波数兼作噪声尺度
       ★ 2026-10-19：波幅默认 0 ⇒ 选「正弦/噪声」画面毫无变化（用户看不到波形开关生效）。
         波形 ≠ 平环时给一个最小振幅（0.12），选波形立刻可见；平环（默认）路径完全不变。 */
    float wave = 0.0;
    if (mode > 0.5){
      float n = max(p6, 0.01);
      float amp = max(p7, 0.12);
      wave = (mode < 1.5) ? sin(a * n) * amp
                          : psnoise(vec2(cos(a), sin(a)) * n + u_seed * 5.0) * amp * 3.0;
    }
    /* 环坐标：环按 1/环数 均分（原 Concentric 频率 / Pulse fract 同语义），
       时间流速 >0 向外扩、<0 向内缩、0 静止（原 Pulse/Ripple 的相位推进） */
    float q = (d - p4 - wave) * max(p1, 1.0) - u_time * p5;
    float tri = 1.0 - abs(fract(q + 0.5) - 0.5) * 2.0;   /* 峰值在环心 */
    float w = clamp(p2, 0.001, 0.5);
    float s = clamp(p3, 0.0, 1.0) * 0.5;
    float v = sstep(1.0 - w * 2.0 - s, 1.0 - w * 2.0 + s, tri);
    /* 基础半径以内不留镜像环（原 Pulse 从中心起振，这里允许整体外移） */
    v *= sstep(-0.5, 0.0, (d - p4 - wave) * max(p1, 1.0));
    return SOLID(clamp(v, 0.0, 1.0));
  `},{id:`Vignette`,name:`Vignette`,cat:`radial`,desc:`中心亮、四周压暗的暗角；圆形与方形衰减按「圆度」混合（原版真身公式）`,params:[n(`radius`,`半径`,.1,2,.8,.05),n(`softness`,`柔边`,0,2,.5,.05),n(`roundness`,`圆度`,0,1,1,.01)],orig:201,body:`/* ★ 原版真身公式：走 o_typeCircle 的 Vignette 分支（subMode=2）
     内部读 o_params[0..3] = radius / softness / power / roundness，
     圆度在「方形衰减 max(|x|,|y|)」与「圆形衰减 length」之间插值；
     radius＝亮区半径、softness＝边缘羽化宽度 */
    return SOLID(clamp(o_typeCircle(T, 2.0), 0.0, 1.0));`},{id:`Crescent`,name:`Crescent`,cat:`radial`,desc:`被咬掉一块的月牙，可转向并加辉光`,params:[n(`radius`,`半径`,.1,1,.4),n(`innerRadius`,`内圆半径`,.1,1,.35),n(`angle`,`缺角方向`,0,360,45,1),n(`softness`,`柔边`,0,.2,.01,.001),n(`glowPower`,`辉光强度`,0,10,0,.1),n(`ringWidth`,`环宽`,0,.1,0,.001)],orig:314,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCrescent(T, 0.0), 0.0, 1.0));`},{id:`MetaBalls`,name:`MetaBalls`,cat:`radial`,desc:`液态金属/水银球，球体互相融合`,params:[n(`count`,`个数`,1,16,3,1),n(`threshold`,`融合阈值`,.1,10,1,.1),n(`radius`,`球半径`,.05,1,.2)],orig:262,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeMetaBalls(T), 0.0, 1.0));`}],k=[{id:`Star`,name:`Star`,cat:`shape`,desc:`可控顶点数的星形，内外圆角与辉光可调`,params:[n(`points`,`顶点数`,3,20,5,1),n(`innerRadius`,`内半径`,.01,2,.3),n(`outerRadius`,`外半径`,.01,2,.8),n(`innerRoundness`,`内圆角`,0,.5,.02),n(`outerRoundness`,`外圆角`,0,.5,.05),n(`angle`,`角度`,-360,360,0,1),n(`glowPower`,`辉光强度`,0,10,0,.1),n(`outlineWidth`,`描边宽`,0,.2,0,.005)],orig:50,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeStar(T, 0.0), 0.0, 1.0));`},{id:`Polygon`,name:`Polygon`,cat:`shape`,desc:`3–20 边的正多边形，可加描边与辉光`,params:[n(`sides`,`边数`,3,20,6,1),n(`radius`,`半径`,.01,2,.6),n(`softness`,`柔边`,0,1,.02),n(`angle`,`角度`,-360,360,0,1),n(`glowPower`,`辉光强度`,0,10,0,.1),n(`outlineWidth`,`描边宽`,0,.3,0,.005)],orig:51,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typePolygon(T, 0.0), 0.0, 1.0));`},{id:`HexGridRadial`,name:`HexGridRadial`,cat:`shape`,desc:`六边形蜂窝底纹，科幻 UI 常用`,params:[n(`scale`,`尺度`,.5,50,6,.5),n(`lineWidth`,`线宽`,.01,2,.5),n(`smoothness`,`平滑度`,0,1,.2,.05)],orig:213,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeHexGrid(T, 1.0), 0.0, 1.0));`},{id:`Rectangle`,name:`Rectangle`,cat:`shape`,desc:`可圆角、可旋转的矩形面片`,params:[n(`width`,`宽`,.01,2,.8),n(`height`,`高`,.01,2,.8),n(`softness`,`柔边`,0,1,.02),n(`angle`,`角度`,-360,360,0,1),n(`cornerRadius`,`圆角`,0,1,0),n(`glowPower`,`辉光强度`,0,10,0,.1),n(`outlineWidth`,`描边宽`,0,.3,0,.005)],orig:268,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeRectangle(T, 0.0), 0.0, 1.0));`},{id:`Checker`,name:`Checker`,cat:`shape`,desc:`标准棋盘格，最通用的平铺底`,params:[n(`widthX`,`横向格数`,1,100,8,1),n(`widthY`,`纵向格数`,1,100,8,1)],body:`
    vec2 g = floor(T * vec2(max(p0, 1.0), max(p1, 1.0)));
    return SOLID(mod(g.x + g.y, 2.0));
  `},{id:`GradientChecker`,name:`GradientChecker`,cat:`shape`,desc:`每格内部带渐变的棋盘，更柔和`,params:[n(`widthX`,`横向格数`,1,100,8,1),n(`widthY`,`纵向格数`,1,100,8,1)],orig:210,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeChecker(T, 1.0), 0.0, 1.0));`},{id:`RoundChecker`,name:`RoundChecker`,cat:`shape`,desc:`圆度可调的棋盘，1 是圆、0 是方`,params:[n(`widthX`,`横向格数`,1,100,8,1),n(`widthY`,`纵向格数`,1,100,8,1),n(`roundness`,`圆度`,0,1,0)],orig:211,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeChecker(T, 2.0), 0.0, 1.0));`},{id:`DiamondChecker`,name:`DiamondChecker`,cat:`shape`,desc:`菱形格棋盘，圆度可调`,params:[n(`widthX`,`横向格数`,1,100,8,1),n(`widthY`,`纵向格数`,1,100,8,1),n(`roundness`,`圆度`,0,1,0)],orig:212,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeChecker(T, 3.0), 0.0, 1.0));`},{id:`Spark`,name:`Spark`,cat:`shape`,desc:`多条光芒的火花，做命中与闪点`,params:[n(`intensity`,`亮度`,0,2,1),n(`power`,`锐度`,.1,20,8,.1),n(`arms`,`条数`,2,64,6,1)],orig:236,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSpark(T), 0.0, 1.0));`},{id:`Flare`,name:`Flare`,cat:`shape`,desc:`无刺的柔和光斑，做泛光点`,params:[n(`intensity`,`亮度`,0,2,1),n(`power`,`锐度`,.1,10,3,.1)],orig:237,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeFlare(T), 0.0, 1.0));`},{id:`Cross`,name:`Cross`,cat:`shape`,desc:`一横一竖的十字光，做锁定标记`,params:[n(`intensity`,`亮度`,0,2,1),n(`power`,`锐度`,.1,10,1,.1),n(`width`,`粗细`,.01,2,.2)],orig:10,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCross(T), 0.0, 1.0));`},{id:`Glare`,name:`Glare`,cat:`shape`,desc:`强中心光 + 若干细长光芒`,params:[n(`rays`,`光芒数`,2,16,4,1),n(`width`,`光芒粗细`,.001,.05,.005,.001),n(`len`,`光芒长度`,.1,2,1,.05),n(`coreInt`,`中心强度`,.1,5,1.5,.1)],orig:315,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGlare(T), 0.0, 1.0));`},{id:`StarFlare`,name:`StarFlare`,cat:`shape`,desc:`四向星芒 + 柔和光晕的镜头耀斑`,params:[n(`intensity`,`亮度`,0,2,1),n(`spikeWidth`,`星芒粗细`,.001,.1,.01,.001),n(`spikeLen`,`星芒长度`,.1,2,.5),n(`haloSize`,`光晕范围`,0,1,.2),n(`coreSize`,`中心亮圆大小`,0,3,1,.01)],orig:311,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeStarFlare(T), 0.0, 1.0));`},{id:`RayBurst`,name:`RayBurst`,cat:`shape`,desc:`一圈放射光束，可旋转、可调衰减`,params:[n(`rays`,`光线条数`,2,32,12,1),n(`sharpness`,`锐度`,.1,20,4,.1),n(`falloff`,`衰减`,.1,5,1.5,.1),n(`spin`,`旋转`,-180,180,0,1),n(`power`,`强度`,.1,5,1,.1)],orig:270,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeRayBurst(T), 0.0, 1.0));`},{id:`Burst`,name:`Burst`,cat:`shape`,desc:`带噪声的不规则爆裂，做爆炸中心`,params:[n(`rays`,`光线条数`,5,200,50,1),n(`noiseSq`,`噪声频率`,0,20,5,.5),n(`power`,`锐度`,.1,10,2,.1)],orig:298,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeBurst(T), 0.0, 1.0));`},{id:`ImpactLines`,name:`ImpactLines`,cat:`shape`,desc:`漫画式集中线，命中与必杀必备`,params:[n(`density`,`线条密度`,10,200,50,1),n(`len`,`长度随机`,0,1,.5,.05),n(`sharpness`,`线条锐度`,.1,5,1,.1),n(`centerClear`,`中心留白`,0,1,.2)],orig:312,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeImpactLines(T), 0.0, 1.0));`},{id:`RadialLines`,name:`RadialLines`,cat:`shape`,desc:`等宽放射线条，做表盘与放射底纹`,params:[n(`rays`,`线条数`,2,100,36,1),n(`width`,`粗细`,.01,.5,.1),n(`softness`,`柔边`,.01,1,.1),n(`spin`,`旋转速度`,-5,5,0,.1)],orig:277,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeRadialLines(T), 0.0, 1.0));`},{id:`SpiralV2`,name:`SpiralV2`,cat:`shape`,desc:`平滑螺旋臂，可调臂数与旋速`,params:[n(`arms`,`臂数`,1,20,2,1),n(`power`,`弯曲度`,.1,5,1,.1),n(`speed`,`速度`,-5,5,1,.1)],orig:287,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSpiralV2(T), 0.0, 1.0));`},{id:`Swirl`,name:`Swirl`,cat:`shape`,desc:`中心拧紧的漩涡纹理`,params:[n(`arms`,`臂数`,1,20,3,1),n(`twist`,`拧度`,-20,20,5,.5),n(`center`,`中心强度`,.1,5,1,.1)],orig:278,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSwirl(T), 0.0, 1.0));`},{id:`GodRay`,name:`GodRay`,cat:`shape`,desc:`斜射体积光，做圣光与逆光`,params:[n(`beams`,`光束数`,1,8,5,1),n(`angle`,`角度`,-180,180,90,1),n(`spread`,`扩散`,.01,1,.2),n(`falloff`,`衰减`,.1,5,1.5,.1),n(`noise`,`噪声`,0,2,.5)],orig:271,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGodRay(T), 0.0, 1.0));`},{id:`StarBurst`,name:`StarBurst`,cat:`shape`,desc:`尖角星形 + 短光芒的爆发`,params:[n(`points`,`顶点数`,2,32,5,1),n(`radius`,`半径`,.1,2,1,.05),n(`sharpness`,`锐度`,.5,30,5,.5)],orig:261,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeStarBurst(T), 0.0, 1.0));`},{id:`Flower`,name:`Flower`,cat:`shape`,desc:`花瓣状光斑，可调瓣数、半径与相位`,params:[n(`petals`,`花瓣数`,1,30,5,1),n(`radius`,`半径`,0,2,.8),n(`offset`,`相位 / 拧度`,0,2,0),n(`intensity`,`亮度`,0,2,1),n(`power`,`衰减力`,.1,10,1,.1)],orig:238,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeFlower(T), 0.0, 1.0));`},{id:`Spiral`,name:`Spiral`,cat:`shape`,desc:`对数螺旋细线，做魔法阵外圈`,params:[n(`arms`,`臂数`,1,20,2,1),n(`tightness`,`卷紧度`,.1,20,3,.1),n(`radius`,`半径`,.1,2,.5,.05),n(`width`,`线宽`,.1,2,.4,.05)],orig:258,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSpiral(T), 0.0, 1.0));`},{id:`Energy`,name:`Energy`,cat:`shape`,desc:`不规则能量流纹，做能量场底`,params:[n(`power`,`发光力`,.1,10,1,.1),n(`density`,`密度`,1,50,8,1),n(`thickness`,`粗细`,.1,10,1,.1),n(`scale`,`尺度`,.5,20,2,.1)],orig:253,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeEnergy(T), 0.0, 1.0));`},{id:`Crack`,name:`Crack`,cat:`shape`,desc:`裂缝纹路，做地面龟裂与冲击裂纹`,params:[n(`scale`,`尺度`,.5,40,5,.5),n(`threshold`,`阈值`,.1,.9,.3,.05),n(`depth`,`深度`,0,2,.8,.05)],orig:265,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：元胞格点按整周期卷绕（真·无缝无重影），由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCrack(T), 0.0, 1.0));`},{id:`Bokeh`,name:`Bokeh`,cat:`shape`,desc:`大小不一的圆形散景，做背景虚光`,params:[n(`count`,`个数`,1,20,8,1),n(`radius`,`半径`,.02,.5,.1),n(`softness`,`柔边`,0,1,.3),n(`seed`,`随机种子`,0,100,1,1),n(`glow`,`辉光`,0,2,.4)],orig:272,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeBokeh(T), 0.0, 1.0));`},{id:`Shimmer`,name:`Shimmer`,cat:`shape`,desc:`各自闪动的细小星点，做粒子闪烁`,params:[n(`count`,`个数`,1,30,15,1),n(`size`,`大小`,.1,5,1,.1),n(`speed`,`闪烁速度`,.1,10,2,.1),n(`power`,`亮度`,.1,3,1,.1),n(`scale`,`分布范围`,.1,1,.9)],orig:274,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeShimmer(T), 0.0, 1.0));`},{id:`VoronoiFluid`,name:`VoronoiFluid`,cat:`shape`,desc:`元胞边界形成的流体网格`,params:[n(`scale`,`尺度`,1,20,5,.5),n(`speed`,`速度`,0,5,1,.1),n(`smoothness`,`平滑度`,.01,.5,.1)],body:`
    /* ★ 对齐原版 typeVoronoiFluid：特征点做 0.5+0.5·sin(t+2π·hash) 游动，
       val = 1 − smoothstep(0, smoothness, 到最近特征点的平方距离)
       —— 是「圆斑群」而不是胞边界网（旧实现语义错 + 平铺塌场，审计实锤） */
    float sc = tileSnap(max(p0, 0.05));
    vec2 per = tileDim(sc);
    vec2 q = P * sc;
    float t = u_time * p1;
    float res = 8.0;
    for (int y = -1; y <= 1; y++){
      for (int x = -1; x <= 1; x++){
        vec2 g = vec2(float(x), float(y));
        vec2 cell = floor(q) + g;
        if (u_tileOn > 0.5) cell = mod(cell, tileRound(per));
        vec2 pt = h22(cell + u_seed);
        pt = 0.5 + 0.5 * sin(t + TAU * pt);
        vec2 r = g - fract(q) + pt;
        res = min(res, dot(r, r));
      }
    }
    float val = smoothstep(0.0, max(p2, 0.005), res);
    return SOLID(clamp(1.0 - val, 0.0, 1.0));
  `},{id:`Speckle`,name:`Speckle`,cat:`shape`,desc:`随机散布的细颗粒，做喷溅与灰尘；大小差异可调`,params:[n(`radius`,`颗粒半径`,.1,1,.3,.05),n(`scale`,`密度尺度`,1,60,10,1),n(`density`,`出现密度`,.1,1,.5,.05),a(`sizeVar`,`随机大小`,0,1,0,.05)],orig:255,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：元胞格点按整周期卷绕（真·无缝无重影），由「噪声四方连续」开关控制 */
    vec2 n = vec2(max(p1, 1.0));
    vec2 q;
    if (u_tileOn > 0.5){
      vec2 span = max(u_tilePer, vec2(1.0e-3));
      n = max(vec2(floor(n.x * span.x + 0.5), floor(n.y * span.y + 0.5)), vec2(1.0));
      q = (T / span + 0.5) * n;
    } else {
      q = T * n;
    }
    vec2 pi = floor(q), pf = fract(q);
    float val = 0.0;
    for (int y = -1; y <= 1; y++){
      for (int x = -1; x <= 1; x++){
        vec2 nb = vec2(float(x), float(y));
        /* ★ 平铺时格号必须卷绕：3×3 邻域会越界采到 id=-1 / id=N 的格，
           不取模的话画面边缘颗粒与对侧颗粒哈希不同 ⇒ 平移一屏后不复原
           （selftest「元胞家族四方连续」判据要求 MAD<2）。 */
        vec2 cid = (u_tileOn > 0.5) ? mod(pi + nb, n) : (pi + nb);
        if (o_hash1v2(cid + 999.0) > (1.0 - clamp(p2, 0.0, 1.0))){
          vec2 pt = o_hash2v2(cid);
          float d = length(pf - nb - pt);
          /* sr：随机大小倍率（p3 = 0 → 恒 1，退化为原版） */
          float sr = 1.0 + (o_hash1v2(cid + 7.7) * 2.0 - 1.0) * clamp(p3, 0.0, 1.0);
          val = max(val, 1.0 - smoothstep(0.0, max(p0 * 0.3 * sr, 1.0e-4), d));
        }
      }
    }
    return SOLID(clamp(val, 0.0, 1.0));`}],A=[{id:`CrossGrid`,name:`CrossGrid`,cat:`pattern`,desc:`方格网 + 格心十字，游戏 UI 万用底`,params:[n(`scale`,`列数`,1,100,10,1),n(`lineWidth`,`线宽`,.01,.5,.05),n(`softness`,`柔边`,0,1,.1)],orig:222,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSquareGrid(T, 2.0), 0.0, 1.0));`},{id:`SquareGrid`,name:`SquareGrid`,cat:`pattern`,desc:`干净的方格线，最基础的 UI 底纹`,params:[n(`scale`,`列数`,1,100,10,1),n(`lineWidth`,`线宽`,.01,.5,.05),n(`softness`,`柔边`,0,1,.1)],orig:59,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSquareGrid(T, 0.0), 0.0, 1.0));`},{id:`PyramidPattern`,name:`PyramidPattern`,cat:`pattern`,desc:`菱形凸起排布，做浮雕与压纹`,params:[n(`scale`,`尺度`,1,50,5,1),n(`depth`,`深度`,0,1,1)],orig:284,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typePyramidPattern(T), 0.0, 1.0));`},{id:`RandomTiles`,name:`RandomTiles`,cat:`pattern`,desc:`格线 + 每格随机明度的瓷砖面`,params:[n(`scale`,`列数`,1,100,10,1),n(`lineWidth`,`线宽`,.01,.5,.05),n(`scaleY`,`行数`,1,100,10,1),n(`variation`,`随机强度`,0,1,.3,.05)],orig:224,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSquareGrid(T, 4.0), 0.0, 1.0));`},{id:`SquareGridDash`,name:`SquareGridDash`,cat:`pattern`,desc:`虚线构成的方格网，做科技感 UI`,params:[n(`scale`,`列数`,1,100,10,1),n(`lineWidth`,`线宽`,.01,.5,.05),n(`softness`,`柔边`,0,1,.1)],orig:223,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSquareGrid(T, 3.0), 0.0, 1.0));`},{id:`Dots`,name:`Dots`,cat:`pattern`,desc:`可调行列、随机位置、随机大小、可选图案的点阵，并支持上传自定义图片当点`,params:[n(`scale`,`列数`,1,100,10,1),n(`softness`,`柔边`,0,1,.1),n(`dotRadius`,`点半径`,.05,.5,.2),a(`scaleY`,`行数`,1,100,10,1),r(`dotShape`,`点图案`,[`圆形`,`方形`,`菱形`,`十字`,`星形`,`圆环`,`自定义图片`],0),a(`randPos`,`随机位置`,0,1,0,.05),a(`sizeVar`,`随机大小`,0,1,0,.05),o(`dotImage`,`自定义图片`)],orig:221,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(dotField(T,
      max(p0, 1.0), max(p3, 1.0), p2, p1,
      floor(p4 + 0.5), p5, p6, u_seed * 0.01), 0.0, 1.0));`},{id:`Zigzag`,name:`Zigzag`,cat:`pattern`,desc:`折线锯齿纹，做装饰边框与布料`,params:[n(`frequency`,`密度`,1,100,20,1),n(`angle`,`角度`,-180,180,0,1),n(`lineWidth`,`线宽`,.01,.99,.5),n(`softness`,`柔边`,0,1,.05),n(`amplitude`,`锯齿幅度`,0,1,.2,.05)],orig:227,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeLines(T, 1.0), 0.0, 1.0));`},{id:`Crosshatch`,name:`Crosshatch`,cat:`pattern`,desc:`两组斜线交叉，做排线与阴影线`,params:[n(`frequency`,`密度`,1,100,20,1),n(`angle`,`角度 1`,-90,90,0,1),n(`lineWidth`,`线宽`,.01,.99,.5),n(`angle2`,`角度 2`,-90,90,-45,1)],orig:228,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeLines(T, 2.0), 0.0, 1.0));`},{id:`TriGrid`,name:`TriGrid`,cat:`pattern`,desc:`三向网格，做三角面与科幻底`,params:[n(`scale`,`尺度`,1,50,10,1),n(`lineWidth`,`线宽`,.01,.5,.1)],orig:276,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeTriGrid(T), 0.0, 1.0));`},{id:`Bricks`,name:`Bricks`,cat:`pattern`,desc:`错缝砖墙，可调目地宽度与错位`,params:[n(`cols`,`列数`,1,50,5,1),n(`rows`,`行数`,1,50,10,1),n(`mortar`,`目地宽`,0,.2,.05),n(`shift`,`错位`,0,1,.5,.05)],orig:293,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeBricks(T), 0.0, 1.0));`},{id:`Scanline`,name:`Scanline`,cat:`pattern`,desc:`横竖明暗条，做 CRT 与监控画面`,params:[n(`count`,`线条数`,10,500,100,1),n(`speed`,`流动速度`,-10,10,1,.1),n(`brightness`,`亮度`,0,2,1,.1)],orig:288,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeScanline(T), 0.0, 1.0));`},{id:`FlowLines`,name:`FlowLines`,cat:`pattern`,desc:`被噪声带弯的流线，做流向纹理`,params:[n(`scale`,`尺度`,1,20,5,.5),n(`density`,`线密度`,1,50,10,1),n(`speed`,`速度`,0,5,.5,.1)],orig:281,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeFlowLines(T), 0.0, 1.0));`},{id:`Fabric`,name:`Fabric`,cat:`pattern`,desc:`经纬交织的布纹`,params:[n(`warpFreq`,`经线密度`,.5,50,5,.5),n(`weftFreq`,`纬线密度`,.5,50,5,.5),n(`mix`,`交织比例`,0,1,.5,.05)],orig:264,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeFabric(T), 0.0, 1.0));`},{id:`PolarDots`,name:`PolarDots`,cat:`pattern`,desc:`同心环上排布的点，做表盘与雷达底`,params:[n(`rings`,`环数`,1,30,5,1),n(`dots`,`点数`,2,60,12,1),n(`radius`,`点大小`,.1,1,.4,.05)],body:`
    /* ★ 对齐原版 typePolarDots：每环点数固定 = dots（等角分布，径向呈放射直线），
       点半径 = radius / rings · 0.5（随环数变细），r≥0.5 裁出单位圆。
       旧实现每环点数随环递增（等弧长密排），与原版观感不符，审计后重写。 */
    float r = length(P);
    float a = atan(P.y, P.x);
    float rings = max(p0, 1.0);
    float ringIdx = floor(r * rings);
    float ringR = (ringIdx + 0.5) / rings;
    float dotSpacing = TAU / max(p1, 2.0);
    float aIdx = floor(a / dotSpacing);
    float dotA = (aIdx + 0.5) * dotSpacing;
    vec2 center = vec2(cos(dotA), sin(dotA)) * ringR;
    float dist = length(P - center);
    float dotRad = max(p2, 0.01) / rings * 0.5;
    float val = 1.0 - sstep(dotRad - 0.008, dotRad, dist);
    val *= 1.0 - sstep(0.5 - max(fwidth(r) * 0.75, 0.004), 0.5, r);
    return SOLID(clamp(val, 0.0, 1.0));
  `},{id:`Weave`,name:`Weave`,cat:`pattern`,desc:`经纬上下交替的编织纹`,params:[n(`scale`,`尺度`,1,50,8,1),n(`width`,`带宽度`,.1,.9,.6,.05),n(`shadow`,`立体感`,0,1,.5,.05)],orig:286,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeWeave(T), 0.0, 1.0));`},{id:`Halftone`,name:`Halftone`,cat:`pattern`,desc:`点大小随底纹深浅变化的半调印刷网`,params:[n(`scale`,`尺度`,5,200,50,1),n(`angle`,`角度`,-45,45,15,1),n(`contrast`,`对比度`,.5,5,2,.1)],orig:300,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeHalftone(T), 0.0, 1.0));`}],j=[{id:`SweepGradient`,name:`SweepGradient`,cat:`gradient`,desc:`绕中心扫过的角度渐变，做扇形与雷达`,params:[n(`turns`,`圈数`,1,10,1,1),n(`offset`,`角度偏移`,0,360,0,1)],orig:291,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSweepGradient(T), 0.0, 1.0));`},{id:`GradationLinear`,name:`GradationLinear`,cat:`gradient`,desc:`单一方向的线性渐变，整幅图一段，不做重复`,params:[n(`angle`,`角度`,-360,360,0,1),n(`scale`,`重复尺度`,.1,20,1,.1),n(`offset`,`偏移`,-1,1,0),n(`power`,`衰减力`,.1,10,1,.1)],orig:3,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGradation(T, 0.0), 0.0, 1.0));`},{id:`GradationReflect`,name:`GradationReflect`,cat:`gradient`,desc:`来回折返的渐变，做对称过渡`,params:[n(`angle`,`角度`,-360,360,0,1),n(`scale`,`重复尺度`,.1,20,1,.1),n(`offset`,`偏移`,-1,1,0),n(`power`,`衰减力`,.1,10,1,.1)],orig:208,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGradation(T, 1.0), 0.0, 1.0));`},{id:`GradationReflectAsymmetric`,name:`左右独立渐变`,zh:`左右独立渐变`,cat:`gradient`,desc:`基于反射渐变，左右分别控制衰减与对比度；衰减越大越快变暗，对比度大于1增强明暗、小于1柔和过渡。左右随角度一起旋转`,params:[n(`angle`,`角度`,-360,360,0,1),n(`scale`,`重复尺度`,.1,20,1,.1),n(`offset`,`偏移`,-1,1,.5),n(`leftPower`,`左侧衰减`,.1,10,1,.1),n(`rightPower`,`右侧衰减`,.1,10,1,.1),n(`leftContrast`,`左侧对比度`,.1,10,1,.1),n(`rightContrast`,`右侧对比度`,.1,10,1,.1)],body:`
    float angle = p0 * PI / 180.0;
    float phase = fract(dot(T, vec2(cos(angle), sin(angle))) * p1 + p2);
    // Each integer phase is a bright peak: its rising half is the local left side.
    float power = phase > 0.5 ? p3 : p4;
    float value = pow(abs(phase * 2.0 - 1.0), max(0.001, power));
    // A symmetric contrast curve keeps black at 0 and white at 1 on both sides.
    // Its midpoint is fixed, so contrast does not become a second decay control.
    float contrast = max(0.001, phase > 0.5 ? p5 : p6);
    if (contrast == 1.0) return SOLID(value);
    float light = pow(value, contrast);
    float dark = pow(1.0 - value, contrast);
    return SOLID(light / max(light + dark, 1.0e-8));`},{id:`GradationRepeat`,name:`GradationRepeat`,cat:`gradient`,desc:`锯齿式重复渐变，做条纹过渡`,params:[n(`angle`,`角度`,-360,360,0,1),n(`scale`,`重复尺度`,.1,20,1,.1),n(`offset`,`偏移`,-1,1,0),n(`power`,`衰减力`,.1,10,1,.1)],orig:209,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGradation(T, 2.0), 0.0, 1.0));`},{id:`BevelSquare`,name:`BevelSquare`,cat:`gradient`,desc:`带斜边与方向光的方块面片`,params:[n(`size`,`尺寸`,.1,2,.7),n(`bevel`,`斜面深度`,0,1,.2),n(`lightDir`,`光源角度`,0,360,135,1)],orig:283,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeBevelSquare(T), 0.0, 1.0));`}],M=[{id:`Grain`,name:`Grain`,cat:`noise`,desc:`逐像素细颗粒，做胶片噪点与质感`,params:[n(`strength`,`强度`,0,1,.5),n(`speed`,`速度`,0,30,10,1)],orig:303,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGrain(T), 0.0, 1.0));`},{id:`PerlinNoise`,name:`PerlinNoise`,cat:`noise`,desc:`经典梯度噪声，柔和自然，做底色与扰动`,params:[n(`frequency`,`尺度`,.5,40,4,.5),n(`octaves`,`层数`,1,10,4,1),n(`persistence`,`衰减`,.1,1,.5,.05),n(`amplitude`,`振幅`,0,2,1)],orig:15,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typePerlinNoise(T), 0.0, 1.0));`},{id:`FbmNoise`,name:`FbmNoise`,cat:`noise`,desc:`多层噪声叠加，最通用的程序化底纹`,params:[n(`frequency`,`尺度`,.5,40,3,.5),n(`octaves`,`层数`,1,10,6,1),n(`lacunarity`,`粗糙度`,1,4,2,.1),n(`gain`,`增益`,.1,1,.5,.05)],orig:239,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeFbmNoise(T), 0.0, 1.0));`},{id:`DistortionWave`,name:`DistortionWave`,cat:`noise`,desc:`噪声扭曲的正弦条纹，做流体与热浪`,params:[n(`frequency`,`波数`,1,30,10,.5),n(`amplitude`,`扭曲强度`,0,.5,.05),n(`baseScale`,`底纹尺度`,1,20,5,1)],orig:304,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeDistortionWave(T), 0.0, 1.0));`},{id:`StripeNoise`,name:`StripeNoise`,cat:`noise`,desc:`条纹与噪声混合，做拉丝与木纹`,params:[n(`scaleX`,`横向尺度`,.1,100,10,.1),n(`scaleY`,`纵向尺度`,.1,100,1,.1),n(`angle`,`角度`,-90,90,0,1),n(`contrast`,`对比度`,.5,5,1,.1)],orig:280,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeStripeNoise(T), 0.0, 1.0));`},{id:`ToxicCloud`,name:`ToxicCloud`,cat:`noise`,desc:`向上涌动的浓雾毒云`,params:[n(`scale`,`尺度`,1,10,3,.1),n(`speed`,`涌起速度`,0,3,1,.1),n(`octaves`,`复杂度`,1,8,4,1),n(`soft`,`雾浓度`,.1,3,1,.1)],orig:320,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeToxicCloud(T), 0.0, 1.0));`},{id:`GeoRelief`,name:`GeoRelief`,cat:`noise`,desc:`带光照的地形高度图，做地表与岩壁`,params:[n(`scale`,`尺度`,1,20,5,.1),n(`elev`,`高度强度`,.5,3,1,.1),n(`detail`,`细节`,1,5,2.5,.1),n(`sharp`,`边缘强化`,.1,2,.8,.1)],orig:321,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGeoRelief(T), 0.0, 1.0));`},{id:`Smoke`,name:`Smoke`,cat:`noise`,desc:`体积感烟雾，密度与扩散可调`,params:[n(`volume`,`密度`,1,10,3,.5),n(`beta`,`扩散`,.1,5,1.5,.1),n(`delta`,`细度`,.01,.5,.1)],orig:246,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSmoke(T), 0.0, 1.0));`},{id:`WaterTurbulence`,name:`WaterTurbulence`,cat:`noise`,desc:`水面扰动湍流，做水波与折射`,params:[n(`scale`,`尺度`,.5,40,4,.5),n(`intensity`,`波动强度`,0,2,1)],orig:251,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeWaterTurbulence(T), 0.0, 1.0));`},{id:`Electric`,name:`Electric`,cat:`noise`,desc:`横向流动的电弧纹，做电属性底纹`,params:[n(`frequency`,`波形数`,.5,20,3,.5),n(`scale`,`噪声尺度`,.5,30,3,.5),n(`power`,`发光力`,.1,10,1,.1)],orig:252,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeElectric(T), 0.0, 1.0));`},{id:`SimplexNoise`,name:`SimplexNoise`,cat:`noise`,desc:`更均匀的梯度噪声，无方格感（梯度噪声实现）`,params:[n(`frequency`,`尺度`,.5,40,3,.5),n(`octaves`,`层数`,1,8,4,1)],orig:242,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSimplexNoise(T), 0.0, 1.0));`},{id:`Lava`,name:`Lava`,cat:`noise`,desc:`裂缝发光的岩浆，阈值与锐度可调`,params:[n(`scale`,`尺度`,.5,30,3,.5),n(`threshold`,`阈值`,.1,.9,.5,.05),n(`sharpness`,`锐度`,.1,10,1,.1)],orig:266,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeLava(T), 0.0, 1.0));`},{id:`Wrinkle`,name:`Wrinkle`,cat:`noise`,desc:`褶皱状起伏，做皮革与折纸质感`,params:[n(`scale`,`尺度`,.5,30,3,.5),n(`octaves`,`细节`,1,10,5,1),n(`roughness`,`粗糙度`,.1,1,.6,.05)],orig:263,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeWrinkle(T), 0.0, 1.0));`},{id:`Crystal`,name:`Crystal`,cat:`noise`,desc:`多尺度元胞结晶，做冰晶与矿物`,params:[n(`scale`,`尺度`,1,20,5,.5),n(`jagged`,`尖锐度`,0,1,.5,.05),n(`layers`,`叠层`,1,5,3,1)],orig:306,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：元胞格点按整周期卷绕（真·无缝无重影），由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCrystal(T), 0.0, 1.0));`},{id:`AbsNoise`,name:`AbsNoise`,cat:`noise`,desc:`取绝对值的噪声，硬边湍流质感`,params:[n(`scale`,`尺度`,.5,20,3,.5),n(`power`,`对比度`,.1,5,1,.1),n(`octaves`,`细节`,1,8,4,1)],orig:307,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeAbsNoise(T), 0.0, 1.0));`},{id:`FractalCamo`,name:`FractalCamo`,cat:`noise`,desc:`分层量化的迷彩块，做军规迷彩`,params:[n(`scale`,`尺度`,.5,20,3,.5),n(`levels`,`阶调数`,2,8,4,1),n(`smoothness`,`平滑度`,0,.5,.1)],orig:290,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeFractalCamo(T), 0.0, 1.0));`},{id:`PlasmaV2`,name:`PlasmaV2`,cat:`noise`,desc:`经典等离子流，做能量底与迷幻纹`,params:[n(`scale`,`尺度`,.5,20,5,.5),n(`speed`,`速度`,0,5,1,.1),n(`complexity`,`复杂度`,1,5,3,1)],orig:295,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typePlasmaV2(T), 0.0, 1.0));`},{id:`Squiggles`,name:`Squiggles`,cat:`noise`,desc:`抖动的波浪细线，做手绘与笔触`,params:[n(`size`,`线宽`,.5,20,3,.5),n(`scale`,`起伏度`,.5,20,3,.5),n(`density`,`密度`,1,20,3,.5)],orig:254,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeSquiggles(T), 0.0, 1.0));`},{id:`Grunge`,name:`Grunge`,cat:`noise`,desc:`脏旧做旧质感，带透明度输出`,params:[n(`scale`,`尺度`,.5,30,3,.5),n(`width`,`宽度`,.1,5,1,.1),n(`alpha`,`透明度`,0,2,1,.1)],orig:256,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGrunge(T), 0.0, 1.0));`},{id:`GrungeV2`,name:`GrungeV2`,cat:`noise`,desc:`细密划痕与污渍，做磨损表面`,params:[n(`scale`,`尺度`,1,50,15,1),n(`scratches`,`划痕量`,0,1,.5,.05),n(`spots`,`污渍量`,0,1,.3,.05)],orig:296,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGrungeV2(T), 0.0, 1.0));`},{id:`CellularEdge`,name:`CellularEdge`,cat:`noise`,desc:`元胞边界线，做细胞壁与龟裂底`,params:[n(`scale`,`尺度`,1,50,10,1),n(`jitter`,`紊乱度`,0,1,1,.05),n(`thickness`,`线宽`,.01,.5,.05)],orig:285,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：元胞格点按整周期卷绕（真·无缝无重影），由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCellularEdge(T), 0.0, 1.0));`},{id:`Twirl`,name:`Twirl`,cat:`noise`,desc:`中心扭转的噪声纹，做漩涡扰动`,params:[n(`strength`,`扭转强度`,-20,20,5,.5),n(`radius`,`影响半径`,.1,2,.5,.05),n(`baseScale`,`底纹尺度`,1,20,5,1)],orig:299,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeTwirl(T), 0.0, 1.0));`},{id:`CosmicPortal`,name:`CosmicPortal`,cat:`noise`,desc:`向内旋转的宇宙漩涡，做传送门与黑洞`,params:[n(`zoom`,`缩放`,1,10,2,.1),n(`twist`,`漩涡强度`,0,5,2.5,.1),n(`speed`,`变化速度`,0,3,1,.1),n(`detail`,`细节`,.5,3,1.5,.1)],orig:318,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCosmicPortal(T), 0.0, 1.0));`},{id:`Wormhole`,name:`Wormhole`,cat:`noise`,desc:`中心空洞的吸积盘，做黑洞与传送`,params:[n(`scale`,`尺度`,1,20,5,.5),n(`speed`,`吸入速度`,0,5,1,.1),n(`voidSize`,`中心空洞`,0,.8,.1),n(`contrast`,`对比度`,.5,5,2,.1)],orig:310,body:`/* Wormhole 周期环向公式；种子：域偏移注入；四方连续由「噪声四方连续」开关控制。 */
    /* 环向周期噪声已修复 atan 分支接缝；不再与旧版逐像素相同。 */
    return SOLID(clamp(o_typeWormhole(T), 0.0, 1.0));`}],N=[{id:`Plasma`,name:`Plasma`,cat:`natural`,desc:`经典三正弦等离子，做迷幻底纹`,params:[n(`frequency`,`密度`,1,50,5,.5),n(`colorShift`,`相位偏移`,0,6.28,0,.1)],orig:259,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typePlasma(T), 0.0, 1.0));`},{id:`MarbleNoise`,name:`MarbleNoise`,cat:`natural`,desc:`噪声扭曲的大理石纹，做石材与玉石`,params:[n(`scale`,`尺度`,.5,20,4,.5),n(`frequency`,`纹理密度`,.5,20,4,.5),n(`turbulence`,`扭曲强度`,0,5,2,.1)],orig:243,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeMarbleNoise(T), 0.0, 1.0));`},{id:`Fire`,name:`Fire`,cat:`natural`,desc:`向上燃烧的主火体，做炎属性核心`,params:[n(`intensity`,`亮度`,0,2,1),n(`strength`,`燃烧强度`,0,10,1.5,.1),n(`power`,`衰减力`,.1,5,.7,.1),n(`range`,`范围`,.5,5,2,.1),n(`width`,`宽度`,.1,5,.6,.1)],orig:247,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeFire(T), 0.0, 1.0));`},{id:`Cloud`,name:`Cloud`,cat:`natural`,desc:`絮状云团，可调宽高与环境光`,params:[n(`width`,`云宽度`,.1,5,1,.05),n(`height`,`云高度`,.1,5,1,.05),n(`intensity`,`亮度`,0,2,1),n(`ambient`,`环境光`,0,1,0),n(`smoothness`,`平滑度`,.1,1,.6)],orig:27,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCloud(T), 0.0, 1.0));`},{id:`Caustics`,name:`Caustics`,cat:`natural`,desc:`水下焦散光网，做泳池与水面光斑`,params:[n(`scale`,`尺度`,.5,30,5,.5),n(`speed`,`摇曳速度`,0,10,1,.1)],orig:250,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCaustics(T), 0.0, 1.0));`},{id:`Aurora`,name:`Aurora`,cat:`natural`,desc:`多条流动光带，做极光与能量幕`,params:[n(`bands`,`光带数`,1,6,3,1),n(`height`,`Y 位置`,.1,.9,.5),n(`width`,`带宽`,.1,5,1,.1),n(`speed`,`速度`,0,3,.5,.1),n(`turbulence`,`扭曲`,0,3,1,.1)],orig:273,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeAurora(T), 0.0, 1.0));`},{id:`Flame`,name:`Flame`,cat:`natural`,desc:`单簇升腾火苗，做小火与灯焰`,params:[n(`intensity`,`亮度`,0,2,1),n(`width`,`宽度`,.1,5,.5,.1),n(`scale`,`火焰尺度`,.1,10,2,.1)],orig:248,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeFlame(T), 0.0, 1.0));`}],P=[{id:`PixelNoise`,name:`PixelNoise`,cat:`digital`,desc:`马赛克式像素噪点，做故障与复古屏`,params:[n(`scale`,`分辨率`,1,256,32,1),n(`speed`,`速度`,0,10,1,.1)],orig:279,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typePixelNoise(T), 0.0, 1.0));`},{id:`AnalogGlitch`,name:`AnalogGlitch`,cat:`digital`,desc:`VHS 磁带式的横向条纹错位`,params:[n(`lines`,`条带数`,10,100,50,1),n(`speed`,`速度`,0,5,1.5,.1),n(`gWidth`,`噪声宽度`,0,1,.3),n(`sharpness`,`锐度`,.1,5,2,.1)],orig:110,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeAnalogGlitch(T), 0.0, 1.0));`},{id:`CyberBlock`,name:`CyberBlock`,cat:`digital`,desc:`随机明灭的方块，做数据面板与 HUD`,params:[n(`grid`,`网格分割`,5,100,30,1),n(`speed`,`闪烁速度`,0,5,2,.1),n(`density`,`出现密度`,0,1,.4),n(`blur`,`柔边`,0,.5,.05)],orig:319,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeCyberBlock(T), 0.0, 1.0));`},{id:`Mosaic`,name:`Mosaic`,cat:`digital`,desc:`规则色块马赛克，做像素化底纹`,params:[n(`blocksX`,`横向块数`,2,100,16,1),n(`blocksY`,`纵向块数`,2,100,16,1),n(`scale`,`色块尺度`,.5,10,2,.1)],orig:301,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeMosaic(T), 0.0, 1.0));`},{id:`LaserBeam`,name:`LaserBeam`,cat:`digital`,desc:`一束束横向激光，做扫描与警戒线`,params:[n(`density`,`线密度`,5,100,20,1),n(`speed`,`速度`,0,10,2,.1),n(`heightVar`,`粗细变化`,0,2,1,.05),n(`glow`,`发光`,0,5,1,.1)],orig:316,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeLaserBeam(T), 0.0, 1.0));`},{id:`GlitchBlock`,name:`GlitchBlock`,cat:`digital`,desc:`随机出现的错位方块，做数据损坏`,params:[n(`scaleX`,`横向块数`,1,50,10,1),n(`scaleY`,`纵向块数`,1,50,25,1),n(`speed`,`闪烁速度`,0,5,1,.1),n(`density`,`方块密度`,0,1,.2)],orig:317,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeGlitchBlock(T), 0.0, 1.0));`},{id:`VoronoiCell`,name:`VoronoiCell`,cat:`digital`,desc:`每个元胞一个随机灰度，做细胞与地块`,params:[n(`scale`,`尺度`,.5,50,6,.5),n(`jitter`,`随机性`,0,1,1)],orig:241,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：元胞格点按整周期卷绕（真·无缝无重影），由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeVoronoiCell(T), 0.0, 1.0));`},{id:`Matrix`,name:`Matrix`,cat:`digital`,desc:`下落的数据流，做黑客帝国与数据传输`,params:[n(`speed`,`速度`,.1,10,1.5,.1),n(`density`,`列密度`,5,100,20,1),n(`glowIntensity`,`发光力`,0,5,1,.1)],orig:267,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeMatrix(T), 0.0, 1.0));`},{id:`Wood`,name:`Wood`,cat:`digital`,desc:`噪声扭曲的木材年轮纹`,params:[n(`frequency`,`密度`,1,50,10,.5),n(`power`,`对比度`,.1,5,1,.1),n(`turbulence`,`扭曲强度`,0,5,1,.1)],orig:234,body:`/* ★ 原版真身公式（自 bigshader.glsl 移植）。种子：域偏移注入（seed=0 与原版逐像素一致）；四方连续：4 角混合，域类由「噪声四方连续」开关控制 */
    return SOLID(clamp(o_typeWood(T), 0.0, 1.0));`}],F={core:`vec2 k_rot2(vec2 p, float a){
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c) * p;   // 列主序：此写法为逆时针旋转
}
float k_cross2(vec2 a, vec2 b){ return a.x * b.y - a.y * b.x; }
float k_sstepW(float center, float halfw, float x){
  float hw = max(halfw, 0.002);
  return smoothstep(center - hw, center + hw, x);
}
float k_sstepI(float e0, float e1, float x){
  float lo = min(e0, e1), hi = max(e0, e1);
  if(hi - lo < 0.002) hi = lo + 0.002;
  return 1.0 - smoothstep(lo, hi, x);
}
float k_fillD(float d, float soft){
  return 1.0 - smoothstep(-max(soft, 0.0008), max(soft, 0.0008), d);
}
float k_strokeD(float d, float w, float soft){
  // 带状描边：|d| < w 内为 1，向外按 soft 羽化（旧实现误作向内填充，
  // 会导致 HUD 框线内部残留 0.5 灰底、Truchet 线条发灰）
  float hw = max(w, 0.0008);
  float so = max(soft, 0.0006);
  return 1.0 - smoothstep(hw - so, hw + so, abs(d));
}
float k_angWin(float a, float a0, float halfw){
  float d = abs(mod(a - a0 + PI * 3.0, PI2) - PI);
  return k_sstepI(0.0, max(halfw, 0.0008), d);
}
float k_smin(float a, float b, float k){
  k = max(k, 1e-4);
  float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
  return mix(b, a, h) - k * h * (1.0 - h);
}
float k_smax(float a, float b, float k){ return -k_smin(-a, -b, k); }
float k_sdSeg(vec2 p, vec2 a, vec2 b){
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1e-6), 0.0, 1.0);
  return length(pa - ba * h);
}
float k_sdBox(vec2 p, vec2 b){
  vec2 d = abs(p) - b;
  return length(max(d, vec2(0.0))) + min(max(d.x, d.y), 0.0);
}
float k_sdCircle(vec2 p, float r){ return length(p) - r; }
float k_ngonDist(vec2 p, float n, float r){
  float a = atan(p.x, p.y);
  float seg = PI2 / max(n, 3.0);
  return cos(floor(0.5 + a / seg) * seg - a) * length(p) - r;
}
float k_hexDist(vec2 p){
  p = abs(p);
  return max(dot(p, normalize(vec2(1.0, 1.7320508))), p.x);
}
vec2 k_hexCell(vec2 p){
  vec2 s = vec2(1.0, 1.7320508);
  vec2 h = s * 0.5;
  vec2 a = mod(p, s) - h;
  vec2 b = mod(p - h, s) - h;
  return dot(a, a) < dot(b, b) ? a : b;
}
float k_sdfFromImplicit(float f){
  float g = length(vec2(dFdx(f), dFdy(f)));
  float px = 2.0 / min(u_res.x, u_res.y);
  return f / max(g, 1e-6) * px;
}`,help:{k_hash1:`
float k_hash1(vec2 p){
  // Dave Hoskins hash12 —— 旧版在小整数格点上 (0,0)(1,0)(0,1)(1,1) 全部 < 0.5，
  // 会让「数量=2~4」的格子类图案整片空白
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
`,k_hash2:`
vec2 k_hash2(vec2 p){
  float n = k_hash1(p);
  return vec2(n, k_hash1(p + n + 17.17));
}
`,k_hash2s:`
vec2 k_hash2s(vec2 p){ return k_hash2(p) * 2.0 - 1.0; }
`,k_perlin:`
float k_perlin(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  float a = dot(k_hash2s(i + vec2(0.0, 0.0)), f - vec2(0.0, 0.0));
  float b = dot(k_hash2s(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
  float c = dot(k_hash2s(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
  float d = dot(k_hash2s(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
  float v = mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  return clamp(v * 0.7 + 0.5, 0.0, 1.0);
}
`,k_billow:`
float k_billow(vec2 p, int oct, float gain){
  float v = 0.0, amp = 0.5, tot = 0.0;
  for(int i = 0; i < 8; i++){
    if(i >= oct) break;
    v += amp * abs(k_perlin(p) * 2.0 - 1.0);
    tot += amp;
    p = p * 2.02 + vec2(7.7, 2.9);
    amp *= gain;
  }
  return clamp(v / max(tot, 1e-4), 0.0, 1.0);
}
`,k_fbmP:`
float k_fbmP(vec2 p, int oct, float gain){
  float v = 0.0, amp = 0.5, tot = 0.0;
  for(int i = 0; i < 8; i++){
    if(i >= oct) break;
    v += amp * k_perlin(p);
    tot += amp;
    p = p * 2.01 + vec2(5.2, 1.3);
    amp *= gain;
  }
  return v / max(tot, 1e-4);
}
`,k_curlN:`
vec2 k_curlN(vec2 p, float eps){
  float a = k_fbmP(p + vec2(0.0, eps), 4, 0.5);
  float b = k_fbmP(p - vec2(0.0, eps), 4, 0.5);
  float c = k_fbmP(p + vec2(eps, 0.0), 4, 0.5);
  float d = k_fbmP(p - vec2(eps, 0.0), 4, 0.5);
  return vec2(a - b, -(c - d)) / (2.0 * eps);
}
`,k_vnoise:`
float k_vnoise(vec2 p){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = k_hash1(i);
  float b = k_hash1(i + vec2(1.0, 0.0));
  float c = k_hash1(i + vec2(0.0, 1.0));
  float d = k_hash1(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
`,k_fbmG:`
float k_fbmG(vec2 p, int oct, float gain){
  float v = 0.0, amp = 0.5;
  for(int i = 0; i < 8; i++){
    if(i >= oct) break;
    v += amp * k_vnoise(p);
    p = p * 2.03 + vec2(11.7, 7.3);
    amp *= gain;
  }
  return v;
}
`,k_permute3:`
vec3 k_permute3(vec3 x){ return mod(((x * 34.0) + 1.0) * x, 289.0); }
`,k_snoise:`
float k_snoise(vec2 v){
  const vec4 C = vec4(0.211324865405187, 0.366025403784439,
                     -0.577350269189626, 0.024390243902439);
  vec2 i  = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = k_permute3(k_permute3(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0));
  vec3 m = max(0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)), 0.0);
  m = m * m; m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x  = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return clamp(130.0 * dot(m, g) * 0.5 + 0.5, 0.0, 1.0);
}
`,k_fbmS:`
float k_fbmS(vec2 p, int oct, float gain){
  float v = 0.0, amp = 0.5, tot = 0.0;
  for(int i = 0; i < 8; i++){
    if(i >= oct) break;
    v += amp * k_snoise(p);
    tot += amp;
    p = p * 2.02 + vec2(3.7, 9.1);
    amp *= gain;
  }
  return v / max(tot, 1e-4);
}
`,k_fbmV:`
float k_fbmV(vec2 p, int oct, float gain){
  float v = 0.0, amp = 0.5, tot = 0.0;
  for(int i = 0; i < 8; i++){
    if(i >= oct) break;
    v += amp * k_vnoise(p);
    tot += amp;
    p = p * 2.03 + vec2(11.7, 7.3);
    amp *= gain;
  }
  return v / max(tot, 1e-4);
}
`,k_gabor:`
float k_gabor(vec2 p, float freq, float dirs){
  float s = 0.0;
  for(int i = 0; i < 6; i++){
    if(float(i) >= dirs) break;
    float a = PI * float(i) / max(dirs, 1.0);
    vec2 d = vec2(cos(a), sin(a));
    s += (cos(dot(p, d) * freq + k_hash1(vec2(float(i), 3.7)) * PI2) * 0.5 + 0.5);
  }
  return s / max(dirs, 1.0);
}
`,k_ridged:`
float k_ridged(vec2 p, int oct, float gain){
  float v = 0.0, amp = 0.5, tot = 0.0;
  for(int i = 0; i < 8; i++){
    if(i >= oct) break;
    float n = 1.0 - abs(k_perlin(p) * 2.0 - 1.0);
    v += amp * n * n;
    tot += amp;
    p = p * 2.05 + vec2(2.3, 6.1);
    amp *= gain;
  }
  return clamp(v / max(tot, 1e-4), 0.0, 1.0);
}
`,k_turb:`
float k_turb(vec2 p, int oct){
  float v = 0.0, amp = 0.5, tot = 0.0;
  for(int i = 0; i < 8; i++){
    if(i >= oct) break;
    v += amp * abs(k_vnoise(p) * 2.0 - 1.0);
    tot += amp;
    p = p * 2.07 + vec2(5.2, 1.3);
    amp *= 0.5;
  }
  return v / max(tot, 1e-4);
}
`,k_voro2:`
vec3 k_voro2(vec2 p, float j){
  vec2 n = floor(p), f = fract(p);
  float f1 = 8.0, f2 = 8.0;
  for(int y = -1; y <= 1; y++)
  for(int x = -1; x <= 1; x++){
    vec2 g = vec2(float(x), float(y));
    vec2 o = k_hash2(n + g) * j;
    float d = length(g + o - f);
    if(d < f1){ f2 = f1; f1 = d; }
    else if(d < f2){ f2 = d; }
  }
  return vec3(f1, f2, 0.0);
}
`,k_warp:`
vec2 k_warp(vec2 p, float amp, float freq){
  vec2 q = vec2(k_fbmP(p * freq, 3, 0.5), k_fbmP(p * freq + vec2(5.2, 1.3), 3, 0.5)) * 2.0 - 1.0;
  return p + q * amp;
}
`},deps:{0:[],1:[],2:[],3:[],4:[],5:[],6:[],7:[],8:[],9:[],10:[],11:[],12:[],13:[],14:[],15:[],16:[],17:[],18:[],19:[],20:[],21:[],22:[],23:[],24:[],25:[`k_hash1`,`k_vnoise`,`k_fbmG`],26:[`k_hash1`,`k_vnoise`,`k_fbmG`],27:[`k_hash1`,`k_vnoise`,`k_turb`],28:[`k_hash1`,`k_hash2`,`k_voro2`],29:[`k_hash1`,`k_hash2`,`k_voro2`],30:[],31:[`k_hash1`],32:[],33:[],34:[],35:[],36:[],37:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],38:[],39:[],40:[],41:[],42:[],43:[],44:[],45:[],46:[],47:[],48:[],49:[],50:[],51:[],52:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],53:[`k_hash1`],54:[`k_hash1`],55:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_vnoise`,`k_turb`],56:[],57:[],58:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],59:[],60:[],61:[`k_hash1`],62:[],63:[],64:[],65:[],66:[],67:[],68:[],69:[],70:[`k_hash1`],71:[],72:[],73:[],74:[`k_hash1`,`k_hash2`,`k_voro2`],75:[],76:[],77:[],78:[`k_hash1`],79:[`k_hash1`],80:[],81:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],82:[],83:[`k_hash1`],84:[],85:[],86:[],87:[],88:[],89:[],90:[],91:[],92:[],93:[],94:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],95:[`k_permute3`,`k_snoise`,`k_fbmS`],96:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_ridged`],97:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_billow`],98:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_curlN`],99:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],100:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],101:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],102:[`k_hash1`],103:[`k_hash1`,`k_hash2`],104:[`k_hash1`,`k_hash2`,`k_voro2`],105:[`k_hash1`,`k_hash2`,`k_voro2`],106:[`k_hash1`,`k_gabor`],107:[`k_hash1`],108:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],109:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],110:[],111:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],112:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],113:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_billow`,`k_fbmP`,`k_warp`],114:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],115:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],116:[],117:[`k_hash1`,`k_hash2`,`k_voro2`],118:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],119:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],120:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],121:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],122:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],123:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_voro2`],124:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_ridged`],125:[`k_hash1`,`k_hash2`,`k_voro2`],126:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],127:[`k_permute3`,`k_snoise`,`k_fbmS`,`k_hash1`],128:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],129:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],130:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_voro2`],131:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],132:[`k_hash1`],133:[`k_hash1`],134:[`k_hash1`,`k_hash2`],135:[],136:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_ridged`,`k_warp`],137:[`k_hash1`],138:[`k_hash1`],139:[`k_hash1`],140:[],141:[`k_hash1`],142:[`k_hash1`],143:[],144:[`k_hash1`],145:[`k_hash1`],146:[`k_hash1`],147:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],148:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],149:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],150:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],151:[],152:[],153:[`k_hash1`],154:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],155:[`k_hash1`,`k_hash2`,`k_voro2`],156:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],157:[`k_hash1`],158:[],159:[],160:[`k_hash1`],161:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],162:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],163:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],164:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],165:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],166:[`k_hash1`,`k_hash2`],167:[`k_hash1`,`k_hash2`],168:[],169:[],170:[],171:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_curlN`],172:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_curlN`],173:[],174:[],175:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],176:[],177:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],178:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],179:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],180:[],181:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],182:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],183:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],184:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],185:[],186:[],187:[],188:[],189:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],190:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],191:[],192:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],193:[],194:[],195:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_voro2`],196:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_ridged`],197:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],198:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_ridged`,`k_warp`],199:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],200:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_ridged`,`k_warp`],201:[`k_permute3`,`k_snoise`,`k_fbmS`],202:[`k_hash1`],203:[`k_hash1`],204:[],205:[`k_permute3`,`k_snoise`],206:[],207:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],208:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],209:[],210:[],211:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],212:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],213:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],214:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],215:[`k_hash1`,`k_vnoise`],216:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_vnoise`],217:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],218:[`k_hash1`],219:[`k_hash1`],220:[`k_hash1`],221:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_ridged`],222:[`k_hash1`],223:[],224:[],225:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],226:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_voro2`],227:[`k_hash1`],228:[`k_hash1`,`k_hash2`,`k_voro2`],229:[`k_hash1`,`k_vnoise`,`k_fbmV`,`k_turb`],230:[`k_hash1`,`k_vnoise`,`k_fbmV`],231:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],232:[`k_hash1`,`k_hash2`,`k_voro2`],233:[`k_hash1`,`k_vnoise`,`k_fbmV`],234:[`k_hash1`],235:[`k_hash1`],236:[`k_hash1`],237:[`k_permute3`,`k_snoise`,`k_fbmS`],238:[],239:[],240:[],241:[],242:[],243:[`k_hash1`,`k_vnoise`,`k_fbmV`],244:[`k_hash1`,`k_vnoise`,`k_fbmV`],245:[],246:[`k_hash1`,`k_vnoise`,`k_fbmV`],247:[`k_hash1`,`k_vnoise`,`k_fbmV`],248:[`k_hash1`,`k_hash2`],249:[],250:[`k_hash1`],251:[],252:[],253:[`k_hash1`],254:[`k_hash1`,`k_hash2`],255:[],256:[],257:[],258:[],259:[],260:[],261:[],262:[],263:[`k_hash1`],264:[`k_hash1`],265:[`k_hash1`],266:[`k_hash1`],267:[`k_hash1`],268:[`k_hash1`],269:[`k_hash1`],270:[],271:[`k_hash1`,`k_hash2`],272:[],273:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],274:[],275:[`k_hash1`,`k_hash2`],276:[],277:[],278:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],279:[`k_hash1`,`k_hash2`,`k_vnoise`,`k_voro2`],280:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`,`k_warp`],281:[`k_hash1`,`k_vnoise`],282:[`k_hash1`,`k_hash2`],283:[],284:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],285:[`k_hash1`,`k_hash2`],286:[`k_hash1`,`k_vnoise`],287:[],288:[`k_hash1`],289:[`k_hash1`,`k_hash2`],290:[],291:[],292:[],293:[],294:[],295:[`k_hash1`],296:[],297:[`k_hash1`,`k_hash2`,`k_voro2`],298:[],299:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],300:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],301:[`k_hash1`,`k_hash2`,`k_hash2s`,`k_perlin`,`k_fbmP`],302:[`k_hash1`],303:[`k_hash1`],304:[`k_hash1`],305:[],306:[]},src:{}},I={0:`radial`,1:`radial`,2:`radial`,3:`radial`,4:`radial`,6:`radial`,7:`radial`,8:`shape`,9:`shape`,10:`shape`,11:`shape`,12:`shape`,13:`shape`,14:`pattern`,15:`pattern`,16:`pattern`,17:`pattern`,18:`pattern`,19:`pattern`,20:`pattern`,22:`gradient`,23:`gradient`,24:`gradient`,25:`noise`,26:`noise`,27:`noise`,28:`noise`,29:`noise`,30:`digital`,31:`digital`,32:`radial`,33:`radial`,34:`radial`,35:`radial`,36:`radial`,37:`radial`,38:`radial`,39:`radial`,40:`radial`,41:`radial`,42:`radial`,43:`radial`,44:`shape`,45:`shape`,46:`shape`,47:`shape`,48:`shape`,49:`shape`,50:`shape`,51:`shape`,52:`shape`,53:`shape`,54:`shape`,55:`shape`,56:`shape`,57:`shape`,58:`shape`,59:`shape`,60:`shape`,61:`shape`,62:`pattern`,63:`pattern`,64:`pattern`,65:`pattern`,66:`pattern`,67:`pattern`,68:`pattern`,69:`pattern`,70:`pattern`,71:`pattern`,72:`pattern`,73:`pattern`,74:`pattern`,75:`pattern`,76:`pattern`,77:`pattern`,78:`pattern`,79:`pattern`,80:`pattern`,81:`pattern`,82:`pattern`,83:`pattern`,84:`pattern`,85:`pattern`,86:`pattern`,87:`gradient`,88:`gradient`,89:`gradient`,90:`gradient`,91:`gradient`,92:`gradient`,93:`gradient`,94:`noise`,95:`noise`,96:`noise`,97:`noise`,98:`noise`,99:`noise`,100:`noise`,101:`noise`,102:`noise`,103:`noise`,104:`noise`,105:`noise`,106:`noise`,107:`noise`,108:`noise`,109:`noise`,110:`noise`,111:`noise`,112:`noise`,113:`natural`,114:`natural`,115:`natural`,116:`natural`,117:`natural`,118:`natural`,119:`natural`,120:`natural`,121:`natural`,122:`natural`,123:`natural`,124:`natural`,125:`natural`,126:`natural`,127:`natural`,128:`natural`,129:`natural`,130:`natural`,131:`natural`,132:`natural`,133:`natural`,134:`natural`,135:`natural`,136:`natural`,137:`digital`,138:`digital`,139:`digital`,140:`digital`,141:`digital`,142:`digital`,143:`digital`,144:`digital`,145:`digital`,146:`digital`,147:`energy`,148:`energy`,149:`energy`,150:`energy`,151:`energy`,152:`energy`,153:`energy`,154:`energy`,155:`energy`,156:`energy`,157:`energy`,158:`energy`,159:`energy`,160:`energy`,161:`energy`,162:`energy`,163:`energy`,164:`energy`,165:`energy`,166:`energy`,167:`energy`,168:`energy`,169:`energy`,170:`energy`,171:`vector`,172:`vector`,173:`vector`,174:`vector`,175:`vector`,176:`vector`,177:`vector`,178:`vector`,179:`vector`,180:`vector`,181:`mask`,182:`mask`,183:`mask`,185:`mask`,186:`mask`,187:`mask`,188:`mask`,189:`mask`,191:`pattern`,192:`pattern`,193:`pattern`,194:`pattern`,195:`natural`,196:`natural`,197:`natural`,198:`natural`,199:`noise`,200:`noise`,201:`noise`,202:`digital`,203:`digital`,204:`digital`,205:`energy`,206:`energy`,207:`pattern`,208:`pattern`,209:`pattern`,210:`pattern`,211:`natural`,212:`natural`,213:`natural`,214:`natural`,215:`noise`,216:`noise`,217:`noise`,218:`digital`,219:`digital`,220:`digital`,221:`energy`,222:`energy`,223:`pattern`,224:`pattern`,225:`pattern`,226:`pattern`,227:`natural`,228:`natural`,229:`natural`,230:`natural`,231:`noise`,232:`noise`,233:`noise`,234:`digital`,235:`digital`,236:`digital`,237:`energy`,238:`energy`,239:`trail`,240:`trail`,241:`trail`,242:`trail`,243:`trail`,244:`trail`,245:`trail`,246:`trail`,247:`trail`,248:`trail`,249:`trail`,250:`trail`,251:`trail`,252:`trail`,253:`trail`,254:`trail`,255:`rune`,256:`rune`,257:`rune`,258:`rune`,259:`rune`,260:`rune`,261:`rune`,262:`rune`,263:`rune`,264:`rune`,265:`rune`,266:`rune`,267:`rune`,268:`rune`,269:`rune`,270:`rune`,271:`radial`,272:`radial`,273:`radial`,274:`radial`,275:`shape`,276:`shape`,277:`shape`,278:`pattern`,279:`pattern`,280:`pattern`,281:`pattern`,282:`pattern`,283:`natural`,284:`natural`,285:`natural`,286:`natural`,287:`energy`,288:`energy`,289:`radial`,290:`radial`,291:`shape`,292:`shape`,293:`pattern`,294:`pattern`,295:`pattern`,296:`pattern`,297:`natural`,298:`natural`,299:`natural`,300:`natural`,301:`digital`,302:`digital`,303:`digital`,304:`energy`,305:`energy`,306:`energy`},L={radial:()=>e(()=>import(`./expansion-part-radial-rrWBp6YC.js`),[]),shape:()=>e(()=>import(`./expansion-part-shape-AQX0_c3d.js`),[]),pattern:()=>e(()=>import(`./expansion-part-pattern-Cr0NXj5T.js`),[]),gradient:()=>e(()=>import(`./expansion-part-gradient-vjXjFCZS.js`),[]),noise:()=>e(()=>import(`./expansion-part-noise-BS8UevUu.js`),[]),digital:()=>e(()=>import(`./expansion-part-digital-BfkeehvQ.js`),[]),natural:()=>e(()=>import(`./expansion-part-natural-CEVbiwS7.js`),[]),energy:()=>e(()=>import(`./expansion-part-energy-Bzuzqcwr.js`),[]),vector:()=>e(()=>import(`./expansion-part-vector-BOlV-5jB.js`),[]),mask:()=>e(()=>import(`./expansion-part-mask-ggkTzYru.js`),[]),trail:()=>e(()=>import(`./expansion-part-trail-D6ZuHy_7.js`),[]),rune:()=>e(()=>import(`./expansion-part-rune-D_bZI584.js`),[])};for(let e of[`5`,`21`,`184`,`190`])I[e]=`legacy`;L.legacy=()=>e(()=>import(`./expansion-part-legacy-b7rzbFCw.js`),[]);var R=new Map;function z(e){if(e==null||F.src[e]!==void 0)return Promise.resolve();let t=I[e];return L[t]?(R.has(t)||R.set(t,L[t]().then(e=>{Object.assign(F.src,e.default)}).catch(e=>{throw R.delete(t),e})),R.get(t)):Promise.reject(Error(`贴图类型不存在：`+e))}var B=[{id:`Circle`,name:`Circle`,zh:`圆形`,cat:`radial`,desc:`圆形`,compId:0,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1,def:.45,step:.01,kind:`range`},{k:`p1`,label:`内径(挖孔)`,min:0,max:.95,def:0,step:.01,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.3,def:.015,step:.001,kind:`range`}]},{id:`Ring`,name:`Ring`,zh:`圆环`,cat:`radial`,desc:`圆环`,compId:1,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1,def:.7,step:.01,kind:`range`},{k:`p1`,label:`线宽`,min:.01,max:.5,def:.12,step:.01,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.3,def:.01,step:.001,kind:`range`}]},{id:`RadialGradient`,name:`RadialGradient`,zh:`径向渐变`,cat:`radial`,desc:`径向渐变`,compId:2,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1.5,def:1,step:.01,kind:`range`},{k:`p1`,label:`幂`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`Vignette`,name:`Vignette`,zh:`暗角`,cat:`radial`,desc:`暗角`,compId:3,vec:!1,params:[{k:`p0`,label:`起点`,min:0,max:1.4,def:.28,step:.01,kind:`range`},{k:`p1`,label:`强度`,min:0,max:2,def:1,step:.05,kind:`range`}]},{id:`Sunburst`,name:`Sunburst`,zh:`放射线`,cat:`radial`,desc:`放射线`,compId:4,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:60,def:12,step:1,kind:`range`},{k:`p1`,label:`锐度`,min:1,max:20,def:4,step:.5,kind:`range`},{k:`p2`,label:`旋转`,min:0,max:6.28,def:0,step:.01,kind:`range`},{k:`p3`,label:`衰减半径`,min:.2,max:1.4,def:1,step:.01,kind:`range`}]},{id:`Spiral`,name:`Spiral`,zh:`螺旋`,cat:`radial`,desc:`螺旋 · 动态`,compId:6,vec:!1,params:[{k:`p0`,label:`圈数`,min:.5,max:8,def:2.5,step:.1,kind:`range`},{k:`p1`,label:`线宽`,min:.01,max:.5,def:.18,step:.01,kind:`range`},{k:`p2`,label:`速度`,min:0,max:2,def:.2,step:.05,kind:`range`}]},{id:`LensFlare`,name:`LensFlare`,zh:`镜头光斑`,cat:`radial`,desc:`镜头光斑`,compId:7,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:.6,def:.18,step:.01,kind:`range`},{k:`p1`,label:`光条长`,min:0,max:1,def:.6,step:.01,kind:`range`},{k:`p2`,label:`柔和`,min:.005,max:.1,def:.02,step:.001,kind:`range`}]},{id:`Polygon`,name:`Polygon`,zh:`多边形`,cat:`shape`,desc:`多边形`,compId:8,vec:!1,params:[{k:`p0`,label:`边数`,min:3,max:12,def:6,step:1,kind:`range`},{k:`p1`,label:`半径`,min:.05,max:1,def:.55,step:.01,kind:`range`},{k:`p2`,label:`旋转`,min:0,max:6.28,def:.3,step:.01,kind:`range`},{k:`p3`,label:`羽化`,min:.001,max:.2,def:.01,step:.001,kind:`range`}]},{id:`Star`,name:`Star`,zh:`星形`,cat:`shape`,desc:`星形`,compId:9,vec:!1,params:[{k:`p0`,label:`角数`,min:3,max:24,def:5,step:1,kind:`range`},{k:`p1`,label:`内径比`,min:.1,max:.9,def:.45,step:.01,kind:`range`},{k:`p2`,label:`半径`,min:.1,max:1,def:.7,step:.01,kind:`range`},{k:`p3`,label:`羽化`,min:.001,max:.1,def:.01,step:.001,kind:`range`}]},{id:`RoundedRect`,name:`RoundedRect`,zh:`圆角矩形`,cat:`shape`,desc:`圆角矩形`,compId:10,vec:!1,params:[{k:`p0`,label:`宽(半)`,min:.05,max:.8,def:.45,step:.01,kind:`range`},{k:`p1`,label:`高(半)`,min:.05,max:.8,def:.45,step:.01,kind:`range`},{k:`p2`,label:`圆角`,min:0,max:.3,def:.08,step:.005,kind:`range`},{k:`p3`,label:`羽化`,min:.001,max:.1,def:.01,step:.001,kind:`range`}]},{id:`Cross`,name:`Cross`,zh:`十字`,cat:`shape`,desc:`十字`,compId:11,vec:!1,params:[{k:`p0`,label:`臂宽`,min:.01,max:.4,def:.14,step:.005,kind:`range`},{k:`p1`,label:`臂长`,min:.1,max:1,def:.75,step:.01,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.1,def:.01,step:.001,kind:`range`}]},{id:`Crescent`,name:`Crescent`,zh:`月牙`,cat:`shape`,desc:`月牙`,compId:12,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1,def:.55,step:.01,kind:`range`},{k:`p1`,label:`偏移`,min:0,max:1,def:.28,step:.01,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.1,def:.01,step:.001,kind:`range`}]},{id:`Gear`,name:`Gear`,zh:`齿轮`,cat:`shape`,desc:`齿轮`,compId:13,vec:!1,params:[{k:`p0`,label:`齿数`,min:4,max:32,def:10,step:1,kind:`range`},{k:`p1`,label:`半径`,min:.1,max:1,def:.5,step:.01,kind:`range`},{k:`p2`,label:`齿深`,min:0,max:.3,def:.12,step:.005,kind:`range`},{k:`p3`,label:`内孔`,min:0,max:.8,def:.18,step:.01,kind:`range`}]},{id:`Stripes`,name:`Stripes`,zh:`条纹`,cat:`pattern`,desc:`条纹`,compId:14,vec:!1,params:[{k:`p0`,label:`数量`,min:1,max:40,def:8,step:1,kind:`range`},{k:`p1`,label:`角度`,min:0,max:3.14,def:0,step:.01,kind:`range`},{k:`p2`,label:`柔和`,min:0,max:.5,def:.02,step:.005,kind:`range`}]},{id:`Checker`,name:`Checker`,zh:`棋盘格`,cat:`pattern`,desc:`棋盘格`,compId:15,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:30,def:6,step:1,kind:`range`},{k:`p1`,label:`柔和`,min:0,max:1,def:0,step:.01,kind:`range`}]},{id:`Dots`,name:`Dots`,zh:`圆点阵`,cat:`pattern`,desc:`圆点阵`,compId:16,vec:!1,params:[{k:`p0`,label:`数量`,min:1,max:30,def:8,step:1,kind:`range`},{k:`p1`,label:`半径`,min:.05,max:.5,def:.3,step:.01,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.2,def:.01,step:.001,kind:`range`}]},{id:`Grid`,name:`Grid`,zh:`网格`,cat:`pattern`,desc:`网格`,compId:17,vec:!1,params:[{k:`p0`,label:`数量`,min:1,max:30,def:8,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.004,max:.15,def:.02,step:.002,kind:`range`},{k:`p2`,label:`柔和`,min:5e-4,max:.02,def:.002,step:5e-4,kind:`range`}]},{id:`HexGrid`,name:`HexGrid`,zh:`六边形网格`,cat:`pattern`,desc:`六边形网格`,compId:18,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:30,def:8,step:1,kind:`range`},{k:`p1`,label:`缝宽`,min:.002,max:.08,def:.012,step:.002,kind:`range`},{k:`p2`,label:`柔和`,min:5e-4,max:.02,def:.002,step:5e-4,kind:`range`}]},{id:`Waves`,name:`Waves`,zh:`波浪`,cat:`pattern`,desc:`波浪 · 动态`,compId:19,vec:!1,params:[{k:`p0`,label:`频率`,min:1,max:20,def:4,step:.5,kind:`range`},{k:`p1`,label:`振幅`,min:0,max:.5,def:.12,step:.01,kind:`range`},{k:`p2`,label:`速度`,min:0,max:2,def:.15,step:.05,kind:`range`},{k:`p3`,label:`线宽`,min:.01,max:.3,def:.08,step:.005,kind:`range`}]},{id:`Zigzag`,name:`Zigzag`,zh:`折线`,cat:`pattern`,desc:`折线 · 动态`,compId:20,vec:!1,params:[{k:`p0`,label:`频率`,min:1,max:20,def:6,step:.5,kind:`range`},{k:`p1`,label:`振幅`,min:0,max:.5,def:.2,step:.01,kind:`range`},{k:`p2`,label:`线宽`,min:.01,max:.3,def:.07,step:.005,kind:`range`},{k:`p3`,label:`速度`,min:0,max:2,def:0,step:.05,kind:`range`}]},{id:`LinearGradient`,name:`LinearGradient`,zh:`线性渐变`,cat:`gradient`,desc:`线性渐变`,compId:22,vec:!1,params:[{k:`p0`,label:`角度`,min:0,max:6.28,def:0,step:.01,kind:`range`},{k:`p1`,label:`偏移`,min:-1,max:1,def:0,step:.01,kind:`range`}]},{id:`Sweep`,name:`Sweep`,zh:`扫描`,cat:`gradient`,desc:`扫描`,compId:23,vec:!1,params:[{k:`p0`,label:`偏移`,min:0,max:1,def:0,step:.01,kind:`range`},{k:`p1`,label:`幂`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`SquareGradient`,name:`SquareGradient`,zh:`方形渐变`,cat:`gradient`,desc:`方形渐变`,compId:24,vec:!1,params:[{k:`p0`,label:`尺寸`,min:.2,max:2,def:1,step:.01,kind:`range`},{k:`p1`,label:`幂`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`ValueNoise`,name:`ValueNoise`,zh:`值噪声`,cat:`noise`,desc:`值噪声`,compId:25,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:6,step:.5,kind:`range`},{k:`p1`,label:`八度`,min:1,max:8,def:4,step:1,kind:`range`}]},{id:`FBM`,name:`FBM`,zh:`分形噪声`,cat:`noise`,desc:`分形噪声`,compId:26,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`八度`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p2`,label:`增益`,min:.1,max:.9,def:.5,step:.01,kind:`range`}]},{id:`Turbulence`,name:`Turbulence`,zh:`湍流`,cat:`noise`,desc:`湍流`,compId:27,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`八度`,min:1,max:8,def:4,step:1,kind:`range`}]},{id:`VoronoiCells`,name:`VoronoiCells`,zh:`细胞`,cat:`noise`,desc:`细胞`,compId:28,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:6,step:.5,kind:`range`},{k:`p1`,label:`扰动`,min:0,max:1,def:.8,step:.01,kind:`range`},{k:`p2`,label:`反转`,min:0,max:1,def:1,step:1,kind:`range`}]},{id:`VoronoiEdges`,name:`VoronoiEdges`,zh:`细胞边缘`,cat:`noise`,desc:`细胞边缘`,compId:29,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:6,step:.5,kind:`range`},{k:`p1`,label:`扰动`,min:0,max:1,def:.8,step:.01,kind:`range`},{k:`p2`,label:`边宽`,min:.01,max:.3,def:.06,step:.005,kind:`range`}]},{id:`Scanlines`,name:`Scanlines`,zh:`扫描线`,cat:`digital`,desc:`扫描线`,compId:30,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:300,def:60,step:1,kind:`range`},{k:`p1`,label:`柔和`,min:0,max:.5,def:.05,step:.005,kind:`range`},{k:`p2`,label:`速度`,min:0,max:2,def:0,step:.05,kind:`range`}]},{id:`PixelGrid`,name:`PixelGrid`,zh:`像素格`,cat:`digital`,desc:`像素格`,compId:31,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:60,def:16,step:1,kind:`range`},{k:`p1`,label:`间隙`,min:0,max:.45,def:.06,step:.01,kind:`range`}]},{id:`ShockwaveRing`,name:`ShockwaveRing`,zh:`冲击波环`,cat:`radial`,desc:`冲击波环 · 动态`,compId:32,vec:!1,params:[{k:`p0`,label:`前沿半径`,min:.02,max:1.2,def:.6,step:.01,kind:`range`},{k:`p1`,label:`环厚`,min:.002,max:.4,def:.06,step:.002,kind:`range`},{k:`p2`,label:`拖尾长`,min:.01,max:1,def:.35,step:.01,kind:`range`},{k:`p3`,label:`衰减`,min:.3,max:4,def:1.6,step:.1,kind:`range`}]},{id:`LightStreak`,name:`LightStreak`,zh:`拉丝光条`,cat:`radial`,desc:`拉丝光条`,compId:33,vec:!1,params:[{k:`p0`,label:`长度`,min:.05,max:1.2,def:.85,step:.01,kind:`range`},{k:`p1`,label:`厚度`,min:.01,max:.4,def:.1,step:.005,kind:`range`},{k:`p2`,label:`锐度`,min:.2,max:6,def:1.8,step:.1,kind:`range`}]},{id:`ArcRing`,name:`ArcRing`,zh:`圆弧环`,cat:`radial`,desc:`圆弧环`,compId:34,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.2,def:.7,step:.01,kind:`range`},{k:`p1`,label:`线宽`,min:.004,max:.4,def:.06,step:.002,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.2,def:.006,step:.001,kind:`range`},{k:`p3`,label:`起始角`,min:0,max:6.28,def:0,step:.01,kind:`range`},{k:`p4`,label:`扫过角`,min:.05,max:6.28,def:4.2,step:.01,kind:`range`}]},{id:`PieSlice`,name:`PieSlice`,zh:`扇形`,cat:`radial`,desc:`扇形`,compId:35,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.4,def:.85,step:.01,kind:`range`},{k:`p1`,label:`起始角`,min:0,max:6.28,def:0,step:.01,kind:`range`},{k:`p2`,label:`扫过角`,min:.05,max:6.28,def:1.4,step:.01,kind:`range`},{k:`p3`,label:`羽化`,min:.001,max:.2,def:.006,step:.001,kind:`range`}]},{id:`NovaBurst`,name:`NovaBurst`,zh:`星芒爆发`,cat:`radial`,desc:`星芒爆发`,compId:36,vec:!1,params:[{k:`p0`,label:`角数`,min:3,max:24,def:6,step:1,kind:`range`},{k:`p1`,label:`尖锐度`,min:.3,max:6,def:1.6,step:.1,kind:`range`},{k:`p2`,label:`半径`,min:.1,max:1.4,def:.85,step:.01,kind:`range`},{k:`p3`,label:`羽化`,min:.002,max:.2,def:.01,step:.001,kind:`range`}]},{id:`RadialStreak`,name:`RadialStreak`,zh:`径向拉丝`,cat:`radial`,desc:`径向拉丝`,compId:37,vec:!1,params:[{k:`p0`,label:`频率`,min:1,max:40,def:14,step:.5,kind:`range`},{k:`p1`,label:`扰动`,min:0,max:1,def:.35,step:.01,kind:`range`},{k:`p2`,label:`锐度`,min:.01,max:.5,def:.06,step:.005,kind:`range`},{k:`p3`,label:`衰减`,min:.4,max:1.4,def:.9,step:.01,kind:`range`}]},{id:`IrisBlades`,name:`IrisBlades`,zh:`光阑叶片`,cat:`radial`,desc:`光阑叶片`,compId:38,vec:!1,params:[{k:`p0`,label:`叶片数`,min:3,max:12,def:6,step:1,kind:`range`},{k:`p1`,label:`半径`,min:.05,max:1.2,def:.4,step:.01,kind:`range`},{k:`p2`,label:`旋转`,min:0,max:6.28,def:.5,step:.01,kind:`range`},{k:`p3`,label:`羽化`,min:.001,max:.1,def:.006,step:.001,kind:`range`}]},{id:`DomeFalloff`,name:`DomeFalloff`,zh:`球形柔光`,cat:`radial`,desc:`球形柔光`,compId:39,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.5,def:.9,step:.01,kind:`range`},{k:`p1`,label:`指数`,min:.2,max:6,def:1.8,step:.1,kind:`range`}]},{id:`RingPulse`,name:`RingPulse`,zh:`脉冲环`,cat:`radial`,desc:`脉冲环 · 动态`,compId:40,vec:!1,params:[{k:`p0`,label:`环数`,min:.5,max:12,def:4,step:.5,kind:`range`},{k:`p1`,label:`速度`,min:-3,max:3,def:.6,step:.05,kind:`range`},{k:`p2`,label:`锐度`,min:.3,max:6,def:2,step:.1,kind:`range`},{k:`p3`,label:`衰减`,min:.2,max:1.5,def:.9,step:.01,kind:`range`}]},{id:`Halo`,name:`Halo`,zh:`高斯光晕`,cat:`radial`,desc:`高斯光晕`,compId:41,vec:!1,params:[{k:`p0`,label:`半径`,min:0,max:1.4,def:.65,step:.01,kind:`range`},{k:`p1`,label:`宽度`,min:.005,max:.6,def:.12,step:.005,kind:`range`},{k:`p2`,label:`强度`,min:.1,max:2,def:1,step:.02,kind:`range`}]},{id:`CompassTick`,name:`CompassTick`,zh:`刻度环`,cat:`radial`,desc:`刻度环`,compId:42,vec:!1,params:[{k:`p0`,label:`刻度数`,min:4,max:120,def:24,step:1,kind:`range`},{k:`p1`,label:`主刻度间隔`,min:2,max:10,def:4,step:1,kind:`range`},{k:`p2`,label:`内半径`,min:.1,max:1.2,def:.6,step:.01,kind:`range`},{k:`p3`,label:`刻度长`,min:.02,max:.5,def:.14,step:.005,kind:`range`}]},{id:`RadialBlurMask`,name:`RadialBlurMask`,zh:`径向模糊遮罩`,cat:`radial`,desc:`径向模糊遮罩`,compId:43,vec:!1,params:[{k:`p0`,label:`起点`,min:0,max:1.2,def:.2,step:.01,kind:`range`},{k:`p1`,label:`幂`,min:.2,max:6,def:1.6,step:.1,kind:`range`},{k:`p2`,label:`强度`,min:0,max:1,def:1,step:.01,kind:`range`}]},{id:`Ellipse`,name:`Ellipse`,zh:`椭圆`,cat:`shape`,desc:`椭圆`,compId:44,vec:!1,params:[{k:`p0`,label:`横半轴`,min:.02,max:1,def:.7,step:.01,kind:`range`},{k:`p1`,label:`纵半轴`,min:.02,max:1,def:.42,step:.01,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.2,def:.008,step:.001,kind:`range`}]},{id:`Capsule`,name:`Capsule`,zh:`胶囊`,cat:`shape`,desc:`胶囊`,compId:45,vec:!1,params:[{k:`p0`,label:`半长`,min:0,max:1.2,def:.45,step:.01,kind:`range`},{k:`p1`,label:`半径`,min:.01,max:.6,def:.16,step:.005,kind:`range`},{k:`p2`,label:`旋转`,min:0,max:6.28,def:.5,step:.01,kind:`range`},{k:`p3`,label:`羽化`,min:.001,max:.1,def:.006,step:.001,kind:`range`}]},{id:`RoundedPolygon`,name:`RoundedPolygon`,zh:`圆角多边形`,cat:`shape`,desc:`圆角多边形`,compId:46,vec:!1,params:[{k:`p0`,label:`边数`,min:3,max:16,def:6,step:1,kind:`range`},{k:`p1`,label:`半径`,min:.05,max:1.2,def:.3,step:.01,kind:`range`},{k:`p2`,label:`圆角`,min:0,max:.5,def:.12,step:.005,kind:`range`},{k:`p3`,label:`旋转`,min:0,max:6.28,def:.3,step:.01,kind:`range`}]},{id:`Squircle`,name:`Squircle`,zh:`超椭圆`,cat:`shape`,desc:`超椭圆`,compId:47,vec:!1,params:[{k:`p0`,label:`幂`,min:2,max:12,def:3.4,step:.1,kind:`range`},{k:`p1`,label:`半径`,min:.05,max:1.4,def:.42,step:.01,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.2,def:.008,step:.001,kind:`range`}]},{id:`Bell`,name:`Bell`,zh:`钟形凸起`,cat:`shape`,desc:`钟形凸起`,compId:48,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.5,def:.8,step:.01,kind:`range`},{k:`p1`,label:`宽度`,min:.05,max:1,def:.45,step:.01,kind:`range`},{k:`p2`,label:`幂`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`ConeParaboloid`,name:`ConeParaboloid`,zh:`锥面抛物面`,cat:`shape`,desc:`锥面抛物面`,compId:49,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.5,def:.85,step:.01,kind:`range`},{k:`p1`,label:`形状`,min:0,max:1,def:0,step:.01,kind:`range`},{k:`p2`,label:`幂`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`Pyramid`,name:`Pyramid`,zh:`金字塔`,cat:`shape`,desc:`金字塔`,compId:50,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.4,def:.8,step:.01,kind:`range`},{k:`p1`,label:`幂`,min:.2,max:4,def:1,step:.05,kind:`range`},{k:`p2`,label:`旋转`,min:0,max:6.28,def:.8,step:.01,kind:`range`}]},{id:`Thorn`,name:`Thorn`,zh:`尖刺`,cat:`shape`,desc:`尖刺`,compId:51,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.4,def:.8,step:.01,kind:`range`},{k:`p1`,label:`尖锐度`,min:1,max:14,def:3.5,step:.1,kind:`range`},{k:`p2`,label:`数量`,min:1,max:24,def:1,step:1,kind:`range`},{k:`p3`,label:`旋转`,min:0,max:6.28,def:1.57,step:.01,kind:`range`}]},{id:`Blob`,name:`Blob`,zh:`有机团块`,cat:`shape`,desc:`有机团块`,compId:52,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1.2,def:.62,step:.01,kind:`range`},{k:`p1`,label:`扰动`,min:0,max:.6,def:.24,step:.01,kind:`range`},{k:`p2`,label:`频率`,min:.5,max:12,def:3.2,step:.1,kind:`range`},{k:`p3`,label:`羽化`,min:.001,max:.2,def:.01,step:.001,kind:`range`}]},{id:`CloudShape`,name:`CloudShape`,zh:`云朵形`,cat:`shape`,desc:`云朵形`,compId:53,vec:!1,params:[{k:`p0`,label:`尺寸`,min:.1,max:1.2,def:.32,step:.01,kind:`range`},{k:`p1`,label:`蓬松度`,min:.005,max:.4,def:.12,step:.005,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.2,def:.01,step:.001,kind:`range`}]},{id:`Splat`,name:`Splat`,zh:`溅射形`,cat:`shape`,desc:`溅射形`,compId:54,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:.9,def:.35,step:.01,kind:`range`},{k:`p1`,label:`刺数`,min:3,max:24,def:9,step:1,kind:`range`},{k:`p2`,label:`刺长`,min:.05,max:1.2,def:.6,step:.01,kind:`range`},{k:`p3`,label:`羽化`,min:.001,max:.1,def:.006,step:.001,kind:`range`}]},{id:`HandDrawn`,name:`HandDrawn`,zh:`手绘抖动形`,cat:`shape`,desc:`手绘抖动形`,compId:55,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1.2,def:.42,step:.01,kind:`range`},{k:`p1`,label:`抖动幅度`,min:0,max:.3,def:.05,step:.002,kind:`range`},{k:`p2`,label:`抖动频率`,min:.5,max:16,def:4,step:.1,kind:`range`},{k:`p3`,label:`圆方混合`,min:0,max:1,def:0,step:.01,kind:`range`}]},{id:`HeartLeafTeardrop`,name:`HeartLeafTeardrop`,zh:`心形叶片水滴`,cat:`shape`,desc:`心形叶片水滴`,compId:56,vec:!1,params:[{k:`p0`,label:`形状`,min:0,max:2,def:0,step:1,kind:`range`},{k:`p1`,label:`尺寸`,min:.15,max:1.2,def:.7,step:.01,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.2,def:.008,step:.001,kind:`range`}]},{id:`BeveledShape`,name:`BeveledShape`,zh:`倒角形`,cat:`shape`,desc:`倒角形`,compId:57,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.2,def:.55,step:.01,kind:`range`},{k:`p1`,label:`边数`,min:3,max:16,def:6,step:1,kind:`range`},{k:`p2`,label:`倒角宽`,min:.01,max:.6,def:.18,step:.005,kind:`range`},{k:`p3`,label:`旋转`,min:0,max:6.28,def:.3,step:.01,kind:`range`}]},{id:`FragmentChip`,name:`FragmentChip`,zh:`碎片`,cat:`shape`,desc:`碎片`,compId:58,vec:!1,params:[{k:`p0`,label:`边数`,min:3,max:12,def:7,step:1,kind:`range`},{k:`p1`,label:`半径`,min:.05,max:1.2,def:.4,step:.01,kind:`range`},{k:`p2`,label:`切割频率`,min:.5,max:14,def:3.5,step:.1,kind:`range`},{k:`p3`,label:`切割幅度`,min:0,max:.5,def:.16,step:.005,kind:`range`}]},{id:`SDFRing`,name:`SDFRing`,zh:`距离场环`,cat:`shape`,desc:`距离场环`,compId:59,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:1.2,def:.65,step:.01,kind:`range`},{k:`p1`,label:`边宽`,min:.005,max:.5,def:.06,step:.005,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.3,def:.02,step:.001,kind:`range`},{k:`p3`,label:`幂`,min:.2,max:6,def:1,step:.05,kind:`range`}]},{id:`TrapezoidArc`,name:`TrapezoidArc`,zh:`梯形弓形`,cat:`shape`,desc:`梯形弓形`,compId:60,vec:!1,params:[{k:`p0`,label:`顶宽`,min:.02,max:1.2,def:.4,step:.01,kind:`range`},{k:`p1`,label:`底宽`,min:.02,max:1.2,def:.3,step:.01,kind:`range`},{k:`p2`,label:`半高`,min:.05,max:1,def:.35,step:.01,kind:`range`},{k:`p3`,label:`弓高`,min:0,max:.8,def:0,step:.005,kind:`range`},{k:`p4`,label:`羽化`,min:.001,max:.1,def:.006,step:.001,kind:`range`}]},{id:`SpikeBurst`,name:`SpikeBurst`,zh:`尖刺爆发`,cat:`shape`,desc:`尖刺爆发`,compId:61,vec:!1,params:[{k:`p0`,label:`数量`,min:3,max:32,def:12,step:1,kind:`range`},{k:`p1`,label:`长度`,min:.1,max:1.4,def:.8,step:.01,kind:`range`},{k:`p2`,label:`长度随机`,min:0,max:1,def:.55,step:.01,kind:`range`},{k:`p3`,label:`底宽`,min:.01,max:.4,def:.07,step:.002,kind:`range`},{k:`p4`,label:`羽化`,min:.001,max:.1,def:.006,step:.001,kind:`range`}]},{id:`Brick`,name:`Brick`,zh:`砖墙`,cat:`pattern`,desc:`砖墙`,compId:62,vec:!1,params:[{k:`p0`,label:`列数`,min:1,max:30,def:8,step:1,kind:`range`},{k:`p1`,label:`行数`,min:1,max:30,def:12,step:1,kind:`range`},{k:`p2`,label:`灰缝`,min:.01,max:.5,def:.24,step:.005,kind:`range`},{k:`p3`,label:`行错位`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`Herringbone`,name:`Herringbone`,zh:`人字纹`,cat:`pattern`,desc:`人字纹`,compId:63,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:30,def:8,step:1,kind:`range`},{k:`p1`,label:`斜度`,min:.3,max:3,def:1,step:.05,kind:`range`},{k:`p2`,label:`条宽`,min:.05,max:.5,def:.28,step:.005,kind:`range`}]},{id:`BasketWeave`,name:`BasketWeave`,zh:`篮编纹`,cat:`pattern`,desc:`篮编纹`,compId:64,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:8,step:1,kind:`range`},{k:`p1`,label:`条数`,min:1,max:6,def:3,step:1,kind:`range`},{k:`p2`,label:`条宽`,min:.05,max:.9,def:.45,step:.01,kind:`range`}]},{id:`Parquet`,name:`Parquet`,zh:`拼花地板`,cat:`pattern`,desc:`拼花地板`,compId:65,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:8,step:1,kind:`range`},{k:`p1`,label:`缝宽`,min:.01,max:.5,def:.28,step:.005,kind:`range`},{k:`p2`,label:`旋转步进`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`Scales`,name:`Scales`,zh:`鳞片`,cat:`pattern`,desc:`鳞片`,compId:66,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:30,def:8,step:1,kind:`range`},{k:`p1`,label:`鳞片半径`,min:.4,max:1.6,def:.72,step:.01,kind:`range`},{k:`p2`,label:`描边宽`,min:.002,max:.1,def:.014,step:.002,kind:`range`},{k:`p3`,label:`行错位`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`Knit`,name:`Knit`,zh:`针织`,cat:`pattern`,desc:`针织`,compId:67,vec:!1,params:[{k:`p0`,label:`数量`,min:3,max:30,def:10,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.01,max:.3,def:.06,step:.005,kind:`range`},{k:`p2`,label:`行错位`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`Chainmail`,name:`Chainmail`,zh:`锁子甲`,cat:`pattern`,desc:`锁子甲`,compId:68,vec:!1,params:[{k:`p0`,label:`数量`,min:3,max:30,def:10,step:1,kind:`range`},{k:`p1`,label:`环半径`,min:.15,max:.5,def:.36,step:.005,kind:`range`},{k:`p2`,label:`线宽`,min:.004,max:.15,def:.028,step:.002,kind:`range`},{k:`p3`,label:`行错位`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`Weave`,name:`Weave`,zh:`平纹编织`,cat:`pattern`,desc:`平纹编织`,compId:69,vec:!1,params:[{k:`p0`,label:`数量`,min:3,max:40,def:12,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.08,max:.5,def:.3,step:.005,kind:`range`}]},{id:`Truchet`,name:`Truchet`,zh:`特鲁谢瓷砖`,cat:`pattern`,desc:`特鲁谢瓷砖`,compId:70,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:30,def:8,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.03,max:.3,def:.08,step:.005,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.1,def:.006,step:.001,kind:`range`}]},{id:`TriangleGrid`,name:`TriangleGrid`,zh:`三角网格`,cat:`pattern`,desc:`三角网格`,compId:71,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:40,def:10,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.01,max:.5,def:.3,step:.005,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.1,def:.012,step:.001,kind:`range`}]},{id:`DiamondGrid`,name:`DiamondGrid`,zh:`菱形网格`,cat:`pattern`,desc:`菱形网格`,compId:72,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:40,def:10,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.01,max:.5,def:.35,step:.005,kind:`range`},{k:`p2`,label:`羽化`,min:.001,max:.1,def:.012,step:.001,kind:`range`}]},{id:`RoofTiles`,name:`RoofTiles`,zh:`瓦片`,cat:`pattern`,desc:`瓦片`,compId:73,vec:!1,params:[{k:`p0`,label:`列数`,min:2,max:24,def:8,step:1,kind:`range`},{k:`p1`,label:`行数`,min:2,max:32,def:14,step:1,kind:`range`},{k:`p2`,label:`缝宽`,min:.004,max:.1,def:.014,step:.002,kind:`range`}]},{id:`PavingStone`,name:`PavingStone`,zh:`铺路石`,cat:`pattern`,desc:`铺路石`,compId:74,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:7,step:1,kind:`range`},{k:`p1`,label:`缝宽`,min:.004,max:.2,def:.04,step:.002,kind:`range`},{k:`p2`,label:`扰动`,min:0,max:1,def:.85,step:.01,kind:`range`}]},{id:`CrossHatch`,name:`CrossHatch`,zh:`交叉排线`,cat:`pattern`,desc:`交叉排线`,compId:75,vec:!1,params:[{k:`p0`,label:`层数`,min:1,max:6,def:3,step:1,kind:`range`},{k:`p1`,label:`频率`,min:2,max:60,def:18,step:1,kind:`range`},{k:`p2`,label:`线宽`,min:.01,max:.5,def:.16,step:.005,kind:`range`}]},{id:`Halftone`,name:`Halftone`,zh:`半调网点`,cat:`pattern`,desc:`半调网点`,compId:76,vec:!1,params:[{k:`p0`,label:`数量`,min:3,max:60,def:16,step:1,kind:`range`},{k:`p1`,label:`最大半径`,min:.05,max:.5,def:.42,step:.005,kind:`range`},{k:`p2`,label:`角度`,min:0,max:3.14,def:.6,step:.01,kind:`range`},{k:`p3`,label:`渐变半径`,min:.3,max:1.4,def:.85,step:.01,kind:`range`}]},{id:`IslamicPattern`,name:`IslamicPattern`,zh:`伊斯兰几何`,cat:`pattern`,desc:`伊斯兰几何`,compId:77,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:8,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.004,max:.15,def:.022,step:.002,kind:`range`}]},{id:`CelticKnot`,name:`CelticKnot`,zh:`凯尔特结`,cat:`pattern`,desc:`凯尔特结`,compId:78,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:6,step:1,kind:`range`},{k:`p1`,label:`带宽`,min:.02,max:.3,def:.11,step:.005,kind:`range`}]},{id:`Circuit`,name:`Circuit`,zh:`电路走线`,cat:`pattern`,desc:`电路走线`,compId:79,vec:!1,params:[{k:`p0`,label:`密度`,min:3,max:40,def:12,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.02,max:.5,def:.12,step:.01,kind:`range`},{k:`p2`,label:`节点概率`,min:0,max:1,def:.35,step:.01,kind:`range`}]},{id:`FibonacciDot`,name:`FibonacciDot`,zh:`黄金角点阵`,cat:`pattern`,desc:`黄金角点阵`,compId:80,vec:!1,params:[{k:`p0`,label:`点数`,min:6,max:64,def:28,step:1,kind:`range`},{k:`p1`,label:`分布半径`,min:.1,max:1.3,def:.9,step:.01,kind:`range`},{k:`p2`,label:`点大小`,min:.004,max:.2,def:.035,step:.002,kind:`range`}]},{id:`CrackedTiles`,name:`CrackedTiles`,zh:`碎裂瓷砖`,cat:`pattern`,desc:`碎裂瓷砖`,compId:81,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:30,def:8,step:1,kind:`range`},{k:`p1`,label:`缝宽`,min:.01,max:.5,def:.24,step:.005,kind:`range`},{k:`p2`,label:`扰动频率`,min:.2,max:8,def:2.2,step:.1,kind:`range`},{k:`p3`,label:`扰动幅度`,min:0,max:.6,def:.22,step:.01,kind:`range`}]},{id:`DotHexStagger`,name:`DotHexStagger`,zh:`交错点阵`,cat:`pattern`,desc:`交错点阵`,compId:82,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:40,def:12,step:1,kind:`range`},{k:`p1`,label:`点半径`,min:.05,max:.45,def:.28,step:.005,kind:`range`},{k:`p2`,label:`行错位`,min:0,max:1,def:.5,step:.01,kind:`range`},{k:`p3`,label:`圆六混合`,min:0,max:1,def:0,step:.01,kind:`range`}]},{id:`RuneRing`,name:`RuneRing`,zh:`符文环`,cat:`pattern`,desc:`符文环`,compId:83,vec:!1,params:[{k:`p0`,label:`半径`,min:.2,max:1.2,def:.72,step:.01,kind:`range`},{k:`p1`,label:`符文数`,min:4,max:48,def:16,step:1,kind:`range`},{k:`p2`,label:`符文高`,min:.02,max:.4,def:.12,step:.005,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.06,def:.008,step:.001,kind:`range`}]},{id:`WovenMesh`,name:`WovenMesh`,zh:`编织网`,cat:`pattern`,desc:`编织网`,compId:84,vec:!1,params:[{k:`p0`,label:`数量`,min:3,max:60,def:14,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.01,max:.5,def:.14,step:.005,kind:`range`}]},{id:`Perforated`,name:`Perforated`,zh:`冲孔板`,cat:`pattern`,desc:`冲孔板`,compId:85,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:40,def:10,step:1,kind:`range`},{k:`p1`,label:`孔径`,min:.05,max:.45,def:.3,step:.005,kind:`range`},{k:`p2`,label:`倒角`,min:.002,max:.15,def:.02,step:.002,kind:`range`},{k:`p3`,label:`行错位`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`SnakeDots`,name:`SnakeDots`,zh:`蛇形点阵`,cat:`pattern`,desc:`蛇形点阵`,compId:86,vec:!1,params:[{k:`p0`,label:`行数`,min:3,max:30,def:12,step:1,kind:`range`},{k:`p1`,label:`点大小`,min:.03,max:.4,def:.2,step:.005,kind:`range`},{k:`p2`,label:`蛇形幅度`,min:0,max:3,def:1.2,step:.05,kind:`range`},{k:`p3`,label:`列数`,min:3,max:30,def:12,step:1,kind:`range`}]},{id:`DiamondGradient`,name:`DiamondGradient`,zh:`菱形渐变`,cat:`gradient`,desc:`菱形渐变`,compId:87,vec:!1,params:[{k:`p0`,label:`尺寸`,min:.1,max:2,def:1,step:.01,kind:`range`},{k:`p1`,label:`幂`,min:.2,max:5,def:1,step:.05,kind:`range`}]},{id:`ShapeGradient`,name:`ShapeGradient`,zh:`形状渐变`,cat:`gradient`,desc:`形状渐变`,compId:88,vec:!1,params:[{k:`p0`,label:`形状`,min:0,max:3,def:0,step:1,kind:`range`},{k:`p1`,label:`尺寸`,min:.1,max:1.6,def:.85,step:.01,kind:`range`},{k:`p2`,label:`衰减`,min:.2,max:5,def:1.2,step:.05,kind:`range`},{k:`p3`,label:`边数`,min:3,max:12,def:6,step:1,kind:`range`}]},{id:`SphericalGradient`,name:`SphericalGradient`,zh:`球形渐变`,cat:`gradient`,desc:`球形渐变`,compId:89,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1.5,def:.95,step:.01,kind:`range`},{k:`p1`,label:`平顶`,min:0,max:.9,def:.22,step:.01,kind:`range`},{k:`p2`,label:`幂`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`RingGradient`,name:`RingGradient`,zh:`环形渐变`,cat:`gradient`,desc:`环形渐变`,compId:90,vec:!1,params:[{k:`p0`,label:`中心半径`,min:0,max:1.3,def:.6,step:.01,kind:`range`},{k:`p1`,label:`宽度`,min:.005,max:.8,def:.3,step:.005,kind:`range`},{k:`p2`,label:`方向`,min:0,max:1,def:1,step:1,kind:`range`}]},{id:`MultiLinear`,name:`MultiLinear`,zh:`多向线性`,cat:`gradient`,desc:`多向线性`,compId:91,vec:!1,params:[{k:`p0`,label:`方向数`,min:2,max:4,def:2,step:1,kind:`range`},{k:`p1`,label:`角度`,min:0,max:6.28,def:0,step:.01,kind:`range`},{k:`p2`,label:`模式`,min:0,max:2,def:1,step:1,kind:`range`}]},{id:`ConeGradient`,name:`ConeGradient`,zh:`锥形渐变`,cat:`gradient`,desc:`锥形渐变`,compId:92,vec:!1,params:[{k:`p0`,label:`起始角`,min:0,max:6.28,def:0,step:.01,kind:`range`},{k:`p1`,label:`扫过角`,min:.2,max:6.28,def:3.14,step:.01,kind:`range`},{k:`p2`,label:`锥尖偏移`,min:0,max:1,def:0,step:.01,kind:`range`}]},{id:`RadialSteps`,name:`RadialSteps`,zh:`径向阶梯`,cat:`gradient`,desc:`径向阶梯`,compId:93,vec:!1,params:[{k:`p0`,label:`阶梯数`,min:2,max:40,def:10,step:1,kind:`range`},{k:`p1`,label:`羽化`,min:0,max:.9,def:.15,step:.01,kind:`range`},{k:`p2`,label:`反转`,min:0,max:1,def:0,step:1,kind:`range`}]},{id:`Perlin`,name:`Perlin`,zh:`柏林噪声`,cat:`noise`,desc:`柏林噪声`,compId:94,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:5,step:.5,kind:`range`},{k:`p1`,label:`八度`,min:1,max:8,def:4,step:1,kind:`range`},{k:`p2`,label:`增益`,min:.2,max:.9,def:.5,step:.01,kind:`range`}]},{id:`Simplex`,name:`Simplex`,zh:`单纯形噪声`,cat:`noise`,desc:`单纯形噪声`,compId:95,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:5,step:.5,kind:`range`},{k:`p1`,label:`八度`,min:1,max:8,def:4,step:1,kind:`range`},{k:`p2`,label:`增益`,min:.2,max:.9,def:.5,step:.01,kind:`range`}]},{id:`Ridged`,name:`Ridged`,zh:`山脊分形`,cat:`noise`,desc:`山脊分形`,compId:96,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:4,step:.5,kind:`range`},{k:`p1`,label:`八度`,min:1,max:8,def:4,step:1,kind:`range`},{k:`p2`,label:`增益`,min:.2,max:.9,def:.5,step:.01,kind:`range`},{k:`p3`,label:`锐度`,min:1,max:5,def:2,step:.1,kind:`range`}]},{id:`Billow`,name:`Billow`,zh:`翻滚云`,cat:`noise`,desc:`翻滚云`,compId:97,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:5,step:.5,kind:`range`},{k:`p1`,label:`八度`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p2`,label:`增益`,min:.2,max:.9,def:.5,step:.01,kind:`range`}]},{id:`Curl`,name:`Curl`,zh:`旋度噪声`,cat:`noise`,desc:`旋度噪声`,compId:98,vec:!0,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:4,step:.5,kind:`range`},{k:`p1`,label:`对比`,min:.2,max:6,def:1.6,step:.1,kind:`range`},{k:`p2`,label:`步长`,min:.005,max:.2,def:.03,step:.005,kind:`range`}]},{id:`Swirl`,name:`Swirl`,zh:`漩涡噪声`,cat:`noise`,desc:`漩涡噪声 · 动态`,compId:99,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:5,step:.5,kind:`range`},{k:`p1`,label:`旋涡强度`,min:0,max:8,def:2.4,step:.05,kind:`range`},{k:`p2`,label:`八度`,min:1,max:8,def:4,step:1,kind:`range`},{k:`p3`,label:`速度`,min:-3,max:3,def:0,step:.05,kind:`range`}]},{id:`Anisotropic`,name:`Anisotropic`,zh:`各向异性噪声`,cat:`noise`,desc:`各向异性噪声`,compId:100,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:5,step:.5,kind:`range`},{k:`p1`,label:`横向拉伸`,min:.02,max:8,def:3,step:.02,kind:`range`},{k:`p2`,label:`纵向拉伸`,min:.02,max:8,def:.4,step:.02,kind:`range`},{k:`p3`,label:`八度`,min:1,max:8,def:4,step:1,kind:`range`}]},{id:`Directional`,name:`Directional`,zh:`定向噪声`,cat:`noise`,desc:`定向噪声`,compId:101,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:5,step:.5,kind:`range`},{k:`p1`,label:`方向`,min:0,max:6.28,def:.2,step:.01,kind:`range`},{k:`p2`,label:`层厚`,min:.05,max:6,def:1.4,step:.05,kind:`range`},{k:`p3`,label:`八度`,min:1,max:8,def:4,step:1,kind:`range`}]},{id:`WhiteNoise`,name:`WhiteNoise`,zh:`白噪声`,cat:`noise`,desc:`白噪声`,compId:102,vec:!1,params:[{k:`p0`,label:`分辨率`,min:4,max:600,def:180,step:1,kind:`range`},{k:`p1`,label:`对比`,min:.1,max:4,def:1.4,step:.05,kind:`range`}]},{id:`BlueNoise`,name:`BlueNoise`,zh:`蓝噪声点`,cat:`noise`,desc:`蓝噪声点`,compId:103,vec:!1,params:[{k:`p0`,label:`缩放`,min:2,max:60,def:14,step:1,kind:`range`},{k:`p1`,label:`点大小`,min:.1,max:1.2,def:.7,step:.01,kind:`range`},{k:`p2`,label:`抖动`,min:.05,max:1,def:.9,step:.01,kind:`range`}]},{id:`WorleyRidge`,name:`WorleyRidge`,zh:`细胞脊线`,cat:`noise`,desc:`细胞脊线`,compId:104,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:6,step:.5,kind:`range`},{k:`p1`,label:`扰动`,min:0,max:1,def:.85,step:.01,kind:`range`},{k:`p2`,label:`锐度`,min:.2,max:5,def:1.2,step:.05,kind:`range`}]},{id:`WorleyBorder`,name:`WorleyBorder`,zh:`可控宽边细胞`,cat:`noise`,desc:`可控宽边细胞`,compId:105,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:6,step:.5,kind:`range`},{k:`p1`,label:`扰动`,min:0,max:1,def:.85,step:.01,kind:`range`},{k:`p2`,label:`边宽`,min:.02,max:.9,def:.3,step:.01,kind:`range`}]},{id:`Gabor`,name:`Gabor`,zh:`加博噪声`,cat:`noise`,desc:`加博噪声`,compId:106,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`频率`,min:.5,max:3,def:1,step:.05,kind:`range`},{k:`p2`,label:`方向数`,min:1,max:6,def:4,step:1,kind:`range`}]},{id:`Crystal`,name:`Crystal`,zh:`晶体`,cat:`noise`,desc:`晶体`,compId:107,vec:!1,params:[{k:`p0`,label:`数量`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`面宽`,min:.01,max:.5,def:.1,step:.005,kind:`range`},{k:`p2`,label:`层数`,min:1,max:12,def:3,step:1,kind:`range`},{k:`p3`,label:`边缘`,min:0,max:.4,def:.06,step:.01,kind:`range`}]},{id:`Creased`,name:`Creased`,zh:`褶皱`,cat:`noise`,desc:`褶皱`,compId:108,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:4,def:3,step:1,kind:`range`},{k:`p2`,label:`扭曲`,min:0,max:1.2,def:.3,step:.01,kind:`range`},{k:`p3`,label:`锐度`,min:.3,max:5,def:1.4,step:.05,kind:`range`}]},{id:`Fluid`,name:`Fluid`,zh:`流体`,cat:`noise`,desc:`流体 · 动态`,compId:109,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:3.5,step:.5,kind:`range`},{k:`p1`,label:`扭曲`,min:0,max:1.5,def:.45,step:.01,kind:`range`},{k:`p2`,label:`对比`,min:.2,max:6,def:1.6,step:.05,kind:`range`},{k:`p3`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`}]},{id:`Plasma`,name:`Plasma`,zh:`等离子`,cat:`noise`,desc:`等离子 · 动态`,compId:110,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:16,def:4,step:.5,kind:`range`},{k:`p1`,label:`速度`,min:-3,max:3,def:.4,step:.05,kind:`range`},{k:`p2`,label:`对比`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`ReactionDiffusion`,name:`ReactionDiffusion`,zh:`反应扩散`,cat:`noise`,desc:`反应扩散`,compId:111,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`阈值`,min:0,max:1,def:.35,step:.01,kind:`range`},{k:`p2`,label:`对比`,min:.5,max:8,def:2.6,step:.1,kind:`range`}]},{id:`DomainWarp`,name:`DomainWarp`,zh:`域扭曲`,cat:`noise`,desc:`域扭曲`,compId:112,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:4,step:.5,kind:`range`},{k:`p1`,label:`扭曲强度`,min:0,max:2,def:.4,step:.01,kind:`range`},{k:`p2`,label:`层数`,min:1,max:8,def:4,step:1,kind:`range`}]},{id:`Clouds`,name:`Clouds`,zh:`云`,cat:`natural`,desc:`云 · 动态`,compId:113,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:16,def:3.5,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p2`,label:`底高`,min:0,max:.6,def:.15,step:.01,kind:`range`},{k:`p3`,label:`对比`,min:.3,max:4,def:1.2,step:.05,kind:`range`},{k:`p4`,label:`扭曲`,min:0,max:1,def:.3,step:.01,kind:`range`}]},{id:`Smoke`,name:`Smoke`,zh:`烟`,cat:`natural`,desc:`烟 · 动态`,compId:114,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:14,def:3,step:.5,kind:`range`},{k:`p1`,label:`拉伸`,min:.05,max:2,def:.4,step:.05,kind:`range`},{k:`p2`,label:`扩散半径`,min:.1,max:1.4,def:.6,step:.01,kind:`range`},{k:`p3`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`}]},{id:`Fire`,name:`Fire`,zh:`火焰`,cat:`natural`,desc:`火焰 · 动态`,compId:115,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:14,def:3.5,step:.5,kind:`range`},{k:`p1`,label:`拉伸`,min:.1,max:2,def:.5,step:.05,kind:`range`},{k:`p2`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p3`,label:`强度`,min:.2,max:3,def:1.1,step:.05,kind:`range`}]},{id:`Water`,name:`Water`,zh:`水面波纹`,cat:`natural`,desc:`水面波纹 · 动态`,compId:116,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`速度`,min:0,max:3,def:.5,step:.05,kind:`range`},{k:`p2`,label:`交叉`,min:0,max:2,def:.8,step:.05,kind:`range`},{k:`p3`,label:`锐度`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`Caustics`,name:`Caustics`,zh:`焦散`,cat:`natural`,desc:`焦散 · 动态`,compId:117,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:6,step:.5,kind:`range`},{k:`p1`,label:`锐度`,min:.3,max:6,def:2.4,step:.05,kind:`range`},{k:`p2`,label:`速度`,min:0,max:2,def:.25,step:.02,kind:`range`}]},{id:`Wood`,name:`Wood`,zh:`木纹`,cat:`natural`,desc:`木纹`,compId:118,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:14,def:4,step:.5,kind:`range`},{k:`p1`,label:`年轮密度`,min:2,max:60,def:18,step:1,kind:`range`},{k:`p2`,label:`扭曲`,min:0,max:1,def:.35,step:.01,kind:`range`},{k:`p3`,label:`对比`,min:.2,max:4,def:1.2,step:.05,kind:`range`}]},{id:`Marble`,name:`Marble`,zh:`大理石`,cat:`natural`,desc:`大理石`,compId:119,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:14,def:4,step:.5,kind:`range`},{k:`p1`,label:`纹理密度`,min:2,max:60,def:12,step:1,kind:`range`},{k:`p2`,label:`扭曲`,min:0,max:1.5,def:.5,step:.01,kind:`range`}]},{id:`Rust`,name:`Rust`,zh:`锈蚀`,cat:`natural`,desc:`锈蚀`,compId:120,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:6,step:.5,kind:`range`},{k:`p1`,label:`阈值`,min:0,max:1,def:.42,step:.01,kind:`range`},{k:`p2`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`}]},{id:`DirtGrunge`,name:`DirtGrunge`,zh:`污渍`,cat:`natural`,desc:`污渍`,compId:121,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p2`,label:`阈值`,min:0,max:1,def:.35,step:.01,kind:`range`},{k:`p3`,label:`对比`,min:.3,max:6,def:2.2,step:.05,kind:`range`}]},{id:`Splotch`,name:`Splotch`,zh:`水渍`,cat:`natural`,desc:`水渍`,compId:122,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:7,step:1,kind:`range`},{k:`p1`,label:`大小`,min:.1,max:1.2,def:.6,step:.01,kind:`range`},{k:`p2`,label:`边缘扰动`,min:0,max:1,def:.45,step:.01,kind:`range`},{k:`p3`,label:`密度`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`Moss`,name:`Moss`,zh:`苔藓`,cat:`natural`,desc:`苔藓`,compId:123,vec:!1,params:[{k:`p0`,label:`数量`,min:1,max:20,def:7,step:.5,kind:`range`},{k:`p1`,label:`聚簇紧度`,min:.5,max:4,def:1.8,step:.05,kind:`range`},{k:`p2`,label:`覆盖`,min:.05,max:1,def:.42,step:.01,kind:`range`}]},{id:`Stone`,name:`Stone`,zh:`岩石`,cat:`natural`,desc:`岩石`,compId:124,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p2`,label:`对比`,min:.3,max:6,def:2,step:.05,kind:`range`},{k:`p3`,label:`阈值`,min:0,max:1,def:.35,step:.01,kind:`range`}]},{id:`Gravel`,name:`Gravel`,zh:`碎石`,cat:`natural`,desc:`碎石`,compId:125,vec:!1,params:[{k:`p0`,label:`数量`,min:1,max:24,def:8,step:.5,kind:`range`},{k:`p1`,label:`锐度`,min:.2,max:5,def:1.6,step:.05,kind:`range`},{k:`p2`,label:`扰动`,min:0,max:1,def:.8,step:.01,kind:`range`}]},{id:`Sand`,name:`Sand`,zh:`沙粒`,cat:`natural`,desc:`沙粒`,compId:126,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:16,def:4,step:.5,kind:`range`},{k:`p1`,label:`颗粒`,min:4,max:600,def:220,step:4,kind:`range`},{k:`p2`,label:`风纹`,min:0,max:1,def:.6,step:.01,kind:`range`}]},{id:`SnowIce`,name:`SnowIce`,zh:`雪冰`,cat:`natural`,desc:`雪冰`,compId:127,vec:!1,params:[{k:`p0`,label:`模式`,min:0,max:1,def:0,step:1,kind:`range`},{k:`p1`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p2`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p3`,label:`对比`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`FurGrass`,name:`FurGrass`,zh:`毛皮草`,cat:`natural`,desc:`毛皮草`,compId:128,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:8,step:.5,kind:`range`},{k:`p1`,label:`方向`,min:0,max:6.28,def:1.57,step:.01,kind:`range`},{k:`p2`,label:`拉伸`,min:.02,max:4,def:.35,step:.02,kind:`range`},{k:`p3`,label:`根部渐变`,min:0,max:1,def:.7,step:.01,kind:`range`}]},{id:`Fibers`,name:`Fibers`,zh:`纤维`,cat:`natural`,desc:`纤维`,compId:129,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:7,step:.5,kind:`range`},{k:`p1`,label:`拉伸`,min:.02,max:.6,def:.07,step:.002,kind:`range`},{k:`p2`,label:`对比`,min:.3,max:6,def:2,step:.05,kind:`range`}]},{id:`Leather`,name:`Leather`,zh:`皮革`,cat:`natural`,desc:`皮革`,compId:130,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:9,step:.5,kind:`range`},{k:`p1`,label:`颗粒`,min:0,max:1,def:.45,step:.01,kind:`range`},{k:`p2`,label:`对比`,min:.3,max:4,def:1.3,step:.05,kind:`range`}]},{id:`Paper`,name:`Paper`,zh:`纸张`,cat:`natural`,desc:`纸张`,compId:131,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:24,def:7,step:.5,kind:`range`},{k:`p1`,label:`纤维`,min:0,max:1,def:.35,step:.01,kind:`range`},{k:`p2`,label:`起伏`,min:0,max:1,def:.25,step:.01,kind:`range`}]},{id:`Scratch`,name:`Scratch`,zh:`刮痕`,cat:`natural`,desc:`刮痕`,compId:132,vec:!1,params:[{k:`p0`,label:`条数`,min:1,max:24,def:10,step:1,kind:`range`},{k:`p1`,label:`长度`,min:.1,max:1.2,def:.7,step:.01,kind:`range`},{k:`p2`,label:`宽度`,min:.001,max:.04,def:.006,step:.001,kind:`range`},{k:`p3`,label:`强度`,min:.2,max:1,def:.85,step:.01,kind:`range`}]},{id:`Speckle`,name:`Speckle`,zh:`斑点`,cat:`natural`,desc:`斑点`,compId:133,vec:!1,params:[{k:`p0`,label:`分辨率`,min:8,max:600,def:72,step:4,kind:`range`},{k:`p1`,label:`密度`,min:0,max:1,def:.22,step:.01,kind:`range`},{k:`p2`,label:`点大小`,min:.02,max:.45,def:.4,step:.005,kind:`range`}]},{id:`Splatter`,name:`Splatter`,zh:`泼溅`,cat:`natural`,desc:`泼溅`,compId:134,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:8,step:1,kind:`range`},{k:`p1`,label:`覆盖`,min:0,max:1,def:.5,step:.01,kind:`range`},{k:`p2`,label:`尺寸`,min:.05,max:.6,def:.16,step:.005,kind:`range`},{k:`p3`,label:`融合`,min:.005,max:.3,def:.06,step:.005,kind:`range`}]},{id:`ScaleKeratin`,name:`ScaleKeratin`,zh:`甲壳纹`,cat:`natural`,desc:`甲壳纹`,compId:135,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:24,def:9,step:1,kind:`range`},{k:`p1`,label:`光泽`,min:0,max:1,def:.55,step:.01,kind:`range`},{k:`p2`,label:`描边宽`,min:.002,max:.1,def:.016,step:.002,kind:`range`},{k:`p3`,label:`行错位`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`Tendril`,name:`Tendril`,zh:`藤蔓血丝`,cat:`natural`,desc:`藤蔓血丝`,compId:136,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p2`,label:`线宽`,min:.04,max:.6,def:.2,step:.01,kind:`range`},{k:`p3`,label:`扭曲`,min:0,max:1.5,def:.35,step:.01,kind:`range`}]},{id:`Glitch`,name:`Glitch`,zh:`故障条纹`,cat:`digital`,desc:`故障条纹 · 动态`,compId:137,vec:!1,params:[{k:`p0`,label:`行数`,min:4,max:200,def:40,step:1,kind:`range`},{k:`p1`,label:`错位量`,min:0,max:.5,def:.12,step:.005,kind:`range`},{k:`p2`,label:`概率`,min:0,max:1,def:.35,step:.01,kind:`range`},{k:`p3`,label:`块密度`,min:2,max:60,def:14,step:1,kind:`range`}]},{id:`Matrix`,name:`Matrix`,zh:`数字雨`,cat:`digital`,desc:`数字雨 · 动态`,compId:138,vec:!1,params:[{k:`p0`,label:`列数`,min:4,max:60,def:18,step:1,kind:`range`},{k:`p1`,label:`速度`,min:0,max:3,def:.8,step:.05,kind:`range`},{k:`p2`,label:`拖尾`,min:.1,max:2,def:.6,step:.05,kind:`range`},{k:`p3`,label:`字号`,min:4,max:30,def:12,step:1,kind:`range`}]},{id:`Hologram`,name:`Hologram`,zh:`全息扫描`,cat:`digital`,desc:`全息扫描 · 动态`,compId:139,vec:!1,params:[{k:`p0`,label:`扫描线数`,min:40,max:600,def:220,step:4,kind:`range`},{k:`p1`,label:`扫描带宽度`,min:.005,max:.3,def:.05,step:.005,kind:`range`},{k:`p2`,label:`扫描速度`,min:0,max:3,def:.5,step:.05,kind:`range`},{k:`p3`,label:`抖动`,min:0,max:.2,def:.05,step:.005,kind:`range`}]},{id:`HudFrame`,name:`HudFrame`,zh:`HUD框线`,cat:`digital`,desc:`HUD框线`,compId:140,vec:!1,params:[{k:`p0`,label:`边框宽`,min:.002,max:.05,def:.006,step:.001,kind:`range`},{k:`p1`,label:`角括号长`,min:.02,max:.3,def:.12,step:.005,kind:`range`},{k:`p2`,label:`刻度数`,min:2,max:60,def:20,step:1,kind:`range`},{k:`p3`,label:`内缩`,min:0,max:.25,def:.06,step:.005,kind:`range`}]},{id:`DataStream`,name:`DataStream`,zh:`数据流`,cat:`digital`,desc:`数据流 · 动态`,compId:141,vec:!1,params:[{k:`p0`,label:`行数`,min:4,max:80,def:22,step:1,kind:`range`},{k:`p1`,label:`段长`,min:.02,max:.8,def:.25,step:.005,kind:`range`},{k:`p2`,label:`密度`,min:2,max:60,def:14,step:1,kind:`range`},{k:`p3`,label:`速度`,min:0,max:3,def:.6,step:.05,kind:`range`}]},{id:`Barcode`,name:`Barcode`,zh:`条码`,cat:`digital`,desc:`条码`,compId:142,vec:!1,params:[{k:`p0`,label:`条数`,min:4,max:80,def:24,step:1,kind:`range`},{k:`p1`,label:`条宽`,min:.1,max:1,def:.6,step:.01,kind:`range`},{k:`p2`,label:`对比`,min:.2,max:3,def:1,step:.05,kind:`range`}]},{id:`PerspectiveGrid`,name:`PerspectiveGrid`,zh:`透视网格`,cat:`digital`,desc:`透视网格`,compId:143,vec:!1,params:[{k:`p0`,label:`地平线`,min:0,max:.9,def:.45,step:.005,kind:`range`},{k:`p1`,label:`纵深密度`,min:.2,max:8,def:2,step:.05,kind:`range`},{k:`p2`,label:`横向密度`,min:.5,max:12,def:3,step:.1,kind:`range`},{k:`p3`,label:`线宽`,min:.01,max:.4,def:.1,step:.005,kind:`range`}]},{id:`RandomBlocks`,name:`RandomBlocks`,zh:`随机方块`,cat:`digital`,desc:`随机方块`,compId:144,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:40,def:12,step:1,kind:`range`},{k:`p1`,label:`概率`,min:0,max:1,def:.5,step:.01,kind:`range`},{k:`p2`,label:`间隙`,min:0,max:.45,def:.06,step:.005,kind:`range`}]},{id:`BinaryNoise`,name:`BinaryNoise`,zh:`二进制噪块`,cat:`digital`,desc:`二进制噪块 · 动态`,compId:145,vec:!1,params:[{k:`p0`,label:`字数`,min:4,max:60,def:20,step:1,kind:`range`},{k:`p1`,label:`显示密度`,min:0,max:1,def:.4,step:.01,kind:`range`},{k:`p2`,label:`滚动速度`,min:0,max:3,def:.6,step:.05,kind:`range`},{k:`p3`,label:`对比`,min:.3,max:3,def:1,step:.05,kind:`range`}]},{id:`ConcentricUI`,name:`ConcentricUI`,zh:`同心仪表`,cat:`digital`,desc:`同心仪表 · 动态`,compId:146,vec:!1,params:[{k:`p0`,label:`环数`,min:1,max:8,def:4,step:1,kind:`range`},{k:`p1`,label:`缺口宽度`,min:0,max:.6,def:.25,step:.01,kind:`range`},{k:`p2`,label:`刻度数`,min:3,max:48,def:12,step:1,kind:`range`},{k:`p3`,label:`旋转速度`,min:-2,max:2,def:.25,step:.05,kind:`range`}]},{id:`Lightning`,name:`Lightning`,zh:`闪电主干`,cat:`energy`,desc:`闪电主干 · 动态`,compId:147,vec:!1,params:[{k:`p0`,label:`抖动幅度`,min:0,max:.5,def:.13,step:.005,kind:`range`},{k:`p1`,label:`抖动频率`,min:.5,max:14,def:4,step:.1,kind:`range`},{k:`p2`,label:`线宽`,min:.002,max:.08,def:.014,step:.001,kind:`range`},{k:`p3`,label:`种子`,min:0,max:20,def:1,step:.1,kind:`range`},{k:`p4`,label:`流动速度`,min:-2,max:2,def:.3,step:.05,kind:`range`}]},{id:`LightningBranch`,name:`LightningBranch`,zh:`闪电分叉`,cat:`energy`,desc:`闪电分叉 · 动态`,compId:148,vec:!1,params:[{k:`p0`,label:`抖动幅度`,min:0,max:.5,def:.12,step:.005,kind:`range`},{k:`p1`,label:`抖动频率`,min:.5,max:14,def:4,step:.1,kind:`range`},{k:`p2`,label:`线宽`,min:.002,max:.06,def:.012,step:.001,kind:`range`},{k:`p3`,label:`分支数`,min:1,max:10,def:4,step:1,kind:`range`}]},{id:`Arc`,name:`Arc`,zh:`电弧`,cat:`energy`,desc:`电弧 · 动态`,compId:149,vec:!1,params:[{k:`p0`,label:`抖动幅度`,min:0,max:.4,def:.1,step:.005,kind:`range`},{k:`p1`,label:`抖动频率`,min:.5,max:20,def:6,step:.1,kind:`range`},{k:`p2`,label:`线宽`,min:.002,max:.06,def:.012,step:.001,kind:`range`},{k:`p3`,label:`断点概率`,min:0,max:.9,def:.35,step:.01,kind:`range`}]},{id:`ElectricField`,name:`ElectricField`,zh:`电场放射`,cat:`energy`,desc:`电场放射 · 动态`,compId:150,vec:!1,params:[{k:`p0`,label:`条数`,min:2,max:24,def:8,step:1,kind:`range`},{k:`p1`,label:`抖动`,min:0,max:2,def:.5,step:.02,kind:`range`},{k:`p2`,label:`线宽`,min:.002,max:.06,def:.012,step:.001,kind:`range`},{k:`p3`,label:`长度`,min:.1,max:1.4,def:.75,step:.01,kind:`range`}]},{id:`EnergyBeam`,name:`EnergyBeam`,zh:`能量束`,cat:`energy`,desc:`能量束`,compId:151,vec:!1,params:[{k:`p0`,label:`宽度`,min:.01,max:.5,def:.09,step:.005,kind:`range`},{k:`p1`,label:`核心比`,min:.01,max:.6,def:.16,step:.005,kind:`range`},{k:`p2`,label:`外晕`,min:0,max:3,def:1.2,step:.05,kind:`range`},{k:`p3`,label:`柔和`,min:.005,max:.4,def:.06,step:.005,kind:`range`}]},{id:`Trail`,name:`Trail`,zh:`拖尾`,cat:`energy`,desc:`拖尾`,compId:152,vec:!1,params:[{k:`p0`,label:`长度`,min:.1,max:1.4,def:.9,step:.01,kind:`range`},{k:`p1`,label:`宽度`,min:.005,max:.5,def:.1,step:.005,kind:`range`},{k:`p2`,label:`收窄`,min:0,max:1,def:.7,step:.01,kind:`range`},{k:`p3`,label:`角度`,min:0,max:6.28,def:0,step:.01,kind:`range`}]},{id:`SpeedLines`,name:`SpeedLines`,zh:`速度线`,cat:`energy`,desc:`速度线 · 动态`,compId:153,vec:!1,params:[{k:`p0`,label:`条数`,min:8,max:120,def:34,step:1,kind:`range`},{k:`p1`,label:`长度随比`,min:.05,max:1,def:.7,step:.01,kind:`range`},{k:`p2`,label:`线宽`,min:.05,max:1,def:.35,step:.01,kind:`range`},{k:`p3`,label:`速度`,min:-3,max:3,def:.8,step:.05,kind:`range`}]},{id:`ImpactCrack`,name:`ImpactCrack`,zh:`冲击裂纹`,cat:`energy`,desc:`冲击裂纹`,compId:154,vec:!1,params:[{k:`p0`,label:`分支数`,min:2,max:24,def:8,step:1,kind:`range`},{k:`p1`,label:`长度`,min:.1,max:1.4,def:.85,step:.01,kind:`range`},{k:`p2`,label:`抖动`,min:0,max:.12,def:.03,step:.002,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.06,def:.01,step:.001,kind:`range`}]},{id:`Shatter`,name:`Shatter`,zh:`破碎片`,cat:`energy`,desc:`破碎片`,compId:155,vec:!1,params:[{k:`p0`,label:`数量`,min:1,max:20,def:6,step:.5,kind:`range`},{k:`p1`,label:`扩散`,min:0,max:3,def:1.4,step:.05,kind:`range`},{k:`p2`,label:`扰动`,min:0,max:1,def:.85,step:.01,kind:`range`}]},{id:`ShockwaveFlat`,name:`ShockwaveFlat`,zh:`冲击波面`,cat:`energy`,desc:`冲击波面`,compId:156,vec:!1,params:[{k:`p0`,label:`位置`,min:-.2,max:1.2,def:.45,step:.01,kind:`range`},{k:`p1`,label:`厚度`,min:.005,max:.3,def:.05,step:.005,kind:`range`},{k:`p2`,label:`强度`,min:.1,max:3,def:1.2,step:.05,kind:`range`},{k:`p3`,label:`扰流`,min:0,max:.4,def:.12,step:.005,kind:`range`}]},{id:`MagicCircle`,name:`MagicCircle`,zh:`魔法阵`,cat:`energy`,desc:`魔法阵 · 动态`,compId:157,vec:!1,params:[{k:`p0`,label:`半径`,min:.3,max:1.2,def:.86,step:.01,kind:`range`},{k:`p1`,label:`多边形边数`,min:3,max:12,def:6,step:1,kind:`range`},{k:`p2`,label:`符文数`,min:4,max:40,def:16,step:1,kind:`range`},{k:`p3`,label:`线宽`,min:.001,max:.04,def:.006,step:.001,kind:`range`},{k:`p4`,label:`旋转速度`,min:-2,max:2,def:.15,step:.05,kind:`range`}]},{id:`Slash`,name:`Slash`,zh:`刀光`,cat:`energy`,desc:`刀光`,compId:158,vec:!1,params:[{k:`p0`,label:`曲率`,min:-2,max:2,def:.9,step:.05,kind:`range`},{k:`p1`,label:`线宽`,min:.005,max:.4,def:.09,step:.005,kind:`range`},{k:`p2`,label:`长度`,min:.2,max:1.6,def:1.1,step:.01,kind:`range`},{k:`p3`,label:`角度`,min:0,max:6.28,def:.5,step:.01,kind:`range`}]},{id:`Swipe`,name:`Swipe`,zh:`扫光`,cat:`energy`,desc:`扫光 · 动态`,compId:159,vec:!1,params:[{k:`p0`,label:`位置`,min:-.3,max:1.3,def:.5,step:.01,kind:`range`},{k:`p1`,label:`宽度`,min:.01,max:.6,def:.09,step:.005,kind:`range`},{k:`p2`,label:`角度`,min:0,max:6.28,def:0,step:.01,kind:`range`},{k:`p3`,label:`柔和`,min:.1,max:1,def:.7,step:.01,kind:`range`}]},{id:`ExplosionSpikes`,name:`ExplosionSpikes`,zh:`爆炸尖刺`,cat:`energy`,desc:`爆炸尖刺`,compId:160,vec:!1,params:[{k:`p0`,label:`数量`,min:3,max:40,def:14,step:1,kind:`range`},{k:`p1`,label:`长度`,min:.1,max:1.5,def:.95,step:.01,kind:`range`},{k:`p2`,label:`长度随机`,min:0,max:1,def:.6,step:.01,kind:`range`},{k:`p3`,label:`底宽`,min:.005,max:.3,def:.05,step:.002,kind:`range`}]},{id:`SmokePuff`,name:`SmokePuff`,zh:`烟团`,cat:`energy`,desc:`烟团`,compId:161,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1.2,def:.62,step:.01,kind:`range`},{k:`p1`,label:`扰动`,min:0,max:.5,def:.2,step:.005,kind:`range`},{k:`p2`,label:`频率`,min:.5,max:14,def:3.6,step:.1,kind:`range`},{k:`p3`,label:`内部密度`,min:0,max:1,def:.6,step:.01,kind:`range`}]},{id:`FlameShape`,name:`FlameShape`,zh:`火焰轮廓`,cat:`energy`,desc:`火焰轮廓 · 动态`,compId:162,vec:!1,params:[{k:`p0`,label:`高度`,min:.2,max:1.4,def:.9,step:.01,kind:`range`},{k:`p1`,label:`宽度`,min:.05,max:.9,def:.34,step:.005,kind:`range`},{k:`p2`,label:`撕裂`,min:0,max:.5,def:.16,step:.005,kind:`range`},{k:`p3`,label:`频率`,min:1,max:20,def:7,step:.5,kind:`range`}]},{id:`PlasmaBall`,name:`PlasmaBall`,zh:`等离子球`,cat:`energy`,desc:`等离子球 · 动态`,compId:163,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1,def:.6,step:.01,kind:`range`},{k:`p1`,label:`电弧数`,min:3,max:24,def:9,step:1,kind:`range`},{k:`p2`,label:`抖动`,min:.05,max:3,def:.7,step:.05,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.05,def:.01,step:.001,kind:`range`}]},{id:`Portal`,name:`Portal`,zh:`传送门`,cat:`energy`,desc:`传送门 · 动态`,compId:164,vec:!1,params:[{k:`p0`,label:`半径`,min:.2,max:1.1,def:.7,step:.01,kind:`range`},{k:`p1`,label:`漩涡强度`,min:0,max:12,def:4,step:.1,kind:`range`},{k:`p2`,label:`速度`,min:-3,max:3,def:.8,step:.05,kind:`range`},{k:`p3`,label:`环厚`,min:.01,max:.3,def:.06,step:.005,kind:`range`}]},{id:`DissolveNoise`,name:`DissolveNoise`,zh:`溶解噪声`,cat:`energy`,desc:`溶解噪声 · 动态`,compId:165,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`阈值`,min:0,max:1,def:.5,step:.01,kind:`range`},{k:`p2`,label:`边缘宽度`,min:.002,max:.3,def:.04,step:.002,kind:`range`},{k:`p3`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`}]},{id:`Fireflies`,name:`Fireflies`,zh:`萤火`,cat:`energy`,desc:`萤火 · 动态`,compId:166,vec:!1,params:[{k:`p0`,label:`数量`,min:2,max:40,def:10,step:1,kind:`range`},{k:`p1`,label:`大小`,min:.01,max:.25,def:.05,step:.002,kind:`range`},{k:`p2`,label:`大小随机`,min:0,max:1,def:.7,step:.01,kind:`range`},{k:`p3`,label:`闪烁速度`,min:0,max:3,def:.8,step:.05,kind:`range`}]},{id:`Starfield`,name:`Starfield`,zh:`星场`,cat:`energy`,desc:`星场 · 动态`,compId:167,vec:!1,params:[{k:`p0`,label:`密度`,min:0,max:1,def:.22,step:.01,kind:`range`},{k:`p1`,label:`大小`,min:.005,max:.15,def:.05,step:.002,kind:`range`},{k:`p2`,label:`闪烁`,min:0,max:1,def:.6,step:.01,kind:`range`},{k:`p3`,label:`层数`,min:1,max:3,def:3,step:1,kind:`range`}]},{id:`EnergyRing`,name:`EnergyRing`,zh:`能量环`,cat:`energy`,desc:`能量环 · 动态`,compId:168,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1.2,def:.72,step:.01,kind:`range`},{k:`p1`,label:`环厚`,min:.005,max:.5,def:.09,step:.005,kind:`range`},{k:`p2`,label:`缺口数`,min:1,max:24,def:6,step:1,kind:`range`},{k:`p3`,label:`旋转速度`,min:-3,max:3,def:.4,step:.05,kind:`range`}]},{id:`VortexSpiral`,name:`VortexSpiral`,zh:`螺旋涡`,cat:`energy`,desc:`螺旋涡 · 动态`,compId:169,vec:!1,params:[{k:`p0`,label:`圈数`,min:.5,max:12,def:3,step:.1,kind:`range`},{k:`p1`,label:`线宽`,min:.01,max:.5,def:.1,step:.005,kind:`range`},{k:`p2`,label:`收窄`,min:.2,max:3,def:1,step:.05,kind:`range`},{k:`p3`,label:`速度`,min:-3,max:3,def:.5,step:.05,kind:`range`}]},{id:`MuzzleFlash`,name:`MuzzleFlash`,zh:`枪口闪光`,cat:`energy`,desc:`枪口闪光`,compId:170,vec:!1,params:[{k:`p0`,label:`半径`,min:.05,max:.8,def:.28,step:.01,kind:`range`},{k:`p1`,label:`尖刺数`,min:3,max:24,def:8,step:1,kind:`range`},{k:`p2`,label:`尖刺长`,min:0,max:2,def:1.1,step:.05,kind:`range`},{k:`p3`,label:`外晕`,min:0,max:2,def:.85,step:.05,kind:`range`}]},{id:`FlowMap`,name:`FlowMap`,zh:`流动图`,cat:`vector`,desc:`流动图`,compId:171,vec:!0,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:4,step:.5,kind:`range`},{k:`p1`,label:`强度`,min:.2,max:6,def:1.6,step:.1,kind:`range`}]},{id:`TurbulenceMap`,name:`TurbulenceMap`,zh:`扰流图`,cat:`vector`,desc:`扰流图`,compId:172,vec:!0,params:[{k:`p0`,label:`缩放`,min:1,max:16,def:3,step:.5,kind:`range`},{k:`p1`,label:`强度`,min:.2,max:6,def:1.4,step:.1,kind:`range`},{k:`p2`,label:`层数`,min:1,max:4,def:3,step:1,kind:`range`}]},{id:`RadialFlow`,name:`RadialFlow`,zh:`径向流`,cat:`vector`,desc:`径向流`,compId:173,vec:!0,params:[{k:`p0`,label:`强度`,min:0,max:3,def:1,step:.05,kind:`range`},{k:`p1`,label:`方向`,min:0,max:1,def:0,step:1,kind:`range`},{k:`p2`,label:`衰减半径`,min:.2,max:1.6,def:1.1,step:.01,kind:`range`}]},{id:`VortexFlow`,name:`VortexFlow`,zh:`旋涡流`,cat:`vector`,desc:`旋涡流`,compId:174,vec:!0,params:[{k:`p0`,label:`强度`,min:0,max:3,def:1,step:.05,kind:`range`},{k:`p1`,label:`衰减半径`,min:.2,max:1.6,def:1,step:.01,kind:`range`},{k:`p2`,label:`旋转`,min:0,max:6.28,def:0,step:.01,kind:`range`}]},{id:`DirectionalFlow`,name:`DirectionalFlow`,zh:`单向流`,cat:`vector`,desc:`单向流`,compId:175,vec:!0,params:[{k:`p0`,label:`角度`,min:0,max:6.28,def:0,step:.01,kind:`range`},{k:`p1`,label:`扰动`,min:0,max:3.14,def:.9,step:.02,kind:`range`},{k:`p2`,label:`缩放`,min:1,max:16,def:5,step:.5,kind:`range`}]},{id:`PolarFlow`,name:`PolarFlow`,zh:`极坐标流`,cat:`vector`,desc:`极坐标流`,compId:176,vec:!0,params:[{k:`p0`,label:`环流比`,min:0,max:1,def:.75,step:.01,kind:`range`},{k:`p1`,label:`环密度`,min:.5,max:12,def:4,step:.1,kind:`range`},{k:`p2`,label:`强度`,min:.2,max:2,def:1,step:.05,kind:`range`}]},{id:`HeightNormal`,name:`HeightNormal`,zh:`高度转法线`,cat:`vector`,desc:`高度转法线`,compId:177,vec:!0,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p2`,label:`强度`,min:.1,max:6,def:1.6,step:.05,kind:`range`}]},{id:`VectorWarp`,name:`VectorWarp`,zh:`矢量扭曲`,cat:`vector`,desc:`矢量扭曲`,compId:178,vec:!0,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:6,step:.5,kind:`range`},{k:`p1`,label:`扭曲强度`,min:0,max:1.5,def:.35,step:.01,kind:`range`},{k:`p2`,label:`网格密度`,min:1,max:20,def:6,step:.5,kind:`range`}]},{id:`Displacement`,name:`Displacement`,zh:`置换向量`,cat:`vector`,desc:`置换向量`,compId:179,vec:!0,params:[{k:`p0`,label:`缩放`,min:1,max:16,def:4,step:.5,kind:`range`},{k:`p1`,label:`强度`,min:0,max:1,def:1,step:.01,kind:`range`},{k:`p2`,label:`Z强度`,min:0,max:1,def:.5,step:.01,kind:`range`}]},{id:`PositionGradient`,name:`PositionGradient`,zh:`位置梯度`,cat:`vector`,desc:`位置梯度`,compId:180,vec:!0,params:[{k:`p0`,label:`模式`,min:0,max:1,def:0,step:1,kind:`range`},{k:`p1`,label:`缩放`,min:.2,max:2,def:1,step:.01,kind:`range`}]},{id:`ErosionMask`,name:`ErosionMask`,zh:`侵蚀遮罩`,cat:`mask`,desc:`侵蚀遮罩 · 动态`,compId:181,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`阈值`,min:0,max:1,def:.5,step:.01,kind:`range`},{k:`p2`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p3`,label:`反转`,min:0,max:1,def:0,step:1,kind:`range`}]},{id:`RadialErosion`,name:`RadialErosion`,zh:`径向侵蚀`,cat:`mask`,desc:`径向侵蚀 · 动态`,compId:182,vec:!1,params:[{k:`p0`,label:`半径`,min:.1,max:1.4,def:.42,step:.01,kind:`range`},{k:`p1`,label:`噪声缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p2`,label:`混合`,min:0,max:1,def:.35,step:.01,kind:`range`},{k:`p3`,label:`羽化`,min:.005,max:.4,def:.08,step:.005,kind:`range`}]},{id:`DissolveEdge`,name:`DissolveEdge`,zh:`溶解亮边`,cat:`mask`,desc:`溶解亮边`,compId:183,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:20,def:5,step:.5,kind:`range`},{k:`p1`,label:`阈值`,min:0,max:1,def:.5,step:.01,kind:`range`},{k:`p2`,label:`边宽`,min:.002,max:.3,def:.03,step:.002,kind:`range`},{k:`p3`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`}]},{id:`SDFShapeMask`,name:`SDFShapeMask`,zh:`形状距离场`,cat:`mask`,desc:`形状距离场`,compId:185,vec:!1,params:[{k:`p0`,label:`形状`,min:0,max:3,def:0,step:1,kind:`range`},{k:`p1`,label:`尺寸`,min:.05,max:1.3,def:.42,step:.01,kind:`range`},{k:`p2`,label:`边数`,min:3,max:12,def:6,step:1,kind:`range`},{k:`p3`,label:`实心`,min:0,max:1,def:1,step:1,kind:`range`}]},{id:`EdgeMask`,name:`EdgeMask`,zh:`边缘遮罩`,cat:`mask`,desc:`边缘遮罩`,compId:186,vec:!1,params:[{k:`p0`,label:`形状`,min:0,max:3,def:0,step:1,kind:`range`},{k:`p1`,label:`尺寸`,min:.05,max:1.3,def:.7,step:.01,kind:`range`},{k:`p2`,label:`边宽`,min:.002,max:.2,def:.02,step:.002,kind:`range`},{k:`p3`,label:`边数`,min:3,max:12,def:6,step:1,kind:`range`}]},{id:`ThicknessMask`,name:`ThicknessMask`,zh:`厚度遮罩`,cat:`mask`,desc:`厚度遮罩`,compId:187,vec:!1,params:[{k:`p0`,label:`形状`,min:0,max:3,def:0,step:1,kind:`range`},{k:`p1`,label:`尺寸`,min:.05,max:1.3,def:.7,step:.01,kind:`range`},{k:`p2`,label:`幂`,min:.2,max:6,def:1,step:.05,kind:`range`},{k:`p3`,label:`边数`,min:3,max:12,def:6,step:1,kind:`range`}]},{id:`FresnelMask`,name:`FresnelMask`,zh:`菲涅尔遮罩`,cat:`mask`,desc:`菲涅尔遮罩`,compId:188,vec:!1,params:[{k:`p0`,label:`球半径`,min:.1,max:1.3,def:.8,step:.01,kind:`range`},{k:`p1`,label:`边缘宽度`,min:.005,max:.6,def:.22,step:.005,kind:`range`},{k:`p2`,label:`锐度`,min:.2,max:6,def:1.2,step:.05,kind:`range`}]},{id:`GradientRamp`,name:`GradientRamp`,zh:`渐变重映射`,cat:`mask`,desc:`渐变重映射`,compId:189,vec:!1,params:[{k:`p0`,label:`输入低`,min:0,max:.9,def:0,step:.01,kind:`range`},{k:`p1`,label:`输入高`,min:.1,max:1,def:1,step:.01,kind:`range`},{k:`p2`,label:`伽马`,min:.05,max:6,def:1,step:.05,kind:`range`},{k:`p3`,label:`来源`,min:0,max:2,def:0,step:1,kind:`range`}]},{id:`Moire`,name:`Moire`,zh:`莫尔干涉`,cat:`pattern`,desc:`莫尔干涉`,compId:191,vec:!1,params:[{k:`p0`,label:`频率`,min:10,max:120,def:48,step:1,kind:`range`},{k:`p1`,label:`角度`,min:0,max:.3,def:.06,step:.002,kind:`range`},{k:`p2`,label:`频差`,min:0,max:.3,def:.05,step:.005,kind:`range`},{k:`p3`,label:`对比`,min:.2,max:4,def:1.2,step:.05,kind:`range`}]},{id:`Fingerprint`,name:`Fingerprint`,zh:`指纹`,cat:`pattern`,desc:`指纹`,compId:192,vec:!1,params:[{k:`p0`,label:`扭曲缩放`,min:1,max:8,def:3,step:.5,kind:`range`},{k:`p1`,label:`扭曲量`,min:0,max:.08,def:.025,step:.002,kind:`range`},{k:`p2`,label:`环密度`,min:8,max:80,def:30,step:1,kind:`range`},{k:`p3`,label:`锐度`,min:0,max:1,def:.7,step:.05,kind:`range`}]},{id:`DottedWave`,name:`DottedWave`,zh:`波浪点阵`,cat:`pattern`,desc:`波浪点阵 · 动态`,compId:193,vec:!1,params:[{k:`p0`,label:`列数`,min:4,max:40,def:14,step:1,kind:`range`},{k:`p1`,label:`波幅`,min:0,max:1,def:.45,step:.02,kind:`range`},{k:`p2`,label:`点径`,min:.04,max:.4,def:.16,step:.01,kind:`range`},{k:`p3`,label:`速度`,min:0,max:3,def:.8,step:.05,kind:`range`}]},{id:`ChevronStripe`,name:`ChevronStripe`,zh:`锯齿条纹`,cat:`pattern`,desc:`锯齿条纹`,compId:194,vec:!1,params:[{k:`p0`,label:`锯齿列数`,min:2,max:40,def:10,step:1,kind:`range`},{k:`p1`,label:`深度`,min:0,max:.6,def:.22,step:.01,kind:`range`},{k:`p2`,label:`条纹数`,min:2,max:40,def:8,step:1,kind:`range`},{k:`p3`,label:`软边`,min:.01,max:.4,def:.08,step:.01,kind:`range`}]},{id:`CrackedMud`,name:`CrackedMud`,zh:`龟裂`,cat:`natural`,desc:`龟裂`,compId:195,vec:!1,params:[{k:`p0`,label:`裂纹密度`,min:2,max:24,def:7,step:.5,kind:`range`},{k:`p1`,label:`裂缝宽`,min:.01,max:.3,def:.09,step:.005,kind:`range`},{k:`p2`,label:`面亮度`,min:0,max:1,def:.4,step:.02,kind:`range`},{k:`p3`,label:`扭曲`,min:0,max:1,def:.3,step:.01,kind:`range`}]},{id:`Coral`,name:`Coral`,zh:`珊瑚`,cat:`natural`,desc:`珊瑚`,compId:196,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:14,def:5,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:8,def:4,step:1,kind:`range`},{k:`p2`,label:`阈值`,min:.2,max:.9,def:.55,step:.01,kind:`range`},{k:`p3`,label:`对比`,min:.2,max:4,def:1,step:.05,kind:`range`}]},{id:`DuneRipple`,name:`DuneRipple`,zh:`沙丘波纹`,cat:`natural`,desc:`沙丘波纹`,compId:197,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:14,def:4,step:.5,kind:`range`},{k:`p1`,label:`起伏`,min:0,max:1.5,def:.5,step:.02,kind:`range`},{k:`p2`,label:`波纹密度`,min:.5,max:10,def:2.5,step:.1,kind:`range`},{k:`p3`,label:`对比`,min:.2,max:4,def:1.1,step:.05,kind:`range`}]},{id:`Bark`,name:`Bark`,zh:`树皮`,cat:`natural`,desc:`树皮`,compId:198,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:12,def:3.5,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p2`,label:`扭曲`,min:0,max:1,def:.3,step:.01,kind:`range`},{k:`p3`,label:`对比`,min:.2,max:4,def:1.2,step:.05,kind:`range`}]},{id:`Silk`,name:`Silk`,zh:`丝绸`,cat:`noise`,desc:`丝绸`,compId:199,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:10,def:4,step:.5,kind:`range`},{k:`p1`,label:`扭曲`,min:0,max:1,def:.35,step:.01,kind:`range`},{k:`p2`,label:`方向`,min:0,max:3.14,def:.6,step:.01,kind:`range`},{k:`p3`,label:`对比`,min:.2,max:4,def:1.4,step:.05,kind:`range`}]},{id:`LavaVeins`,name:`LavaVeins`,zh:`熔岩脉络`,cat:`noise`,desc:`熔岩脉络 · 动态`,compId:200,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:10,def:3.5,step:.5,kind:`range`},{k:`p1`,label:`扭曲`,min:0,max:1,def:.45,step:.01,kind:`range`},{k:`p2`,label:`层数`,min:1,max:8,def:5,step:1,kind:`range`},{k:`p3`,label:`流速`,min:0,max:2,def:.3,step:.05,kind:`range`}]},{id:`Vapor`,name:`Vapor`,zh:`水汽`,cat:`noise`,desc:`水汽 · 动态`,compId:201,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:10,def:3,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:8,def:4,step:1,kind:`range`},{k:`p2`,label:`速度`,min:0,max:2,def:.4,step:.05,kind:`range`},{k:`p3`,label:`浓度`,min:.2,max:3,def:1.1,step:.05,kind:`range`}]},{id:`PixelDissolve`,name:`PixelDissolve`,zh:`像素消融`,cat:`digital`,desc:`像素消融`,compId:202,vec:!1,params:[{k:`p0`,label:`块数`,min:4,max:80,def:32,step:1,kind:`range`},{k:`p1`,label:`阈值`,min:0,max:1,def:.5,step:.01,kind:`range`},{k:`p2`,label:`径向偏置`,min:-.8,max:.8,def:0,step:.01,kind:`range`},{k:`p3`,label:`边缘柔化`,min:.005,max:.3,def:.05,step:.005,kind:`range`}]},{id:`DiodeGrid`,name:`DiodeGrid`,zh:`LED点阵`,cat:`digital`,desc:`LED点阵 · 动态`,compId:203,vec:!1,params:[{k:`p0`,label:`列数`,min:6,max:48,def:18,step:1,kind:`range`},{k:`p1`,label:`点亮比`,min:.05,max:1,def:.55,step:.05,kind:`range`},{k:`p2`,label:`扫描速度`,min:0,max:2,def:0,step:.05,kind:`range`},{k:`p3`,label:`暗点亮度`,min:0,max:.4,def:.06,step:.01,kind:`range`}]},{id:`SlotVent`,name:`SlotVent`,zh:`百叶格栅`,cat:`digital`,desc:`百叶格栅`,compId:204,vec:!1,params:[{k:`p0`,label:`横向格数`,min:1,max:30,def:6,step:1,kind:`range`},{k:`p1`,label:`纵向格数`,min:1,max:30,def:10,step:1,kind:`range`},{k:`p2`,label:`明暗`,min:0,max:1,def:.7,step:.05,kind:`range`},{k:`p3`,label:`边框`,min:0,max:1,def:.6,step:.05,kind:`range`}]},{id:`ChargeGather`,name:`ChargeGather`,zh:`蓄能`,cat:`energy`,desc:`蓄能 · 动态`,compId:205,vec:!1,params:[{k:`p0`,label:`强度`,min:.2,max:3,def:1.2,step:.05,kind:`range`},{k:`p1`,label:`角向细节`,min:1,max:12,def:6,step:.5,kind:`range`},{k:`p2`,label:`汇聚速度`,min:0,max:2,def:.8,step:.05,kind:`range`},{k:`p3`,label:`核半径`,min:.05,max:.9,def:.3,step:.01,kind:`range`}]},{id:`PulseRings`,name:`PulseRings`,zh:`脉冲水纹`,cat:`energy`,desc:`脉冲水纹 · 动态`,compId:206,vec:!1,params:[{k:`p0`,label:`衰减`,min:.5,max:6,def:2.2,step:.1,kind:`range`},{k:`p1`,label:`环密度`,min:1,max:12,def:4,step:.5,kind:`range`},{k:`p2`,label:`速度`,min:0,max:3,def:.7,step:.05,kind:`range`},{k:`p3`,label:`锐度`,min:.5,max:8,def:3,step:.1,kind:`range`}]},{id:`Honeycomb`,name:`Honeycomb`,zh:`蜂巢网格`,cat:`pattern`,desc:`蜂巢网格`,compId:207,vec:!1,params:[{k:`p0`,label:`格子数`,min:3,max:26,def:9,step:1,kind:`range`},{k:`p1`,label:`壁厚`,min:.02,max:.5,def:.16,step:.01,kind:`range`},{k:`p2`,label:`圆润`,min:0,max:1,def:.35,step:.05,kind:`range`},{k:`p3`,label:`错位`,min:0,max:1,def:0,step:.05,kind:`range`}]},{id:`ScreenTone`,name:`ScreenTone`,zh:`网点纹`,cat:`pattern`,desc:`网点纹`,compId:208,vec:!1,params:[{k:`p0`,label:`点阵数`,min:6,max:60,def:24,step:1,kind:`range`},{k:`p1`,label:`阈值中心`,min:.1,max:.9,def:.5,step:.01,kind:`range`},{k:`p2`,label:`灰度源`,min:0,max:1,def:.5,step:.02,kind:`range`},{k:`p3`,label:`软边`,min:.01,max:.3,def:.08,step:.01,kind:`range`}]},{id:`ChainArmor`,name:`ChainArmor`,zh:`链甲护具`,cat:`pattern`,desc:`链甲护具`,compId:209,vec:!1,params:[{k:`p0`,label:`环数`,min:4,max:22,def:8,step:1,kind:`range`},{k:`p1`,label:`环径`,min:.2,max:.8,def:.62,step:.02,kind:`range`},{k:`p2`,label:`线宽`,min:.02,max:.25,def:.09,step:.01,kind:`range`},{k:`p3`,label:`错行`,min:0,max:1,def:1,step:.05,kind:`range`}]},{id:`ConveyorArrows`,name:`ConveyorArrows`,zh:`传送箭头`,cat:`pattern`,desc:`传送箭头 · 动态`,compId:210,vec:!1,params:[{k:`p0`,label:`列数`,min:3,max:20,def:6,step:1,kind:`range`},{k:`p1`,label:`箭头密度`,min:1,max:10,def:3,step:.5,kind:`range`},{k:`p2`,label:`速度`,min:0,max:3,def:.9,step:.05,kind:`range`},{k:`p3`,label:`箭头宽`,min:.1,max:.9,def:.55,step:.02,kind:`range`}]},{id:`RustPatch`,name:`RustPatch`,zh:`锈斑铁器`,cat:`natural`,desc:`锈斑铁器`,compId:211,vec:!1,params:[{k:`p0`,label:`锈蚀量`,min:0,max:1,def:.5,step:.02,kind:`range`},{k:`p1`,label:`颗粒`,min:10,max:160,def:52,step:2,kind:`range`},{k:`p2`,label:`蚀坑深度`,min:0,max:1,def:.45,step:.02,kind:`range`},{k:`p3`,label:`流动`,min:0,max:1,def:.3,step:.02,kind:`range`}]},{id:`WeatheredPaint`,name:`WeatheredPaint`,zh:`剥落漆面`,cat:`natural`,desc:`剥落漆面`,compId:212,vec:!1,params:[{k:`p0`,label:`剥落量`,min:0,max:1,def:.4,step:.02,kind:`range`},{k:`p1`,label:`块尺度`,min:2,max:18,def:6,step:.5,kind:`range`},{k:`p2`,label:`边缘锐度`,min:.05,max:1,def:.35,step:.02,kind:`range`},{k:`p3`,label:`底噪`,min:0,max:.6,def:.16,step:.02,kind:`range`}]},{id:`Sediment`,name:`Sediment`,zh:`沉积层理`,cat:`natural`,desc:`沉积层理`,compId:213,vec:!1,params:[{k:`p0`,label:`层数`,min:4,max:40,def:14,step:1,kind:`range`},{k:`p1`,label:`扭曲`,min:0,max:1,def:.35,step:.02,kind:`range`},{k:`p2`,label:`层对比`,min:.2,max:4,def:1.4,step:.05,kind:`range`},{k:`p3`,label:`颗粒`,min:0,max:.8,def:.2,step:.02,kind:`range`}]},{id:`FrostFern`,name:`FrostFern`,zh:`霜羽`,cat:`natural`,desc:`霜羽`,compId:214,vec:!1,params:[{k:`p0`,label:`分叉密度`,min:2,max:16,def:6,step:.5,kind:`range`},{k:`p1`,label:`生长度`,min:.2,max:1.2,def:.8,step:.02,kind:`range`},{k:`p2`,label:`羽枝数`,min:4,max:40,def:14,step:1,kind:`range`},{k:`p3`,label:`锐度`,min:.2,max:4,def:1.2,step:.05,kind:`range`}]},{id:`AnisoBrushed`,name:`AnisoBrushed`,zh:`拉丝金属`,cat:`noise`,desc:`拉丝金属`,compId:215,vec:!1,params:[{k:`p0`,label:`丝密度`,min:20,max:220,def:90,step:5,kind:`range`},{k:`p1`,label:`丝长`,min:.02,max:1,def:.3,step:.02,kind:`range`},{k:`p2`,label:`明暗幅`,min:0,max:.6,def:.22,step:.02,kind:`range`},{k:`p3`,label:`划痕`,min:0,max:1,def:.25,step:.02,kind:`range`}]},{id:`FiberPaper`,name:`FiberPaper`,zh:`纤维纸纹`,cat:`noise`,desc:`纤维纸纹`,compId:216,vec:!1,params:[{k:`p0`,label:`纤维密度`,min:20,max:200,def:80,step:5,kind:`range`},{k:`p1`,label:`纤维方向`,min:0,max:.5,def:.12,step:.01,kind:`range`},{k:`p2`,label:`斑驳`,min:0,max:1,def:.4,step:.02,kind:`range`},{k:`p3`,label:`亮度`,min:.3,max:1.2,def:.85,step:.02,kind:`range`}]},{id:`InkBleed`,name:`InkBleed`,zh:`墨渍晕染`,cat:`noise`,desc:`墨渍晕染`,compId:217,vec:!1,params:[{k:`p0`,label:`墨团数`,min:2,max:20,def:7,step:1,kind:`range`},{k:`p1`,label:`晕染`,min:0,max:1,def:.55,step:.02,kind:`range`},{k:`p2`,label:`边缘浓度`,min:.2,max:4,def:1.3,step:.05,kind:`range`},{k:`p3`,label:`飞白`,min:0,max:1,def:.2,step:.02,kind:`range`}]},{id:`DataCode`,name:`DataCode`,zh:`数据矩阵码`,cat:`digital`,desc:`数据矩阵码`,compId:218,vec:!1,params:[{k:`p0`,label:`模块数`,min:8,max:48,def:18,step:1,kind:`range`},{k:`p1`,label:`填充率`,min:.2,max:.8,def:.5,step:.02,kind:`range`},{k:`p2`,label:`定位标`,min:0,max:1,def:1,step:.05,kind:`range`},{k:`p3`,label:`模块圆角`,min:0,max:.5,def:.1,step:.02,kind:`range`}]},{id:`Datamosh`,name:`Datamosh`,zh:`数据错流`,cat:`digital`,desc:`数据错流 · 动态`,compId:219,vec:!1,params:[{k:`p0`,label:`行数`,min:6,max:60,def:20,step:1,kind:`range`},{k:`p1`,label:`撕裂量`,min:0,max:1,def:.45,step:.02,kind:`range`},{k:`p2`,label:`速度`,min:0,max:4,def:1.2,step:.05,kind:`range`},{k:`p3`,label:`块离散`,min:0,max:1,def:.4,step:.02,kind:`range`}]},{id:`RadarSweep`,name:`RadarSweep`,zh:`雷达扫描`,cat:`digital`,desc:`雷达扫描 · 动态`,compId:220,vec:!1,params:[{k:`p0`,label:`扫描速度`,min:0,max:3,def:.8,step:.05,kind:`range`},{k:`p1`,label:`余辉`,min:.5,max:8,def:3,step:.1,kind:`range`},{k:`p2`,label:`环数`,min:2,max:12,def:4,step:.5,kind:`range`},{k:`p3`,label:`噪点`,min:0,max:1,def:.3,step:.02,kind:`range`}]},{id:`IonStorm`,name:`IonStorm`,zh:`离子风暴`,cat:`energy`,desc:`离子风暴 · 动态`,compId:221,vec:!1,params:[{k:`p0`,label:`湍流`,min:1,max:8,def:3.5,step:.5,kind:`range`},{k:`p1`,label:`闪现率`,min:0,max:3,def:1,step:.05,kind:`range`},{k:`p2`,label:`丝密度`,min:4,max:40,def:14,step:1,kind:`range`},{k:`p3`,label:`亮度`,min:.2,max:4,def:1.5,step:.05,kind:`range`}]},{id:`GeyserBurst`,name:`GeyserBurst`,zh:`间歇喷发`,cat:`energy`,desc:`间歇喷发 · 动态`,compId:222,vec:!1,params:[{k:`p0`,label:`喷发周期`,min:.5,max:6,def:2.4,step:.1,kind:`range`},{k:`p1`,label:`柱宽`,min:.02,max:.3,def:.1,step:.01,kind:`range`},{k:`p2`,label:`上升速度`,min:.2,max:3,def:1.1,step:.05,kind:`range`},{k:`p3`,label:`溅散`,min:0,max:1,def:.45,step:.02,kind:`range`}]},{id:`SunburstRays`,name:`SunburstRays`,zh:`放射光芒`,cat:`pattern`,desc:`放射光芒`,compId:223,vec:!1,params:[{k:`p0`,label:`光芒数`,min:3,max:48,def:14,step:1,kind:`range`},{k:`p1`,label:`交替比`,min:0,max:1,def:.35,step:.02,kind:`range`},{k:`p2`,label:`径向衰减`,min:.3,max:1.2,def:.75,step:.02,kind:`range`},{k:`p3`,label:`锐度`,min:.3,max:6,def:1.6,step:.05,kind:`range`}]},{id:`GearTeeth`,name:`GearTeeth`,zh:`齿条`,cat:`pattern`,desc:`齿条`,compId:224,vec:!1,params:[{k:`p0`,label:`齿数`,min:6,max:60,def:16,step:1,kind:`range`},{k:`p1`,label:`节圆半径`,min:.15,max:.48,def:.4,step:.005,kind:`range`},{k:`p2`,label:`内孔半径`,min:0,max:.35,def:.12,step:.005,kind:`range`},{k:`p3`,label:`齿形锐度`,min:.4,max:6,def:1.5,step:.05,kind:`range`}]},{id:`ContourLines`,name:`ContourLines`,zh:`等高线`,cat:`pattern`,desc:`等高线`,compId:225,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:14,def:4,step:.5,kind:`range`},{k:`p1`,label:`线层数`,min:3,max:40,def:12,step:1,kind:`range`},{k:`p2`,label:`扭曲`,min:0,max:.7,def:.18,step:.01,kind:`range`},{k:`p3`,label:`线宽`,min:.02,max:.4,def:.11,step:.005,kind:`range`}]},{id:`GridMosaic`,name:`GridMosaic`,zh:`网格拼砖`,cat:`pattern`,desc:`网格拼砖`,compId:226,vec:!1,params:[{k:`p0`,label:`密度`,min:2,max:26,def:8,step:.5,kind:`range`},{k:`p1`,label:`灰缝宽`,min:.02,max:.3,def:.075,step:.005,kind:`range`},{k:`p2`,label:`扰动`,min:0,max:.7,def:.12,step:.01,kind:`range`},{k:`p3`,label:`亮度`,min:0,max:1.5,def:.55,step:.02,kind:`range`}]},{id:`SnakeSkin`,name:`SnakeSkin`,zh:`蛇皮鳞纹`,cat:`natural`,desc:`蛇皮鳞纹`,compId:227,vec:!1,params:[{k:`p0`,label:`密度`,min:3,max:26,def:9,step:.5,kind:`range`},{k:`p1`,label:`鳞缝`,min:.02,max:.25,def:.075,step:.005,kind:`range`},{k:`p2`,label:`鳞大小`,min:.2,max:.5,def:.42,step:.005,kind:`range`},{k:`p3`,label:`明暗`,min:.2,max:1,def:.6,step:.02,kind:`range`}]},{id:`PebbleField`,name:`PebbleField`,zh:`卵石地`,cat:`natural`,desc:`卵石地`,compId:228,vec:!1,params:[{k:`p0`,label:`密度`,min:2,max:22,def:7,step:.5,kind:`range`},{k:`p1`,label:`边缘羽化`,min:.02,max:.2,def:.075,step:.005,kind:`range`},{k:`p2`,label:`粒径`,min:.2,max:.5,def:.4,step:.005,kind:`range`},{k:`p3`,label:`明暗`,min:0,max:3,def:1.4,step:.05,kind:`range`}]},{id:`CharredCoal`,name:`CharredCoal`,zh:`焦炭`,cat:`natural`,desc:`焦炭`,compId:229,vec:!1,params:[{k:`p0`,label:`密度`,min:2,max:18,def:5,step:.5,kind:`range`},{k:`p1`,label:`裂纹宽`,min:.01,max:.2,def:.05,step:.005,kind:`range`},{k:`p2`,label:`层级`,min:.2,max:.8,def:.5,step:.01,kind:`range`},{k:`p3`,label:`亮度`,min:.2,max:1.5,def:.7,step:.02,kind:`range`}]},{id:`AshDeposit`,name:`AshDeposit`,zh:`灰烬沉积`,cat:`natural`,desc:`灰烬沉积 · 动态`,compId:230,vec:!1,params:[{k:`p0`,label:`缩放`,min:1,max:12,def:3,step:.5,kind:`range`},{k:`p1`,label:`层数`,min:1,max:14,def:3,step:.5,kind:`range`},{k:`p2`,label:`对比`,min:.3,max:5,def:1.6,step:.05,kind:`range`},{k:`p3`,label:`飘落速度`,min:0,max:3,def:.5,step:.05,kind:`range`}]},{id:`GrainNoise`,name:`GrainNoise`,zh:`胶片颗粒`,cat:`noise`,desc:`胶片颗粒`,compId:231,vec:!1,params:[{k:`p0`,label:`颗粒密度`,min:8,max:200,def:56,step:2,kind:`range`},{k:`p1`,label:`强度`,min:.1,max:1.6,def:.75,step:.02,kind:`range`},{k:`p2`,label:`双频比`,min:0,max:1,def:.5,step:.02,kind:`range`},{k:`p3`,label:`团块尺度`,min:.5,max:14,def:3,step:.5,kind:`range`}]},{id:`CellularNoise`,name:`CellularNoise`,zh:`细胞噪声`,cat:`noise`,desc:`细胞噪声`,compId:232,vec:!1,params:[{k:`p0`,label:`密度`,min:2,max:32,def:8,step:.5,kind:`range`},{k:`p1`,label:`对比`,min:.25,max:6,def:1.4,step:.05,kind:`range`},{k:`p2`,label:`边界混合`,min:0,max:1,def:.45,step:.02,kind:`range`},{k:`p3`,label:`松弛`,min:.2,max:1,def:.9,step:.02,kind:`range`}]},{id:`PowderNoise`,name:`PowderNoise`,zh:`粉末噪点`,cat:`noise`,desc:`粉末噪点`,compId:233,vec:!1,params:[{k:`p0`,label:`云雾尺度`,min:1,max:18,def:4,step:.5,kind:`range`},{k:`p1`,label:`粉末量`,min:.02,max:.6,def:.16,step:.01,kind:`range`},{k:`p2`,label:`颗粒密度`,min:40,max:420,def:160,step:10,kind:`range`},{k:`p3`,label:`云雾亮度`,min:0,max:1.2,def:.45,step:.02,kind:`range`}]},{id:`QrBlocks`,name:`QrBlocks`,zh:`二维码块`,cat:`digital`,desc:`二维码块`,compId:234,vec:!1,params:[{k:`p0`,label:`模块数`,min:8,max:52,def:24,step:2,kind:`range`},{k:`p1`,label:`填充率`,min:.15,max:.85,def:.5,step:.01,kind:`range`},{k:`p2`,label:`静区`,min:0,max:.15,def:.04,step:.005,kind:`range`},{k:`p3`,label:`定位角`,min:0,max:1,def:1,step:1,kind:`range`}]},{id:`RasterScan`,name:`RasterScan`,zh:`光栅扫描`,cat:`digital`,desc:`光栅扫描 · 动态`,compId:235,vec:!1,params:[{k:`p0`,label:`线数`,min:16,max:360,def:90,step:4,kind:`range`},{k:`p1`,label:`滚动速度`,min:0,max:6,def:1.2,step:.05,kind:`range`},{k:`p2`,label:`线宽`,min:.05,max:.9,def:.45,step:.01,kind:`range`},{k:`p3`,label:`扫描速度`,min:0,max:4,def:.9,step:.05,kind:`range`}]},{id:`LedBar`,name:`LedBar`,zh:`电平条`,cat:`digital`,desc:`电平条 · 动态`,compId:236,vec:!1,params:[{k:`p0`,label:`柱数`,min:4,max:56,def:18,step:2,kind:`range`},{k:`p1`,label:`刷新率`,min:0,max:8,def:1.5,step:.1,kind:`range`},{k:`p2`,label:`段数`,min:8,max:56,def:22,step:2,kind:`range`},{k:`p3`,label:`亮度`,min:.3,max:1.6,def:1,step:.02,kind:`range`}]},{id:`AuroraVeil`,name:`AuroraVeil`,zh:`极光帷幕`,cat:`energy`,desc:`极光帷幕 · 动态`,compId:237,vec:!1,params:[{k:`p0`,label:`幕布尺度`,min:1,max:12,def:3,step:.5,kind:`range`},{k:`p1`,label:`流动速度`,min:0,max:3,def:.6,step:.05,kind:`range`},{k:`p2`,label:`竖向密度`,min:.5,max:12,def:3.5,step:.1,kind:`range`},{k:`p3`,label:`对比`,min:.4,max:5,def:1.3,step:.05,kind:`range`}]},{id:`AuraPulse`,name:`AuraPulse`,zh:`光环脉冲`,cat:`energy`,desc:`光环脉冲 · 动态`,compId:238,vec:!1,params:[{k:`p0`,label:`环数`,min:1,max:12,def:3,step:.5,kind:`range`},{k:`p1`,label:`脉冲速度`,min:0,max:4,def:.9,step:.05,kind:`range`},{k:`p2`,label:`环宽`,min:.02,max:.3,def:.09,step:.005,kind:`range`},{k:`p3`,label:`亮度`,min:.3,max:2,def:1,step:.02,kind:`range`}]},{id:`RibbonFade`,name:`RibbonFade`,zh:`拖尾衰减`,cat:`trail`,desc:`拖尾衰减`,compId:239,vec:!1,params:[{k:`p0`,label:`尾长衰减`,min:.3,max:4,def:1.6,step:.05,kind:`range`},{k:`p1`,label:`横向柔化`,min:.02,max:.5,def:.16,step:.005,kind:`range`},{k:`p2`,label:`头部保持`,min:0,max:.85,def:.25,step:.01,kind:`range`},{k:`p3`,label:`中心带宽`,min:.05,max:.5,def:.3,step:.005,kind:`range`}]},{id:`RibbonTaper`,name:`RibbonTaper`,zh:`锥形拖尾`,cat:`trail`,desc:`锥形拖尾`,compId:240,vec:!1,params:[{k:`p0`,label:`头宽`,min:.05,max:.5,def:.38,step:.005,kind:`range`},{k:`p1`,label:`尾宽`,min:0,max:.5,def:.04,step:.005,kind:`range`},{k:`p2`,label:`收窄曲线`,min:.3,max:4,def:1,step:.05,kind:`range`},{k:`p3`,label:`横向柔化`,min:.02,max:.5,def:.14,step:.005,kind:`range`}]},{id:`RibbonCore`,name:`RibbonCore`,zh:`双层拖尾`,cat:`trail`,desc:`双层拖尾`,compId:241,vec:!1,params:[{k:`p0`,label:`核心宽度`,min:.02,max:.35,def:.09,step:.005,kind:`range`},{k:`p1`,label:`辉光宽度`,min:.08,max:.5,def:.36,step:.005,kind:`range`},{k:`p2`,label:`尾长衰减`,min:.3,max:4,def:1.4,step:.05,kind:`range`},{k:`p3`,label:`头部保持`,min:0,max:.85,def:.2,step:.01,kind:`range`}]},{id:`RibbonStreak`,name:`RibbonStreak`,zh:`能量流线`,cat:`trail`,desc:`能量流线 · 动态`,compId:242,vec:!1,params:[{k:`p0`,label:`线条数`,min:2,max:28,def:9,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.03,max:.45,def:.2,step:.005,kind:`range`},{k:`p2`,label:`流速`,min:0,max:5,def:1.2,step:.05,kind:`range`},{k:`p3`,label:`长度衰减`,min:.3,max:4,def:1.2,step:.05,kind:`range`}]},{id:`RibbonFilament`,name:`RibbonFilament`,zh:`等离子丝`,cat:`trail`,desc:`等离子丝 · 动态`,compId:243,vec:!1,params:[{k:`p0`,label:`丝数量`,min:1,max:12,def:4,step:1,kind:`range`},{k:`p1`,label:`湍流强度`,min:0,max:.6,def:.18,step:.01,kind:`range`},{k:`p2`,label:`丝宽`,min:.01,max:.25,def:.055,step:.005,kind:`range`},{k:`p3`,label:`流动速度`,min:0,max:4,def:.9,step:.05,kind:`range`}]},{id:`CometRibbon`,name:`CometRibbon`,zh:`彗星尾`,cat:`trail`,desc:`彗星尾`,compId:244,vec:!1,params:[{k:`p0`,label:`核心大小`,min:.03,max:.3,def:.1,step:.005,kind:`range`},{k:`p1`,label:`散开角度`,min:.1,max:1.2,def:.5,step:.02,kind:`range`},{k:`p2`,label:`尘埃密度`,min:0,max:1.5,def:.55,step:.02,kind:`range`},{k:`p3`,label:`尾长`,min:.2,max:1,def:.85,step:.01,kind:`range`}]},{id:`LightSaber`,name:`LightSaber`,zh:`光刃`,cat:`trail`,desc:`光刃`,compId:245,vec:!1,params:[{k:`p0`,label:`刃宽`,min:.01,max:.2,def:.045,step:.005,kind:`range`},{k:`p1`,label:`辉光`,min:.05,max:.5,def:.22,step:.005,kind:`range`},{k:`p2`,label:`端部收束`,min:0,max:.5,def:.12,step:.01,kind:`range`},{k:`p3`,label:`亮度`,min:.5,max:2.5,def:1.2,step:.02,kind:`range`}]},{id:`FlameRibbon`,name:`FlameRibbon`,zh:`火焰拖尾`,cat:`trail`,desc:`火焰拖尾 · 动态`,compId:246,vec:!1,params:[{k:`p0`,label:`火焰尺度`,min:2,max:16,def:5,step:.5,kind:`range`},{k:`p1`,label:`上浮速度`,min:0,max:4,def:1.2,step:.05,kind:`range`},{k:`p2`,label:`横向收束`,min:.1,max:.5,def:.34,step:.005,kind:`range`},{k:`p3`,label:`对比`,min:.5,max:5,def:1.5,step:.05,kind:`range`}]},{id:`HazeRibbon`,name:`HazeRibbon`,zh:`烟雾拖尾`,cat:`trail`,desc:`烟雾拖尾 · 动态`,compId:247,vec:!1,params:[{k:`p0`,label:`烟雾尺度`,min:1,max:12,def:4,step:.5,kind:`range`},{k:`p1`,label:`扩散速度`,min:0,max:3,def:.8,step:.05,kind:`range`},{k:`p2`,label:`蓬松度`,min:.2,max:1.5,def:.7,step:.02,kind:`range`},{k:`p3`,label:`尾端保留`,min:0,max:1,def:.55,step:.02,kind:`range`}]},{id:`EmberRibbon`,name:`EmberRibbon`,zh:`火星拖尾`,cat:`trail`,desc:`火星拖尾 · 动态`,compId:248,vec:!1,params:[{k:`p0`,label:`火星密度`,min:10,max:80,def:34,step:2,kind:`range`},{k:`p1`,label:`亮斑大小`,min:.05,max:.45,def:.22,step:.005,kind:`range`},{k:`p2`,label:`漂移速度`,min:0,max:3,def:.7,step:.05,kind:`range`},{k:`p3`,label:`长度衰减`,min:.3,max:4,def:1.3,step:.05,kind:`range`}]},{id:`ScimitarRibbon`,name:`ScimitarRibbon`,zh:`斩击弧光`,cat:`trail`,desc:`斩击弧光`,compId:249,vec:!1,params:[{k:`p0`,label:`弧半径`,min:.15,max:.62,def:.52,step:.005,kind:`range`},{k:`p1`,label:`弧张角`,min:.4,max:3.2,def:2,step:.05,kind:`range`},{k:`p2`,label:`弧厚`,min:.01,max:.25,def:.07,step:.005,kind:`range`},{k:`p3`,label:`两端收束`,min:.02,max:.6,def:.22,step:.005,kind:`range`}]},{id:`ClawRake`,name:`ClawRake`,zh:`爪痕`,cat:`trail`,desc:`爪痕`,compId:250,vec:!1,params:[{k:`p0`,label:`抓痕数`,min:1,max:7,def:4,step:1,kind:`range`},{k:`p1`,label:`痕宽`,min:.005,max:.12,def:.035,step:.002,kind:`range`},{k:`p2`,label:`弯曲`,min:0,max:.8,def:.26,step:.01,kind:`range`},{k:`p3`,label:`尾部收尖`,min:0,max:2,def:.9,step:.05,kind:`range`}]},{id:`RibbonWave`,name:`RibbonWave`,zh:`流动光带`,cat:`trail`,desc:`流动光带 · 动态`,compId:251,vec:!1,params:[{k:`p0`,label:`波纹密度`,min:1,max:14,def:4,step:.5,kind:`range`},{k:`p1`,label:`流动速度`,min:0,max:5,def:1.4,step:.05,kind:`range`},{k:`p2`,label:`带宽度`,min:.08,max:.5,def:.34,step:.005,kind:`range`},{k:`p3`,label:`波纹深度`,min:0,max:1,def:.45,step:.02,kind:`range`}]},{id:`RibbonWake`,name:`RibbonWake`,zh:`水尾迹`,cat:`trail`,desc:`水尾迹`,compId:252,vec:!1,params:[{k:`p0`,label:`张角`,min:.15,max:1.2,def:.5,step:.02,kind:`range`},{k:`p1`,label:`波纹密度`,min:2,max:26,def:9,step:1,kind:`range`},{k:`p2`,label:`波纹宽度`,min:.02,max:.3,def:.1,step:.005,kind:`range`},{k:`p3`,label:`长度衰减`,min:.3,max:4,def:1.1,step:.05,kind:`range`}]},{id:`WindStreak`,name:`WindStreak`,zh:`风痕`,cat:`trail`,desc:`风痕`,compId:253,vec:!1,params:[{k:`p0`,label:`风线数`,min:3,max:40,def:14,step:1,kind:`range`},{k:`p1`,label:`线长`,min:.1,max:1,def:.45,step:.02,kind:`range`},{k:`p2`,label:`线宽`,min:.01,max:.2,def:.045,step:.005,kind:`range`},{k:`p3`,label:`长度衰减`,min:.3,max:4,def:1,step:.05,kind:`range`}]},{id:`RibbonSpark`,name:`RibbonSpark`,zh:`火花拖尾`,cat:`trail`,desc:`火花拖尾 · 动态`,compId:254,vec:!1,params:[{k:`p0`,label:`火花密度`,min:10,max:90,def:36,step:2,kind:`range`},{k:`p1`,label:`闪烁速度`,min:0,max:8,def:2.2,step:.1,kind:`range`},{k:`p2`,label:`点大小`,min:.05,max:.6,def:.26,step:.01,kind:`range`},{k:`p3`,label:`长度衰减`,min:.3,max:4,def:1.5,step:.05,kind:`range`}]},{id:`SigilFrame`,name:`SigilFrame`,zh:`法阵外框`,cat:`rune`,desc:`法阵外框`,compId:255,vec:!1,params:[{k:`p0`,label:`半径`,min:.3,max:1.15,def:.86,step:.01,kind:`range`},{k:`p1`,label:`环数`,min:1,max:6,def:3,step:1,kind:`range`},{k:`p2`,label:`环距`,min:.03,max:.3,def:.1,step:.005,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.03,def:.006,step:.001,kind:`range`}]},{id:`DialMarks`,name:`DialMarks`,zh:`刻度圆盘`,cat:`rune`,desc:`刻度圆盘`,compId:256,vec:!1,params:[{k:`p0`,label:`半径`,min:.15,max:1.15,def:.8,step:.01,kind:`range`},{k:`p1`,label:`刻度数`,min:6,max:72,def:24,step:1,kind:`range`},{k:`p2`,label:`刻度长`,min:.02,max:.32,def:.1,step:.005,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.03,def:.005,step:.001,kind:`range`},{k:`p4`,label:`长刻间隔`,min:1,max:12,def:4,step:1,kind:`range`}]},{id:`SpokeWheel`,name:`SpokeWheel`,zh:`辐条轮`,cat:`rune`,desc:`辐条轮`,compId:257,vec:!1,params:[{k:`p0`,label:`辐条数`,min:3,max:48,def:12,step:1,kind:`range`},{k:`p1`,label:`内半径`,min:0,max:1,def:.28,step:.01,kind:`range`},{k:`p2`,label:`外半径`,min:.1,max:1.2,def:.86,step:.01,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.04,def:.008,step:.001,kind:`range`}]},{id:`RayBurst`,name:`RayBurst`,zh:`放射光线`,cat:`rune`,desc:`放射光线`,compId:258,vec:!1,params:[{k:`p0`,label:`光线条数`,min:4,max:64,def:16,step:1,kind:`range`},{k:`p1`,label:`线宽`,min:.004,max:.3,def:.1,step:.002,kind:`range`},{k:`p2`,label:`起始半径`,min:0,max:.85,def:.12,step:.01,kind:`range`},{k:`p3`,label:`末端半径`,min:.2,max:1.3,def:.94,step:.01,kind:`range`}]},{id:`GeoSeal`,name:`GeoSeal`,zh:`几何封印`,cat:`rune`,desc:`几何封印`,compId:259,vec:!1,params:[{k:`p0`,label:`边数`,min:3,max:12,def:6,step:1,kind:`range`},{k:`p1`,label:`半径`,min:.2,max:1.1,def:.78,step:.01,kind:`range`},{k:`p2`,label:`连线跨度`,min:1,max:6,def:2,step:1,kind:`range`},{k:`p3`,label:`旋转`,min:0,max:6.28,def:.52,step:.01,kind:`range`},{k:`p4`,label:`线宽`,min:.002,max:.03,def:.005,step:.001,kind:`range`}]},{id:`AstralLock`,name:`AstralLock`,zh:`星锁阵`,cat:`rune`,desc:`星锁阵`,compId:260,vec:!1,params:[{k:`p0`,label:`星角数`,min:3,max:10,def:5,step:1,kind:`range`},{k:`p1`,label:`内半径`,min:.05,max:.9,def:.34,step:.01,kind:`range`},{k:`p2`,label:`外半径`,min:.2,max:1.15,def:.86,step:.01,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.03,def:.005,step:.001,kind:`range`},{k:`p4`,label:`内环半径`,min:0,max:.8,def:.22,step:.01,kind:`range`}]},{id:`QuadWard`,name:`QuadWard`,zh:`四方结界`,cat:`rune`,desc:`四方结界`,compId:261,vec:!1,params:[{k:`p0`,label:`方环半径`,min:.15,max:1.05,def:.78,step:.01,kind:`range`},{k:`p1`,label:`十字长度比`,min:.1,max:1.2,def:.88,step:.01,kind:`range`},{k:`p2`,label:`十字线宽比`,min:.2,max:2,def:1.4,step:.05,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.04,def:.009,step:.001,kind:`range`}]},{id:`WebSigil`,name:`WebSigil`,zh:`蛛网阵`,cat:`rune`,desc:`蛛网阵`,compId:262,vec:!1,params:[{k:`p0`,label:`辐条数`,min:4,max:36,def:16,step:1,kind:`range`},{k:`p1`,label:`环数`,min:1,max:10,def:5,step:1,kind:`range`},{k:`p2`,label:`外半径`,min:.2,max:1.1,def:.86,step:.01,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.05,def:.008,step:.001,kind:`range`}]},{id:`GlyphWheel`,name:`GlyphWheel`,zh:`符文轮`,cat:`rune`,desc:`符文轮 · 动态`,compId:263,vec:!1,params:[{k:`p0`,label:`半径`,min:.2,max:1.1,def:.72,step:.01,kind:`range`},{k:`p1`,label:`符号数`,min:6,max:40,def:18,step:1,kind:`range`},{k:`p2`,label:`字宽比`,min:.1,max:.98,def:.62,step:.02,kind:`range`},{k:`p3`,label:`字高`,min:.02,max:.3,def:.11,step:.005,kind:`range`},{k:`p4`,label:`旋转速度`,min:-2,max:2,def:.18,step:.05,kind:`range`}]},{id:`ScriptBand`,name:`ScriptBand`,zh:`密文环带`,cat:`rune`,desc:`密文环带 · 动态`,compId:264,vec:!1,params:[{k:`p0`,label:`笔画高`,min:.01,max:.16,def:.045,step:.002,kind:`range`},{k:`p1`,label:`内半径`,min:.05,max:1,def:.52,step:.01,kind:`range`},{k:`p2`,label:`外半径`,min:.15,max:1.15,def:.84,step:.01,kind:`range`},{k:`p3`,label:`字距`,min:.03,max:.3,def:.1,step:.005,kind:`range`},{k:`p4`,label:`流动速度`,min:-3,max:3,def:.35,step:.05,kind:`range`}]},{id:`CodeSigil`,name:`CodeSigil`,zh:`代码法阵`,cat:`rune`,desc:`代码法阵 · 动态`,compId:265,vec:!1,params:[{k:`p0`,label:`半径`,min:.2,max:1.1,def:.74,step:.01,kind:`range`},{k:`p1`,label:`字符数`,min:6,max:40,def:20,step:1,kind:`range`},{k:`p2`,label:`字宽比`,min:.1,max:.98,def:.6,step:.02,kind:`range`},{k:`p3`,label:`字高`,min:.02,max:.26,def:.1,step:.005,kind:`range`},{k:`p4`,label:`旋转速度`,min:-2,max:2,def:.15,step:.05,kind:`range`}]},{id:`FlameSeal`,name:`FlameSeal`,zh:`烈焰法阵`,cat:`rune`,desc:`烈焰法阵 · 动态`,compId:266,vec:!1,params:[{k:`p0`,label:`环半径`,min:.2,max:1.1,def:.78,step:.01,kind:`range`},{k:`p1`,label:`火舌数`,min:6,max:48,def:18,step:1,kind:`range`},{k:`p2`,label:`火舌长度`,min:.02,max:.4,def:.14,step:.005,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.04,def:.007,step:.001,kind:`range`},{k:`p4`,label:`脉动速度`,min:0,max:3,def:1,step:.05,kind:`range`}]},{id:`FrostSigil`,name:`FrostSigil`,zh:`寒冰法阵`,cat:`rune`,desc:`寒冰法阵`,compId:267,vec:!1,params:[{k:`p0`,label:`半径`,min:.2,max:1.05,def:.76,step:.01,kind:`range`},{k:`p1`,label:`冰刺数`,min:6,max:48,def:24,step:1,kind:`range`},{k:`p2`,label:`线宽`,min:.002,max:.03,def:.006,step:.001,kind:`range`},{k:`p3`,label:`旋转`,min:0,max:6.28,def:.5,step:.01,kind:`range`}]},{id:`ArcaneField`,name:`ArcaneField`,zh:`奥术力场`,cat:`rune`,desc:`奥术力场 · 动态`,compId:268,vec:!1,params:[{k:`p0`,label:`外环半径`,min:.3,max:1.15,def:.9,step:.01,kind:`range`},{k:`p1`,label:`环数`,min:1,max:8,def:4,step:1,kind:`range`},{k:`p2`,label:`弧段数`,min:2,max:32,def:8,step:1,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.04,def:.007,step:.001,kind:`range`},{k:`p4`,label:`旋转速度`,min:-2,max:2,def:.35,step:.05,kind:`range`}]},{id:`SummonArray`,name:`SummonArray`,zh:`召唤阵`,cat:`rune`,desc:`召唤阵 · 动态`,compId:269,vec:!1,params:[{k:`p0`,label:`半径`,min:.3,max:1.15,def:.88,step:.01,kind:`range`},{k:`p1`,label:`多边形边数`,min:3,max:12,def:6,step:1,kind:`range`},{k:`p2`,label:`刻度数`,min:4,max:48,def:20,step:1,kind:`range`},{k:`p3`,label:`符文数`,min:6,max:40,def:16,step:1,kind:`range`},{k:`p4`,label:`线宽`,min:.002,max:.03,def:.005,step:.001,kind:`range`},{k:`p5`,label:`旋转速度`,min:-2,max:2,def:.12,step:.05,kind:`range`}]},{id:`VortexGate`,name:`VortexGate`,zh:`漩涡之门`,cat:`rune`,desc:`漩涡之门 · 动态`,compId:270,vec:!1,params:[{k:`p0`,label:`旋臂数`,min:1,max:8,def:3,step:1,kind:`range`},{k:`p1`,label:`臂宽`,min:.01,max:.35,def:.09,step:.005,kind:`range`},{k:`p2`,label:`旋紧度`,min:.5,max:6,def:2.2,step:.05,kind:`range`},{k:`p3`,label:`吸入速度`,min:0,max:4,def:1,step:.05,kind:`range`},{k:`p4`,label:`中心半径`,min:.02,max:.5,def:.18,step:.005,kind:`range`}]},{id:`Bokeh`,name:`Bokeh`,zh:`散景光斑`,cat:`radial`,desc:`散景光斑`,compId:271,vec:!1,params:[{k:`p0`,label:`光斑数量`,min:2,max:14,def:7,step:1,kind:`range`},{k:`p1`,label:`光斑尺寸`,min:.02,max:.3,def:.1,step:.005,kind:`range`},{k:`p2`,label:`亮度差`,min:0,max:1,def:.5,step:.05,kind:`range`},{k:`p3`,label:`边缘柔化`,min:.05,max:1,def:.55,step:.01,kind:`range`},{k:`p4`,label:`分布范围`,min:0,max:1,def:.85,step:.01,kind:`range`}]},{id:`AnamorphicFlare`,name:`AnamorphicFlare`,zh:`横向耀斑`,cat:`radial`,desc:`横向耀斑`,compId:272,vec:!1,params:[{k:`p0`,label:`横向长度`,min:.08,max:1.2,def:.46,step:.01,kind:`range`},{k:`p1`,label:`光条粗细`,min:.004,max:.1,def:.03,step:.001,kind:`range`},{k:`p2`,label:`中心核`,min:.01,max:.4,def:.1,step:.005,kind:`range`},{k:`p3`,label:`竖向比例`,min:0,max:1.2,def:.18,step:.02,kind:`range`}]},{id:`GodRay`,name:`GodRay`,zh:`体积光柱`,cat:`radial`,desc:`体积光柱`,compId:273,vec:!1,params:[{k:`p0`,label:`光柱数`,min:4,max:24,def:11,step:1,kind:`range`},{k:`p1`,label:`张角`,min:.15,max:.95,def:.52,step:.01,kind:`range`},{k:`p2`,label:`衰减长度`,min:.3,max:1.6,def:.95,step:.02,kind:`range`},{k:`p3`,label:`光柱柔化`,min:.2,max:1,def:.55,step:.01,kind:`range`},{k:`p4`,label:`噪声强度`,min:0,max:1,def:.45,step:.02,kind:`range`}]},{id:`RadialWave`,name:`RadialWave`,zh:`环形波浪`,cat:`radial`,desc:`环形波浪`,compId:274,vec:!1,params:[{k:`p0`,label:`波数`,min:3,max:18,def:8,step:1,kind:`range`},{k:`p1`,label:`振幅`,min:0,max:.15,def:.05,step:.002,kind:`range`},{k:`p2`,label:`相位`,min:0,max:6.28,def:.6,step:.02,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.03,def:.008,step:.001,kind:`range`},{k:`p4`,label:`环数`,min:2,max:24,def:7,step:1,kind:`range`}]},{id:`Metaballs`,name:`Metaballs`,zh:`元球融合`,cat:`shape`,desc:`元球融合`,compId:275,vec:!1,params:[{k:`p0`,label:`球数`,min:2,max:10,def:6,step:1,kind:`range`},{k:`p1`,label:`分布范围`,min:.15,max:.95,def:.62,step:.01,kind:`range`},{k:`p2`,label:`场强`,min:.05,max:.6,def:.14,step:.005,kind:`range`},{k:`p3`,label:`阈值`,min:.3,max:4,def:2.6,step:.05,kind:`range`},{k:`p4`,label:`融合柔化`,min:.02,max:1,def:.35,step:.01,kind:`range`}]},{id:`Flower`,name:`Flower`,zh:`花瓣花窗`,cat:`shape`,desc:`花瓣花窗`,compId:276,vec:!1,params:[{k:`p0`,label:`花瓣数`,min:3,max:16,def:6,step:1,kind:`range`},{k:`p1`,label:`半径`,min:.2,max:1,def:.48,step:.01,kind:`range`},{k:`p2`,label:`相位`,min:0,max:6.28,def:0,step:.02,kind:`range`},{k:`p3`,label:`瓣形`,min:.06,max:1.2,def:.45,step:.01,kind:`range`},{k:`p4`,label:`线宽`,min:.002,max:.03,def:.007,step:.001,kind:`range`}]},{id:`GlintSpark`,name:`GlintSpark`,zh:`星光闪烁`,cat:`shape`,desc:`星光闪烁 · 动态`,compId:277,vec:!1,params:[{k:`p0`,label:`臂长`,min:.15,max:1.2,def:.85,step:.01,kind:`range`},{k:`p1`,label:`尖度`,min:6,max:64,def:26,step:1,kind:`range`},{k:`p2`,label:`芯大小`,min:.01,max:.25,def:.05,step:.005,kind:`range`},{k:`p3`,label:`臂数`,min:3,max:8,def:4,step:1,kind:`range`},{k:`p4`,label:`闪烁速度`,min:0,max:3,def:1.2,step:.05,kind:`range`}]},{id:`Kaleido`,name:`Kaleido`,zh:`万花筒`,cat:`pattern`,desc:`万花筒`,compId:278,vec:!1,params:[{k:`p0`,label:`扇区数`,min:3,max:16,def:8,step:1,kind:`range`},{k:`p1`,label:`缩放`,min:.3,max:6,def:2.8,step:.05,kind:`range`},{k:`p2`,label:`旋转`,min:0,max:6.28,def:.5,step:.02,kind:`range`},{k:`p3`,label:`对比`,min:.2,max:4,def:2.8,step:.05,kind:`range`}]},{id:`StainedGlass`,name:`StainedGlass`,zh:`彩窗铅条`,cat:`pattern`,desc:`彩窗铅条`,compId:279,vec:!1,params:[{k:`p0`,label:`密度`,min:2,max:16,def:6,step:.5,kind:`range`},{k:`p1`,label:`铅条宽`,min:.01,max:.25,def:.06,step:.005,kind:`range`},{k:`p2`,label:`纹理强度`,min:0,max:1,def:.5,step:.02,kind:`range`},{k:`p3`,label:`边柔化`,min:.2,max:3,def:1,step:.05,kind:`range`}]},{id:`Camo`,name:`Camo`,zh:`迷彩`,cat:`pattern`,desc:`迷彩`,compId:280,vec:!1,params:[{k:`p0`,label:`缩放`,min:.3,max:8,def:2.2,step:.05,kind:`range`},{k:`p1`,label:`扭曲`,min:0,max:1,def:.45,step:.02,kind:`range`},{k:`p2`,label:`边缘硬度`,min:.02,max:.6,def:.16,step:.01,kind:`range`},{k:`p3`,label:`旋转`,min:0,max:6.28,def:.3,step:.02,kind:`range`},{k:`p4`,label:`色阶`,min:2,max:5,def:2,step:1,kind:`range`}]},{id:`Sierpinski`,name:`Sierpinski`,zh:`分形三角`,cat:`pattern`,desc:`分形三角`,compId:281,vec:!1,params:[{k:`p0`,label:`格数`,min:4,max:64,def:24,step:1,kind:`range`},{k:`p1`,label:`留白半径`,min:.4,max:1.05,def:.96,step:.01,kind:`range`},{k:`p2`,label:`底纹强度`,min:0,max:1,def:0,step:.02,kind:`range`}]},{id:`Terrazzo`,name:`Terrazzo`,zh:`水磨石`,cat:`pattern`,desc:`水磨石`,compId:282,vec:!1,params:[{k:`p0`,label:`密度`,min:3,max:20,def:7,step:.5,kind:`range`},{k:`p1`,label:`块大小`,min:.05,max:.5,def:.2,step:.005,kind:`range`},{k:`p2`,label:`出现概率`,min:.1,max:1,def:.75,step:.02,kind:`range`},{k:`p3`,label:`边缘柔化`,min:.002,max:.06,def:.012,step:.002,kind:`range`},{k:`p4`,label:`描边宽`,min:0,max:.06,def:0,step:.002,kind:`range`}]},{id:`Snowflake`,name:`Snowflake`,zh:`雪花晶体`,cat:`natural`,desc:`雪花晶体`,compId:283,vec:!1,params:[{k:`p0`,label:`半径`,min:.3,max:1,def:.86,step:.01,kind:`range`},{k:`p1`,label:`分支数`,min:1,max:6,def:4,step:1,kind:`range`},{k:`p2`,label:`线宽`,min:.002,max:.025,def:.007,step:.001,kind:`range`},{k:`p3`,label:`分支长度`,min:.4,max:1.4,def:.9,step:.02,kind:`range`},{k:`p4`,label:`臂数`,min:3,max:8,def:6,step:1,kind:`range`}]},{id:`LensDirt`,name:`LensDirt`,zh:`镜头污渍`,cat:`natural`,desc:`镜头污渍`,compId:284,vec:!1,params:[{k:`p0`,label:`横向拉伸`,min:.3,max:3,def:1.1,step:.05,kind:`range`},{k:`p1`,label:`污渍覆盖`,min:.02,max:1,def:.5,step:.02,kind:`range`},{k:`p2`,label:`划痕数`,min:0,max:6,def:3,step:1,kind:`range`},{k:`p3`,label:`尘点数`,min:0,max:12,def:7,step:1,kind:`range`},{k:`p4`,label:`径向衰减`,min:.6,max:1.6,def:1,step:.02,kind:`range`}]},{id:`RainGlass`,name:`RainGlass`,zh:`雨滴玻璃`,cat:`natural`,desc:`雨滴玻璃 · 动态`,compId:285,vec:!1,params:[{k:`p0`,label:`雨滴数`,min:4,max:24,def:12,step:1,kind:`range`},{k:`p1`,label:`雨滴尺寸`,min:.01,max:.12,def:.035,step:.002,kind:`range`},{k:`p2`,label:`尾迹长度`,min:.5,max:6,def:2.2,step:.05,kind:`range`},{k:`p3`,label:`下落速度`,min:0,max:3,def:1,step:.05,kind:`range`},{k:`p4`,label:`边缘亮度`,min:.2,max:1.2,def:.85,step:.02,kind:`range`}]},{id:`HammeredMetal`,name:`HammeredMetal`,zh:`锤纹金属`,cat:`natural`,desc:`锤纹金属`,compId:286,vec:!1,params:[{k:`p0`,label:`密度`,min:2,max:14,def:6,step:.5,kind:`range`},{k:`p1`,label:`凹坑大小`,min:.1,max:.9,def:.42,step:.01,kind:`range`},{k:`p2`,label:`对比`,min:.05,max:1,def:.6,step:.02,kind:`range`},{k:`p3`,label:`磨损`,min:0,max:.4,def:.12,step:.01,kind:`range`}]},{id:`ShieldHex`,name:`ShieldHex`,zh:`能量护盾`,cat:`energy`,desc:`能量护盾 · 动态`,compId:287,vec:!1,params:[{k:`p0`,label:`网格密度`,min:2,max:12,def:5,step:.5,kind:`range`},{k:`p1`,label:`网格线宽`,min:.01,max:.2,def:.05,step:.005,kind:`range`},{k:`p2`,label:`护盾半径`,min:.3,max:1.05,def:.92,step:.01,kind:`range`},{k:`p3`,label:`脉动速度`,min:0,max:3,def:1,step:.05,kind:`range`},{k:`p4`,label:`脉动强度`,min:0,max:1,def:.7,step:.02,kind:`range`}]},{id:`PyroBurst`,name:`PyroBurst`,zh:`烟火爆发`,cat:`energy`,desc:`烟火爆发 · 动态`,compId:288,vec:!1,params:[{k:`p0`,label:`火花数`,min:6,max:32,def:18,step:1,kind:`range`},{k:`p1`,label:`火花粗细`,min:.01,max:.15,def:.045,step:.002,kind:`range`},{k:`p2`,label:`最大半径`,min:.3,max:1.1,def:.92,step:.01,kind:`range`},{k:`p3`,label:`爆发速度`,min:.05,max:2,def:1,step:.05,kind:`range`},{k:`p4`,label:`尾迹长度`,min:.05,max:1,def:.35,step:.02,kind:`range`}]},{id:`LensBlur`,name:`LensBlur`,zh:`景深散焦`,cat:`radial`,desc:`景深散焦`,compId:289,vec:!1,params:[{k:`p0`,label:`光斑数量`,min:4,max:28,def:12,step:1,kind:`range`},{k:`p1`,label:`焦内半径`,min:0,max:.7,def:.22,step:.01,kind:`range`},{k:`p2`,label:`散焦增幅`,min:.2,max:4,def:1.8,step:.05,kind:`range`},{k:`p3`,label:`光圈叶片`,min:3,max:12,def:6,step:1,kind:`range`},{k:`p4`,label:`亮度`,min:.3,max:1.4,def:.9,step:.02,kind:`range`}]},{id:`ChromaticEdge`,name:`ChromaticEdge`,zh:`镜头色散`,cat:`radial`,desc:`镜头色散`,compId:290,vec:!1,params:[{k:`p0`,label:`环数`,min:3,max:20,def:7,step:1,kind:`range`},{k:`p1`,label:`色散量`,min:0,max:.12,def:.035,step:.002,kind:`range`},{k:`p2`,label:`线宽`,min:.0015,max:.03,def:.006,step:5e-4,kind:`range`},{k:`p3`,label:`环亮度`,min:.3,max:1.4,def:.95,step:.02,kind:`range`},{k:`p4`,label:`中心留白`,min:0,max:.6,def:.1,step:.01,kind:`range`}]},{id:`ArrowHead`,name:`ArrowHead`,zh:`箭头形`,cat:`shape`,desc:`箭头形`,compId:291,vec:!1,params:[{k:`p0`,label:`头长`,min:.15,max:1.2,def:.62,step:.01,kind:`range`},{k:`p1`,label:`头半宽`,min:.08,max:.9,def:.42,step:.01,kind:`range`},{k:`p2`,label:`杆半宽`,min:.01,max:.4,def:.12,step:.005,kind:`range`},{k:`p3`,label:`杆长`,min:0,max:1,def:.34,step:.01,kind:`range`},{k:`p4`,label:`边缘柔化`,min:.002,max:.06,def:.012,step:.001,kind:`range`}]},{id:`PuzzlePiece`,name:`PuzzlePiece`,zh:`拼图块`,cat:`shape`,desc:`拼图块`,compId:292,vec:!1,params:[{k:`p0`,label:`格数`,min:1,max:8,def:3,step:1,kind:`range`},{k:`p1`,label:`凸耳大小`,min:.06,max:.5,def:.22,step:.01,kind:`range`},{k:`p2`,label:`块大小`,min:.55,max:.95,def:.8,step:.01,kind:`range`},{k:`p3`,label:`线宽`,min:.002,max:.03,def:.007,step:.001,kind:`range`},{k:`p4`,label:`边缘柔化`,min:.002,max:.04,def:.004,step:.001,kind:`range`}]},{id:`Plaid`,name:`Plaid`,zh:`苏格兰格纹`,cat:`pattern`,desc:`苏格兰格纹`,compId:293,vec:!1,params:[{k:`p0`,label:`格数`,min:2,max:16,def:6,step:1,kind:`range`},{k:`p1`,label:`主条宽`,min:.05,max:.45,def:.26,step:.01,kind:`range`},{k:`p2`,label:`细条宽`,min:.01,max:.2,def:.055,step:.005,kind:`range`},{k:`p3`,label:`细条数量`,min:1,max:4,def:2,step:1,kind:`range`},{k:`p4`,label:`交织对比`,min:0,max:1,def:.55,step:.02,kind:`range`}]},{id:`Seigaiha`,name:`Seigaiha`,zh:`青海波`,cat:`pattern`,desc:`青海波`,compId:294,vec:!1,params:[{k:`p0`,label:`密排数`,min:3,max:16,def:7,step:1,kind:`range`},{k:`p1`,label:`环数`,min:1,max:5,def:3,step:1,kind:`range`},{k:`p2`,label:`线宽`,min:.002,max:.03,def:.006,step:.001,kind:`range`},{k:`p3`,label:`柔化`,min:.2,max:1.2,def:.6,step:.02,kind:`range`},{k:`p4`,label:`行错位`,min:0,max:.5,def:.5,step:.01,kind:`range`}]},{id:`Maze`,name:`Maze`,zh:`迷宫纹`,cat:`pattern`,desc:`迷宫纹`,compId:295,vec:!1,params:[{k:`p0`,label:`格数`,min:3,max:20,def:7,step:1,kind:`range`},{k:`p1`,label:`通路比例`,min:0,max:.75,def:.34,step:.01,kind:`range`},{k:`p2`,label:`线宽`,min:.002,max:.025,def:.006,step:.001,kind:`range`},{k:`p3`,label:`柔化`,min:.2,max:1.2,def:.6,step:.02,kind:`range`},{k:`p4`,label:`边种子`,min:0,max:1,def:.37,step:.02,kind:`range`}]},{id:`Guilloche`,name:`Guilloche`,zh:`扭索花纹`,cat:`pattern`,desc:`扭索花纹`,compId:296,vec:!1,params:[{k:`p0`,label:`波动数 X`,min:2,max:14,def:5,step:1,kind:`range`},{k:`p1`,label:`波动数 Y`,min:2,max:14,def:5,step:1,kind:`range`},{k:`p2`,label:`扭曲强度`,min:0,max:8,def:2.4,step:.05,kind:`range`},{k:`p3`,label:`疏密`,min:1,max:14,def:4,step:.2,kind:`range`},{k:`p4`,label:`线宽`,min:.0015,max:.03,def:.005,step:5e-4,kind:`range`}]},{id:`SaltFlat`,name:`SaltFlat`,zh:`盐渍结晶`,cat:`natural`,desc:`盐渍结晶`,compId:297,vec:!1,params:[{k:`p0`,label:`晶格密度`,min:2,max:14,def:6,step:.5,kind:`range`},{k:`p1`,label:`裂纹宽度`,min:.004,max:.1,def:.03,step:.002,kind:`range`},{k:`p2`,label:`裂纹亮度`,min:.2,max:1.4,def:.95,step:.02,kind:`range`},{k:`p3`,label:`晶粒亮度`,min:0,max:.7,def:.26,step:.02,kind:`range`},{k:`p4`,label:`破碎度`,min:0,max:1,def:.55,step:.02,kind:`range`}]},{id:`Feather`,name:`Feather`,zh:`羽绒纹理`,cat:`natural`,desc:`羽绒纹理`,compId:298,vec:!1,params:[{k:`p0`,label:`羽枝对数`,min:4,max:16,def:9,step:1,kind:`range`},{k:`p1`,label:`羽枝长度`,min:.1,max:1,def:.52,step:.01,kind:`range`},{k:`p2`,label:`主轴宽度`,min:.002,max:.04,def:.008,step:.001,kind:`range`},{k:`p3`,label:`摆幅`,min:0,max:1,def:.35,step:.02,kind:`range`},{k:`p4`,label:`羽枝线宽`,min:.0015,max:.02,def:.005,step:5e-4,kind:`range`}]},{id:`Asphalt`,name:`Asphalt`,zh:`沥青颗粒`,cat:`natural`,desc:`沥青颗粒`,compId:299,vec:!1,params:[{k:`p0`,label:`石粒密度`,min:4,max:24,def:11,step:1,kind:`range`},{k:`p1`,label:`石粒大小`,min:.06,max:.6,def:.26,step:.01,kind:`range`},{k:`p2`,label:`石粒对比`,min:0,max:1,def:.62,step:.02,kind:`range`},{k:`p3`,label:`边缘柔化`,min:.002,max:.06,def:.01,step:.001,kind:`range`},{k:`p4`,label:`砂底亮度`,min:0,max:.6,def:.22,step:.02,kind:`range`}]},{id:`Travertine`,name:`Travertine`,zh:`洞石纹理`,cat:`natural`,desc:`洞石纹理`,compId:300,vec:!1,params:[{k:`p0`,label:`层理密度`,min:2,max:16,def:7,step:.5,kind:`range`},{k:`p1`,label:`孔洞数量`,min:2,max:18,def:9,step:1,kind:`range`},{k:`p2`,label:`孔洞大小`,min:.02,max:.16,def:.055,step:.002,kind:`range`},{k:`p3`,label:`孔洞深度`,min:.1,max:1,def:.62,step:.02,kind:`range`},{k:`p4`,label:`层理对比`,min:0,max:1,def:.45,step:.02,kind:`range`}]},{id:`WaveformBar`,name:`WaveformBar`,zh:`音频频谱条`,cat:`digital`,desc:`音频频谱条 · 动态`,compId:301,vec:!1,params:[{k:`p0`,label:`条数`,min:8,max:48,def:22,step:1,kind:`range`},{k:`p1`,label:`最大高度`,min:.1,max:1,def:.82,step:.01,kind:`range`},{k:`p2`,label:`跳动速度`,min:.2,max:4,def:1.5,step:.05,kind:`range`},{k:`p3`,label:`条宽比`,min:.2,max:1,def:.68,step:.02,kind:`range`},{k:`p4`,label:`峰值抖动`,min:0,max:1,def:.42,step:.02,kind:`range`}]},{id:`PixelSort`,name:`PixelSort`,zh:`像素排序故障`,cat:`digital`,desc:`像素排序故障`,compId:302,vec:!1,params:[{k:`p0`,label:`位移量`,min:0,max:.8,def:.34,step:.01,kind:`range`},{k:`p1`,label:`列数`,min:4,max:40,def:14,step:1,kind:`range`},{k:`p2`,label:`触发阈值`,min:0,max:1,def:.45,step:.02,kind:`range`},{k:`p3`,label:`硬边程度`,min:0,max:1,def:.55,step:.02,kind:`range`},{k:`p4`,label:`底噪密度`,min:1,max:10,def:3.4,step:.2,kind:`range`}]},{id:`HexData`,name:`HexData`,zh:`六角数据格`,cat:`digital`,desc:`六角数据格`,compId:303,vec:!1,params:[{k:`p0`,label:`六角密度`,min:3,max:20,def:8,step:.5,kind:`range`},{k:`p1`,label:`填充亮度`,min:0,max:1,def:.8,step:.02,kind:`range`},{k:`p2`,label:`数据密度`,min:0,max:1,def:.45,step:.02,kind:`range`},{k:`p3`,label:`发光层数`,min:0,max:4,def:2,step:1,kind:`range`},{k:`p4`,label:`线宽`,min:.002,max:.04,def:.008,step:.001,kind:`range`}]},{id:`TeslaCoil`,name:`TeslaCoil`,zh:`特斯拉线圈`,cat:`energy`,desc:`特斯拉线圈 · 动态`,compId:304,vec:!1,params:[{k:`p0`,label:`电弧数`,min:1,max:6,def:4,step:1,kind:`range`},{k:`p1`,label:`长度`,min:.15,max:1,def:.72,step:.01,kind:`range`},{k:`p2`,label:`抖动速度`,min:.5,max:8,def:3,step:.1,kind:`range`},{k:`p3`,label:`线宽`,min:.0015,max:.025,def:.005,step:5e-4,kind:`range`},{k:`p4`,label:`起点高度`,min:0,max:.6,def:.18,step:.01,kind:`range`}]},{id:`IonOrb`,name:`IonOrb`,zh:`离子球`,cat:`energy`,desc:`离子球 · 动态`,compId:305,vec:!1,params:[{k:`p0`,label:`触须数`,min:4,max:20,def:11,step:1,kind:`range`},{k:`p1`,label:`球半径`,min:.08,max:.8,def:.3,step:.01,kind:`range`},{k:`p2`,label:`脉动速度`,min:0,max:6,def:1.6,step:.05,kind:`range`},{k:`p3`,label:`线宽`,min:.0015,max:.02,def:.004,step:5e-4,kind:`range`},{k:`p4`,label:`内核亮度`,min:0,max:1,def:.85,step:.02,kind:`range`}]},{id:`Singularity`,name:`Singularity`,zh:`奇点`,cat:`energy`,desc:`奇点 · 动态`,compId:306,vec:!1,params:[{k:`p0`,label:`视界半径`,min:.05,max:.5,def:.16,step:.005,kind:`range`},{k:`p1`,label:`旋转速度`,min:0,max:5,def:1.2,step:.05,kind:`range`},{k:`p2`,label:`盘纹数`,min:3,max:18,def:7,step:1,kind:`range`},{k:`p3`,label:`盘倾斜`,min:0,max:1,def:.62,step:.02,kind:`range`},{k:`p4`,label:`吸积盘半径`,min:.6,max:2.4,def:1.7,step:.05,kind:`range`}]}],V=new Set(`Circle.Ring.RadialGradient.Vignette.Sunburst.LensFlare.Polygon.Star.RoundedRect.Cross.Crescent.Gear.Stripes.Checker.Dots.Grid.HexGrid.LinearGradient.Sweep.SquareGradient.ValueNoise.FBM.Turbulence.VoronoiCells.VoronoiEdges.Scanlines.PixelGrid.LightStreak.ArcRing.PieSlice.NovaBurst.RadialStreak.IrisBlades.DomeFalloff.Halo.CompassTick.RadialBlurMask.Ellipse.Capsule.RoundedPolygon.Squircle.Bell.ConeParaboloid.Pyramid.Thorn.Blob.CloudShape.Splat.HandDrawn.HeartLeafTeardrop.BeveledShape.FragmentChip.SDFRing.TrapezoidArc.SpikeBurst.Brick.Herringbone.BasketWeave.Parquet.Scales.Knit.Chainmail.Weave.Truchet.TriangleGrid.DiamondGrid.RoofTiles.PavingStone.CrossHatch.Halftone.IslamicPattern.CelticKnot.Circuit.FibonacciDot.CrackedTiles.DotHexStagger.RuneRing.WovenMesh.Perforated.SnakeDots.DiamondGradient.ShapeGradient.SphericalGradient.RingGradient.MultiLinear.ConeGradient.RadialSteps.Perlin.Simplex.Ridged.Billow.Curl.Anisotropic.Directional.WhiteNoise.BlueNoise.WorleyRidge.WorleyBorder.Gabor.Crystal.Creased.ReactionDiffusion.DomainWarp.Wood.Marble.Rust.DirtGrunge.Splotch.Moss.Stone.Gravel.Sand.SnowIce.FurGrass.Fibers.Leather.Paper.Scratch.Speckle.Splatter.ScaleKeratin.Tendril.HudFrame.Barcode.PerspectiveGrid.RandomBlocks.EnergyBeam.Trail.ImpactCrack.Shatter.ShockwaveFlat.Slash.ExplosionSpikes.SmokePuff.MuzzleFlash.FlowMap.TurbulenceMap.RadialFlow.VortexFlow.DirectionalFlow.PolarFlow.HeightNormal.VectorWarp.Displacement.PositionGradient.DissolveEdge.SDFShapeMask.EdgeMask.ThicknessMask.FresnelMask.GradientRamp.Moire.Fingerprint.ChevronStripe.CrackedMud.Coral.DuneRipple.Bark.Silk.PixelDissolve.SlotVent.Honeycomb.ScreenTone.ChainArmor.RustPatch.WeatheredPaint.Sediment.FrostFern.AnisoBrushed.FiberPaper.InkBleed.DataCode.SunburstRays.GearTeeth.ContourLines.GridMosaic.SnakeSkin.PebbleField.CharredCoal.GrainNoise.CellularNoise.PowderNoise.QrBlocks.RibbonFade.RibbonTaper.RibbonCore.CometRibbon.LightSaber.ScimitarRibbon.ClawRake.RibbonWake.WindStreak.SigilFrame.DialMarks.SpokeWheel.RayBurst.GeoSeal.AstralLock.QuadWard.WebSigil.FrostSigil.Bokeh.AnamorphicFlare.GodRay.RadialWave.Metaballs.Flower.Kaleido.StainedGlass.Camo.Sierpinski.Terrazzo.Snowflake.LensDirt.HammeredMetal.LensBlur.ChromaticEdge.ArrowHead.PuzzlePiece.Plaid.Seigaiha.Maze.Guilloche.SaltFlat.Feather.Asphalt.Travertine.PixelSort.HexData`.split(`.`)),H=`#version 300 es
precision highp float;
precision highp int;

uniform vec2  u_res;
uniform float u_time;
uniform float u_seed;
uniform vec2  u_scaleXY;
uniform vec2  u_offset;
uniform vec2  u_scroll;
uniform float u_rot;
uniform float u_polar;
uniform float u_p[8];
uniform sampler2D u_trailTex;
uniform sampler2D u_curves;
uniform float u_curvesOn;
uniform float u_valueCurveOn;
uniform float u_alphaCurveOn;
uniform float u_grayGenerator;
uniform float u_contrast;
uniform float u_brightness;
uniform float u_toneLegacy;
uniform vec3 u_exposure;
uniform vec3 u_hsl;
uniform float u_grayscale;
uniform float u_invert;
/* 色阶 Levels（图层通用，对标原版后处理的伽马 + 输入/输出黑白点） */
uniform float u_gamma;
uniform float u_inMin;
uniform float u_inMax;
uniform float u_outMin;
uniform float u_outMax;
uniform int   u_rampMode;
uniform vec3  u_color;
uniform sampler2D u_ramp;
/* 自定义图片层的图片宽高比（ImageLayer 用；其他类型未用到会被编译器裁掉） */
uniform float u_dotImgAspect;
uniform float u_slashMaskFeather;
uniform float u_slashBladeOffset;

out vec4 fragColor;

vec2 gP;   // 以画面中心为原点、短边为单位的坐标
vec2 gT;   // gP + 0.5，即 [0,1] 纹理坐标
float gTl; // 一圈长度参考（2π 口径）
#define P gP
#define T gT
#define PI 3.14159265359
#define TAU 6.28318530718

/* p0..p7 直接映射到参数槽 */
#define p0 u_p[0]
#define p1 u_p[1]
#define p2 u_p[2]
#define p3 u_p[3]
#define p4 u_p[4]
#define p5 u_p[5]
#define p6 u_p[6]
#define p7 u_p[7]

/* ---------- 输出包装 ----------
   ★ 原版合成模型（mega-shader main()）：每个生成器的值本身就是图层 alpha
   （baseAlpha = clamp(val)，预乘合成）。所以 SOLID 与 GLOW 的 alpha 都取值本身——
   两者的差别只在语义（实心图案 vs 发光），输出数学一致。
   黑底文档时引擎会把 alpha 烧回 rgb（COMP_FRAG b.a≥1 分支），观感与旧版一致。 */
vec4 SOLID(float v){ return vec4(vec3(v), clamp(v, 0.0, 1.0)); }
vec4 GLOW (float v){ return vec4(vec3(v), clamp(v, 0.0, 1.0)); }

/* ---------- 基础 ---------- */
mat2 rot2(float a){ float c = cos(a), s = sin(a); return mat2(c, -s, s, c); }

/* 带一像素抗锯齿的软边：细线在任意分辨率下都不会消失 */
float sstep(float a, float b, float x){
  float lo = min(a, b), hi = max(a, b);
  float w = max(fwidth(x) * 0.75, 1.0e-5);
  return smoothstep(lo - w, hi + w, x);
}
/* 环形/带状：中心 c、半宽 w */
float band(float x, float c, float w){
  return 1.0 - sstep(w, w + max(fwidth(x) * 0.75, 1.0e-5), abs(x - c));
}
/* 直线距离场（无限长，法线方向 n） */
float sdLine(vec2 p, vec2 n){ return abs(dot(p, n)); }

/* ---------- 哈希 ---------- */
float h11(float p){ p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float h21(vec2 p){
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float hashFast(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec2 h22(vec2 p){
  vec3 q = fract(vec3(p.xyx) * vec3(443.897, 441.423, 437.195));
  q += dot(q, q.yzx + 19.19);
  return fract(vec2((q.x + q.y) * q.z, (q.x + q.z) * q.y));
}
vec3 h33(vec3 p){
  p = vec3(dot(p, vec3(127.1, 311.7, 74.7)),
           dot(p, vec3(269.5, 183.3, 246.1)),
           dot(p, vec3(113.5, 271.9, 124.6)));
  return fract(sin(p) * 43758.5453123);
}

/* 四方连续开关：由「变换」里的「噪声四方连续」勾选控制。
   开启后，下面所有噪声/元胞函数会自动按画面边界卷绕采样域，
   于是四条边上的采样点与对边完全重合 ⇒ 左右、上下都能无缝接上。
   ★ 只对「域本身连续」的噪声有意义；分屏、镜像、极坐标类天生不是周期函数，另论。 */
uniform float u_tileOn;
uniform float u_noiseTileOn;
/* 采样域在 x / y 方向跨越的整数格点数。
   ★ 这是平铺精度最关键的一个量：必须是「画面里那个噪声输入坐标的实际跨度」。
   CPU 端只给出画面在 P 坐标下的边长（u_tilePer，单位＝噪声格点 × 缩放），
   生成器再按自己把 P 放大了几倍来换算 —— 见 tilePer(p, span)。 */
uniform vec2  u_tilePer;

vec2 gvec(vec2 i){ float a = hashFast(i) * TAU; return vec2(cos(a), sin(a)); }

/* 把「sin(k·x)」的角频率 k 修正成整数圈。
   ★ 关键：sin 的相位是「弧度」，不是「格点」。x 横跨画面宽度 W 时，
     相位跨度 = k·W，必须等于 2π 的整数倍，首尾才会同相。
     画面宽 W 就是 u_tilePer.x（P 坐标下跨度），所以取整公式为
         k' = 2π · round(k·W / 2π) / W
     关闭平铺时原样返回，保留作者本来的观感。 */
float tileWaves(float k){
  if (u_noiseTileOn < 0.5) return k;
  float w = max(u_tilePer.x, 1.0e-3);
  float cycles = max(floor(abs(k) * w / TAU + 0.5), 1.0);
  return TAU * cycles / w;
}
/* 同 tileWaves，但允许指定「这个波实际横跨几个画面宽」——
   斜向波 (x+y) 跨度是 2 倍画面宽，径向/其它方向同理。 */
float tileWaves2(float k, float spanMul){
  if (u_noiseTileOn < 0.5) return k;
  float w = max(u_tilePer.x, 1.0e-3) * max(abs(spanMul), 1.0e-3);
  float cycles = max(floor(abs(k) * w / TAU + 0.5), 1.0);
  return TAU * cycles / w;
}

/* ★★ 四方连续的通用配方（隔离实验 _vor2.html 验证：全频段接缝倍率 0.66–1.06，无缝）：
       n     = round(f · u_tilePer)   ← 把频率吸附成整数格点数
       freq' = n / u_tilePer          ← 用吸附后的频率采样（tileSnap）
       per   = n                      ← 周期取同一个整数（tileDim）
   这样格点严格落在采样域的两端，mod(i, n) 必然把两端映射到同一格点。
   ⚠ 反例：只取整「周期」而频率仍是 1.5 这种非整数时，格点对不上域边界，
     实测接缝要差 26–50 倍（见 _vor.html，f=1.5 → 26.1，f=2 → 0.67）。
   ★ 所有函数在 u_noiseTileOn<0.5 时都原样返回 ⇒ 不开平铺时渲染结果与以往完全一致。 */
float tileSnap(float f){
  if (u_noiseTileOn < 0.5) return f;
  float w = max(u_tilePer.x, 1.0e-3);
  return max(floor(abs(f) * w + 0.5), 1.0) / w * sign(abs(f) < 1.0e-6 ? 1.0 : f);
}
/* 吸附后的整数格点数（＝周期） */
float tileN(float f){
  if (u_noiseTileOn < 0.5) return max(abs(f) * max(u_tilePer.x, 1.0e-3), 1.0);
  return max(floor(abs(f) * max(u_tilePer.x, 1.0e-3) + 0.5), 1.0);
}
vec2 tileDim(float f){
  if (u_noiseTileOn < 0.5) return max(u_tilePer * max(abs(f), 1.0e-3), vec2(1.0));
  return vec2(tileN(f));
}
vec2 tileDim(vec2 f){
  if (u_noiseTileOn < 0.5) return max(u_tilePer * max(abs(f), vec2(1.0e-3)), vec2(1.0));
  vec2 w = max(u_tilePer, vec2(1.0e-3));
  return max(floor(abs(f) * w + 0.5), vec2(1.0));
}
vec2 tileRound(vec2 per){ return max(floor(abs(per) + 0.5), vec2(1.0)); }
vec2 tilePer(){ return max(floor(u_tilePer + 0.5), vec2(1.0)); }

/* --- 基础噪声：内置平铺分支（由 u_noiseTileOn 统一开关，per 由调用方传入） --- */
float psnoise(vec2 p, vec2 per){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * f * (f * (f * 6.0 - 15.0) + 10.0);
  vec2 perI = tileRound(per);
  vec2 i0 = i, i1 = i + vec2(1, 0), i2 = i + vec2(0, 1), i3 = i + vec2(1, 1);
  if (u_noiseTileOn > 0.5){
    i0 = mod(i0, perI); i1 = mod(i1, perI); i2 = mod(i2, perI); i3 = mod(i3, perI);
  }
  float a = dot(gvec(i0), f);
  float b = dot(gvec(i1), f - vec2(1, 0));
  float c = dot(gvec(i2), f - vec2(0, 1));
  float d = dot(gvec(i3), f - vec2(1, 1));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
/* 不传周期时用 CPU 基准（对应 f=1 的噪声） */
float psnoise(vec2 p){ return psnoise(p, tilePer()); }
float pnoise(vec2 p){ return clamp(psnoise(p, tilePer()) * 0.7071 + 0.5, 0.0, 1.0); }

/* 值噪声（0..1），开启平铺时按整数格点周期卷绕 */
float vnoise(vec2 p, vec2 per){
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  vec2 perI = tileRound(per);
  vec2 i0 = i, i1 = i + vec2(1, 0), i2 = i + vec2(0, 1), i3 = i + vec2(1, 1);
  if (u_noiseTileOn > 0.5){
    i0 = mod(i0, perI); i1 = mod(i1, perI); i2 = mod(i2, perI); i3 = mod(i3, perI);
  }
  return mix(mix(h21(i0), h21(i1), u.x),
             mix(h21(i2), h21(i3), u.x), u.y);
}
float vnoise(vec2 p){ return vnoise(p, tilePer()); }

/* 归一化分形叠加：按 √Σamp² 归一，避免层数一多就发灰。
   开平铺时每层把「域」与「周期」同步乘以粗糙度，保证各倍频层都还是周期的。 */
float fbm(vec2 p, float oct, float lac, float gain, vec2 per){
  float s = 0.0, amp = 0.5, nrm = 0.0;
  for (int i = 0; i < 10; i++){
    if (float(i) >= oct) break;
    s += amp * psnoise(p, per);
    nrm += amp * amp;
    p *= lac; per *= lac; amp *= gain;
  }
  return clamp(s / sqrt(max(nrm, 1.0e-6)) * 0.7071 + 0.5, 0.0, 1.0);
}
float fbm(vec2 p, float oct, float lac, float gain){ return fbm(p, oct, lac, gain, tilePer()); }

/* 湍流：|噪声| 叠加 */
float turb(vec2 p, float oct, float gain, vec2 per){
  float s = 0.0, amp = 0.5, nrm = 0.0;
  for (int i = 0; i < 10; i++){
    if (float(i) >= oct) break;
    s += amp * abs(psnoise(p, per));
    nrm += amp; p *= 2.0; per *= 2.0; amp *= gain;
  }
  return clamp(s / max(nrm, 1.0e-4) * 1.9, 0.0, 1.0);
}
float turb(vec2 p, float oct, float gain){ return turb(p, oct, gain, tilePer()); }

/* 脊状：1-|噪声| */
float ridged(vec2 p, float oct, float gain, vec2 per){
  float s = 0.0, amp = 0.5, nrm = 0.0;
  for (int i = 0; i < 10; i++){
    if (float(i) >= oct) break;
    s += amp * (1.0 - abs(psnoise(p, per)));
    nrm += amp; p *= 2.0; per *= 2.0; amp *= gain;
  }
  return clamp(s / max(nrm, 1.0e-4), 0.0, 1.0);
}
float ridged(vec2 p, float oct, float gain){ return ridged(p, oct, gain, tilePer()); }

/* ---------- 元胞 ---------- */
/* 返回 (F1, F2, 所属细胞随机值) */
vec3 voronoiF(vec2 p, float jitter, float seed, vec2 per){
  vec2 perI = tileRound(per);
  vec2 n = floor(p), f = fract(p);
  float f1 = 8.0, f2 = 8.0;
  vec2 id = vec2(0.0);
  for (int y = -1; y <= 1; y++){
    for (int x = -1; x <= 1; x++){
      vec2 g = vec2(float(x), float(y));
      vec2 cell = n + g;
      /* 开平铺时把邻居元胞编号卷绕，跨越边界的邻居仍指向同一批元胞 */
      if (u_noiseTileOn > 0.5) cell = mod(cell, perI);
      vec2 o = h22(cell + seed);
      o = 0.5 + jitter * (o - 0.5);
      vec2 r = g + o - f;
      float d = dot(r, r);
      if (d < f1){ f2 = f1; f1 = d; id = cell; }
      else if (d < f2){ f2 = d; }
    }
  }
  return vec3(sqrt(f1), sqrt(f2), h21(id + seed));
}
vec3 voronoiF(vec2 p, float jitter, float seed){ return voronoiF(p, jitter, seed, tilePer()); }

/* ---------- 距离场 ---------- */
float sdCircle(vec2 p, float r){ return length(p) - r; }
float sdBox(vec2 p, vec2 b){ vec2 d = abs(p) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
float sdRoundBox(vec2 p, vec2 b, float r){
  return sdBox(p, b - r) - r;
}
float sdSegment(vec2 p, vec2 a, vec2 b){
  vec2 pa = p - a, ba = b - a;
  float h = clamp(dot(pa, ba) / max(dot(ba, ba), 1.0e-6), 0.0, 1.0);
  return length(pa - ba * h);
}
/* 正多边形（sides 边，radius 外接半径） */
float sdPolygon(vec2 p, float sides, float radius){
  float a = atan(p.y, p.x);
  float seg = TAU / max(sides, 3.0);
  float k = floor(a / seg + 0.5) * seg;
  vec2 n = vec2(cos(k), sin(k));
  float ap = cos(seg * 0.5) * radius;
  return dot(p, n) - ap;
}
/* 星形距离场：points 顶点，内外半径 */
float sdStar(vec2 p, float points, float rIn, float rOut){
  float a = atan(p.y, p.x);
  float seg = TAU / max(points, 3.0);
  float m = mod(a + seg * 0.5, seg) - seg * 0.5;
  float k = m / (seg * 0.5);
  float tri = abs(k);
  float r = mix(rOut, rIn, tri);
  return length(p) - r;
}

/* ---------- 坐标工具 ---------- */
vec2 polar(vec2 p){
  float r = length(p);
  float a = atan(p.y, p.x);
  return vec2(r, a);
}
float ang01(vec2 p){ return atan(p.y, p.x) / TAU + 0.5; }
vec2 rotateUV(vec2 uv, float a){ return rot2(a) * uv; }
vec2 tileRepeat(vec2 uv, vec2 n){ return fract(uv * n) - 0.5; }

/* ---------- 点图案 ----------
   「圆点阵」统一了原版的圆点阵 / 方点阵 / 点阵矩阵三条，
   靠 p_dotShape 在下面几种形状之间切换，再叠上随机位置与随机大小。
   约定：gxy 是「相对格心、单位为格」的坐标（±0.5 上下），
        r 是点的半宽（同样单位为格），e 是边缘过渡宽度。
   返回 0..1 的覆盖度，1 = 点在，0 = 不在。 */
#define DOT_CIRCLE   0.0
#define DOT_SQUARE   1.0
#define DOT_DIAMOND  2.0
#define DOT_CROSS    3.0
#define DOT_STAR     4.0
#define DOT_RING     5.0
#define DOT_IMAGE    6.0

/* 自定义图片纹理：把用户上传的图当「点的形状」用。
   ★ 采样时把 uv 映射到图内并取得该处的**明度 × alpha** 当作覆盖度，
     所以透明底 PNG 直接能用，黑底白图也能用。
     未上传图片时 u_dotImageOn = 0，这段代码走不到。 */
uniform sampler2D u_dotTex;
uniform float u_dotImageOn;

float dotShape(float shape, vec2 gxy, float r, float e, vec2 cell){
  /* ★ 随机位置：每格取一路独立的二维随机做偏移。
     这里用到了 cell（格子编号），所以同一个点在动画里不会乱跳。
     偏移量在 ±p_randPos 之间，单位是格。 */
  if (shape < 0.5) return 1.0 - sstep(r - e, r, length(gxy));
  if (shape < 1.5) return 1.0 - sstep(r - e, r, max(abs(gxy.x), abs(gxy.y)));
  if (shape < 2.5) return 1.0 - sstep(r - e, r, abs(gxy.x) + abs(gxy.y));
  if (shape < 3.5){
    /* 十字：两根细条取并集 */
    float a = 1.0 - sstep(r * 0.36 - e, r * 0.36, abs(gxy.x));
    float b = 1.0 - sstep(r * 0.36 - e, r * 0.36, abs(gxy.y));
    float arm = max(a, b);
    float lim = 1.0 - sstep(r - e, r, max(abs(gxy.x), abs(gxy.y)));
    return arm * lim;
  }
  if (shape < 4.5){
    /* 星形：角度上做 5 个尖角 */
    float a = atan(gxy.y, gxy.x);
    float k = cos(a * 5.0) * 0.5 + 0.5;
    float rr = r * mix(0.42, 1.0, k);
    return 1.0 - sstep(rr - e, rr, length(gxy));
  }
  if (shape < 5.5){
    /* 圆环：空心圈 */
    float d = length(gxy);
    float inner = r * 0.5;
    return (1.0 - sstep(r - e, r, d)) * sstep(inner - e, inner, d);
  }
  /* 自定义图片：把「点在格内占的方框」映射到图里的 uv。
     gxy 范围约 ±0.5·(2r)，这里直接按 2r 归一 ⇒ 点撑满图。
     ★ 还没上传 / 还没解码完时退回圆形 —— 不能放任它去采样那张 1×1 的占位白纹理，
       否则整幅图会被涂成一片白（占位白在格内处处命中）。 */
  if (u_dotImageOn < 0.5) return 1.0 - sstep(r - e, r, length(gxy));
  vec2 t = gxy / max(r * 2.0, 1.0e-4) + 0.5;
  if (t.x < 0.0 || t.x > 1.0 || t.y < 0.0 || t.y > 1.0) return 0.0;
  vec4 c = texture(u_dotTex, t);
  return clamp(dot(c.rgb, vec3(0.299, 0.587, 0.114)) * c.a, 0.0, 1.0);
}

/* ---------- 通用点阵 ----------
   原版的「圆点阵 / 方点阵 / 点阵矩阵」统一到这一个函数：
     cols / rows  : 行列数（原版圆点阵只有列数，行列独立后就是点阵矩阵的能力）
     dotRadius    : 点半径（单位为格）
     soft         : 柔边
     shape        : 图案（见上面的 DOT_* 常量）
     randPos      : 随机位置强度 0..1（实现细颗粒那种散乱感）
     sizeVar      : 随机大小强度 0..1
     rndSeed      : 随机种子扰动，让同一层换个种子就换一批随机
   ★ 所有随机都取「格子编号」的哈希，且 randPos/sizeVar 为 0 时
     偏移与倍率恒为 0/1 ⇒ 完全退化成规则点阵（＝原版）。

   ★★ 无缝平铺的两个必要条件（缺一不可），都在这一个函数里收口：
     ① 画面里的**格数必须是整数**：T 的两个轴分别跨越 1/scaleX、1/scaleY
        （P 是短边归一化坐标，见 setupCoords）。所以格数 = 列数/scaleX、
        行数/scaleY。只有把**实际使用的格数**吸附成整数，首尾才会落在同一格上。
        ⚠ 只取整「参数」而继续用原值算坐标是不行的——那样最后一行/列会被裁掉半格，
        拼起来就是一列窄点、一列宽点，也就是「不均匀」的来源。
     ② 格子编号 id 与格内坐标 f 必须由**同一个吸附后的格数**导出。
     两条都在下面用 n 一次性算清。不开平铺时 n 就是原值，渲染与原版一致。 */
float dotField(vec2 T, float cols, float rows, float dotRadius, float soft,
               float shape, float randPos, float sizeVar, float rndSeed){
  vec2 n = vec2(max(cols, 1.0), max(rows, 1.0));
  vec2 q;
  /* ★★ 四方连续下，点阵要「无缝」必须同时满足两件事，缺一就会出现「不均匀」：
     ─────────────────────────────────────────────────────────────────
     ① 画面里横跨的**格数必须是整数**，否则最后一行/列是残格（半个点）。
     ② 这个整数格必须**正好铺满画面**：格边界要落在画面的两条边上，
        否则整个点阵相对画面是「错位」的 —— 表现为一边挤出个半点的白条、
        另一边留下一大段空档（用户截图里就是左边一条 1px 碎片 + 右侧 51px 空隙）。
     ─────────────────────────────────────────────────────────────────
     做法：先把列数换算成「画面里应有的格数」再取整得到整数 N（满足 ①），
     然后用 span 把 T 的跨度线性映射到 [0, N]（满足 ②），
     这样 id 从 0 走到 N-1，恰好铺满画面，首尾两格各占半格、拼起来是完整一格。
     ★ 说明：只要「相邻点中心距 = span/N」且格数 N 为整数，点阵的
       均匀性、无缝性、左右对称性会**自动**同时成立，与 N 的奇偶无关 ——
       所以这里不再需要任何额外的半格补偿（早期试过 +0.5，反而破坏对称，已撤）。
     ★ 注意用的是 T 的实际跨度 span = u_tilePer（**不要再乘 u_scaleXY**：
       u_tilePer 的定义就是「P 坐标下的画面宽高」，而 P = uv/u_scaleXY，
       缩放已经除进去了；再乘一次会把它乘回来，在 scale≠1 时算出错的 span，
       取整落到别的整数上，于是 ①② 同时被破坏）。
     ★ 关闭四方连续时原样走 q = T*n（＝原版行为，逐像素一致）。 */
  if (u_noiseTileOn > 0.5){
    vec2 span = max(u_tilePer, vec2(1.0e-3));            /* ＝ T 的真实跨度 */
    vec2 N = max(vec2(floor(n.x * span.x + 0.5), floor(n.y * span.y + 0.5)), vec2(1.0));
    q = (T / span + 0.5) * N;                            /* T 跨度 → 正好 [0, N] */
    n = N;                                               /* 后面按整数格取 id / f */
  } else {
    q = T * n;
  }
  vec2 id = floor(q);
  vec2 f = fract(q);
  /* ★ 2026-10-19 平铺时格号卷绕：整数格吸附只保证「格数对齐」，但格号不取模的话
     画面外的邻格哈希与对侧不同 ⇒ 边缘半个点对不上（平移一屏不复原）。 */
  if (u_noiseTileOn > 0.5) id = mod(id, n);

  /* 随机位置：offset ∈ [-0.5·k, 0.5·k]，k = randPos ⇒ 最多偏移半格 */
  vec2 ro = (vec2(h21(id + rndSeed * 11.3), h21(id + rndSeed * 23.7 + 71.0)) - 0.5)
            * clamp(randPos, 0.0, 1.0);
  vec2 g = f - 0.5 - ro;

  /* 随机大小：sz*sz 让「小点居多、大点偶发」，倍率均值保持 ≈1
     ⇒ 「点半径」滑杆的整体观感不被改变 */
  float sz = h21(id + rndSeed * 37.1 + 5.0);
  float lo = mix(1.0, 0.18, clamp(sizeVar, 0.0, 1.0));
  float hi = mix(1.0, 1.82, clamp(sizeVar, 0.0, 1.0));
  float r = max(dotRadius, 1.0e-4) * 0.5 * mix(lo, hi, sz * sz * sz * sz);

  float e = max(max(soft, 1.0e-4) * 0.05, fwidth(max(abs(g.x), abs(g.y))) * 0.5);
  return dotShape(shape, g, r, e, id);
}

/* Reuse the full layer transform for each screen-space tiling sample. */
vec2 layerCoords(vec2 pixel){
  vec2 uv = (pixel - 0.5 * u_res) / min(u_res.x, u_res.y);
  uv = rot2(u_rot) * uv;
  uv = uv / max(u_scaleXY, vec2(0.01)) + u_offset + u_scroll * u_time;
  if (u_polar > 0.5){
    /* 极坐标转换：把画面摊成 (角度, 半径) 坐标系 */
    float r = length(uv);
    float a = atan(uv.y, uv.x) / TAU;
    uv = vec2(a, r);
  }
  return uv;
}
void setupCoords(){
  gP = layerCoords(gl_FragCoord.xy);
  gT = gP + 0.5;
  gTl = 2.0 * PI;
}
`,U=`
vec3 adjustToLinear(vec3 s){
  return mix(s/12.92,pow((s+0.055)/1.055,vec3(2.4)),step(vec3(0.04045),s));
}
vec3 adjustToSrgb(vec3 s){
  return mix(s*12.92,1.055*pow(max(s,vec3(0.0)),vec3(1.0/2.4))-0.055,step(vec3(0.0031308),s));
}
vec3 adjustRgbToHsl(vec3 c){
  float hi=max(c.r,max(c.g,c.b)),lo=min(c.r,min(c.g,c.b)),d=hi-lo;
  float l=(hi+lo)*0.5,h=0.0,s=0.0;
  if(d>1e-7){
    s=d/max(1.0-abs(2.0*l-1.0),1e-7);
    if(hi==c.r)h=mod((c.g-c.b)/d,6.0);
    else if(hi==c.g)h=(c.b-c.r)/d+2.0;
    else h=(c.r-c.g)/d+4.0;
    h=fract(h/6.0+1.0);
  }
  return vec3(h,s,l);
}
vec3 adjustHslToRgb(vec3 c){
  vec3 base=clamp(abs(mod(c.x*6.0+vec3(0.0,4.0,2.0),6.0)-3.0)-1.0,0.0,1.0);
  return (base-0.5)*((1.0-abs(2.0*c.z-1.0))*c.y)+c.z;
}
/* 色阶（Levels）：inMin/inMax = 输入黑/白点，gamma = 中间调，outMin/outMax = 输出范围 */
float levels(float x){
  x = clamp((x - u_inMin) / max(u_inMax - u_inMin, 0.001), 0.0, 1.0);
  x = pow(x, 1.0 / max(u_gamma, 0.01));
  return mix(u_outMin, u_outMax, x);
}
float curveSample(float v,float row,int channel){vec4 c=texture(u_curves,vec2((clamp(v,0.0,1.0)*255.0+0.5)/256.0,row));return channel==0?c.r:channel==1?c.g:channel==2?c.b:c.a;}
void main(){
  setupCoords();
  vec4 c = GEN();
  float v = clamp(c.r, 0.0, 1.0);
  v = clamp((v - 0.5) * u_contrast + 0.5 + u_brightness, 0.0, 1.0);
  if(u_curvesOn>0.5 && u_valueCurveOn>0.5)v=curveSample(v,0.75,0);
  v = levels(v);
  if (u_invert > 0.5) v = 1.0 - v;
  /* alpha：生成器值即透明度（原版合成模型）。c.a 已是 clamp 后的值本身，
     单色模式不再额外乘 v（避免 v²）；反相时 alpha 同步取补（原版行为），
     这样「白底 + 反相」才能得到原版那种形状透明、背景镂空的效果。 */
  float alpha = clamp(c.a, 0.0, 1.0);
  if (u_invert > 0.5 && u_rampMode != 2) alpha = 1.0 - alpha;
  vec3 col;
  if (u_rampMode == 2){
    /* 原图调整保留 alpha。亮度使用非线性曲线，曝光另在线性 RGB 中处理。
       Legacy 明确保留旧文件的加值/截断行为，避免无提示地改变已保存效果。 */
    if(u_toneLegacy>0.5){
      col=clamp((c.rgb-0.5)*u_contrast+0.5+u_brightness,0.0,1.0);
    }else{
      col=pow(clamp(c.rgb,0.0,1.0),vec3(exp2(-u_brightness*2.0)));
      float amount=u_contrast>=1.0?(u_contrast-1.0)/3.0:u_contrast-1.0;
      if(abs(amount)>1e-7){
        float k=exp2(amount*2.0);
        vec3 a=pow(col,vec3(k)),b=pow(1.0-col,vec3(k));
        col=a/max(a+b,vec3(1e-7));
      }
    }
    if(abs(u_exposure.x)>1e-7||abs(u_exposure.y)>1e-7||abs(u_exposure.z-1.0)>1e-7){
      vec3 linear=max(adjustToLinear(col)*exp2(u_exposure.x)+u_exposure.y,vec3(0.0));
      col=clamp(adjustToSrgb(pow(linear,vec3(1.0/max(u_exposure.z,0.01)))),0.0,1.0);
    }
    col = vec3(levels(col.r), levels(col.g), levels(col.b));
    if(length(u_hsl)>1e-7){
      vec3 hsl=adjustRgbToHsl(col);
      hsl.x=fract(hsl.x+u_hsl.x/360.0+1.0);
      float saturation=clamp(u_hsl.y/100.0,-1.0,1.0),lightness=clamp(u_hsl.z/100.0,-1.0,1.0);
      hsl.y=saturation<0.0?hsl.y*(1.0+saturation):mix(hsl.y,1.0,saturation);
      hsl.z=lightness<0.0?hsl.z*(1.0+lightness):mix(hsl.z,1.0,lightness);
      col=clamp(adjustHslToRgb(hsl),0.0,1.0);
    }
    if(u_grayscale>0.5)col=vec3(dot(col,vec3(0.2126,0.7152,0.0722)));
    if (u_invert > 0.5) col = 1.0 - col;
  } else if (u_rampMode == 0){
    col = texture(u_ramp, vec2(v, 0.5)).rgb;
  } else {
    col = u_color;
  }
  if(u_curvesOn>0.5){
    if(u_rampMode==2 && u_valueCurveOn>0.5)col=vec3(curveSample(col.r,0.75,0),curveSample(col.g,0.75,0),curveSample(col.b,0.75,0));
    col=vec3(curveSample(col.r,0.25,0),curveSample(col.g,0.25,1),curveSample(col.b,0.25,2));
    if(alpha>0.0){if(u_grayGenerator>0.5 && u_valueCurveOn>0.5)alpha=curveSample(alpha,0.75,0);if(u_alphaCurveOn>0.5)alpha=curveSample(alpha,0.75,1);}
  }
  fragColor = vec4(col, alpha);
}
`,W=[{id:`slash`,name:`刀光`,desc:`独立高光与主体刀光`},{id:`radial`,name:`放射・环形`,desc:`圆形、环形、放射状表现`},{id:`shape`,name:`图形・爆发`,desc:`几何图形、发光、爆发式表现`},{id:`pattern`,name:`图案`,desc:`可平铺的重复图案与 UI 底纹`},{id:`gradient`,name:`渐变`,desc:`阶调与渐变类底纹`},{id:`noise`,name:`噪波・质感`,desc:`噪声、扭曲、有机质感`},{id:`natural`,name:`自然现象`,desc:`火焰、水、云等自然表现`},{id:`digital`,name:`数字`,desc:`赛博、故障、数字风表现`},{id:`other`,name:`其他`,desc:`元胞、闪电、对称类效果`},{id:`energy`,name:`能量`,desc:`能量场、力场与发光表现`},{id:`vector`,name:`矢量场`,desc:`流向图与矢量扰动输出`},{id:`mask`,name:`遮罩`,desc:`遮罩与渐变选区`},{id:`trail`,name:`拖尾`,desc:`运动拖尾与轨迹表现`},{id:`particleTrail`,name:`粒子拖尾`,desc:`折叠线条、折光薄膜与粒子细丝`},{id:`rune`,name:`法阵`,desc:`魔法阵与仪式图形`}],G=Object.fromEntries(W.map(e=>[e.id,e.name])),K=[{name:`刀光・剑气`,terms:[`刀光`,`剑气`,`刀锋`,`斩击`,`拖尾`,`圆环`,`slash`,`sword`,`trail`],types:[`SlashBody`,`SlashHighlight`,`SlashContour`,`SlashTrail`]},{name:`火`,terms:[`火`,`火焰`,`燃烧`,`炎`],types:[`Glow`,`Fire`,`Flame`,`Lava`,`ToxicCloud`]},{name:`烟・云`,terms:[`烟`,`云`,`雾`,`朦胧`],types:[`Smoke`,`Cloud`,`ToxicCloud`,`Grunge`,`GrungeV2`]},{name:`水・波纹`,terms:[`水`,`波`,`波纹`,`水面`,`涟漪`],types:[`Rings`,`WaterTurbulence`,`Caustics`]},{name:`魔法・光环`,terms:[`魔法`,`魔法阵`,`光环`,`传送门`,`能量`],types:[`Rings`,`Energy`,`PlasmaV2`,`CosmicPortal`,`Wormhole`,`Plasma`,`Kaleido`]},{name:`冲击・集中线`,terms:[`打击`,`冲击`,`集中线`,`攻击`,`爆发`],types:[`Rings`,`Spark`,`RayBurst`,`Burst`,`ImpactLines`,`RadialLines`,`StarBurst`,`Crack`,`SparkBurst`]},{name:`光・发光`,terms:[`光`,`发光`,`辉光`,`耀斑`,`闪烁`],types:[`Glow`,`Rings`,`Spark`,`Flare`,`Glare`,`StarFlare`,`GodRay`,`Bokeh`,`Shimmer`,`LaserBeam`]},{name:`背景`,terms:[`背景`,`素材`,`壁纸`,`底纹`],types:`Checker.GradientChecker.RoundChecker.DiamondChecker.CrossGrid.SquareGrid.PyramidPattern.RandomTiles.SquareGridDash.Dots.Zigzag.Crosshatch.TriGrid.Bricks.Scanline.FlowLines.Fabric.PolarDots.Weave.Halftone.Grain.PerlinNoise.FbmNoise.StripeNoise.GeoRelief.FractalCamo.Grunge.GrungeV2.MarbleNoise.Mosaic.Wood.VoronoiNoise.SymmetricNoise`.split(`.`)},{name:`游戏 UI`,terms:[`UI`,`游戏界面`,`面板`,`HUD`,`科幻界面`],types:[`HexGridRadial`,`CrossGrid`,`SquareGrid`,`SquareGridDash`,`Dots`,`Scanline`,`Halftone`,`CyberBlock`,`Mosaic`,`Matrix`]},{name:`故障`,terms:[`赛博`,`故障`,`数字`,`噪点`,`失真`],types:[`PixelNoise`,`AnalogGlitch`,`CyberBlock`,`Mosaic`,`GlitchBlock`,`Matrix`]},{name:`电气・雷`,terms:[`电`,`雷电`,`电弧`,`电流`,`闪电`],types:[`Electric`,`Lightning`,`Energy`,`LaserBeam`]}],q=new Set;new Map(B.map(e=>[e.id,e]));var J=[].concat(O,k,i,A,j,M,N,P,d),Y=J.filter(e=>!q.has(e.id)).concat(D).concat(B.filter(e=>q.has(e.id)||!J.some(t=>t.id===e.id))),X=new Map(Y.map(e=>[e.id,e])),Z={Glow:`辉光`,Rings:`环纹`,MetaBalls:`泡状融合`,HexGridRadial:`放射六边格`,Rectangle:`矩形`,GradientChecker:`渐变棋盘`,RoundChecker:`圆点棋盘`,DiamondChecker:`菱形棋盘`,Spark:`火花`,Flare:`光斑`,Glare:`眩光`,StarFlare:`星芒耀斑`,Burst:`爆发`,ImpactLines:`打击线`,RadialLines:`放射线`,SpiralV2:`螺旋`,StarBurst:`星形爆发`,Energy:`能量`,Crack:`龟裂`,Shimmer:`微粒闪烁`,VoronoiFluid:`液态泰森`,Speckle:`斑点`,CrossGrid:`十字网格`,SquareGrid:`方格`,PyramidPattern:`金字塔纹`,RandomTiles:`随机瓷砖`,SquareGridDash:`虚线方格`,Dots:`点阵`,Crosshatch:`交叉排线`,TriGrid:`三角网格`,Bricks:`砖纹`,Scanline:`扫描线`,FlowLines:`流线`,Fabric:`织物`,PolarDots:`极坐标点阵`,SweepGradient:`扫掠渐变`,GradationLinear:`线性渐变`,GradationReflect:`反射渐变`,GradationRepeat:`重复渐变`,BevelSquare:`斜面方块`,Grain:`颗粒`,PerlinNoise:`柏林噪声`,FbmNoise:`分形噪声`,DistortionWave:`扭曲波`,StripeNoise:`条纹噪声`,ToxicCloud:`毒云`,GeoRelief:`地形浮雕`,WaterTurbulence:`水流扰动`,Electric:`电流`,SimplexNoise:`单纯形噪声`,Lava:`熔岩`,Wrinkle:`褶皱`,AbsNoise:`折线噪声`,FractalCamo:`分形迷彩`,PlasmaV2:`等离子`,Squiggles:`波浪线`,Grunge:`脏渍`,GrungeV2:`脏渍 V2`,CellularEdge:`元胞边缘`,Twirl:`旋涡`,CosmicPortal:`星际传送门`,Wormhole:`虫洞`,MarbleNoise:`大理石纹`,Cloud:`云`,Aurora:`极光`,Flame:`火焰`,PixelNoise:`像素噪声`,AnalogGlitch:`模拟故障`,CyberBlock:`赛博方块`,Mosaic:`马赛克`,LaserBeam:`激光束`,GlitchBlock:`故障块`,VoronoiCell:`泰森胞体`,SparkBurst:`火花爆发`,VoronoiNoise:`泰森噪声`,Cell:`元胞`,SymmetricNoise:`对称噪声`};for(let e of Y)e.zh==null&&Z[e.id]&&(e.zh=Z[e.id]);var Q={WaveRing:{to:`Rings`,keys:[`radius`,`width`,`waveMode`,`waveFreq`,`waveAmp`,`power`,`coreGlow`,`flame`],map:e=>({wave:[0,1,2,1,1][Math.round(e.waveMode)||0]||0,count:1,width:e.width,softness:.12,radius:e.radius,speed:0,waveFreq:e.waveFreq,waveAmp:e.waveAmp})},Concentric:{to:`Rings`,keys:[`frequency`,`offset`,`softness`],map:e=>({wave:0,count:Math.max(1,Math.round((e.frequency||2)/2)),width:.06,softness:e.softness,radius:0,speed:(e.frequency||2)*.15})},Ripple:{to:`Rings`,keys:[`radius`,`frequency`,`amplitude`,`centerX`,`centerY`],map:e=>({wave:0,count:Math.max(1,Math.round((e.frequency||6)*.3)),width:.25,softness:.6,radius:0,speed:(e.frequency||6)*.95})},Flash:{to:`Rings`,keys:[`frequency`,`power`],map:e=>({wave:0,count:Math.max(1,Math.round((e.frequency||8)/2)),width:.2,softness:.4,radius:0,speed:(e.frequency||8)*2.5})},Pulse:{to:`Rings`,keys:[`frequency`,`width`,`count`],map:e=>({wave:0,count:Math.max(1,Math.round(e.count||3)),width:e.width,softness:.05,radius:0,speed:1})}};function $(e){return Q[e]||null}function ee(e,t){let n=Q[e];if(!n)return null;let r={};return n.keys.forEach((e,n)=>{let i=Number(t&&t[n]);Number.isFinite(i)&&(r[e]=i)}),n.map(r)}function te(e){return X.get(e)||(Q[e]?X.get(Q[e].to):null)||Y[0]}function ne(e){let t={};for(let n of e.params)t[n.k]=n.def;return t}function re(e,t){let n=Array(8).fill(0);return e.params.forEach((e,r)=>{r<8&&(n[r]=Number(t[e.k]??e.def))}),n}var ie=new Set([`SlashTrail`,`SlashBody`,`SlashHighlight`,`SlashContour`,`Glow`,`Crescent`,`Star`,`Polygon`,`Rectangle`,`Checker`,`GradientChecker`,`RoundChecker`,`DiamondChecker`,`Cross`,`CrossGrid`,`SquareGrid`,`PyramidPattern`,`SquareGridDash`,`Dots`,`Zigzag`,`Crosshatch`,`TriGrid`,`Bricks`,`Fabric`,`PolarDots`,`Weave`,`Halftone`,`GradationLinear`,`GradationReflect`,`GradationReflectAsymmetric`,`GradationRepeat`,`BevelSquare`,`PerlinNoise`,`FbmNoise`,`MarbleNoise`,`Wood`,`FractalCamo`,`VoronoiNoise`,`VoronoiCell`,`Mosaic`,`StripeNoise`,`Lava`,`Wrinkle`,`GeoRelief`,`ImageLayer`,...V]);function ae(e){return!ie.has(e)}export{T as _,K as a,ne as c,$ as d,ee as f,S as g,z as h,H as i,te as l,F as m,G as n,Y as o,re as p,U as r,X as s,W as t,ae as u};