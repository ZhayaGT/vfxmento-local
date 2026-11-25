const labels = `
整体轮廓|Overall outline
整体顶部位置|Top position
置顶|Align to top
将主体移到画布顶部|Move the body to the top of the canvas
左右轮廓节点|Side outline points
左右轮廓节点，拖动控制点编辑|Drag the control points to edit the side outlines
节点曲线模式|Point curve mode
自动|Automatic
平滑贝塞尔|Smooth Bézier
角点贝塞尔|Corner Bézier
选中对象|Selected object
节点|Point
进柄|Incoming handle
出柄|Outgoing handle
右边界|Right boundary
左边界|Left boundary
左右|Horizontal
上下|Vertical
新增点|Add point
复制点|Duplicate point
删除点|Delete point
重置曲线|Reset curve
放大 / 贴图对位编辑|Enlarge / align texture
轮廓曲线|Outline curve
底部向上羽化|Feather upward from bottom
破碎纹理来源|Breakup texture source
内置纹理|Built-in texture
引用图层|Reference layer
破碎强度|Breakup intensity
破碎疏密|Breakup density
左侧破碎|Left breakup
右侧破碎|Right breakup
只看亮边|Preview highlight only
只看当前左侧亮边|Preview the current left highlight only
左侧轮廓亮边|Left outline highlight
亮边细节|Highlight detail
亮芯厚度|Bright core thickness
亮芯向内柔化|Inward core softness
外侧边缘羽化|Outer edge feather
向内羽化距离|Inward feather distance
羽化融合曲线|Feather blend curve
向下衰减|Downward falloff
主体外观|Body appearance
主体总亮度|Overall body brightness
明暗遮罩渐变条|Shading mask ramp
点击放大调整|Click to enlarge and adjust
亮度点位置|Brightness point position
亮度点亮度|Brightness point value
主体纹理细节|Body texture detail
启用主体纹理细节|Enable body texture detail
细节破碎|Detail breakup
刀光手动精修|Manual slash refinement
涂抹精修|Smudge refinement
一键展开为横向刀光|Unwrap to a horizontal slash
独立亮刃（Add）|Separate blade highlight (Add)
上下位置|Vertical position
左右位置|Horizontal position
凸起左右位置|Bulge horizontal position
收尖|Taper
向下羽化|Downward feather
端部细节|End detail
亮刃向右变暗|Darken blade toward the right
左端柔化|Left end softness
右端柔化|Right end softness
形状曲线|Shape curve
亮刃厚度分布|Blade thickness profile
亮刃亮度分布|Blade brightness profile
重置此曲线|Reset this curve
选中点左右位置|Selected point horizontal position
选中点上下位置|Selected point vertical position
选中对象左右位置|Selected object horizontal position
选中对象数值|Selected object value
闪电路径|Lightning path
闪电路径控制点|Lightning path control points
添加途经点|Add waypoint
新增途经点|Add waypoint
删除途经点|Delete waypoint
重置路径|Reset path
当前点|Current point
当前路径点|Current path point
终点|End
路径点 X|Path point X
路径点 Y|Path point Y
再次栅格化|Rasterize again
未上传|No image selected
选择图片|Choose image
清除|Clear
笔刷大小|Brush size
流量|Flow
AI 补缝 · 无缝连续化|AI seam repair
涂抹补缝|Paint seam repair area
正在准备当前画布…|Preparing the current canvas…
本地无缝化 · 免费重织边缘|Local seamless repair
混合边界|Blend boundary
放大 ×2|Upscale ×2
放大 ×4|Upscale ×4
序列图查看与拆分|View and split sprite sheet
序列图查看设置|Sprite sheet viewer settings
选择已导入的序列图|Choose an imported sprite sheet
选择已导入的图片图层…|Choose an imported image layer…
选择本地图片|Choose local image
自动识别|Detect layout
上一帧|Previous frame
下一帧|Next frame
返回整图|Show full image
当前帧与总帧数|Current frame and total frames
拆分为图片图层|Split into image layers
一键导出拆分 ZIP|Export split frames as ZIP
首尾衔接 · 本地处理|Loop blending · local processing
打开首尾衔接工具|Open loop blending tool
首尾衔接|Loop blending
源宫格|Source grid
目标宫格|Target grid
补到|Interpolate to
序列类型|Sequence type
单次（爆炸 / 消散，保留首尾）|One-shot (preserve first and last frames)
循环（末帧接回首帧）|Loop (blend last frame into first)
开始 AI 补帧|Start AI frame interpolation
使用旧版|Use legacy settings
伽马校正|Gamma correction
明度|Lightness
全景预览与 HDR|Panorama preview and HDR
使用当前全景图片，保留导入分辨率|Use the current panorama at its imported resolution
选择原图|Choose original image
非 2:1 拉伸适配（不能补出真实 360° 内容）|Stretch non-2:1 images (does not create missing 360° content)
透明区域填充色|Fill color for transparent areas
高光增强|Highlight boost
高光起点|Highlight start
在 3D 预览环境|Preview environment in 3D
下载全景 PNG|Download panorama PNG
下载估算 HDR|Download estimated HDR
清除预览|Clear preview
合成列数|Composite columns
合成行数|Composite rows
仅显示合成结果|Show composite only
留空（透明）|Empty (transparent)
升级烟火 · 纯本地模拟|Enhanced fireworks · local simulation
实时模拟|Live simulation
序列成品|Finished sprite sheet
制作流程|Workflow
1. 调整与试算|1. Adjust and simulate
圆润缓卷|Soft rolling smoke
素材预设|Effect preset
试算 Seed|Simulation seed
换一版|Randomize
模拟模式|Simulation mode
原有烟火|Original simulation
增强烟火 · 开源燃烧|Enhanced fire simulation
烟火升级版|Enhanced smoke and fire
发射与模拟|Emission and simulation
发射体|Emitter
球形发射体|Sphere emitter
内置茶壶表面|Built-in teapot surface
云端存档自定义模型|Custom model from cloud project
云存档自定义模型|Custom model from cloud project
选择建模云存档|Choose cloud model project
尚未选择云存档模型|No cloud model selected
选择建模云端存档|Choose cloud model project
尚未选择云端存档模型|No cloud model selected
体积精度|Volume resolution
快速|Fast
精细|Detailed
原版|Original
高清|High resolution
超清|Ultra resolution
发射体大小|Emitter size
恢复打开参数面板时的值|Restore the value from when this panel opened
发射时长|Emission duration
动作速度|Motion speed
预热时长|Warm-up duration
模拟范围|Simulation bounds
查看全范围|View full bounds
扩大一档|Expand one step
范围大小|Bounds size
范围尺寸|Bounds size
重置范围尺寸三轴|Reset bounds size on all axes
重置范围中心三轴|Reset bounds center on all axes
范围中心|Bounds center
恢复打开参数面板时的三轴值|Restore all three axes to their values when this panel opened
大小三轴|Size on all axes
中心三轴|Center on all axes
烟雾与运动|Smoke and motion
烟雾密度|Smoke density
浮力|Buoyancy
烟雾消散|Smoke dissipation
火焰与渲染|Fire and rendering
燃烧温度|Burn temperature
火焰冷却|Fire cooling
火焰亮度|Fire brightness
火核扩散|Core spread
烟雾补光|Smoke fill light
体积采样|Volume samples
灯光方向|Light direction
火焰中间色|Fire midtone color
参考时长（秒）|Reference duration (seconds)
缓存设置 · 帧数 / 清晰度 / 采样|Cache settings · frames / resolution / samples
循环方式|Loop mode
普通序列|Standard sequence
首尾循环 · 自动找稳定段|Loop · detect stable segment
试算采样|Simulation sampling
稳定采样 · 推荐|Stable sampling · recommended
旧版采样 · 兼容|Legacy sampling · compatibility
缓存清晰度|Cache resolution
低清|Low resolution
2. 生成视频与序列图|2. Generate video and sprite sheet
稳定火苗|Steady flame
燃烧方式|Burn mode
持续燃烧|Continuous burn
爆燃|Burst
拖尾风格预设|Trail style preset
选择拖尾风格预设…|Choose a trail style preset…
叠纱线条|Layered gauze lines
月白薄纱|Moonlit veil
青蓝流光|Cyan light trail
游离烟丝|Drifting wisps
长条|Wide strip
上缘颜色|Upper edge color
精确值|Exact value
参考|Reference
帧|frames
`;

export const editorTranslations = Object.fromEntries(labels.trim().split('\n').map(line => line.split('|')));

Object.assign(editorTranslations, {
  '拖动起点、终点；点击空白处添加途经点。坐标覆盖整个画布，修改分辨率时同步拉伸。': 'Drag the start and end points. Click empty space to add a waypoint. Coordinates cover the whole canvas and scale with its resolution.',
  '根据图片内容和文件名自动识别横向、纵向格数': 'Detect columns and rows from the image content and filename.',
  '直接在主视窗模拟烟火。场景模型只读；修改参数后重新制作序列图，再调色、叠层和导出。': 'Simulate smoke and fire in the main viewport. Scene models are read-only. After changing simulation settings, rebuild the sprite sheet before color grading and export.',
  '0 秒从空白开始；大于 0 时提前模拟到成形状态，预热不计入播放时长。旧存档显示自动时保留原有行为，拖动或输入后改为指定秒数。': '0 starts from an empty state. A positive value simulates a warm-up period before playback. Existing projects retain automatic behavior until you set a duration.',
  '控制烟雾翻卷和扰动的强度；越大形状越破碎。': 'Controls smoke curling and distortion. Higher values break up the shape more.',
  '按画布中心将圆形或圆弧刀光做标准极坐标展开，生成 4:1 横向贴图，用于圆弧刀光模型 UV。请先将刀光圆心对齐画布中心；横向沿圆周，纵向沿厚度，外圈在上。只整体裁去空白，不按亮部或光晕局部拉平。自动调整画布尺寸，旧图层隐藏保留，撤销可恢复原画布。本地处理，不消耗积分。': 'Unwrap a circular or curved slash around the canvas center into a 4:1 horizontal texture for curved slash UVs. Align the slash center first. U follows the circumference; V follows thickness, with the outer edge at the top. Only empty outer space is cropped. The canvas resizes automatically; the original layer is hidden and preserved, and undo restores the original canvas. Processing is local.',
  '拖动起点、终点；点击空白处新增途经点。坐标覆盖整个画布，修改分辨率时同步拉伸。': 'Drag the start and end points. Click empty space to add a waypoint. Coordinates cover the whole canvas and scale with its resolution.',
  '点「选择图片」，透明底 PNG 效果最好': 'Select Choose image. A PNG with transparency works best.',
  '选中后直接在画布上按住左键涂抹，图像实时改变（Esc 收起，[ ] 调大小）': 'Hold the left mouse button on the canvas to smudge. Escape closes the tool; [ and ] change its size.',
  '透明擦除：把画过的地方擦回透明': 'Erase painted pixels back to transparency.',
  '从起笔处拾取当前层像素沿拖动方向推移；从透明处向内拖可收边，从亮部向外拖可拉伸': 'Push pixels from the stroke start along the drag direction. Drag inward from transparency to tighten an edge, or outward from a bright area to stretch it.',
  '绿带 = 会重织的边缘区域：杂乱纹理可小些，方向性强的纹理适当加大': 'The green band marks the edge area to rebuild. Use a smaller band for irregular textures and a wider band for directional textures.',
  '随机换一个种子（不影响画面，只影响下一次生成）': 'Randomize the seed for the next generation without changing the current image.',
  '根据图片内容和文件名自动识别横向、行数': 'Detect columns and rows from the image content and filename.',
  '选择图片后自动识别行列，点击播放可在画布和 3D 中同步查看。': 'Choose an image to detect its grid. Play previews it in sync on the canvas and in 3D.',
  '从左到右、从上到下循环播放，适用于等分、无格间距的序列图。查看不扣积分，不修改原图；导出仍使用原工程。': 'Frames play left to right, then top to bottom. Use evenly divided sprite sheets without cell gaps. Preview leaves the original image and project export unchanged.',
  '可选择叠画、自动选段、光流或分区循环。本地处理，不扣积分；对比后生成新图层，原素材保留。': 'Choose crossfade, automatic segment selection, optical flow, or regional looping. Processing is local. Compare the result, then create a new layer while preserving the original.',
  '按源/目标宫格和序列类型，用 RIFE 模型插帧；单次序列保留首尾': 'Interpolate with RIFE using the source grid, target grid, and sequence type. One-shot sequences preserve the first and last frames.',
  '导入 2:1 等距柱状全景图片，拖动环境朝向后预览。HDR 高光为估算值。': 'Import a 2:1 equirectangular panorama and adjust its orientation. HDR highlights are estimated.',
  '选择全景图片后，可预览环境或下载 PNG / HDR。': 'Choose a panorama to preview the environment or download PNG / HDR.',
  '先设置行列，再逐格选择图层。按从左到右、从上到下排列；留空或来源已删除时保持透明。来源图层可以隐藏，修改来源后合成结果同步更新。单次最多 256 格。': 'Set columns and rows, then select a source layer for each cell, left to right and top to bottom. Empty or deleted sources stay transparent. Source layers may be hidden; edits update the composite. Up to 256 cells are supported.',
  '直接在主视窗模拟烟火。场景模型只读；修改参数后重新制作序列图，再调色、图层和导出。': 'Simulate smoke and fire in the main viewport. Scene models are read-only. After changing simulation settings, rebuild the sprite sheet before color grading and export.',
  '调整参数并试算 → 缓存动作 → AI 成品与导出。低清试算用于确定形状、速度、灯光与视角。': 'Adjust and simulate, cache the motion, then prepare the output. Use a low-resolution simulation to choose shape, speed, lighting, and camera angle. Online AI output is unavailable in local mode.',
  '静态示例需要先点「开始体积模拟」。启动后左键旋转、右键平移、滚轮缩放；缓存后可回放和导出原始模拟。': 'Select Start volume simulation to replace the still example. Drag left to rotate, right to pan, and scroll to zoom. Cache the motion to replay and export the simulation.',
  '有限发射的圆润缓卷烟团；已配好视角、灯光、种子与起始状态。': 'Soft rolling smoke with a finite emission period and configured camera, lighting, seed, and initial state.',
  '改变烟纹或火焰细节的变化起点，数字大小不代表强弱。固定 Seed 可复用同一变化起点；拖动后松开会重新试算，已有存档保留。': 'The seed changes smoke and flame detail, not intensity. Reuse a seed for the same starting variation. Releasing the control restarts the simulation; existing caches are preserved.',
  '0 表示持续发射；大于 0 时只发射指定秒数。': '0 emits continuously. A positive value emits for that many seconds.',
  '0 秒从空白开始；大于 0 时提前模拟到成形态，预热不计入播放时长。旧存档显示自动时保留原有行为，拖动或输入后改为指定秒数。': '0 starts from an empty state. A positive value simulates a warm-up period before playback. Existing projects retain automatic behavior until you set a duration.',
  'Z 轴朝上：X 前后、Y 左右、Z 上下。调整实际计算空间，发射体应留在范围内。移动或缩放手柄后松开鼠标，会重新试算。扩大范围不会自动增加网格数量；需要更细节时可提高体积精度。边框和手柄不会进入缓存或导出的素材。': 'Z points up; X is front to back and Y is left to right. Keep the emitter within the simulation bounds. Moving or scaling the bounds restarts the simulation. Larger bounds do not add grid cells; increase Volume resolution for more detail. Bounds and handles are excluded from cached and exported output.',
  '控制发射烟雾的量；越大越浓厚，过高会遮住内部层次。': 'Controls the amount of emitted smoke. Higher values are denser and can obscure internal detail.',
  '控制烟雾受热上升的力量；也受燃烧温度影响。': 'Controls the upward force on heated smoke. Burn temperature also affects its rise.',
  '控制烟雾翻卷和扰动的强度；越大形态越破碎。': 'Controls smoke curling and distortion. Higher values break up the shape more.',
  '控制烟雾随时间变淡的速度；越小保留越久。': 'Controls how quickly smoke fades. Lower values preserve it longer.',
  '烟雾也受温度驱动；配合浮力控制上升。': 'Temperature drives smoke motion. Combine it with buoyancy to control the rise.',
  '温度降低的速度；影响火焰持续和烟雾上升。': 'Controls cooling speed, affecting flame duration and rising smoke.',
  '控制自发光；纯烟雾通常保持 0。': 'Controls emission. Pure smoke usually uses 0.',
  '控制温度亮芯向周围扩散的范围。': 'Controls the spread of the hot, bright core.',
  '提亮烟雾背光区域；过高会削弱体积明暗。': 'Brightens backlit smoke. High values reduce volumetric shading.',
  '整体画面亮度，不改变烟雾运动。': 'Adjusts overall brightness without changing smoke motion.',
  '控制体积渲染的采样次数；越高越细腻，计算也越多。': 'More volume samples improve detail and increase rendering cost.',
  '本地时长由你决定；高清增强保留原始帧数、时间和运动。写实重绘另有模型时长要求。': 'Choose a local duration. High-resolution enhancement preserves the original frame count, timing, and motion. Online redraw models have separate duration requirements.',
  '生成视频 → 制作序列图 → 在主窗口查看序列图或播放。成品保存在当前图层。': 'Generate a video, build a sprite sheet, then preview or play it in the main viewport. The output is saved in the current layer.',
  '范围较小、火舌集中，适合小型燃烧素材': 'Compact bounds and concentrated flames for small fire effects.',
});
