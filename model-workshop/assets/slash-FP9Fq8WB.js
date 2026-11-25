var e=(e,t,n,r,i,a)=>({k:e,label:t,min:n,max:r,def:i,step:a===void 0?.01:a,kind:`range`}),t=(e,t,n,r,i,a)=>({k:e,label:t,min:n,max:r,def:i,step:a===void 0?.01:a,kind:`range`,enh:!0}),n=(e,t,n,r)=>({k:e,label:t,min:0,max:n.length-1,def:r,step:1,kind:`enum`,options:n}),r=(e,t,n)=>({k:e,label:t,min:0,max:1,def:+!!n,step:1,kind:`flag`,enh:!0}),i=(e,t)=>({k:e,label:t,min:0,max:0,def:0,step:1,kind:`image`,enh:!0}),a=[`value`,`rgb`,`red`,`green`,`blue`,`alpha`];function o(e){let t=e.length,n=[],r=[];for(let r=0;r<t-1;r++)n[r]=(e[r+1][1]-e[r][1])/(e[r+1][0]-e[r][0]);r[0]=n[0],r[t-1]=n[t-2];for(let i=1;i<t-1;i++){let t=n[i-1],a=n[i];if(t*a<=0)r[i]=0;else{let n=e[i][0]-e[i-1][0],o=e[i+1][0]-e[i][0],s=2*o+n,c=o+2*n;r[i]=(s+c)/(s/t+c/a)}}let i=new Uint8ClampedArray(256),a=0;for(let n=0;n<256;n++){for(;a<t-2&&n>e[a+1][0];)a++;let[o,s]=e[a],[c,l]=e[a+1],u=c-o,d=(n-o)/u,f=d*d,p=f*d;i[n]=Math.round(Math.max(0,Math.min(255,(2*p-3*f+1)*s+(p-2*f+d)*u*r[a]+(-2*p+3*f)*l+(p-f)*u*r[a+1])))}return i}function s(e){let t={};for(let n of a){let r=e?.[n];r&&(!Array.isArray(r)||r.length<2||r.length>32||r[0]?.[0]!==0||r.at(-1)?.[0]!==255||r.some((e,t)=>!Array.isArray(e)||e.length!==2||!e.every(e=>Number.isFinite(e)&&e>=0&&e<=255)||t&&e[0]-r[t-1][0]<1)||(t[n]=r.map(e=>e.slice())))}return t}function c(e){let t=s(e),n=Object.fromEntries(a.map(e=>[e,o(t[e]||[[0,0],[255,255]])])),r=new Uint8Array(2048);for(let e=0;e<256;e++)r[e*4]=n.red[n.rgb[e]],r[e*4+1]=n.green[n.rgb[e]],r[e*4+2]=n.blue[n.rgb[e]],r[e*4+3]=255,r[1024+e*4]=n.value[e],r[1024+e*4+1]=n.alpha[e],r[1024+e*4+3]=255;return r}var l=(e,t,n)=>Math.max(t,Math.min(n,e)),u=(e,t)=>Number.isFinite(Number(e))?Number(e):t;function d(e,t){let n=e[t],r=e[t-1],i=e[t+1],a=0;if(r&&i){let e=(n.y-r.y)/(n.x-r.x),t=(i.y-n.y)/(i.x-n.x);e*t>0&&(a=2*e*t/(e+t))}else r?a=(n.y-r.y)/(n.x-r.x):i&&(a=(i.y-n.y)/(i.x-n.x));let o=(n.x-(r?.x??n.x))/3,s=((i?.x??n.x)-n.x)/3;return{in:n.mode!==`auto`&&n.in?{...n.in}:{x:n.x-o,y:n.y-a*o},out:n.mode!==`auto`&&n.out?{...n.out}:{x:n.x+s,y:n.y+a*s}}}function f(e,t){return e.forEach((n,r)=>{n.y=l(u(n.y,0),0,t);for(let i of[`in`,`out`])n[i]&&(n[i]={x:l(u(n[i].x,n.x),i===`in`?e[r-1]?.x??n.x:n.x,i===`in`?n.x:e[r+1]?.x??n.x),y:l(u(n[i].y,n.y),0,t)})}),e}function p(e){return e.map((t,n)=>({x:n/(e.length-1),y:t,mode:`corner`,in:{x:Math.max(0,(n-1/3)/(e.length-1)),y:t},out:{x:Math.min(1,(n+1/3)/(e.length-1)),y:t}}))}function m(e,t,n){if(!Array.isArray(e)||e.length<2)return p(t);let r=e.slice(0,16).map((t,r)=>({x:l(u(t?.x,r/(e.length-1)),0,1),y:l(u(t?.y,0),0,n),mode:[`auto`,`smooth`,`corner`].includes(t?.mode)?t.mode:`auto`,...Object.fromEntries([`in`,`out`].filter(e=>t?.[e]).map(e=>[e,{x:u(t[e].x,0),y:u(t[e].y,0)}]))})).sort((e,t)=>e.x-t.x);r[0].x=0,r.at(-1).x=1;for(let e=1;e<r.length-1;e++)r[e].x=l(r[e].x,r[e-1].x+.001,1-(r.length-1-e)*.001);return f(r,n)}function h(e,t){return e.profiles?.[t]||p(e[t])}function g(e,t){let n=h(e,t);return{count:n.length,points:new Float32Array(Array.from({length:16},(e,t)=>{let r=n[Math.min(t,n.length-1)];return[r.y,r.x]}).flat()),handles:new Float32Array(Array.from({length:16},(e,t)=>{let r=d(n,Math.min(t,n.length-1));return[r.in.y,r.in.x,r.out.y,r.out.x]}).flat())}}var _=[[`strength`,`破碎强度`,0,1,0,.01],[`size`,`颗粒大小`,.005,.2,.035,.001],[`density`,`破碎疏密`,0,1,.65,.01],[`left`,`左侧破碎`,0,1,1,.01],[`right`,`右侧破碎`,0,1,1,.01]].map(([e,t,n,r,i,a])=>({key:e,label:t,min:n,max:r,def:i,step:a}));function ee(e={}){return Object.fromEntries(_.map(t=>[t.key,Math.max(t.min,Math.min(t.key===`strength`?x(`strength`)[1]:t.max,Number.isFinite(Number(e[t.key]))?Number(e[t.key]):t.def))]))}var te=e=>[`SlashTrail`,`SlashBody`,`SlashHighlight`,`SlashContour`].includes(e),ne=e=>[`SlashBody`,`SlashHighlight`,`SlashContour`].includes(e),v=[[`x`,`缺口左右位置`,-1,2,0,.001],[`y`,`缺口上下位置`,-1,2,.5,.001],[`radiusX`,`横向半径`,0,1,.2,.001],[`radiusY`,`纵向半径`,0,1,.12,.001],[`rotation`,`缺口旋转`,-180,180,0,1],[`strength`,`切除强度`,0,1,1,.01],[`feather`,`向外羽化`,0,1,.3,.01]].map(([e,t,n,r,i,a])=>({key:e,label:t,min:n,max:r,def:i,step:a}));function re(e={}){return{...Object.fromEntries(v.map(e=>[e.key,e.def])),enabled:!0,...e}}var y=e=>[`strength`,`feather`].includes(e)?[0,1]:x(e),ie=[{key:`slashContourEdgeWidth`,label:`侧边亮线宽度`,min:0,max:.06,def:.006,step:.001},{key:`slashContourEdgeIntensity`,label:`侧边亮度`,min:0,max:8,def:2,step:.05},{key:`slashContourEdgeFade`,label:`向内羽化距离`,min:0,max:.3,def:.07,step:.001},{key:`slashContourEdgeLength`,label:`纵向长度`,min:0,max:1,def:1,step:.01},{key:`slashContourEdgeFalloff`,label:`纵向衰减`,min:0,max:8,def:1.4,step:.05},{key:`slashContourTopIntensity`,label:`上沿亮度`,min:0,max:8,def:1.5,step:.05}],b=[{key:`slashEdgeSoftness`,label:`高亮宽度`,min:0,max:1,def:.35,step:.01},{key:`slashEdgeOuterSoftness`,label:`外侧边缘羽化`,min:0,max:.1,def:0,step:.001},{key:`slashEdgeBlendCurve`,label:`羽化融合曲线`,min:0,max:8,def:.45,step:.05}],ae=[`Left`,`Right`,`Top`].flatMap(e=>[[`Intensity`,`亮度`,0,8,e===`Top`?1.5:2,.05],[`Width`,`亮芯厚度`,0,.06,.006,.001],[`Softness`,`亮芯向内柔化`,0,1,.35,.01],[`OuterSoftness`,`外侧边缘羽化`,0,.1,0,.001],[`Fade`,`向内羽化距离`,0,.3,.07,.001],[`Curve`,`羽化融合曲线`,0,8,.45,.05]].map(([t,n,r,i,a,o])=>({key:`slashContour`+e+t,label:n,min:r,max:i,def:a,step:o,side:e})));function x(e){return[`breakup`,`noise`,`tear`,`softness`,`amount`,`distortion`,`slashNotch`,`slashContourCurve`,`slashBladeFeather`,`slashGradientIntensity`].includes(e)||/^(slashEdgeSoftness|slashContour(Left|Right|Top)Softness)$/.test(e)?[0,1]:/angle|rotation/i.test(e)?[-36e3,36e3]:[`x`,`y`,`curve`,`slashBladeCurve`,`slashBladeOffset`,`slashBulgeOffset`,`slashHorizontalOffset`,`slashTopPosition`,`slashGradientFrom`,`slashGradientTo`,`maskPosition`].includes(e)?[-64,64]:/strength|intensity|brightness|density|contrast|streaks|taper|falloff|Gradient(Start|End|Curve)/i.test(e)?[0,1024]:[0,64]}function S(e,t,n=0){let[r,i]=x(e);return Math.max(r,Math.min(i,Number.isFinite(Number(t))?Number(t):n))}function oe(e){if(e?.type!==`SlashBody`)return;let t=Number.isFinite(e.slashMaskTopOrigin)?e.slashMaskTopOrigin:S(`slashTopPosition`,e.slashTopPosition,.055);e.slashMaskTopOrigin=Math.max(t,S(`maskPosition`,e.params?.maskPosition,0)),e.slashTopPosition=0}function se(e,t,n){let r=new Map((e?.layers||[]).map(e=>[e.id,e]));if(!n||!r.has(n))return{ok:!1,reason:`missing`};if(n===t)return{ok:!1,reason:`self`};let i=new Set(t?[t]:[]),a=new Set,o=e=>{if(i.has(e))return!0;if(a.has(e))return!1;let t=r.get(e);if(!t)return!1;i.add(e);let n=[t.slashDetailMapping,t.slashEdgeBreakupMapping].filter(e=>e?.source===`layer`).map(e=>e.layerId);return t.type===`SlashHighlight`&&t.slashHighlightFollow?.enabled&&n.push(t.slashHighlightFollow.sourceId),n.some(o)?!0:(i.delete(e),a.add(e),!1)};return o(n)?{ok:!1,reason:`cycle`}:{ok:!0,reason:`ok`}}var C=[{key:`slashGradientAngle`,label:`渐变方向（0°左亮右暗 / 90°上亮下暗）`,min:0,max:360,def:0,step:1},{key:`slashGradientIntensity`,label:`渐变强度`,min:0,max:1,def:.7,step:.01},{key:`slashGradientStart`,label:`起点亮度`,min:0,max:2,def:1.6,step:.01},{key:`slashGradientEnd`,label:`终点亮度`,min:0,max:2,def:.15,step:.01},{key:`slashGradientFrom`,label:`渐变起始范围`,min:0,max:1,def:0,step:.01},{key:`slashGradientTo`,label:`渐变结束范围`,min:0,max:1,def:1,step:.01},{key:`slashGradientCurve`,label:`渐变曲线`,min:.1,max:5,def:1,step:.05}],w=[{key:`slashEdgeIntensity`,label:`上沿亮边强度`,min:0,max:4,def:1.5,step:.05},{key:`slashEdgeWidth`,label:`上沿亮边厚度`,min:.001,max:.06,def:.006,step:.001},{key:`slashEdgeFade`,label:`向下羽化范围`,min:.001,max:.2,def:.045,step:.001}],ce=[...C,...w,...b],T=new URL(`/model-workshop/assets/slash-reference-DrE3vtr5.png`,``+import.meta.url).href,E=[{key:`slashBladeIntensity`,label:`高亮强度`,min:0,max:8,def:1,step:.05},{key:`slashBladeLength`,label:`高亮长度`,min:.05,max:1,def:1,step:.01},{key:`slashBladeFeather`,label:`高亮羽化`,min:0,max:1,def:.35,step:.01},{key:`slashBladeTaper`,label:`高亮收尖`,min:0,max:4,def:.6,step:.05},{key:`slashBladeCurve`,label:`高亮弯曲`,min:-.12,max:.12,def:0,step:.001},{key:`slashBladeLengthFalloff`,label:`亮刃向右变暗`,min:0,max:8,def:0,step:.05}],D=[{key:`slashTrailIntensity`,label:`主体总亮度`,min:0,max:2,def:1,step:.01},{key:`slashTrailFalloff`,label:`主体向下变暗`,min:.1,max:6,def:.4,step:.05},{key:`slashNotch`,label:`轮廓缺口`,min:0,max:1,def:0,step:.01},{key:`slashTrailLengthFalloff`,label:`向右变暗`,min:0,max:6,def:0,step:.05},{key:`slashTopPosition`,label:`整体顶部位置`,min:-.1,max:.8,def:.055,step:.001},{key:`slashContourCurve`,label:`轮廓曲线`,min:0,max:1,def:.65,step:.01}],O=Object.freeze({slashStyle:0,...Object.fromEntries([...E,...D].map(e=>[e.key,e.def]))}),k=[{name:`参考图同款`,reference:!0,params:{length:.9,width:.9,taper:2.6,edge:.035,streaks:38,breakup:.48,softness:.045,maskPosition:0}},{name:`柔边刀光`,params:{length:.9,width:.9,taper:2.6,edge:.035,streaks:38,breakup:.48,softness:.045,maskPosition:0}},{name:`锐利刀锋`,params:{length:.92,width:.65,taper:1.8,edge:.018,streaks:56,breakup:.22,softness:.018,maskPosition:0}},{name:`破碎残影`,params:{length:.86,width:.92,taper:3.4,edge:.045,streaks:29,breakup:.88,softness:.035,maskPosition:0}}],A=(e,t,n,r)=>({name:e,params:{...k[1].params,...n},settings:{...O,slashStyle:t,...r}}),j=[A(`尖刃柔光`,1,{length:.94,width:.94,taper:2.2,edge:.1,breakup:.12,softness:.06},{slashBladeIntensity:1.4,slashBladeTaper:1.3,slashBladeFeather:.85,slashBladeLengthFalloff:2,slashBladeCurve:0,slashTrailIntensity:.95,slashTrailFalloff:1.2}),A(`硬边缺口`,2,{length:.96,width:.67,taper:2.2,edge:.012,breakup:.13,softness:.038},{slashBladeIntensity:.35,slashBladeTaper:.6,slashBladeFeather:.6,slashTrailIntensity:.88,slashTrailFalloff:1.7,slashNotch:1,slashTopPosition:.012}),A(`分层掠影`,3,{length:.96,width:.94,taper:2.6,edge:.012,breakup:.12,softness:.025},{slashBladeIntensity:1.3,slashBladeTaper:1.4,slashBladeFeather:.7,slashTrailIntensity:1,slashTrailFalloff:.3,slashTopPosition:.01}),A(`短亮边与柔和主体`,4,{length:.88,width:.7,taper:3,edge:.017,breakup:.18,softness:.06},{slashBladeIntensity:2.1,slashBladeTaper:.5,slashBladeFeather:.8,slashBladeLengthFalloff:1,slashTrailIntensity:1,slashTrailFalloff:.9,slashTopPosition:0}),A(`长条拉伸`,5,{length:.78,width:.35,taper:2.6,edge:.009,breakup:.65,softness:.008},{slashBladeIntensity:.8,slashBladeTaper:.4,slashBladeFeather:.8,slashBladeLengthFalloff:5,slashTrailIntensity:.65,slashTrailFalloff:.55,slashTrailLengthFalloff:1.6,slashTopPosition:.29}),A(`细刃残烟`,6,{length:.89,width:.72,taper:2.2,edge:.04,streaks:30,breakup:.45,softness:.035},{slashBladeIntensity:1.9,slashBladeTaper:.45,slashBladeFeather:.7,slashBladeLengthFalloff:.75,slashTrailIntensity:.8,slashTrailFalloff:1.2,slashTopPosition:0}),A(`独立亮刃`,1,{length:.94,width:.85,taper:2.6,edge:.035,breakup:0,softness:.025},{slashBladeIntensity:2,slashBladeTaper:1.4,slashBladeFeather:.25,slashTrailIntensity:0}),A(`经典层纹`,0,{length:.94,width:.94,taper:2.6,edge:.035,breakup:.18,softness:.025},{slashBladeIntensity:1.5,slashBladeTaper:.65,slashBladeFeather:.6,slashTrailIntensity:1.1,slashTrailFalloff:.65,slashTopPosition:.025})];function le(e){return e===`SlashContour`?[]:e===`SlashBody`?j.filter(e=>e.settings.slashTrailIntensity>0):e===`SlashHighlight`?[{...j[0],name:`尖刃亮边`},{...j[3],name:`短刃亮边`},j[6]]:j}var M=(e,t,n,r)=>Math.max(n,Math.min(r,Number.isFinite(Number(e))?Number(e):t)),N=[[`x`,`左右位置`,0,1,.001,.3],[`y`,`上下位置`,0,1,.001,.15],[`length`,`长度`,.01,1.5,.01,.6],[`width`,`粗细`,.002,.8,.002,.08],[`intensity`,`亮度`,0,3,.01,.5],[`falloff`,`末端变暗`,0,8,.05,1.5],[`curve`,`弯曲`,-.5,.5,.001,0],[`softness`,`边缘柔化`,0,1,.01,.8],[`tear`,`边缘不规则`,0,1,.01,.1],[`rotation`,`旋转`,-180,180,1,0]].map(([e,t,n,r,i,a])=>({key:e,label:t,min:n,max:r,step:i,def:a})),P=[[`x`,`左右位置`,0,1,.001,.2],[`y`,`上下位置`,-.5,1,.001,.05],[`spreadX`,`亮区宽度`,.01,1.5,.01,.6],[`spreadY`,`亮区高度`,.01,1.5,.01,.5],[`intensity`,`亮区亮度`,0,3,.01,.6],[`falloff`,`边缘过渡`,.3,6,.05,1.5],[`density`,`明暗纹理密度`,.2,12,.1,2],[`noise`,`明暗纹理强度`,0,1,.01,.1]].map(([e,t,n,r,i,a])=>({key:e,label:t,min:n,max:r,step:i,def:a})),F=[[`amount`,`细节强度`,0,1,.01,.72],[`stretch`,`横向拉伸`,.25,4,.05,1.8],[`density`,`纵向密度`,4,100,1,34],[`contrast`,`细节对比`,0,2,.01,1.15],[`distortion`,`细节扭曲`,0,1,.01,.35],[`breakup`,`细节破碎`,0,1,.01,.28]].map(([e,t,n,r,i,a])=>({key:e,label:t,min:n,max:r,step:i,def:a})),ue=Object.freeze({enabled:!0,...Object.fromEntries(F.map(e=>[e.key,e.def]))});function de(e,t,n=1){let r=Math.max(0,Math.min(.99999,t))*(e.length-1),i=Math.floor(r),a=r-i,o=a+(a*a*(3-2*a)-a)*n;return e[i]+(e[i+1]-e[i])*o}function fe(e={}){return{...Object.fromEntries(N.map(e=>[e.key,e.def])),enabled:!0,...e}}var pe=16,I=e=>[`auto`,`smooth`,`corner`].includes(e)?e:`auto`,L=e=>({...e,...e.in?{in:{...e.in}}:{},...e.out?{out:{...e.out}}:{}}),R=(e,t,n,r,i)=>{let a=e+(t-e)*i,o=t+(n-t)*i,s=n+(r-n)*i;return a+(o-a)*i+(o+(s-o)*i-(a+(o-a)*i))*i};function z(e,t,n,r,i){let a=r.v-e.v,o=(i-e.v)/Math.max(1e-5,a);if(Math.abs(t.v-e.v-a/3)<1e-6&&Math.abs(n.v-e.v-a*2/3)<1e-6)return Math.max(0,Math.min(1,o));let s=0,c=1;for(let a=0;a<22;a++){let a=(s+c)/2,o=R(e.v,t.v,n.v,r.v,a);if(o===i)return a;o<i?s=a:c=a}return(s+c)/2}function B(e,t,n,r){let i=t.u-e.u,a=t.v-e.v,o=1;return i<0?o=Math.min(o,e.u/-i):i>0&&(o=Math.min(o,(1-e.u)/i)),a<0?o=Math.min(o,(e.v-n)/-a):a>0&&(o=Math.min(o,(r-e.v)/a)),o=Math.max(0,Math.min(1,o)),o===1?{u:t.u,v:t.v}:{u:e.u+i*o,v:e.v+a*o}}function V(e,t,n=.65){let r=e[t],i=e[t-1]||r,a=e[t+1]||r,o=(1-M(n,.65,0,1))/3,s={in:{u:r.u-(r.u-i.u)*o,v:r.v-(r.v-i.v)/3},out:{u:r.u+(a.u-r.u)*o,v:r.v+(a.v-r.v)/3}};if(I(r.mode)===`auto`)return s;let c=(e,t,n,i)=>B(r,{u:M(e?.u,t.u,-1e6,1e6),v:M(e?.v,t.v,-1e6,1e6)},n,i),l={in:c(r.in,s.in,i.v,r.v),out:c(r.out,s.out,r.v,a.v)};if(r.mode===`smooth`){let e=Math.hypot(l.out.u-r.u,l.out.v-r.v),t=Math.hypot(l.in.u-r.u,l.in.v-r.v),n=(l.out.u-r.u)*(l.in.v-r.v)-(l.out.v-r.v)*(l.in.u-r.u),a=(l.out.u-r.u)*(l.in.u-r.u)+(l.out.v-r.v)*(l.in.v-r.v);if((Math.abs(n)>1e-10||a>1e-10)&&e>1e-8){let n=t/e;l.in=B(r,{u:r.u-(l.out.u-r.u)*n,v:r.v-(l.out.v-r.v)*n},i.v,r.v)}}return l}function H(e,t,n=.65){if(t<=e[0].v)return e[0].u;for(let r=0;r<e.length-1;r++)if(t<=e[r+1].v){let i=V(e,r,n).out,a=V(e,r+1,n).in,o=z(e[r],i,a,e[r+1],t);return R(e[r].u,i.u,a.u,e[r+1].u,o)}return e.at(-1).u}function U(e,t=.65){for(let n=0;n<e.length;n++){let r=e[n];if(r.mode=I(r.mode),r.mode===`auto`){delete r.in,delete r.out;continue}let i=V(e,n,t);r.in=i.in,r.out=i.out}}function W(e,t){let n=Array.isArray(e)&&e.length>=2?e:Array.from({length:7},(e,n)=>t===`left`?0:(1-n/6)**2),r=n.slice(0,16).map((e,r)=>({u:M(typeof e==`number`?e:e?.u,t===`left`?0:1,0,1),v:M(typeof e==`number`?r/(n.length-1):e?.v,r/(n.length-1),0,1),mode:I(e?.mode),...e?.in?{in:{...e.in}}:{},...e?.out?{out:{...e.out}}:{}})).sort((e,t)=>e.v-t.v);for(let e=0;e<r.length;e++)r[e].v=Math.max(e*1e-4,Math.min(1-(r.length-1-e)*1e-4,r[e].v));for(let e=1;e<r.length;e++)r[e].v=Math.max(r[e].v,r[e-1].v+1e-4);return U(r),r}function G(e,t=.65){let n=n=>H(e.left,n,t)<=H(e.right,n,t)+1e-6;for(let e=0;e<=256;e++)if(!n(e/256))return!1;for(let t of[e.left,e.right])for(let e=0;e<t.length-1;e++)for(let r=0;r<=8;r++)if(!n(t[e].v+(t[e+1].v-t[e].v)*r/8))return!1;return!0}function K(e,t){e.splice(0,e.length,...t.map(L))}function me(e,t=.65){if(G(e,t))return;let n=e.right,r=n.map(L),i=e=>{K(n,r);for(let t of n){t.u+=(1-t.u)*e;for(let n of[`in`,`out`])t[n]&&(t[n].u+=(1-t[n].u)*e)}},a=0,o=1;for(let n=0;n<22;n++){let n=(a+o)/2;i(n),G(e,t)?o=n:a=n}i(o)}function q(e,t,n,r,i,a=.65){let o=e[t],s=o.map(L),c=s[n];if(!c)return;let l={u:M(r,c.u,0,1),v:M(i,c.v,n?o[n-1].v+1e-4:0,n<o.length-1?o[n+1].v-1e-4:1)},u=V(s,n,a),d=e[t===`left`?`right`:`left`],f=d.map(L),p=d.length-1,m=f[p],h=n===o.length-1&&Math.abs(c.u-m.u)<1e-6&&c.v>=f[p-1].v&&m.v>=s[n-1].v&&(t===`left`?l.u>c.u:l.u<c.u),g=h?V(f,p,a):null,_=(e,t)=>{K(o,s);let r=o[n],i=(l.u-c.u)*e,m=(l.v-c.v)*t;if(r.u+=i,r.v+=m,I(r.mode)!==`auto`)for(let e of[`in`,`out`])r[e]={u:u[e].u+i,v:u[e].v+m};if(U(o,a),h){if(K(d,f),d[p].u+=i,I(d[p].mode)!==`auto`)for(let e of[`in`,`out`])d[p][e]={u:g[e].u+i,v:g[e].v};U(d,a)}};if(_(1,1),!G(e,a)){let t=1;if(_(0,t),!G(e,a)){let n=0,r=1;for(let t=0;t<22;t++){let t=(n+r)/2;_(0,t),G(e,a)?n=t:r=t}t=n}if(_(1,t),!G(e,a)){let n=0,r=1;for(let i=0;i<22;i++){let i=(n+r)/2;_(i,t),G(e,a)?n=i:r=i}_(n,t)}}return o[n]}function he(e,t,n,r,i,a,o=.65){let s=e[t],c=s[n];if(!c||![`in`,`out`].includes(r))return;let l=s.map(L),u=V(s,n,o),d=r===`in`?`out`:`in`,f=r===`in`?(s[n-1]||c).v:c.v,p=r===`in`?c.v:(s[n+1]||c).v,m={u:M(i,u[r].u,0,1),v:M(a,u[r].v,f,p)},h=e=>{K(s,l);let t=s[n];if(t.mode=I(t.mode)===`auto`?`corner`:t.mode,t.in={...u.in},t.out={...u.out},t[r]={u:u[r].u+(m.u-u[r].u)*e,v:u[r].v+(m.v-u[r].v)*e},t.mode===`smooth`){let e=t[r].u-t.u,i=t[r].v-t.v,a=Math.hypot(e,i),o=Math.hypot(u[d].u-t.u,u[d].v-t.v);if(a>1e-8){let r=o/a;t[d]=B(t,{u:t.u-e*r,v:t.v-i*r},d===`in`?(s[n-1]||t).v:t.v,d===`in`?t.v:(s[n+1]||t).v)}}U(s,o)};if(h(1),!G(e,o)){let t=0,n=1;for(let r=0;r<22;r++){let r=(t+n)/2;h(r),G(e,o)?t=r:n=r}h(t)}return s[n][r]}function ge(e,t,n,r,i=.65){let a=e[t],o=a[n];if(!o)return;let s=a.map(L),c=V(a,n,i);return o.mode=I(r),o.mode===`auto`?(delete o.in,delete o.out):(o.in=c.in,o.out=c.out,U(a,i)),G(e,i)||K(a,s),a[n]}function J(e,t,n,r,i=.65){let a=e[t];if(a.length>=16)return-1;if(r===void 0){let e=0;for(let t=1;t<a.length-1;t++)Math.hypot(a[t+1].u-a[t].u,a[t+1].v-a[t].v)>Math.hypot(a[e+1].u-a[e].u,a[e+1].v-a[e].v)&&(e=t);r=(a[e].v+a[e+1].v)/2,n=H(a,r,i)}if(r=M(r,.5,0,1),a.some(e=>Math.abs(e.v-r)<2e-4))return-1;let o=a.findIndex(e=>e.v>r),s=o<0?a.length:o,c=H(e.left,r,i),l=H(e.right,r,i),u=a.map(L),d=H(a,r,i),f=M(n,d,c,l),p={u:d,v:r,mode:`auto`};if(s>0&&s<a.length){let e=a[s-1],t=a[s],n=V(a,s-1,i),o=V(a,s,i),c=z(e,n.out,o.in,t,r),l=(e,t)=>({u:e.u+(t.u-e.u)*c,v:e.v+(t.v-e.v)*c}),u=l(e,n.out),d=l(n.out,o.in),f=l(o.in,t),m=l(u,d),h=l(d,f),g=l(m,h);e.mode=I(e.mode)===`auto`?`corner`:e.mode,e.in=n.in,e.out=u,t.mode=I(t.mode)===`auto`?`corner`:t.mode,t.in=f,t.out=o.out,p={u:g.u,v:r,mode:`smooth`,in:m,out:h}}return a.splice(s,0,p),U(a,i),G(e,i)?(Math.abs(f-p.u)>1e-8&&q(e,t,s,f,r,i),s):(K(a,u),-1)}function _e(e,t,n,r=.65){let i=e[t];if(!i?.[n]||i.length>=16)return-1;let a=i.map(L),o=a[n],s=[{v:i[n+1]?.v??1,after:!0},{v:i[n-1]?.v??0,after:!1}].sort((e,t)=>Math.abs(t.v-o.v)-Math.abs(e.v-o.v));for(let t of s){if(Math.abs(t.v-o.v)<4e-4)continue;K(i,a);let s=L(o),c=(o.v+t.v)/2,l=c-o.v;s.v=c;for(let e of[`in`,`out`])s[e]&&(s[e].v+=l);let u=t.after?n+1:n;if(i.splice(u,0,s),U(i,r),G(e,r))return u}return K(i,a),-1}function Y(e,t,n,r=.65){let i=e[t];if(i.length<=2||n<0||n>=i.length)return!1;let a=i.map(L);return i.splice(n,1),U(i,r),G(e,r)?!0:(K(i,a),!1)}function X(e,t,n,r=.65){for(n=Math.round(M(n,e[t].length,2,16));e[t].length<n&&!(J(e,t,void 0,void 0,r)<0););for(;e[t].length>n;){let n=e[t],i=n.map(L),a=-1,o=1/0;for(let t=1;t<n.length-1;t++){if(K(n,i),n.splice(t,1),U(n,r),!G(e,r))continue;let s=0;for(let e=0;e<=16;e++){let a=i[t-1].v+(i[t+1].v-i[t-1].v)*e/16;s+=Math.abs(H(i,a,r)-H(n,a,r))}s<o&&(o=s,a=t)}if(K(n,i),a<0)break;Y(e,t,a,r)}return e[t]}function Z(e){let t=e&&typeof e==`object`?e:{},n=W(t.left,`left`),r=W(t.right,`right`);for(let e of r)e.u=Math.max(e.u,H(n,e.v));U(r),me({left:n,right:r});let i=t.artRange===1,a=(e,t)=>i?S(e.key,t,e.def):M(t,e.def,e.min,e.max),o=Object.fromEntries(P.map(e=>[e.key,a(e,t.fog?.[e.key])])),s=t.detail==null&&(t.version===1||t.version===2),c={enabled:t.detail?.enabled!==!1&&!s,...Object.fromEntries(F.map(e=>[e.key,a(e,t.detail?.[e.key])]))},l=(Array.isArray(t.bands)?t.bands:[]).slice(0,6).map(e=>({...Object.fromEntries(N.map(t=>[t.key,a(t,e?.[t.key])])),enabled:e?.enabled!==!1})),u=(Array.isArray(t.cuts)?t.cuts:[]).slice(0,6).map(e=>({...Object.fromEntries(v.map(t=>[t.key,M(e?.[t.key],t.def,...y(t.key))])),enabled:e?.enabled!==!1})),d={};for(let e of[`thickness`,`brightness`])Array.isArray(t.profiles?.[e])&&(d[e]=m(t.profiles[e],Array.from({length:5},(n,r)=>M(t[e]?.[r],0,0,e===`thickness`?64:1024)),e===`thickness`?i?64:2:i?1024:1));return{version:3,...i?{artRange:1}:{},...Object.keys(d).length?{profiles:d}:{},...u.length?{cuts:u}:{},left:n,right:r,fog:o,detail:c,bands:l,thickness:Array.from({length:5},(e,n)=>M(t.thickness?.[n],[0,1,.65,.3,0][n],0,i?64:2)),brightness:Array.from({length:5},(e,n)=>M(t.brightness?.[n],[1,1,.7,.3,0][n],0,i?1024:1))}}var ve=[{left:[.01,.03,.025,.02,.01,0,0],right:[1,.69,.43,.23,.11,.035,0],thickness:[0,1,.65,.25,0],brightness:[1,1,.65,.25,0],fog:{x:.16,y:.04,spreadX:.64,spreadY:.39,intensity:.85,falloff:1.4,noise:.08}},{left:[0,.07,.09,0,.08,.035,.04],right:[1,.64,.48,.58,.22,.24,.1],thickness:[0,.5,.3,.15,0],brightness:[1,.8,.6,.3,0],fog:{x:.1,y:.2,spreadX:1.4,spreadY:1.2,intensity:.95,falloff:1.5,noise:.03}},{left:[0,0,0,0,0,0,0],right:[1,.6,.46,.32,.26,.19,.08],thickness:[.3,1,.6,.2,0],brightness:[1,1,.8,.3,0],fog:{x:.015,y:.35,spreadX:.1,spreadY:.85,intensity:.7,falloff:1.6,noise:.04},bands:[{x:.43,y:.045,length:.9,width:.075,intensity:.9,falloff:1.2},{x:.22,y:.21,length:.46,width:.1,intensity:.62,falloff:1.5},{x:.16,y:.39,length:.35,width:.09,intensity:.5,falloff:1},{x:.12,y:.55,length:.25,width:.08,intensity:.4,falloff:1},{x:.09,y:.72,length:.18,width:.09,intensity:.3,falloff:1.5},{x:.06,y:.85,length:.12,width:.08,intensity:.25,falloff:1}]},{left:[.025,.02,.015,.01,0,0,0],right:[1,.9,.72,.55,.35,.16,0],thickness:[0,.7,.55,.25,0],brightness:[1,1,.7,.2,0],fog:{x:.3,y:.04,spreadX:.52,spreadY:.38,intensity:.65,falloff:1.5,noise:.15}},{left:[0,.025,.035,.045,.04,.035,.035],right:[1,1,.9,.65,.35,.16,.04],thickness:[0,.4,.15,.04,0],brightness:[1,.45,.14,.03,0],fog:{x:0,y:0,spreadX:.55,spreadY:.55,intensity:.8,falloff:1.3,noise:.05},bands:[{x:.5,y:.1,length:1,width:.13,intensity:.16,falloff:1.2,curve:.015,tear:.3},{x:.41,y:.25,length:.85,width:.11,intensity:.12,falloff:1.6,curve:.035,tear:.4},{x:.29,y:.42,length:.6,width:.1,intensity:.1,falloff:2,curve:.025,tear:.4},{x:.18,y:.62,length:.36,width:.1,intensity:.08,falloff:2,curve:.02,tear:.5}]},{left:[.015,.02,.015,.01,0,0,0],right:[1,.85,.66,.4,.22,.1,0],thickness:[.3,1,.8,.4,0],brightness:[1,1,.95,.6,0],fog:{x:.18,y:.03,spreadX:.6,spreadY:.22,intensity:.35,falloff:1.3,noise:.18},bands:[{x:.37,y:.09,length:.74,width:.09,intensity:.25,falloff:1.8,curve:.025,tear:.35},{x:.28,y:.2,length:.54,width:.075,intensity:.2,falloff:2,curve:-.03,tear:.4},{x:.18,y:.36,length:.34,width:.08,intensity:.12,falloff:1.7,curve:.03,tear:.5}]},{left:[0,0,0,0,0,0,0],right:[1,1,1,1,1,1,1],thickness:[0,1,.65,.3,0],brightness:[1,1,1,.75,0],fog:{intensity:0},bands:[]},{left:[.015,.025,.02,.02,.01,0,0],right:[1,.81,.48,.33,.19,.085,0],thickness:[0,1,.8,.38,0],brightness:[1,1,.85,.45,0],fog:{x:.17,y:.15,spreadX:.86,spreadY:.67,intensity:.8,falloff:1.45,density:1.7,noise:.025},detail:{amount:.85,stretch:1.6,density:26,contrast:1.15,distortion:.45,breakup:.48},bands:[{x:.37,y:.14,length:.76,width:.12,intensity:.17,falloff:1.1,curve:.012,tear:.12},{x:.24,y:.31,length:.5,width:.16,intensity:.12,falloff:1.4,curve:-.022,tear:.18},{x:.15,y:.5,length:.31,width:.12,intensity:.08,falloff:1.3,curve:.018,tear:.2}]}];j.forEach((e,t)=>{e.settings.slashAuthoring=Z(ve[t]),e.settings.slashStyle=0,e.settings.slashBladeLengthFalloff=0});var ye=`
uniform vec4 u_slashBladeSettings; // intensity, length, feather, taper
uniform vec4 u_slashShapeSettings; // style, trail intensity, falloff, notch
uniform float u_slashBladeCurve;
uniform float u_slashTrailLengthFalloff;
uniform float u_slashMaskTopOrigin; // Body mask origin; retained when the whole shape moves
uniform vec3 u_slashProfileSettings; // top position, contour curve, blade length falloff
uniform float u_slashAuthoringOn;
uniform vec4 u_slashGradientA;
uniform vec3 u_slashGradientB;
uniform vec3 u_slashEdge;
uniform vec4 u_slashContourEdge; // width, intensity, inward fade, length
uniform vec4 u_slashContourSwitch; // left, right, top, top intensity
uniform float u_slashContourFalloff;
uniform vec4 u_slashContourSide[3]; // width, intensity, fade, softness
uniform vec2 u_slashContourBlend[3]; // outer softness, curve
uniform vec4 u_slashEdgeBlend; // mode, inner softness, outer softness, curve
uniform int u_slashCutCount;
uniform vec4 u_slashCutGeometry[6]; // x,y,radiusX,radiusY
uniform vec4 u_slashCutTone[6]; // rotation,strength,feather,enabled
float slashCutMask(vec2 uv){
  if(u_slashCutCount==0)return 1.0;
  vec2 local=vec2(uv.x/max(p0,.000001),(uv.y-u_slashProfileSettings.x)/max(p1,.000001));
  float coverage=1.0;
  for(int i=0;i<6;i++){
    if(i>=u_slashCutCount)break;
    vec4 g=u_slashCutGeometry[i],tone=u_slashCutTone[i];
    if(tone.w<.5||tone.y<=0.0||g.z<=0.0||g.w<=0.0)continue;
    float angle=radians(tone.x),co=cos(angle),si=sin(angle);vec2 d=local-g.xy;
    d=vec2(co*d.x+si*d.y,-si*d.x+co*d.y)/g.zw;
    float distance=length(d),aa=max(fwidth(distance),.000001);
    float inside=1.0-smoothstep(1.0-aa,1.0+max(tone.z,aa),distance);
    coverage*=1.0-tone.y*inside;
  }
  return coverage;
}
float slashEdgeBand(float d,vec4 settings,vec2 blend,float aa){
  float width=settings.x,intensity=settings.y,fade=settings.z,soft=settings.w;
  float outer=blend.x<=0.0?step(0.0,d):smoothstep(-blend.x,0.0,d);
  float inner=max(soft*fade,0.0);
  float core=inner<=0.0?1.0-step(width,d):1.0-smoothstep(max(0.0,width-inner),width+inner,d);
  float t=clamp(max(d-width,0.0)/max(fade,.000001),0.0,1.0);
  float tail=fade<=0.0?0.0:pow(max(1.0-t,0.0),max(blend.y,.0001));
  float haze=.35*intensity/(1.0+.4*intensity)*tail;
  return mix(haze,intensity,core)*outer;
}
uniform vec2 u_slashContourLeft[16];
uniform vec2 u_slashContourRight[16];
uniform vec4 u_slashContourHandleLeft[16]; // absolute in.xy, out.zw UVs; auto resolved by CPU
uniform vec4 u_slashContourHandleRight[16];
uniform vec2 u_slashContourCount;
uniform vec2 u_slashBladeProfiles[5];
uniform vec2 u_slashProfileCounts;
uniform vec2 u_slashThicknessPoints[16];
uniform vec2 u_slashBrightnessPoints[16];
uniform vec4 u_slashThicknessHandles[16];
uniform vec4 u_slashBrightnessHandles[16];
uniform vec4 u_slashFogGeometry;
uniform vec4 u_slashFogTone;
uniform float u_slashSimpleHighlight;
uniform vec4 u_slashAlignGeometry;
uniform vec4 u_slashAlignStyle;
uniform float u_slashHorizontalOffset;
uniform float u_slashBulgeOffset;
uniform float u_slashBodyEdgePass;
uniform float u_slashToneStrength;
uniform sampler2D u_slashToneLUT;
uniform vec4 u_slashToneMask; // present, enabled, strength, invert
uniform vec4 u_slashToneShape; // angle, scale, offset, power
uniform sampler2D u_slashDetailTex;
uniform float u_slashDetailLayerOpacity;
uniform sampler2D u_slashEdgeImageTex;
uniform vec4 u_slashEdgeImageControl; // layer mode, ready, rotation, invert
uniform vec4 u_slashEdgeImageUV;
uniform vec2 u_slashEdgeImageSource; // source opacity, Body local length
uniform vec4 u_slashDetailImageControl; // custom source, ready, rotation, invert
uniform vec4 u_slashDetailImageUV; // tiling xy, offset zw
uniform float u_slashBottomInset;
uniform float u_slashEdgeBreakupSeed;
uniform vec4 u_slashEdgeBreakup; // strength, size, density, enabled
uniform vec2 u_slashEdgeBreakupSides;
uniform vec3 u_slashBodyFeather; // independent left/right/bottom; old layers receive p6
uniform vec2 u_slashHighlightEnds;
uniform vec4 u_slashDetailTone; // enabled ? amount : 0, horizontal stretch, vertical density, contrast
uniform vec2 u_slashDetailShape; // distortion, breakup; randomness comes from u_seed
uniform vec4 u_slashBandGeometry[6];
uniform vec4 u_slashBandTone[6];
uniform vec3 u_slashBandExtra[6];
float slashReferenceSample(vec2 q){
  return texture(u_dotTex, clamp(vec2(q.x, 1.0 - q.y), 0.0, 1.0)).r
    * step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0);
}
float slashReferenceTone(vec2 q){
  float source = slashReferenceSample(q);
  float blur = max(p6 - 0.045, 0.0) * 0.25;
  if (blur > 0.00001){
    // Horizontal softness reaches both ends of the upper blade as well.
    // Its top edge is controlled independently by the vertical Mask.
    float vertical = smoothstep(0.07, 0.12, q.y);
    source = (source * 2.0
      + slashReferenceSample(q + vec2(blur, 0.0))
      + slashReferenceSample(q - vec2(blur, 0.0))
      + mix(source, slashReferenceSample(q + vec2(0.0, blur)), vertical)
      + mix(source, slashReferenceSample(q - vec2(0.0, blur)), vertical)) / 6.0;
  }
  // Blade thickness no longer changes the reference trail's brightness.
  return pow(source, 1.0 + max(0.045 - p6, 0.0) * 14.0);
}
vec3 slashReferenceParts(vec2 uv){
  vec2 q = uv * vec2(0.9 / max(p0, 0.01), 0.9 / max(p1, 0.01));
  q.x /= pow(clamp(1.0 - q.y, 0.06, 1.0), (p2 - 2.6) * 0.45);
  float shift = sin((u_seed - 1571.0) * 0.137);
  q.x += (p5 - 0.48) * (vnoise(vec2(q.y * 74.0, u_seed * 0.0137)) - 0.5) * 0.15;
  q.x += shift * 0.015 * sin(q.y * 120.0);
  q.y += (p4 / 38.0 - 1.0) * 0.012 * sin(q.y * 180.0) + shift * 0.008 * sin(q.x * 25.0);
  float notch = exp(-pow((q.y - 0.21) / 0.10, 2.0)) * 0.52
    + exp(-pow((q.y - 0.51) / 0.13, 2.0)) * 0.30;
  q.x /= max(0.1, 1.0 - u_slashShapeSettings.w * notch);
  float source = slashReferenceTone(q);
  // Estimate the underlying trail from below the blade, instead of punching
  // an empty band in the normal texture when the highlight is displaced.
  float underBlade = slashReferenceTone(q + vec2(0.0, 0.075));
  float highlight = max(source - underBlade, 0.0) * (1.0 - smoothstep(0.055, 0.11, q.y));
  // Recover coverage from the 8-bit mask's nonblack support, not its brightness.
  float coverage = smoothstep(0.0, 1.0 / 255.0, source);
  if (q.y < 0.055){
    // Extend the blade's lateral outline upward without extending its color.
    // The source image's black top margin must not become a second top Mask.
    float upperOutline = max(slashReferenceTone(vec2(q.x, 0.015)),
      max(slashReferenceTone(vec2(q.x, 0.035)), slashReferenceTone(vec2(q.x, 0.055))));
    coverage = max(coverage, smoothstep(0.0, 1.0 / 255.0, upperOutline));
  }
  float trail = max(source - highlight, 0.0)
    * pow(max(1.0 - q.y, 0.001), u_slashShapeSettings.z - 0.4)
    * pow(max(1.0 - q.x, 0.001), u_slashTrailLengthFalloff);
  return vec3(trail, highlight, coverage);
}
vec3 slashLegacyProceduralParts(vec2 uv){
  float seed = u_seed * 0.0137;
  float aa = max(fwidth(uv.x), fwidth(uv.y));
  float soft = max(p6, aa);
  float v = (uv.y - 0.055) / max(p1, 0.01);
  float y = clamp(v, 0.0, 1.0);
  float rows = vnoise(vec2(y * p4 * 0.63, seed + 7.3));
  float fine = vnoise(vec2(y * p4 * 1.9, seed + 31.7));
  float fibers = vnoise(vec2(uv.x * 3.2 + seed, y * p4 + seed));
  float wisps = vnoise(vec2(uv.x * 8.0 + seed + 11.0, y * p4 * 2.8));
  float density = p4 / 38.0;
  float cloud = vnoise(vec2(uv.x * 11.0 * density + seed + 3.1, y * 8.0 * density + seed)) * .65
    + vnoise(vec2(uv.x * 23.0 * density + seed, y * 17.0 * density + 11.0)) * .35;
  bool smoke = (u_slashShapeSettings.x > .5 && u_slashShapeSettings.x < 1.5)
    || (u_slashShapeSettings.x > 3.5 && u_slashShapeSettings.x < 4.5)
    || u_slashShapeSettings.x > 5.5;
  float spine = 0.055 + p5 * 0.035 * (rows - 0.5) * smoothstep(0.0, 0.12, y);
  float shapeY = u_slashShapeSettings.x > 2.5 && u_slashShapeSettings.x < 3.5
    ? mix(y, floor(y * 8.0) / 8.0, 0.8) : y;
  float reach = p0 * pow(max(1.0 - shapeY, 0.0), p2);
  reach *= 1.0 + p5 * ((smoke ? cloud : rows) - 0.5) * 0.9 * sin(y * PI);
  reach += p5 * ((smoke ? cloud : fine) - 0.5) * 0.065 * sin(y * PI);
  float notches = exp(-pow((y - 0.21) / 0.10, 2.0)) * 0.52
    + exp(-pow((y - 0.51) / 0.13, 2.0)) * 0.30;
  if (u_slashShapeSettings.x > 1.5 && u_slashShapeSettings.x < 2.5) {
    // Carve relative to the local width, keeping the actual contour continuous.
    reach *= 1.0 - u_slashShapeSettings.w * min(.94, notches * 1.8);
  } else reach -= p0 * u_slashShapeSettings.w * notches;
  float tip = min(0.965 - soft, spine + max(reach, 0.0));
  float left = smoothstep(spine - soft * 0.55, spine + soft * 0.35, uv.x);
  float right = 1.0 - smoothstep(tip - soft, tip + soft, uv.x);
  float top = smoothstep(-aa * 0.6, aa * 0.5, v * p1);
  float tail = 1.0 - smoothstep(0.82, 1.0, y);
  float grain = 0.64 + fibers * 0.27 + wisps * 0.09;
  if (smoke) grain = .55 + cloud * .65;
  if (u_slashShapeSettings.x > 1.5 && u_slashShapeSettings.x < 2.5) grain = 1.0;
  if (u_slashShapeSettings.x > 2.5 && u_slashShapeSettings.x < 3.5) grain = 0.55 + 0.45 * (1.0 - floor(y * 7.0) / 7.0);
  if (u_slashShapeSettings.x > 5.5) grain *= smoothstep(0.12, 0.75, cloud);
  float body = pow(max(1.0 - y, 0.0), u_slashShapeSettings.z) * grain;
  body *= pow(max(1.0 - clamp((uv.x - spine) / max(p0, 0.01), 0.0, 1.0), 0.001), u_slashTrailLengthFalloff);
  body *= mix(1.0, smoothstep(0.13, 0.7, smoke ? cloud : fibers * 0.65 + fine * 0.35), p5 * y);
  float silhouette = left * right * top * tail;
  float base = body * silhouette;
  float sideTail = left * right * tail;
  return vec3(base * base, 0.0, sideTail * sideTail);
}
float slashSegmentProfile(float y, vec4 a, vec3 b){
  float nodes[7] = float[7](a.x,a.y,a.z,a.w,b.x,b.y,b.z);
  float q=clamp(y,0.0,.99999)*6.0;
  int i=int(floor(q));float t=fract(q);
  t=mix(t,t*t*(3.0-2.0*t),u_slashProfileSettings.y);
  return mix(nodes[i],nodes[i+1],t);
}
vec3 slashProceduralParts(vec2 uv){
  float style=u_slashShapeSettings.x;
  if(style<.5)return slashLegacyProceduralParts(uv);
  float aa=max(fwidth(uv.x),fwidth(uv.y));
  float soft=max(p6,aa),seed=u_seed*.0137,density=p4/38.0;
  float top=u_slashProfileSettings.x;
  float v=(uv.y-top)/max(p1,.01);
  float y=clamp(v,0.0,1.0);
  float left=style<1.5?.04:(style>4.5&&style<5.5?.065:(style>3.5?.018:.005));
  float reach=p0*pow(max(1.0-y,0.0),p2);
  float sideSoft=soft;
  float body=0.0,coverage=0.0;
  // The white cutout uses a continuous, locally scaled seven-point curve.
  if(style>1.5&&style<2.5){
    float curveY=pow(y,max(.25,p2/2.2));
    float profile=slashSegmentProfile(curveY,vec4(1.0,.64,.47,.60),vec3(.18,.13,0.0));
    float notch=exp(-pow((y-.27)/.12,2.0))*.105+exp(-pow((y-.60)/.13,2.0))*.095;
    left+=u_slashShapeSettings.w*notch+.07*smoothstep(.72,1.0,y);
    reach=p0*mix(pow(max(1.0-y,0.0),1.4),profile,u_slashShapeSettings.w);
    sideSoft=max(aa,p6*.7);
    float band=smoothstep(left-sideSoft,left+sideSoft,uv.x)*(1.0-smoothstep(left+reach-sideSoft,left+reach+sideSoft,uv.x));
    coverage=band*(1.0-smoothstep(.85,.96,y));
    body=coverage*pow(max(1.0-y,0.0),u_slashShapeSettings.z*.25);
  // Finger-like horizontal residues, each with its own reach and grey level.
  }else if(style>2.5&&style<3.5){
    float centers[6]=float[6](.025,.16,.32,.48,.67,.84);
    float lengths[6]=float[6](1.0,.54,.44,.32,.20,.12);
    float values[6]=float[6](.80,.68,.56,.47,.37,.28);
    float widths[6]=float[6](.075,.095,.10,.095,.11,.12);
    for(int i=0;i<6;i++){
      float extent=p0*lengths[i]*pow(max(1.0-y*.3,.001),max(p2-2.6,0.0));
      float x=clamp((uv.x-left)/max(extent,.001),0.0,1.0);
      float stripe=exp(-pow((y-centers[i])/(widths[i]*(.55+u_slashProfileSettings.y)),2.0)*2.0);
      float end=1.0-smoothstep(extent*.58,extent+soft*.5,uv.x-left);
      float tone=values[i]*stripe*end*pow(max(1.0-x,.001),u_slashTrailLengthFalloff);
      body=max(body,tone);
      coverage=max(coverage,(1.0-smoothstep(extent-soft,extent+soft,uv.x-left))*stripe);
    }
    float coreReach=p0*(.06+.33*exp(-y*2.3));
    float core=(1.0-smoothstep(coreReach*.45,coreReach+soft,uv.x-left))*.82*pow(max(1.0-y,.001),.25);
    body=max(body,core);
    float ridge=exp(-pow((uv.x-left)/(.012+.006*sin(y*19.0)),2.0))*.98*(1.0-smoothstep(.80,.97,y));
    body=max(body,ridge);
    coverage=max(coverage,1.0-smoothstep(coreReach,coreReach+soft,uv.x-left));
    body*=smoothstep(left-aa,left+aa,uv.x)*pow(max(1.0-y,0.001),u_slashShapeSettings.z*.3);
    body*=1.0-smoothstep(.87,1.0,y);
    coverage*=smoothstep(left-aa,left+aa,uv.x);
  // Offset, stretched band: shallow right edge and a long hanging left tail.
  }else if(style>4.5&&style<5.5){
    float x=clamp((uv.x-left)/max(p0,.01),0.0,1.0);
    float hang=.26+.74*exp(-x*(3.0+p2));
    float tears=(vnoise(vec2(floor(x*35.0),seed+19.0))-.5)*p5*.16;
    float depth=hang+tears;
    float inset=.035*(1.0-exp(-y*10.0))-.014*smoothstep(.55,1.0,y);
    float sides=smoothstep(left+inset-aa,left+inset+aa,uv.x)*(1.0-smoothstep(left+p0-soft*.3,left+p0+aa,uv.x));
    coverage=sides*(1.0-smoothstep(depth-soft,depth+soft,y));
    float bands=.84+.13*fract(y/max(depth,.01)*6.0)+.03*vnoise(vec2(x*7.0+seed,y*p4*1.7));
    body=coverage*pow(max(1.0-y/max(depth,.01),.001),u_slashShapeSettings.z)*exp(-x*u_slashTrailLengthFalloff)*bands;
    body+=.5*exp(-pow((uv.x-left-inset)/.006,2.0))*pow(max(1.0-y,.001),.8)*coverage;
  }else{
    float x=clamp((uv.x-left)/max(p0,.01),0.0,1.0);
    float stretch=vnoise(vec2(x*3.0*density+seed,y*15.0*density+seed+11.0));
    float fine=vnoise(vec2(x*7.0*density+seed+9.0,y*37.0*density));
    float grain=.84+.16*mix(stretch,fine,.25);
    float right=left+reach;
    float sides=smoothstep(left-soft*.5,left+soft*.5,uv.x)*(1.0-smoothstep(right-soft,right+soft,uv.x));
    coverage=sides*(1.0-smoothstep(.86,1.0,y));
    float vertical=pow(max(1.0-y,.001),u_slashShapeSettings.z);
    if(style<1.5){
      float spread=max(pow(max(1.0-y,0.0),p2),.015);
      float haze=exp(-pow(x/spread,1.3)*1.5);
      body=smoothstep(left-soft*.4,left+soft*.4,uv.x)*vertical*haze*exp(-x*u_slashTrailLengthFalloff)*grain;
    }else if(style<4.5){
      float fog=exp(-pow((x-.25)/.55,2.0)-y*2.5-pow(x/max(1.0-y,.05),3.0)*2.0);
      body=smoothstep(left-soft*.2,left+soft*.4,uv.x)*vertical*fog*(.72+.18*stretch+.1*fine)*exp(-x*u_slashTrailLengthFalloff);
    }else{
      float threads=0.0;
      for(int i=0;i<5;i++){
        float fi=float(i),line=.07+fi*.12+.035*sin(x*(5.0+fi)+fi*2.1);
        float width=.065+fi*.006;
        threads+=exp(-pow((y-line)/width,2.0))*exp(-x*(1.7+fi*.55))*(.44-fi*.06);
      }
      float haze=.5*exp(-y*8.0-x*1.2);
      body=coverage*(threads*1.3+haze)*vertical*(.85+.15*stretch)*exp(-x*u_slashTrailLengthFalloff);
    }
  }
  float topMask=smoothstep(-aa,aa,uv.y-top);
  // Extend only the top lateral range for independent blade movement.
  if(v<0.0)coverage=smoothstep(left-soft*.5,left+soft*.5,uv.x)*(1.0-smoothstep(left+p0-soft,left+p0+soft,uv.x));
  body=style<1.5?pow(max(body,0.0),1.3):body;
  return vec3(body*topMask,0.0,clamp(coverage,0.0,1.0));
}
float slashContourCubic(float a,float b,float c,float d,float t){
  float ab=a+(b-a)*t,bc=b+(c-b)*t,cd=c+(d-c)*t;
  return (ab+(bc-ab)*t)+((bc+(cd-bc)*t)-(ab+(bc-ab)*t))*t;
}
float slashContourBezierT(vec2 a,vec2 outHandle,vec2 inHandle,vec2 b,float v){
  float dv=b.y-a.y;
  if(abs(outHandle.y-a.y-dv/3.0)<.000001&&abs(inHandle.y-a.y-dv*2.0/3.0)<.000001)return clamp((v-a.y)/max(.00001,dv),0.0,1.0);
  float low=0.0,high=1.0;
  for(int j=0;j<22;j++){float mid=(low+high)*.5,value=slashContourCubic(a.y,outHandle.y,inHandle.y,b.y,mid);if(value==v)return mid;if(value<v)low=mid;else high=mid;}
  return (low+high)*.5;
}
float slashContourSide(float v,bool rightSide){
  int count=int(rightSide?u_slashContourCount.y:u_slashContourCount.x);
  vec2 first=rightSide?u_slashContourRight[0]:u_slashContourLeft[0];
  if(v<=first.y)return first.x;
  for(int i=0;i<15;i++){
    if(i>=count-1)break;
    vec2 a=rightSide?u_slashContourRight[i]:u_slashContourLeft[i];
    vec2 b=rightSide?u_slashContourRight[i+1]:u_slashContourLeft[i+1];
    if(v<=b.y){
      vec4 first=rightSide?u_slashContourHandleRight[i]:u_slashContourHandleLeft[i];
      vec4 last=rightSide?u_slashContourHandleRight[i+1]:u_slashContourHandleLeft[i+1];
      float t=slashContourBezierT(a,first.zw,last.xy,b,v);
      return slashContourCubic(a.x,first.z,last.x,b.x,t);
    }
  }
  return rightSide?u_slashContourRight[count-1].x:u_slashContourLeft[count-1].x;
}
vec2 slashAuthorContour(float v){
  float left=slashContourSide(v,false);return vec2(left,max(left,slashContourSide(v,true)));
}
float slashEditableProfile(float x,bool brightness){
  int count=int(brightness?u_slashProfileCounts.y:u_slashProfileCounts.x);
  for(int i=0;i<15;i++){
    if(i>=count-1)break;
    vec2 a=brightness?u_slashBrightnessPoints[i]:u_slashThicknessPoints[i];
    vec2 b=brightness?u_slashBrightnessPoints[i+1]:u_slashThicknessPoints[i+1];
    if(x<=b.y){
      vec4 first=brightness?u_slashBrightnessHandles[i]:u_slashThicknessHandles[i];
      vec4 last=brightness?u_slashBrightnessHandles[i+1]:u_slashThicknessHandles[i+1];
      float t=slashContourBezierT(a,first.zw,last.xy,b,x);
      return slashContourCubic(a.x,first.z,last.x,b.x,t);
    }
  }
  return brightness?u_slashBrightnessPoints[count-1].x:u_slashThicknessPoints[count-1].x;
}
vec2 slashAuthorBladeProfile(float x){
  float q=clamp(x,0.0,.99999)*4.0;
  int i=int(floor(q));float t=fract(q);t=t*t*(3.0-2.0*t);
  vec2 value=mix(u_slashBladeProfiles[i],u_slashBladeProfiles[i+1],t);
  if(u_slashProfileCounts.x>1.0)value.x=slashEditableProfile(clamp(x,0.0,1.0),false);
  if(u_slashProfileCounts.y>1.0)value.y=slashEditableProfile(clamp(x,0.0,1.0),true);
  return value;
}
float slashAuthorDetail(vec2 uv){
  float amount=u_slashDetailTone.x;
  // Preserve a clean body exactly when disabled or at zero amount.
  if(amount<=0.0)return 1.0;
  #ifdef SLASH_BODY
  float stretch=max(u_slashDetailTone.y,.0001),density=max(u_slashDetailTone.z,0.0);
  #else
  float stretch=max(u_slashDetailTone.y,.25),density=max(u_slashDetailTone.z,4.0);
  #endif
  float contrast=u_slashDetailTone.w,distortion=u_slashDetailShape.x,breakup=u_slashDetailShape.y;
  vec2 detailUV=uv;
  #ifdef SLASH_BODY
  // Every octave follows the same vertical density; 34 preserves the old scale.
  detailUV.y*=density/34.0;
  #endif
  vec2 seed=vec2(u_seed*.0137,u_seed*.037+19.7);
  // Anisotropic sampling makes long, irregular horizontal ribbons. The two
  // domain warps bend neighbouring strands together without equal row spacing.
  vec2 q=vec2(uv.x*5.0/stretch,uv.y*density);
  float bend=vnoise(vec2(q.x*.8,detailUV.y*4.3)+seed)-.5;
  float ripple=vnoise(vec2(q.x*2.4,detailUV.y*11.0)+seed.yx+7.1)-.5;
  q.y+=distortion*(bend*4.5+ripple*1.4);
  float ribbons=vnoise(q+seed)*.38
    +vnoise(vec2(q.x*1.37+13.4,q.y*2.37)+seed.yx)*.30
    +vnoise(vec2(q.x*3.3-7.3,q.y*4.13)+seed)*.22
    +vnoise(vec2(q.x*.55+29.7,q.y*.47)+seed.yx)*.10;
  // Uneven cloudy thickness sits over the long strands. Reducing stretch
  // shortens the patches as well as the filaments, instead of adding rows.
  float cloud=vnoise(vec2(uv.x*7.3/stretch,detailUV.y*8.3)+seed+31.0)*.30
    +vnoise(vec2(uv.x*19.7/stretch,detailUV.y*24.7)+seed.yx+51.0)*.55
    +vnoise(vec2(uv.x*43.1/stretch,detailUV.y*58.7)+seed+67.0)*.15;
  // Fine wiped/granular density is controlled by the same breakup/contrast.
  // Limit its frequency to retain a few pixels per feature on small exports.
  vec2 fineLimit=.35/max(fwidth(uv),vec2(.00001));
  float grit=vnoise(uv*min(vec2(73.0/stretch,density*3.1),fineLimit)+seed.yx+71.0)*.58
    +vnoise(uv*min(vec2(257.0/stretch,density*6.7),fineLimit)+seed+97.0)*.42;
  float tonal=clamp(1.0+((ribbons-.5)*1.2+(cloud-.5)*1.45
    +(grit-.5)*(.08+breakup*.4))*contrast,.14,1.5);
  // Separate longitudinal gaps interrupt ribbons inside the body, without
  // moving the silhouette or introducing any rectangular/background coverage.
  float fragments=vnoise(vec2(q.x*2.1+11.0,q.y*.38)+seed.yx);
  float gaps=smoothstep(.12,.68,fragments);
  tonal*=mix(1.0,.3+.7*gaps,breakup);
  return mix(1.0,tonal,amount);
}
// Inward erosion sampled along each boundary, stable in texture space.
vec2 slashBreakupSides(vec2 sides,float v,float legacy){
 if(u_slashEdgeBreakup.w<.5)return sides+vec2(legacy,-legacy);
 float amount=u_slashEdgeBreakup.x;
 if(amount<=0.0)return sides;
 vec2 chips,fine;
 if(u_slashEdgeImageControl.x>.5){
   if(u_slashEdgeImageControl.y<.5)return sides;
   vec2 values=vec2(0.0);
   for(int i=0;i<2;i++){
     vec2 q=vec2(sides[i]/max(u_slashEdgeImageSource.y,.001),v)-.5;
     float angle=radians(u_slashEdgeImageControl.z);q=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;
     q=q*u_slashEdgeImageUV.xy+.5+u_slashEdgeImageUV.zw;
     q=fract(q);vec4 texel=texture(u_slashEdgeImageTex,vec2(q.x,1.0-q.y));
     float grey=dot(texel.rgb,vec3(.2126,.7152,.0722));
     values[i]=mix(grey,1.0-grey,u_slashEdgeImageControl.w)*texel.a*u_slashEdgeImageSource.x;
   }
   chips=values;fine=values;
 }else{
 float scale=max(u_slashEdgeBreakup.y,.005);
 float density=u_slashEdgeBreakup.z;
 vec2 field=vec2(vnoise(vec2(v/scale,u_slashEdgeBreakupSeed*.0137+7.0)),vnoise(vec2(v/scale,u_slashEdgeBreakupSeed*.0137+43.0)));
 chips=smoothstep(vec2(1.0-density),vec2(1.0-density+.18),field);
 fine=vec2(vnoise(vec2(v/scale*3.7,13.0+u_slashEdgeBreakupSeed*.017)),vnoise(vec2(v/scale*3.7,61.0+u_slashEdgeBreakupSeed*.017)));
 }
 vec2 depth=chips*(.35+.65*fine)*amount*.22*u_slashEdgeBreakupSides;
 float width=max(sides.y-sides.x,0.0);
 if(amount<=1.0)depth=min(depth,vec2(width*.45));
 else{
   depth=min(depth,vec2(width*.45*amount));
   float total=depth.x+depth.y;
   if(total>=width){float meet=sides.x+width*depth.x/max(total,.000001);return vec2(meet);}
 }
 return sides+vec2(depth.x,-depth.y);
}
float slashErodedSpanMask(vec2 sides){
 return u_slashEdgeBreakup.w>.5&&u_slashEdgeBreakup.x>1.0?step(.000001,sides.y-sides.x):1.0;
}
vec3 slashAuthorParts(vec2 uv){
  float aa=max(fwidth(uv.x),fwidth(uv.y));
  float x=uv.x/max(p0,.01),v=(uv.y-u_slashProfileSettings.x)/max(p1,.01);
  float y=pow(clamp(v,0.0,1.0),max(p2/2.6,.1));
  vec2 sides=slashAuthorContour(y)*p0;
  float grain=vnoise(vec2(x*43.0,v*67.0)+u_seed*.0137)-.5;
  sides=slashBreakupSides(sides,v,grain*p5*.012*max(sin(y*PI),0.0));
  float soft=max(p6,aa);
  #ifdef SLASH_BODY
  float leftSoft=max(u_slashBodyFeather.x,aa),rightSoft=max(u_slashBodyFeather.y,aa);
  float cover=smoothstep(sides.x-leftSoft,sides.x+leftSoft,uv.x)*(1.0-smoothstep(sides.y-rightSoft,sides.y+rightSoft,uv.x));
  #else
  float cover=smoothstep(sides.x-soft,sides.x+soft,uv.x)*(1.0-smoothstep(sides.y-soft,sides.y+soft,uv.x));
  #endif
  #ifdef SLASH_BODY
  if(u_slashBottomInset<.5)cover*=1.0-smoothstep(1.0,1.0+max(u_slashBodyFeather.z,aa)/max(p1,.01),v);
  #else
  cover*=1.0-smoothstep(1.0,1.0+soft/max(p1,.01),v);
  #endif
  cover*=slashErodedSpanMask(sides);
  vec2 d=(vec2(x,v)-u_slashFogGeometry.xy)/max(u_slashFogGeometry.zw,vec2(.001));
  #ifdef SLASH_BODY
  float fogPowerX=u_slashFogTone.y==0.0?1.0:pow(abs(d.x),u_slashFogTone.y);
  float fogPowerY=u_slashFogTone.y==0.0?1.0:pow(abs(d.y),u_slashFogTone.y);
  float fog=exp(-fogPowerX-fogPowerY)*u_slashFogTone.x;
  #else
  float fog=exp(-pow(abs(d.x),u_slashFogTone.y)-pow(abs(d.y),u_slashFogTone.y))*u_slashFogTone.x;
  #endif
  float density=u_slashFogTone.z*max(p4/38.0,.1);
  float noise=vnoise(vec2(x*4.0,v*12.0)*density+u_seed*.0137)*.7+vnoise(vec2(x*13.0,v*27.0)*density+u_seed*.037)*.3;
  #ifndef SLASH_BODY
  fog*=mix(1.0,noise*1.4,u_slashFogTone.w);
  #endif
  float material=fog;
  #ifdef SLASH_BODY
  if(u_slashToneMask.x>.5)material=1.0;
  #endif
  for(int i=0;i<6;i++){
    vec4 g=u_slashBandGeometry[i],tone=u_slashBandTone[i];vec3 extra=u_slashBandExtra[i];
    if(extra.z<.5)continue;
    float angle=extra.x*PI/180.0;
    vec2 p=vec2(x,v)-g.xy;
    p=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p;
    float t=p.x/max(g.z,.001)+.5;
    float wave=tone.z*sin(clamp(t,0.0,1.0)*PI);
    #ifdef SLASH_BODY
    float tear=0.0; // Body random detail comes exclusively from the selected detail source.
    #else
    float tear=vnoise(vec2(t*37.0,p.y*61.0)+u_seed*.0137)-.5;
    #endif
    float halfWidth=max(g.w*.5*(1.0+tear*extra.y*1.5),.0005);
    float dist=abs(p.y-wave)/halfWidth;
    float band=1.0-smoothstep(max(0.0,1.0-tone.w),1.0+aa/halfWidth,dist);
    float ends=smoothstep(0.0,max(.005,tone.w*.12),t)*(1.0-smoothstep(1.0-max(.005,tone.w*.3),1.0,t));
    material+=band*ends*tone.x*pow(max(1.0-clamp(t,0.0,1.0),.0001),tone.y);
  }
  if(u_slashDetailImageControl.x>.5){
    if(u_slashDetailImageControl.y>.5&&u_slashDetailTone.x>0.0){
      vec2 q=vec2(x,v)-.5;float a=radians(u_slashDetailImageControl.z);
      q=mat2(cos(a),-sin(a),sin(a),cos(a))*q;
      q=q*u_slashDetailImageUV.xy+.5+u_slashDetailImageUV.zw;
      if(u_slashDetailImageControl.x>1.5)q=fract(q);
      vec4 texel=texture(u_slashDetailTex,vec2(q.x,1.0-q.y));
      float grey=dot(texel.rgb,vec3(.2126,.7152,.0722));
      grey=mix(grey,1.0-grey,u_slashDetailImageControl.w)*texel.a;
      if(u_slashDetailImageControl.x>1.5)grey*=u_slashDetailLayerOpacity;
      material*=mix(1.0,grey,clamp(u_slashDetailTone.x,0.0,1.0));
    }
  }else material*=slashAuthorDetail(vec2(x,v));
  #ifdef SLASH_BODY
  if(u_slashToneMask.x>.5&&u_slashToneMask.y>.5){
    vec2 dir=vec2(cos(radians(u_slashToneShape.x)),sin(radians(u_slashToneShape.x)));
    float t=clamp(dot(vec2(x,v)-.5,dir)+.5,0.0,1.0);
    float value=texture(u_slashToneLUT,vec2((t*1023.0+.5)/1024.0,.5)).r;
    if(u_slashToneMask.z<.5){float old=clamp(dot(vec2(x,v)-.5,dir)*u_slashToneShape.y+u_slashToneShape.z+.5,0.0,1.0);old=pow(old,max(.001,u_slashToneShape.w));old=mix(old,1.0-old,u_slashToneMask.w);value=mix(1.0,old,clamp(u_slashToneStrength,0.0,1.0));}
    material*=value;
  }
  #endif
#ifndef SLASH_BODY
  material*=pow(max(1.0-clamp(v,0.0,1.0),.001),max(u_slashShapeSettings.z-.4,0.0));
  material*=pow(max(1.0-clamp(x,0.0,1.0),.001),u_slashTrailLengthFalloff);
#endif
  float top=smoothstep(-aa,aa,uv.y-u_slashProfileSettings.x);
  return vec3(material*cover*top,0.0,cover);
}
float slashIndependentBlade(vec2 uv){
  float aa = max(fwidth(uv.x), fwidth(uv.y));
  float style=u_slashShapeSettings.x;
  float left = u_dotImageOn > 0.5 ? 0.012 : (style<.5?.055:(style<1.5?.04:(style>4.5&&style<5.5?.065:(style>3.5?.018:.005))));
  float span = max(p0 * u_slashBladeSettings.y, aa * 2.0);
  if(u_slashAuthoringOn>.5)left=u_slashContourLeft[0].x*p0;
  float x = clamp((uv.x - left) / span, 0.0, 1.0);
  float taper = pow(max(1.0 - x, 0.0), u_slashBladeSettings.w);
  float head = smoothstep(0.0, style>.5&&style<1.5?.13:.045, x);
  vec2 profiles=slashAuthorBladeProfile(x);
  if(u_slashAuthoringOn>.5){head=profiles.x;taper=pow(max(1.0-x,0.0),max(u_slashBladeSettings.w-.6,0.0));}
  float halfWidth = max(p3 * 0.5 * taper * head, aa * 0.25);
  float center = (u_dotImageOn > 0.5 ? 0.015 : u_slashProfileSettings.x) + halfWidth
    + u_slashBladeOffset + u_slashBladeCurve * sin(x * PI);
  float band = 1.0 - smoothstep(halfWidth * (1.0 - u_slashBladeSettings.z),
    halfWidth + aa, abs(uv.y - center));
  float edge = max(aa, p3 * u_slashBladeSettings.z * 0.5);
  float ends = smoothstep(left - aa, left + edge, uv.x)
    * (1.0 - smoothstep(left + span - edge, left + span + aa, uv.x));
  float glow=exp(-pow(abs(uv.y-center)/max(halfWidth*2.5,aa),2.0)*2.0)*.12*u_slashBladeSettings.z;
  return min(1.0,band*band+glow)*ends*ends*exp(-x*u_slashProfileSettings.z)*(u_slashAuthoringOn>.5?profiles.y:1.0);
}
`,Q=[{id:`SlashTrail`,name:`刀光（旧版混合）`,zh:`刀光 剑气 斩击 圆环 UV 拉丝`,cat:`shape`,desc:`旧版主体与亮边合在一层的刀光，可继续编辑。左右沿刀光长度，上下从亮边延伸到内部。`,params:[e(`length`,`刀光长度`,.15,.96,.9),e(`width`,`主体高度`,.12,.94,.9),e(`taper`,`收尖程度`,.4,6,2.6,.1),e(`edge`,`亮刃厚度`,.006,.12,.035,.002),e(`streaks`,`纹理密度`,6,100,38,1),e(`breakup`,`边缘破碎`,0,1,.48),e(`softness`,`边缘柔化（左 / 右 / 下）`,0,.14,.045,.002),e(`maskPosition`,`遮罩位置`,-.3,1,0,.001)],body:`
    vec2 uv = (T - 0.5) * min(u_res.x, u_res.y) / u_res + 0.5;
    uv.y = 1.0 - uv.y;
    // Slot p7 remains reserved for old saved documents; the retired vertical mask is not rendered.
    vec3 current = u_dotImageOn > 0.5 ? slashReferenceParts(uv) : (u_slashAuthoringOn>.5?slashAuthorParts(uv):slashProceduralParts(uv));
    // Intersect the independent blade with the global side/tail mask.
    float blade = slashIndependentBlade(uv) * current.z;
    float value = clamp(current.x * u_slashShapeSettings.y
      + blade * u_slashBladeSettings.x, 0.0, 1.0); // Add, never source-over.
    vec4 result = GLOW(sqrt(value));

    return result;
  `}],$=Q[0],be=`
  vec2 direction=vec2(cos(radians(u_slashGradientA.x)),sin(radians(u_slashGradientA.x)));
  vec2 local=vec2(uv.x/max(p0,.01),(uv.y-u_slashProfileSettings.x)/max(p1,.01));
  float projection=dot(local-.5,direction)/max(abs(direction.x)+abs(direction.y),.001)+.5;
  float t=clamp((projection-u_slashGradientB.x)/max(u_slashGradientB.y-u_slashGradientB.x,.001),0.0,1.0);
  float shaped=u_slashGradientB.z==0.0?1.0:pow(t,u_slashGradientB.z);
  float gradient=u_slashToneMask.x>.5?1.0:mix(1.0,mix(u_slashGradientA.z,u_slashGradientA.w,shaped),u_slashGradientA.y);
`,xe=`
  vec2 alignmentUV=uv;
  uv.x-=u_slashHorizontalOffset;
  float aa=max(fwidth(uv.x),fwidth(uv.y));
  float x=clamp(uv.x/max(p0*u_slashBladeSettings.y,.001),0.0,1.0);
  vec2 profile=slashAuthorBladeProfile(x);
  float top=u_slashProfileSettings.x+u_slashBladeOffset;
  float down=uv.y-top;
  float bulgeX=x-u_slashBulgeOffset;
  float bulgeProfile=profile.x;
  if(u_slashBulgeOffset!=0.0)bulgeProfile=bulgeX<0.0||bulgeX>1.0?0.0:slashAuthorBladeProfile(bulgeX).x;
  float thickness=max(p3*bulgeProfile*pow(max(1.0-(u_slashBulgeOffset==0.0?x:bulgeX),.001),u_slashBladeSettings.w),aa);
  float bulgeTaper=pow(max(1.0-(u_slashBulgeOffset==0.0?x:bulgeX),.001),u_slashBladeSettings.w);
  float edgeWidth=u_slashEdge.y*bulgeProfile*bulgeTaper;
  float bulgeFade=u_slashBulgeOffset==0.0?u_slashEdge.z:u_slashEdge.z*clamp(bulgeProfile*bulgeTaper,0.0,1.0);
  float edge=(1.0-smoothstep(edgeWidth,edgeWidth+aa,down))*u_slashEdge.x;
  // The fade begins below the geometric bright edge. Its bounded response
  // leaves visible headroom even when the overall highlight gain is very high.
  float gain=u_slashBladeSettings.x*profile.y*exp(-x*u_slashProfileSettings.z);
  float fill=(1.0-smoothstep(0.0,max(thickness+bulgeFade,aa),max(down-edgeWidth,0.0)))*(.3*gain/(1.0+.4*gain));
  float ends=smoothstep(0.0,max(aa,u_slashHighlightEnds.x),uv.x)*(1.0-smoothstep(p0*u_slashBladeSettings.y-max(aa,u_slashHighlightEnds.y),p0*u_slashBladeSettings.y+aa,uv.x));
  float value=max(edge*gain,fill)*smoothstep(-aa,aa,down)*ends*step(.0000001,u_slashBladeSettings.y);
  if(u_slashEdgeBlend.x>.5)value=slashEdgeBand(down,vec4(edgeWidth,u_slashEdge.x*gain,thickness+bulgeFade,u_slashEdgeBlend.y),u_slashEdgeBlend.zw,aa)*ends*step(.0000001,u_slashBladeSettings.y);
  if(u_slashSimpleHighlight>.5){
    float shape=max(0.0,bulgeProfile*bulgeTaper),height=max(0.0,p3)*shape;
    float feather=max(u_slashEdge.z*shape,aa),core=height*(1.0-clamp(u_slashEdgeBlend.y,0.0,1.0));
    value=height<=0.0?0.0:gain*(1.0-smoothstep(core,max(core+aa,height+feather),down))*smoothstep(-aa,aa,down)*ends;
  }
  float alignmentMask=1.0;
  if(u_slashAlignGeometry.x>.5){
    float av=(alignmentUV.y-u_slashAlignGeometry.w)/max(u_slashAlignGeometry.z,.001),ay=pow(clamp(av,0.0,1.0),max(u_slashAlignStyle.x/2.6,.1));
    float left=slashAuthorContour(ay).x*u_slashAlignGeometry.y;
    float grain=vnoise(vec2(alignmentUV.x/max(u_slashAlignGeometry.y,.01)*43.0,av*67.0)+u_slashAlignStyle.w*.0137)-.5;
    vec2 alignedSides=slashBreakupSides(slashAuthorContour(ay)*u_slashAlignGeometry.y,av,grain*u_slashAlignStyle.z*.012*max(sin(ay*PI),0.0));left=alignedSides.x;
    float soft=max(u_slashAlignStyle.y,aa);alignmentMask=smoothstep(left-soft,left+soft,alignmentUV.x)*slashErodedSpanMask(alignedSides);
  }
  vec4 result=GLOW(clamp(value,0.0,1.0));result.a*=slashCutMask(uv)*alignmentMask;return result;
`;Q.push({...$,id:`SlashBody`,name:`普通刀光`,cat:`slash`,desc:`独立主体、贝塞尔轮廓、烟丝与方向明暗渐变；无内嵌亮刃。`,body:$.body.slice(0,$.body.indexOf(`    vec3 current`))+be+`
  vec3 current=slashAuthorParts(uv);
  float bodyValue=clamp(sqrt(max(current.x*u_slashShapeSettings.y,0.0))*gradient,0.0,1.0);
  vec4 result=GLOW(bodyValue);
  if(u_slashBodyEdgePass>1.5)result=vec4(0.0);
  if(u_slashContourSide[0].y>0.0&&u_slashBodyEdgePass!=1.0){
  float aa=max(fwidth(uv.x),fwidth(uv.y));
  float span=max(p1,.0001);
  float v=(uv.y-u_slashProfileSettings.x)/span;
  float y=pow(clamp(v,0.0,1.0),max(p2/2.6,.1));
  vec2 sides=slashAuthorContour(y)*p0;
  float grain=vnoise(vec2(uv.x/max(p0,.01)*43.0,v*67.0)+u_seed*.0137)-.5;
  sides=slashBreakupSides(sides,v,grain*p5*.012*max(sin(y*PI),0.0));
  // Implicit curve distance divided by the gradient magnitude gives local
  // normal distance in UV units, including taper and cubic Y inversion.
  float dl=uv.x-sides.x,dr=sides.y-uv.x;
  float nl=max(length(vec2(dFdx(dl),dFdy(dl)))*min(u_res.x,u_res.y),.000001);
  float nr=max(length(vec2(dFdx(dr),dFdy(dr)))*min(u_res.x,u_res.y),.000001);
  vec2 dist=vec2(dl/nl,dr/nr);
  float leftValue=slashEdgeBand(dist.x,u_slashContourSide[0],u_slashContourBlend[0],aa);
  // A rapidly chipped boundary has steep derivatives. Normal-distance
  // approximation must not stretch its highlight across the texture row.
  if(u_slashEdgeBreakup.w>.5&&u_slashEdgeBreakup.x>0.0){
    float horizontalAA=max(fwidth(uv.x),.000001);
    leftValue=slashEdgeBand(dl,u_slashContourSide[0],u_slashContourBlend[0],horizontalAA);
    float innerLimit=u_slashContourSide[0].x+u_slashContourSide[0].z*(1.0+u_slashContourSide[0].w);
    float outerLimit=u_slashContourBlend[0].x;
    leftValue*=smoothstep(-outerLimit-horizontalAA,-outerLimit,dl)*(1.0-smoothstep(innerLimit,innerLimit+horizontalAA,dl));
  }

  float longitudinal=pow(max(1.0-clamp(v,0.0,1.0),.000001),u_slashContourFalloff);
  float inside=step(0.0,uv.y)*(1.0-step(1.0,uv.y))*step(0.0,uv.x)*(1.0-step(1.0,uv.x))*(1.0-smoothstep(.94,1.0,v));
  // Old saved right/top switches remain readable but never contribute here.
  float side=leftValue*u_slashContourSwitch.x*step(0.0,dr)*longitudinal*step(0.0,v);
  float value=side*inside*step(.0000001,p0)*step(.0000001,p1)*slashErodedSpanMask(sides);
    if(u_slashBodyEdgePass>1.5)result=GLOW(clamp(value,0.0,1.0));else if(value>0.0)result=GLOW(sqrt(clamp(bodyValue*bodyValue+value*value,0.0,1.0)));
  }
  float bottomMask=1.0;
  if(u_slashBottomInset>.5){float localV=(uv.y-u_slashProfileSettings.x)/max(p1,.01);float fade=u_slashBodyFeather.z;float aaV=max(fwidth(localV),.000001);bottomMask=fade>0.0?1.0-smoothstep(1.0-fade,1.0,localV):1.0-smoothstep(1.0-aaV,1.0+aaV,localV);}
  result.a*=slashCutMask(uv)*bottomMask;return result;
`}),Q.push({...$,id:`SlashHighlight`,name:`高光刀光`,cat:`slash`,desc:`独立上沿亮边、向下羽化与亮刃剖面，默认加算。`,body:$.body.slice(0,$.body.indexOf(`    vec3 current`))+xe}),Q.push({...$,id:`SlashContour`,name:`轮廓亮边`,cat:`slash`,desc:`只制作左侧轮廓亮边；顶部亮边请使用高光刀光图层。`,body:$.body.slice(0,$.body.indexOf(`    vec3 current`))+`
  float aa=max(fwidth(uv.x),fwidth(uv.y));
  float span=max(p1*u_slashContourEdge.w,.0001);
  float v=(uv.y-u_slashProfileSettings.x)/span;
  float y=pow(clamp(v,0.0,1.0),max(p2/2.6,.1));
  vec2 sides=slashAuthorContour(y)*p0;
  // Implicit curve distance divided by the gradient magnitude gives local
  // normal distance in UV units, including taper and cubic Y inversion.
  float dl=uv.x-sides.x,dr=sides.y-uv.x;
  float nl=max(length(vec2(dFdx(dl),dFdy(dl)))*min(u_res.x,u_res.y),.000001);
  float nr=max(length(vec2(dFdx(dr),dFdy(dr)))*min(u_res.x,u_res.y),.000001);
  vec2 dist=vec2(dl/nl,dr/nr);
  float leftValue=slashEdgeBand(dist.x,u_slashContourSide[0],u_slashContourBlend[0],aa);
  // A rapidly chipped boundary has steep derivatives. Normal-distance
  // approximation must not stretch its highlight across the texture row.
  if(u_slashEdgeBreakup.w>.5&&u_slashEdgeBreakup.x>0.0){
    float horizontalAA=max(fwidth(uv.x),.000001);
    leftValue=slashEdgeBand(dl,u_slashContourSide[0],u_slashContourBlend[0],horizontalAA);
    float innerLimit=u_slashContourSide[0].x+u_slashContourSide[0].z*(1.0+u_slashContourSide[0].w);
    float outerLimit=u_slashContourBlend[0].x;
    leftValue*=smoothstep(-outerLimit-horizontalAA,-outerLimit,dl)*(1.0-smoothstep(innerLimit,innerLimit+horizontalAA,dl));
  }

  float longitudinal=pow(max(1.0-clamp(v,0.0,1.0),.000001),u_slashContourFalloff);
  float inside=step(0.0,uv.y)*(1.0-step(1.0,uv.y))*step(0.0,uv.x)*(1.0-step(1.0,uv.x))*(1.0-smoothstep(.94,1.0,v));
  // Old saved right/top switches remain readable but never contribute here.
  float side=leftValue*u_slashContourSwitch.x*step(0.0,dr)*longitudinal*step(0.0,v);
  float value=side*inside*step(.0000001,p0)*step(.0000001,p1)*step(.0000001,u_slashContourEdge.w);
  vec4 result=GLOW(clamp(value,0.0,1.0));result.a*=slashCutMask(uv);return result;
`});export{ee as A,S as B,se as C,fe as D,ne as E,de as F,r as G,y as H,he as I,e as J,n as K,ge as L,Y as M,X as N,re as O,H as P,q as R,V as S,te as T,Q as U,le as V,g as W,c as X,t as Y,s as Z,k as _,pe as a,D as b,O as c,b as d,_ as f,C as g,ye as h,ie as i,oe as j,Z as k,F as l,P as m,N as n,ae as o,w as p,i as q,E as r,v as s,j as t,ue as u,T as v,J as w,_e as x,ce as y,x as z};