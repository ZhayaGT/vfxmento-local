import { LAYER_FILTERS, LAYER_FILTER_GROUPS } from './layer-filters.js';
import { readableTypeName } from './english-catalog.js';

export function addFilterTranslations(translations) {
  const names = { blur: 'Gaussian blur', toon: 'Posterize', color: 'Three-tone mapping', unblack: 'Remove black background', vignetteMask: 'Radial mask', dustScratches: 'Dust and scratches', addNoise: 'Add noise' };
  const groups = ['Existing effects', 'Blur and denoise', 'Masks and texture', 'Distortion and lighting', 'Tone and style', 'Print and grain', 'Custom'];
  LAYER_FILTER_GROUPS.forEach((group, index) => { translations[group[0]] = groups[index]; });
  for (const filter of LAYER_FILTERS) {
    translations[filter.label] = names[filter.key] || readableTypeName(filter.key).replace(/^./, char => char.toUpperCase());
    for (const parameter of filter.params) {
      translations[parameter.label] ||= readableTypeName(parameter.id).replace(/^./, char => char.toUpperCase()) + (parameter.label.includes('px') ? ' (px)' : parameter.label.includes('%') ? ' (%)' : '');
      for (const option of parameter.options || []) {
        if (Array.isArray(option)) translations[option[1]] ||= readableTypeName(String(option[0])).replace(/^./, char => char.toUpperCase());
      }
    }
  }
  Object.assign(translations, {
    '图层滤镜': 'Layer filters', '添加滤镜': 'Add filter', '滤镜': 'Filter', '滤镜库': 'Filter library',
    '凹口渐变': 'Notch fade', '复制滤镜': 'Copy filter', '粘贴滤镜': 'Paste filter', '删除滤镜': 'Delete filter',
    '全部启用': 'Enable all', '全部禁用': 'Disable all', '清空滤镜': 'Clear filters', '搜索滤镜': 'Search filters',
    '选择云端预设': 'Choose a preset', '暂无滤镜': 'No filters yet', '混合设置': 'Blend settings',
    '保存滤镜预设': 'Save filter preset', '打开': 'Open', '关闭所有滤镜': 'Bypass all filters',
    '滤镜操作': 'Filter actions', '粘贴': 'Paste', '可手动输入超出滑条范围的值，滑条会自动扩展': 'Enter a value outside the slider range to extend it.',
    '点击色阶新增色标；拖动色标改位置；双击色标打开色板': 'Click the ramp to add a stop, drag to reposition, or double-click to open the color picker.',
    '双击打开色板': 'Double-click to open the color picker', '拖动调整图层顺序': 'Drag to reorder layers',
    '设置图层蒙版': 'Set layer mask', '图层蒙版': 'Layer mask', '上移一组': 'Move group up', '下移一组': 'Move group down',
    '选择效果': 'Choose effect', '黑底着色': 'Colorize black background',
    '停用滤镜': 'Disable filter', '移除滤镜': 'Remove filter', '混合与遮罩': 'Blend and mask',
    '滤镜不透明度数值（%）': 'Filter opacity (%)', '正片叠底': 'Multiply', '色彩范围（滤镜输入）': 'Color range (filter input)',
    '目标颜色': 'Target color', '屏幕吸色取自可见画面，不是滤镜输入的原始像素。': 'The screen picker samples the visible image, rather than the original filter-input pixels.',
    '容差（%）': 'Tolerance (%)', '容差数值（%）': 'Tolerance (%)', '柔和度数值（%）': 'Softness (%)',
    '不使用图层': 'No layer', '切变控制点': 'Shear control points', '上端点': 'Top endpoint', '下端点': 'Bottom endpoint',
    '控制点': 'Control point', '添加控制点': 'Add control point', '移除选中控制点': 'Remove selected control point',
    '液化笔刷半径': 'Liquify brush radius', '液化笔刷半径（画布短边百分比）': 'Liquify brush radius (% of canvas short side)',
    '移除最后一笔': 'Remove last stroke', '清空液化笔画': 'Clear liquify strokes', '透视角点': 'Perspective corners',
    '左上': 'Top left', '右上': 'Top right', '右下': 'Bottom right', '左下': 'Bottom left',
    '卷积核系数': 'Kernel weights', '起点手柄': 'Start handle', '终点手柄': 'End handle', '路径控制点': 'Path control points',
  });
}
