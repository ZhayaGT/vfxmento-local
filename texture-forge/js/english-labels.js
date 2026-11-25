// Exact labels keep parameter names readable without translating word fragments.
const labels = `
半径|Radius
核心衰减力|Core falloff
光晕范围|Halo range
光晕强度|Halo intensity
圆度|Roundness
柔边|Soft edge
输出|Output
波形|Waveform
环数|Ring count
环宽|Ring width
基础半径|Base radius
时间流速|Flow speed
波数|Wave count
波幅|Wave amplitude
内圆半径|Inner circle radius
缺角方向|Cutout angle
辉光强度|Glow intensity
个数|Count
融合阈值|Merge threshold
球半径|Sphere radius
顶点数|Point count
内半径|Inner radius
外半径|Outer radius
内圆角|Inner corner radius
外圆角|Outer corner radius
角度|Angle
描边宽|Outline width
边缘内弯|Edge curvature
边数|Sides
尺度|Scale
线宽|Line width
平滑度|Smoothness
宽|Width
高|Height
圆角|Corner radius
横向格数|Columns
纵向格数|Rows
亮度|Brightness
锐度|Sharpness
条数|Line count
粗细|Thickness
光芒数|Ray count
光芒粗细|Ray thickness
光芒长度|Ray length
中心强度|Center intensity
星芒粗细|Spike thickness
星芒长度|Spike length
中心亮圆大小|Core size
光线条数|Ray count
衰减|Falloff
旋转|Rotation
强度|Intensity
噪声频率|Noise frequency
线条密度|Line density
长度随机|Length variation
线条锐度|Line sharpness
中心留白|Center clearance
线条数|Line count
旋转速度|Rotation speed
臂数|Arm count
弯曲度|Curvature
速度|Speed
拧度|Twist
光束数|Beam count
扩散|Spread
噪声|Noise
花瓣数|Petal count
相位 / 拧度|Phase / twist
衰减力|Falloff power
卷紧度|Tightness
发光力|Glow power
密度|Density
随机种子|Random seed
辉光|Glow
大小|Size
闪烁速度|Flicker speed
分布范围|Distribution range
颗粒半径|Particle radius
密度尺度|Density scale
出现密度|Spawn density
随机大小|Size variation
刀光长度|Slash length
主体高度|Body height
收尖程度|Taper
亮刃厚度|Blade thickness
纹理密度|Texture density
边缘破碎|Edge breakup
边缘柔化（左 / 右 / 下）|Edge softness (left / right / bottom)
遮罩位置|Mask position
地裂形态|Crack shape
主裂缝数量|Main crack count
延伸范围|Reach
裂口宽度|Crack width
锯齿幅度|Jaggedness
分叉数量|Branch count
岩石灰边|Rock rim
边缘柔化|Edge softness
列数|Columns
深度|Depth
行数|Rows
随机强度|Randomness
点半径|Dot radius
点图案|Dot shape
随机位置|Position variation
自定义图片|Custom image
角度 1|Angle 1
角度 2|Angle 2
目地宽|Mortar width
错位|Offset
流动速度|Flow speed
线密度|Line density
经线密度|Warp density
纬线密度|Weft density
交织比例|Weave ratio
点数|Dot count
点大小|Dot size
带宽度|Band width
立体感|Depth
对比度|Contrast
圈数|Turns
角度偏移|Angle offset
重复尺度|Repeat scale
偏移|Offset
左侧衰减|Left falloff
右侧衰减|Right falloff
左侧对比度|Left contrast
右侧对比度|Right contrast
尺寸|Size
斜面深度|Bevel depth
光源角度|Light angle
层数|Octaves
振幅|Amplitude
粗糙度|Roughness
增益|Gain
扭曲强度|Distortion intensity
底纹尺度|Base texture scale
横向尺度|Horizontal scale
纵向尺度|Vertical scale
涌起速度|Rise speed
复杂度|Complexity
雾浓度|Fog density
高度强度|Height intensity
细节|Detail
边缘强化|Edge enhancement
细度|Fineness
波动强度|Wave intensity
波形数|Wave count
噪声尺度|Noise scale
阈值|Threshold
尖锐度|Sharpness
叠层|Layers
阶调数|Tone count
起伏度|Relief
宽度|Width
透明度|Opacity
划痕量|Scratch amount
污渍量|Stain amount
紊乱度|Disorder
扭转强度|Twist intensity
影响半径|Influence radius
缩放|Scale
漩涡强度|Swirl intensity
变化速度|Evolution speed
吸入速度|Inward speed
中心空洞|Center opening
相位偏移|Phase offset
燃烧强度|Burn intensity
范围|Range
云宽度|Cloud width
云高度|Cloud height
环境光|Ambient light
摇曳速度|Sway speed
光带数|Light band count
Y 位置|Y position
带宽|Band width
扭曲|Distortion
火焰尺度|Flame scale
分辨率|Resolution
条带数|Band count
噪声宽度|Noise width
网格分割|Grid divisions
横向块数|Horizontal blocks
纵向块数|Vertical blocks
色块尺度|Color block scale
粗细变化|Thickness variation
发光|Glow
方块密度|Block density
随机性|Randomness
列密度|Column density
湍流幅度|Turbulence amplitude
细节密度|Detail density
核心粗细|Core thickness
分叉散开|Branch spread
末端衰减|Tip falloff
演化速度|Evolution speed
火花数|Spark count
火花长度|Spark length
火花粗细|Spark thickness
波折度|Bend frequency
分割数|Segments
对称轴数|Symmetry axes
适配|Fit
图片|Image
平铺连续|Repeat image
环境朝向|Environment rotation
全景图片|Panorama image
序列帧数|Frame count
序列图列数|Sprite sheet columns
播放帧率|Playback frame rate
播放速度|Playback speed
缓存帧数|Cached frames
缓存列数|Cache columns
缓存帧率|Cache frame rate
波形振幅|Wave amplitude
波形数量|Wave count
轨迹数量|Trail count
叠加层数|Overlay layers
基础线宽 px|Base line width (px)
线条不透明度|Line opacity
扭转折叠|Twist and fold
Noise 强度|Noise intensity
Noise 频率|Noise frequency
高频细节|High-frequency detail
Noise 扰动偏移 U %|Noise U offset (%)
叠加亮度|Overlay brightness
柔光|Soft light
高斯模糊 px|Gaussian blur (px)
两端淡出|End fade
无缝平铺|Seamless tiling
形态演变速度|Shape evolution speed
抗摩尔纹|Reduce moiré
边缘亮度|Edge brightness
边缘宽度 px|Edge width (px)
内部透明度|Interior opacity
折痕亮度|Fold brightness
内径(挖孔)|Inner opening
羽化|Feather
幂|Power
数量|Count
衰减半径|Falloff radius
光条长|Light streak length
柔和|Softness
宽(半)|Half width
高(半)|Half height
齿数|Tooth count
齿深|Tooth depth
内孔|Inner hole
缝宽|Gap width
频率|Frequency
八度|Octaves
扰动|Warp
反转|Invert
边宽|Border width
间隙|Gap
前沿半径|Leading edge radius
环厚|Ring thickness
拖尾长|Trail length
长度|Length
厚度|Thickness
起始角|Start angle
扫过角|Sweep angle
角数|Point count
叶片数|Blade count
指数|Exponent
刻度数|Tick count
主刻度间隔|Major tick interval
刻度长|Tick length
起点|Start
横半轴|Horizontal radius
纵半轴|Vertical radius
半长|Half length
形状|Shape
蓬松度|Fluffiness
刺数|Spike count
刺长|Spike length
抖动幅度|Jitter amplitude
抖动频率|Jitter frequency
圆方混合|Circle / square blend
倒角宽|Bevel width
切割频率|Cut frequency
切割幅度|Cut amplitude
顶宽|Top width
底宽|Bottom width
半高|Half height
弓高|Arc height
灰缝|Mortar
行错位|Row offset
斜度|Slant
条宽|Stripe width
旋转步进|Rotation step
鳞片半径|Scale radius
环半径|Ring radius
节点概率|Node probability
分布半径|Distribution radius
扰动频率|Warp frequency
扰动幅度|Warp amplitude
圆六混合|Circle / hexagon blend
符文数|Rune count
符文高|Rune height
孔径|Hole size
倒角|Bevel
蛇形幅度|Serpentine amplitude
平顶|Flat top
中心半径|Center radius
方向|Direction
方向数|Direction count
模式|Mode
锥尖偏移|Cone tip offset
阶梯数|Step count
对比|Contrast
步长|Step size
横向拉伸|Horizontal stretch
纵向拉伸|Vertical stretch
层厚|Layer thickness
抖动|Jitter
底高|Base height
交叉|Crossing
边缘扰动|Edge warp
聚簇紧度|Cluster tightness
覆盖|Coverage
颗粒|Grain
风纹|Wind pattern
拉伸|Stretch
根部渐变|Root gradient
纤维|Fibers
起伏|Relief
融合|Merge
光泽|Gloss
错位量|Offset amount
概率|Probability
块密度|Block density
扫描线数|Scanline count
扫描带宽度|Scan band width
扫描速度|Scan speed
边框宽|Border width
角括号长|Corner bracket length
内缩|Inset
段长|Segment length
地平线|Horizon
纵深密度|Depth density
横向密度|Horizontal density
字数|Character count
显示密度|Visible density
滚动速度|Scroll speed
缺口宽度|Opening width
分支数|Branch count
渲染模式|Render mode
断点概率|Break probability
核心比|Core ratio
外晕|Outer halo
收窄|Taper
长度随比|Length ratio
位置|Position
扰流|Turbulence
多边形边数|Polygon sides
曲率|Curvature
内部密度|Interior density
高度|Height
撕裂|Tearing
电弧数|Arc count
边缘宽度|Edge width
大小随机|Size variation
闪烁|Flicker
缺口数|Opening count
尖刺数|Spike count
尖刺长|Spike length
环流比|Circulation ratio
环密度|Ring density
网格密度|Grid density
Z强度|Z intensity
噪声缩放|Noise scale
混合|Blend
实心|Solid fill
输入低|Input low
输入高|Input high
伽马|Gamma
来源|Source
频差|Frequency difference
扭曲缩放|Distortion scale
扭曲量|Distortion amount
点径|Dot diameter
锯齿列数|Chevron columns
条纹数|Stripe count
软边|Soft edge
裂纹密度|Crack density
裂缝宽|Crack width
面亮度|Surface brightness
波纹密度|Ripple density
流速|Flow speed
浓度|Density
块数|Block count
径向偏置|Radial bias
点亮比|Lit ratio
暗点亮度|Dark dot brightness
明暗|Brightness
边框|Border
角向细节|Angular detail
汇聚速度|Convergence speed
核半径|Core radius
格子数|Cell count
壁厚|Wall thickness
圆润|Roundness
点阵数|Dot count
阈值中心|Threshold midpoint
灰度源|Grayscale source
环径|Ring diameter
错行|Row offset
箭头密度|Arrow density
箭头宽|Arrow width
锈蚀量|Rust amount
蚀坑深度|Pit depth
流动|Flow
剥落量|Peeling amount
块尺度|Block scale
边缘锐度|Edge sharpness
底噪|Base noise
层对比|Layer contrast
分叉密度|Branch density
生长度|Growth
羽枝数|Frond count
丝密度|Filament density
丝长|Filament length
明暗幅|Brightness amplitude
划痕|Scratches
纤维密度|Fiber density
纤维方向|Fiber direction
斑驳|Mottling
墨团数|Ink blot count
晕染|Bleed
边缘浓度|Edge density
飞白|Dry brush
模块数|Module count
填充率|Fill ratio
定位标|Position marker
模块圆角|Module corner radius
撕裂量|Tear amount
块离散|Block dispersion
余辉|Afterglow
噪点|Noise
湍流|Turbulence
闪现率|Flash rate
喷发周期|Eruption period
柱宽|Column width
上升速度|Rise speed
溅散|Splash spread
交替比|Alternating ratio
径向衰减|Radial falloff
节圆半径|Pitch radius
内孔半径|Inner hole radius
齿形锐度|Tooth sharpness
线层数|Line layers
灰缝宽|Mortar width
鳞缝|Scale gap
鳞大小|Scale size
边缘羽化|Edge feather
粒径|Grain size
裂纹宽|Crack width
层级|Levels
飘落速度|Fall speed
颗粒密度|Particle density
双频比|Dual-frequency ratio
团块尺度|Cluster scale
边界混合|Boundary blend
松弛|Relaxation
云雾尺度|Cloud scale
粉末量|Powder amount
云雾亮度|Cloud brightness
静区|Quiet zone
定位角|Marker angle
线数|Line count
柱数|Column count
刷新率|Refresh rate
段数|Segment count
幕布尺度|Curtain scale
竖向密度|Vertical density
脉冲速度|Pulse speed
尾长衰减|Tail falloff
横向柔化|Horizontal softness
头部保持|Head retention
中心带宽|Center band width
头宽|Head width
尾宽|Tail width
收窄曲线|Taper curve
核心宽度|Core width
辉光宽度|Glow width
长度衰减|Length falloff
丝数量|Filament count
湍流强度|Turbulence intensity
丝宽|Filament width
核心大小|Core size
散开角度|Spread angle
尘埃密度|Dust density
尾长|Tail length
刃宽|Blade width
端部收束|Tip taper
上浮速度|Rise speed
横向收束|Horizontal taper
烟雾尺度|Smoke scale
扩散速度|Spread speed
尾端保留|Tail retention
火星密度|Ember density
亮斑大小|Bright spot size
漂移速度|Drift speed
弧半径|Arc radius
弧张角|Arc span
弧厚|Arc thickness
两端收束|End taper
抓痕数|Claw mark count
痕宽|Mark width
弯曲|Bend
尾部收尖|Tail taper
波纹深度|Ripple depth
张角|Spread angle
波纹宽度|Ripple width
风线数|Wind streak count
线长|Line length
火花密度|Spark density
环距|Ring spacing
长刻间隔|Major tick interval
辐条数|Spoke count
连线跨度|Link span
星角数|Star points
内环半径|Inner ring radius
方环半径|Square ring radius
十字长度比|Cross length ratio
十字线宽比|Cross width ratio
符号数|Symbol count
字宽比|Character width ratio
字高|Character height
笔画高|Stroke height
字距|Character spacing
字符数|Character count
火舌数|Flame tongue count
火舌长度|Flame tongue length
脉动速度|Pulse speed
冰刺数|Ice spike count
外环半径|Outer ring radius
弧段数|Arc segments
旋臂数|Spiral arms
臂宽|Arm width
旋紧度|Spiral tightness
横向长度|Horizontal length
光条粗细|Light streak thickness
中心核|Center core
竖向比例|Vertical ratio
相位|Phase
球数|Sphere count
场强|Field intensity
融合柔化|Merge softness
臂长|Arm length
尖度|Point sharpness
芯大小|Core size
铅条宽|Lead strip width
纹理强度|Texture intensity
边柔化|Edge softness
边缘硬度|Edge hardness
色阶|Levels
格数|Cell count
留白半径|Clearance radius
底纹强度|Base texture intensity
块大小|Block size
出现概率|Spawn probability
分支长度|Branch length
污渍覆盖|Stain coverage
划痕数|Scratch count
尘点数|Dust count
雨滴数|Raindrop count
雨滴尺寸|Raindrop size
尾迹长度|Wake length
下落速度|Fall speed
凹坑大小|Dent size
磨损|Wear
网格线宽|Grid line width
护盾半径|Shield radius
脉动强度|Pulse intensity
最大半径|Maximum radius
爆发速度|Burst speed
光斑数量|Light spot count
焦内半径|In-focus radius
散焦增幅|Defocus gain
光圈叶片|Aperture blades
色散量|Dispersion amount
环亮度|Ring brightness
头长|Head length
头半宽|Head half width
杆半宽|Shaft half width
杆长|Shaft length
凸耳大小|Tab size
主条宽|Main stripe width
细条宽|Fine stripe width
细条数量|Fine stripe count
交织对比|Weave contrast
密排数|Packing count
柔化|Softness
通路比例|Passage ratio
边种子|Edge seed
波动数 X|X wave count
波动数 Y|Y wave count
疏密|Density
晶格密度|Lattice density
裂纹宽度|Crack width
裂纹亮度|Crack brightness
晶粒亮度|Crystal brightness
破碎度|Fracture amount
羽枝对数|Barb pairs
羽枝长度|Barb length
主轴宽度|Shaft width
摆幅|Sway amplitude
羽枝线宽|Barb width
石粒密度|Stone density
石粒大小|Stone size
石粒对比|Stone contrast
砂底亮度|Sand brightness
层理密度|Strata density
孔洞数量|Hole count
孔洞大小|Hole size
孔洞深度|Hole depth
层理对比|Strata contrast
最大高度|Maximum height
跳动速度|Bounce speed
条宽比|Stripe width ratio
峰值抖动|Peak jitter
位移量|Displacement amount
触发阈值|Trigger threshold
硬边程度|Edge hardness
底噪密度|Base noise density
六角密度|Hexagon density
填充亮度|Fill brightness
数据密度|Data density
发光层数|Glow layers
抖动速度|Jitter speed
起点高度|Start height
触须数|Tendril count
内核亮度|Core brightness
视界半径|Horizon radius
盘纹数|Disk bands
盘倾斜|Disk tilt
吸积盘半径|Accretion disk radius
`;

export const englishLabels = Object.fromEntries(labels.trim().split('\n').map(line => line.split('|')));
